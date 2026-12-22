import {transom} from './airframe'
// Port-relative motion in meters. Each leg starts and ends at rest, or joins
// continuously to the next speed. Only the last 75 cm use capture speed.
// Axial positions of the two outer gasket faces in their own local frames.
export const receiver=5.45, rangerFace=transom+.14, contactRange=receiver+rangerFace
export const sealTime=12
// Shared limits for both pilot and guidance. The cap is in chart units/s.
export const speedLimit=.12, portDrive=(scale,boost=false)=>(boost?.017:.005)*scale
export const spinRamp=24,standOff=12
export const brakeRate=4.4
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
export const fuelPerDeltaV=.24,spoolRate=6
export const dockCost=a=>a.legs.reduce((sum,l)=>sum+Math.abs(l.rate1-l.rate0)*fuelPerDeltaV,.12)
export function rendezvous(from,target,axis,scale,manual=false,velocity=null,attitude=null,fuel=100){
 let start=from.clone(),legs=[],duration=0,cruise=null
 const entryVelocity=velocity?.clone()||from.clone().setScalar(0)
 function wait(seconds,label,control={}){
  legs.push({start,end:start,length:0,time:duration,seconds,rate0:0,rate1:0,label,...control})
  duration+=seconds
 }
 // Keep a straight, nose-first run already in progress. Arrest cross-track
 // drift before repointing when the pilot approaches from another heading.
 const speed=entryVelocity.length()*scale
 const approachAxis=target.clone().sub(from)
 const inbound=!manual&&speed>.001&&speed<=speedLimit*scale+.001&&attitude&&
  approachAxis.length()*scale>contactRange+100&&approachAxis.angleTo(axis.clone().negate())<1e-6&&
  entryVelocity.angleTo(approachAxis)<1e-6&&axis.clone().set(0,0,-1).applyQuaternion(attitude).angleTo(approachAxis)<1e-6
 if(!inbound&&speed>.001){
  wait(2,'Arresting drift',{brake:true})
  legs[0].rate0=entryVelocity.length()*scale
  start=start.clone().addScaledVector(entryVelocity,1/brakeRate)
 }
 const delta=start.clone().sub(target).multiplyScalar(scale)
 const forward=delta.dot(axis),side=delta.clone().addScaledVector(axis,-forward)
 function leg(end,rate0,rate1,label,control={}){
  const length=end.distanceTo(start)*scale
  if(length<.00001)return
  const seconds=2*length/(rate0+rate1)
  const accel=end.clone().sub(start).normalize().multiplyScalar((rate1-rate0)/seconds)
  legs.push({start,end,length,time:duration,seconds,rate0,rate1,label,accel,...control})
  duration+=seconds;start=end
 }
 function pulse(to,v0,v1,drive,label,extra={}){
  leg(to,v0,v1,label,{drive,boost:true,...extra})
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
 // Match the player's boost and top speed. A triangular velocity profile
 // fits short runs. Longer ones coast only after hitting the speed limit.
 // Keep fuel for an equal braking pulse, station keeping and final closure.
 const accel=portDrive(scale,true)
 const initial=inbound?speed:0
 // Integrate the same exponential throttle rise as portMotion. Cut the
 // main engine at cruise speed, then cover the remaining distance by inertia.
 function burnAndCoast(point,top,to){
  if(top>initial){
   const impulse=(top-initial)/accel
   let low=impulse,high=impulse+1/spoolRate
   for(let i=0;i<36;i++){
    const t=(low+high)/2
    if(t+Math.expm1(-spoolRate*t)/spoolRate<impulse)low=t
    else high=t
   }
   const seconds=high,length=initial*seconds+accel*(.5*seconds**2-impulse/spoolRate)
   const end=point(length)
   legs.push({start,end,length,time:duration,seconds,rate0:initial,rate1:top,
    ramp:accel,drive:1,boost:true,label:'Main burn'})
   duration+=seconds;start=end
  }
  leg(point(to),top,top,'Coasting',{drive:0,coast:true})
 }
 // On an oblique approach, intercept the extended port axis upstream.
 // Brake while turning for the straight run so the pitch-over and final
 // closure are axial. Short and fuel-limited approaches keep the direct run.
 let intercept=null
 const gate=at(Math.min(260,forward*.75))
 const along=gate.distanceTo(start)*scale
 const available=fuel-dockCost({legs})-1.6
 if(!manual&&!bypass&&!inbound&&attitude&&forward>200&&side.length()>Math.max(3,.03*forward)&&available>20){
  const dir=gate.clone().sub(start).normalize()
  const nose=dir.clone().set(0,0,-1).applyQuaternion(attitude)
  const pointing=attitude.clone().setFromUnitVectors(nose,dir).multiply(attitude)
  const turnStart=duration,turnSeconds=.5+slewTime(nose.angleTo(dir))
  const origin=start.clone()
  const point=d=>origin.clone().addScaledVector(dir,d/scale)
  const peak=Math.min(speedLimit*scale,Math.sqrt(along*accel),available/(4*fuelPerDeltaV))
  wait(turnSeconds,'Turning to intercept')
  const cutoff=along-peak/brakeRate
  burnAndCoast(point,peak,cutoff)
  const brakeStart=duration
  legs.push({start,end:gate,length:along-cutoff,time:duration,seconds:3,rate0:peak,rate1:0,
   brake:true,damping:true,label:'Aligning with port'})
  start=gate;duration+=3
  intercept={pointing,turnStart,turnSeconds,brakeStart,peak}
  attitude=pointing
 }
 const length=start.distanceTo(end)*scale
 const budget=Math.max(0,fuel-dockCost({legs})-1.6)
 const cap=Math.min(speedLimit*scale,Math.sqrt(length*accel+initial**2),budget/(2*fuelPerDeltaV)+initial/2)
 // Starting on short final with the nose still toward the hub also calls
 // for a pitch-over. A ship already backing in just trims on the jets.
 const noseIn=attitude&&axis.clone().set(0,0,-1).applyQuaternion(attitude).dot(axis)<-.5
 const burn=(length>=36||!manual&&noseIn&&length>6)&&range>align&&cap>.5
 if(burn&&!manual&&!bypass&&length>20&&(cap>4||inbound)){
  const p=start.clone(),dir=end.clone().sub(p).normalize()
  const point=d=>p.clone().addScaledVector(dir,d/scale)
  const current=attitude&&dir.clone().set(0,0,-1).applyQuaternion(attitude)
  const pointing=current&&attitude.clone().setFromUnitVectors(current,dir).multiply(attitude)
  const turnStart=intercept?.brakeStart??duration,turnSeconds=inbound?0:current?Math.max(1.5,.5+slewTime(current.angleTo(dir))):21
  if(turnSeconds>duration-turnStart)wait(turnSeconds-(duration-turnStart),'Aligning for burn')
  // Intersect the actual approach line with the 100 m sphere around the
  // receiver. On short runs reserve some distance for a nose-first burn.
  const axial=-align*dir.dot(axis),radius=100+contactRange
  const left=Math.min(inbound&&initial>12?length:length*.88,Math.sqrt(radius**2-align**2+axial**2)-axial)
  const straight=length-left
  // Reserve two seconds of unpowered flight before pitching over.
  const top=Math.max(initial,Math.min(cap,Math.sqrt(initial**2+2*(straight-initial/spoolRate)*accel+(2*accel)**2)-2*accel))
  burnAndCoast(point,top,straight)
  const flipStart=duration,flipSeconds=5.6,brakeSeconds=1.5
  // The pilot's velocity brake works while pitching. Solve its cutoff
  // speed so the full flip, coast and aft burn finish at stand-off.
  const brakeTime=v=>Math.log(top/v)/brakeRate
  const distance=v=>(top-v)/brakeRate+v*(flipSeconds+.16-brakeTime(v)+brakeSeconds/2+1/6)
  let lo=0,hi=top
  for(let i=0;i<36;i++){
   const v=(lo+hi)/2
   if(distance(v)<left)lo=v
   else hi=v
  }
  const entry=hi
  if(top-entry>1e-6){
   const seconds=brakeTime(entry),travel=(top-entry)/brakeRate
   const atBrake=point(straight)
   start=point(straight+travel)
   legs.push({start:atBrake,end:start,length:travel,time:duration,seconds,rate0:top,rate1:entry,brake:true,damping:true,label:'Flipping'})
   duration+=seconds
  }else start=point(straight)
  const cutoff=point(length-entry/6)
  pulse(point(length-entry*(brakeSeconds/2+1/6)),entry,entry,0,'Flipping')
  pulse(cutoff,entry,0,entry/(accel*brakeSeconds),'Braking burn',{brakeBurn:true})
  // The throttle tail carries the ship from cutoff to stand-off.
  start=end
  wait(2.6,'Settling',{drive:0,boost:true})
  cruise={rapid:true,intercept,dir,pointing,turnStart,turnSeconds,flipStart,flipSeconds,peak:top,entry,
   rollStart:flipStart+flipSeconds*.35,rollEnd:duration,finish:duration-2.6}
 }else if(burn){
  // Shed cruise speed nose-first. Reserve the entire pitch, throttle lag
  // and a short aft-first braking pulse inside the last 50 m to the hub.
  const flipSeconds=slewTime(Math.PI),lead=1.5,brakeSeconds=1.5
  const coast=lead+flipSeconds+.25,reverse=accel*.28
  const entry=Math.min(cap*.9,.75*length/coast,(manual?23:50-align)/(coast-lead+brakeSeconds/2+1/6))
  const flipRun=entry*coast,stop=entry*brakeSeconds/2
  const available=length-flipRun-stop
  // Fit both ramps and a short coast even on a short manual handoff.
  // The first moment of the rising thrust costs at most a / (2 k²).
  const inverse=1/accel+1/reverse,lag=1/spoolRate+.2
  const room=2*available+entry**2/reverse-accel/spoolRate**2
  const top=Math.min(cap,(Math.sqrt(lag**2+inverse*room)-lag)/inverse)
  const slow=.5*(top*top-entry*entry)/reverse
  const p=start.clone(),dir=end.clone().sub(p).normalize()
  const point=d=>p.clone().addScaledVector(dir,d/scale)
  const turnStart=duration
  const current=attitude?dir.clone().set(0,0,-1).applyQuaternion(attitude):null
  const pointing=current?attitude.clone().setFromUnitVectors(current,dir).multiply(attitude):null
  const turnSeconds=current?Math.max(1.5,.5+slewTime(current.angleTo(dir))):21
  wait(turnSeconds,'Aligning for burn')
  burnAndCoast(point,top,available-slow-top/spoolRate)
  // The reference is ahead of the ship until the opposing burns settle.
  start=point(available-slow)
  pulse(point(available),top,entry,-reverse/accel,'Slowing for flip')
  const flipStart=duration+lead
  pulse(point(length-stop),entry,entry,0,'Flipping')
  pulse(end,entry,0,entry/(accel*brakeSeconds),'Braking burn',{brakeBurn:true})
  // Let the same throttle tail as manual flight finish before trimming onto the axis.
  wait(2.6,'Settling',{drive:0,boost:true})
  const finish=duration
  const trim=dir.clone().negate().angleTo(axis)
  if(trim>.00001)wait(slewTime(trim)+.25,'Trimming onto axis')
  cruise={dir,turnStart,turnSeconds,pointing,flipStart,flipSeconds,finish,rollStart:duration,peak:top,entry}
  // Nine seconds accommodates even a half roll at close-range RCS limits.
  wait(9,'Rolling level')
  cruise.rollEnd=duration
 }else if(length>.00001)lineTo(end,2.4,'Rendezvous')
 // Bring the aft collar on axis before rolling. Allow the same yaw and
 // pitch authority as a pilot, including on a restart right at the port.
 if(!cruise&&duration<21)wait(21-duration,'Turning aft')
 if(bypass)lineTo(at(align),2.4,'Port alignment')
 const spinStart=duration
 if(!manual){
  // Free translation authority is .08 m/s². Keep margin for corrections.
  // Compute a continuous acceleration/braking profile from available range.
  wait(cruise?.rapid?5:spinRamp,'Matching spin')
  const gap=align-contactRange,trim=.074,final=.115,run=gap-.75
  if(run>final*final/(2*trim)){
   const top=Math.sqrt(trim*run+.5*final*final)
   leg(at(align-.5*top*top/trim),0,top,'Closing')
   leg(at(contactRange+.75),top,final,'Braking for contact')
   leg(at(contactRange),final,final,'Soft capture')
  }else{
   // From rest at the gasket there may be no translational leg at all.
   lineTo(at(contactRange),final,'Soft capture')
  }
 }
 return {legs,cruise,entryVelocity,spinStart,spinSeconds:cruise?.rapid?5:spinRamp,contact:duration,duration:manual?duration:duration+sealTime}
}
export function approach(a){
 const leg=a.legs.find(l=>a.elapsed<=l.time+l.seconds+1e-8)||a.legs.at(-1)
 a.drive=leg?.drive;a.brake=!!leg?.brake;a.boost=!!leg?.boost;a.coast=!!leg?.coast
 if(!leg)return a.from
 const t=Math.min(leg.seconds,Math.max(0,a.elapsed-leg.time))
 const impulse=leg.ramp?t+Math.expm1(-spoolRate*t)/spoolRate:0
 const v=leg.ramp?leg.rate0+leg.ramp*impulse:leg.damping?leg.rate0*Math.exp(-brakeRate*t):leg.rate0+(leg.rate1-leg.rate0)*t/leg.seconds
 a.stage=leg.label;a.rate=v;a.force=leg.accel;a.velocity=leg.end.clone().sub(leg.start).setLength(v)
 if(!leg.length)return leg.start.clone()
 if(leg.ramp)return leg.start.clone().lerp(leg.end,(leg.rate0*t+leg.ramp*(.5*t*t-impulse/spoolRate))/leg.length)
 if(leg.damping)return leg.start.clone().lerp(leg.end,(leg.rate0-v)/(leg.rate0-leg.rate1))
 return leg.start.clone().lerp(leg.end,(leg.rate0+v)*t*.5/leg.length)
}
