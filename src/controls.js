import {portDrive,speedLimit,fuelPerDeltaV,hotelLoad} from './rendezvous'
import {V,clamp} from './render'
import {Euler,Quaternion} from 'three'
const fine=.08
const limit=g=>V(.262,.262,g.range<125?.78:.384).multiplyScalar(g.carrier?.53:1)
const response=(g,dt)=>1-Math.exp(-dt*(g.carrier?1.12:3.1))
// The guidance computer sends normalized stick, throttle and translation
// commands. It has no write access to the craft's position or orientation.
export function aimInputs(g,dt,aim){
 const delta=g.q.clone().invert().multiply(aim)
 const axis=V(delta.x,delta.y,delta.z)
 const angle=2*Math.atan2(axis.length(),Math.abs(delta.w))
 const requested=axis.setLength((delta.w<0?-angle:angle)/dt)
 const stick=requested.sub(g.omega).divideScalar(response(g,dt)).add(g.omega).divide(limit(g))
 return {x:stick.x,y:stick.y,z:stick.z}
}
export function dockInputs(g,dt,ref,aim,scale){
 if(ref.drive!=null||ref.brake)return {...aimInputs(g,dt,aim),drive:ref.drive||0,brake:ref.brake,boost:ref.boost}
 const acceleration=ref.force?.clone()||V()
 const velocity=ref.velocity||V()
 const expected=g.pos.clone().addScaledVector(g.vel,dt)
 const error=ref.goal.clone().sub(expected).multiplyScalar(scale).addScaledVector(acceleration,-.5*dt*dt)
 const rateError=velocity.clone().addScaledVector(g.vel,-scale).addScaledVector(acceleration,-dt)
 // Restoring terms reject deviations from the approach line without
 // moving the craft to a waypoint. At constant velocity no thrust is needed.
 acceleration.addScaledVector(error,.8).addScaledVector(rateError,1.8)
 const local=acceleration.applyQuaternion(aim.clone().invert()).divideScalar(fine).clampLength(0,1)
 return {...aimInputs(g,dt,aim),drive:-local.z,strafe:local.x,lift:local.y,precision:true}
}
export function actuate(g,dt,c,near){
 const {x=0,y=0,z=0,brake=false,precision=false}=c
 const rates=V(clamp(x,-1,1),clamp(y,-1,1),clamp(z,-1,1)).multiply(limit(g))
 g.omega.lerp(rates,response(g,dt))
 g.q.multiply(new Quaternion().setFromEuler(new Euler(g.omega.x*dt,g.omega.y*dt,g.omega.z*dt,'YXZ'))).normalize()
 const power=g.engine==='ready'&&(g.carrier?g.endFuel:g.fuel)>0&&!brake
 const port=g.sections?.R2?.integrity??100,starboard=g.sections?.R3?.integrity??100
 const rating=g.carrier?1:(port+starboard)/200
 const request=power?clamp(c.drive||0,-1,1)*rating:0
 if(port!==starboard&&!g.carrier)g.omega.y+=dt*request*(starboard-port)*.0008
 g.previousDrive=g.thrust;g.commandDrive=request;g.precision=!!precision
 g.thrust=precision?0:g.thrust+(request-g.thrust)*(1-Math.exp(-dt*(near?6:2.6)))
 g.translation.set(power?c.strafe||0:0,power?c.lift||0:0,precision?-request:-g.thrust)
 if(Math.abs(g.thrust)<1e-6)g.thrust=0
}
export function portMotion(g,dt,c,scale){
 const {precision=false,boost=false,brake=false}=c
 const accel=g.translation.clone().multiplyScalar(fine)
 let correction=0
 if(!precision){
  // Exact impulse and first moment of the shared 6/s throttle response.
  // This keeps stopping distance independent of frame rate and time warp.
  const k=6,power=portDrive(scale,boost)
  const change=g.previousDrive-g.commandDrive,tau=-Math.expm1(-k*dt)/k
  accel.z=-power*(g.commandDrive+change*tau/dt)
  correction=-power*change*((dt-tau)/k-.5*dt*tau)
 }
 accel.applyQuaternion(g.q)
 if(brake&&g.engine==='ready'&&g.fuel>0){
  correction=0;g.thrust=0
  accel.copy(g.vel).multiplyScalar((Math.exp(-dt*4.4)-1)*scale/dt)
  g.translation.copy(accel).applyQuaternion(g.q.clone().invert()).divideScalar(fine).clampLength(0,1)
  g.precision=true
 }
 if(correction)g.pos.addScaledVector(V(0,0,1).applyQuaternion(g.q),correction/scale)
 g.pos.addScaledVector(g.vel,dt).addScaledVector(accel,.5*dt*dt/scale)
 g.vel.addScaledVector(accel,dt/scale).clampLength(0,speedLimit)
 if(brake&&g.vel.length()<.00012)g.vel.set(0,0,0)
 g.fuel=Math.max(0,g.fuel-dt*(accel.length()*fuelPerDeltaV+hotelLoad))
}
