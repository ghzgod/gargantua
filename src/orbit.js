// Gravitational radii, G=M=c=1. One gravitational time unit is 492.55 s for 100 million solar masses.
// Ship motion follows timelike Kerr geodesics (see geodesic.js); the frame turns at the exact
// prograde circular angular rate.
import {V,horizon} from './render'
import {geoStep,geoForecast} from './geodesic'
export const dynamicsRate=1/492.55
const rate=(r,spin)=>dynamicsRate/(r**1.5+spin)
export function orbitalFrame(p,up,spin){
 const axis=up.clone().addScaledVector(p,-up.dot(p)/p.lengthSq())
 if(axis.lengthSq()<1e-8)axis.set(1,0,0).cross(p)
 return {axis:axis.normalize(),omega:rate(p.length(),spin),spin,up}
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
// Geodesic of the Kerr metric (RK4) in the frame that turns with the local circular orbit, so a
// craft beside the port can match it without a perpetual burn. Falls back to rails if a step fails.
export function coast(p,v,frame,dt,thrust=null){
 return geoStep(p,v,frame,dt,thrust)
}
// An osculating trajectory sampled at most 180 times, only on opening the chart.
export function forecast(position,velocity,frame){
 return geoForecast(position,velocity,frame,{low:horizon(frame.spin),high:94})
}
