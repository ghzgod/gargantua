import {Euler} from 'three'
import {clamp} from './render'
import {gravity} from './gravity'
import {contactFloor} from './terrain'
import {airlockReady} from './airlock'
import {airDensity,planetRadius} from './atmosphere'

// A manual handoff retains the instantaneous attitude, velocity and rates.
// Landing guidance and ascent guidance always require separate commands.
export function manual(g){
 if(g.surface)g.surface.recovering=false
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
 s.explore=false;s.free=true;s.guided=false;s.manualLift=true
}
export function lockHeight(g){
 if(g.assisting)return
 const s=g.surface,e=g.entry
 if(!s&&!e||!airlockReady(s)||s&&(s.impact||s.flood&&s.flood!=='ready')||!g.fuel||g.engine!=='ready')return
 const target=s||e
 if(target.hold!=null){target.hold=null;g.message('Altitude hold off',1.6);return}
 if(s?.phase==='landed'){s.phase='up';s.manualLift=true;s.guided=false;s.h=Math.max(0,s.heave);s.heave=s.heaveRate=0}
 manual(g)
 g.liftJet=null
 target.hold=s?Math.max(s.h,1):e.alt
 g.message('Altitude hold · '+target.hold.toFixed(1)+' m',2)
}
// The hover mark is static balance, before aerodynamic or forward thrust.
export function hoverPower(g){
 const s=g.surface,e=g.entry
 if(!s&&!e)return 0
 const id=s?.id??e.id,h=s?s.h+s.heave:e.alt
 return weightAt(id,h)/(gravity[id]+17)
}
export const weightAt=(id,h)=>gravity[id]/(1+h/planetRadius[id])**2

// One valve across both flight scales. A full-power cut takes 120 ms.
// A small pulse stops sooner and a new command ramps from actual output.
export function spoolLift(g,dt,pressed,setting=0){
 const s=g.surface
 if(!g.fuel||g.engine!=='ready'||!(s||g.entry||g.liftAxis)||!airlockReady(s)||s&&(s.impact||s.flood&&s.flood!=='ready')){
  g.liftJet=null
  return
 }
 const target=pressed?1:clamp(setting,0,1)
 const current=g.liftJet?.power??0
 const power=current+clamp(target-current,-dt/.12,dt/.46)
 g.liftJet=power>0?{power}:null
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
 const initialFloor=contactFloor(s)
 const {drive=0,brake=false,x=0,y=0,side=0,boost=false}=c
 const weight=weightAt(s.id,s.h+s.heave)
 const air=airDensity(s.id,s.h),limit=gravity[s.id]+17
 const powered=g.fuel>0&&g.engine==='ready'
 const approach=(v,goal,acc)=>v+clamp(goal-v,-acc*dt,acc*dt)
 // Control a rate, never spring pitch back to a canned attitude on release.
 s.pitchRate=approach(s.pitchRate,clamp(x,-1,1)*.27,.35)
 s.yawRate=approach(s.yawRate,clamp(y,-1,1)*.41,.49)
 s.pitch=clamp(s.pitch+s.pitchRate*dt,-1.56,1.56)
 // A coordinated bank turns the flight path through the horizontal lift component.
 const along=Math.max(0,-Math.sin(s.yaw)*s.vx-Math.cos(s.yaw)*s.vz)
 const load=clamp(.0046*air*along*along/weight,0,1)
 s.yaw+=(s.yawRate*(1-.83*load)+load*weight*Math.tan(s.bank)/Math.max(14,along))*dt
 s.rollRate+=dt*(3.45*(clamp((c.z||0)*1.13+s.yawRate*1.65-side*.32,-1.13,1.13)-s.bank)-3.36*s.rollRate)
 s.bank+=s.rollRate*dt
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
 const forward=-sn*s.vx-cs*s.vz,cross=cs*s.vx-sn*s.vz
 const speed=Math.hypot(s.vx,s.vz)
 g.thrust=powered?approach(g.thrust,brake?0:drive,3.8):0
 const acceleration=(boost?25:16)*g.thrust
 // The wing deflects airflow. Its force is perpendicular to the flight
 // path and stalls at high incidence. Level, zero-incidence lift is zero.
 const path=Math.atan2(-s.sink,Math.max(0,forward))
 const aoa=s.pitch-path
 const q=Math.max(0,forward)**2*.0046*air
 const normal=clamp(q*Math.sin(2*aoa),-24,24)
 const wing=normal*Math.cos(s.bank)*Math.cos(path)
 const passive=wing+acceleration*Math.sin(s.pitch)+.00051*air*s.sink*Math.abs(s.sink)
 const lift=powered?liftDemand(s,s.h,weight,passive,limit,g.liftJet?.power,brake):0
 const arrest=powered&&s.hold!=null&&!drive&&!side?driftBrake(speed,limit,lift):0
 g.liftPower=Math.hypot(lift,arrest)/limit
 s.hover=!!brake||s.hold!=null
 s.airspeed=Math.max(0,forward);s.support=wing/weight
 s.sink+=dt*(weight-passive-lift)
 s.h+=dt*(-s.sink)
 const thrust=acceleration*Math.cos(s.pitch)-normal*Math.cos(s.bank)*Math.sin(path)
 const lateral=(powered?side*9:0)-cross*(.22+.025*speed)-normal*Math.sin(s.bank)
 // Present the broad underside to the flow in a flare or extend the brakes.
 const drag=arrest/Math.max(.001,speed)+air*speed*(.00057+.00048*Math.max(0,(normal/weight)**2-1)+.0034*Math.sin(aoa)**2+(c.precision?.004:0)+g.gearTravel*.0008)+(brake?1.27:0)
 s.vx+=dt*(-sn*thrust+cs*lateral-drag*s.vx)
 s.vz+=dt*(-cs*thrust-sn*lateral-drag*s.vz)
 s.shipX+=s.vx*dt;s.shipZ+=s.vz*dt
 s.phase=s.sink<0||s.hover?'up':'down'
 if(!powered){s.hold=null;s.hover=false;g.thrust=g.liftPower=0}
 const level=contactFloor(s)
 const agl=s.h-level
 s.clearance=agl
 const stop=Math.max(0,s.sink)**2/(2*17)
 s.unsafe=s.sink>4.5&&agl<stop+Math.max(24,s.sink*2)
 if(s.unsafe&&g.t>=(s.nextWarning||0)){
  const critical=agl<=stop
  g.say('hotentry');s.alerted=true;s.nextWarning=g.t+(critical?5:9)
  g.message((critical?'Critical · ':'')+'Brake to '+Math.max(2,Math.floor(Math.sqrt(4.65*Math.max(0,agl))))+' m/s descent',4)
 }
 if(!s.unsafe&&s.sink<2)s.alerted=false
 if(agl<=0){
  s.h=level
  const gear=g.gearTravel>.96
  // Contact damage follows closing speed into the slope. A grazing pass
  // can scrape the skids without losing all forward momentum.
  const normalSpeed=Math.max(0,s.sink+(level-initialFloor)/dt)
  const tilted=Math.abs(s.pitch)>.32||Math.abs(s.bank)>.4
  const excess=Math.max(0,normalSpeed-(gear&&!tilted?5:2.4),(speed-(gear?13:7))*.06)
  if(excess>0)g.integrity=Math.max(0,g.integrity-8*excess**1.25)
  if(!g.integrity||excess>5){
   s.crash=s.id===2?'Water impact':'Terrain collision';s.impact=.01;g.liftJet=null;g.thrust=g.liftPower=0
   g.message(s.crash,3)
  }else{
   g.resumeClimb=false;s.h=0;s.phase='landed';s.hold=null;s.free=s.manualLift=false
   s.sink=s.pitch=s.bank=s.pitchRate=s.rollRate=s.yawRate=0
   s.heave=contactFloor(s)
   s.touch=s.t;s.run=0;s.waveOrigin=s.shipZ;s.abort=false
   g.liftJet=null;g.thrust=g.liftPower=0;if(excess>0){g.alarm='Hull damage';g.message('Warning · Hull damage',2)}
   else g.message(g.gear?'Touchdown · Engines idle':'Belly landing · Engines idle')
  }
 }
}
