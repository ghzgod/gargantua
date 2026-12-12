// Gravitational radii, G=M=c=1. One gravitational time unit is 492.55 s for 100 million solar masses.
// This is an effective central force matched to prograde Kerr circular speeds.
// It is used for ship motion, separately from the null geodesic renderer.
import {V,horizon} from './render'
export const dynamicsRate=1/492.55
const rate=(r,spin)=>dynamicsRate/(r**1.5+spin)
export function orbitalFrame(p,up,spin){
 const axis=up.clone().addScaledVector(p,-up.dot(p)/p.lengthSq())
 if(axis.lengthSq()<1e-8)axis.set(1,0,0).cross(p)
 return {axis:axis.normalize(),omega:rate(p.length(),spin),spin}
}
function inertialVel(p,v,frame){
 return V().crossVectors(frame.axis,p).multiplyScalar(frame.omega).add(v)
}
// Kinematic speed for instruments. Use a relativistic velocity addition along
// the local orbital tangent. Boost and compressed transfers are game mechanics.
export function velocity(p,v,frame){
 const tangent=V().crossVectors(frame.axis,p)
 const base=Math.min(.99,tangent.length()*frame.omega/dynamicsRate)
 const relative=v.clone().divideScalar(Math.hypot(dynamicsRate,v.length()))
 const parallel=relative.dot(tangent.normalize())
 const normalSq=Math.max(0,relative.lengthSq()-parallel*parallel)
 return 299792.458*Math.sqrt((base+parallel)**2+normalSq*(1-base*base))/(1+base*parallel)
}
function kick(p,v,a,dt){
 const w=rate(p.length(),a)
 v.addScaledVector(p,-dt*w*w)
}
function propagate(p,v,a,dt){
 kick(p,v,a,dt*.5)
 p.addScaledVector(v,dt)
 kick(p,v,a,dt*.5)
}
// Symplectic kick-drift-kick in the inertial plane, then rotate back to the
// local frame so a craft beside the port can match it without a perpetual burn.
export function coast(p,v,frame,dt){
 const {axis,omega,spin}=frame
 const inertial=inertialVel(p,v,frame)
 propagate(p,inertial,spin,dt)
 p.applyAxisAngle(axis,-omega*dt)
 v.copy(inertial.applyAxisAngle(axis,-omega*dt)).addScaledVector(V().crossVectors(axis,p),-omega)
}
// An osculating trajectory sampled at most 180 times, only on opening the chart.
export function forecast(position,velocity,frame){
 const p=position.clone(),v=inertialVel(p,velocity,frame),samples=[p.clone()]
 for(let i=0;i<180;i++){
  const dt=Math.min(.018/frame.omega,.027/rate(p.length(),frame.spin),.06*p.length()/Math.max(v.length(),1e-6))
  propagate(p,v,frame.spin,dt)
  if(p.length()<horizon(frame.spin)||p.length()>94)break
  samples.push(p.clone())
 }
 return samples
}
