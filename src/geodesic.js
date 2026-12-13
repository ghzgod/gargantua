// Free flight on Kerr geodesics. The game keeps position (in M) and velocity (M/s) relative to a frame
// that turns with the local circular orbit. Each step converts that to a Kerr state, advances it with RK4 in
// ingoing Kerr-Schild coordinates, and converts back. The state is rebuilt every step, so nothing extra
// has to be saved. A craft at rest in the frame is on the circular prograde orbit of that radius.
import {Vector3,Quaternion} from 'three'
import {paramsFor,radius,metric,nullVector,shipStep,rhs,shipTimeRate} from './kerr/kerr.js'
import {uFromState,stateFromU,dot4} from './kerr/charts.js'
import {circularClockRate} from './kerr/orbits.js'
export {circularClockRate}
export const secondsPerM=492.55,metresPerM=147660000000,lightSpeed=299792458
// Thrust in metres per second squared to speed fraction of c per M of proper time.
export const thrustPerMs2=secondsPerM/lightSpeed
const Y=new Vector3(0,1,0)
const omegaOf=(r,a)=>1/(r**1.5+a)
function basis(frame){
 if(!frame.ks||frame.ks.spin!==frame.spin){
  const q=new Quaternion().setFromUnitVectors((frame.up||Y).clone().normalize(),Y)
  frame.ks={q,inv:q.clone().invert(),par:paramsFor(frame.spin),spin:frame.spin}
 }
 return frame.ks
}
// Game axes to Kerr-Schild axes (spin along +Z) and back.
const toK=(q,v)=>{const w=v.clone().applyQuaternion(q);return [w.x,-w.z,w.y]}
const fromK=(inv,K)=>new Vector3(K[0],K[2],-K[1]).applyQuaternion(inv)
// Spheroidal map: a game point at radius r and polar angle theta sits at (r + i a) sin(theta) e^(i phi), z = r cos(theta).
function mapPoint(w,a){
 const r=Math.hypot(w[0],w[1],w[2]),s=Math.hypot(w[0],w[1])
 if(r<1e-300)return [0,0,0]
 const mod=Math.hypot(r,a)*s/r,ph=Math.atan2(w[1],w[0])+Math.atan2(a,r)
 return [mod*Math.cos(ph),mod*Math.sin(ph),w[2]]
}
function unmapPoint(P,par){
 const a=par.spin,r=radius(P,par),s=Math.hypot(P[0],P[1])
 const sin=s/Math.hypot(r,a),ph=Math.atan2(P[1],P[0])-Math.atan2(a,r)
 return [r*sin*Math.cos(ph),r*sin*Math.sin(ph),P[2]]
}
// Push a vector through a point map by central differences along its own direction.
function push(map,x,v,scale){
 const m=Math.hypot(v[0],v[1],v[2])
 if(m<1e-300)return [0,0,0]
 const h=1e-5*Math.max(1,scale),d=v.map(c=>c/m)
 const a=map(x.map((c,i)=>c+h*d[i])),b=map(x.map((c,i)=>c-h*d[i]))
 return a.map((c,i)=>(c-b[i])/(2*h)*m)
}
const spinVelocity=(frame,pos)=>new Vector3().crossVectors(frame.axis,pos).multiplyScalar(frame.omega)
// Kerr state for a position and a velocity relative to the frame.
export function toState(pos,vel,frame){
 const {q,par}=basis(frame),a=par.spin
 const w=toK(q,pos),inertial=vel.clone().add(spinVelocity(frame,pos))
 const vw=toK(q,inertial).map(c=>c*secondsPerM)
 const P=mapPoint(w,a),vP=push(x=>mapPoint(x,a),w,vw,Math.hypot(...w))
 const g=metric(P,par)
 let u=[1,...vP]
 if(!(dot4(g,u,u)<-.02)){
  // No circular orbit here (inside the photon orbit): rest in the frame means a flow along the ingoing
  // principal null direction, at 0.85 of its speed.
  const l=nullVector(P,par)
  u=[1,-.85*l[0],-.85*l[1],-.85*l[2]]
 }
 return stateFromU(P,u,par)
}
// Inertial position and the velocity relative to a frame rotated by angle about its axis.
export function fromState(s,frame,pos,vel,angle=0){
 const {inv,par}=basis(frame),a=par.spin
 const d=rhs(s.P,s.p,s.pt,par).dP,ut=shipTimeRate(s.P,s.p,s.pt,par)
 const vP=d.map(c=>c/ut),w=unmapPoint(s.P,par)
 const vw=push(x=>unmapPoint(x,par),s.P,vP,Math.hypot(...s.P))
 pos.copy(fromK(inv,w))
 vel.copy(fromK(inv,vw)).divideScalar(secondsPerM)
 if(angle){pos.applyAxisAngle(frame.axis,angle);vel.applyAxisAngle(frame.axis,angle)}
 vel.sub(spinVelocity(frame,pos))
 return s
}
// Unit spacelike kick orthogonal to u along dir (Kerr-Schild axes).
function kick(s,dv,dir,par){
 const g=metric(s.P,par),u=uFromState(s.P,s.p,s.pt,par),n=[0,dir[0],dir[1],dir[2]]
 const c=dot4(g,u,n),v=n.map((x,i)=>x+c*u[i]),vn=Math.sqrt(dot4(g,v,v))
 if(!(vn>1e-9))return
 const st=stateFromU(s.P,u.map((x,i)=>x+dv*v[i]/vn),par)
 if(!st.p.every(Number.isFinite)||!Number.isFinite(st.pt))return
 s.p=st.p;s.pt=st.pt
}
const finite=s=>s.P.every(Number.isFinite)&&s.p.every(Number.isFinite)&&Number.isFinite(s.pt)
// Advance a Kerr state by proper time h (M) in RK4 substeps sized to the local orbital time.
// accel is a thrust along dir in c per M of proper time.
export function advance(s,h,par,accel=0,dir=null){
 const r=radius(s.P,par),n=Math.min(400,Math.max(1,Math.ceil(h/(.03*(r**1.5+par.spin)))))
 for(let i=0;i<n;i++){
  shipStep(s,null,h/n,par)
  if(accel&&dir)kick(s,accel*h/n,dir,par)
 }
 return s
}
// Advance a craft held in a frame turning with its circular orbit by dt local seconds.
// thrust is {accel,dir}: accel in c per M of proper time (negative reverses), dir a unit vector in game axes.
// Returns {r,energy} or null with position and velocity untouched if the step left the valid range.
export function geoStep(pos,vel,frame,dt,thrust=null){
 const {q,par}=basis(frame),h=dt/secondsPerM
 if(!(h>0))return null
 const s=toState(pos,vel,frame)
 if(!finite(s))return null
 advance(s,h,par,thrust?.accel||0,thrust?.accel?toK(q,thrust.dir):null)
 if(!finite(s))return null
 // The frame turns by its own angular rate over the coordinate time of the step.
 const angle=-frame.omega*s.t*secondsPerM
 const p1=new Vector3(),v1=new Vector3()
 fromState(s,frame,p1,v1,angle)
 if(![p1.x,p1.y,p1.z,v1.x,v1.y,v1.z].every(Number.isFinite))return null
 pos.copy(p1);vel.copy(v1)
 return {r:radius(s.P,par),energy:-s.pt}
}
// Energy per unit mass, for the plunge after the horizon.
export function energyOf(pos,vel,frame){
 const s=toState(pos,vel,frame)
 return finite(s)?-s.pt:NaN
}
// Inertial positions along the osculating geodesic, for the chart. The frame is not turned.
export function geoForecast(position,velocity,frame,limit,count=180){
 const {inv,par}=basis(frame),s=toState(position,velocity,frame),out=[]
 const at=()=>fromK(inv,unmapPoint(s.P,par))
 out.push(at())
 for(let i=0;i<count;i++){
  const r=radius(s.P,par),speed=Math.hypot(...rhs(s.P,s.p,s.pt,par).dP)
  const h=Math.min(.018/omegaOf(r,par.spin),.027*(r**1.5+par.spin),.06*r/Math.max(speed,1e-6))
  advance(s,h,par)
  if(!finite(s))break
  const p=at()
  if(p.length()<limit.low||p.length()>limit.high)break
  out.push(p)
 }
 return out
}
