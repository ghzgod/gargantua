// Port-relative motion in meters. Each leg starts and ends at rest, or joins
// continuously to the next speed. Only the last 75 cm use capture speed.
// Axial positions of the two outer gasket faces in their own local frames.
export const receiver=5.79, rangerFace=9.21, contactRange=receiver+rangerFace
export const sealTime=12
// Shared limits for both pilot and guidance. The cap is in chart units/s.
export const speedLimit=.12, portDrive=(scale,boost=false)=>(boost?.017:.005)*scale
export const spinRamp=24,standOff=90
export const fuelPerDeltaV=.24,hotelLoad=.00018
export const dockCost=a=>a.legs.reduce((sum,l)=>sum+Math.abs(l.rate1-l.rate0)*fuelPerDeltaV+l.seconds*hotelLoad,.12)
export function rendezvous(from,target,axis,scale,manual=false,velocity=null,attitude=null,fuel=100){
 let start=from.clone(),legs=[],duration=0,cruise=null
 const entryVelocity=velocity?.clone()||from.clone().setScalar(0)
 function wait(seconds,label,control={}){
  legs.push({start,end:start,length:0,time:duration,seconds,rate0:0,rate1:0,label,...control})
  duration+=seconds
 }
 // Cancel relative drift with the same brake as the pilot before repointing.
 if(entryVelocity.length()*scale>.001){
  wait(2,'Arresting drift',{brake:true})
  legs[0].rate0=entryVelocity.length()*scale
  start=start.clone().addScaledVector(entryVelocity,1/4.4)
 }
 const delta=start.clone().sub(target).multiplyScalar(scale)
 const forward=delta.dot(axis),side=delta.clone().addScaledVector(axis,-forward)
 function leg(end,rate0,rate1,label){
  const length=end.distanceTo(start)*scale
  if(length<.00001)return
  const seconds=2*length/(rate0+rate1)
  const accel=end.clone().sub(start).normalize().multiplyScalar((rate1-rate0)/seconds)
  legs.push({start,end,length,time:duration,seconds,rate0,rate1,label,accel})
  duration+=seconds;start=end
 }
 function lineTo(end,cap,label){
  const speed=Math.min(cap,Math.sqrt(end.distanceTo(start)*scale*.022))
  const p=start.clone()
  leg(p.clone().lerp(end,.15),0,speed,label)
  leg(p.clone().lerp(end,.85),speed,speed,label)
  leg(end,speed,0,label)
 }
 const at=d=>target.clone().addScaledVector(axis,d/scale)
 const range=start.distanceTo(target)*scale
 const align=manual?86:Math.max(contactRange,Math.min(contactRange+standOff,range))
 const end=at(align)
 const route=end.clone().sub(start).multiplyScalar(scale)
 const nearest=delta.clone().addScaledVector(route,Math.max(0,Math.min(1,-delta.dot(route)/Math.max(route.lengthSq(),1e-10))))
 const bypass=(forward<0||forward<46&&side.length()>3)&&nearest.length()<45
 if(bypass){
  const direction=side.length()>.1?side.normalize():axis.clone().cross(Math.abs(axis.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize()
  // Brake at a point outside the rotating modules. Pick the narrowest
  // safe offset for this line of sight, then translate onto the port axis.
  let off=55
  if(range<65)lineTo(at(forward).addScaledVector(direction,55/scale),1.5,'Ring clearance')
  else for(;off<400;off+=5){
   const path=route.clone().addScaledVector(direction,off)
   if(delta.clone().addScaledVector(path,Math.max(0,Math.min(1,-delta.dot(path)/path.lengthSq()))).length()>45)break
  }
  end.addScaledVector(direction,off/scale)
 }
 const length=start.distanceTo(end)*scale
 // Match the player's boost and top speed. A triangular velocity profile
 // fits short runs. Longer ones coast only after hitting the speed limit.
 // Keep fuel for an equal braking pulse, station keeping and final closure.
 const budget=Math.max(0,fuel-dockCost({legs})-1.6)
 const accel=portDrive(scale,true)
 const cap=Math.min(speedLimit*scale,Math.sqrt(length*accel),budget/(2*fuelPerDeltaV))
 if(length>=36&&range>contactRange+standOff&&cap>.5){
  const burn=cap/accel
  const p=start.clone(),dir=end.clone().sub(p).normalize()
  const run=.5*cap*burn,point=d=>p.clone().addScaledVector(dir,d/scale)
  const turnStart=duration
  const current=attitude?dir.clone().set(0,0,-1).applyQuaternion(attitude):null
  const pointing=current?attitude.clone().setFromUnitVectors(current,dir).multiply(attitude):null
  const turnSeconds=current?Math.max(1.5,.9+current.angleTo(dir)*6):21
  wait(turnSeconds,'Aligning for burn')
  function pulse(to,v0,v1,drive,label){
   leg(to,v0,v1,label)
   Object.assign(legs.at(-1),{drive,boost:true})
  }
  pulse(point(run),0,cap,1,'Main burn')
  if(length-2*run>1e-5)pulse(point(length-run),cap,cap,0,'Rendezvous')
  pulse(end,cap,0,-1,'Braking')
  // Let the same throttle tail as manual flight finish before turning.
  wait(2.6,'Settling',{drive:0,boost:true})
  cruise={dir,turnStart,turnSeconds,pointing,finish:duration,peak:cap}
 }else if(length>.00001)lineTo(end,2.4,'Rendezvous')
 // Bring the aft collar on axis before rolling. Allow the same yaw and
 // pitch authority as a pilot, including on a restart right at the port.
 const turnStart=cruise?.finish||0
 if(duration-turnStart<21)wait(21-(duration-turnStart),'Turning aft')
 if(bypass)lineTo(at(align),2.4,'Port alignment')
 const spinStart=duration
 if(!manual){
  // Free translation authority is .08 m/s². Keep margin for corrections.
  // Compute a continuous acceleration/braking profile from available range.
  const gap=align-contactRange,trim=.074,final=.115,run=gap-.75
  if(run>final*final/(2*trim)){
   const top=Math.sqrt(trim*run+.5*final*final)
   const delay=spinRamp+6-((2*top-final)/trim+.75/final)
   if(delay>0)wait(delay,'Holding clear')
   leg(at(align-.5*top*top/trim),0,top,'Closing')
   leg(at(contactRange+.75),top,final,'Braking for contact')
   leg(at(contactRange),final,final,'Soft capture')
  }else{
   // From rest at the gasket there may be no translational leg at all.
   wait(spinRamp+6,'Holding clear')
   lineTo(at(contactRange),final,'Soft capture')
  }
 }
 return {legs,cruise,entryVelocity,spinStart,contact:duration,duration:manual?duration:duration+sealTime}
}
export function approach(a){
 const leg=a.legs.find(l=>a.elapsed<=l.time+l.seconds+1e-8)||a.legs.at(-1)
 a.drive=leg?.drive;a.brake=!!leg?.brake;a.boost=!!leg?.boost
 if(!leg)return a.from
 const t=Math.min(leg.seconds,Math.max(0,a.elapsed-leg.time))
 const v=leg.rate0+(leg.rate1-leg.rate0)*t/leg.seconds
 a.stage=leg.label;a.rate=v;a.force=leg.accel;a.velocity=leg.end.clone().sub(leg.start).setLength(v)
 if(!leg.length)return leg.start.clone()
 return leg.start.clone().lerp(leg.end,(leg.rate0+v)*t*.5/leg.length)
}
