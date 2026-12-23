import {V,clamp} from './render'
import {atPost,crewRoute,order} from './companion'
import {gravity} from './gravity'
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
export function boarding(g){
 const s=g.surface
 if(s.seatMotion)return
 if(s.out){
  const [x,z]=localXZ(s,s.x,s.z)
  if(!atPilotSeat(g)){g.message('Walk up the ramp and forward to the pilot seat');return}
  s.seatApproach=Math.max(0,z-1.24)/1.56
  if(g.view===2||g.view===3)g.crewView=g.view
  s.closing=true;s.seatMotion=-1;s.seatFrom=[x,z,g.yaw];s.seatTime=0
 }else{
  const fromCabin=g.aboardWalk
  if(fromCabin&&(g.seatMove||g.walkPos.z<6.5)){g.message('Walk aft to the hatch');return}
  s.out=g.walk=true;s.closing=false;s.seatMotion=fromCabin?0:1;s.seatTime=0
  s.x=s.shipX;s.z=s.shipZ;s.bot.copy(onHull(s,g.tars.x,g.tars.z))
  g.called=false;g.tars=atPost()
  order(s,'survey');s.returning=s.leaving=false;s.readings??=0
  s.jumpHeight=s.jumpSpeed=s.landFlex=0;s.crewInside=true;s.crossed=false;s.heading=Math.PI+s.yaw
  if(fromCabin){
   // Convert from local deck coordinates to planetary coordinates only
   // when the crew explicitly opens the hatch after landing.
   const point=onHull(s,g.walkPos.x,g.walkPos.z)
   s.x=point.x;s.z=point.z;s.depth=g.walkPos.z;s.eye=g.walkPos.y
   s.inPassage=true;s.strideVel=V();g.yaw+=s.yaw;g.aboardWalk=false
  }else{g.yaw=s.yaw;g.pitch=-.1}
  g.thrust=0
  s.launchQueued=false
  g.message('Aft hatch · Walk forward to exit')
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
function allowed(s,x,z){
 if(s.id!==2&&groundLevel(x,z,s.id)-terrain(x,z,s.id)>.32+(s.jumpHeight||0))return false
 // Tripod, torn pressure shell, and the outpost behind the recorder.
 if(!s.sample&&Math.hypot(x-13,z+22)<.83)return false
 if(Math.abs(x-13)<1.76&&Math.abs(z+23.55)<.71)return false
 if(s.id===3&&Math.abs(x-13)<2.57&&Math.abs(z+26)<1.64)return false
 if(s.id===3&&unitRange(x,z)<1.03)return false
 const [u,v]=localXZ(s,x,z),d=Math.abs(u)
 if(d>5.83||v< -10.6||v>8.66)return true
 if(v<.95)return false
 if(v<2.33)return d<.265
 if(v<2.79)return d<.56
 if(s.hatch<.985&&v>7.85)return false
 return d<(v<3.48?.47:v>7.69?.51:.62)
}
function botWalk(s,dt){
 const bot=localXZ(s,s.bot.x,s.bot.z)
 const goal=crewRoute(s,dt,bot,localXZ(s,s.x,s.z))
 const shift=goal===bot?V():onHull(s,...goal).sub(s.bot)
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
 if(s.seatMotion)moveSeat(g,dt)
 else if(s.out){
  const {drive=0,side=0,x=0,y=0,boost=false}=c
  g.yaw+=y*dt*1.52;g.pitch=clamp(g.pitch+x*dt*1.25,-1.25,1.25)
  const indoor=s.depth<tip&&s.depth>0&&Math.abs(localXZ(s,s.x,s.z)[0])<1.6
  const speed=indoor?1.56:(boost?3.78:1.87)*(s.id===2?.74:1)
  const dir=V(side,0,-drive).applyAxisAngle(V(0,1,0),g.yaw).clampLength(0,1).multiplyScalar(speed)
  const [offset,along]=localXZ(s,s.x,s.z)
  if(drive&&!side&&along>0&&along<10.7&&Math.abs(offset)<.93&&Math.abs(Math.sin(g.yaw-s.yaw))<.32){
   const across=V(Math.cos(s.yaw),0,-Math.sin(s.yaw))
   dir.addScaledVector(across,-dir.dot(across)-offset*2.9)
  }
  if(c.brake&&!s.jumpHeld&&!s.inPassage&&!s.jumpHeight&&!s.landFlex)s.jumpSpeed=3.12
  s.jumpHeld=!!c.brake
  s.landFlex=Math.max(0,s.landFlex-dt*4.5)
  const airborne=s.jumpHeight>0||s.jumpSpeed>0
  const accel=dt*(airborne?1.15:s.id===3?5:9)
  s.strideVel??=V()
  s.strideVel.add(dir.sub(s.strideVel).clampLength(0,accel))
  const v=s.strideVel.clone().multiplyScalar(dt)
  const a=s.x,b=s.z
  if(allowed(s,a+v.x,b))s.x=clamp(a+v.x,Math.min(0,s.shipX)-120,Math.max(0,s.shipX)+120)
  else s.strideVel.x=0
  if(allowed(s,s.x,b+v.z))s.z=clamp(b+v.z,Math.min(0,s.shipZ)-120,Math.max(0,s.shipZ)+120)
  else s.strideVel.z=0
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
  s.depth=z;s.inPassage=Math.abs(u)<1.1&&z>.5&&z<tip
  s.reverse=drive<0
  const aim=side||drive?Math.atan2(side*(s.reverse?1:-1),Math.abs(drive)):0
  s.walkAngle=(s.walkAngle||0)+(aim-(s.walkAngle||0))*(1-Math.exp(-dt*7))
  s.move=Math.hypot(s.x-a,s.z-b)/dt;s.pace+=s.jumpHeight?0:s.move*dt
  s.stepLength=1.32+.46*clamp((s.move-1.6)/2,0,1)
  const gait=s.gait||0,next=gait+(s.jumpHeight?0:s.move)*dt/s.stepLength
  if(Math.floor(next*2)>Math.floor(gait*2))g.footfall=s.inPassage?'cabin':s.id===2?'water':s.id===3?'ice':'gravel'
  s.gait=next%1
  s.effort=(s.effort||0)+(Math.min(1,s.move/.9)-(s.effort||0))*(1-Math.exp(-dt*12))
 }
 if(s.out||s.hatch)botWalk(s,dt)
 if(s.order==='recover'&&!s.sample&&Math.hypot(s.bot.x-13,s.bot.z+22)<2){
  s.sample=true
  if(!g.scans.includes(s.id))g.scans.push(s.id)
  order(s,'follow');g.message('TARS · Flight recorder recovered',4)
 }
 const open=s.out&&!s.closing||!s.crewInside
 const old=s.hatch
 s.hatch=clamp(s.hatch+(open&&(g.engine==='off'||g.engine==='ready'&&!g.thrust)?1:-1)*dt*.48,0,1)
 if(old>0&&!s.hatch){g.message('Hatch sealed');s.strideVel=V();s.move=0}
}
