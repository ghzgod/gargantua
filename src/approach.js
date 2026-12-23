import {liftDemand,driftBrake} from './poweredFlight'
import {aimInputs} from './controls'
import {gravity as localGravity} from './gravity'
import {V,clamp} from './render'
import {beginLanding} from './landing'
import {Quaternion,Matrix4} from 'three'

// Chart radii are exaggerated. In a body's local frame a radius maps to
// this many meters. Keep the 2g long-course clock separate from local flight.
const span=[0,0,12000,13500,14700]

export const ceiling=1800
// Optical haze is visible above the altitude where we start applying drag.
// Both scene scales use the same radial coordinate in scaled meters.
export function cloudProfile(id,h){
 const smooth=(a,b)=>{const t=clamp((h-a)/(b-a),0,1);return t*t*(3-2*t)}
 const reveal=smooth(id===3?900:370,ceiling-90)
 return {radius:span[id],haze:1-smooth(ceiling,span[id]*.76),
  cover:reveal*(1-smooth(ceiling+90,ceiling+2600)),
  immersed:reveal*(1-smooth(ceiling+90,ceiling+730))}
}
// The scaled atmosphere ends below the station's 1.23-radius holding orbit.
// Taper to vacuum above the solid deck. Heat, drag and haze share the cutoff.
export function airDensity(id,h){
 const t=clamp((h-ceiling)/(.2*span[id]-ceiling),0,1)
 return Math.exp(-Math.max(0,h)/4200)*(1-t*t*(3-2*t))
}
export function altitude(g,id,radius){
 return (g.pos.distanceTo(g.body[id])/radius-1)*span[id]
}
export function frame(g,id,radius){
 const n=g.pos.clone().sub(g.body[id]).normalize()
 const right=V(1,0,0).applyQuaternion(g.q).projectOnPlane(n)
 if(right.lengthSq()<1e-6)right.copy(V(0,0,1).applyQuaternion(g.q)).projectOnPlane(n)
 right.normalize()
 const aft=right.clone().cross(n)
 const basis=new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(right,n,aft))
 const attitude=basis.clone().invert().multiply(g.q)
 return {radius,normal:n,basis,attitude,scale:span[id]/radius}
}
// This is an advisory powered descent profile for the scaled worlds.
function noseTarget(id,alt){
 const bank=clamp((alt-2600)/7500,0,1)
 return .17+[0,0,.7,.66,.59][id]*(1-bank*bank*(3-2*bank))
}
function advise(g,entry,id,alignment,target){
 const pitch=Math.asin(clamp(alignment,-1,1))*180/Math.PI
 const desired=90-noseTarget(id,entry.alt)*180/Math.PI
 const min=Math.max(16,target*.52),max=target*1.012
 const rate=entry.sink
 const angle=pitch>desired+10?'steep':pitch<desired-10?'shallow':''
 const warning=rate>max?'hotentry':rate<min?'lowentry':angle
 entry.band={pitch,desired,min,max,rate,warning,angle}
 if(!warning||g.guided)return
 const critical=rate>1.45*max
 if(g.t<(entry.nextCall||0)&&(!critical||entry.critical))return
 entry.critical=critical;entry.nextCall=g.t+(critical?5:9)
 g.say(warning)
 const pitchAction=angle==='steep'?'Raise nose':angle?'Lower nose':''
 const action=[rate>max?'Brake':rate<min?'Increase descent':'',pitchAction].filter(Boolean).join(' · ')
 g.message((critical?'Critical · ':'')+action+' · Aim for '+Math.round(desired)+'° down, '+Math.round(target)+' m/s descent',4)
}
export function entryInputs(g,id,radius,dt){
  const alt=altitude(g,id,radius)
  const toward=g.body[id].clone().sub(g.pos).normalize()
  const forward=V(0,0,-1).applyQuaternion(g.q)
  // A controlled powered approach. Establish a tangential component,
  // then raise the nose progressively to present the belly to the airflow.
  const right=V(1,0,0).applyQuaternion(g.q)
  const tangent=right.cross(toward).normalize()
  const tilt=noseTarget(id,alt)
  const aim=toward.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(tangent,Math.sin(tilt)).normalize()
  const turn=new Quaternion().setFromUnitVectors(forward,aim)
  const goal=g.q.clone().rotateTowards(turn.multiply(g.q),dt*.21)
  return {...aimInputs(g,dt,goal),drive:clamp(forward.dot(toward)*1.6,0,1)}
}
export function approachPlanet(g,id,radius,dt,forward,drive,boost,brake,vtol=false,airbrake=false){
 const center=g.body[id],scale=span[id]/radius
 const normal=g.pos.clone().sub(center).normalize(),toward=normal.clone().negate()
 const alt=altitude(g,id,radius)
 let entry=g.entry
 if(!entry){
  if(alt>ceiling&&!drive&&!g.guided&&g.vel.lengthSq()<1e-14)return false
  // Keep the port controller for rendezvous, but allow a pilot to depart
  // under power toward the world without a 130 m dead zone.
  if(g.range<130&&!g.guided&&alt>ceiling&&!g.manualEntry&&!(drive>0&&forward.dot(toward)>.45))return false
  if(g.manualEntry&&!drive&&!g.guided&&g.range<18)return false
  entry=g.entry={id,alt,velocity:g.vel.clone().multiplyScalar(g.range<130?840:scale).clampLength(0,1200),sink:0,heat:0}
  g.manualEntry=false
 }
 entry.band=null
 if(vtol)entry.manualLift=true
 if(entry.departing){
  if(brake||drive){entry.departing=false;g.thrust=0}
  else{
   // Follow a powered departure all the way through the orbital insertion burn.
   const remaining=2.26*span[id]-alt
   const target=Math.min(340,Math.sqrt(Math.max(0,remaining)*16))
   const speed=-entry.sink+clamp(target+0.3+entry.sink,-10*dt,7*dt)
   const lateral=entry.velocity.clone().projectOnPlane(normal).multiplyScalar(Math.exp(-dt*.38))
   entry.velocity.copy(normal).multiplyScalar(speed).add(lateral)
   g.pos.addScaledVector(entry.velocity,dt/scale);g.vel.copy(entry.velocity).divideScalar(scale)
   entry.alt=altitude(g,id,radius);entry.sink=-speed;g.thrust=.86
   if(entry.alt<=ceiling&&speed<0){
    const f=frame(g,id,radius)
    const drift=entry.velocity.clone().applyQuaternion(f.basis.clone().invert())
    beginLanding(g,{...f,height:entry.alt,sink:-speed,lateral:drift.x,longitudinal:drift.z})
    g.surface.phase='up';g.surface.abort=true;g.surface.abortAttitude=f.attitude.clone()
   }else if(remaining<=.1){
    g.resumeClimb=false;g.entry=null;g.velocityHold();g.message('Orbit established');g.say('leave')
   }
   return true
  }
 }
 if(brake||drive)g.guided=false
 const v=entry.velocity
 const gravityAtAltitude=localGravity[id]/(1+alt/span[id])**2
 const descent=v.dot(toward)
 const density=airDensity(id,alt)
 // The flight computer reserves braking authority as the cloud deck nears.
 const target=Math.sqrt(Math.max(0,alt-ceiling)*16+86**2)
 const slow=g.guided&&g.fuel>0?clamp((descent-target)*2,0,45):0
 const lifting=g.liftJet?.power
 const thrust=(boost?19.61:9.80665)*g.thrust
 const drag=Math.min(.48,density*(airbrake?.0018:.00016)*v.length())
 const limit=localGravity[id]+17
 const lift=g.fuel>0?liftDemand(entry,alt,gravityAtAltitude,thrust*forward.dot(normal)-drag*descent,limit,lifting,false):0
 if(entry.hold!=null&&!drive&&g.fuel>0){
  const lateral=v.clone().projectOnPlane(normal)
  const arrest=driftBrake(lateral.length(),limit,lift)
  v.addScaledVector(lateral.normalize(),-arrest*dt)
  g.liftPower=Math.hypot(lift,arrest)/limit
 }else g.liftPower=Math.min(1,(lift+slow)/limit)
 g.fuel=Math.max(0,g.fuel-dt*.063*g.liftPower)
 if(!g.fuel)entry.hold=null
 if(brake){
  v.multiplyScalar(Math.exp(-3.2*dt));if(v.length()<.5)v.set(0,0,0)
 }else{
  v.addScaledVector(toward,dt*(gravityAtAltitude-slow))
  v.addScaledVector(forward,dt*thrust)
  v.addScaledVector(normal,dt*lift)
  v.multiplyScalar(Math.exp(-dt*drag))
  if(g.guided||alt<9000){
   const tangent=v.clone().addScaledVector(toward,-v.dot(toward))
   v.addScaledVector(tangent,-Math.min(1,dt*(g.guided?.025+.25*density:.14*density)))
  }
 }

 entry.heat=clamp(density*v.lengthSq()/39000,0,1)
 entry.sink=v.dot(toward);entry.braking=slow>0
 g.pos.addScaledVector(v,dt/scale);g.vel.copy(v).divideScalar(scale)
 entry.alt=altitude(g,id,radius)
 entry.density=airDensity(id,entry.alt)
 if(entry.sink>0&&!lifting)entry.manualLift=false
 if(entry.alt<11000&&entry.sink>=0&&!entry.manualLift&&!lifting&&entry.hold==null)advise(g,entry,id,forward.dot(toward),target)
 if(entry.alt<=ceiling){
  // Pass through cloud with the same vertical velocity, attitude and drift.
  const f=frame(g,id,radius)
  const drift=v.clone().applyQuaternion(f.basis.clone().invert())
  beginLanding(g,{...f,guided:g.guided,height:entry.alt,sink:-drift.y,lateral:drift.x,longitudinal:drift.z})
  g.surface.hold=entry.hold
  if(!lifting&&id===3)g.say('icepath')
 }else if(entry.alt>4.4*span[id]&&entry.sink<0){
  // The held lift control continues to fire across the outer boundary.
  // Never reinterpret a held Space as the spaceflight brake on exit.
  g.liftAxis=lifting?normal.clone():null
  g.entry=null;g.guided=false;g.vel.copy(v).divideScalar(147660000000);g.frame=null
  g.message('Leaving local flight')
 }
 return true
}
