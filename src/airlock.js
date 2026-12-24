import {V,clamp} from './render'
import {atPost,crewRoute,order,slidePastCrew} from './companion'
import {gravity} from './gravity'
import {airDensity,airTop} from './atmosphere'
import {terrain,groundLevel,unitRange} from './terrain'
import {MathUtils} from 'three'
import {deckY,transom,rangerEye} from './airframe'
import {commandEye} from './layout'
export {deckY}
export const sill=transom, tip=11.74
export function onHull(s,x,z){
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
 return V(s.shipX+x*cs+z*sn,0,s.shipZ+z*cs-x*sn)
}
export function localXZ(s,x,z){
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
 x-=s.shipX;z-=s.shipZ
 return [x*cs-z*sn,z*cs+x*sn]
}
export const atPort=s=>onHull(s,0,10).distanceTo(V(s.x,0,s.z))<4.8
export const floor=s=>s.id===2?-.34:0
export const sillY=s=>(s.id===2?.96:1.24+(s.gearHeight||0))+s.heave+deckY
export const deckHeight=(s,x,z,terrain)=>{
 const [u,v]=localXZ(s,x,z)
 if(v<.31||v>=tip||Math.abs(u)>(v>sill?.94:1.65))return terrain
 return sillY(s)+(terrain-sillY(s))*clamp((v-sill)/(tip-sill),0,1)
}
// Include the shoulder of the aisle where a returning crew member can
// stop against the rear chairs. The same test drives the prompt and input.
export function atPilotSeat(g){
 if(g.seatMove||!g.walk||g.dead||g.fall||g.surface?.impact)return false
 const s=g.surface
 if(s?.out){
  if(!s.inPassage||s.phase!=='landed'||s.seatMotion||s.impact)return false
  const [x,z]=localXZ(s,s.x,s.z)
  return z>=.94&&z<=2.86&&Math.abs(x)<=.59
 }
 if(g.view!==1)return false
 const {x,z}=g.walkPos
 if(!g.inRanger)return g.zone==='ring'&&g.deck===0&&Math.hypot(g.walkPos.y-commandEye.y,z-commandEye.z)<2.05
 return z<=2.45&&Math.abs(x)<.68
}
// Hydrostatic weight of the air above the sill, in kPa. The flight model
// uses a compressed atmosphere with relative density at each altitude.
// The reference density (kg/m³) is a game assumption for all three worlds.
export function surfacePressure(s){
 const base=Math.max(0,(s.h||0)+(sillY(s)||0)),top=airTop(s.id)
 if(base>=top)return 0
 const dz=(top-base)/16
 let column=0
 for(let i=0;i<16;i++)column+=airDensity(s.id,base+(i+.5)*dz)
 return 1.225*column*dz*gravity[s.id]/1000
}
const cabinPressure=101.325
export function airlockReady(s){
 return !s||!s.out&&!s.hatch&&!s.ramp&&s.crewInside!==false&&
  (!s.airlock||s.airlock.stage==='sealed'&&!s.airlock.latch&&s.airlock.pressure===cabinPressure)
}
export function airlockOpen(s){
 return s.hatch===1&&(s.ramp??1)===1
}
// Old saves stored just the hinge angle. An already moving hatch must
// have equalized. Never reopen or snap a saved door shut on the crew.
function lockState(s){
 const external=surfacePressure(s)
 s.ramp??=s.hatch===1?1:0
 const lock=s.airlock??={pressure:s.hatch?external:cabinPressure,latch:s.hatch?1:0,stage:'sealed'}
 lock.external=external
 return lock
}
// Isothermal flow through an effective valve area. Pressure changes only
// by the gas mass exchanged with the 13 m³ aft lock. Limit the outflow
// speed as in the hull leak model. A smaller fill valve meters the return.
function equalize(lock,dt,refill){
 const delta=lock.target-lock.pressure,upstream=Math.max(lock.target,lock.pressure)
 const rate=Math.min(196*upstream,Math.sqrt(2*287*292*upstream*Math.abs(delta)))
 lock.pressure+=Math.sign(delta)*Math.min(Math.abs(delta),rate*(refill?.018:.052)*dt/13)
}
function cycleAirlock(g,s,open,dt){
 const lock=lockState(s)
 // Keep a slow phone frame from skipping the last pressure difference or
 // using an entire frame of hinge travel at the instant the latch clears.
 const parts=Math.max(1,Math.ceil(dt*60))
 for(let i=0;i<parts;i++){
  advanceAirlock(g,s,lock,open,dt/parts)
  if(lock.stage==='sealed'||lock.stage==='open'||lock.stage==='waiting'||lock.stage==='isolating')break
 }
}
function advanceAirlock(g,s,lock,open,dt){
 const stage=(name,progress)=>{
  lock.stage=name
  lock.progress=clamp(progress,0,1)
 }
 // The door is the pressure boundary. The ramp may extend only after
 // it is fully down, and must retract before the hinge can close.
 lock.target=open||s.hatch||lock.latch?lock.external:cabinPressure
 if(open){
  if(g.engine!=='off'&&g.engine!=='ready'||g.thrust||g.liftPower)return stage('isolating',0)
  if(!lock.latch&&lock.pressure!==lock.target){
   equalize(lock,dt,false)
   if(lock.pressure!==lock.target)return stage(lock.pressure>lock.target?'venting':'equalizing',
    1-Math.abs(lock.pressure-lock.target)/Math.max(.01,Math.abs(cabinPressure-lock.external)))
  }
  lock.pressure=lock.external
  if(lock.latch<1){
   lock.latch=Math.min(1,lock.latch+dt/.48)
   return stage('unlatching',lock.latch)
  }
  if(s.hatch<1){
   s.hatch=Math.min(1,s.hatch+dt/1.1)
   return stage('opening',s.hatch)
  }
  if(s.ramp<1){
   s.ramp=Math.min(1,s.ramp+dt/1.2)
   if(s.ramp<1)return stage('deploying',s.ramp)
  }
  return stage(s.closing?'waiting':'open',1)
 }
 if(s.hatch||lock.latch)lock.pressure=lock.external
 if(s.ramp){
  s.ramp=Math.max(0,s.ramp-dt/1.2)
  return stage('stowing',1-s.ramp)
 }
 if(s.hatch){
  s.hatch=Math.max(0,s.hatch-dt/1.1)
  return stage('closing',1-s.hatch)
 }
 if(lock.latch){
  lock.latch=Math.max(0,lock.latch-dt/.48)
  return stage('latching',1-lock.latch)
 }
 if(lock.pressure!==cabinPressure){
  equalize(lock,dt,true)
  if(lock.pressure!==cabinPressure)return stage('repressurizing',
   1-Math.abs(cabinPressure-lock.pressure)/Math.max(.01,Math.abs(cabinPressure-lock.external)))
 }
 if(lock.stage!=='sealed'){
  g.message('Aft hatch sealed · Pressure restored')
  s.strideVel=V();s.move=0
 }
 if(!s.out)s.closing=false
 stage('sealed',1)
}
export function boarding(g){
 const s=g.surface
 if(!s||s.phase!=='landed'||s.seatMotion||s.impact||g.dead)return
 if(s.out){
  const [x,z]=localXZ(s,s.x,s.z)
  if(!atPilotSeat(g)){g.message('Walk up the ramp and forward to the pilot seat');return}
  s.seatApproach=Math.max(0,z-1.24)/1.56
  if(g.view===2||g.view===3)g.crewView=g.view
  s.closing=true;s.seatMotion=-1;s.seatFrom=[x,z,g.yaw];s.seatTime=0
 }else{
  const fromCabin=g.aboardWalk
  if(fromCabin&&(g.seatMove||g.walkPos.z<6.5)){g.message('Walk aft to the hatch');return}
  if(Math.hypot(s.vx,s.vz)>.35||g.liftPower>.01||Math.abs(g.thrust)>.01){
   g.message('Stop the Ranger before opening the hatch');return
  }
  const resume=s.closing&&!airlockReady(s)
  s.out=g.walk=true;s.closing=false;s.seatMotion=fromCabin?0:1;s.seatTime=0
  s.x=s.shipX;s.z=s.shipZ
  if(!resume)s.bot.copy(onHull(s,g.tars.x,g.tars.z))
  if(!resume||s.crewInside){
   s.crewInside=true;s.crossed=false
   order(s,'survey');s.returning=s.leaving=false;s.readings??=0;s.heading=Math.PI+s.yaw
  }
  g.called=false;g.tars=atPost()
  s.jumpHeight=s.jumpSpeed=s.landFlex=0
  if(fromCabin){
   // Convert from local deck coordinates to planetary coordinates only
   // when the crew explicitly opens the hatch after landing.
   const point=onHull(s,g.walkPos.x,g.walkPos.z)
   s.x=point.x;s.z=point.z;s.depth=g.walkPos.z;s.eye=g.walkPos.y
   s.inPassage=true;s.strideVel=V();g.yaw+=s.yaw;g.aboardWalk=false
  }else{g.yaw=s.yaw;g.pitch=-.1}
  g.thrust=g.liftPower=0;g.liftJet=null
  if(g.engine==='start')g.engine='stop'
  s.launchQueued=false
  cycleAirlock(g,s,true,0)
  g.message('Aft airlock · Exit sequence started')
 }
 g.view=1
 if(s.seatMotion)moveSeat(g,0)
}
function moveSeat(g,dt){
 const s=g.surface
 s.seatTime+=dt
 const out=s.seatMotion===1
 // Walk the remaining aisle first, then slide sideways into the chair.
 const lead=out?0:s.seatApproach
 const f=MathUtils.smoothstep(s.seatTime-lead,0,1.42),k=out?f:1-f
 const [x,z,yaw]=out?[0,1.24,s.yaw+Math.PI]:s.seatFrom
 const travel=Math.min(lead,s.seatTime)
 const shift=lead?MathUtils.smoothstep(travel,0,Math.min(.33,lead)):0
 const a=onHull(s,MathUtils.lerp(rangerEye[0],x*(1-shift),MathUtils.smoothstep(k,0,.68)),
  MathUtils.lerp(rangerEye[2],z-travel*1.56,MathUtils.smoothstep(k,.55,1)))
 s.x=a.x;s.z=a.z;s.depth=localXZ(s,s.x,s.z)[1]
 s.eye=MathUtils.lerp(rangerEye[1],1.628,k);s.inPassage=true;g.yaw=s.yaw+Math.atan2(Math.sin(yaw-s.yaw),Math.cos(yaw-s.yaw))*k
 g.pitch=-.052-.08*k
 if(f===1){
  s.seatMotion=0;s.eye=1.628
  if(!out){
   s.out=false;g.resumeSeat()
   if(g.crewView===2||g.crewView===3)g.viewAs(g.crewView)
   g.crewView=1
  }
 }
}
const inPassage=(x,z)=>Math.abs(x)<1.1&&z>.5&&z<tip
function allowed(s,x,z){
 if(s.id!==2&&groundLevel(x,z,s.id)-terrain(x,z,s.id)>.32+(s.jumpHeight||0))return false
 // Tripod, torn pressure shell, and the outpost behind the recorder.
 if(!s.sample&&Math.hypot(x-13,z+22)<.83)return false
 if(Math.abs(x-13)<1.76&&Math.abs(z+23.55)<.71)return false
 if(s.id===3&&Math.abs(x-13)<2.57&&Math.abs(z+26)<1.64)return false
 if(s.id===3&&unitRange(x,z)<1.03)return false
 const [u,v]=localXZ(s,x,z),d=Math.abs(u)
 if(inPassage(u,v)&&(s.jumpHeight>0||s.jumpSpeed>0))return false
 if(d>5.83||v< -10.6||v>8.66)return true
 if(v<.95)return false
 if(v<2.33)return d<.265
 if(v<2.79)return d<.56
 if(!airlockOpen(s)&&v>7.85)return false
 return d<(v<3.48?.47:v>7.69?.51:.62)
}
function botWalk(s,dt,along){
 const bot=localXZ(s,s.bot.x,s.bot.z)
 const goal=crewRoute(s,dt,bot,localXZ(s,s.x,s.z),along)
 const shift=goal===bot?V():onHull(s,...goal).sub(s.bot)
 if(!airlockOpen(s)&&Math.abs(goal[0])<1.1&&Math.min(bot[1],goal[1])<8.66&&Math.max(bot[1],goal[1])>7.85)shift.set(0,0,0)
 if(s.out)slidePastCrew(shift,s.bot.x-s.x,s.bot.z-s.z,s.robotSpeed)
 s.bot.add(shift)
 const [botX,botZ]=localXZ(s,s.bot.x,s.bot.z)
 s.crewInside=botZ<7.3&&botZ>1.3&&Math.abs(botX)<1.6
 s.stride+=shift.length()
 s.robotSpeed+=(shift.length()/dt-s.robotSpeed)*(1-Math.exp(-dt*11))
 s.roll+=clamp((s.robotSpeed>3.32?1:0)-s.roll,-dt*1.6,dt*1.6)
 const face=s.faceCrew&&s.order==='hold'&&!s.returning
 if(face||shift.length()>.001){
  const angle=(face?Math.atan2(s.x-s.bot.x,s.z-s.bot.z):Math.atan2(shift.x,shift.z))-s.heading
  s.heading+=clamp(Math.atan2(Math.sin(angle),Math.cos(angle)),-dt*4,dt*4)
 }
}
export function crewStep(g,s,dt,c){
 let along=0
 if(s.seatMotion)moveSeat(g,dt)
 else if(s.out){
  const {drive=0,side=0,x=0,y=0,boost=false}=c
  g.yaw+=y*dt*1.52;g.pitch=clamp(g.pitch+x*dt*1.25,-1.25,1.25)
  const [offset,depth]=localXZ(s,s.x,s.z)
  const indoor=depth<tip&&depth>0&&Math.abs(offset)<1.6
  const speed=indoor?1.56:(boost?3.78:1.87)*(s.id===2?.74:1)
  const dir=V(side,0,-drive).applyAxisAngle(V(0,1,0),g.yaw).clampLength(0,1).multiplyScalar(speed)
  if(drive&&!side&&depth>0&&depth<10.7&&Math.abs(offset)<.93&&Math.abs(Math.sin(g.yaw-s.yaw))<.32){
   const across=V(Math.cos(s.yaw),0,-Math.sin(s.yaw))
   dir.addScaledVector(across,-dir.dot(across)-offset*2.9)
  }
  along=dir.x*Math.sin(s.yaw)+dir.z*Math.cos(s.yaw)
  if(c.brake&&!s.jumpHeld&&!inPassage(offset,depth)&&!s.jumpHeight&&!s.landFlex)s.jumpSpeed=3.12
  s.jumpHeld=!!c.brake
  s.landFlex=Math.max(0,s.landFlex-dt*4.5)
  const airborne=s.jumpHeight>0||s.jumpSpeed>0
  const accel=airborne?1.15:s.id===3?4.8:s.id===2?5.3:7.6
  s.strideVel??=V()
  const response=1-Math.exp(-dt*(airborne?1.6:s.id===3?7:11))
  s.strideVel.add(dir.sub(s.strideVel).multiplyScalar(response).clampLength(0,accel*dt))
  if(s.strideVel.lengthSq()<1e-6)s.strideVel.set(0,0,0)
  const v=s.strideVel.clone().multiplyScalar(dt)
  const a=s.x,b=s.z
  if(!allowed(s,a+v.x,b))v.x=0
  if(!allowed(s,a+v.x,b+v.z))v.z=0
  slidePastCrew(v,a-s.bot.x,b-s.bot.z,s.robotSpeed)
  if(allowed(s,a+v.x,b+v.z)){
   s.x=clamp(a+v.x,Math.min(0,s.shipX)-120,Math.max(0,s.shipX)+120)
   s.z=clamp(b+v.z,Math.min(0,s.shipZ)-120,Math.max(0,s.shipZ)+120)
  }
  s.strideVel.set((s.x-a)/dt,0,(s.z-b)/dt)
  if(airborne){
   // Follow the ballistic arc in world space, even over changing terrain.
   const height=(x,z)=>deckHeight(s,x,z,groundLevel(x,z,s.id)+floor(s))
   const fall=s.jumpHeight+height(a,b)-height(s.x,s.z),gLocal=gravity[s.id]
   const speed=s.jumpSpeed
   s.jumpHeight=fall+speed*dt-.5*gLocal*dt*dt
   s.jumpSpeed-=gLocal*dt
   if(s.jumpHeight<=0){
    // At equal launch and landing heights gravity changes flight time,
    // not impact speed. Account for weight during knee compression too.
    const impact=Math.sqrt(Math.max(0,speed*speed+2*gLocal*fall))
    s.landFlex=clamp((impact*impact+.24*gLocal)/(3.12**2+.24*9.80665),.25,1.55)
    s.jumpSpeed=s.jumpHeight=0;s.landEvent=s.t
   }
  }
  const [u,z]=localXZ(s,s.x,s.z)
  s.depth=z;s.inPassage=inPassage(u,z)
  s.reverse=drive<0
  const aim=side||drive?Math.atan2(side*(s.reverse?1:-1),Math.abs(drive)):0
  s.walkAngle=(s.walkAngle||0)+(aim-(s.walkAngle||0))*(1-Math.exp(-dt*7))
  s.move=Math.hypot(s.x-a,s.z-b)/dt;s.pace+=s.jumpHeight?0:s.move*dt
  const run=clamp((s.move/(s.id===2?.74:1)-1.9)/1.7,0,1)
  s.runBlend=(s.runBlend||0)+(run-(s.runBlend||0))*(1-Math.exp(-dt*8))
  const gravityScale=indoor?1:Math.sqrt(9.80665/gravity[s.id])
  s.stepLength=(1.34+.67*s.runBlend)*gravityScale
  const gait=s.gait||0,next=gait+(s.jumpHeight?0:s.move)*dt/s.stepLength
  if(Math.floor(next*2)>Math.floor(gait*2))g.footfall=s.inPassage?'cabin':s.id===2?'water':s.id===3?'ice':'gravel'
  s.gait=next%1
  s.effort=(s.effort||0)+(Math.min(1,s.move/.9)-(s.effort||0))*(1-Math.exp(-dt*12))
 }
 if(s.out||s.hatch)botWalk(s,dt,along)
 if(s.order==='recover'&&!s.sample&&Math.hypot(s.bot.x-13,s.bot.z+22)<2){
  s.sample=true
  if(!g.scans.includes(s.id))g.scans.push(s.id)
  order(s,'follow');g.message('TARS · Flight recorder recovered',4)
 }
 const open=s.out&&!s.closing||s.crewInside===false
 // An order during the harness animation can clear a recall route.
 // Replan it next frame instead of waiting forever with TARS outside.
 if(s.closing&&!s.crewInside&&!s.path?.length)s.returning=false
 // Never stow the ramp while either crew member is in the opening.
 const outside=s.out&&(!s.inPassage||s.depth>sill-.5)
 cycleAirlock(g,s,open||outside,dt)
}
