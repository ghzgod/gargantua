import {Vector3,Quaternion,Euler} from 'three'
import {hull,driveModules,connector,spokeZ} from './layout'
const vec=(...a)=>new Vector3(...a),spinAxis=vec(0,0,1)
const safeSpeed=.4
// How far from the struck point an impact knocks hull pieces off, in meters. The breakup view and
// the docking collars both read it, so a collar that looks broken from outside cannot seal.
export const fractureReach=e=>3.6+e.strength*2.7
import {receiver,rangerFace} from './rendezvous'
const portFace=vec(0,0,receiver),collarFace=vec(0,0,rangerFace)
export function dockFault(g){
 if(g.ringLost)return 'portbroken'
 let port=false,collar=false
 for(const e of g.damage){
  if(e.station&&e.station.distanceTo(portFace)<fractureReach(e))port=true
  if(e.ship&&e.ship.distanceTo(collarFace)<fractureReach(e))collar=true
 }
 return port?'portbroken':collar?'collarbroken':''
}
// A hub open to vacuum keeps the hatch shut, docked or not.
export const hubVented=g=>{const s=g.sections.E12;return !!s?.area&&s.pressure<60}
// Bounds follow the rotating module frames in makeStation, in meters.
const modules=[]
for(let i=0;i<12;i++){
 const a=i*Math.PI/6,c=a+Math.PI/12
 modules.push([a,(hull.inner+hull.outer)/2,(hull.outer-hull.inner)/2,driveModules.includes(i)?hull.driveHalf:hull.half,hull.depth+.3],[c,connector,2.4,3.3,2.35])
 if(hull.pods.includes(i))modules.push([c,28.3,2.7,1.9,1.9])
}
modules.push([0,(2.3+hull.inner)/2,(hull.inner-2.3)/2,1.95,1.95,spokeZ],[0,0,3.6,6.1,3.38,-.32],[0,0,7.6,8.7,3.2,-7.2],[0,-6.6,2.3,1.6,1.6,-1.23])
// The receiver protrudes from the hub. Leave the final centimeter of
// the gasket to the low-speed capture and alignment checks.
const neck=receiver-.01-3
modules.push([0,0,1.18,1.18,neck/2,3+neck/2])
// The docked Lander extends aft of the cradle. Leave the space between its pods open.
modules.push([0,0,2.4,8.9,1.35,-11.8])
for(const s of [-1,1])for(const end of [-1,1])modules.push([0,s*4.38,2.92,3.8,2.52,-12.8,end*4.85])
const frames=modules.map(([angle,d,w,b,h,zc=0,offset=0])=>({angle,d,w,b,h,zc,offset,c:Math.cos(angle),s:Math.sin(angle)}))

// Overlapping contact spheres fit the longitudinal pressure cabin, both
// swept wings and the underside of each drive bay. The last row stays
// inside the sealing plane. Positions and radii are in hull meters.
const nose=rangerFace-18.5
export const rangerProbes=[
 [0,0,nose+.84,1.121],[0,0,-7,1.48],[0,0,-4.56,1.61],[0,0,-2.04,1.83],
 [0,.075,.65,2.053],[0,.124,3.17,1.956],[0,.047,5.72,1.778],
 [0,0,rangerFace-1,1],[0,-.62,rangerFace-.81,.81],[0,1.21,7.53,.81]
]
for(const side of [-1,1])for(const [x,y,z,r] of [
 [1.1,-.091,nose+.77,.98],[2.15,.009,nose+.71,.94],[2.26,.13,-8.39,1.32],[2.51,.11,-6.54,1.57],
 [1.19,-.12,-8.14,.956],[1.13,-.17,-5.78,1.11],[1.32,-.19,-3.27,1.14],
 [2.66,0,-4.57,1.68],[3.27,-.095,-2.65,1.86],[1.73,.1,-1.61,1.743],[3.76,-.23,-.43,1.75],
 [4.51,-.63,1.12,1.41],[2.15,.13,1.07,1.97],[3.51,.06,2.87,1.63],[1.74,.185,2.93,1.832],
 [2.42,.06,4.38,1.77],[1.11,.12,5.01,1.51],[2.09,.02,6.13,1.728],[2.54,-.17,7.3,1.005],
 [1.05,.131,6.97,1.366],[.806,1.085,7.53,.81],[2.022,-.686,8.036,.292],[2.41,-.62,7.48,.86],[1.61,-.68,7.42,.924],[.93,-.665,7.4,.942],[.422,-.69,7.49,.85],
])rangerProbes.push([side*x,y,z,r])

const outside=(x,extent)=>x-Math.max(-extent,Math.min(extent,x))
// Advance the sphere by the distance to the nearest supporting plane.
// Recompute the normal at edges so the corners of a box stay rounded.
function firstContact(x,y,z,dx,dy,dz,w,b,h,r){
 let t=0
 for(let i=0;i<20&&t<=1;i++){
  const u=x+t*dx,v=y+t*dy,a=z+t*dz
  const nx=outside(u,w),ny=outside(v,b),nz=outside(a,h)
  const d=Math.sqrt(nx*nx+ny*ny+nz*nz)
  if(d<=r+1e-7)return t
  const closing=-(nx*dx+ny*dy+nz*dz)
  if(closing<=0)break
  t+=d*(d-r)/closing
 }
 return Infinity
}
export function structureHit(g,U,before){
 const travel=before?before.distanceTo(g.pos)*U:0
 if(g.range>46+travel)return
 const inverse=g.stationQ.clone().invert()
 // Below the smallest probe radius a frame cannot skip a whole probe.
 const motion=travel>.25?g.pos.clone().sub(before).multiplyScalar(U).applyQuaternion(inverse):null
 const center=(motion?before:g.pos).clone().sub(g.body[1]).multiplyScalar(U).applyQuaternion(inverse)
 const pose=inverse.multiply(g.q),pos=vec()
 let hit=null
 for(const [x,y,z,r] of rangerProbes){
  pos.set(x,y,z).applyQuaternion(pose).add(center)
  for(const {angle,d,w,b,h,zc,offset,c,s} of frames){
   let dz=pos.z-zc,at=1
   if(Math.abs(dz)>h+r+travel)continue
   let u=pos.x*c+pos.y*s-d,v=-pos.x*s+pos.y*c-offset
   if(Math.abs(u)>w+r+travel||Math.abs(v)>b+r+travel)continue
   if(motion){
    const dx=motion.x*c+motion.y*s,dy=-motion.x*s+motion.y*c
    at=firstContact(u,v,dz,dx,dy,motion.z,w,b,h,r)
    if(at>1||at>hit?.at)continue
    u+=dx*at;v+=dy*at;dz+=motion.z*at
   }
   const normal=vec(outside(u,w),outside(v,b),outside(dz,h))
   let pen=r-normal.length()
   if(pen<=0&&!motion)continue
   if(!normal.lengthSq()){
    // A fast grazing strike can put the probe center inside a module
    // during a step. Separate through its nearest face, including depth.
    const du=w-Math.abs(u),dv=b-Math.abs(v),dw=h-Math.abs(dz)
    pen+=Math.min(du,dv,dw)
    if(du<=dv&&du<=dw)normal.x=Math.sign(u)||1
    else if(dv<=dw)normal.y=Math.sign(v)||1
    else normal.z=Math.sign(dz)||1
   }
   if(at===hit?.at&&pen<=hit.pen)continue
   normal.normalize().applyAxisAngle(spinAxis,angle)
   const point=pos.clone().addScaledVector(normal,-r)
   if(motion)point.addScaledVector(motion,at)
   hit={at,point:point.applyQuaternion(g.stationQ),pen:Math.max(0,pen),normal:normal.applyQuaternion(g.stationQ)}
  }
 }
 return hit
}
export function collide(g,U,spinRate,hit){
 const n=hit.normal,point=hit.point
 const velocity=g.dockAxis.clone().cross(point).multiplyScalar(spinRate)
 const relative=g.vel.clone().multiplyScalar(U).sub(velocity)
 const speed=Math.max(0,-relative.dot(n))
 g.pos.addScaledVector(n,(hit.pen+.055)/U)
 g.vel.addScaledVector(n,(1.27*speed+.19)/U)
 g.updatePort()
 g.thrust=0
 if(speed<safeSpeed||g.t-(g.damage.at(-1)?.t??-10)<1.6){
  g.message('Contact · Separating',2);return
 }
 const power=Math.hypot(speed,.21*relative.length())
 const strength=Math.min(1,power/18)
 const pointWorld=g.body[1].clone().multiplyScalar(U).add(point)
 const event={t:g.t,n,velocity,origin:pointWorld,stationQ:g.stationQ.clone(),shipQ:g.q.clone(),strength,
  station:point.clone().applyQuaternion(g.stationQ.clone().invert()),
  ship:pointWorld.clone().addScaledVector(g.pos,-U).applyQuaternion(g.q.clone().invert())}
 localDamage(g,event,power,relative,U,spinRate)
 g.damage.push(event)
 const fault=g.auto?.id===1&&!g.linked&&dockFault(g)
 if(fault){g.stopAuto(true);g.say(fault)}
 g.integrity=Math.max(0,g.integrity-100*strength**1.45)
 g.fuel=Math.max(0,g.fuel-5*strength)
 g.omega.addScaledVector(vec(.17,.3,-.25),strength)
 // Damage stays with the sections that struck. Only a crushed pressure
 // cabin throws the crew clear; otherwise they stay aboard.
 const cabin=g.sections.R0
 if(cabin&&cabin.integrity<=0){abandon(g,U,n);return}
 if(g.integrity>.01){
  g.message('Impact · Hull '+Math.ceil(g.integrity)+'% · Controls responding',5)
  return
 }
 g.stopAuto(true);g.interrupted=null;g.engine='off';g.spool=0;g.thrust=0
 g.message('Ranger disabled · Engines lost · Cabin '+(cabin?.area?'breached':'intact'),7)
}
// Leave the Ranger in a suit: thrown clear by a crushed cabin (n is the
// impact normal), or climbing out through the hatch of a disabled craft.
export function abandon(g,U,n=null){
 g.stopAuto(true);g.interrupted=null;g.engine='off';g.spool=0;g.thrust=0;g.aboardWalk=g.walk=false;g.seatMove=null;g.view=2
 const outward=vec(0,1,0).applyQuaternion(g.q)
 const pos=g.pos.clone().multiplyScalar(U).addScaledVector(outward,2.5)
 const drift=g.vel.clone().multiplyScalar(U).add(g.stationVelocity).addScaledVector(outward,n?2.2:.6)
 if(n){pos.addScaledVector(n,2);drift.addScaledVector(n,1.1)}
 g.eva={pos,drift,oxygen:180,orientation:g.q.clone(),origin:g.pos.clone().multiplyScalar(U)}
 g.message(n?'Cabin destroyed · Thrown clear of the Ranger':'Hatch open · Clear of the Ranger',5)
}
export function drift(g,dt,c){
 const e=g.eva
 e.oxygen=Math.max(0,e.oxygen-dt)
 e.pos.addScaledVector(e.drift,dt)
 e.orientation.multiply(new Quaternion().setFromEuler(new Euler((c.x||0)*dt,(c.y||0)*dt,((c.z||0)+.064)*dt,'YXZ')))
 g.pos.addScaledVector(g.vel,dt)
 g.q.multiply(new Quaternion().setFromEuler(new Euler(.19*dt,.31*dt,-.22*dt)))
 if(!e.oxygen)g.dead=true
}

// Simplified inertial and pressure model. Use impulse in N s, distance in m,
// angular momentum in kg m²/s. The spinning ring has different axial and
// transverse moments. Storing angular momentum preserves free precession.
const stationMass=1200000,shipMass=25000,Izz=stationMass*24**2,Ixy=Izz*.56
const air=101.325
export function adjustSpin(g,dt,next){
 const before=g.stationSpin
 g.stationSpin=before*next<0?0:next
 // The clock already integrated the old rate over this tick.
 g.spinBias+=(g.stationSpin-before)*dt/2
 if(g.momentum)g.momentum.addScaledVector(g.dockAxis,Izz*g.stationSpin-g.momentum.dot(g.dockAxis))
}
function stationImpulse(g,arm,impulse,U){
 const delta=impulse.clone().divideScalar(stationMass)
 g.stationVelocity.add(delta)
 if(!g.linked&&!g.eva)g.vel.addScaledVector(delta,-1/U)
 g.momentum.add(arm.clone().cross(impulse))
 g.stationSpin=g.momentum.dot(g.dockAxis)/Izz
}
export function localDamage(g,event,power,relative,U,spinRate){
 const p=event.station,q=event.ship
 const zone=Math.hypot(p.x,p.y)>17?(Math.round(Math.atan2(p.y,p.x)*6/Math.PI)+12)%12:p.x>5?13:12
 const shipZone=q.z>4.5?(Math.abs(q.x)>1.55?q.x>0?3:2:1):Math.abs(q.x)>3.6?(q.x>0?5:4):0
 const key='E'+zone,other='R'+shipZone
 event.hits=[key,other]
 if(!g.momentum){
  g.anchor=g.body[1].clone()
  g.momentum=g.dockAxis.clone().multiplyScalar(Izz*spinRate)
 }
 for(const id of event.hits){
  const ranger=id[0]==='R'
  const section=g.sections[id]??={integrity:100,pressure:ranger&&shipZone>1?null:air,area:0,
   volume:ranger?(shipZone===0?78:13):zone===12?65:zone===13?100:350}
  const before=section.integrity
  section.integrity=Math.max(0,before-(ranger?100:83)*Math.min(1,power/18)**1.35)
  if(section.integrity<=82&&section.pressure!==null){
   section.area+=.0006+.18*((100-section.integrity)/100)**3
   section.arm=(ranger?q:p).clone()
   section.normal=event.n.clone().multiplyScalar(ranger?-1:1).applyQuaternion((ranger?event.shipQ:event.stationQ).clone().invert())
  }
 }
 const arm=p.clone().applyQuaternion(event.stationQ)
 const tangent=relative.clone().addScaledVector(event.n,-relative.dot(event.n))
 const slip=tangent.clone().clampLength(0,power*.3)
 g.vel.addScaledVector(slip,-1/U)
 const impulse=event.n.clone().multiplyScalar(Math.min(0,relative.dot(event.n))*1.27-.19).add(slip).multiplyScalar(shipMass)
 // The rupture impulse separates the craft. The subsequent outflow
 // continues changing the spin until the breached compartment empties.
 if(g.sections[key].area>0){
  const blast=shipMass*.9*event.strength
  impulse.addScaledVector(event.n,-blast)
  g.vel.addScaledVector(event.n,blast/shipMass/U)
 }
 stationImpulse(g,arm,impulse,U)
}
export function pressureStep(g,dt,U){
 if(!g.momentum)return
 for(const [id,s] of Object.entries(g.sections)){
  if(!s.area||s.pressure<.001)continue
  const p=s.pressure
  // Isothermal choked outflow into vacuum. Integrate analytically to
  // avoid a negative pressure during sleep or at accelerated time.
  s.pressure=p*Math.exp(-dt*196*s.area/s.volume)
  const lostMass=(p-s.pressure)*1000*s.volume/(287*292)
  const station=id[0]==='E',rotation=station?g.stationQ:g.q
  const impulse=s.normal.clone().applyQuaternion(rotation).multiplyScalar(-lostMass*318)
  const arm=s.arm.clone().applyQuaternion(rotation)
  if(station||g.linked)stationImpulse(g,arm,impulse,U)
  else if(!g.surface&&!g.entry){
   g.vel.addScaledVector(impulse,1/(shipMass*U))
   g.omega.addScaledVector(arm.cross(impulse).applyQuaternion(g.q.clone().invert()),1/(shipMass*26))
  }
 }
 if(!g.carrier){
  const delta=g.stationVelocity.clone().multiplyScalar(dt/U)
  g.anchor.add(delta)
  // Port navigation uses velocities relative to the hub.
  if(!g.surface&&!g.entry&&g.sol===g.stationSol&&(g.eva||g.docked||g.auto?.legs||g.range<4000))g.pos.add(delta)
  // In reverse, the nearest stable axis is opposite angular momentum.
  // Aligning to positive momentum would flip the whole ship on release.
  const sign=g.momentum.dot(g.dockAxis)<0?-1:1
  const axis=g.momentum.clone().normalize().multiplyScalar(sign)
  const omega=sign*g.momentum.length()/Ixy
  const correction=new Quaternion().setFromAxisAngle(axis,omega*dt)
  g.mount.premultiply(correction).multiply(new Quaternion().setFromAxisAngle(spinAxis,-omega*dt)).normalize()
  // Dissipation in the ring damps nutation about the *new* momentum
  // vector. It never restores the old pointing or the original rpm.
  const current=spinAxis.clone().applyQuaternion(g.mount)
  const lean=new Quaternion().setFromUnitVectors(current,axis)
  g.mount.premultiply(new Quaternion().slerp(lean,1-Math.exp(-dt/19))).normalize()
  g.stationSpin=g.momentum.dot(spinAxis.clone().applyQuaternion(g.mount))/Izz
 }
}
