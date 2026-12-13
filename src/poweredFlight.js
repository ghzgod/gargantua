import {Euler} from 'three'
import {clamp} from './render'
import {gravity} from './gravity'
import {terrain} from './terrain'

// A manual handoff retains the instantaneous attitude, velocity and rates.
// Landing guidance and ascent guidance always require separate commands.
export function manual(g){
 if(g.assisting)g.resumeClimb=!!(g.entry?.departing||g.surface?.phase==='up')
 g.guided=false
 const s=g.surface
 if(g.entry)g.entry.departing=false
 if(!s||s.phase==='landed')return
 if(s.guided||s.phase==='up'&&!s.manualLift||!s.free){
  const angles=new Euler().setFromQuaternion(s.attitude,'YXZ')
  s.pitch=angles.x;s.bank=angles.z;s.yaw=angles.y
  s.abortAttitude=null
 }
 s.free=true;s.guided=false;s.manualLift=true
}
export function lockHeight(g){
 if(g.assisting)return
 const s=g.surface,e=g.entry
 if(!s&&!e||s&&(s.out||s.impact||s.hatch||s.flood&&s.flood!=='ready')||!g.fuel||g.engine!=='ready')return
 const target=s||e
 if(target.hold!=null){target.hold=null;g.message('Altitude hold off',1.6);return}
 if(s?.phase==='landed'){s.phase='up';s.manualLift=true;s.guided=false;s.h=Math.max(0,s.heave);s.heave=s.heaveRate=0}
 manual(g)
 g.liftJet=null
 target.hold=s?Math.max(s.h,1):e.alt
 g.message('Altitude hold · '+target.hold.toFixed(1)+' m',2)
}
// Keep one throttle across entry, surface flight and escape. Start a new
// press at the actual output, including any thrust left from the last tap.
export function spoolLift(g,dt,pressed){
 const s=g.surface
 if(!g.fuel||g.engine!=='ready'||!(s||g.entry||g.liftAxis)||s&&(s.out||s.hatch||!s.crewInside||s.impact||s.flood&&s.flood!=='ready')){
  g.liftJet=null
  return
 }
 if(pressed){
  const power=Math.min(1,g.liftPower+dt/.46)
  g.liftJet={power,peak:power,released:0}
 }else if(g.liftJet){
  const jet=g.liftJet
  jet.released+=dt
  const t=clamp((jet.released-.24)/1.76,0,1)
  jet.power=jet.peak*(1-t*t*(3-2*t))
  if(t===1)g.liftJet=null
 }
}
// Positive sink is downward. Hold height using feedback and gravity feed-forward.
// The force is limited, so arresting a high sink rate requires real clearance.
export function liftDemand(f,h,gravityNow,passive,limit,vertical,brake){
 if(vertical)f.hold=null
 if(vertical&&!brake)return limit*vertical
 if(f.hold!=null)return clamp(gravityNow-passive+1.6*(f.hold-h)+2.53*f.sink,0,limit)
 if(brake)return clamp(gravityNow-passive+f.sink*2.35,0,limit)
 return 0
}
// Stabilize drift only when the pilot has requested a hold and released
// translation. Acceleration is bounded by the remaining jet authority.
export function driftBrake(speed,limit,lift){
 return Math.min(speed*1.6,16,Math.sqrt(Math.max(0,limit*limit-lift*lift)))
}
export function poweredFlight(g,s,dt,c){
 const {drive=0,brake=false,x=0,y=0,side=0,boost=false}=c
 const weight=gravity[s.id]/(1+s.h/(s.local.radius*s.local.scale))**2
 const air=Math.exp(-s.h/4200),limit=gravity[s.id]+17
 const powered=g.fuel>0&&g.engine==='ready'
 const approach=(v,goal,acc)=>v+clamp(goal-v,-acc*dt,acc*dt)
 // Control a rate, never spring pitch back to a canned attitude on release.
 s.pitchRate=approach(s.pitchRate,clamp(x,-1,1)*.27,.35)
 s.yawRate=approach(s.yawRate,clamp(y,-1,1)*.41,.49)
 s.pitch=clamp(s.pitch+s.pitchRate*dt,-1.56,1.56)
 s.yaw+=s.yawRate*dt
 s.rollRate+=dt*(3.45*(clamp(s.yawRate*.82-side*.32,-.59,.59)-s.bank)-3.36*s.rollRate)
 s.bank+=s.rollRate*dt
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
 const forward=-sn*s.vx-cs*s.vz,cross=cs*s.vx-sn*s.vz
 const speed=Math.hypot(s.vx,s.vz)
 g.thrust=powered?approach(g.thrust,brake?0:drive,3.8):0
 const acceleration=(boost?25:16)*g.thrust
 // Powered lifting body. Dynamic pressure builds with forward airspeed.
 // Trim to one gravity in level powered flight, with less authority in a bank.
 s.transition=Math.sqrt(weight/(.0046*air))
 const q=Math.max(0,forward)**2*.0046*air
 const demand=clamp(Math.max(0,g.thrust)*2,0,1)
 const share=clamp(q/weight,0,1)*demand
 const wing=share*clamp(weight+1.32*s.sink,-3,weight*1.65)*Math.cos(s.bank)*Math.max(0,Math.cos(s.pitch))
 const passive=wing+acceleration*Math.sin(s.pitch)+.00051*air*s.sink*Math.abs(s.sink)
 const lift=powered?liftDemand(s,s.h,weight,passive,limit,g.liftJet?.power,brake):0
 const arrest=powered&&s.hold!=null&&!drive&&!side?driftBrake(speed,limit,lift):0
 g.liftPower=Math.hypot(lift,arrest)/limit
 s.hover=!!brake||s.hold!=null
 s.airspeed=Math.max(0,forward);s.support=share
 s.sink+=dt*(weight-passive-lift)
 s.h+=dt*(-s.sink)
 const thrust=acceleration*Math.cos(s.pitch)
 const lateral=side*9-cross*(.22+.025*speed)-wing*Math.sin(s.bank)
 // Present the broad underside to the flow in a flare or extend the brakes.
 const aoa=s.pitch+Math.atan2(s.sink,Math.max(1,forward))
 const drag=arrest/Math.max(.001,speed)+air*speed*(.00057+.0034*Math.sin(aoa)**2+(c.precision?.004:0)+g.gearTravel*.0008)+(brake?1.27:0)
 s.vx+=dt*(-sn*thrust+cs*lateral-drag*s.vx)
 s.vz+=dt*(-cs*thrust-sn*lateral-drag*s.vz)
 s.shipX+=s.vx*dt;s.shipZ+=s.vz*dt
 s.phase=s.sink<0||s.hover?'up':'down'
 if(!powered){s.hold=null;s.hover=false;g.thrust=g.liftPower=0}
 const level=terrain(s.shipX,s.shipZ,s.id)
 const agl=s.h-level
 s.clearance=agl
 const stop=Math.max(0,s.sink)**2/(2*17)
 s.unsafe=s.sink>4.5&&agl<stop+Math.max(24,s.sink*2)
 if(s.unsafe&&!s.alerted){g.say('hotentry');s.alerted=true}
 if(!s.unsafe&&s.sink<2)s.alerted=false
 if(agl<=0){
  s.h=level
  if(s.sink>(g.gearTravel>.96?5:2.4)||speed>(g.gearTravel>.96?13:7)||Math.abs(s.pitch)>.32||Math.abs(s.bank)>.4){
   s.crash='Hard landing';s.impact=.01;g.thrust=g.liftPower=0
   g.message('Impact · Excess speed or bank',3)
  }else{
   g.resumeClimb=false;s.heave=level;s.h=0;s.phase='landed';s.hold=null;s.free=s.manualLift=false
   s.sink=s.vx=s.vz=s.pitch=s.bank=s.pitchRate=s.rollRate=s.yawRate=0
   s.touch=s.t;s.run=0;s.waveOrigin=s.shipZ;s.abort=false
   g.liftJet=null;g.thrust=g.liftPower=0;g.message(g.gear?'Touchdown · Engines idle':'Belly landing · Engines idle')
  }
 }
}
