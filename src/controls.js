import {portDrive,speedLimit,fuelPerDeltaV,spoolRate,turnRate,turnAccel,brakeRate} from './rendezvous'
import {V,clamp} from './render'
import {Euler,Quaternion} from 'three'
const fine=.08
// Coordinated use of the opposing thruster banks during the flip and roll.
const coordinated=g=>g.auto?.cruise?.rapid&&g.auto.elapsed>=g.auto.cruise.flipStart-.01&&g.auto.elapsed<g.auto.spinStart
const limit=g=>coordinated(g)?V(1.05,1.05,.82):V(turnRate,turnRate,g.range<125?.78:.384).multiplyScalar(g.carrier?.53:1)
// Reaction-control torque is constant: the rate changes by at most alpha*dt per step toward the command,
// and lands on it without overshoot. Angular acceleration per craft, rad/s^2.
export const alpha=g=>g.carrier?V(.063,.063,.092):coordinated(g)?V(.98,.98,.62):V(turnAccel,turnAccel,g.range<125?.5:.32)
// One axis of the rate controller.
export function slewRate(w,cmd,a,dt){
 const d=cmd-w,step=a*dt
 return Math.abs(d)<=step?cmd:w+Math.sign(d)*step
}
// The guidance computer sends normalized stick, throttle and translation
// commands. It has no write access to the craft's position or orientation.
// The wanted rate on each axis closes the remaining angle in one step when it can, follows the target's own
// turning, and never exceeds the speed from which the torque can still stop in the angle left.
export function aimInputs(g,dt,aim){
 const delta=g.q.clone().invert().multiply(aim)
 const axis=V(delta.x,delta.y,delta.z)
 const angle=2*Math.atan2(axis.length(),Math.abs(delta.w))
 const error=axis.setLength((delta.w<0?-angle:angle)/dt).multiplyScalar(dt)
 const memory=g.aimMemory&&g.aimMemory.owner===g.auto?g.aimMemory:null
 let feed=memory?.feed?.clone()||V()
 if(memory&&dt>=.004){
  const turn=memory.q.clone().invert().multiply(aim),v=V(turn.x,turn.y,turn.z)
  const a2=2*Math.atan2(v.length(),Math.abs(turn.w))
  feed=v.setLength((turn.w<0?-a2:a2)/dt).applyQuaternion(g.q.clone().invert().multiply(aim))
 }
 if(!memory||dt>=.004)g.aimMemory={q:aim.clone(),feed:feed.clone(),owner:g.auto}
 const a=alpha(g),lim=limit(g),want=V()
 for(const k of ['x','y','z']){
  const e=error[k],cap=Math.sqrt(1.6*a[k]*Math.abs(e))+Math.abs(feed[k])
  want[k]=clamp(e/dt,-cap,cap)
 }
 want.divide(lim)
 return {x:want.x,y:want.y,z:want.z}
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
 const a=alpha(g)
 if(c.coastRotation&&!brake){
  for(const axis of ['x','y','z'])if(!rates[axis])rates[axis]=g.omega[axis]
 }
 if(c.rollRate!=null){
  // A spin inherited from the port can exceed the manual roll limit.
  rates.z=c.rollRate
  a.z=.32
 }
 g.omega.set(slewRate(g.omega.x,rates.x,a.x,dt),slewRate(g.omega.y,rates.y,a.y,dt),slewRate(g.omega.z,rates.z,a.z,dt))
 g.q.multiply(new Quaternion().setFromEuler(new Euler(g.omega.x*dt,g.omega.y*dt,g.omega.z*dt,'YXZ'))).normalize()
 const power=g.engine==='ready'&&(g.carrier?g.endFuel:g.fuel)>0&&!brake
 const port=g.sections?.R2?.integrity??100,starboard=g.sections?.R3?.integrity??100
 const rating=g.carrier?1:(port+starboard)/200
 let request=power?clamp(c.drive||0,-1,1)*rating:0
 // At the local speed limit a held forward input needs no more fuel.
 // Counterthrust remains available, as do the lateral translation jets.
 if(near&&!g.auto&&request&&g.vel.length()>=speedLimit-1e-10&&
    V(0,0,-Math.sign(request)).applyQuaternion(g.q).dot(g.vel)>0)request=0
 if(port!==starboard&&!g.carrier)g.omega.y+=dt*request*(starboard-port)*.0008
 // Shut the valve on release in vacuum. Preserve the scheduled spool-down
 // on braking pulses, and the continuous throttle response during entry.
 const cut=!power||!request&&(g.auto?.coast||!g.auto?.legs&&!g.entry)
 g.previousDrive=cut?0:g.thrust;g.commandDrive=request;g.precision=!!precision
 g.thrust=precision||cut?0:g.thrust+(request-g.thrust)*(1-Math.exp(-dt*(near?spoolRate:2.6)))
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
  const k=spoolRate,power=portDrive(scale,boost)
  const change=g.previousDrive-g.commandDrive,tau=-Math.expm1(-k*dt)/k
  accel.z=-power*(g.commandDrive+change*tau/dt)
  correction=-power*change*((dt-tau)/k-.5*dt*tau)
 }
 accel.applyQuaternion(g.q)
 if(brake&&g.engine==='ready'&&g.fuel>0){
  correction=0;g.thrust=0
  const impulse=-Math.expm1(-dt*brakeRate)
  accel.copy(g.vel).multiplyScalar(-impulse*scale/dt)
  // Integrate the same exponential decay for position and velocity.
  g.pos.addScaledVector(g.vel,impulse/brakeRate-dt*(1-.5*impulse))
  g.translation.copy(accel).applyQuaternion(g.q.clone().invert()).divideScalar(fine).clampLength(0,1)
  g.precision=true
 }
 if(correction)g.pos.addScaledVector(V(0,0,1).applyQuaternion(g.q),correction/scale)
 g.pos.addScaledVector(g.vel,dt).addScaledVector(accel,.5*dt*dt/scale)
 if(accel.lengthSq()){
  const limit=Math.max(speedLimit,g.vel.length())
  g.vel.addScaledVector(accel,dt/scale)
  if(g.vel.lengthSq()>limit*limit)g.vel.setLength(limit)
  g.fuel=Math.max(0,g.fuel-dt*accel.length()*fuelPerDeltaV)
  // The frame reaching cruise contains the last impulse. Its final state,
  // including a save taken on this exact boundary, already has closed valves.
  const line=g.auto?.cruise
  const peak=line?.intercept&&g.auto.elapsed<=line.turnStart?line.intercept.peak:line?.peak
  const cruise=g.auto?.drive===1?peak/scale:speedLimit
  if(g.thrust&&g.vel.length()>=cruise-1e-10&&g.vel.dot(accel)>0){
   g.thrust=0;g.translation.z=0
  }
 }
 if(brake&&g.vel.length()<.00012)g.vel.set(0,0,0)
}
