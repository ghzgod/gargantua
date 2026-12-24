import {structureHit,collide,drift,pressureStep,adjustSpin,abandon,dockFault,hubVented} from './impacts'
import {actuate,aimInputs,dockInputs,portMotion,alpha,slewRate} from './controls'
import {engineStep,engineToggle} from './power'
import {spoolLift} from './poweredFlight'
import {airlockReady} from './airlock'
import {entryInputs,approachPlanet,altitude,frame} from './approach'
import {rendezvous,approach,spinRamp,sealTime,contactRange,receiver,rangerFace,slewFraction,speedLimit} from './rendezvous'
import {route,travel,flightPower,burnCost,dockCost,assistRoute} from './transfers'
import {beginLanding,surfaceStep} from './landing'
import {passageFrame,solarPlan} from './solar'
import {coast,velocity,orbitalFrame} from './orbit'
import {metresPerM,thrustPerMs2,energyOf} from './geodesic'
import {rangerEye,transom} from './airframe'
import {rooms,roomAt,toPlan,toStation,walkHub,pitch,eyeHeight,spokeZ,spokeEnd,hub,hubEye,hubFloor,landing,floorR,roomScale,gravity,commandEye} from './layout'
import {chatter} from './chatter'
import {arrivalCalls} from './lines'
import {atPost,shipCrew,passRobot,moveOnRing,sleeveStep} from './companion'
import * as T from 'three'
import {V,horizon,isco,clamp} from './render'
const TAU=Math.PI*2
const cruiseLimit=.0019
export const timeFactors=[1,2,4,8,16,32,64,100,500]
export const dockDecisionSeconds=10
const rangerAisle=[0,1.575,1.47]
const cameraRates=[100,270,2700,27000,270000]
export const Q=()=>new T.Quaternion(),euler=(x,y,z,order='YXZ')=>Q().setFromEuler(new T.Euler(x,y,z,order))
export const look=(dir,up=V(0,1,0))=>Q().setFromRotationMatrix(new T.Matrix4().lookAt(V(),dir,up))
// Docked aft-first with the wings across the spoke, as on the stat sheet: the Ranger's up is the
// station's -X, away from the spoke.
export const aft=Q().setFromAxisAngle(V(0,0,1),Math.PI/2).multiply(euler(0,Math.PI,0)),aftUp=V(0,1,0).applyQuaternion(aft)
export const homeQ=euler(-.125,.072,-.145,'ZXY')
const axes=euler(-.09,0,0).multiply(homeQ)
export const up=V(0,1,0).applyQuaternion(axes.clone().invert())
const start=V(0,0,29).applyQuaternion(homeQ.clone().invert())
const rpm=TAU/60
export const U=840,spinRate=rpm*5.6
const stationOffset=V(466,-44,-810).divideScalar(U)
export const portQ=look(stationOffset),port=V(0,0,1).applyQuaternion(portQ)
export const solarNames=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune']
export const destinations=[
 ['Gargantua','Kerr black hole','The dark center is the black hole’s shadow. Light from the far side of the disk bends above and below it. Take a scenic orbit to see both arcs.'],
 ['Endurance','Interstellar craft','Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available.'],
 ['Miller’s Planet','Ocean world · 1.3 g','Scan the tidal fronts from orbit or retrieve the flight recorder before the next wave.'],
 ['Mann’s Planet','Frozen world · 0.8 g','Fly between the ice shelves. Look for the damaged survey robot beside the outpost.'],
 ['Edmunds’ Planet','Rocky world · 1 g estimated','Follow the flag to the wreckage in the highlands. Recover the flight recorder or scan from orbit.'],
 ['Wormhole','The Passage','Look for a dark lens bending the starlight. Fly Endurance through to the Solar System near Saturn.']
]
export const secs=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(v=>String(v).padStart(2,'0')).join(':')
const coord=(r,phi,y)=>V(r*Math.sin(phi),r*y,r*Math.cos(phi)).applyQuaternion(axes.clone().invert())
export const radii=[0,26/U,.34,.82,1.14,1000/U]
export function targets(){
 const positions=[V(),start.clone().add(stationOffset),coord(10.3,-1.11,.34),coord(20,1.45,-.08),coord(40,-.85,.13),coord(61,1.78,-.04)]
 // Fixed positions in the navigation frame during long transfer burns.
 return positions
}
// The fictional Miller ratio is prescribed, independent of the enlarged
// map radius. Blend into it on entry and reverse that path on departure.
export const stationPitch=.052
// The Ranger sightline passes between the raised sill and the header.
export const cockpitPitch=-.036
export const diveBurn=3,lostHold=3.9
// Final plunge: radial infall on the geodesic from the horizon, shown on a slowed clock. The remaining
// proper time to the singularity shrinks by e every plungeClock wall seconds. A hull element feels the real
// tidal acceleration 2/r^3 per unit length; the hull holds until its strain passes 0.15, then it gives way.
export const plungeClock=.42,hullStiffness=1e7,breakStrain=.15,stretchSpan=30
// Proper time left to the singularity from radius r, on the radial geodesic with energy E (drift = 1 - E^2).
// With r = s^2 the integrand 2 s^2 / sqrt(2 - drift s^2) is smooth.
export function plungeTime(r,drift){
 const top=Math.sqrt(r),n=64
 let sum=0
 for(let i=0;i<=n;i++){
  const s=top*i/n,w=i===0||i===n?1:i%2?4:2
  sum+=w*2*s*s/Math.sqrt(Math.max(2-drift*s*s,1e-9))
 }
 return sum*top/n/3
}
function plungeRadius(rem,drift,rmax){
 let lo=0,hi=rmax
 for(let i=0;i<48;i++){const mid=.5*(lo+hi);if(plungeTime(mid,drift)<rem)lo=mid;else hi=mid}
 return .5*(lo+hi)
}
export function startPlunge(r,E,spin){
 const h=Math.min(r,horizon(spin)),drift=1-E*E
 return {E,drift,r:h,rmax:h,rem:plungeTime(h,drift),lam:1,vlam:0,broken:false,spag:0}
}
export function plungeStep(p,dt){
 const before=p.rem,r0=p.r
 p.rem=before*Math.exp(-dt/plungeClock)
 const r1=Math.max(1e-5,plungeRadius(p.rem,p.drift,p.rmax))
 const span=before-p.rem
 // Between the ends of the step the radius follows tau^(2/3), the singular approach.
 let n=Math.ceil(span*Math.sqrt(2/Math.min(r1,r0)**3)/.08)
 n=Math.min(2000,Math.max(1,n))
 const h=span/n
 for(let i=1;i<=n;i++){
  const rem=before-h*(i-.5),rr=r0*Math.pow(Math.max(rem,1e-300)/before,2/3)
  const rs=Math.max(1e-5,Math.min(r0,rr)),tide=2/rs**3
  if(!p.broken){
   // The hull holds: the element sits where the tide and its stiffness balance.
   p.lam=hullStiffness/(hullStiffness-Math.min(tide,.99*hullStiffness));p.vlam=0
   if(p.lam-1>breakStrain){p.broken=true;p.lam=1+breakStrain;p.vlam=Math.sqrt(tide)*p.lam}
  }else{
   p.vlam+=h*tide*p.lam
   p.lam=Math.min(1e6,p.lam+h*p.vlam)
  }
 }
 p.r=r1
 p.spag=Math.max(p.spag,T.MathUtils.smoothstep(p.lam,1,stretchSpan))
 return p.r
}
const yearHours=365.25*24
export const millerRate=7*yearHours,maxRate=3e6
export function earthTime(seconds){
 if(seconds<86400)return secs(seconds)
 const hours=Math.floor(seconds/3600),years=Math.floor(hours/yearHours),rest=hours-years*yearHours
 return (years?years+' y ':'')+Math.floor(rest/24)+' d '+String(rest%24).padStart(2,'0')+' h'
}
export function localHour(rate){
 if(rate<100)return ''
 const elapsed=rate>=yearHours?(rate/yearHours).toFixed(1)+' y':(rate/24).toFixed(1)+' d'
 return '1 h here = '+elapsed+' on Earth'
}
// Map radius of Miller's orbit. Miller's planet runs at millerRate there (one hour is seven years),
// every smaller radius runs at least that fast, rising toward the horizon, and the rate falls
// continuously to the circular-orbit value of the true radius beyond the outer blend radius.
export const millerMap=coord(10.3,-1.11,.34).length(),farBlend=24
export function orbitRate(r,a){
 const z=Math.max(isco(a),r)
 return (1+a/z**1.5)/Math.sqrt(Math.max(.0000001,1-3/z+2*a/z**1.5))
}
export function timeRate(r,a){
 const h=horizon(a)
 if(r<=millerMap)return Math.min(maxRate,millerRate*(millerMap-h)/Math.max(.002,r-h))
 const w=T.MathUtils.smoothstep(r,millerMap,farBlend)
 return Math.exp((1-w)*Math.log(millerRate)+w*Math.log(orbitRate(r,a)))
}
export function orbital(r,a){
 return {speed:299792.458*r/(r**1.5+a),period:TAU*492.55*(r**1.5+a),rate:timeRate(r,a)}
}
export class Flight{
 constructor(say=()=>{}){
  this.chat=chatter(this);this.say=k=>{this.chat.mark();say(k)}
  this.realisticFuel=false
  this.spin=.94;this.reset()
 }
 // Keep finite tank balances in the save while unlimited flight runs
 // with full gauges. All engine, lift, purge and impact debits use these.
 get fuel(){return this.realisticFuel?this.tanks.ranger:100}
 set fuel(value){if(this.realisticFuel)this.tanks.ranger=value}
 get endFuel(){return this.realisticFuel?this.tanks.endurance:100}
 set endFuel(value){if(this.realisticFuel)this.tanks.endurance=value}
 get dockingBudget(){return this.realisticFuel?this.fuel:Infinity}
 setFuelMode(realistic){
  this.realisticFuel=realistic
  const a=this.auto
  const tank=this.carrier?this.endFuel:this.fuel
  if(realistic&&a?.curve&&burnCost(tank,a.duration-a.elapsed,this.carrier)>tank){
   this.interrupt()
   this.message('Transfer paused · Insufficient fuel',5)
  }
 }
 reset(){
  this.resetCrewMotion()
  this.pendingRelease=null
  this.lastLanding=null
  this.surveyLog=null
  this.spinRisk=null
  this.spinReportUntil=0
  this.ladderMove=null;this.ladderStopped=0;this.boosting=false;this.departure=null;this.freeSpeed=0;this.cameraRate=0;this.fastCamera=false
  this.liftJet=null
  Object.assign(this,{descentStart:null,momentum:null,stationSpin:spinRate,spinPauseUntil:0,stationVelocity:V(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,solarFrame:null,solarBody:-1,gateZone:false,scope:-1,precision:false,liftAxis:null,resumeClimb:false,gear:false,gearTravel:0,liftPower:0,inRanger:true,seatMove:null,translation:V(),tanks:{ranger:100,endurance:100},warp:1,interrupted:null,manualEntry:false,engine:"ready",spool:1,pos:start.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:false,frame:null,q:Q(),vel:V(),omega:V(),thrust:0,local:0,far:0,t:0,auto:null,fall:0,spag:0,lam:1,plunge:null,lostAt:null,seal:0,securedAt:-100,dead:false,docked:false,carrier:false,anchor:null,mount:portQ.clone(),dockAxis:port.clone(),aboardWalk:false,stationSol:false,arrival:0,entryOffer:0,scans:[],scan:0,won:false,called:false,sol:false,alarm:'',seen:{},r:27,roll:0,freePos:V(0,8,35),freeQ:Q(),view:2,walk:false,zone:'float',walkPos:V(...rangerEye),yaw:0,pitch:0,lean:0,thrustKey:0,notification:'',until:0})
  this.tars=atPost()
  this.crewView=1;this.chat.reset()
  // Center Gargantua in the pilot's line of sight.
 this.q.copy(look(this.pos.clone().negate(),up)).multiply(euler(cockpitPitch,0,0))
 this.updateEnvironment()
 }
 updateEnvironment(){
  this.r=this.pos.length()
  if(!this.frame||this.frame.spin!==this.spin||this.auto&&this.auto.type!=='dive'||this.docked||this.vel.lengthSq()===0&&this.r>isco(this.spin))this.frame=orbitalFrame(this.pos,up,this.spin)
  this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*U/1000:velocity(this.pos,this.vel,this.frame)
  this.body=targets()
  if(this.carrier){
   this.anchor=this.pos.clone();this.mount.copy(this.q).multiply(aft);this.stationSol=this.sol
  }
  if(this.anchor)this.body[1]=this.anchor
  this.dockAxis.set(0,0,1).applyQuaternion(this.mount)
  this.roll=this.t*spinRate+this.spinBias
  this.stationQ=this.mount.clone().multiply(euler(0,0,this.roll))
  this.updatePort()
  this.arrival=0
  for(let i=this.sol?5:2;i<=5;i++)if(this.pos.distanceTo(this.body[i])<radii[i]*5.4)this.arrival=i
  if(this.arrival===5&&!this.auto||this.sol)this.gateZone=true
  if(this.gateZone&&this.pos.distanceTo(this.body[5])*U<12000)this.arrival=5
  this.altitude=this.arrival>=2&&this.arrival<=4?altitude(this,this.arrival,radii[this.arrival]):null
  this.rate=this.sol?1:timeRate(this.r,this.spin)
  if(!this.sol&&this.arrival===2&&!this.linked&&!this.auto){
   this.rate=T.MathUtils.lerp(millerRate,this.rate,T.MathUtils.smoothstep(this.altitude,1800,12000))
  }
 }
 updatePort(){
  let p=this.pos.clone().sub(this.body[1]),d=p.length()
  this.range=this.carrier?Infinity:d*U
  this.offset=p.clone().addScaledVector(this.dockAxis,-p.dot(this.dockAxis)).length()*U
  this.closing= -p.normalize().dot(this.vel)*U
  this.alignment=V(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI
  this.phase=Math.acos(clamp(V(0,1,0).applyQuaternion(this.q).dot(aftUp.clone().applyQuaternion(this.stationQ)),-1,1))*180/Math.PI
  this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI
 }
 sky(q,camPos=this.pos){
  let p=camPos.clone().applyQuaternion(axes).normalize()
  let el=Math.asin(clamp(p.y,-.998,.998))
  let orient=euler(el,0,0).multiply(euler(0,-Math.atan2(p.x,p.z),0)).multiply(axes).multiply(q)
  return [Math.max(horizon(this.spin)+.013,camPos.length()),this.spin,el,orient]
 }
 message(text,n=3){this.notification=text;this.until=this.t+n}
 warn(id){if(!this.seen[id]){this.say(id);this.seen[id]=true}}
 resumeSeat(){this.ladderMove=null;this.inRanger=true;this.seatMove=null;this.aboardWalk=this.walk=false;this.pitch=this.yaw=0;this.walkPos.set(...rangerEye)}
 viewAs(i){
  if(this.fall&&(this.carrier||i>2))return
  this.freeSpeed=0;this.fastCamera=false
  if(this.walk&&this.view===1)this.aboardWalk=true
  this.walk=i===1&&this.aboardWalk
  if(!this.walk&&!this.aboardWalk)this.yaw=this.pitch=0
  this.view=i
  if(i===3&&this.eva){
   const e=this.eva
   this.freePos.copy(e.pos).add(V(3,2,8).applyQuaternion(e.orientation))
   this.freeQ.setFromRotationMatrix(new T.Matrix4().lookAt(this.freePos,e.pos,V(0,1,0).applyQuaternion(e.orientation)))
   this.fromCam=false;this.freeMoved=false;return
  }
  if(i===3){this.freePos.copy((this.carrier?V(32,26,82):V(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,U);this.freeQ.copy(this.q).multiply(this.carrier?euler(-.28,.37,0):euler(-.18,.19,0));this.fromCam=true;this.freeMoved=false}
 }
 board(){
  if(!this.docked)return
  // Command uses the station drive, independent of Ranger shutdown.
  this.engine="ready";this.spool=1
  this.carrier=true;this.docked=false;this.pos.copy(this.body[1]);this.q.copy(this.mount).multiply(aft)
  this.omega.set(0,0,0);this.velocityHold();this.updateEnvironment()
 }
 velocityHold(){this.stopAuto(true);this.vel.set(0,0,0);this.thrust=0}
 teleport(i){
  if(!this.carrier||this.fall)return
  this.resetCrewMotion()
  this.ladderMove=null;this.ladderStopped=0
  this.inRanger=false;this.aboardWalk=this.walk=true;this.view=1;this.yaw=0;this.pitch=-.042;this.deck=i
  if(i===12){this.zone='float';this.walkPos.set(hubEye,0,landing);return}
  // Rooms face forward (-Z); in Command, stand under the spoke behind the chairs.
  this.zone='ring';toStation(i*pitch,eyeHeight,i===0?spokeZ:0,this.walkPos)
 }
 helm(){
  if(!this.linked||this.fall||this.dead||this.eva||this.incapacitated)return
  this.pendingRelease=null
  if(this.docked)this.board()
  this.resetCrewMotion()
  this.seatMove=this.ladderMove=null;this.ladderStopped=0;this.scope=-1
  this.inRanger=false;this.aboardWalk=this.walk=false;this.viewAs(1)
  this.zone='ring';this.deck=0;this.walkPos.copy(commandEye)
 }
 ranger(keepView=false){
  if(!this.carrier||this.fall)return
  this.velocityHold();this.updateEnvironment()
  this.carrier=false;this.docked=true;this.resumeSeat()
  if(!keepView)this.viewAs(1)
  this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,contactRange/U);this.q.copy(this.stationQ).multiply(aft)

 }
 get assisting(){
  const s=this.surface
  if(s)return !!(s.recovering||s.launchQueued||s.phase==='down'&&s.guided||s.phase==='up'&&!s.manualLift)
  return !!(this.auto||this.guided||this.entry?.departing)
 }
 get dockCountdown(){return this.auto?.dockCountdown||0}
 acceptDock(){
  if(!this.dockCountdown)return
  this.auto.dockCountdown=0
  this.warp=this.auto.resumeWarp
 }
 interrupt(){
  const a=this.auto
  if(!a)return
  if(this.dockCountdown){
   // Leave the pilot at stand-off with the port's spin and no queued course.
   this.auto=this.interrupted=null;this.warp=1;this.thrust=0
   this.translation.set(0,0,0)
   if(this.view===3)this.viewAs(2)
   return
  }
  if(a.curve){this.thrust=0;this.translation.set(0,0,0)}
  this.interrupted={tourAfter:a.tourAfter,...(a.next||{id:a.id,type:a.type,destination:a.destination,via:a.passed?0:a.via||0}),arc:a.arc*(1-a.elapsed/a.duration)||0,released:0}
  this.until=0;this.warp=1;this.auto=null
 }
 // Moving around the pressure cabin never opens the exterior hatch.
 get canBail(){
  return !this.eva&&!this.surface&&!this.linked&&!this.fall&&!this.dead&&(this.integrity<=.01||!!this.sections.R0?.area)
 }
 bail(){if(this.canBail)abandon(this,U)}
 get freeCamera(){return this.view===3&&!this.surface}
 get travelSpeed(){return cameraRates[Math.min(this.cameraRate+Number(this.fastCamera),cameraRates.length-1)]}
 cycleSpeed(){this.cameraRate=(this.cameraRate+1)%cameraRates.length}
 freeFly(dt,{x=0,y=0,z=0,drive=0,boost=false,side=0,ascend=0,crewRate=1}){
  dt*=crewRate
  this.freeQ.multiply(euler(x*dt,y*dt,z*dt))
  const d=V(side,ascend,-drive).clampLength(0,1).applyQuaternion(this.freeQ)
  this.fastCamera=boost
  const speed=this.travelSpeed
  this.freeSpeed=d.length()*speed
  this.freePos.addScaledVector(d,dt*speed)
  if(drive||side||ascend||boost)this.freeMoved=true
 }
 get canStand(){
  if(this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove||this.pendingRelease)return false
  if(this.surface)return !this.surface.impact&&(this.surface.phase==='landed'?airlockReady(this.surface)&&!this.surface.launchQueued&&(!this.surface.flood||this.surface.flood==='ready'):this.assisting)
  return !this.entry||this.assisting
 }
 get inPlanetOrbit(){
  return this.arrival>=2&&this.arrival<=4&&!this.entry&&!this.surface&&!this.eva&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead
 }
 get canStartDescent(){return this.inRanger&&(this.linked||this.rangerSeated)}
 get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}
 get linked(){return this.docked||this.carrier}
 get canDock(){
  return !this.linked&&!this.seal&&!this.ringLost&&!this.dead&&!this.eva&&!this.fall&&
   !this.assisting&&!this.surface&&!this.entry&&!this.departure&&this.sol===this.stationSol
 }
 get ringRate(){return this.stationSpin-(this.carrier?this.omega.z:0)}
 get weightless(){return Math.abs(this.ringRate)<1e-5}
 get ringLost(){return !!this.damage.at(-1)?.rupture}
 get unconscious(){return !!this.spinRisk?.blackout}
 get incapacitated(){return this.unconscious||this.ringLost&&!this.inRanger}
 get pilotG(){return gravity(Math.hypot(this.walkPos.x,this.walkPos.y),this.ringRate)/9.80665}
 brakeRing(dt){
  const normal=Math.sign(this.stationSpin)*spinRate
  adjustSpin(this,dt,slewRate(this.stationSpin,normal,.23,dt))
  return this.stationSpin===normal
 }
 // Structural load follows the ring. Crew exposure depends on distance
 // from the axis, even when viewing from an exterior camera.
 spinStep(dt,z){
  const rate=this.stationSpin
  let risk=this.spinRisk
  if(!z){
   this.spinPauseUntil=0
   if(risk)risk.release=false
  }
  if(risk?.blackout){
   if(this.brakeRing(dt)){
    risk.wake+=dt
    if(risk.wake>=1.4){
     risk.blackout=false;risk.exposure=0;risk.release=!!z
     this.spinReportUntil=this.t+6
     this.say('spinRestored')
    }
   }
   return
  }
  if(risk?.release)return
  if(z&&this.t>=this.spinPauseUntil){
   adjustSpin(this,dt,rate-clamp(z,-1,1)*alpha(this).z*dt)
   if(!this.stationSpin)this.spinPauseUntil=this.t+1
  }
  const speed=Math.abs(this.stationSpin)/rpm
  if(!risk&&speed>=8){
   // Sample joint strength once per incident, independent of frame rate.
   risk=this.spinRisk={limit:14.5+3*Math.random(),exposure:0,wake:0}
   this.spinReportUntil=0
   this.say('spinHigh');this.message('Endurance overspeed · Reduce spin to prevent structural failure',6)
  }
  if(!risk)return
  const load=this.pilotG
  risk.exposure=clamp(risk.exposure+dt*(load>3?.07+.085*(load-3):-.55),0,1)
  if(speed>=risk.limit){
   this.loseRing()
  }else if(risk.exposure>=1){
   risk.blackout=true;risk.release=true
   this.thrust=0;this.boosting=false
  }else if(speed<7.5&&!risk.exposure)this.spinRisk=null
 }
 loseRing(){
  const origin=this.body[1].clone().multiplyScalar(U)
  this.damage.push({rupture:true,t:this.t,hits:['E12'],origin,strength:1,
   stationQ:this.stationQ.clone(),spin:this.stationSpin})
  this.spinRisk=null
  this.thrust=0;this.boosting=false
  if(this.inRanger){
   // The hub release separates along the axis, clear of tangential debris.
   this.ranger();this.undock(true)
   this.departure={powered:true,orbit:0,elapsed:0}
   this.vel.copy(this.dockAxis).multiplyScalar(9/U)
   this.message('Endurance lost · Ranger clear',7)
  }else{
   this.aboardWalk=this.walk=false;this.seatMove=this.ladderMove=null
   this.message('Ring failure · Pressure lost',5)
  }
  this.viewAs(2)
 }
 get rangerSeated(){return this.inRanger&&!this.aboardWalk&&!this.walk&&!this.seatMove}
 get enduranceChase(){return this.linked&&this.view===2&&!this.aboardWalk&&!this.assisting&&!this.fall}
 // Velocity in the local orbital frame. The Solar System and the gate
 // already use the close-range scale instead of gravitational radii.
 get maneuverSpeed(){
  if(this.docked)return 0
  if(this.entry)return this.entry.velocity.length()
  const near=!this.carrier&&!this.liftAxis&&this.sol===this.stationSol&&this.range<4000
  return this.vel.length()*(near||this.sol||this.gateZone?U:metresPerM)
 }
 get atSpeedLimit(){
  if(this.surface||this.entry||this.docked||this.fall||this.seal)return false
  if(!this.carrier&&!this.liftAxis&&this.sol===this.stationSol&&this.range<4000)return this.vel.length()>=speedLimit-1e-10
  return !this.auto&&!this.sol&&!this.gateZone&&this.r>isco(this.spin)&&this.vel.length()>=cruiseLimit-1e-10
 }
 teleportToRanger(){
  if(!this.linked||this.inRanger||this.fall||this.dead||this.eva)return
  this.resetCrewMotion()
  // Change crew location only. The station keeps its velocity and any active course.
  this.ladderMove=this.seatMove=null;this.ladderStopped=0
  this.scope=this.deck=-1;this.zone='float'
  this.inRanger=this.aboardWalk=true;this.viewAs(1)
  this.walkPos.set(...rangerAisle);this.yaw=0;this.pitch=-.079
 }
 get openPort(){return this.linked&&!hubVented(this)?T.MathUtils.smoothstep(this.t-this.securedAt,.12,1.81):0}
 get dockFault(){return this.carrier?'':dockFault(this)}
 // The Ranger cabin and the station share the rotating frame. Across the gasket the axes
 // reverse (the Ranger docks aft-first); the eye stays on the axis of the throat.
 crossPort(){
  this.resetCrewMotion()
  const p=this.walkPos
  if(this.inRanger){p.set(0,-p.x,contactRange-p.z-.01);this.zone='float';this.deck=12}
  else{p.set(-p.y,1.575,contactRange-p.z-.01);this.deck=-1}
  this.inRanger=!this.inRanger
  this.yaw+=this.inRanger?Math.PI:-Math.PI
 }
 vented(i){const s=this.sections['E'+i];return !!s?.area&&s.pressure<60}
 walkRanger(v,dt,boost=false){
  const p=this.walkPos
  if(this.linked&&this.weightless){
   // Handrails are within reach throughout the narrow Ranger aisle.
   if(v.lengthSq())this.crewVelocity.lerp(v.clampLength(0,1),1-Math.exp(-dt*5))
   v=this.crewVelocity
   boost=false
  }
  const stride=dt*(boost?4.2:1.56)/Math.max(1,v.length())
  const from=p.z,startX=p.x,forward=p.z+sleeveStep(this,v.z*stride),open=this.openPort>.99
  // Guide off-center walkers through the narrowing aisle in either direction.
  // Checking the next width against the old position can trap them at the lip.
  p.z=clamp(forward,.88,open?rangerFace+.2:transom-.67)
  const width=p.z<2.62 ? T.MathUtils.lerp(.28,.53,T.MathUtils.smoothstep(p.z,2.34,2.62))
   :p.z<2.84 ? T.MathUtils.lerp(.53,.451,T.MathUtils.smoothstep(p.z,2.62,2.84))
   :T.MathUtils.lerp(.451,.32,T.MathUtils.smoothstep(p.z,7.12,7.56))
  p.x=clamp(p.x+v.x*stride,-width,width)
  passRobot(p,this.tars,from,startX,width,dt)
  if(p.z>=rangerFace)this.crossPort()
  if(this.linked&&!open&&p.z>2.7&&hubVented(this))this.message('Endurance hub open to vacuum · Hatch stays shut',2)
 }
 seatChange(sit){
  if(this.seatMove||this.fall||this.dead||this.surface?.out||(!sit&&!this.canStand))return
  this.resetCrewMotion()
  const r=this.inRanger
  if(!sit){
   this.crewView=this.view===2||this.view===3?this.view:1
   this.view=1
   if(this.surface?.phase==='landed'||this.docked&&!this.auto){
    this.thrust=0
    if(this.engine==='ready'||this.engine==='start')this.engine='stop'
   }
  }
  this.walk=this.aboardWalk=true
  const chair=r?V(...rangerEye):commandEye.clone()
  const aisle=r?V(...rangerAisle):V(floorR-eyeHeight,0,.91)
  if(!r)this.zone='ring'
  this.seatMove={sit,time:0,seated:sit?0:1,chair,aisle:sit?this.walkPos.clone():aisle,yaw:sit?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:sit?this.pitch:-.079,start:sit?0:this.yaw,tilt:sit?0:this.pitch}
  this.called=false
 }
 moveSeat(dt){
  const m=this.seatMove
  m.time+=dt
  const s=T.MathUtils.smootherstep(m.time,0,1.32),t=m.sit?1-s:s
  m.seated=1-t
  this.walkPos.lerpVectors(m.chair,m.aisle,t)
  // Step around the Command headrest when getting up from the chair.
  if(!this.inRanger){
   // Command sits at the top of the ring: +Y runs along the floor, -X is up.
   const around=m.aisle.y<0?-1:1
   // Clear the headrest sideways before moving aft, even from the far
   // edge of the seat prompt by the ladder.
   if(m.aisle.z>m.chair.z)this.walkPos.z=T.MathUtils.lerp(m.chair.z,m.aisle.z,T.MathUtils.smootherstep(t,.12,1))
   this.walkPos.y+=around*.469*roomScale*Math.sin(Math.PI*t)
   this.walkPos.x-=.205*Math.sin(Math.PI*t)
  }
  if(this.inRanger)this.walkPos.x=T.MathUtils.lerp(m.chair.x,m.aisle.x,T.MathUtils.smoothstep(t,0,.53))
  this.yaw=m.start+(m.yaw-m.start)*t;this.pitch=m.tilt+(m.pitch-m.tilt)*t
  if(s===1){
   this.seatMove=null
   if(m.sit){
    if(this.inRanger)this.resumeSeat()
    else this.helm()
    if(!this.pendingRelease&&this.view===1&&(this.crewView===2||this.crewView===3))this.viewAs(this.crewView)
    this.crewView=1
   }
  }
 }
 get ladderDirection(){
  if(!this.linked||!this.walk||this.inRanger||this.seatMove||this.dead||this.fall)return 0
  const p=this.walkPos
  if(this.spokeDrift)return this.spokeDrift
  if(this.zone==='ring')return this.deck===0&&Math.hypot(p.y,p.z-spokeZ)<1.65?-1:0
  if(this.ladderStopped)return this.weightless&&Math.abs(this.pitch)>.65?(this.pitch>0?-1:1):this.ladderStopped
  if(p.x>hub.radius)return this.pitch>0?-1:1
  return Math.hypot(p.y,p.z-spokeZ)<1.65&&p.z<=hub.front?1:0
 }
 get canFloatSpoke(){
  return this.weightless&&!this.ladderMove&&!this.spokeDrift&&!!this.ladderDirection&&
   (this.crewRise<.08||this.crewRise>=(this.zone==='ring'?.49:.72)||!!this.ladderStopped)
 }
 // Push from a hatch rim and coast through the spoke. Keep the camera free.
 // Grabbing a rung with L switches to the ordinary climb at this height.
 floatSpoke(){
  const direction=this.ladderDirection
  if(!this.canFloatSpoke||!this.ladderClear(direction>0))return
  this.resetCrewMotion()
  this.ladderStopped=0
  this.spokeDrift=direction
  this.crewVelocity.y=-direction*1.65
  this.zone='float'
 }
 driftSpoke(dt,grab){
  const p=this.walkPos,down=this.spokeDrift>0
  if(!this.weightless||grab||!this.ladderClear(down)){
   this.ladderStopped=this.spokeDrift
   this.spokeDrift=0
   this.crewVelocity.set(0,0,0)
   this.footfall='grip'
   return
  }
  // Pull the body over the opening before releasing the handhold.
  const distance=Math.hypot(p.y,p.z-spokeZ)
  if(distance>.001){
   const f=Math.min(1,dt*1.28/distance)
   p.y*=1-f;p.z+=(spokeZ-p.z)*f
   return
  }
  p.x-=this.crewVelocity.y*dt
  if(down?p.x<spokeEnd:p.x>hubEye)return
  p.set(down?spokeEnd:hubEye,0,spokeZ)
  this.zone=down?'ring':'float'
  this.resetCrewMotion()
  this.footfall='grip'
 }
 ladderClear(down){
  if(!this.vented(13)&&!this.vented(down?0:12))return true
  this.message('Pressure loss · Ladder hatch closed',2)
  return false
 }
 useLadder(){
  if(this.ladderMove){this.ladderStopped=this.ladderMove.down?1:-1;this.ladderMove=null;return}
  const direction=this.ladderDirection
  if(!direction)return
  const down=direction>0
  if(!this.ladderClear(down))return
  this.resetCrewMotion()
  // Center over the hatch even from a save against the far wall. In the
  // shaft itself, center on the rungs at the current height.
  const p=this.walkPos
  const x=this.zone==='ring'?spokeEnd:Math.max(hubEye,p.x)
  this.ladderStopped=0
  this.ladderMove={down,target:V(x,0,spokeZ),stage:'align'}
 }
 moveLadder(dt){
  const m=this.ladderMove,p=this.walkPos
  if(!this.ladderClear(m.down)){this.ladderMove=null;return}
  const distance=p.distanceTo(m.target)
  const step=dt*(m.stage==='shaft'?4.8:2.6)
  // At shaft speed the climber passes 15 rungs per second. Accent every
  // fourth rung on the loaded side, with a lighter hand catch in the sound.
  if(!this.weightless&&m.stage==='shaft'&&distance>step){
   m.travel+=step
   if(m.travel>=1.28){
    m.travel%=1.28
    this.footfall=m.down?'down':'up'
   }
  }
  const turn=Math.min(1,dt*6)
  // Level out facing the ring corridor on descent and the Ranger on return.
  const shaft=T.MathUtils.smoothstep(m.down?spokeEnd-p.x:p.x,0,5)
  const heading=m.down?Math.PI*(1.5-.5*shaft):Math.PI
  const angle=heading-this.yaw
  this.yaw+=Math.atan2(Math.sin(angle),Math.cos(angle))*turn
  this.pitch+=(shaft*(m.down?-1.42:1.42)-this.pitch)*turn
  if(distance>step){p.lerp(m.target,step/distance);return}
  p.copy(m.target)
  if(m.stage==='align'){
   this.footfall='grip';m.travel=0
   this.zone='float';m.stage='shaft';m.target.x=m.down?spokeEnd:hubEye
  }else if(m.stage==='shaft'){
   this.footfall=this.weightless?'grip':m.down?'land':'deck'
   // Step onto the landing at either end before releasing the camera.
   if(m.down)this.zone='ring'
   m.stage='aisle';m.target.z=m.down?.55:landing
  }else{
   this.zone=m.down?'ring':'float'
   this.ladderMove=null
   this.yaw=heading;this.pitch=0
  }
 }
 resetCrewMotion(){
  this.spokeDrift=0
  this.crewVelocity=V()
  this.crewRise=0;this.jumpHeld=false
  this.stride=0;this.headBob=0;this.footfall=null
 }
 // Velocity in the local deck frame. Keep takeoff momentum until landing.
 moveCrew(v,dt,boost,jump){
  const speed=boost?5.8:2.55,velocity=this.crewVelocity
  const push=jump&&!this.jumpHeld
  this.jumpHeld=jump
  const accel=this.weightless?0:gravity(this.zone==='ring'?floorR:hubFloor,this.ringRate)
  if(this.weightless){
   // Push from a floor, ceiling or rail. In free drift only looking changes.
   const p=this.walkPos
   const wall=this.zone==='ring'
    ?Math.abs(p.z)>(this.deck<0?.55:2.55)
    :Math.abs(p.y)>.65||p.z<hub.back+.8||p.z>hub.front-.3
   const reach=wall||this.crewRise<.08||this.crewRise>=(this.zone==='ring'?.49:.72)
   if(reach&&v.lengthSq())velocity.lerp(v.clampLength(0,1).multiplyScalar(1.28),this.crewRise>.08?1:1-Math.exp(-dt*5))
   if(push&&reach){
    if(wall&&this.crewRise>=.08&&this.crewRise<.49)velocity.set(0,0,0)
    else velocity.y=this.crewRise<.08?1.3:-1.3
   }
  }else if(!this.crewRise){
   velocity.copy(v).clampLength(0,1).multiplyScalar(speed)
   if(push)velocity.y=Math.min(2.8,Math.sqrt(2*accel))
  }
  this.crewRise+=dt*(velocity.y-.5*accel*dt)
  velocity.y-=accel*dt
  const dx=velocity.x*dt,dz=this.zone==='ring'?velocity.z*dt:sleeveStep(this,velocity.z*dt),p=this.walkPos
  const clearance=this.zone==='ring'?.5:walkHub(p,dx,dz,this.openPort>.99,this.weightless)
  if(this.crewRise<=0||this.crewRise>=clearance){
   this.crewRise=clamp(this.crewRise,0,clearance)
   velocity.y=0
  }
  if(this.zone==='ring'){
   const plan=toPlan(p),q=V(plan.u,0,plan.w),from=roomAt(plan)
   moveOnRing(this,q,dx,dz,this.tars.zone==='ring'?this.tars:null)
   if(q.x>=11.5*pitch)q.x-=12*pitch;else if(q.x<-.5*pitch)q.x+=12*pitch
   const to=roomAt({u:q.x,w:q.z})
   if(to>=0&&to!==from&&this.vented(to)){
    this.message(rooms[to]+' open to vacuum · Pressure door shut',2)
    q.set(plan.u,0,plan.w)
   }
   toStation(q.x,eyeHeight+this.crewRise,q.z,p)
  }else p.x-=this.crewRise
 }
 walkStation(v,dt,{boost=false,brake=false}){
  const p=this.walkPos
  if(!this.ladderStopped&&this.canFloatSpoke&&v.y*this.ladderDirection<-.6)this.floatSpoke()
  if(this.spokeDrift){
   this.driftSpoke(dt,brake&&!this.jumpHeld)
   this.jumpHeld=brake
  }else if(this.ladderMove||this.ladderStopped){
   this.jumpHeld=!!brake
   if(this.ladderMove)this.moveLadder(dt)
  }else if(this.zone==='ring'||p.x<=hub.radius){
   this.moveCrew(v,dt,boost,!!brake)
   if(this.zone!=='ring'&&p.z>=receiver){this.crossPort();return}
  }
  this.deck=this.zone==='ring'?roomAt(toPlan(p)):p.x>hub.radius+.3?13:12
 }
 stopAuto(quiet=false){
  if(this.auto&&!quiet)this.say('cancel')
  this.auto=null;this.omega.set(0,0,0);this.translation.set(0,0,0)
 }
 plan(id,via=0,solo=false){
  if(id===1||this.ringLost)return null
  const from=solo||this.carrier?this.pos:this.body[1]
  const target=this.body[id]
  const end=id===0?start:target.clone().addScaledVector(from.clone().sub(target).normalize(),radii[id]*3.26)
  if(end.distanceTo(from)<.00001)return null
  if(via&&via===id)return null
  const p=via?assistRoute(from,end,up,this.body,radii,via):route(from,end,up)
  if(!p)return null
  const docking=solo||this.carrier||this.docked?null:rendezvous(this.pos,this.body[1],this.dockAxis,U,false,this.vel,this.q,this.dockingBudget)
  p.rangerCost=docking?dockCost(docking):0;p.dockingTime=docking?.duration||0
  p.cost=burnCost(this.endFuel,p.duration)
  p.allowed=!this.realisticFuel||this.endFuel>=p.cost&&this.fuel>=p.rangerCost
  return p
 }
 options(id){
  const all=[0,2,3,4].map(v=>this.plan(id,v)).filter(Boolean)
  return [all[0],...all.slice(1).sort((a,b)=>a.cost-b.cost)]
 }
 resume(){
  const req=this.interrupted
  this.interrupted=null
  if(req){
   if(req.type==='solar')return this.flySolar(req.destination)
   this.go(req.id,req.type,req.via,true)
   if(req.tourAfter&&this.auto)(this.auto.next||this.auto).tourAfter=true
   if(this.auto?.type==='tour'&&req.arc){
    this.auto.arc=req.arc
    this.auto.duration*=req.arc/TAU
   }
  }
 }
 startDescent(guided=true){
  if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return
  if(this.linked&&this.prepareRelease(guided?'land':'manualEntry'))return
  if(this.engine!=='ready'){this.message('Press I to start engines before descent');return}
  if(!this.canStartDescent){this.message('Return to the Ranger pilot seat');return}
  this.entryOffer=0
  if(this.carrier)this.ranger(true)
  if(this.docked){
   this.undock(true)
   this.departure={powered:true,orbit:0,elapsed:0}
  }
  if(guided&&this.range<4000&&!this.stationSol&&!this.ringLost&&
     (this.range<125||this.planetClearance()<100)){
   const d=this.departure??={orbit:1}
   d.guiding=d.powered=true
   delete d.elapsed;delete d.bypass
   // On a manual handoff, vel already carries the chart-space derivative
   // of pos. Keep it continuous while the port controller arrests drift.
   this.entry=null
   // Keep the inherited spin and axial separation speed until the jets
   // brake them. A turn at the port can swing a wing through the hub.
   d.outward=this.pos.clone().sub(this.body[1]).normalize()
  }
  if(!this.entry&&!this.departure?.guiding)this.saveApproach()
  if(this.entry){this.entry.hold=null;this.entry.departing=false;this.entry.manualLift=false}
  this.updateEnvironment()
  this.liftJet=null
  this.resumeSeat()
  this.scan=0;this.guided=guided
  this.manualEntry=!guided
  if(!guided)this.message('Manual entry · Aim at the planet and hold W')
  else if(this.departure?.guiding)this.message('TARS · Clearing Endurance')
 }
 saveApproach(vel=this.vel.clone()){
  this.descentStart={id:this.arrival,pos:this.pos.clone(),q:this.q.clone(),vel,fuel:this.fuel,integrity:this.integrity}
 }
 retryApproach(){
  const s=this.surface
  if(!s||!this.dead)return
  const checkpoint=this.descentStart
  this.surface=this.entry=this.liftJet=this.departure=null
  this.dead=this.walk=this.aboardWalk=this.guided=this.manualEntry=false
  this.thrust=this.liftPower=0;this.warp=1
  this.engine='ready';this.spool=1
  this.omega.set(0,0,0);this.vel.set(0,0,0)
  if(checkpoint?.id===s.id){
   this.pos.copy(checkpoint.pos);this.q.copy(checkpoint.q);this.vel.copy(checkpoint.vel)
   this.fuel=checkpoint.fuel;this.integrity=checkpoint.integrity
  }else{
   this.pos.copy(this.body[s.id]).addScaledVector(s.local.normal,radii[s.id]*1.23)
   this.q.copy(look(this.body[s.id].clone().sub(this.pos)))
   this.fuel=Math.max(20,this.fuel)
  }
  this.updateEnvironment()
  this.message('Approach reset · Select manual or guided descent')
 }
 localFrame(){return frame(this,this.arrival,radii[this.arrival])}
 practice(id,orbit=false){
  this.reset()
  this.pos.copy(this.body[id]).addScaledVector(V(0,.15,1).normalize(),radii[id]*3.26)
  this.anchor=this.pos.clone().add(stationOffset)
  this.q.copy(look(this.body[id].clone().sub(this.pos)))
  this.updateEnvironment();if(!orbit)beginLanding(this)
 }
 advanceClock(dt){
  this.t+=dt;this.local+=dt;this.far+=dt*this.rate
  // Keep the same ring phase through time skips as through normal flight.
  this.spinBias+=dt*(this.stationSpin-spinRate)
 }
 get canSleep(){
  if(this.surface||this.entry||this.dead||this.eva||this.fall||this.incapacitated||this.walk||this.seatMove||this.ladderMove)return false
  const a=this.auto
  return !!(this.seal||a?.curve||a?.legs&&a.type!=='approach')
 }
 // Only explicit crew sleep consents to docking. Ordinary elapsed time
 // stops at the decision, even if the browser skipped a whole frame.
 sleepToArrival(){
  if(!this.canSleep)return
  while(this.canSleep){
   const a=this.auto
   if(this.dockCountdown)this.acceptDock()
   if(this.seal)this.step(Math.max(.000001,sealTime-this.seal),{})
   else this.sleep(a.duration-a.elapsed)
   // Follow a queued transfer or a rendezvous after a solar return.
   // A missed capture or new sightseeing orbit ends the skip.
   if(this.auto===a&&!this.dockCountdown&&!this.seal)break
  }
  this.warp=1
 }
 sleep(seconds=Infinity){
  const a=this.auto
  // Only a stationary, landed ship can skip surface time without flying through terrain.
  if(this.surface?.phase==='landed'&&Number.isFinite(seconds)&&seconds>0&&!this.surface.out&&!this.surface.launchQueued){
   this.rate=this.surface.id===2?millerRate:timeRate(this.pos.length(),this.spin)
   this.surface.t+=seconds;this.advanceClock(seconds)
   return
  }
  if(!a?.curve&&!((a?.legs||a?.type==='tour')&&Number.isFinite(seconds)))return
  const remain=Math.min(a.duration-a.elapsed,seconds)
  if(remain<=0)return
  const n=Math.min(512,Math.ceil(remain))
  for(let i=0;i<n&&this.auto===a&&!this.dockCountdown;i++)this.step(Math.min(remain/n,a.duration-a.elapsed+.000001),{x:0,y:0,z:0,drive:0,side:0})
  if(this.auto===a&&a.duration-a.elapsed<.001)this.step(.001,{})
  this.updateEnvironment()
  if(Number.isFinite(seconds)&&seconds>remain&&this.auto&&a!==this.auto)this.sleep(seconds-remain)
 }
 go(id,type='fly',via=0,resuming=false){
  if(this.surface||this.seal||this.eva||this.unconscious)return
  if(this.ringLost&&type!=='dive'&&type!=='tour'){this.message('Endurance lost · No docking available');return}
  if(type==='passage'){this.transit();return}
  if(this.sol&&id===1&&this.stationSol&&!this.linked&&this.range>4000)return this.flySolar(9)
  if(this.sol&&!(id===1&&this.stationSol)){this.message('Cross the wormhole to return to Gargantua');return}
  if(this.engine!=='ready'){this.message('Press I to start engines before departure');return}
  if(id===1&&this.auto?.id===1&&(type==='approach')===(this.auto.type==='approach'))return
  if(type!=='tour'&&!resuming&&this.arrival===id&&id>=2&&!this.auto&&!this.docked&&!via){this.message('Already in orbit');return}
  if(this.fall>0)return
  const solo=type==='solo'
  if(solo&&(this.realisticFuel||this.linked||this.aboardWalk))return
  const transfer=id!==1&&(solo||type==='fly'||type==='cross')
  const selected=transfer?this.plan(id,via,solo):null
  if(transfer&&!selected){this.message('No transfer needed or flyby unavailable');return}
  if(selected&&!selected.allowed){this.message('Insufficient propellant for this transfer',5);return}
  this.interrupted=null;this.entryOffer=0;this.liftAxis=null
  this.entry=null;this.guided=this.manualEntry=false
  if(transfer&&!solo&&!this.carrier){
   if(!this.docked){
    if(!this.auto?.legs||this.auto.type==='approach')this.go(1)
    if(this.auto?.legs)this.auto.next={id,type,via}
    return
   }
   this.board()
  }
  if(this.docked&&(type==='tour'||type==='dive'))this.board()
  if(this.linked&&id===1){this.message('Ranger already docked');return}
  // A collar knocked apart in a collision cannot seal, so TARS will not fly a docking it cannot finish.
  if(!this.docked&&(id===1||transfer&&!solo)&&this.dockFault){
   this.say(this.dockFault)
   this.message(this.dockFault==='portbroken'?'Endurance docking port damaged · No seal possible':'Ranger docking collar damaged · No seal possible',6)
   return
  }
  if(this.docked)this.undock(true)
  // A transfer can be commanded remotely from the Ranger. Keep crew and camera in place.
  this.departure=null;this.gateZone=false;this.scope=-1
  this.sol=id===1?this.stationSol:false
  if(this.view>2)this.viewAs(2)
  if(!this.carrier&&!this.aboardWalk)this.resumeSeat()
  this.stopAuto(true);if(id!==1||selected)this.vel.set(0,0,0)
  this.scan=0;this.thrust=0
  const plan=selected
  if(!plan&&id!==1&&type==='fly'){this.message('Already in orbit');return}
  let duration=plan?.duration??(type==='tour'?orbital(Math.max(this.r,isco(this.spin)),this.spin).period:type==='dive'?600:Math.max(30,Math.sqrt(this.range)*1.23+24))
  let a=this.auto={id,type,elapsed:0,duration,from:this.pos.clone(),fromQ:this.q.clone()}
  if(id===1&&!plan){
   Object.assign(a,rendezvous(this.pos,this.body[1],this.dockAxis,U,type==='approach',this.vel,this.q,this.dockingBudget))
   a.center=this.body[1].clone();a.portAttitude=this.mount.clone()
   a.rangerCost=dockCost(a)
   if(a.rangerCost>this.dockingBudget){this.stopAuto(true);this.message('Insufficient Ranger fuel for rendezvous');return}
  }
  if(plan){Object.assign(a,plan);this.say('transfer');return}
  if(type==='tour'){
   const i=id
   a.arc=TAU
   a.center=V()
   if(i>=2&&i<=5){
    // Use full-size planet parameters to time the orbit, even on the scaled chart.
    const r=[0,0,6340000,6400000,6371000][i]+Math.max(0,this.altitude)
    a.duration=i===5?3600:TAU*Math.sqrt(r**3/[0,0,5.12e14,3.54e14,3.99e14][i])
    a.center.copy(this.body[i]);a.world=i
   }
   a.fromV=this.pos.clone().sub(a.center)
   a.axis=orbitalFrame(a.fromV,up,this.spin).axis
  }
  if(a.world){this.message('Scenic orbit · '+destinations[a.world][0]);return}
  this.say(type==='tour'?'tour':id===1?'auto':type==='dive'?'warn':id===0?'home':'auto')
 }
 // Crew motion and engine ignition finish before the clamps can release.
 // A camera change never moves the crew or cancels a pending return.
 prepareRelease(action){
  if(!this.inRanger){this.message('Return to the Ranger before undocking');return true}
  if(this.integrity<=.01){this.message('Ranger disabled · Engines lost');return true}
  if(this.rangerSeated&&this.engine==='ready')return false
  if(!this.pendingRelease)this.resetCrewMotion()
  this.pendingRelease=action
  this.entryOffer=0
  return true
 }
 undock(quiet=false){
  if(!quiet){
   if(!this.linked||this.fall||this.dead||this.eva||this.incapacitated||this.assisting)return
   if(this.prepareRelease('undock'))return
   if(this.carrier)this.ranger(true)
  }
  this.pendingRelease=null
  this.entryOffer=0
  const releasing=this.docked
  this.docked=false
  this.thrust=0;this.translation.set(0,0,0)
  this.departure=!quiet?{powered:false,orbit:0,elapsed:0}:null
  if(releasing){
   // The port faces aft in the Ranger frame. Switching from the helm
   // can leave omega at zero even while the docking ring is spinning.
   this.q.copy(this.stationQ).multiply(aft)
   this.omega.set(0,0,-this.stationSpin)
  }
  if(!releasing)this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/U)
  // The separation impulse acts along the actual port normal in the
  // moving hub frame. Leave the pilot free to steer or brake immediately.
  this.vel.copy(this.dockAxis).multiplyScalar(1.68/U)
  this.updateEnvironment()
  if(!quiet){this.message('Ranger released');this.say('undock')}
 }
 // Stay in the port frame until a straight approach to the planet clears
 // the swept volume of Endurance, the Ranger and the chase camera. A port
 // facing away from the planet needs a lateral burn before turning inbound.
 planetClearance(){
  const r=this.pos.clone().sub(this.body[1])
  const path=this.body[this.arrival].clone().sub(this.pos)
  return r.addScaledVector(path,clamp(-r.dot(path)/path.lengthSq(),0,1)).length()*U
 }
 guideDeparture(d,dt){
  const r=this.pos.clone().sub(this.body[1]).multiplyScalar(U)
  const miss=this.planetClearance()
  // Brake at the end of each leg. The incoming and outgoing frames have
  // different length scales, so change frames at rest relative to the hub.
  const stopped=this.vel.length()*U<.05&&Math.abs(this.thrust)<.02
  if(d.orbit>=1&&stopped&&miss>=100)return null
  if(!d.bypass&&this.range>=124&&stopped&&miss<100){
   const across=this.body[this.arrival].clone().sub(this.pos).normalize().projectOnPlane(d.outward)
   if(across.lengthSq()<1e-8)across.set(1,0,0).applyQuaternion(this.q).projectOnPlane(d.outward)
   d.bypass=across.normalize()
   this.message('TARS · Passing outside the ring')
  }
  const direction=d.bypass||d.outward
  const nose=V(0,0,-1).applyQuaternion(this.q)
  const aim=Q().setFromUnitVectors(nose,direction).multiply(this.q)
  const distance=Math.max(0,(d.bypass?155:125)-r.dot(direction))
  const targetSpeed=Math.min(12,Math.sqrt(5*distance),distance)
  const aligned=T.MathUtils.smoothstep(nose.dot(direction),.9999,1)
  const speed=this.vel.dot(direction)*U
  const drift=this.vel.clone().projectOnPlane(direction).multiplyScalar(U)
  if(speed<-.1||drift.length()>.1)return {brake:true,rollRate:0}
  const drive=clamp((targetSpeed-speed)*.85,-1,1)*aligned
  const trim=drift.applyQuaternion(this.q.clone().invert()).multiplyScalar(-10).clampLength(0,1)
  return {...aimInputs(this,dt,aim),rollRate:0,drive,strafe:trim.x*aligned,lift:trim.y*aligned}
 }
 // Coast at release speed for three seconds. Choose the next upright
 // attitude reachable without reversing roll or exceeding the RCS torque.
 releaseRoll(d,dt){
  if(!d.brake){
   const rate=this.omega.z,speed=Math.abs(rate)
   if(speed<.0001){delete d.elapsed;return 0}
   const level=this.q.clone().invert().multiply(this.mount).multiply(aft)
   const angle=Math.sign(rate)*2*Math.atan2(level.z,level.w)
   const margin=Math.max(1.9,speed/.32)
   const extra=T.MathUtils.euclideanModulo(angle-speed*(3+margin),TAU)
   d.brake={rate,margin,duration:2*margin+extra/speed}
  }
  const {rate,margin,duration}=d.brake
  // Integrated rate falls continuously to zero. Sampling the integral
  // keeps the final angle independent of the simulation step size.
  const angle=t=>{
   const u=clamp(t-3,0,duration)
   return rate*(Math.min(3,t)+u-margin*(u/duration)**(duration/margin))
  }
  const command=(angle(d.elapsed+dt)-angle(d.elapsed))/dt
  d.elapsed+=dt
  if(d.elapsed>=3+duration&&Math.abs(command)<1e-7)delete d.elapsed
  return command
 }
 flySolar(destination){
  if(this.ringLost&&destination===9)return
  if(!this.sol||this.auto||this.seal||this.eva)return
  if(this.engine!=='ready'){this.message('Start engines before departure');return}
  const plan=solarPlan(this,destination)
  if(!plan||!plan.allowed){this.message(plan?'Insufficient fuel for this transfer':'No transfer available');return}
  if(this.docked)this.board()
  if(this.view>2)this.viewAs(2)
  this.scope=-1;this.solarBody=-1;this.departure=null;this.interrupted=null
  this.auto={...plan,type:'solar',id:5,from:this.pos.clone(),fromQ:this.q.clone()}
  this.say('transfer')
 }
 // Both mouths share the same chart origin. Crossing maps the incoming
 // normal onto the far side of the throat and preserves inertial velocity.
 transit(){
  if(this.sol&&this.pos.distanceTo(this.body[5])*U>4000)return this.flySolar(8)
  if((this.arrival!==5&&!this.sol&&!this.gateZone)||this.auto||this.seal||this.eva)return
  if(this.engine!=='ready'){this.message('Start engines before transit');return}
  if(this.docked)this.board()
  if(this.view>2)this.viewAs(2)
  this.scope=-1;this.interrupted=null;this.warp=1;this.departure=null
  this.auto={type:'passage',id:5,elapsed:0,stage:'Line up',through:false}
 }
 flyGate(dt){
  const a=this.auto
  a.elapsed+=dt;a.boost=true
  const to=this.body[5].clone().sub(this.pos),range=to.length()*U
  // Aim along a chord past the center. A 600 m impact parameter
  // crosses the throat at about 37 degrees to the local normal.
  if(!a.chord){
   const axis=to.normalize(),normal=V().crossVectors(axis,Math.abs(axis.y)>.95?V(1,0,0):up).normalize()
   a.chord=axis.applyAxisAngle(normal,Math.asin(Math.min(.6,600/range)))
  }
  const axis=a.chord
  const forward=V(0,0,-1).applyQuaternion(this.q)
  const aim=Q().setFromUnitVectors(forward,axis).multiply(this.q)
  const aligned=forward.dot(axis)>.998
  const speed=this.vel.length()*U
  const fuel=this.carrier?this.endFuel:this.fuel
  if(!fuel){this.stopAuto(true);this.message('Propellant depleted');return}
  const brake=(!aligned&&speed>.18)||a.through&&range>3100
  const drive=!aligned||brake?0:a.through?0:speed<96?1:0
  a.stage=brake?'Braking':!aligned?'Aligning':a.through?'Clearing throat':drive?'Accelerating':'Coasting'
  actuate(this,dt,{...aimInputs(this,dt,aim),drive,boost:true,brake},false)
  this.vel.addScaledVector(forward,dt*this.thrust*flightPower(true)/U)
  if(brake)this.vel.multiplyScalar(Math.exp(-1.6*dt))
  this.pos.addScaledVector(this.vel,dt)
  if(this.carrier)this.endFuel=Math.max(0,fuel-burnCost(fuel,dt*(Math.abs(this.thrust)+Number(brake)),true))
  else this.fuel=Math.max(0,fuel-dt*(Math.abs(this.thrust)+Number(brake))*1.38)
  if(a.through&&brake&&speed<.1&&range>3099){
   this.velocityHold();this.message(this.sol?'Saturn · G to view Solar System':'Gargantua system · Transit complete',6)
  }
 }
 gateContact(before){
  const origin=this.body[5],r=radii[5]
  const n=before.clone().sub(origin),delta=this.pos.clone().sub(before)
  const along=n.dot(delta),d2=delta.lengthSq()
  if(along>=0||!d2||n.lengthSq()<r*r-1e-8)return
  const discriminant=along*along-d2*(n.lengthSq()-r*r)
  if(discriminant<=0)return
  const u=(-along-Math.sqrt(discriminant))/d2
  if(u<-.00001||u>1)return
  n.addScaledVector(delta,u)
  this.pos.addScaledVector(n,-2)
  this.solarBody=-1
  this.sol=!this.sol;this.scope=-1;this.interrupted=null;this.frame=null;this.scan=0
  if(this.sol&&!this.solarAxis){
   this.solarAxis=this.vel.clone().normalize()
   this.solarFrame=passageFrame(this.solarAxis)
  }
  this.solarUp=V(0,1,0).applyQuaternion(this.q)
  this.crossing=this.t
  if(this.auto?.type==='passage')this.auto.through=true
  this.message(this.sol?'Solar System · Saturn rings':'Gargantua · Wormhole exit',5)
  this.updateEnvironment()
 }
 autopilot(dt){
  let a=this.auto,{type,id,duration,fromQ}=a
  const previous=a.elapsed
  // At the end of spin matching, hold the guidance target while the
  // station and attitude controller continue to turn together at 1x.
  if(this.dockCountdown){
   if(a.dockCountdown<=dt+1e-8)this.acceptDock()
   else a.dockCountdown-=dt
  }else{
   a.elapsed=Math.min(a.duration,a.elapsed+dt)
   if(type==='return'&&a.legs&&a.dockCountdown==null&&a.elapsed>=a.spinStart+a.spinSeconds-1e-8){
    a.elapsed=a.spinStart+a.spinSeconds
    a.dockCountdown=dockDecisionSeconds
    a.resumeWarp=this.warp;this.warp=1
    this.say('dockCountdown')
   }
  }
  let u=clamp(a.elapsed/duration,0,1),prev=this.pos.clone(),target=a.solar?a.center:this.body[id]
  let endQ=Q()
  if(a.curve){
   this.pos.copy(travel(a))
   // Charge only the part actually flown with finite fuel, including a
   // partial final tick when sleeping through the end of the transfer.
   if(this.realisticFuel){
    const tank=this.carrier?'endFuel':'fuel'
    this[tank]=Math.max(0,this[tank]-burnCost(this[tank],a.elapsed-previous,this.carrier))
   }
   endQ=id===1?this.mount.clone():id===0?Q():look(target.clone().sub(this.pos),up).multiply(euler(-.09,-.06,0))
  }else if(type==='tour'){
   const n=a.fromV.clone().applyAxisAngle(a.axis,a.arc*u)
   this.pos.copy(n).add(a.center)
   endQ=look(n.clone().negate(),a.axis).multiply(euler(-.13,.08,-.14*Math.sin(TAU*u)))
   if(!a.world)for(let [i,line] of ['first','second','third','fourth','fifth'].entries())if(u>=(i+.5)/5&&(a.elapsed-dt)/duration<(i+.5)/5)this.say(line)
  }else if(type==='dive'){
   this.diveStep(dt)
   endQ=look(this.pos.clone().negate(),up)
  }else if(id===1){
   a.goal=approach(a)
   if(this.momentum&&a.center){
    // Aim at the moving hub. Correct for axis precession in the last
    // alignment leg without imposing a spin on the whole transfer.
    const delta=this.mount.clone().multiply(a.portAttitude.clone().invert())
    const weight=T.MathUtils.smoothstep(a.elapsed-a.spinStart,-19,0)
    a.goal.sub(a.center).applyQuaternion(Q().slerp(delta,weight)).add(this.body[1])
    a.velocity.applyQuaternion(Q().slerp(delta,weight))
   }
   endQ.copy(this.mount)
   // The Ranger faces away from the station. Synchronize both roll rate
   // and phase at stand-off, then track the port throughout final braking.
   if(a.cruise?.rapid){
    // Predict the port phase at spin lock. The integral of the smooth
    // roll-rate ramp is half its duration. Aim the twisting flip at the
    // remaining phase so there is no separate pause to seek alignment.
    const dtSpin=a.elapsed-a.spinStart,t=clamp(dtSpin/a.spinSeconds,0,1)
    const phase=this.roll+this.stationSpin*(a.spinSeconds*(.5+t**3*(1-.5*t))-dtSpin)
    endQ.multiply(euler(0,0,t===1?this.roll:phase))
   }else if(type!=='approach'&&a.elapsed>=a.spinStart){
    const t=clamp((a.elapsed-a.spinStart)/spinRamp,0,1)
    const phase=this.roll+(a.spinStart+spinRamp-a.elapsed)*this.stationSpin
    const correction=phase-.5*spinRamp*this.stationSpin
    // Blend smoothstep rate toward t³ or 1-(1-t)³ to recover phase without
    // reversing the roll. At 5.6 rpm the ramp has over half a turn of margin.
    const phaseError=Math.atan2(Math.sin(correction),Math.cos(correction))
    const blend=phaseError*this.stationSpin<0?t**3*(4-3*t):t*t*(6-8*t+3*t*t)
    const roll=spinRamp*this.stationSpin*t**3*(1-.5*t)+phaseError*blend
    endQ.multiply(euler(0,0,t===1?this.roll:roll))
    if(t<1)a.stage='Matching spin'
   }
   endQ.multiply(aft)
  }
  const turn=clamp(a.elapsed/(a.legs?21:type==='tour'?Math.max(12,fromQ.angleTo(endQ)*38):6),0,1)
  const aim=Q().slerpQuaternions(fromQ,endQ,turn*turn*(3-2*turn))
  if(a.legs){
   const line=a.cruise
   if(line&&a.elapsed<=a.spinStart){
    const toward=line.pointing||look(line.dir,Math.abs(line.dir.dot(up))>.97?V(1,0,0):up)
    const source=line.intercept?.pointing||fromQ
    if(line.intercept&&a.elapsed<=line.turnStart){
     aim.slerpQuaternions(fromQ,source,slewFraction(a.elapsed-line.intercept.turnStart,fromQ.angleTo(source)))
    }else if(line.rapid&&a.elapsed>line.flipStart){
     const t=T.MathUtils.smoothstep(a.elapsed,line.flipStart,line.flipStart+line.flipSeconds)
     const roll=T.MathUtils.smoothstep(a.elapsed,line.rollStart,line.rollEnd)
     // Pitch over the nose and twist about the moving fuselage. Keep the
     // thrust axis true during the braking pulse, including oblique runs.
     const back=toward.clone().multiply(euler(Math.PI,0,0))
     const trim=Q().setFromUnitVectors(line.dir.clone().negate(),this.dockAxis)
     const twist=back.premultiply(trim).invert().multiply(endQ)
     aim.copy(toward).multiply(euler(Math.PI*t,0,0)).multiply(Q().slerp(twist,roll))
     aim.premultiply(Q().slerp(trim,T.MathUtils.smoothstep(a.elapsed,line.finish,line.rollEnd)))
     if(a.stage==='Settling')a.stage='Aligning aft'
    }else if(line.rollStart!=null){
     // Keep the nose-over entirely on the pitch jets. Only after the
     // braking burn do we trim a lateral approach and twist the wings level.
     if(a.elapsed<=line.flipStart)aim.slerpQuaternions(source,toward,slewFraction(a.elapsed-line.turnStart,source.angleTo(toward)))
     else{
      aim.copy(toward).multiply(euler(Math.PI*slewFraction(a.elapsed-line.flipStart,Math.PI),0,0))
      if(a.elapsed>line.finish){
       const nose=line.dir.clone().negate()
       const trim=Q().setFromUnitVectors(nose,this.dockAxis)
       aim.premultiply(Q().slerp(trim,slewFraction(a.elapsed-line.finish,nose.angleTo(this.dockAxis))))
       aim.slerp(endQ,T.MathUtils.smoothstep(a.elapsed,line.rollStart,line.rollEnd))
      }
     }
    }else if(line.flipStart==null){
     // Schedules saved before flip and burn keep their nose-first braking and long turn.
     if(a.elapsed<=line.finish)aim.slerpQuaternions(source,toward,T.MathUtils.smoothstep(a.elapsed-line.turnStart,0,line.turnSeconds-.25))
     else aim.slerpQuaternions(toward,endQ,T.MathUtils.smoothstep(a.elapsed-line.finish,0,Math.min(21,a.spinStart-line.finish)))
    }else{
     // Flipped attitude: aft along the line of travel, rolled to match the docking attitude,
     // so the last trim onto the port axis is a small turn.
     const flipped=Q().setFromUnitVectors(V(0,0,-1).applyQuaternion(endQ),line.dir.clone().negate()).multiply(endQ)
     if(a.elapsed<=line.flipStart)aim.slerpQuaternions(source,toward,T.MathUtils.smoothstep(a.elapsed-line.turnStart,0,line.turnSeconds-.25))
     else if(a.elapsed<=line.finish)aim.slerpQuaternions(toward,flipped,slewFraction(a.elapsed-line.flipStart,toward.angleTo(flipped)))
     else aim.slerpQuaternions(flipped,endQ,T.MathUtils.smoothstep(a.elapsed-line.finish,0,Math.min(line.settle,a.spinStart-line.finish)))
    }
   }
   const input=dockInputs(this,dt,a,aim,U)
   actuate(this,dt,input,true)
   portMotion(this,dt,input,U)
   if(a.drive===1)a.peakThrust=Math.max(a.peakThrust||0,this.thrust)
   this.updatePort()
   a.spinLocked=type!=='approach'&&a.elapsed>=a.spinStart+(a.spinSeconds??spinRamp)&&this.spinError<.5&&this.phase<1&&this.alignment<1
   if(a.spinLocked&&a.stage!=='Soft capture')a.stage='Spin locked'
   if(type!=='approach'&&a.elapsed>=a.contact){
    if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-contactRange)>.16||Math.abs(this.closing)>.15){
     this.stopAuto(true);this.thrust=0;this.message('Capture missed · Reacquire port',5);return
    }
    this.seal=Math.max(.001,a.elapsed-a.contact)
    a.stage='Capture hooks';a.rate=0;this.thrust=0;this.translation.set(0,0,0)
   }
  }else{
   // Long-haul translation follows the analytic 2 g chart solution.
   // The same rate limits and flight controls point the ship on live frames.
   const burning=type==='dive'&&a.elapsed<diveBurn
   if(dt<=.4)actuate(this,dt,{...aimInputs(this,dt,aim),drive:a.curve||burning?1:0,boost:!!a.curve&&this.carrier},false)
   else{this.q.copy(aim);this.omega.set(0,0,0);this.thrust=a.curve||burning?1:0}
   if(type!=='dive')this.vel.subVectors(this.pos,prev).multiplyScalar(1/dt)
  }
  if(u>=1){
   this.stopAuto(true);this.vel.set(0,0,0);this.thrust=0;this.frame=null
   if(a.solar){
    this.solarBody=a.destination<8?a.destination:-1
    this.updateEnvironment()
    if(a.destination===8)this.transit()
    else if(a.destination===9)this.go(1,'return')
    else this.message(solarNames[a.destination]+' · Orbit established',5)
   }
   else if(id===1&&a.curve){this.updateEnvironment();this.go(1,type)}
   else if(id===1&&type!=='approach'){
    this.lock()
    if(a.next){this.go(a.next.id,a.next.type,a.next.via);if(this.auto&&a.next.tourAfter)this.auto.tourAfter=true}
   }
   else if(a.tourAfter){this.updateEnvironment();this.go(id,'tour')}
   else if(id>=2&&id<=4){
    if(a.curve){
     this.entryOffer=id
     this.updateEnvironment()
     this.say(arrivalCalls[id])
    }else this.message(destinations[id][0]+' · Orbit established',5)
   }
   else if(type==='cross'&&id===5){
    this.updateEnvironment();this.transit()
   }else this.say(type==='tour'?'endtour':id===5?'gate':'arrive')
  }
 }
 // The cinematic descent. A burn takes the sideways motion out of the orbit, then the craft falls on the
 // geodesic with the clock sped up so the fall fits in a few seconds. Interrupting hands over the real state.
 diveStep(dt){
  const a=this.auto
  // An inertial frame (no turning): the velocity is then the true velocity relative to the distant stars.
  if(!a.inertial){const old=orbitalFrame(this.pos,up,this.spin);this.vel.add(V().crossVectors(old.axis,this.pos).multiplyScalar(old.omega));this.frame=Object.assign(old,{omega:0});a.inertial=true}
  const f=this.frame,spinV=V()
  if(a.elapsed<diveBurn){
   const inertial=this.vel.clone().add(spinV),n=this.pos.clone().normalize()
   const goal=n.multiplyScalar(inertial.dot(n)).sub(spinV)
   this.vel.lerp(goal,1-Math.exp(-dt/.7))
   coast(this.pos,this.vel,f,dt)
   return
  }
  // Wall seconds map to ship seconds so that the radius shrinks by about 45 percent of itself each second.
  const r=this.pos.length(),vr=Math.max(.04,Math.sqrt(Math.max(0,2/r-.05)))
  const want=.45*r,warpNow=T.MathUtils.clamp(want*492.55/vr,1,40000)
  const sim=Math.min(dt*warpNow,500)
  coast(this.pos,this.vel,f,sim)
  this.advanceClock(sim-dt)
 }
 lock(){
  this.departure=null
  this.translation.set(0,0,0);this.seal=0;this.securedAt=this.t;this.docked=true;this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,contactRange/U);this.q.copy(this.stationQ).multiply(aft);this.omega.set(0,0,-this.stationSpin);this.thrust=0;this.vel.set(0,0,0);this.tanks.ranger=100
  if(this.scans.length===4&&!this.won){this.won=true;this.message('Survey delivered  /  Mission complete',12)}
  else this.message('Docked to Endurance · Hard seal confirmed',4)
  this.say('dock')
 }
 // Intersect the actual displacement with the horizon. A long step may
 // enter and leave the sphere even if both endpoints are outside it.
 captureHorizon(before){
  if(this.sol||this.fall)return false
  const h=horizon(this.spin),delta=this.pos.clone().sub(before)
  if(before.length()>h+delta.length())return false
  const a=delta.lengthSq(),b=before.dot(delta),c=before.lengthSq()-h*h
  if(c>0){
   const disc=b*b-a*c
   if(a===0||disc<0||b>=0)return false
   const hit=c/(-b+Math.sqrt(disc))
   if(hit>1)return false
   this.pos.copy(before).addScaledVector(delta,hit)
  }else this.pos.copy(before)
  if(this.pos.lengthSq()<1e-14)this.pos.set(0,0,.001)
  const energy=this.frame?energyOf(before,this.vel,this.frame):NaN
  this.plunge=startPlunge(this.pos.length(),Number.isFinite(energy)?clamp(energy,.2,4):1,this.spin)
  this.spag=0;this.lam=1;this.lostAt=null
  this.velocityHold();this.fall=.001;this.alarm='';this.scan=0
  this.docked=false;this.view=this.view===1&&!this.walk&&!this.carrier?1:2;this.walk=false;this.aboardWalk=false
  this.pitch=this.yaw=0;this.say('fall');this.updateEnvironment()
  return true
 }
 faceInward(dt,strength){
  const dir=this.pos.clone().normalize().negate()
  const nose=V(0,0,-1).applyQuaternion(this.q)
  const target=Q().setFromUnitVectors(nose,dir).multiply(this.q)
  this.q.slerp(target,1-Math.exp(-dt*strength))
 }
 get walkTilt(){return !this.inRanger&&this.zone==='float'?1.55:1.28}
 // Evaluate cabin input before all flight modes, including the capture
 // interlock and local terrain. The crew clock stays at walking speed in warp.
 cabinStep(dt,c){
  const {x=0,y=0,drive=0,side=0}=c
  if(this.seatMove)return this.moveSeat(dt)
  if(!this.walk&&!this.pendingRelease)return
  // Allow a clear view straight down the ladder.
  const tilt=this.walkTilt
  this.yaw+=y*dt*1.5;this.pitch=clamp(this.pitch+x*dt*1.5,-tilt,tilt)
  const tiltMove=!this.inRanger&&this.weightless?this.pitch:0
  const v=V(side,0,-drive).applyQuaternion(euler(tiltMove,this.yaw,0))
  if(this.pendingRelease){
   // Walk up the physical aisle before using the normal sit animation.
   const turn=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw))
   this.yaw-=clamp(turn,-2.6*dt,2.6*dt)
   this.pitch*=Math.exp(-4*dt)
   v.set(...rangerAisle).sub(this.walkPos).setY(0)
   if(v.length()<.06){
    this.seatChange(true)
    this.walk=this.view===1
    return
   }
   v.normalize()
  }
  const p=this.walkPos,px=p.x,py=p.y,pz=p.z,ranger=this.inRanger
  const climbing=this.ladderMove||this.ladderStopped,airborne=this.crewRise>0
  if(ranger)this.walkRanger(v,dt,c.boost&&!(this.linked&&this.weightless))
  else this.walkStation(v,dt,c)
  if(this.inRanger!==ranger||climbing)return
  const grounded=ranger?!!this.surface||this.linked&&!this.weightless:!this.weightless&&!this.crewRise
  const distance=grounded?Math.hypot(p.x-px,p.y-py,p.z-pz):0
  if(airborne&&grounded){
   this.footfall='land';this.stride=0
  }else if(distance>0){
   // Use actual travel after collisions. One contact per bob cycle.
   const cycle=ranger?(c.boost?5.4:8.6):(c.boost?4.2:6.4)
   const next=this.stride+distance*cycle
   if(Math.floor(next/TAU+.75)>Math.floor(this.stride/TAU+.75))
    this.footfall=ranger?(c.boost?'rush':'cabin'):(c.boost?'run':'deck')
   this.stride=next%TAU
  }
  const lift=distance>0?-Math.sin(this.stride)*(c.boost?.035:.016):0
  this.headBob+=(lift-this.headBob)*(1-Math.exp(-dt*28))
 }
 step(dt,c){
  if(this.dead||dt<=0)return
  if(this.ringLost&&!this.inRanger){
   this.advanceClock(dt)
   if(this.t-this.damage.at(-1).t>=4)this.dead=true
   return
  }
  if(this.unconscious)c={z:c.z}
  if(this.eva){
   this.advanceClock(dt);this.alarm=''
   // Free cam flies on its own; helmet and chase views turn the suit.
   if(this.view===3){this.freeFly(dt,c);c={}}
   pressureStep(this,dt,U);drift(this,dt,c);this.updateEnvironment();return
  }
  if((this.pendingRelease||!this.auto&&!this.surface&&!this.carrier&&this.range<80)&&dt>.017){
   const parts=Math.ceil(dt*60)
   for(let j=0;j<parts;j++)this.step(dt/parts,c)
   return
  }
  if((this.auto?.legs||this.auto?.type==='passage')&&dt>.125){
   const parts=Math.ceil(dt/.125),counting=this.dockCountdown
   for(let j=0;j<parts;j++){
    this.step(dt/parts,c)
    if(!counting&&this.dockCountdown)break
   }
   return
  }
  const plan=this.auto
  if(plan?.legs&&!this.seal){
   const leg=plan.legs.find(l=>l.time+l.seconds>plan.elapsed+1e-8)
   const left=leg?leg.time+leg.seconds-plan.elapsed:Infinity
   if(dt>left+1e-8){
    this.step(left,c)
    if(!this.dockCountdown)this.step(dt-left,c)
    return
   }
  }
  this.chat.step(dt,c)
  if(airlockReady(this.surface))shipCrew(this,dt*(c.crewRate??1))
  if(this.pendingRelease){
   if(!this.linked||!this.inRanger||this.assisting||this.fall||this.incapacitated||this.integrity<=.01)this.pendingRelease=null
   else{
    c={camera:c.camera,crewRate:c.crewRate}
    if(this.rangerSeated){
     if(this.engine==='off')engineToggle(this)
     if(this.engine==='ready'){
      const action=this.pendingRelease
      this.pendingRelease=null
      if(action==='undock')this.undock()
      else this.startDescent(action==='land')
     }
    }
   }
  }
  const onFoot=this.aboardWalk
  if(this.freeCamera){
   this.freeFly(dt,c.camera?{...c.camera,crewRate:c.crewRate}:c)
   if(!this.sol&&this.freePos.length()<U*horizon(this.spin)+.5)this.freePos.setLength(U*horizon(this.spin)+.5)
   if(!c.camera||this.assisting)c={crewRate:c.crewRate}
  }
  if(onFoot){
   this.cabinStep(dt*(c.crewRate??1),c)
   // Free camera consumes its own inputs and never steers the ship.
   c={}
  }
  // Only an explicit handoff enables flight inputs. Walking and the
  // free camera still work while the pilot computer flies the course.
  if(this.assisting&&(this.view!==3||this.surface||this.entry))c={}
  spoolLift(this,dt,c.vtol,c.liftSetting)
  this.translation.set(0,0,0);this.liftPower=0;this.precision=false
  this.gearTravel+=clamp((+this.gear)-this.gearTravel,-dt*.55,dt*.55)
  if(this.surface)this.rate=this.surface.id===2?millerRate:timeRate(this.pos.length(),this.spin)
  this.advanceClock(dt);this.alarm=''
  pressureStep(this,dt,U)
  // An unattended ring must return to a speed the docking jets can match.
  if((!this.carrier||this.auto)&&!this.ringLost&&(this.spinRisk||Math.abs(this.stationSpin)>7*rpm)){
   if(this.brakeRing(dt))this.spinRisk=null
  }
  engineStep(this,dt)
  if(this.surface){surfaceStep(this,dt,c);return}
  this.updateEnvironment()
  if(this.docked||this.seal)this.thrust=0
  if(this.seal){
   this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,contactRange/U)
   this.q.copy(this.stationQ).multiply(aft)
   this.vel.set(0,0,0);this.omega.set(0,0,-this.stationSpin)
   this.seal+=dt
   if(this.auto)this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+dt)
   this.updatePort()
   if(this.seal>=sealTime){
    const next=this.auto?.next
    this.stopAuto(true);this.lock()
    if(next){
     this.go(next.id,next.type,next.via)
     if(this.auto&&next.tourAfter)this.auto.tourAfter=true
    }
   }
   return
  }
  if(this.fall){
   this.fall+=dt;this.pos.setLength(plungeStep(this.plunge,dt))
   this.lam=this.plunge.lam;this.spag=this.plunge.spag
   this.faceInward(dt,3.8);this.updateEnvironment()
   if(this.lam>1.15)this.warn('stress')
   if(this.spag>=1&&this.lostAt===null)this.lostAt=this.fall
   if(this.lostAt!==null&&this.fall-this.lostAt>=lostHold)this.dead=true
   return
  }
  const before=this.pos.clone()
  if(!this.sol&&this.r<=horizon(this.spin)){this.captureHorizon(before);return}
  let {x=0,y=0,z=0,drive=0,boost=false,brake=false}=c
  if(this.entry&&this.arrival!==this.entry.id){
   if(this.liftJet)this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()
   this.vel.copy(this.entry.velocity).divideScalar(147660000000);this.frame=orbitalFrame(this.pos,up,this.spin)
   if(this.entry.climbed)this.say('leave')
   this.entry=null;this.guided=false
  }
  if(this.interrupted){
   const req=this.interrupted
   req.released=(x||y||z||drive||brake||c.lift||c.strafe)?0:req.released+dt
   if(req.released>.45)req.prompt=true
  }
  // In Chase the first flight input transfers control to the connected stack.
  if(this.docked&&this.enduranceChase&&(drive||x||y||z||brake))this.board()
  if(this.docked){
   this.q.copy(this.stationQ).multiply(aft)
   this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,contactRange/U)
   this.updatePort()
  }
  else if(this.auto?.type==='passage')this.flyGate(dt)
  else if(this.auto)this.autopilot(dt)
  else{
   let steer=!onFoot&&!this.walk
   if(this.engine!=="ready"){if(drive)this.message("Engines offline · I to start",1);drive=0;brake=false}
   if(!steer){x=y=z=drive=0;brake=false}
   // The ring coasts at its new rate. Keep its torque out of the
   // attitude controller, which otherwise cancels roll on key release.
   if(this.carrier){
    this.spinStep(dt,z)
    if(this.ringLost)return
    if(this.unconscious){x=y=drive=0;brake=false;boost=false;c={}}
    z=0
   }
   if(this.liftAxis&&!this.liftJet)this.liftAxis=null
   if(this.liftAxis&&steer&&!brake&&this.engine==='ready'&&this.fuel>0){
    this.liftPower=this.liftJet.power
    this.vel.addScaledVector(this.liftAxis,dt*this.liftPower*flightPower(true)/147660000000)
    this.fuel=Math.max(0,this.fuel-dt*.063*this.liftPower)
   }
   let near=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4000
   const input={x,y,z,drive,boost,brake,precision:near&&c.precision,strafe:steer?c.strafe:0,lift:steer?c.lift:0}
   const planet=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4
   const d=this.departure
   if(d?.guiding&&!this.fuel)this.guided=false
   if(d?.guiding&&!this.guided)delete d.guiding
   const releasing=planet&&d?.guiding&&this.guideDeparture(d,dt)
   if(planet&&this.guided)Object.assign(input,releasing||entryInputs(this,this.arrival,radii[this.arrival],dt))
   this.boosting=!!input.boost&&!!input.drive
   if(d?.elapsed!=null){
    if(x||y||z)delete d.elapsed
    else input.rollRate=this.releaseRoll(d,dt)
   }
   input.coastRotation=steer&&!this.carrier&&!this.entry&&d?.elapsed==null&&!this.guided
   if(!near&&!planet&&input.drive&&this.atSpeedLimit&&V(0,0,-Math.sign(input.drive)).applyQuaternion(this.q).dot(this.vel)>0)input.drive=0
   actuate(this,dt,input,near)
   if(d){
    if(drive>0&&this.thrust>0)d.powered=true
    // The entire orbit must clear the rotating hull, even after a turn.
    // Ease back toward the nose if the pilot reverses during the swing.
    const clearance=T.MathUtils.smoothstep(this.range-contactRange,70,90)
    if(d.powered)d.orbit=Math.min(clearance,d.orbit+dt/5)
    if(d.orbit>=1&&d.elapsed==null&&!d.guiding)this.departure=null
   }
   if(this.carrier)this.endFuel=Math.max(0,this.endFuel-burnCost(this.endFuel,dt*Math.abs(this.thrust),boost))
   else if(!near||planet&&!releasing)this.fuel=Math.max(0,this.fuel-dt*Math.abs(this.thrust)*(planet?(boost?.16:.065):(boost?1.38:.32)))
   if(this.fuel<15)this.warn('fuel')
   if(!this.fuel)this.warn('empty')
   let forward=V(0,0,-1).applyQuaternion(this.q)
   if(!releasing&&planet&&approachPlanet(this,this.arrival,radii[this.arrival],dt,forward,drive,boost,brake,steer&&(c.vtol||c.liftSetting>0),steer&&c.precision)){
    if(d?.guiding){
     this.departure=null
     // Retry starts on the cleared side of the station, never at its hub.
     this.saveApproach(V())
    }
    if(this.surface)return
    this.updateEnvironment()
   }else{
   if((this.gateZone||this.sol)&&!near){
    this.vel.addScaledVector(forward,dt*this.thrust*flightPower(boost)/U)
    if(!brake)this.vel.addScaledVector(V(this.translation.x,this.translation.y,0).applyQuaternion(this.q),dt*.08/U)
    if(brake&&this.engine==='ready')this.vel.multiplyScalar(Math.exp(-1.6*dt))
    this.pos.addScaledVector(this.vel,dt)
   }else if(near){
    portMotion(this,dt,input,U)
    // Switch units at the local boundary without turning a 100 m/s
    // departure into a relativistic velocity in the orbit solver.
    if(!this.gateZone&&this.pos.distanceTo(this.body[1])*U>=4000){
     this.vel.multiplyScalar(U/metresPerM)
     this.frame=orbitalFrame(this.pos,up,this.spin)
    }
   }else{
    if(brake){this.vel.multiplyScalar(Math.exp(-4.4*dt));this.thrust=0}
    if(!brake)this.vel.addScaledVector(V(this.translation.x,this.translation.y,0).applyQuaternion(this.q),dt*.08/metresPerM)
    const accel=this.thrust*flightPower(boost)*thrustPerMs2
    if(this.r>isco(this.spin))this.vel.clampLength(0,cruiseLimit)
    if(this.vel.lengthSq()>0||this.r<isco(this.spin)||accel)coast(this.pos,this.vel,this.frame,dt,accel?{accel,dir:forward}:null)
    // Finish matching the local orbit even when gravity adds a small
    // drift each frame as the brakes taper off.
    if(brake&&this.vel.length()<(this.carrier?.5/metresPerM:1e-12))this.vel.set(0,0,0)
    if(!this.carrier&&!this.stationSol&&!this.liftAxis&&this.range>=4000&&this.pos.distanceTo(this.body[1])*U<4000)
     this.vel.multiplyScalar(metresPerM/U)
   }
   }
   if(!this.ringLost&&!this.carrier&&this.sol===this.stationSol&&this.range<125+this.pos.distanceTo(before)*U){
    this.updatePort()
    const hit=structureHit(this,U,before)
    if(hit){
     // Resolve on the approach side even if a single step crossed the ring.
     if(near&&!this.gateZone&&this.range>=4000)this.vel.multiplyScalar(metresPerM/U)
     this.pos.lerp(before,1-hit.at)
     // Entry carries velocity in local m/s while the station uses chart
     // units. Hand the physical velocity to the existing contact solver.
     if(this.entry){
      this.vel.copy(this.entry.velocity).divideScalar(U)
      this.entry=null
     }
     this.guided=this.manualEntry=false
     this.departure=null
     collide(this,U,this.stationSpin,hit);return
    }
    if(!this.entry&&this.range<125){
     // Approach coaching only while closing on the port, never while backing away after release.
     if(this.closing<.02||this.dockFault);
     else if(this.closing>.15){this.alarm='Reduce closing speed';this.warn('fast')}
     else if(this.offset>.22||this.alignment>4){this.alarm='Align with port';this.warn('align')}
     else if(this.phase>6||this.spinError>2){this.alarm='Match station roll';this.warn('spin')}
     if(this.range<=contactRange+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0){
      if(this.dockFault){this.say(this.dockFault);const normal=this.pos.clone().sub(this.body[1]).normalize();collide(this,U,this.stationSpin,{point:normal.clone().multiplyScalar(receiver),normal,pen:Math.max(0,contactRange-this.range)})}
      else if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0){
       this.seal=.001;this.thrust=0;this.vel.set(0,0,0);this.say('soft')
      }
      else{
       this.say('fail')
       const normal=this.pos.clone().sub(this.body[1]).normalize()
       collide(this,U,this.stationSpin,{point:normal.clone().multiplyScalar(receiver),normal,pen:Math.max(0,contactRange-this.range)})
      }
     }
    }
   }
   if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){
    const i=this.arrival,off=this.pos.clone().sub(this.body[i])
    if(altitude(this,i,radii[i])<2600){
     this.vel.set(0,0,0);this.pos.copy(this.body[i]).add(off.setLength(radii[i]*1.23))
     this.message('Orbit hold · Deploy Ranger to descend')
    }
   }
  }
  if((this.gateZone||this.sol)&&!this.docked&&!plan?.curve)this.gateContact(before)
  if(this.captureHorizon(before))return
  this.r=this.pos.length()
  if(!this.sol&&this.r<isco(this.spin)&&!this.auto&&!this.docked){
   const depth=clamp((isco(this.spin)-this.r)/(isco(this.spin)-horizon(this.spin)),0,1)
   if(this.pos.dot(this.vel)<0)this.faceInward(dt,.3+3.8*depth)
  }
  if(this.carrier)this.updateEnvironment()
  if(this.r<horizon(this.spin)+1.2&&!this.sol){this.warn('warn');this.alarm='Event horizon proximity'}
  if(this.auto&&this.rate>1.5&&!this.sol)this.warn('fourth')
  if(!this.auto)this.warp=1
  if(this.carrier&&this.scans.length===4&&!this.won){this.won=true;this.message('Survey delivered  /  Mission complete',12)}
  if(this.scan&&(!this.arrival||this.auto))this.scan=0
  if(this.scan){
   this.scan+=dt
   if(this.scan>=3){this.scan=0;this.scans.push(this.arrival);this.message('Survey stored • '+this.scans.length+' / 4')}
  }
 }
}
