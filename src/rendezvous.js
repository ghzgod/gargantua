// Port-relative motion in meters. Each leg starts and ends at rest, or joins
// continuously to the next speed. Only the last 75 cm use capture speed.
// Axial positions of the two outer gasket faces in their own local frames.
export const receiver=5.79, rangerFace=9.21, contactRange=receiver+rangerFace
export const sealTime=12
// Shared limits for both pilot and guidance. The cap is in chart units/s.
export const speedLimit=.12, portDrive=(scale,boost=false)=>(boost?.017:.005)*scale
export const spinRamp=24,standOff=90
// Ranger pitch and yaw reaction control: top rate rad/s and angular acceleration rad/s^2.
export const turnRate=.262,turnAccel=.22
// A pilot's flip: full torque up to a held rate, then full counter-torque to stop on the mark.
// Scheduled at 90% of the rate and 80% of the torque so the controller tracks it with margin.
const flipRate=turnRate*.9,flipAccel=turnAccel*.8
export function slewTime(angle){const ramp=flipRate/flipAccel;return angle<flipRate*ramp?2*Math.sqrt(angle/flipAccel):angle/flipRate+ramp}
export function slewFraction(t,angle){
 const T=slewTime(angle),peak=Math.min(flipRate,flipAccel*T/2),ramp=peak/flipAccel
 t=Math.min(Math.max(t,0),T)
 const done=t<ramp?.5*flipAccel*t*t:t>T-ramp?angle-.5*flipAccel*(T-t)**2:.5*peak*ramp+peak*(t-ramp)
 return angle>0?done/angle:1
}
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
  // Flip and burn, as a pilot would: point at the port, burn, coast, flip end over end
  // close in, then brake on the main engines with the aft already leading toward the port.
  // The coast is stretched to fit the flip by lowering the peak speed if the run is short.
  const flipSeconds=slewTime(Math.PI),slack=flipSeconds+1.5
  const top=Math.min(cap,(-slack+Math.sqrt(slack*slack+4*length/accel))*accel/2)
  const burn=top/accel
  const p=start.clone(),dir=end.clone().sub(p).normalize()
  const run=.5*top*burn,point=d=>p.clone().addScaledVector(dir,d/scale)
  const turnStart=duration
  const current=attitude?dir.clone().set(0,0,-1).applyQuaternion(attitude):null
  const pointing=current?attitude.clone().setFromUnitVectors(current,dir).multiply(attitude):null
  const turnSeconds=current?Math.max(1.5,.9+current.angleTo(dir)*6):21
  wait(turnSeconds,'Aligning for burn')
  function pulse(to,v0,v1,drive,label,extra={}){
   leg(to,v0,v1,label)
   Object.assign(legs.at(-1),{drive,boost:true,...extra})
  }
  pulse(point(run),0,top,1,'Main burn')
  const flipRun=top*slack
  if(length-2*run>flipRun+.5)pulse(point(length-run-flipRun),top,top,0,'Coasting')
  const flipStart=duration+.5
  pulse(point(length-run),top,top,0,'Flipping')
  pulse(end,top,0,1,'Braking burn',{brakeBurn:true})
  // Let the same throttle tail as manual flight finish before trimming onto the axis.
  wait(2.6,'Settling',{drive:0,boost:true})
  // Only the small turn from the braking line onto the port axis is left.
  const settle=Math.max(3,.9+dir.clone().negate().angleTo(axis)*6)
  cruise={dir,turnStart,turnSeconds,pointing,flipStart,flipSeconds,settle,finish:duration,peak:top}
 }else if(length>.00001)lineTo(end,2.4,'Rendezvous')
 // Bring the aft collar on axis before rolling. Allow the same yaw and
 // pitch authority as a pilot, including on a restart right at the port.
 const turnStart=cruise?.finish||0,turnFor=cruise?.settle||21
 if(duration-turnStart<turnFor)wait(turnFor-(duration-turnStart),cruise?'Trimming onto axis':'Turning aft')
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
