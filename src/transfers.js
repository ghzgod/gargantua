import * as T from 'three'
export const flightPower=boost=>9.80665*(boost?2:1)
const c=299792458, gravity=flightPower(true), unit=147660000000
export const transferDuration=(meters,acceleration=gravity)=>4*c/acceleration*Math.asinh(Math.sqrt(meters*acceleration)/(2*c))
export function eta(seconds){
 let n=Math.max(0,Math.ceil(seconds)),d=Math.floor(n/86400),h=Math.floor(n/3600)%24,m=Math.floor(n/60)%60
 return d?d+'d '+h+'h '+m+'m':h?h+'h '+m+'m':m?m+'m '+n%60+'s':n+'s'
}
// A fixed route in the chart frame. Arc length parameterization keeps speed
// independent of curvature. 2 g proper acceleration with a midpoint flip.
export function route(p,end,normal){
 let points=[p.clone()],delta=end.clone().sub(p)
 const closest=p.clone().addScaledVector(delta,T.MathUtils.clamp(-p.dot(delta)/Math.max(delta.lengthSq(),1e-10),0,1))
 if(closest.length()<9&&delta.length()>10){
  const n=normal.clone().addScaledVector(delta,-normal.dot(delta)/delta.lengthSq()).normalize()
  if(n.dot(closest)<0)n.negate()
  points.push(p.clone().lerp(end,.5).addScaledVector(n,16))
 }
 points.push(end.clone())
 const curve=new T.CatmullRomCurve3(points),meters=curve.getLength()*unit
 const duration=transferDuration(meters)
 return {curve,duration,meters}
}
export function travel(a){
 if(a.first){
  const first=a.elapsed<a.first.duration
  const leg=first?a.first:a.last
  leg.elapsed=first?a.elapsed:a.elapsed-a.first.duration
  const result=travel(leg)
  a.kps=leg.kps;a.braking=leg.braking;a.passed=!first
  a.remaining=leg.remaining+(first?a.last.meters/1000:0)
  return result
 }
 const {duration,elapsed,curve,meters,acceleration=gravity}=a
 const braking=elapsed>(a.flip??duration/2)
 const proper=braking?Math.max(0,duration-elapsed):elapsed
 const start=(braking?a.endRapidity:a.startRapidity)||0
 const rapidity=start+proper*acceleration/c
 const part=2*c*c*(Math.sinh(rapidity*.5)**2-Math.sinh(start*.5)**2)/acceleration/Math.max(1,meters)
 const fraction=braking?1-part:part
 a.kps=c*Math.tanh(rapidity)/1000
 a.remaining=meters*(1-fraction)/1000
 a.braking=braking
 return curve.getPointAt(T.MathUtils.clamp(fraction,0,1))
}

// Finite propellant. Percentages are fractions of each vehicle's own tank.
// Endurance has a fictional high-exhaust-velocity drive. Its dry mass and
// full propellant mass are equal. Integrate the rocket equation in rapidity.
const exhaustSpeed=185e6
export const burnCost=(fuel,seconds,boost=true)=>(100+fuel)*-Math.expm1(-flightPower(boost)*seconds/exhaustSpeed)
export {dockCost} from './rendezvous'
export function poweredArc(segment,initial,final){
 const a0=Math.atanh(initial/c),a1=Math.atanh(final/c)
 const peak=Math.acosh((segment.meters*gravity/(c*c)+Math.cosh(a0)+Math.cosh(a1))*.5)
 return {...segment,startRapidity:a0,endRapidity:a1,flip:(peak-a0)*c/gravity,duration:(2*peak-a0-a1)*c/gravity}
}
// Patched-conic estimate. Both asymptotes have the same planet-relative
// speed. The moving planet changes the velocity in the system frame.
export function assistRoute(from,end,normal,bodies,radii,via){
 const center=bodies[via],radius=radii[via]
 const mu=[0,0,5.12e14,3.54e14,3.99e14][via],rp=[0,0,6810000,6620000,6830000][via]
 const excess=8800,turn=2*Math.asin(1/(1+rp*excess**2/mu))
 const planetV=normal.clone().cross(center).setLength([0,0,42800,29100,21100][via])
 const tangent=planetV.clone().normalize()
 const toward=end.clone().sub(center).normalize()
 const across=toward.clone().addScaledVector(tangent,-toward.dot(tangent)).normalize()
 // Aim the outgoing asymptote toward the destination, allowing a powered
 // course correction outside the encounter. Choose the energy-gaining side.
 const phi=Math.acos(T.MathUtils.clamp(tangent.dot(toward),-1,1))
 const theta=Math.min(Math.PI-turn,phi)
 const systemVelocity=angle=>planetV.clone().addScaledVector(tangent,excess*Math.cos(angle)).addScaledVector(across,excess*Math.sin(angle))
 const inbound=systemVelocity(theta+turn),outbound=systemVelocity(theta)
 const vi=inbound.length(),vo=outbound.length()
 if(vo<=vi||from.distanceTo(center)<radius*2.7)return null
 const focus=center.clone().addScaledVector(normal,radius*1.46)
 const first=poweredArc(route(from,focus,normal),0,vi)
 const last=poweredArc(route(focus,end,normal),vo,0)
 const duration=first.duration+last.duration,meters=first.meters+last.meters
 return {via,turn,gain:vo-vi,vi,vo,first,last,curve:first.curve,meters,duration}
}
