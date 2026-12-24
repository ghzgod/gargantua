import {crewLocation} from './sensors'
import {manual,poweredFlight} from './poweredFlight'
import {guidance,checkIce} from './ice'
import {gravity as localGravity} from './gravity'
import {airDensity,ceiling,planetRadius,siteFrame} from './atmosphere'
import {V,clamp} from './render'
import {terrain,contactFloor,gearDrop,unitRange} from './terrain'
import {period} from './breaker'
import {service,recoveryAction,floatHull,speed,weather,windStrength} from './swell'
import {Euler,MathUtils} from 'three'
import {crewStep,boarding,airlockReady} from './airlock'
export {onHull,atPort} from './airlock'
export const sampleRange=s=>Math.hypot(s.x-13,s.z+22)
export const atSurveyUnit=s=>s?.id===3&&s.out&&!s.inPassage&&s.phase==='landed'&&!s.impact&&unitRange(s.x,s.z)<2.7
export const risk=s=>s.id===2?'Wave':''
// Transport the ship's local up and heading along the great circle
// from the approach point. A long flight can cross the terminator.
export function surfaceBasis(s){
 const {shipX:x,shipZ:z,local}=s
 s.basis??=local.basis.clone()
 const distance=Math.hypot(x,z)
 if(distance===0)return s.basis.copy(local.basis)
 const axis=V(z/distance,0,-x/distance)
 return s.basis.setFromAxisAngle(axis,distance/(local.radius*local.scale)).premultiply(local.basis)
}
export function beginLanding(g,entry=null){
 if(g.surface||g.carrier||g.docked||g.auto||g.sol||g.arrival<2||g.arrival>4)return
 const power=g.thrust,site=g.entry?.site
 g.velocityHold();g.guided=false;g.thrust=power;g.scan=0;g.entry=null;g.guided=false

 g.resumeClimb=false
 const id=g.arrival,local=entry??g.localFrame()
 g.surface={id,guided:entry?.guided??true,phase:'down',t:0,run:0,entry,h:entry?.height??650,x:2,z:12,out:false,left:Infinity,sample:false,
  local,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:true,inPassage:true,
  yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:g.orbitYaw??0,orbitPitch:g.orbitPitch??.22,
  attitude:local.attitude.clone(),move:0,pace:0,impact:0,sink:entry?.sink??54,vx:entry?.lateral??0,vz:entry?.longitudinal??0,shipZ:0,bank:0,bot:V(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0}
 if(site){
  const s=g.surface,{x,z,basis}=siteFrame(site,local.normal,planetRadius[id])
  const inverse=basis.clone().invert()
  const drift=V(s.vx,0,s.vz).applyQuaternion(local.basis).applyQuaternion(inverse)
  s.vx=drift.x;s.vz=drift.z;s.shipX=x;s.shipZ=z
  s.attitude.multiplyQuaternions(inverse,g.q)
  s.local={...local,basis:site,normal:V(0,1,0).applyQuaternion(site),attitude:s.attitude.clone()}
 }
 surfaceBasis(g.surface)
 g.surface.gearHeight=gearDrop(g.gearTravel)
 weather(g,g.surface)
 g.surface.wind=windStrength(g.surface)
 g.omega.set(0,0,0)
}
export function surfaceAct(g,k){
 const s=g.surface
 if(!s)return
 if(k==='retryLanded'){
  const saved=g.lastLanding
  if(!g.dead||saved?.id!==s.id)return
  g.resumeSeat();g.dead=false;g.entry=g.surface=g.liftJet=null
  g.arrival=s.id;g.warp=1;g.alarm='';g.resumeClimb=false
  g.t=saved.time;g.local=saved.local;g.far=saved.far;g.spinBias=saved.spinBias
  g.pos.copy(saved.pos);g.q.copy(saved.q);g.vel.set(0,0,0)
  g.gear=saved.gear;g.gearTravel=saved.gearTravel
  g.integrity=saved.integrity;g.tanks.ranger=saved.fuel
  g.engine=saved.engine;g.spool=saved.spool;g.thrust=g.liftPower=0
  beginLanding(g)
  Object.assign(g.surface,{local:saved.frame,phase:'landed',guided:false,h:0,sink:0,
   heave:saved.heave,shipX:saved.x,shipZ:saved.z,yaw:saved.yaw,gearHeight:gearDrop(g.gearTravel),
   sample:saved.sample,t:saved.elapsed})
  surfaceBasis(g.surface)
  g.surface.attitude.setFromEuler(new Euler(0,saved.yaw,0,'YXZ'))
  g.scans=saved.scans.slice();g.altitude=saved.heave;g.surveyLog=saved.surveyLog??null
  weather(g,g.surface);g.message('Restored last touchdown')
  return
 }
 if(k==='recover'&&s.phase==='landed'&&airlockReady(s)&&s.flood&&s.flood!=='ready'){
  s.recovering=true;g.message('Intake recovery engaged');return
 }
 if(k==='explore'&&s.phase!=='landed'){
  s.explore=true;s.guided=true;s.phase='down';s.free=s.manualLift=false
  s.hold=s.abortAttitude=g.liftJet=null
  g.message('Terrain survey · Take control to end');return
 }
 if(k==='launch')s.explore=false
 if(k==='launch'&&s.phase==='up'){
  if(s.manualLift){s.hold=null;s.free=s.manualLift=false;g.message('TARS · Climbing to orbit')}
  else{manual(g);g.message('Manual flight')}
  return
 }
 if(k==='launch'&&s.phase==='down'){
  s.free=s.manualLift=false;s.hold=null
  s.phase='up';s.run=0;s.abort=true;s.abortAttitude=s.attitude.clone()
  g.message('Climbing out');return
 }
 if(s.phase!=='landed')return
 if(k==='isolateUnit'||k==='restartUnit'){
  if(!atSurveyUnit(s)||g.surveyLog)return
  if(k==='isolateUnit'){
   g.surveyLog='recovered'
   g.message('Log recovered · No breathable air below the ice',6)
   if(!g.scans.includes(s.id))g.scans.push(s.id)
  }else{
   g.surveyLog='lost';s.unitBurst=s.t
   g.message('Power cell ruptured · Survey log lost',5)
  }
  s.manualHome=false
  return
 }
 if(!s.out&&s.flood&&s.flood!=='ready'){
  if(!airlockReady(s)){g.message('Wait for airlock pressure');return}
  if(k==='launch'||k==='exit')g.message('Intakes flooded · Complete engine recovery')
  service(g,s,k);return
 }
 if(k==='exit'&&!s.out||k==='board'&&s.out){
  boarding(g)
 }else if(k==='launch'&&!s.out){
  if(!airlockReady(s)){g.message('Waiting for airlock pressure');return}
  if(g.engine!=='ready'){s.launchQueued=true;g.message('Launch queued · Starting engines');return}
  s.h=Math.max(0,s.heave);s.heave=s.heaveRate=0
  s.phase='up';s.free=s.manualLift=false;s.abort=false;s.guided=false;s.run=0;g.say('vtol')
 }else if(k==='collect'&&s.out&&sampleRange(s)<3&&!s.sample){
  s.sample=true;if(!g.scans.includes(s.id))g.scans.push(s.id)
  g.message('Flight recorder recovered',4)
 }
}
export function surfaceStep(g,dt,c){
 const s=g.surface
 s.t+=dt;s.run+=dt
 const drop=gearDrop(g.gearTravel)
 if(s.id!==2&&drop!==s.gearHeight){
  // Clearance changes in flight, not the ship's altitude.
  if(s.phase!=='landed'){
   s.h+=s.gearHeight-drop
   if(s.hold!=null)s.hold+=s.gearHeight-drop
  }
  s.gearHeight=drop
  if(s.phase==='landed')s.heave=contactFloor(s)
 }
 weather(g,s)
 if(s.phase==='landed'){
  crewStep(g,s,dt,c)
  if(s.recovering){
   if(s.flood==='ready'||s.out||!g.fuel||s.flood==='purge'&&g.fuel<.75){
    s.recovering=false
    if(s.flood!=='ready'&&!s.out)g.message('Recovery stopped · Insufficient propellant',4)
   }
   else if(airlockReady(s)&&(s.flood!=='purge'||s.charge>.99))service(g,s,recoveryAction(g))
  }
  if(s.launchQueued&&airlockReady(s)){
   if(g.engine==='off')g.engine='start'
   if(g.engine==='ready'){s.launchQueued=false;surfaceAct(g,'launch')}
  }
 }
 if(s.impact){s.impact+=dt;if(s.impact>3.1)g.dead=true;return}
 const {drive=0,x=0,y=0,side=0,boost=false,brake=false}=c
 const vtol=c.vtol||c.liftSetting>0
 if((vtol||g.liftJet)&&!s.out&&s.phase==='landed'){
  if(!airlockReady(s))g.message('Wait for airlock pressure',1)
  else if(s.flood&&s.flood!=='ready')g.message('Clear the flooded intakes',1)
  else if(g.engine!=='ready'||!g.fuel)g.message(g.fuel?'I · Start engines before liftoff':'Fuel exhausted',1)
  else if((g.liftJet?.power||0)<=localGravity[s.id]/(1+(s.h+s.heave)/planetRadius[s.id])**2/(localGravity[s.id]+17)){
   // Stay supported by the ground until lift exceeds the local weight.
   g.liftPower=g.liftJet?.power||0
   g.fuel=Math.max(0,g.fuel-dt*.063*g.liftPower)
  }else{
   s.abort=false;s.abortAttitude=null
   s.phase='up';s.run=0;s.manualLift=true;s.guided=false;s.hover=false
   s.h=Math.max(0,s.h+s.heave);s.heave=s.heaveRate=0
  }
 }
 const flying=s.phase!=='landed'
 if(flying&&(drive||vtol||x||y||side||brake||s.phase==='down'&&!s.guided||s.phase==='up'&&s.manualLift))manual(g)
 if(flying&&s.free){
  poweredFlight(g,s,dt,c)

 }else if(s.phase==='down'){
  // Vertical velocity controller. Positive sink is down. Local gravity,
  // drag and the lift jets are integrated instead of playing a timed descent.
  const gravity=localGravity[s.id]
  if(drive||x||y||side||brake)s.guided=false
  const auto=s.id===3&&s.guided?guidance(s):null
  const agl=Math.max(0,s.h-contactFloor(s))
  const target=Math.min(96,Math.sqrt(4.65*agl),.52+agl*.83)
  // Arrest above the tallest breaker until both its crest and wake pass.
  const wave=s.id===2&&(s.left<58||s.left>period-94)
  if(wave&&!s.avoiding)g.message('Wave crossing · Holding above crest',5)
  s.avoiding=wave
  const survey=s.explore&&!auto?.hold
  const distance=Math.hypot(s.shipX,s.shipZ)
  const returning=!s.explore&&distance>18
  const ahead=terrain(s.shipX+4*s.vx,s.shipZ+4*s.vz,s.id)
  const minimum=Math.max(terrain(s.shipX,s.shipZ,s.id),ahead)+70
  const cruise=survey?Math.max(108,minimum,terrain(s.shipX,s.shipZ+(s.surveyReturn?85:-85),s.id)+70):returning?minimum:0
  const climb=drive<-.05
  let goal=Math.min(110,target*(1+Math.max(0,drive)*.36))
  if(wave||survey||(returning&&!auto?.hold))goal=clamp(.65*(s.h-(wave?1310:cruise)),-49,target)
  else if(brake||auto?.hold)goal=0
  else if(climb)goal=-Math.min(55,6+.12*s.h)*Math.abs(drive)
  const drag=.00051*s.sink*Math.abs(s.sink)*airDensity(s.id,s.h)
  const weight=gravity/(1+s.h/(s.local.radius*s.local.scale))**2
  const lift=clamp(weight-drag+(s.sink-goal)*3.2,0,gravity+17)
  s.sink+=dt*(weight-drag-lift)
  s.h=Math.max(0,s.h-s.sink*dt)
  if(brake&&Math.abs(s.sink)<.05)s.sink=0
  s.hover=brake||auto?.hold
  const authority=clamp((returning?Math.max(8,s.h):s.h)/8,0,1)
  // Angular inertia and lateral thrust are integrated in body axes.
  s.yawRate+=(y*.37*authority-s.yawRate)*(1-Math.exp(-dt*2.7))
  s.yaw+=dt*s.yawRate
  const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
  if(s.shipZ< -4000)s.surveyReturn=true
  else if(s.shipZ>0)s.surveyReturn=false
  const fwd=survey&&!wave?(s.surveyReturn?8:-8):clamp(-1.6*s.shipZ-1.6*s.vz,-14,14)
  const right=auto?.lateral??clamp(-s.shipX*.85-s.vx,-11,11)
  const lateral=clamp(right*cs-fwd*sn,-7,7)*authority
  const fore=clamp(right*sn+fwd*cs,-8,8)*authority
  s.vx+=dt*(lateral*cs+fore*sn-s.vx*(returning&&!auto?.hold ? .33 : 1.1))
  s.vz+=dt*(fore*cs-lateral*sn-s.vz*((survey||returning)&&!wave ? .38 : 1.1))
  s.shipX+=s.vx*dt;s.shipZ+=s.vz*dt
  // Keep the beacon and its collection zone clear of the landing footprint.
  const dx=s.shipX-13,dz=s.shipZ+22,d=Math.hypot(dx,dz)
  if(d<14&&s.h<24){
   s.shipX=13+14*dx/Math.max(.001,d);s.shipZ=-22+14*dz/Math.max(.001,d)
  }
  s.waveOrigin=s.shipZ

  s.bank+=(clamp(-lateral*.049,-.4,.4)-s.bank)*Math.min(1,dt*2.8)
  const dive=wave||survey||returning?0:MathUtils.smoothstep(s.h,65,1800)
  s.pitch+=(-.4*dive-.045*authority+fore*.009-s.pitch)*Math.min(1,dt*3)

  g.thrust=survey&&!wave?.5:0;g.liftPower=lift/(gravity+17)
  if(s.h>=ceiling&&s.sink<0){s.phase='up';s.abort=true;s.manualLift=true;s.run=0}
  const floor=contactFloor(s)
  if(!s.explore&&!wave&&s.h<=floor+.001&&s.sink>0){
   const excess=Math.max(0,s.sink-(g.gearTravel>.96?5:2.4))
   if(excess>0){
    g.integrity=Math.max(0,g.integrity-8*excess**1.25)
    if(!g.integrity||excess>5){
     s.crash=s.id===2?'Water impact':'Terrain collision';s.impact=.01;g.thrust=g.liftPower=0
     g.message(s.crash,3);return
    }
    g.alarm='Hull damage';g.message('Warning · Hull damage',2)
   }
   g.resumeClimb=false;s.waveOrigin=s.shipZ;s.phase='landed';s.abort=false;s.touch=s.t;s.run=0;s.h=0;s.sink=0;s.vx=s.vz=0;s.pitch=s.bank=0;g.liftPower=g.thrust=0
   s.heave=contactFloor(s)
   g.say(s.id===2?'wet':'ground')
  }
 }else{

  if(s.phase==='up'){
   if(s.id===3){
    const steer=guidance(s)
    s.vx+=dt*(steer.lateral-s.vx*1.1);s.shipX+=s.vx*dt
    if(steer.hold&&s.sink<0)s.sink=Math.min(0,s.sink+dt*32)
    else s.sink-=(s.sink>0?16:6.9)*dt
   }else s.sink-=(s.sink>0?16:6.9)*dt
   if(!s.manualLift){
    s.h=Math.max(0,s.h-s.sink*dt);g.liftPower=1;g.thrust=0
    s.bank*=Math.exp(-dt*2);s.pitch+=dt*2*(.49*MathUtils.smoothstep(s.h,1,440)-s.pitch)
   }

  }
 }
 if(s.id===2&&s.h<1250&&!s.impact)floatHull(g,s,dt)
 if(s.id===2&&(s.phase==='landed'||s.h<45)&&!s.impact){
  const time=s.id===2&&s.out?s.left+(s.z-s.shipZ)/speed:s.left
  if(time<48&&!s.warning){s.warning=1;g.say('wave')}
  if(time<22&&s.warning===1){s.warning=2;if(crewLocation(g)==='Outside')g.say('backnow')}
  if(time<6&&s.warning===2&&s.phase!=='up'){s.warning=3;g.say('missed')}
  if(s.swell>.83&&(crewLocation(g)==='Outside'||s.hatch>.01)){
   s.impact=.01;g.thrust=0;g.alarm=''
  }
 }
 if(flying&&!s.impact){
  g.fuel=Math.max(0,g.fuel-dt*(.063*g.liftPower+.065*Math.abs(g.thrust)))
  if(!g.fuel){g.engine='off';g.liftJet=null;g.liftPower=g.thrust=0;s.hold=null;manual(g);g.warn('empty')}
 }else if(airlockReady(s)&&(!s.flood||s.flood==='ready')&&g.engine==='ready'){
  g.thrust+=clamp((g.fuel?drive:0)-g.thrust,-3.8*dt,3.8*dt)
  g.fuel=Math.max(0,g.fuel-dt*.065*Math.abs(g.thrust))
  const water=s.id===2,gear=g.gearTravel>.96
  const moving=Math.hypot(s.vx,s.vz)
  if(!vtol&&(g.thrust||moving>.001)){
   s.yaw+=dt*y*.42
   const force=g.thrust*(boost?25:16)
   const damping=Math.exp(-dt*(brake?3:water?0:gear?.38:1.45))
   s.vx=(s.vx-dt*force*Math.sin(s.yaw))*damping
   s.vz=(s.vz-dt*force*Math.cos(s.yaw))*damping
   if(!water){
    s.shipX+=s.vx*dt;s.shipZ+=s.vz*dt
    const floor=contactFloor(s)
    const rise=(floor-s.heave)/dt
    s.heave=floor
    const scrape=(!gear?moving*.17:0)+Math.max(0,rise-3)*2
    if(scrape>0){
     g.integrity=Math.max(0,g.integrity-scrape*dt)
     g.alarm='Hull damage'
     if(s.t>=(s.nextImpact||0)){g.message('Warning · Hull damage',2);s.nextImpact=s.t+2}
     if(!g.integrity||rise>16){s.crash='Terrain impact';s.impact=.01}
    }
   }
  }
 }else g.thrust=0
 checkIce(s,g)
 s.wind=windStrength(s)
 const {radius,scale,attitude}=s.local
 const basis=surfaceBasis(s)
 // The pose and planet-relative location remain continuous at the change of scale.
 s.attitude.setFromEuler(new Euler(s.pitch,s.yaw,s.bank,'YXZ'))
 if(s.abortAttitude)s.attitude.slerp(s.abortAttitude,Math.exp(-s.run*1.6))
 if(s.phase==='down'&&!s.free)s.attitude.slerp(attitude,MathUtils.smoothstep(s.h,1110,ceiling))
 g.q.copy(basis).multiply(s.attitude)
 const radial=V(0,1,0).applyQuaternion(basis)
 g.pos.copy(g.body[s.id]).addScaledVector(radial,radius+(s.h+s.heave)/scale)
 g.altitude=s.h+s.heave
 if(flying&&s.phase==='landed'&&!s.impact&&s.flood!=='riding'&&s.touch===s.t){
  g.lastLanding={id:s.id,frame:s.local,time:g.t,local:g.local,far:g.far,spinBias:g.spinBias,
   pos:g.pos.clone(),q:g.q.clone(),gear:g.gear,gearTravel:g.gearTravel,integrity:g.integrity,
   fuel:g.tanks.ranger,engine:g.engine,spool:g.spool,x:s.shipX,z:s.shipZ,yaw:s.yaw,
   heave:s.heave,elapsed:s.t,sample:s.sample,scans:g.scans.slice(),surveyLog:g.surveyLog}
 }
 if(s.phase==='up'&&s.h>=ceiling){
  g.descentStart=null;g.surface=null;g.omega.set(0,0,0)
  const velocity=radial.clone().multiplyScalar(-s.sink)
  if(s.manualLift)velocity.add(V(s.vx,0,s.vz).applyQuaternion(basis).projectOnPlane(radial))
  g.entry={id:s.id,alt:g.altitude,sink:s.sink,velocity,departing:!s.manualLift,climbed:true,manualLift:!!s.manualLift,hold:s.hold}
  if(s.id!==4)g.entry.site=s.local.basis.clone()
  g.guided=false
  g.vel.copy(g.entry.velocity).divideScalar(scale);g.updateEnvironment()
  g.orbitYaw=s.orbitYaw;g.orbitPitch=s.orbitPitch
 }
}
