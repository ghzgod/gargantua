import {Flight,U,euler,port,portQ,timeRate,spinRate,millerRate,millerMap,earthTime,localHour,orbitRate,startPlunge,plungeStep,lostHold,cockpitPitch,stationPitch,aft} from './flight'
import {astronaut} from './suit'
import {alpha} from './controls'
import {metresPerM,circularClockRate,geoStep} from './geodesic'
import {tidalGPerM,tideEigen} from './kerr/tide'
import {orbitalFrame as frameOf} from './orbit'
import {horizon,isco,stellarTransient,viewScale,fieldOfView} from './render'
import {FlightPerformance} from './performance'
import assert from 'node:assert/strict'
{
 const phone=new FlightPerformance(true,false)
 const state=()=>[phone.quality.label,phone.fps]
 assert.deepEqual(state(),['Low',30])
 assert.deepEqual(phone.dimensions(390,844,3,4096),[390,844])
 assert.deepEqual(phone.dimensions(844,390,3,4096),[844,390])
 assert(phone.quality.sky<.5&&phone.quality.ground<1)
 const small=new FlightPerformance(false,true)
 assert.equal(small.fps,30)
 assert.equal(small.quality.label,'Medium')
 phone.configure({mobile:false})
 assert.deepEqual(state(),['High',60])
 assert.deepEqual(phone.dimensions(390,844,3,4096),[780,1688])
 phone.configure({profile:'ultra',frameRate:'20',mobile:true})
 assert.deepEqual(state(),['Ultra',20])
 assert.deepEqual(phone.dimensions(390,844,3,4096),[1170,2532])
 assert.deepEqual(phone.dimensions(5000,2500,3,1024),[1024,512])
 phone.configure({profile:'economy'})
 assert.deepEqual(state(),['Low',20])
 phone.configure({profile:'constructor',frameRate:'120'})
 assert.deepEqual([phone.profile,phone.frameRate],['adaptive','auto'])
 console.log('Mobile graphics defaults, rotation, hardware limits and saved preferences passed.')

 let now=0
 function run(seconds,hz,work=3,skip=false){
  let draws=0
  for(let i=0;i<seconds*hz;i++){
   now+=1000/hz
   if(!phone.due(now))continue
   if(skip&&draws%3===0)phone.skipped++
   phone.observe(now,work)
   draws++
  }
  return draws
 }
 for(const hz of [60,90,120,144])for(const rate of ['20','30','60','max']){
  phone.configure({frameRate:rate})
  assert.equal(run(10,hz),10*(rate==='max'?hz:Number(rate)))
 }
 phone.configure({frameRate:'auto'})
 run(2,60,3,true)
 assert.deepEqual(state(),['Reduced',30])
 run(2,60,32)
 assert.deepEqual(state(),['Reduced',20])
 assert.equal(run(30,24),600,'Do not repeatedly raise the cap on a slow display')
 run(6,60)
 assert.deepEqual(state(),['Reduced',20])
 run(14,60)
 assert.deepEqual(state(),['Low',30])
 phone.configure({profile:'high'})
 run(4,60,36)
 assert.deepEqual(state(),['High',20])
 phone.configure({profile:'adaptive'})
 assert.deepEqual(state(),['Low',20])
 phone.configure({frameRate:'30'})
 run(5,60,36)
 assert.deepEqual(state(),['Reduced',30])
 phone.configure({profile:'ultra',frameRate:'60'})
 run(6,30,40)
 assert.deepEqual(state(),['Ultra',60])
 console.log('Frame pacing, CPU and GPU load, recovery and independent overrides passed.')
}
const idle={x:0,y:0,z:0,drive:0,side:0,boost:false,brake:false}
let g=new Flight()
g.realisticFuel=true
function t(sec,cmd={}){
 for(let i=0;i<sec*60;i++)g.step(1/60,{...idle,...cmd})
 for(let n of [...g.pos.toArray(),g.local,g.far,g.r,g.rate])assert(Number.isFinite(n))
}
{
 const ship=new Flight()
 ship.go(1,'return')
 assert(ship.canSleep)
 ship.sleepToArrival()
 assert(ship.docked&&!ship.auto&&!ship.canSleep)
 ship.reset();ship.go(2);ship.warp=32
 assert(ship.canSleep&&ship.auto.next.id===2)
 ship.sleepToArrival()
 assert(ship.arrival===2&&ship.linked&&!ship.auto&&ship.warp===1)
 ship.reset();ship.go(3);ship.auto.next.tourAfter=true
 ship.sleepToArrival()
 assert.equal(ship.auto?.world,3)
 ship.reset();ship.go(1,'approach');assert(!ship.canSleep)
 console.log('Crew sleep through docking, queued transfer, scenic arrival and manual approach interlock passed.')
 ship.practice(4,true)
 ship.go(0,'tour')
 assert.equal(ship.auto.center.length(),0)
 const orbit={...ship.auto,duration:8*86400+10*3600+27*60}
 assert.deepEqual(routeBrief(orbit),{name:'Gargantua',orbit:true,remaining:'8d 10h 27m',summary:'Orbit · 8d 10h'})
 assert.equal(routeBrief({type:'passage',stage:'Braking'}),null)
 assert.equal(routeBrief(null),null)
 ship.stopAuto(true)
 ship.go(5,'solo')
 assert(ship.auto.curve&&!ship.auto.legs&&!ship.carrier)
 assert.equal(routeBrief(ship.auto).name,'Wormhole')
 ship.auto.tourAfter=true
 ship.sleep()
 assert.equal(ship.auto?.world,5)
 assert(ship.auto.center.equals(ship.body[5]))
 assert.equal(routeBrief(ship.auto).name,'Wormhole')
 ship.stopAuto(true);ship.go(4,'tour')
 assert.equal(routeBrief(ship.auto).name,'Edmunds’ Planet')
 console.log('Mobile route name and compact duration follow the selected leg, including a tour of Gargantua.')
 ship.reset();ship.viewAs(3)
 ship.step(.1,{drive:1,camera:{side:1}})
 assert(ship.freeSpeed>0&&ship.thrust>0)
 console.log('Selected orbit, independent Ranger transfer, wormhole tour and simultaneous camera and flight inputs passed.')
}
{
 let peak=0,lit=0
 for(let day=0;day<120*365.25;day++){
  const [x,y,z,flux]=stellarTransient(day*86400)
  if(flux>0){assert(Math.abs(Math.hypot(x,y,z)-1)<1e-8);lit++;peak=Math.max(peak,flux)}
 }
 assert(peak>.98&&lit>=459&&lit<=460)
 console.log('Stellar transient follows elapsed Earth days through rise, peak and fade.')
}
import {ringIce} from './worlds'
import {solarRadius} from './solar'
{
 const radius=solarRadius(5)
 function flyby(x,z,time){
  const ice=[]
  ringIce(V(x*radius,0,z),time,(px,py,pz,size)=>{
   const r=Math.hypot(px,py)/radius
   assert((r>=1.526&&r<1.95)||(r>2.03&&r<=2.214))
   assert(size>0&&size<1.1&&Math.abs(pz)<=3)
   ice.push({px,py,pz,size})
  })
  return ice
 }
 assert.equal(flyby(1.3,0,0).length,0)
 assert.equal(flyby(1.66,100,0).length,0)
 for(const x of [1.71,2.1]){
  const first=flyby(x,0,0),later=flyby(x,0,1)
  assert(first.length>300&&first.length<=625)
  const a=first.find(p=>p.size>.3),b=later.find(p=>p.pz===a.pz)
  assert(b&&b.py>a.py&&Math.abs(Math.hypot(a.px,a.py)-Math.hypot(b.px,b.py))<1e-8)
  const r=Math.hypot(a.px,a.py)/radius
  assert(Math.abs(Math.atan2(b.py,b.px)-Math.atan2(a.py,a.px)-Math.sqrt(3.79312e7/(60268*r)**3))<1e-10)
 }
 console.log('Close ring ice, Cassini Division, prograde motion and distance culling passed.')
}

assert.equal(isco(0),6);assert.equal(horizon(0),2)
assert(Math.abs(isco(.998)-1.237)<.003)
assert(timeRate(6,.94)>timeRate(35,.94))
// Constant-torque attitude: the rate never passes its limit, changes by at most alpha per second,
// reaches the limit within limit/alpha, and returns to rest in the same time.
{
 const a=alpha(g),before=g.omega.clone();let top=0,steepest=0,reached=-1
 for(let i=0;i<150;i++){
  const w=g.omega.x;g.step(1/60,{...idle,x:1,y:1})
  top=Math.max(top,Math.abs(g.omega.x));steepest=Math.max(steepest,Math.abs(g.omega.x-w)*60)
  if(reached<0&&Math.abs(g.omega.x-.262)<1e-9)reached=(i+1)/60
 }
 assert(top<=.262+1e-9&&steepest<=a.x+1e-6&&reached>0&&reached<=.262/a.x+.1)
 assert(Math.abs(g.omega.x-.262)<.001)
 const coastRate=g.omega.clone()
 t(1)
 assert(g.omega.distanceTo(coastRate)<1e-8)
 let rest=-1
 for(let i=0;i<150;i++){g.step(1/60,{...idle,brake:true});if(rest<0&&g.omega.length()<1e-9)rest=(i+1)/60}
 assert(rest>0&&rest<=.384/a.z+.1&&g.omega.length()<.001&&before.length()<1e-9)
}
t(3,{drive:1});assert(g.thrust>.9);let l=g.vel.length();t(3);assert(g.vel.length()>=l)
t(2,{brake:true});assert(g.vel.length()<.001)
g.reset();t(6);assert(Math.abs(g.r-29)<.001)
for(let i=2;i<=5;i++){
 g.go(i);if(i===2){assert(g.auto.next.id===2);g.sleep(g.auto.duration+.1);assert(g.carrier)}
 assert(g.auto.duration>86400);t(10);assert(Math.abs(g.auto.kps-g.auto.elapsed*.0196133)<.00001);g.sleep();t(.5);console.log(i,g.r,g.arrival);assert.equal(i,g.arrival)
 g.scan=.1;t(3);assert(g.scans.includes(i))
}
g.transit();assert(!g.sol);t(110);assert(g.sol&&!g.auto);g.transit();t(125);assert(!g.sol&&!g.auto)
assert(g.carrier&&g.won);g.ranger();t(.1);assert(g.docked)
g.undock();assert(!g.docked);g.reset();g.go(1);g.sleep(5000)
const clamped=g.pos.clone()
g.undock();assert(g.pos.equals(clamped)&&Math.abs(g.closing+1.68)<1e-6)
// Backing away after release is not an approach: no roll, alignment or closing-speed coaching.
t(2);assert(Math.abs(g.range-contactRange-3.36)<.001&&!g.damage.length&&!g.seal&&!g.docked&&!/roll|Align|closing/.test(g.alarm))
g.go(1,'approach');g.sleep(500);t(.1);assert(Math.abs(g.range-86)<1)
g.pos.copy(g.body[1]).addScaledVector(port,contactRange/U);g.vel.copy(port).multiplyScalar(-20/U);t(.06);assert(!g.docked&&!g.seal&&g.closing<0&&g.damage.length===1)
// Backing in hard wrecks the aft airlock, not the cabin: the crew stays aboard.
assert(!g.eva&&g.sections.R1.integrity===0&&!g.sections.R0&&g.engine==='off'&&g.canBail)
g.bail();assert(g.eva&&g.view===2)
// A crushed cabin throws the crew clear.
{const k=new Flight();k.sections.R0={integrity:0,pressure:0,area:1,volume:78};k.pos.copy(k.body[1]).addScaledVector(port,contactRange/U);k.vel.copy(port).multiplyScalar(-20/U)
 for(let i=0;i<4;i++)k.step(1/60,idle)
 assert(k.eva&&k.damage.length===1)}
t(160);assert(!g.dead&&g.eva.oxygen<21);t(21);assert(g.dead&&g.eva.oxygen===0)
g.reset()
g.pos.copy(g.body[1]).addScaledVector(port,contactRange/U);g.vel.copy(port).multiplyScalar(-3/U);t(.06)
assert(!g.eva&&g.damage.length===1&&g.integrity<100);t(.6,{drive:1});assert(g.thrust>.92)
// That hit broke the docking port: TARS refuses the docking, and a manual contact cannot seal.
assert(g.dockFault==='portbroken');g.go(1);assert(!g.auto)
g.vel.set(0,0,0);g.pos.copy(g.body[1]).addScaledVector(port,contactRange/U);g.q.copy(g.stationQ).multiply(aft);g.omega.set(0,0,-g.stationSpin);g.vel.copy(port).multiplyScalar(-.1/U);t(.1);assert(!g.seal&&!g.docked)
g.reset()
g.pos.copy(g.body[1]).addScaledVector(port,contactRange/U);g.q.copy(g.stationQ).multiply(aft);g.omega.z=-spinRate;g.vel.copy(port).multiplyScalar(-.1/U);t(.06);assert(!g.docked&&g.seal);t(12.1);assert(g.docked)
g.reset();g.go(0,'tour');t(50);assert(g.auto.duration>36000&&!g.fall);g.stopAuto(true)
g.go(0,'dive');t(24);assert(g.dead);let z=g.local;t(2);assert.equal(g.local,z)
console.log('Flight, throttle, navigation, mission, docking, time dilation and horizon checks passed.')
g.reset();g.go(1);g.sleep();g.sleep(5000);t(.1)
g.seatChange(false);t(1.5);assert(g.docked&&g.walk&&g.inRanger)
t(6.2,{drive:1});assert(!g.inRanger&&g.docked&&g.zone==='float'&&g.deck===12)
// Looking straight down while sprinting stops at the top of the ladder.
g.yaw=0;g.pitch=-1.5;t(2,{drive:1,boost:true})
assert(Math.abs(g.walkPos.x-(hubFloor-eyeHeight))<1e-6&&g.walkPos.z===landing)
assert(g.ladderDirection===1&&!g.ladderMove)
g.useLadder()
for(let n=0;n<300&&g.ladderMove;n++)t(.05,{drive:1,boost:true})
assert(g.zone==='ring'&&g.deck===0&&g.pitch===0&&g.ladderDirection===-1)
assert(atPilotSeat(g))
g.seatChange(true);t(1.4);assert(g.carrier&&!g.walk&&!g.inRanger)
const helmHeight=toPlan(g.walkPos).h
assert(helmHeight>1.1&&helmHeight<eyeHeight,'Command seat eye height above deck: '+helmHeight)
let p=g.pos.clone()
t(3,{drive:1});assert(g.pos.distanceTo(p)>1e-11)
g.viewAs(2);g.go(3);g.sleep();t(.3);assert(g.carrier&&g.arrival===3)
t(2,{drive:1});const carried=g.pos.clone()
g.teleport(6);assert(g.walk&&g.carrier);g.ranger();t(.3)
assert(!g.carrier&&g.docked&&g.body[1].distanceTo(carried)<.01)
g.undock();t(1);assert(!g.docked&&!g.seal&&!g.damage.length&&g.offset<.001&&Math.abs(g.range-contactRange-1.68)<.001)
t(1,{brake:true});assert(!g.vel.length()&&g.range>contactRange+1.68&&!g.damage.length)
console.log('Boarding, hub and spoke ladder, piloting Endurance, carrying Ranger, disembarking passed.')
import {coast,forecast,orbitalFrame} from './orbit'
import {V} from './render'
const pos=V(0,0,29),vel=V(),ref=orbitalFrame(pos,V(0,1,0),.94)
for(let i=0;i<24000;i++)coast(pos,vel,ref,1/60)
assert(pos.distanceTo(V(0,0,29))<1e-5)
const path=forecast(pos,V(),ref)
assert(path.at(-1).z<0)
assert(path.every(x=>Math.abs(x.length()-29)<.01))
const drift=V(0,0,-.00015)
for(let i=0;i<3600;i++)coast(pos,drift,ref,4)
assert(drift.x>.00003&&pos.length()<29)
console.log('Circular orbit stability, predicted radius and deflection passed.')
g.reset();g.go(1);g.sleep();g.sleep(5000);t(.1);g.board();g.teleport(0);g.helm();g.go(2);g.sleep();t(.5)
assert(g.arrival===2&&g.carrier&&!g.walk&&g.view===1)
g.viewAs(2);g.viewAs(1);assert(!g.walk&&g.carrier&&g.view===1)
g.teleport(12);g.viewAs(2);g.viewAs(1);assert(g.walk&&g.deck===12)
g.ranger();t(.1);assert(!g.carrier&&g.docked)
console.log('Seat retention during travel, cabin camera switching and station return passed.')
import {beginLanding,surfaceAct,sampleRange,atPort,atSurveyUnit} from './landing'
import {airlockOpen,airlockReady,surfacePressure} from './airlock'
function waitForSeal(s){
 for(let i=0;i<30*60&&!airlockReady(s);i++)t(1/60)
 assert(!s.out&&!s.hatch&&!s.ramp&&s.crewInside&&airlockReady(s))
 assert.equal(s.airlock.stage,'sealed')
 assert.equal(s.airlock.pressure,101.325)
}
import {surveyUnit,contactFloor,groundLevel,gearDrop,rockField,rockGeometry,terrain} from './terrain'
{
 for(const [id,call] of [[2,'arriveMiller'],[3,'arriveMann'],[4,'arriveEdmunds']]){
  const heard=[],h=new Flight(k=>{if(reportable(h,k))heard.push(k)})
  h.go(id);h.sleepToArrival()
  assert.equal(heard.at(-1),call)
  assert.equal(heard.filter(k=>k===call).length,1)
  assert(h.offerEntry&&h.arrival===id&&h.linked)
  assert(reportable(h,call))
  h.entryOffer=0
  assert(!reportable(h,call),'Stay in orbit cancels the question')
  h.entryOffer=id
  h.startDescent(false);assert(!h.offerEntry)
  h.reset();h.go(id,'solo');h.sleepToArrival()
  assert(h.offerEntry&&h.inRanger&&!h.linked&&heard.at(-1)===call)
  h.startDescent();assert(!h.offerEntry&&h.guided)
  h.practice(id)
  assert(!reportable(h,call),'A new phase cancels the arrival call')
 }
 console.log('Planet-specific arrival callouts and landing offers after sleep passed.')
}
for(let id of [2,3,4]){
 g.reset();g.go(id);g.sleep(g.auto.duration+.1)
 let a=g.auto,length=a.meters,duration=a.duration
 assert(duration>2*Math.sqrt(length/19.62)&&duration<2*Math.sqrt(length/19.4))
 g.sleep(duration*.5-a.elapsed);assert(g.auto.braking===false||Math.abs(a.elapsed-duration*.5)<.2)
 assert(Math.abs(a.remaining-length/2000)<20)
 g.sleep();assert.equal(g.arrival,id)
 g.ranger();g.undock(true);g.t=0;beginLanding(g);t(27);assert.equal(g.surface.phase,'landed')
 surfaceAct(g,'exit');assert(g.walk&&g.surface.out)
 let s=g.surface
 assert.equal(s.airlock.stage,'venting')
 assert.equal(s.airlock.pressure,101.325)
 assert(surfacePressure(s)>0&&surfacePressure(s)<101.325)
 assert(surfacePressure({...s,h:900})<surfacePressure(s))
 const opening=new Set()
 for(let i=0;i<9*60&&!airlockOpen(s);i++){
  const before=s.airlock.pressure
  t(1/60)
  const {stage,pressure,external}=s.airlock
  opening.add(stage)
  if(stage==='venting')assert.equal(sensors(g).hatch,'Depressurizing')
  if(stage==='deploying')assert.equal(sensors(g).hatch,'Extending ramp')
  assert(Math.abs(pressure-before)<1.5)
  if(pressure>external+.01)assert(!s.hatch&&!s.ramp)
  if(s.hatch>0)assert.equal(pressure,external)
  if(s.ramp>0)assert.equal(s.hatch,1)
  assert(!airlockReady(s))
 }
 assert.deepEqual([...opening],['venting','unlatching','opening','deploying','open'])
 assert(airlockOpen(s)&&s.depth<2)
 t(8.7,{drive:1});t(.5);assert(s.depth>12)
 g.yaw=0;t(5,{side:1});t(3,{drive:1})
 assert(!atPort(s));surfaceAct(g,'board');assert(s.out)
 function moveTo(x,z){
  for(let n=0;n<2000&&Math.hypot(s.x-x,s.z-z)>.3;n++){
   g.yaw=Math.atan2(s.x-x,s.z-z);t(.016,{drive:1,boost:true})
  }
 }
 moveTo(13,-22);assert(sampleRange(s)<3);surfaceAct(g,'collect');assert(s.sample&&g.scans.includes(id))
 if(id===3){
  surfaceAct(g,'restartUnit');assert(!g.surveyLog,'Unit must be within reach')
  moveTo(16.5,-21.5);moveTo(surveyUnit.x,surveyUnit.z)
  assert(atSurveyUnit(s)&&Math.hypot(s.x-surveyUnit.x,s.z-surveyUnit.z)>=1.03)
  surfaceAct(g,'isolateUnit');assert.equal(g.surveyLog,'recovered')
  surfaceAct(g,'restartUnit');assert.equal(g.surveyLog,'recovered')
  assert.equal(g.scans.filter(n=>n===3).length,1)
  moveTo(16.5,-20.5)
 }
 moveTo(8,14);moveTo(0,14);t(.4);assert(atPort(s))
 surfaceAct(g,'board');assert(s.out&&!s.seatMotion)
 g.yaw=Math.atan2(s.x,s.z-8);t(9,{drive:1});t(.4)
 assert(s.depth<1.82);surfaceAct(g,'board')
 const closing=new Set()
 for(let i=0;i<30*60&&!airlockReady(s);i++){
  t(1/60)
  const {stage,pressure,external}=s.airlock
  closing.add(stage)
  if(!s.crewInside)assert(airlockOpen(s))
  if(s.hatch||s.ramp)assert.equal(pressure,external)
  if(stage==='repressurizing')assert(!s.hatch&&!s.ramp&&!s.airlock.latch&&pressure<101.325)
 }
 assert.deepEqual([...closing].filter(k=>k!=='waiting'),['stowing','closing','latching','repressurizing','sealed'])
 waitForSeal(s)
 surfaceAct(g,'launch')
 t(29);assert(!g.surface&&!g.dead&&g.arrival===id)
 g.practice(id);t(27);surfaceAct(g,'exit');t(165);if(id!==2){t(480);assert(!g.dead&&!g.surface.impact&&g.surface.left===Infinity)}else assert(g.dead&&g.surface.impact)
}
{
 // Return to the chair during venting. With the door still closed the
 // pressure alone must inhibit both automatic and manual propulsion.
 g.practice(3);t(30)
 const s=g.surface
 surfaceAct(g,'exit');t(1.55)
 assert(s.airlock.pressure<101.325&&!s.hatch&&atPilotSeat(g))
 surfaceAct(g,'exit');assert(!s.seatMotion&&!s.closing)
 surfaceAct(g,'board');t(1.5)
 assert(!s.out&&!s.hatch&&s.airlock.stage==='repressurizing')
 surfaceAct(g,'board');assert(!s.out&&s.closing)
 const pressure=s.airlock.pressure,engine=g.engine,fuel=g.fuel
 surfaceAct(g,'launch');engineToggle(g);t(.2,{drive:1,vtol:true,liftSetting:1})
 assert(s.phase==='landed'&&!s.launchQueued&&!g.thrust&&!g.liftPower&&g.engine===engine&&g.fuel===fuel)
 assert(s.airlock.pressure>pressure&&s.airlock.pressure<101.325)
 const partial=s.airlock.pressure
 surfaceAct(g,'exit')
 assert.equal(s.airlock.pressure,partial,'A reversed cycle retains its gas')
 t(.5);assert(s.airlock.pressure<partial&&!s.hatch)
 t(6);assert(airlockOpen(s))
 // TARS must pass the door before either the ramp or pressure changes.
 s.bot.copy(onHull(s,0,25));s.crewInside=false;s.crossed=true
 surfaceAct(g,'board');t(.5)
 assert(s.seatMotion&&s.returning&&s.path.length)
 order(s,'hold');t(2.5)
 assert(!s.out&&!s.crewInside&&airlockOpen(s)&&s.airlock.stage==='waiting')
 assert.equal(s.airlock.pressure,s.airlock.external)
 waitForSeal(s)
 // Opening during ignition must cancel the queued launch and finish
 // engine cooldown before the aft compartment can start venting.
 engineToggle(g);t(2.5);surfaceAct(g,'launch');t(2)
 assert(s.launchQueued&&g.engine==='start')
 surfaceAct(g,'exit');t(.45)
 assert(!s.launchQueued&&s.airlock.stage==='isolating'&&s.airlock.pressure===101.325)
 t(7);assert(g.engine==='off'&&airlockOpen(s))
 surfaceAct(g,'board');waitForSeal(s)
 // Opening from the bay starts with the pilot already at the door.
 g.viewAs(1);g.seatChange(false);t(3);t(6,{drive:1})
 assert(g.aboardWalk&&g.walkPos.z>6.5)
 surfaceAct(g,'exit')
 assert(!g.aboardWalk&&s.out&&s.inPassage)
 for(let i=0;i<8*60&&!airlockOpen(s);i++){
  t(1/60,{drive:1})
  assert(s.depth<=7.85,'The ramp must reach its stop before the pilot can cross')
 }
 t(3,{drive:1});assert(airlockOpen(s)&&s.depth>11.74)
 console.log('Airlock pressure reversal, propulsion lock, TARS recall and ramp interlock passed.')
}
g.practice(2);t(27);let ship=g.surface
t(ship.left-2);t(3);assert.equal(ship.flood,'riding')
surfaceAct(g,'launch');assert.equal(ship.phase,'landed')
t(28);assert(ship.heave>1000&&ship.shipZ>500)
const wetFuel=g.fuel
t(11,{drive:1,vtol:true})
assert(ship.surfing&&ship.pitch<-.65&&ship.vz>95&&ship.runout>800&&ship.peakSpeed>110)
assert(ship.heaveRate< -50&&ship.shipZ>ship.waveFront&&ship.crest-ship.heave>400)
assert(g.thrust===0&&g.liftPower===0&&g.engine==='off'&&g.fuel===wetFuel)
t(75);assert(!g.dead&&ship.flood==='drain'&&ship.heave<1)
surfaceAct(g,'ignite');assert.equal(ship.flood,'drain')
surfaceAct(g,'drain');t(14);assert.equal(ship.flood,'purge')
let reserve=g.fuel;surfaceAct(g,'purge');t(.72);let remaining=ship.water
surfaceAct(g,'purge');assert(ship.water===remaining&&ship.vent===0&&ship.pulses===1)
for(let i=0;i<6&&ship.water;i++){t(3.2);surfaceAct(g,'purge')}
assert(ship.pulses===3&&g.fuel===reserve-.75*ship.pulses&&ship.water===0)
surfaceAct(g,'ignite');assert(!ship.spark&&g.engine==='off')
t(3);surfaceAct(g,'ignite');t(4);assert.equal(ship.flood,'ready')
surfaceAct(g,'launch');t(25);assert(g.entry.departing)
console.log('Wave ride, flooded engine interlock, drain, purge, restart and climb passed')
for(const walking of [false,true]){
 g.practice(2);t(35)
 const s=g.surface
 g.walk=g.aboardWalk=walking
 Object.assign(s,{flood:'drain',water:1,charge:1,vent:0})
 g.engine='off';g.spool=0
 if(walking){surfaceAct(g,'drain');assert.equal(s.flood,'drain','Unseated crew do not operate valves manually')}
 surfaceAct(g,'recover');t(35)
 assert(!s.recovering&&s.flood==='ready'&&s.pulses===3&&s.water===0&&g.engine==='ready')
}
console.log('Automatic oxygen pulses and restart with the pilot seated or in the cabin passed.')
console.log('Real-time transfers, all three descents, EVA, recovery, liftoff, storms and late launch passed.')
import {standOff,speedLimit} from './rendezvous'
g.reset();g.go(1);const dockTime=g.auto.duration
{
 const a=g.auto,line=a.cruise,hold=contactRange+standOff
 assert(line.rapid&&dockTime>65&&dockTime<80)
 // Sample the actual controller across each transition, including hook closure.
 function flyTo(time){
  while(a.elapsed<time-1e-8){
   assert(g.auto===a,'Docking interrupted during '+a.stage)
   const w=g.omega.clone(),limit=alpha(g)
   g.step(Math.min(time-a.elapsed,1/60),idle)
   for(const k of ['x','y','z'])assert(Math.abs(g.omega[k]-w[k])*60<=limit[k]+1e-6)
   if(a.elapsed>line.flipStart&&a.elapsed<line.rollStart)
    assert(Math.abs(g.omega.y)+Math.abs(g.omega.z)<1e-6&&g.omega.x>=-1e-6)
   if(a.elapsed>line.flipStart+line.flipSeconds+.1&&a.elapsed<a.contact)assert(g.alignment<.01)
   if(a.elapsed>a.spinStart+.1&&a.elapsed<a.contact)assert(g.omega.z<=0&&g.omega.z>=-spinRate-.0001)
  }
 }
 flyTo(line.flipStart-.5)
 assert(g.alignment>179.99&&Math.abs(g.closing-speedLimit*U)<.001)
 flyTo(line.flipStart)
 assert(Math.abs(g.range-contactRange-100)<.01&&g.alignment>179.99&&Math.abs(g.closing-line.peak)<.001)
 flyTo(line.flipStart+line.flipSeconds/2)
 assert(Math.abs(g.alignment-90)<.3&&g.omega.x>.65&&Math.abs(g.omega.z)>.1)
 flyTo(line.finish-.5);assert(g.alignment<.01&&Math.abs(g.omega.z)>.2)
 flyTo(a.spinStart);assert(Math.abs(g.range-hold)<.01&&g.vel.length()*U<.001)
 g.sleep();assert(g.auto.elapsed<a.spinStart+.5)
 flyTo(a.spinStart+a.spinSeconds/2);assert(a.stage==='Matching spin'&&Math.abs(g.range-hold)<.01&&Math.abs(g.omega.z)>.25)
 flyTo(a.spinStart+a.spinSeconds+.1);assert(a.spinLocked&&a.contact-a.elapsed>20)
 flyTo(a.contact-5);assert(a.spinLocked&&g.phase<.01&&g.spinError<.01&&g.alignment<.01)
 assert(Math.abs(g.closing-.115)<.001&&!g.seal)
 flyTo(a.contact+1);assert(!g.docked&&g.seal>0);t(12);assert(g.docked&&g.phase<.001)
 for(const [range,speed] of [[200,60],[50,0],[4086,0]]){
  const short=new Flight()
  short.pos.copy(short.body[1]).addScaledVector(port,range/U)
  short.q.copy(portQ);short.vel.copy(port).multiplyScalar(-speed/U)
  short.updateEnvironment();short.go(1)
  short.sleep(short.auto.cruise.flipStart)
  assert(short.alignment>179&&short.closing>=speed-.01)
  assert(range<100?short.range>40&&short.range<range:Math.abs(short.range-contactRange-100)<.01)
  short.sleep(500);assert(short.docked)
 }
}
console.log('Real-time rendezvous, final closing speed and capture passed in',Math.round(dockTime),'seconds.')
import {deck} from './endurance'
import {pitch as bay,toPlan,toStation,eyeHeight,hub,hubFloor,landing,windowRooms,frameAt,glazing,windows,floorR,spokeZ,commandEye} from './layout'
import {linkedActions,routeBrief} from './hud'
import {Scene,PerspectiveCamera} from 'three'
import {chaseMount,followEndurance,followRelease} from './chase'
import {mounted} from './mounts'
// Exercise the actual pre-batch wall, furniture and tunnel geometry in Node.
// Only the text labels and screen textures are omitted.
globalThis.document={createElement:()=>({getContext:()=>({
 fillRect(){},fillText(){},createRadialGradient:()=>({addColorStop(){}}),
 save(){},translate(){},rotate(){},restore(){},beginPath(){},arc(){},fill(){}
})})}
const events=[]
g.say=id=>events.push(id)
g.viewAs(1)
const deckScene=new Scene(),drawDeck=deck(deckScene,{array(){}})
drawDeck(g)
assert(g.deckMove)
g.seatChange(false);t(1.4);t(6.5,{drive:1});assert(!g.inRanger)
g.yaw=0;g.pitch=-1.5;g.useLadder()
for(let n=0;n<300&&g.ladderMove;n++)t(.05,{drive:1,boost:true})
assert(g.zone==='ring'&&g.deck===0)
// Back up the ladder to the hub, then aft through the throat into the Ranger.
g.pitch=1;assert(g.ladderDirection===-1);g.useLadder();t(6)
assert(g.zone==='float'&&g.deck===12&&g.walkPos.x<hub.radius+.4)
assert(g.walkPos.z===landing&&g.ladderDirection===1)
t(4,{drive:1});assert(g.inRanger)
t(4.5,{drive:1});assert(g.walkPos.z<2)
g.seatChange(true);t(1.5);assert(!g.walk&&g.inRanger&&g.docked)
console.log('Ranger to Command down the spoke and back through the hub passed.')
// Hold forward from the seat with collisions active, then interact at the hub.
g.seatChange(false);t(1.5);t(6.5,{drive:1})
assert(g.deck===12&&g.ladderDirection===1&&!g.ladderMove)
drawDeck(g)
deckScene.updateMatrixWorld(true)
{
 // Check the face and both edges of each label against its own room.
 // A sign can be fully textured and still disappear behind a curved wall.
 let signs=0
 deckScene.traverse(o=>{
  if(!o.userData.sign)return
  signs++
  const {width,height}=o.geometry.parameters
  const normal=o.getWorldDirection(V())
  for(const x of [-.49,-.25,0,.25,.49])for(const y of [-.48,0,.48]){
   const face=o.localToWorld(V(x*width,y*height,0))
   const ray=new Raycaster(face.addScaledVector(normal,.65),normal.clone().negate(),0,.651)
   const first=ray.intersectObject(o.parent,true).find(hit=>hit.object.visible)
   assert(first?.object===o,'Obscured sign '+signs+' at '+x+', '+y)
  }
 })
 assert.equal(signs,40)
 console.log('Endurance wall, door and hub sign clearances passed for',signs,'signs.')
}
{
 // Ray tests alone miss holes made by the fragment shader. Check the
 // material attached to the actual rail, rung and ceiling triangles.
 const shaft=drawDeck.guide.parent
 const trace=(origin,dir,root)=>new Raycaster(origin.applyMatrix4(shaft.matrixWorld),dir.applyQuaternion(g.stationQ),0,1).intersectObject(root,true)[0]
 const surface=(x,y)=>trace(V(x,y,spokeZ),V(0,0,1),shaft)
 const fragment=hit=>{
  const shader={uniforms:{},vertexShader:'#include <project_vertex>',fragmentShader:'void main(){\n#include <dithering_fragment>\n}'}
  hit.object.material.onBeforeCompile(shader)
  assert(shader.fragmentShader.includes('holes[i]')&&shader.fragmentShader.includes('vented[room]'))
  return shader.fragmentShader
 }
 const ceiling=trace(V(floorR-3.2,0,spokeZ),V(1,0,0),deckScene)
 const rail=surface(floorR-2.7,.23)
 assert(fragment(ceiling).includes('length(vCut.yz'),'Command ceiling has a shaft opening')
 assert(!fragment(rail).includes('length(vCut.yz'),'Ceiling cut must not remove the ladder')
 assert.notEqual(rail.object.material.customProgramCacheKey(),ceiling.object.material.customProgramCacheKey())
 for(const y of [-.23,.23])for(let i=0;i<=24;i++){
  const hit=surface(floorR-3.05+i*.03,y)
  assert(hit.distance>.56&&hit.distance<.6&&hit.object===rail.object,'Continuous rails at the Command collar')
 }
 for(let x=hub.radius+.12;x<floorR-.15;x+=.32){
  const hit=surface(x,0)
  assert(hit.distance>.56&&hit.distance<.6&&hit.object===rail.object,'Visible rung at '+x)
 }
 console.log('Command ceiling opening, ladder rail continuity and all rungs passed.')
}
const eye=g.walkPos.clone().applyQuaternion(g.stationQ).addScaledVector(g.body[1],U)
const floorHit=new Raycaster(eye,V(1,0,0).applyQuaternion(g.stationQ)).intersectObject(drawDeck.guide.parent,true)[0]
assert(Math.abs(floorHit.distance-eyeHeight)<.04,'Solid landing underfoot at the ladder prompt')
const ahead=V(0,0,-1).applyQuaternion(euler(g.pitch,g.yaw,0)).applyQuaternion(frameAt(g.walkPos,g.zone)).applyQuaternion(g.stationQ)
assert(new Raycaster(eye,ahead).intersectObject(drawDeck.guide,true).length,'Command sign in the forward sightline')
g.useLadder()
t(4.5,{drive:1})
assert(g.deck===13&&g.ladderMove?.down)
for(let n=0;n<45&&g.ladderMove;n++)t(.05,{drive:1})
assert(g.deck===0&&g.zone==='ring'&&g.ladderDirection===-1&&!g.ladderMove)
for(let i=1;i<=12;i++){
 t(bay/5.8,{drive:1,boost:true})
 assert.equal(g.deck,i%12,'Walk from the ladder to module '+i)
}
assert.equal(g.ladderDirection,-1)
g.useLadder();t(6);assert(g.deck===12&&g.zone==='float'&&!g.ladderMove)
// Recreate an old save at the bulkhead. A closed hatch must still block
// both forward and the manual action. Opening it should recover the route.
g.walkPos.set(.6,0,hub.back+.42);g.yaw=0
assert(!g.ladderDirection);t(1.7,{drive:-1})
assert(g.ladderDirection===1)
g.sections.E13={area:1,pressure:0};g.useLadder();assert(!g.ladderMove);delete g.sections.E13
g.useLadder();t(3,{drive:1});assert(g.deck===13&&g.ladderMove)
g.useLadder();const stopped=g.walkPos.clone();t(.3,{drive:1});assert(g.walkPos.equals(stopped))
g.useLadder();t(6)
assert(g.deck===0&&g.zone==='ring'&&!g.ladderMove)
g.useLadder();t(6);assert(g.deck===12&&!g.ladderMove)
t(9,{drive:1});assert(g.inRanger&&g.walkPos.z<2)
g.seatChange(true);t(1.5);assert(!g.walk&&g.docked)
// A slightly diagonal touch stick used to catch on the narrower aft port.
g.seatChange(false);t(1.5);t(11,{drive:.68,side:.08})
assert(g.ladderDirection===1&&!g.ladderMove);g.useLadder();t(6)
assert(g.deck===0&&g.zone==='ring'&&!g.ladderMove)
g.useLadder();t(6);t(12,{drive:.8,side:-.12})
assert(g.inRanger&&g.walkPos.z<2)
g.seatChange(true);t(1.5);assert(!g.walk&&g.docked)
console.log('Forward and analog boarding, all 12 modules, hub recovery, ladder stop and resume and Ranger return passed.')
g.board()
// Forward window walls stop a walker in the four windowed bays.
for(let i of windowRooms.slice(1)){
 g.teleport(i)
 const start=g.walkPos.clone()
 g.walkStation(V(0,0,-1),10,{boost:true})
 const d=g.walkPos.distanceTo(start)
 assert(d>2.4&&d<3,'Window wall in '+i+' at '+d)
 assert.equal(g.deck,i)
}
// Every corridor is open: walk the whole ring aft of the Command chairs, one bay at a time.
for(let j=0;j<12;j++){
 g.teleport(j);toStation(j*bay,eyeHeight,.5,g.walkPos)
 g.walkStation(V(1,0,0),bay/5.8,{boost:true})
 const u=toPlan(g.walkPos).u,want=((j+1)%12)*bay
 assert(g.deck===(j+1)%12&&Math.abs(u-want)<.05,'Blocked corridor '+j+' at '+u)
}
{
 const crew=new Flight()
 crew.lock();crew.board()
 crew.deckMove=g.deckMove
 const advance=(frames,keys={})=>{
  for(let n=0;n<frames;n++)crew.step(1/60,{...idle,...keys})
 }
 const start=()=>{
  crew.teleport(2)
  toStation(2*bay,eyeHeight,.5,crew.walkPos)
  crew.pitch=0
 }
 const height=()=>toPlan(crew.walkPos).h-eyeHeight
 start()
 advance(1,{side:1,boost:true,brake:true})
 advance(17,{brake:true})
 assert(height()>.42&&height()<.46,'Running jump clears the floor')
 assert(Math.abs(toPlan(crew.walkPos).u-2*bay-5.8*.3)<.001,'Carry sprint speed through a jump')
 advance(60,{brake:true})
 assert(Math.abs(height())<1e-6,'Holding Space cannot repeat a jump')
 advance(1);advance(10,{brake:true})
 assert(height()>.2,'Jump again after release')
 crew.stationSpin=0
 const stopped=crew.stationQ.clone()
 advance(90)
 assert(crew.weightless&&height()>.45&&height()<=.501,'No fall after spin stops in midair')
 assert(crew.stationQ.angleTo(stopped)<1e-6,'Stopped ring stays still')
 crew.pitch=-1
 advance(60,{drive:1})
 assert(Math.abs(height())<1e-6,'Look down to descend in zero gravity')
 start()
 advance(12,{drive:1})
 const z=crew.walkPos.z
 advance(15)
 assert(crew.walkPos.z<z-.15,'Glide after releasing forward')
 advance(1,{brake:true});advance(12)
 assert(height()>.25&&crew.headBob===0,'Push away from deck without footfalls')
 crew.stationSpin=-spinRate
 advance(60)
 assert(Math.abs(height())<1e-6,'Reverse spin restores gravity')
 crew.teleport(12)
 assert(crew.crewRise===0&&crew.crewVelocity.lengthSq()===0)
 advance(1,{brake:true});advance(59)
 assert(crew.walkPos.x<hubFloor-eyeHeight-.7,'Longer jump at the hub')
 crew.useLadder();advance(30,{brake:true})
 assert(crew.ladderMove&&crew.crewRise===0,'Grabbing the ladder cancels free movement')
 console.log('Endurance sprint jumps, floating, drift, gravity recovery and ladder grabs passed.')
}
{
 const h=new Flight()
 h.lock();h.board()
 const hear=(frames,keys={})=>{
  const hits=[]
  for(let i=0;i<frames;i++){
   h.step(1/60,{...idle,...keys})
   if(h.footfall)hits.push(h.footfall)
   h.footfall=null
  }
  return hits
 }
 h.teleport(2)
 const walk=hear(120,{side:1})
 assert(walk.length>=2&&walk.every(k=>k==='deck'),'Walk across the spinning deck')
 const run=hear(120,{side:1,boost:true})
 assert(run.length>walk.length&&run.every(k=>k==='run'))
 assert.deepEqual(hear(60),[])
 assert.deepEqual(hear(15,{brake:true,side:1}),[])
 assert.deepEqual(hear(45),['land'])
 h.stationSpin=0
 assert.deepEqual(hear(90,{drive:1,boost:true}),[])
 h.stationSpin=spinRate
 h.teleport(12)
 assert.deepEqual(hear(60,{drive:1}),[],'Holding forward at the ladder lip')
 h.useLadder()
 const down=hear(100)
 assert(down.includes('grip')&&down.includes('down'))
 h.useLadder();assert.deepEqual(hear(60,{drive:1}),[])
 h.useLadder();assert(hear(320).includes('land'))
 h.useLadder()
 const up=hear(360)
 assert(up.includes('up')&&up.at(-1)==='deck')
 h.teleportToRanger()
 assert.deepEqual(hear(60,{drive:1}),['cabin'])
 assert.deepEqual(hear(90,{drive:1}),[])
 console.log('Crew audio contacts passed for walking, running, jumping, drifting, ladder travel and blocked movement.')
}
{
 const h=new Flight(),hull=makeStation(new Scene())
 const glass=hull.getObjectByName('Endurance pressure windows')
 h.lock();h.board();h.teleport(0)
 h.walkPos.z=1.8
 assert(atPilotSeat(h))
 for(const sit of [true,false,true]){
  drawDeck(h)
  deckScene.updateMatrixWorld(true)
  // Trace the eye path in the deck's starting frame, excluding station spin.
  const deckEye=()=>h.walkPos.clone().applyMatrix4(deckScene.children[0].matrixWorld)
  let last=deckEye()
  h.seatChange(sit)
  for(let i=0;i<84;i++){
   h.step(1/60,idle)
   const height=toPlan(h.walkPos).h
   assert(height>1.1&&height<1.9,'Stay inside Command throughout the seat transition')
   if(i%6===5){
    const eye=deckEye(),delta=eye.clone().sub(last)
    if(delta.lengthSq()>1e-10){
     const ray=new Raycaster(last,delta.clone().normalize(),0,delta.length())
     assert(!ray.intersectObject(deckScene,true).some(r=>r.object.visible),'Eye clears the headrest')
    }
    last=eye
   }
  }
  assert.equal(h.walk,!sit)
  if(!sit){assert(atPilotSeat(h));continue}
  drawDeck(h)
  deckScene.updateMatrixWorld(true)
  const eye=h.walkPos.clone().applyQuaternion(h.stationQ).addScaledVector(h.body[1],U)
  const fwd=V(0,0,-1).applyQuaternion(euler(-stationPitch,0,0)).applyQuaternion(frameAt(h.walkPos,h.zone)).applyQuaternion(h.stationQ)
  const firstHit=dir=>new Raycaster(eye,dir).intersectObject(deckScene,true).find(r=>r.object.visible)
  const cushion=firstHit(V(1,0,0).applyQuaternion(h.stationQ))
  assert(cushion&&cushion.distance>.55&&cushion.distance<.95,'Eye over pilot cushion')
  hull.position.copy(h.body[1]).multiplyScalar(U);hull.quaternion.copy(h.stationQ)
  hull.updateMatrixWorld(true)
  const hit=new Raycaster(eye,fwd).intersectObject(glass)[0]
  assert(hit&&Math.abs(hull.worldToLocal(hit.point.clone()).z+glazing.face)<1e-5)
  const inside=firstHit(fwd)
  assert(!inside||inside.distance>hit.distance,'Pilot sees through the light well')
  // A CPU ray also hits panels removed by the fragment shader. Only
  // accept those hits inside the actual Command aperture.
  const forward=new Raycaster(eye,fwd,0,8)
  for(const r of forward.intersectObjects(hull.children.filter(o=>o.isMesh&&o!==glass),false)){
   const p=toPlan(hull.worldToLocal(r.point.clone()))
   assert(r.object.material.customProgramCacheKey().endsWith('|ring')&&
    Math.abs(p.u)<windows[0]&&p.h>glazing.sill&&p.h<glazing.head&&p.w<0&&p.w>-glazing.face-.1,'Clear Command frame')
  }
  const inward=new Raycaster(eye.clone().addScaledVector(fwd,11),fwd.clone().negate())
  const seat=inward.intersectObject(deckScene,true).find(r=>r.object.visible)
  assert(seat&&seat.point.distanceTo(eye)<.4&&inward.intersectObject(glass)[0].distance<seat.distance,'Exterior sees through to the same seat')
 }
 console.log('Command pilot seat, forward visibility, standing and sitting again passed.')
}
for(let n=0;n<3;n++){g.helm();g.teleport(0);g.helm();g.ranger();g.board()}
assert(!events.includes('helm')&&!events.includes('boardback')&&events.filter(k=>k==='board').length===0)
g.helm();g.viewAs(2)
t(.2)
const nose=V(0,0,-1).applyQuaternion(g.q)
assert(nose.dot(g.dockAxis)>.99999)
const baseline=g.ringRate
t(2,{z:-1});assert(g.ringRate>baseline)
assert(V(0,0,-1).applyQuaternion(g.q).dot(nose)>.9999)
t(3,{x:1});assert(V(0,0,-1).applyQuaternion(g.q).dot(nose)<.98)
console.log('Window walls, twelve ring corridors, quiet helm switches, dock axis and roll passed.')
g.go(0,'dive');t(14.1)
assert(g.carrier&&g.fall>0&&g.view===2)
const r0=g.r;g.go(2);g.ranger();t(2,{drive:1,brake:true})
assert(g.carrier&&g.r<r0&&g.fall>2)
t(7);assert(g.dead)
g.reset()
g.pos.set(0,0,-10);assert(g.captureHorizon(V(0,0,10)))
assert(Math.abs(g.r-horizon(g.spin))<1e-6&&g.pos.z>0)
g.reset();g.pos.set(0,0,horizon(g.spin)+.015);g.q.copy(euler(0,1.3,0));g.updateEnvironment()
t(1)
assert(V(0,0,-1).applyQuaternion(g.q).dot(g.pos.clone().normalize())<-.75)
t(6);assert(g.fall>0)
console.log('Endurance and Ranger horizon capture, long-step crossing and inward alignment passed.')
for(const id of [2,3,4]){
 g.practice(id,true)
 const initial=g.altitude
 t(5,{drive:1})
 assert(g.entry?.alt<initial-70)
 t(4,{brake:true})
 assert(g.entry.velocity.length()<.1)
 // Brake before the cloud deck, then request assistance for touchdown.
 for(let n=0;!g.surface&&n<400;n++){
  const h=g.entry.alt
  t(.5,g.entry.sink>120&&h<6200?{brake:true}:h>6200?{drive:1}:{})
 }
 assert(g.surface&&g.surface.free);g.t=0
 // Match the descent command, including the case where the last braking
 // pulse handed the ship to the surface controller in a hover.
 g.surface.free=g.surface.manualLift=false;g.surface.phase='down';g.surface.guided=true
 t(53)
 assert(g.surface?.phase==='landed'&&g.surface.entry,'Pilot entry '+id)
 console.log('Planet',id,'manual approach from',Math.round(initial),'m, touchdown after',g.surface.touch.toFixed(1),'s below cloud')
 g.practice(id,true);g.startDescent()
 for(let n=0;n<200&&!g.surface;n++)t(1)
 assert(g.surface?.phase==="down");g.t=0
 t(.5,{brake:true,drive:1,vtol:true,x:1});lockHeight(g)
 assert(g.assisting&&g.surface.guided&&!g.surface.free&&g.surface.hold==null)
 manual(g);t(6,{brake:true});assert(g.surface.hover)
 const baselineX=g.surface.shipX;t(1,{side:1,vtol:true});assert(g.surface.shipX>baselineX+3&&g.surface.sink<0);g.surface.guided=true;g.surface.phase="down";g.surface.free=g.surface.manualLift=false
 t(55);assert(g.surface.phase==='landed')
 surfaceAct(g,'exit');t(3);assert(!atPort(g.surface));surfaceAct(g,'board');waitForSeal(g.surface);surfaceAct(g,'launch')
 t(29);assert(!g.surface&&g.arrival===id&&g.altitude>1800&&g.altitude<3000&&g.entry.departing)
 t(1,{drive:1,brake:true,vtol:true});assert(g.assisting&&g.entry.departing)
 t(159);assert(!g.entry&&g.altitude>15000)
}
// Confirm both transitions advance the flight by only one integration step.
for(const id of [2,3,4]){
 g.practice(id,true)
 const flight=g.localFrame(),step=1/60
 g.pos.copy(g.body[id]).addScaledVector(flight.normal,flight.radius+1801/flight.scale)
 g.vel.copy(flight.normal).multiplyScalar(-87/flight.scale)
 const before=g.q.clone()
 t(step,{drive:1})
 assert(g.surface&&Math.abs(g.surface.h-1799.55)<.03)
 assert(g.q.angleTo(before)<.001)
 t(1)
 assert(Math.abs(g.altitude-g.surface.h)<1e-4)
 t(4,{brake:true,y:-.74});g.surface.phase="down";g.surface.guided=true;g.surface.free=g.surface.manualLift=false
 t(45)
 const s=g.surface
 assert(Math.abs(s.yaw)>.6&&s.phase==='landed')
 surfaceAct(g,'exit');t(3);t(9,{drive:1});t(5);assert(s.depth>11.74)
 const facing=s.heading;t(1,{y:1})
 assert(Math.abs(s.heading-facing)<.01)
 g.yaw=s.yaw;t(11,{drive:1});surfaceAct(g,'board');waitForSeal(s);surfaceAct(g,'launch')
 for(let j=0;g.surface&&j<1900;j++)t(step)
 assert(g.entry?.departing&&Math.abs(g.entry.alt-1800)<3)
 assert(Math.abs(g.entry.velocity.length()+s.sink)<.001)
}
console.log('Cloud boundary, attitude, rotated boarding, TARS idle, continuous ascent passed')
import {engineToggle,exhaust,propulsion} from './power'
g.reset();assert.equal(exhaust(g),0)
t(.4,{drive:1});assert(exhaust(g)>.3)
engineToggle(g);t(1);assert(g.engine==='stop'&&g.spool>0)
t(1.2);assert.equal(g.engine,'off');t(1,{drive:1});assert.equal(exhaust(g),0)
engineToggle(g);t(2);assert(g.engine==='start'&&exhaust(g)>0)
t(2);assert.equal(g.engine,'ready');assert.equal(exhaust(g),0)
g.reset();const plans=g.options(2),selected=plans.find(p=>p.via===3)
assert(selected.gain>0&&selected.duration>selected.first.duration&&plans[0].rangerCost>0)
g.go(2,'fly',3);assert(g.auto.next.via===3);g.sleep(g.auto.duration+.1)
assert(g.carrier&&g.auto.via===3)
g.sleep(g.auto.first.duration+.1);assert(g.auto.passed)
assert(Math.abs(g.auto.kps*1000-selected.vo)<5)
g.sleep();assert(!g.auto&&g.arrival===2&&Math.abs(100-g.endFuel-selected.cost)<.001)
assert(g.plan(0).allowed)
g.reset();g.endFuel=.01;g.go(2);assert(!g.auto)
g.reset();g.go(3);g.warp=16
const protectedPlan=g.auto
t(1,{drive:1,x:1,y:1,z:1,strafe:1,lift:1,brake:true})
assert(g.auto===protectedPlan&&!g.interrupted&&g.warp===16)
g.viewAs(3);const cameraStart=g.freePos.clone();t(.5,{drive:1})
assert(g.auto===protectedPlan&&Math.abs(g.freePos.distanceTo(cameraStart)-50)<.001)
const boostStart=g.freePos.clone();t(.1,{drive:1,boost:true});assert(Math.abs(g.freePos.distanceTo(boostStart)-27)<.001)
g.viewAs(2);g.interrupt();assert(!g.auto&&g.interrupted.id===3&&!g.interrupted.prompt&&g.warp===1)
t(.55);assert(g.interrupted.prompt);g.resume();assert(g.auto.next.id===3)
g.reset();g.practice(2,true);g.go(2,'tour');const initialAltitude=g.altitude,period=g.auto.duration
assert(period>4000&&period<7000);g.sleep(period*.5)
assert(Math.abs(g.altitude-initialAltitude)<.1)
t(.1,{y:1});assert(g.auto?.type==='tour');g.interrupt();t(.6);g.resume()
assert(g.auto&&Math.abs(g.auto.duration-period*.5)<1)
g.reset();g.go(2);g.step(g.auto.duration+.01,{});assert(g.carrier&&g.auto.id===2)
console.log('Engine cutoff, flyby gain, fuel balance, protected autopilot, explicit handoff and orbit resumption passed.')
g.practice(2);t(30);surfaceAct(g,'exit');t(3);t(17,{drive:1});t(6)
const crew=g.surface
assert(crew.z>23&&crew.bot.distanceTo(V(crew.x,0,crew.z))>6&&crew.readings>0)
crew.z=-14;crew.inPassage=false;surfaceAct(g,'board')
assert(crew.out&&!crew.seatMotion)
console.log('Autonomous field survey and exterior boarding interlock passed.')
import {callTars,order,withinReach,placeShipRobot} from './companion'
import {atPilotSeat,onHull} from './airlock'
import {gravity} from './gravity'
for(const id of [2,3,4]){
 g.practice(id);t(31);surfaceAct(g,'exit');t(4)
 const s=g.surface
 assert(atPilotSeat(g));t(.3,{brake:true});assert(!s.jumpHeight)
 t(10,{drive:1});t(8);assert(s.crossed&&!s.leaving&&!s.inPassage)
 assert(!atPilotSeat(g));order(s,'hold')
 const held=s.bot.clone();t(.3,{side:1});t(.6)
 assert(s.bot.distanceTo(held)<.001)
 order(s,'follow');t(5)
 assert(withinReach(g)&&Math.hypot(s.x-s.bot.x,s.z-s.bot.z)>1.4)
 const stable=s.bot.clone();t(.12,{drive:1});t(1)
 assert(s.bot.distanceTo(stable)<.001)
 let top=0
 for(let i=0;i<80;i++){t(.01,{brake:true});top=Math.max(top,s.jumpHeight)}
 assert(Math.abs(top-3.12**2/(2*gravity[id]))<.001&&!s.jumpHeight)
 console.log('Jump and TARS hold',id,top.toFixed(3))
}
{
 g.practice(4);t(31);surfaceAct(g,'exit');t(6)
 const s=g.surface
 g.yaw=s.yaw=.57
 const gap=()=>Math.hypot(s.x-s.bot.x,s.z-s.bot.z)
 function place(z,botZ){
  const p=onHull(s,0,z)
  s.x=p.x;s.z=p.z;s.bot.copy(onHull(s,0,botZ))
  s.strideVel=V();s.robotSpeed=0;s.crossed=true;s.leaving=s.returning=false
  order(s,'hold')
 }
 function walk(frames,cmd={}){
  for(let i=0;i<frames;i++){
   t(1/60,cmd)
   assert(gap()>=crewClearance-1e-8,'TARS and suit must stay separated at every step')
   assert(!s.inPassage||!s.jumpHeight,'A jump cannot cross into the pressure sleeve')
  }
 }
 place(22,18);walk(120,{drive:1,boost:true})
 assert(s.depth>=18+crewClearance-1e-6&&gap()<crewClearance+.01&&s.move<.01)
 place(6,10);assert.equal(callTars(g),'walk');walk(180)
 assert(withinReach(g)&&gap()>1.4&&s.order==='hold')
 g.yaw+=Math.PI;walk(420,{drive:1})
 assert(!s.inPassage&&s.depth>14&&!s.leaving)
 g.yaw=s.yaw;place(12.12,6)
 s.strideVel.set(-Math.sin(s.yaw),0,-Math.cos(s.yaw)).multiplyScalar(3.78)
 walk(1,{drive:1,boost:true,brake:true});assert(s.jumpHeight>0)
 walk(540,{drive:1})
 assert(atPilotSeat(g)&&s.crewInside&&!s.path.length)
 place(15,24);s.closing=true;walk(840)
 assert(s.returning&&s.crewInside&&!s.path.length)
 console.log('Suit and TARS contact, yielding, recall, and ramp jump limits passed.')
}
{
 const suit=astronaut(new Scene()),joint=name=>suit.root.getObjectByName(name)
 const lengths=[]
 for(const id of [2,3,4]){
  g.practice(id);t(31);surfaceAct(g,'exit');t(6);t(10,{drive:1})
  const s=g.surface
  for(const boost of [false,true]){
   const cmd={drive:1,boost}
   if(boost){
    const speed=s.move
    t(1/60,cmd);assert(s.move>speed&&s.move<speed+.15)
   }
   t(1.7,cmd)
   assert(boost?s.runBlend>.98:s.runBlend<.02)
   if(boost)lengths.push(s.stepLength)
   function pose(gait){
    suit.pose({...s,gait,x:0,z:-gait*s.stepLength},{view:2,yaw:0},0,()=>0)
    return joint('ankle-1').getWorldPosition(V())
   }
   const planted=pose(.11)
   assert(planted.distanceTo(pose(boost?.13:.32))<.002,'Loaded boot stays planted')
   const knee=joint('knee-1').rotation.x,elbow=joint('elbow-1').rotation.x
   assert(boost?elbow>1:elbow<.8)
   assert(pose(boost?.62:.79).y>planted.y+.08&&joint('knee-1').rotation.x<knee-.3)
  }
 }
 assert(lengths[0]<lengths[2]&&lengths[2]<lengths[1])
 console.log('Gravity-dependent strides, running acceleration, foot plant and limb articulation passed.')
}
g.reset();g.go(1)
const schedule=g.auto,departure=schedule.legs.find(l=>l.drive===1),braking=schedule.legs.find(l=>l.brakeBurn)
assert(departure.time>1&&departure.seconds>2)
g.sleep(departure.time)
const pilot=new Flight()
pilot.realisticFuel=true
pilot.pos.copy(g.pos);pilot.vel.copy(g.vel);pilot.q.copy(g.q);pilot.omega.copy(g.omega);pilot.fuel=g.fuel
for(let n=0;n<115;n++){
 pilot.step(1/60,{...idle,drive:1,boost:true});t(1/60)
 assert(Math.abs(g.thrust-pilot.thrust)<1e-8)
}
assert(g.auto.peakThrust>.9999);assert(g.vel.distanceTo(pilot.vel)*U<.03&&g.thrust>.9999&&exhaust(g)>.99)
assert(Math.abs(g.fuel-pilot.fuel)<.0001)
t(braking.time-schedule.elapsed-.03)
assert(Math.abs(g.vel.length()*U-schedule.cruise.entry)<.01&&Math.abs(g.thrust)<.002&&exhaust(g)===0)
t(braking.time+1-schedule.elapsed);assert(g.thrust>braking.drive*.99&&g.translation.z<0)
assert(V(0,0,-1).applyQuaternion(g.q).dot(g.vel)<-.99*g.vel.length())
t(2);assert(g.auto.stage==="Aligning aft"&&Math.abs(g.range-contactRange-standOff)<.1&&g.vel.length()*U<.01)
g.sleep(schedule.contact-schedule.elapsed+1)
assert(g.seal>0&&Math.abs(100-g.fuel-schedule.rangerCost)<.15)
console.log('Full boosted W, flip, main-engine braking, stop and capture passed.',schedule.duration,100-g.fuel,schedule.rangerCost)
g.reset();g.go(3);g.sleep(g.auto.duration+.1);g.sleep()
assert(g.carrier&&g.arrival===3&&!g.surface&&!g.entry)
g.startDescent(false);const orbitAlt=g.altitude
assert(Math.abs(g.maneuverSpeed-1.68)<1e-6,'Separation uses port velocity units before manual entry')
t(12,{drive:1});assert(!g.guided&&g.entry&&g.altitude<orbitAlt-480)
g.startDescent()
t(.5,{drive:-1,vtol:true,brake:true});assert(g.assisting&&g.guided&&!g.liftJet)
for(let n=0;n<200&&!g.surface;n++)t(1)
assert(g.surface.guided)
t(54);assert(g.surface.phase==='landed'&&!g.dead)
t(200);assert(!g.dead&&!g.surface.impact)
surfaceAct(g,'launch');t(42);assert(!g.surface&&g.entry?.departing)
g.practice(3,true);t(175,{drive:1})
assert(g.dead&&g.surface.impact)
console.log('Approach burn, coast, reverse, manual deployment, guided ice descent, no timer, ascent and ice collision passed.')
import {airDensity,airLoad,airTop,approachFrame,atmosphereNoise,ceiling,cloudProfile,daylight,localSky,nearSurface,night,planetSun} from './atmosphere'
import {cloudDeck} from './clouds'
for(const [id,top] of [[2,2400],[3,2700],[4,2940]]){
 const layers=[-1,0,1].map(delta=>cloudProfile(id,ceiling+delta))
 for(const layer of layers)assert(layer.cover===1&&layer.immersed===1)
 assert.equal(cloudProfile(id,50).cover,0)
 assert.equal(cloudProfile(id,14000).haze,0)
 assert.equal(airDensity(id,top+1),0)
 assert.equal(airDensity(id,top),0)
 let previous=0
 for(let h=top-1;h>=ceiling;h--){
  const air=airDensity(id,h)
  assert(air>previous&&air-previous<.002)
  previous=air
 }
 assert.equal(previous,Math.exp(-ceiling/4200))
}
console.log('Vacuum to cloud deck density on all three worlds passed.')
{
 const scene=new Scene(),camera=new PerspectiveCamera(),ship=new Scene()
 const noise=atmosphereNoise(),deck=cloudDeck(noise)
 // A chase eye translated and rotated with the flight frame must keep
 // the same geographic weather and solar bearing on descent and climb.
 for(const id of [2,3,4])for(const sign of [1,-1]){
  const h=new Flight(),n=planetSun.clone().multiplyScalar(sign)
  h.practice(id,true)
  const f=h.localFrame()
  h.pos.copy(h.body[id]).addScaledVector(n,f.radius+1801/f.scale)
  h.vel.copy(n).multiplyScalar(-88/f.scale)
  h.q.setFromUnitVectors(V(0,0,-1),n.clone().negate())
  h.updateEnvironment()
  const offset=V(2.5,6,31).applyQuaternion(h.q)
  const measure=()=>{
   const air=localSky(h,U),basis=h.surface?.basis
   assert.equal(air.weight,1)
   assert.equal(air.sky,sign>0?1:night)
   if(sign<0)assert.equal(air.sun,0)
   else assert(air.sun>.5)
   camera.position.copy(offset)
   if(basis)camera.position.applyQuaternion(basis.clone().invert())
   deck(scene,camera,h,air,ship)
   const {planet,optics,layers,sun,basis:rotation}=scene.children[0].material.uniforms
   assert.equal(optics.value.x,airTop(id))
   assert(layers.value.w<optics.value.x)
   assert(camera.position.clone().applyMatrix3(rotation.value).distanceTo(offset)<1e-8)
   assert.equal(planet.value.w,air.radius)
   assert(sun.value.distanceTo(planetSun)<1e-8)
   return {eye:V().copy(planet.value),light:air.sun}
  }
  const prior=measure()
  h.step(1/60,{drive:1})
  assert(h.surface)
  const inside=measure()
  assert(inside.eye.distanceTo(prior.eye)<1.5&&inside.light===prior.light)
  Object.assign(h.surface,{h:1799,sink:-88,phase:'up',manualLift:true,guided:false,run:0})
  h.step(1/60,{vtol:true})
  assert(h.entry?.climbed)
  const after=measure()
  assert(after.eye.distanceTo(inside.eye)<1.1&&after.light===inside.light)
  // The unlit hemisphere remains dark at sea level, at the top of the
  // atmosphere, and everywhere between. No air exists over the boundary.
  for(let alt=0;alt<=airTop(id);alt+=7){
   const dark=daylight(id,-1,alt)
   assert.equal(dark.sun,0);assert.equal(dark.sky,night)
  }
 }
 noise.dispose()
 console.log('Day and night entry and exit, cloud rays and solar direction on three worlds passed.')
}
// A mounted camera is fixed in hull coordinates even when its reference
// switches from the orbital chart to the surface tangent plane and back.
{
 const vessel=new Scene(),station=new Scene(),cam=new PerspectiveCamera()
 for(const view of [4,5,6,7,8]){
  const flight=new Flight()
  flight.practice(4,true);flight.viewAs(view)
  const f=flight.localFrame()
  flight.pos.copy(flight.body[4]).addScaledVector(f.normal,f.radius+1801/f.scale)
  flight.vel.copy(f.normal).multiplyScalar(-88/f.scale)
  flight.updateEnvironment()
  const record=()=>{
   assert.equal(flight.view,view)
   const s=flight.surface
   vessel.quaternion.copy(s?s.attitude:flight.q)
   mounted(cam,flight,vessel,s?null:station)
   const inv=vessel.quaternion.clone().invert()
   return [cam.position.clone().applyQuaternion(inv),inv.multiply(cam.quaternion)]
  }
  const [eye,facing]=record()
  for(const direction of [-1,1]){
   if(direction>0)Object.assign(flight.surface,{h:1799,sink:-88,phase:'up',manualLift:true,run:0})
   flight.step(1/60,direction<0?{drive:1}:{vtol:true})
   assert.equal(!!flight.surface,direction<0)
   const [next,q]=record()
   assert(next.distanceTo(eye)<1e-6&&q.angleTo(facing)<1e-6,'Mounted camera remains attached to the same hardpoint')
  }
 }
 console.log('All five mounted views through entry and exit passed.')
}
// The approach drifts across the surface. A fixed feature must retain its
// local coordinates and the incoming tide must advance exactly one step.
for(const id of [2,3]){
 const h=new Flight(),step=1/60
 h.practice(id,true)
 const f=h.localFrame(),tangent=V(1,0,0).applyQuaternion(f.basis)
 h.pos.copy(h.body[id]).addScaledVector(f.normal,f.radius+(airTop(id)+1)/f.scale)
 h.vel.copy(f.normal).multiplyScalar(-88/f.scale).addScaledVector(tangent,37/f.scale)
 h.updateEnvironment();h.step(step,{})
 const site=h.entry.site.clone()
 let before,load,front
 for(let i=0;i<1000&&!h.surface;i++){
  assert(h.entry.site.equals(site))
  before=approachFrame(h,localSky(h,U));load=airLoad(h)
  if(id===2){
   const sea={id,shipZ:before.z}
   weather(h,sea);front=sea.waveFront
  }
  h.step(step,{})
 }
 const s=h.surface
 assert(Math.hypot(s.shipX-before.x,s.shipZ-before.z)<1)
 assert(s.basis.angleTo(before.basis)<.0001)
 assert(nearSurface(s)<.0001&&Math.abs(airLoad(h)-load)<.002)
 if(id===2)assert(Math.abs(s.waveFront-front-waveSpeed*step)<1e-6)
 Object.assign(s,{h:1799,sink:-88,phase:'up',manualLift:true,guided:false,run:0})
 load=airLoad(h)
 h.step(step,{vtol:true})
 const after=approachFrame(h,localSky(h,U))
 assert(h.entry.site.equals(site))
 assert(Math.hypot(after.x-s.shipX,after.z-s.shipZ)<1e-6)
 assert(after.basis.angleTo(s.basis)<1e-6&&Math.abs(airLoad(h)-load)<.002)
}
console.log('Miller tide, Mann ice, pressure and lateral drift through entry and ascent passed.')
for(const id of [2,3,4]){
 g.practice(id);t(35)
 assert.equal(g.surface.phase,'landed')
 assert.equal(g.engine,'ready');assert.equal(g.surface.h,0)
 t(1.5,{vtol:true})
 const s=g.surface,h=s.h,w=s.sink
 assert(h>8&&s.manualLift&&w<0)
 t(.05);assert(g.liftPower>.5&&g.liftPower<.6)
 t(.25);assert(s.sink>w&&s.sink<0&&s.h>h&&g.thrust===0&&g.liftPower===0)
 const coast=s.sink;t(.25);assert(s.sink>coast)
 t(20);assert(g.dead&&s.impact)
 g.practice(id,true)
 const f=g.localFrame()
 g.pos.copy(g.body[id]).addScaledVector(f.normal,f.radius+6500/f.scale)
 g.vel.copy(f.normal).multiplyScalar(-350/f.scale)
 t(.05);assert.equal(g.entry.band.warning,'hotentry')
 t(22,{vtol:true});assert(g.entry.sink<0&&g.entry.manualLift&&!g.entry.departing)
 g.practice(id,true)
 g.pos.copy(g.body[id]).addScaledVector(f.normal,f.radius+1810/f.scale)
 g.vel.copy(f.normal).multiplyScalar(-68/f.scale)
 t(1)
 assert(g.surface&&g.surface.phase==='down')
 t(11,{vtol:true})
 assert(!g.surface&&g.entry.manualLift&&!g.entry.departing&&g.entry.alt>1800)
 const prev=g.entry.sink;t(.5);assert(g.entry.sink>prev&&g.entry.sink<0&&g.liftPower===0)
 t(1.6);assert.equal(g.liftPower,0)
 const drift=g.entry.sink;t(.25);assert(g.entry.sink>drift)
 t(50,{brake:true});assert(Math.abs(g.entry.sink)<.1)
 for(let j=0;j<1800&&!g.surface;j++)t(1/60);assert(g.surface?.phase==="down");g.t=0
}
console.log('Manual liftoff, coast, rate warnings, atmospheric reversals and re-entry passed.')
{
 g.practice(2);t(35)
 const s=g.surface
 t(.5,{vtol:true});t(.05)
 const power=g.liftPower,pose=g.q.clone()
 assert(power>.5&&power<.6)
 t(1/60,{vtol:true})
 assert(g.liftPower>power&&g.liftPower-power<.04)
 assert(!s.abort&&!s.abortAttitude&&g.q.angleTo(pose)<.002)
 let previous=g.liftPower
 for(let i=0;i<9;i++){
  t(1/60)
  assert(g.liftPower<=previous&&previous-g.liftPower<.14)
  previous=g.liftPower
 }
 assert.equal(previous,0)
 t(4,{brake:true})
 assert(Math.abs(s.sink)<.05&&s.hover)
 s.free=s.manualLift=false;s.phase='down';s.guided=true
 t(15)
 assert(s.phase==='landed'&&!s.impact&&s.sink===0&&s.h===0)
 console.log('VTOL re-press, smooth fade, hover and water touchdown passed.')
}
import {ripples} from './ripples'
const patch=ripples(),sample={shipX:0,shipZ:0,out:false,touch:1}
function waveEnergy(){
 let value=0
 for(let i=4*128;i<patch.pixels.length-4*128;i+=4)value+=Math.abs(patch.pixels[i]-128)
 return value
}
patch.update(sample,.1);const initialWave=waveEnergy();assert(initialWave>0)
for(let i=0;i<140;i++)patch.update(sample,.1)
assert(waveEnergy()<initialWave*.12)
console.log('Shallow-water touchdown impulse propagated and dissipated.')
import {lockHeight,manual,poweredFlight} from './poweredFlight'
{
 function ridge(speed,clearance){
  const h=new Flight();h.practice(4)
  h.gear=true;h.gearTravel=1
  const s=h.surface
  Object.assign(s,{shipX:0,shipZ:-200,gearHeight:gearDrop(1),yaw:0,pitch:0,bank:0,sink:0,vx:0,vz:-speed})
  const floor=contactFloor(s)
  assert(floor>groundLevel(0,-200,4)+5,'The forward skid or nose reaches the ridge first')
  s.h=floor+clearance
  poweredFlight(h,s,1/60,{})
  return h
 }
 const clear=ridge(101,3)
 assert(clear.surface.clearance>1&&clear.integrity===100&&!clear.surface.impact&&clear.surface.phase!=='landed')
 const soft=ridge(2,.01),scrape=ridge(6,.01),hard=ridge(15,.01)
 assert(soft.surface.phase==='landed'&&soft.integrity===100)
 assert(scrape.integrity>0&&scrape.integrity<100&&!scrape.surface.impact)
 assert(hard.surface.impact&&hard.surface.crash==='Terrain collision')
 console.log('Edmunds ridge flyover, gentle contact, scrape and destructive collision passed.')
}
{
 g.practice(3);t(35)
 const s=g.surface
 assert(g.lastLanding&&s.phase==='landed')
 Object.assign(s,{out:true,inPassage:false,x:surveyUnit.x,z:surveyUnit.z+1.6})
 surfaceAct(g,'restartUnit')
 assert(g.surveyLog==='lost'&&s.unitBurst===s.t&&!g.scans.includes(3))
 surfaceAct(g,'isolateUnit');assert.equal(g.surveyLog,'lost')
 s.x=13;s.z=-20.8
 surfaceAct(g,'collect');assert(s.sample&&g.scans.includes(3),'Recorder remains accessible after a power cell rupture')
 g.dead=true;surfaceAct(g,'retryLanded')
 assert(!g.dead&&!g.surface.sample&&!g.surveyLog&&!g.scans.includes(3),'Restart restores the original touchdown')
 console.log('Survey robot restart, independent recorder and touchdown restore passed.')
}
import {crewLocation,sensors,reportable} from './sensors'
import {forecastHazard,weather,water,speed as waveSpeed} from './swell'
for(const id of [2,3,4]){
 g.practice(id);t(35)
 assert(!g.gear&&g.engine==='ready')
 // Include the time to spool up from rest, before full vertical thrust.
 t(3.4,{drive:1,vtol:true})
 assert(g.thrust>.99&&g.liftPower>.99&&g.surface.h>68)
 t(2.05,{drive:1})
 assert(g.thrust>.99&&!g.liftPower&&g.surface.support<1)
 const forwardSpeed=g.surface.airspeed
 t(1.3,{precision:true})
 assert(g.surface.airspeed<forwardSpeed-7)
 g.practice(id);t(35);t(1.5,{vtol:true});lockHeight(g)
 const s=g.surface,target=s.h,initialFuel=g.fuel
 t(12,{y:1})
 assert(Math.abs(s.h-target)<.05&&g.fuel<initialFuel&&s.yaw>4&&g.liftPower>0)
 t(.1,{x:-1});assert(s.pitch>-.005)
 t(.57,{x:-1});t(1);const pitched=s.pitch
 t(.5);assert(pitched<-.1&&Math.abs(s.pitch-pitched)<.001)
 g.fuel=.00001;t(.6);assert(s.hold==null&&s.sink>0&&g.engine==='off')
 g.practice(id);t(35);t(.06,{vtol:true});t(.55)
 assert(g.surface.phase==='landed'&&!g.surface.impact&&!g.gear&&g.engine==='ready')
 g.gear=true;t(2);assert.equal(g.gearTravel,1)
 t(.16,{vtol:true});t(2.4)
 assert(g.surface.phase==='landed'&&!g.surface.impact,'Short pulse landing '+id+' h='+g.surface.h+' impact='+g.surface.impact)
 g.practice(id);t(2)
 const angle=g.q.clone(),down=g.surface.sink
 manual(g);t(.02)
 assert(g.surface.sink>=down&&g.q.angleTo(angle)<.03&&!g.assisting)
}
console.log('Main plus VTOL, air brake, forward lift, yaw in hover, fuel exhaustion, pitch inertia, belly and gear landings, manual handoff passed.')
g.practice(2);t(35)
const cabin=g.surface
cabin.left=12
assert(!reportable(g,'backnow')&&sensors(g).crew==='Ranger pilot seat')
surfaceAct(g,'exit');t(3);cabin.left=12
assert(!reportable(g,'backnow')&&crewLocation(g)==='Ranger cabin')
t(4,{drive:1});cabin.left=12;assert(!reportable(g,'backnow')&&crewLocation(g)==='Airlock')
t(7,{drive:1});cabin.left=12;assert(reportable(g,'backnow')&&sensors(g).outside)
g.yaw=cabin.yaw;t(8,{drive:1});cabin.left=12;assert(!reportable(g,'backnow'))
for(const id of [2]){
 g.practice(id);const time=g.surface.left;t(13)
 assert(Math.abs(g.surface.left-time+13)<.001)
 g.surface=null;g.t+=21;beginLanding(g)
 assert(Math.abs(g.surface.left-time+34)<.001)
 assert.equal(g.surface.left,forecastHazard(id,g.t))
}
g.practice(2);g.t=142;weather(g,g.surface)
assert(water(g.surface,0,0)>950)
t(1);assert(g.surface.flood==='riding')
console.log('Crew location, return warnings, persistent weather and mid-wave entry passed.')
// Carry lift for four seconds to clear the ridge before locking altitude.
g.practice(4);t(35);t(4,{vtol:true,drive:1});t(1,{drive:1})
lockHeight(g);const locked=g.surface.h
t(16)
assert(!g.dead&&Math.abs(g.surface.h-locked)<.05&&Math.hypot(g.surface.vx,g.surface.vz)<.05)
console.log('Forward flight to stabilized hover over rising terrain passed.')
import {laboratory} from './measurements'
import {nose as frontWidth,tail} from './breaker'
const lab=laboratory()
assert(lab.front===frontWidth&&lab.rear===tail&&lab.speed===lab.calibratedSpeed)
assert(lab.scores[1].profile<.11&&lab.scores[1].profile<lab.scores[1].oldProfile)
assert(lab.scores.every(r=>r.rmse<.065)&&lab.scores[2].rmse<.012)
console.log('Flume comparison passed. Crest-aligned t=20 RMS error (% of peak)',(100*lab.scores[1].profile).toFixed(2))

import {readFileSync} from 'node:fs'
import {Box3,Ray,Raycaster,Mesh} from 'three'
{
 const geometry=rockGeometry(),mesh=new Mesh(geometry)
 for(const id of [3,4]){
  const rocks=rockField(id),ray=new Raycaster(V(),V(0,-1,0))
  let count=0,delta=0
  for(const {x,z,w} of rocks.filter(v=>v.w>1.3).slice(0,32)){
   const px=x+.12*w,pz=z-.14*w
   ray.ray.origin.set(px,2000,pz)
   let h=terrain(px,pz,id)
   for(const rock of rocks){
    if(Math.hypot(rock.x-px,rock.z-pz)>1.67*rock.w)continue
    mesh.position.set(rock.x,rock.y,rock.z)
    mesh.scale.copy(rock.stretch);mesh.rotation.copy(rock.rotation)
    mesh.updateMatrixWorld()
    const hit=ray.intersectObject(mesh)[0]
    if(hit)h=Math.max(h,hit.point.y)
   }
   if(h>terrain(px,pz,id))count++
   delta=Math.max(delta,Math.abs(h-groundLevel(px,pz,id)))
  }
  assert(count>=30&&delta<1e-8,'Collision surface must match the visible triangles')
 }
 geometry.dispose();mesh.material.dispose()
 console.log('64 boulder probes on Mann and Edmunds match the rock mesh.')
}
{
 g.practice(4);t(35)
 const s=g.surface,initial=s.local.normal.clone()
 const light=V(-.84,.53,.2).normalize(),radius=s.local.radius*s.local.scale
 for(const arcs of [0,.5,1,1.5,2]){
  s.shipZ=-arcs*Math.PI*radius
  t(1/60)
  const radial=g.pos.clone().sub(g.body[s.id]).normalize()
  const day=V(0,1,0).applyQuaternion(s.basis)
  const sun=light.clone().applyQuaternion(s.basis.clone().invert())
  assert(day.distanceTo(radial)<1e-10)
  assert(Math.abs(sun.y-light.dot(radial))<1e-9)
  assert(Math.abs(initial.dot(radial)-Math.cos(arcs*Math.PI))<1e-9)
 }
 console.log('Planetary daylight, terminator crossing and full great-circle position passed.')
}
import {aftHatch,floorInterface,group,makeLander,makeStation} from './model'
import {rangerHull} from './ranger'
import {crewClearance,deckY,floorPort,rangerEye,seatX,seatZ,transom,bayHeight,robotSize,robotDeckRise,bayHalf} from './airframe'
import {contactRange,receiver,rangerFace} from './rendezvous'
import {rangerProbes,structureHit} from './impacts'
import {logbook} from './logbook'
import {newerVersion} from './version'
import {attitudeJets} from './jets'
import {breakup} from './breakup'
{
 const events=[]
 const pilot=new Flight(k=>{if(reportable(pilot,k))events.push(k)})
 const start=(ranger=false)=>{
  pilot.reset();pilot.lock();pilot.viewAs(2)
  if(!ranger){pilot.board();pilot.helm()}
  events.length=0
 }
 const roll=(seconds,z,limit=17.4)=>{
  for(let i=0;i<seconds*60;i++){
   pilot.step(1/60,{z})
   if(pilot.spinRisk)pilot.spinRisk.limit=limit
  }
 }
 for(const sign of [1,-1]){
  start()
  if(sign<0)roll(13.75,1)
  roll(7.5,-sign)
  assert.deepEqual(events,['spinHigh'])
  assert(pilot.spinRisk.exposure>0&&!pilot.unconscious)
  roll(7.5,sign)
  assert(!pilot.spinRisk&&!pilot.dead,'Countersteer while vision narrows')
  roll(11,-sign)
  assert(pilot.unconscious&&!pilot.dead)
  pilot.step(1/60,{drive:1,boost:true,z:-sign})
  assert.equal(pilot.thrust,0)
  roll(10,-sign)
  assert(!pilot.unconscious&&pilot.stationSpin===sign*spinRate)
  assert.deepEqual(events,['spinHigh','spinHigh','spinRestored'])
  roll(.2,0);roll(.5,sign)
  assert(Math.abs(pilot.stationSpin)<spinRate,'Release before resuming spin control')
 }
 start();roll(12,-1,14.55)
 assert(pilot.ringLost&&!pilot.inRanger&&!pilot.dead)
 roll(4,0);assert(pilot.dead)
 start(true);roll(10,-1)
 assert(pilot.pilotG<.5&&!pilot.unconscious&&pilot.spinRisk)
 roll(4,-1)
 assert(!pilot.linked&&pilot.ringLost&&!pilot.dead&&pilot.integrity===100)
 pilot.go(1);assert(!pilot.auto&&pilot.dockFault==='portbroken')
 const scene=new Scene(),station=makeStation(scene),ship=new Scene(),draw=breakup(scene)
 const drawWreck=()=>draw(pilot,ship,station,ship,true)
 drawWreck()
 const pieces=scene.children.find(o=>o.children.length>=12&&o!==station).children
 const event=pilot.damage.at(-1),first=pieces[0].position.clone()
 roll(1,0);drawWreck()
 const distance=first.distanceTo(pieces[0].position)
 assert(Math.abs(distance-24.2*Math.abs(event.spin))<1e-6,'Modules drift along their release tangent')
 roll(24,0);drawWreck()
 assert(pieces.length>0&&pilot.range>200&&!pilot.dead)
 pilot.t+=601
 drawWreck()
 assert(!pieces.length,'Distant wreckage is retired after ten minutes')
 start();assert(!pilot.ringLost&&!pilot.spinRisk)
 console.log('Spin warnings, countersteering, blackout, recovery in both directions, ring breakup and Ranger escape passed.')
}
{
 const aft=readFileSync('assets/ship.bin')
 const shaped=rangerHull(new Float32Array(aft.buffer,aft.byteOffset,aft.byteLength/4))
 const extent=new Box3(),v=V(),panes=[]
 for(let i=0;i<shaped.length;i+=8){
  extent.expandByPoint(v.fromArray(shaped,i))
  if(v.z<-3.49&&Math.abs(v.x)<1.5)assert(v.y<deckY+rangerEye[1],'Nose above pilot horizon')
 }
 const size=extent.getSize(v)
 assert(Math.abs(contactRange-extent.min.z-23.95)<.002,'Docked nose position in station frame')
 assert(Math.abs(rangerFace-extent.min.z-18.5)<.002&&Math.abs(size.x-11.2)<.002,'Ranger length and full span')
 assert(extent.max.y<1.45&&extent.max.y>1.39,'Low pressure shell')
 // Project the actual flight mesh through the game lens. Size is relative
 // to the shorter screen side and the center must stay clear of both thumbs.
 for(const [w,h] of [[320,480],[320,568],[390,844],[500,577],[568,320],[844,390]]){
  const aspect=w/h,scale=viewScale(aspect)
  const lens=new PerspectiveCamera(fieldOfView(aspect),aspect,.1,1000)
  const mount=chaseMount(true,scale,0),bounds=new Box3()
  lens.position.set(0,mount.height,mount.distance)
  lens.rotateX(-mount.pitch)
  lens.updateMatrixWorld()
  for(let i=0;i<shaped.length;i+=8)bounds.expandByPoint(v.fromArray(shaped,i).project(lens))
  const fraction=bounds.getSize(v).x*w/(2*Math.min(w,h))
  assert(fraction>.4&&fraction<.68,'Show both wings at a playable scale')
  assert(bounds.min.y>-.36&&bounds.max.y<.34,'Reserve room for flight controls')
 }
 console.log('Projected Ranger span and vertical clearance in six mobile chase views passed.')
 const lander=new Box3().setFromObject(makeLander(new Scene())).getSize(V())
 assert(Math.abs(lander.x-15)<.2&&Math.abs(lander.z-20)<.25)
 // A sphere that contains three vertices also contains their whole face.
 // At a boundary between probes, prove the same for each smaller triangle.
 const spheres=rangerProbes.map(([x,y,z,r])=>({center:V(x,y,z),rr:r*r}))
 function covered(a,b,c,depth=0){
  if(spheres.some(({center,rr})=>a.distanceToSquared(center)<=rr&&b.distanceToSquared(center)<=rr&&c.distanceToSquared(center)<=rr))return true
  if(depth===12)return false
  const ab=V().lerpVectors(a,b,.5),bc=V().lerpVectors(b,c,.5),ca=V().lerpVectors(c,a,.5)
  return covered(a,ab,ca,depth+1)&&covered(ab,b,bc,depth+1)&&covered(ca,bc,c,depth+1)&&covered(ab,bc,ca,depth+1)
 }
 for(let i=0;i<shaped.length;i+=24){
  const triangle=[0,8,16].map(k=>V().fromArray(shaped,i+k))
  assert(covered(...triangle),'Unprotected Ranger face at '+triangle[0].toArray())
 }
 assert(rangerProbes.every(([,,z,r])=>z+r<=rangerFace+1e-8),'Keep clear of the station during capture')
 // A glancing contact on the starboard engine can miss every centerline probe.
 const graze=new Flight()
 graze.stationQ.identity()
 graze.q.set(.1149974,.9427474,.1776492,-.2577666).normalize()
 graze.pos.copy(graze.body[1]).addScaledVector(V(36.62127,-.8314,8.04682),1/U)
 graze.updatePort()
 assert(structureHit(graze,U)?.pen>1,'Rear engine penetrated the rotating module')
 console.log('Ranger shell coverage, gasket clearance and rear engine contact passed.',shaped.length/24,'triangles')
 // Count separate pieces of glass independently of the mesh tessellation.
 for(let i=0;i<shaped.length;i+=24){
  if(shaped[i+7]<=.5)continue
  const face=[0,8,16].map(k=>V().fromArray(shaped,i+k))
  for(let j=panes.length-1;j>=0;j--){
   if(panes[j].some(p=>face.some(q=>p.distanceToSquared(q)<1e-8)))face.push(...panes.splice(j,1)[0])
  }
  panes.push(face)
 }
 const boxes=panes.map(p=>new Box3().setFromPoints(p)).sort((a,b)=>a.min.z-b.min.z)
 for(const side of [-1,1]){
  const half=boxes.filter(box=>box.getCenter(v).x*side>0)
  assert.equal(half.length,11,'Seven crown and four shoulder panes per side')
  assert.equal(half.filter(box=>box.min.x>1.5||box.max.x< -1.5).length,4)
  const pane=half[0].getSize(v)
  // The flat pattern has a front opening about 64 units across by 58
  // along its slope, compared with an 81-unit circular hatch.
  const pitchLength=Math.hypot(pane.z,pane.y)
  assert(Math.abs(pane.x/1.45-64/81)<.035&&Math.abs(pitchLength/1.45-58/81)<.035,'Front glazing matches the hatch scale')
  assert(pane.y>.235&&pane.y<.27,'Keep the front panes low')
  assert(half.some(box=>Math.abs(box.getCenter(v).x)<.25&&box.min.z< -2.3),'Inner quarter light')
 }
 // Both pilots see real glass for the horizon, the boresight and an upward glance.
 const a=V(),b=V(),c=V(),hit=V()
 for(const side of [-1,1])for(const x of [-.12,0,.12])for(const up of [0,Math.tan(-cockpitPitch),.08]){
  const eye=V(side*seatX,rangerEye[1]+deckY,rangerEye[2])
  const ray=new Ray(eye,V(x,up,-1).normalize())
  let glass=false
  for(let i=0;i<shaped.length;i+=24){
   if(!ray.intersectTriangle(a.fromArray(shaped,i),b.fromArray(shaped,i+8),c.fromArray(shaped,i+16),false,hit))continue
   assert(shaped[i+7]>.5,'Windshield blocked at '+hit.toArray())
   glass=true
  }
  assert(glass,'Missing windshield')
 }
 const suit=astronaut(new Scene())
 const scan=hullCeiling(shaped)
 let overhead=Infinity
 for(let i=0;i<=96;i++){
  const depth=1.5+i*.1,move=i%4?1.56:0
  suit.pose({x:0,z:depth,out:true,depth,move,effort:move?1:0,gait:i/13,landFlex:0,jumpHeight:0,t:i*.0625,inPassage:true},{view:2,yaw:0},0,()=>0)
  suit.root.updateMatrixWorld(true)
  const head=extent.setFromObject(suit.root,true).max.y
  if(!move)assert(head>1.8&&head<1.84,'Standing height at the door stays at full suit scale')
  const ceiling=depth<=8.15?Math.min(bayHeight,scan.at(0,depth)-deckY):bayHeight
  overhead=Math.min(overhead,ceiling-head)
 }
 assert(overhead>.12,'Standing pilot and moving suit clear the door throughout the crossing')
 let shellHeight=Infinity
 for(let iz=0;iz<=88;iz++)for(let ix=-18;ix<=18;ix++){
  const z=4.64+iz*.04,x=ix*(bayHalf+.066)/18
  shellHeight=Math.min(shellHeight,scan.at(x,z)-deckY)
 }
 assert(shellHeight>bayHeight+.085,'The shell clears the entire ceiling panel')
 console.log('Ranger aisle headroom passed. Suit clearance and minimum aft shell height (m)',overhead.toFixed(3),shellHeight.toFixed(3))
 const chair=group(new Scene(),-seatX,.34,seatZ)
 const neck=suit.root.getObjectByName('neck')
 // The helmet has just ducked under the hatch. Every joint must return
 // to the seated pose and keep the visor at the cockpit camera's height.
 for(const tilt of [-.16,-.1,0,.1,.22])for(const bank of [-.15,0,.15]){
  chair.rotation.set(tilt,0,bank)
  suit.seated(chair)
  suit.root.updateMatrixWorld(true)
  const actual=neck.localToWorld(V(0,.132,-.116))
  const eye=V(...rangerEye).sub(chair.position).applyQuaternion(chair.quaternion).add(chair.position)
  assert(eye.distanceTo(actual)<.01,'Seated visor within 1 cm of the pilot eye')
  assert(extent.setFromObject(suit.root,true).max.y<1.76,'Helmet clears the canopy')
  assert(extent.min.y>=robotDeckRise&&extent.min.z>-.7,'Seated boots clear the deck and instrument panel')
 }
 console.log('Ranger pane outlines, both pilot sightlines and helmet clearance from sleeve to tilted chair passed.')
 const body=new Scene(),room=group(body,0,deckY,0)
 const external=floorInterface(body,false),inside=floorInterface(room,true)
 body.updateMatrixWorld(true)
 const [p,q]=[inside,external].map(f=>f.getWorldPosition(V()))
 assert(p.z===q.z&&p.x===q.x&&p.y>q.y&&Math.abs(p.y-q.y-.251)<1e-6)
 const tread=extent.setFromObject(inside,true).max.y-deckY
 assert(tread<=robotDeckRise+1e-7&&tread>.016,'The recessed floor pull clears the walking surface')
 for(const [f,d] of [[inside,1],[external,-1]]){
  const n=V(0,0,1).transformDirection(f.matrixWorld)
  assert(Math.abs(n.y-d)<1e-6)
  assert(new Box3().setFromObject(f).getSize(V()).x<=floorPort.rim*2)
  for(const x of [0,.45,-.45,.74]){
   const ray=new Raycaster(V(x,d*2-1,floorPort.z),V(0,-d,0))
   assert(ray.intersectObject(f,true).length)
  }
 }
}
{
 const tail=new Scene(),move=aftHatch(tail),station=makeStation(new Scene())
 // Directly from automatic capture, stay seated in the Ranger and fly
 // in Chase. Check what the rendered materials receive as well as motion.
 const h=new Flight()
 h.go(1);h.sleep(5000)
 const fly=(frames,cmd={})=>{
  for(let i=0;i<frames;i++){
   h.step(1/60,{...idle,...cmd})
   station.userData.actuate(h)
  }
 }
 fly(125)
 assert(h.docked&&h.rangerSeated&&!h.auto)
 const plume=station.getObjectByName('Endurance exhaust')
 const jetsLit=()=>station.children.some(o=>o.name==='Endurance RCS'&&o.visible&&o.material.uniforms.strength.value>.04)
 assert(!plume.visible&&!jetsLit()&&h.maneuverSpeed===0)
 h.viewAs(2)
 assert(h.enduranceChase&&h.rangerSeated)
 const center=h.body[1].clone()
 fly(1,{drive:1})
 assert(h.carrier&&h.rangerSeated&&h.maneuverSpeed>0&&plume.visible&&exhaust(h)===0)
 fly(59,{drive:1})
 assert(h.maneuverSpeed>5&&h.body[1].distanceTo(center)*metresPerM>2&&propulsion(h).activity>.9)
 assert(station.children.filter(o=>o.isSprite&&o.visible&&o.material.opacity>.9).length===12)
 const length=plume.scale.z
 fly(12,{drive:1,boost:true,x:1})
 assert(jetsLit()&&plume.scale.z>length&&h.omega.x>0)
 const speed=h.maneuverSpeed
 fly(1)
 assert(!plume.visible&&h.thrust===0&&Math.abs(h.maneuverSpeed-speed)<.1)
 fly(90)
 assert(!jetsLit())
 const beforeReverse=h.maneuverSpeed
 fly(10,{drive:-1})
 assert(!plume.visible&&jetsLit()&&h.maneuverSpeed<beforeReverse)
 fly(60,{brake:true})
 assert(h.maneuverSpeed===0&&h.rangerSeated)
 h.viewAs(3);fly(4,{drive:1})
 assert(!h.enduranceChase&&!plume.visible&&h.maneuverSpeed===0)
 console.log('Auto-dock to Chase from the Ranger seat, Endurance thrust, boost, RCS, coast, reverse and braking passed.')
 h.viewAs(2)
 fly(30,{z:1})
 assert(jetsLit()&&h.ringRate<spinRate&&h.omega.z===0)
 fly(370,{z:1})
 assert(h.weightless&&h.ringRate===0,'Catch zero while countersteering')
 const stopped=h.stationQ.clone()
 fly(120)
 assert(!jetsLit()&&h.stationQ.angleTo(stopped)<1e-6,'Release at zero to hold the ring still')
 h.teleport(2)
 fly(1,{brake:true});fly(90)
 assert(h.weightless&&h.crewRise>.45,'Float after stopping the ring from Chase')
 h.helm()
 fly(380,{z:1})
 const reverseRate=h.ringRate
 fly(60)
 assert(reverseRate<-.55&&h.ringRate===reverseRate&&!jetsLit(),'Reverse spin coasts without thrust')
 h.teleport(2)
 fly(1,{brake:true});fly(15)
 assert(h.crewRise>.3)
 fly(60)
 assert(!h.weightless&&h.crewRise===0,'Reverse spin returns the crew to the deck')
 h.helm()
 fly(390,{z:-1})
 assert(h.weightless)
 fly(90,{z:-1})
 assert(h.ringRate>0&&!h.weightless,'Holding through zero restores forward spin')
 console.log('Endurance stop, zero-gravity drift, reverse gravity, roll jets and restart passed.')
 const socket=station.getObjectByName('Endurance receiver')
 const hit=(x,y=0)=>new Raycaster(V(x,y,transom+2),V(0,0,-1)).intersectObject(tail,true).find(h=>h.object.parent.visible)
 move(0,.48,0);tail.updateMatrixWorld(true)
 assert(new Box3().setFromObject(tail).max.z<=transom+.141)
 assert(hit(.23).point.z<transom&&Math.abs(hit(.793).point.z-rangerFace)<.001)
 for(const docked of [false,true]){
  station.userData.actuate({t:0,seal:0,docked,openPort:0})
  station.updateMatrixWorld(true)
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3,x=.82*Math.cos(a),y=.82*Math.sin(a)
   const pad=new Raycaster(V(x,y,receiver),V(0,0,1)).intersectObject(socket,true)[0]
   if(!docked){assert(!pad);continue}
   const shoulder=new Raycaster(V(x,y,transom+.07),V(0,0,1)).intersectObject(tail,true)[0]
   assert(Math.abs(pad.point.z+shoulder.point.z-contactRange)<.001,'Jaw meets the back of the rim')
  }
 }
 move(0,.48,1)
 assert(!hit(0)&&!hit(.67)&&hit(.793),'Open bore with intact seal')
 move(1,.48,0);tail.updateMatrixWorld(true)
 assert(V(0,0,1).transformDirection(tail.getObjectByName('Ranger aft hatch').matrixWorld).y<-.95)
 console.log('Recessed Ranger door, six capture jaws, open bore and lowered ramp passed.')
 assert(Math.abs(contactRange-rangerFace-receiver)<1e-6)
 assert(Math.abs(rangerEye[0]+seatX)<.01&&Math.abs(rangerEye[2]-seatZ)<.04)
 g.reset();g.viewAs(1);g.seatChange(false);t(1.6);t(7,{drive:1})
 assert(g.inRanger&&g.walkPos.z<transom&&g.walkPos.z>floorPort.z)
 t(5,{drive:-1});assert(g.walkPos.z<2)
 console.log('Ranger mesh dimensions, opposed pressure faces, floor and aft access passed.')
 const root=new Scene(),jets=attitudeJets(root)
 for(const sign of [-1,1]){
  jets(2+sign,V(),V(0,0,sign),0,true)
  const lit=root.children.filter(node=>node.visible)
  assert.equal(lit.length,2)
  assert(lit.every(node=>V(0,0,1).applyQuaternion(node.quaternion).z*sign<0))
 }
 jets(5,V(),V());assert(!root.children.some(c=>c.visible))
}
import {burnCost} from './transfers'
{
 const h=new Flight()
 assert.equal(h.realisticFuel,false)
 h.setFuelMode(true);h.fuel=h.endFuel=0
 assert(!h.plan(2).allowed)
 h.setFuelMode(false)
 assert(h.plan(2).allowed&&h.dockingBudget===Infinity)
 for(let i=0;i<60;i++)h.step(1/60,{drive:1,boost:true})
 assert(h.thrust>.9&&h.fuel===100&&!h.seen.empty&&!h.seen.fuel)
 h.setFuelMode(true);assert(h.fuel===0&&h.endFuel===0)
 h.setFuelMode(false);h.go(2);h.sleep(h.auto.duration+.1)
 assert(h.carrier&&h.auto?.curve&&h.endFuel===100)
 h.setFuelMode(true);assert(!h.auto&&h.interrupted.id===2)
 h.reset();assert(h.realisticFuel&&h.fuel===100&&h.endFuel===100)
 h.setFuelMode(false);h.go(2);h.sleep(h.auto.duration+.1)
 h.sleep(h.auto.duration*.25)
 h.setFuelMode(true);h.sleep(1000)
 const balance=100-burnCost(100,1000)
 assert(Math.abs(h.endFuel-balance)<1e-6)
 h.setFuelMode(false);h.sleep()
 h.setFuelMode(true);assert(Math.abs(h.endFuel-balance)<1e-6&&h.arrival===2)
 h.setFuelMode(false);h.practice(4)
 for(let i=0;i<60*30;i++)h.step(1/60,idle)
 assert(h.surface&&h.fuel===100&&h.tanks.ranger===100)
 console.log('Infinite fuel, realistic balances, course eligibility, transfer switching and landing passed.')
}
{
 const stored=new Map(),key='gargantua.transfer.v1',old='periapsis.transfer.v1'
 globalThis.window={addEventListener(){}}
 globalThis.localStorage={getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v)}
 const now=Date.now
 Date.now=()=>500000
 const tanks=new Flight(),saveTanks=logbook(tanks)
 tanks.setFuelMode(true);tanks.fuel=8;tanks.endFuel=12;saveTanks(true)
 const restoredTanks=new Flight();logbook(restoredTanks)
 assert(restoredTanks.realisticFuel&&restoredTanks.fuel===8&&restoredTanks.endFuel===12)
 const legacy=JSON.parse(stored.get(key))
 delete legacy.flight.tanks;delete legacy.flight.realisticFuel
 legacy.flight.fuel=3;legacy.flight.endFuel=4;stored.set(key,JSON.stringify(legacy))
 const oldTanks=new Flight();logbook(oldTanks)
 assert(!oldTanks.realisticFuel&&oldTanks.fuel===100&&oldTanks.endFuel===100)
 oldTanks.setFuelMode(true);assert(oldTanks.fuel===3&&oldTanks.endFuel===4)
 stored.clear()
 const original=new Flight(),save=logbook(original)
 original.go(2);original.sleep(5.5);save(true)
 const loaded=new Flight()
 logbook(loaded)
 original.sleep(0)
 assert.equal(loaded.auto.next.id,2)
 assert(Math.abs(loaded.thrust-original.thrust)<1e-8)
 assert(loaded.vel.distanceTo(original.vel)*U<1e-5)
 const stale=JSON.parse(stored.get(key)),oldCourse=stale.flight.auto
 oldCourse.legs.at(-1).end.v3=original.auto.center.clone().addScaledVector(original.dockAxis,15/U).toArray()
 stored.set(key,JSON.stringify(stale))
 const replanned=new Flight();logbook(replanned)
 assert.equal(replanned.auto.next.id,2)
 assert(replanned.pos.equals(loaded.pos)&&replanned.vel.equals(loaded.vel))
 assert(Math.abs(replanned.auto.legs.at(-1).end.distanceTo(replanned.auto.center)*U-contactRange)<.001)
 replanned.sleep(replanned.auto.duration+1);assert(replanned.carrier)
 const untilFinal=original.auto.spinStart+7-original.auto.elapsed
 loaded.sleep(untilFinal);original.sleep(untilFinal)
 assert(loaded.pos.distanceTo(original.pos)*U<.001)
 const previous={id:1,type:'fly',duration:original.auto.duration+520,elapsed:original.auto.elapsed+520,
  from:original.auto.from.toArray(),fromQ:original.auto.fromQ.toArray(),position:original.pos.toArray(),
  velocity:original.vel.toArray(),attitude:original.q.toArray(),omega:original.omega.toArray(),
  mount:original.mount.toArray(),at:Date.now(),next:original.auto.next,startFuel:100}
 for(const k of ['t','far','local','spin','fuel','endFuel','scans','won','carrier','stationSol','sol','view'])previous[k]=original[k]
 stored.clear();stored.set(old,JSON.stringify(previous))
 const migrated=new Flight();logbook(migrated)
 assert.equal(JSON.parse(stored.get(key)).version,2)
 assert(migrated.auto.elapsed<.1&&migrated.auto.next.id===2)
 assert(migrated.pos.distanceTo(V().fromArray(previous.position))*U<.1)
 migrated.sleep(migrated.auto.duration+1);assert(migrated.carrier)
 const aboard=new Flight(),record=logbook(aboard)
 aboard.sleep(5000);aboard.board();aboard.teleport(6)
 aboard.yaw=.75;aboard.pitch=-.31;record(true)
 stored.set(old,stored.get(key));stored.delete(key)
 const cabin=new Flight();logbook(cabin)
 assert(cabin.walk&&cabin.aboardWalk&&!cabin.inRanger&&cabin.zone==='ring'&&cabin.deck===6)
 assert(cabin.walkPos.equals(aboard.walkPos)&&cabin.yaw===.75&&cabin.pitch===-.31)
 assert(stored.has(key))
 stored.set(old,'invalid')
 const again=new Flight();logbook(again)
 assert(again.walkPos.equals(cabin.walkPos)&&again.deck===6)
 aboard.helm();aboard.interrupt();aboard.yaw=.28
 for(let i=0;i<400;i++)aboard.step(1/60,{z:1})
 assert(aboard.weightless)
 aboard.walkPos.set(25.563,0,-.163)
 record(true)
 const seated=new Flight(),saveSeat=logbook(seated)
 assert(seated.weightless&&seated.stationQ.angleTo(aboard.stationQ)<1e-6,'Reload keeps the ring stopped')
 assert(seated.carrier&&!seated.walk&&seated.yaw===.28&&Math.abs(toPlan(seated.walkPos).h-helmHeight)<1e-6)
 seated.seatChange(false);seated.seatMove.chair.copy(aboard.walkPos)
 seated.walkPos.copy(aboard.walkPos)
 saveSeat(true)
 const rising=new Flight();logbook(rising)
 assert(rising.seatMove&&rising.walkPos.equals(rising.seatMove.chair)&&toPlan(rising.walkPos).h>1.1)
 for(let i=0;i<84;i++)rising.step(1/60,idle)
 assert(rising.walk&&atPilotSeat(rising))
 aboard.reset();aboard.lock();aboard.viewAs(1)
 aboard.walkPos.set(-.86,1.5,.451);aboard.yaw=.51;aboard.pitch=-.22
 record(true)
 const pilot=new Flight();logbook(pilot)
 assert(pilot.walkPos.equals(V(...rangerEye))&&pilot.yaw===.51&&pilot.pitch===-.22)
 aboard.seatChange(false);aboard.seatMove.chair.copy(aboard.walkPos)
 aboard.moveSeat(.5);record(true)
 const moving=new Flight();logbook(moving)
 assert(moving.seatMove.chair.equals(V(...rangerEye))&&moving.seatMove.time===.5)
 assert(moving.yaw===aboard.yaw&&moving.pitch===aboard.pitch)
 moving.moveSeat(1);assert(moving.walk&&atPilotSeat(moving))
 aboard.moveSeat(1);aboard.walkPos.set(.22,1.575,7.85);aboard.viewAs(3);aboard.undock()
 for(let i=0;i<75;i++)aboard.step(1/60,idle)
 record(true)
 const walking=new Flight();logbook(walking)
 assert(walking.pendingRelease==='undock'&&walking.walkPos.equals(aboard.walkPos))
 for(let i=0;i<650&&walking.linked;i++)walking.step(1/60,idle)
 assert(!walking.linked&&walking.rangerSeated&&walking.view===3&&walking.engine==='ready')
 console.log('Saved Ranger seat, look direction and chair movement passed.')
 aboard.practice(4)
 for(let i=0;i<31*60;i++)aboard.step(1/60,idle)
 surfaceAct(aboard,'exit')
 for(let i=0;i<60;i++)aboard.step(1/60,{drive:1})
 record(true)
 const venting=new Flight();logbook(venting)
 assert.equal(venting.surface.airlock.stage,'venting')
 assert.deepEqual(venting.surface.airlock,aboard.surface.airlock)
 for(let i=0;i<11*60;i++){
  venting.step(1/60,{drive:1});aboard.step(1/60,{drive:1})
  assert.deepEqual(venting.surface.airlock,aboard.surface.airlock)
  assert.equal(venting.surface.hatch,aboard.surface.hatch)
  assert.equal(venting.surface.ramp,aboard.surface.ramp)
 }
 record(true)
 const legacySurface=JSON.parse(stored.get(key))
 delete legacySurface.flight.surface.basis
 delete legacySurface.flight.surface.airlock
 delete legacySurface.flight.surface.ramp
 stored.set(key,JSON.stringify(legacySurface))
 const field=new Flight();logbook(field)
 assert(field.surface?.basis?.angleTo(aboard.surface.basis)<1e-6,'Restore local lighting before the first frame of an older flight')
 assert(field.surface?.out&&field.surface.phase==='landed')
 assert.deepEqual(field.surface.path,aboard.surface.path)
 assert(field.surface.bot.equals(aboard.surface.bot))
 field.step(1/60,idle)
 assert(airlockOpen(field.surface)&&field.surface.airlock.stage==='open')
 assert.equal(field.surface.airlock.pressure,field.surface.airlock.external)
 console.log('Legacy key, full cabin pose, automatic migration and new key precedence passed.')
 for(const inRanger of [true,false]){
  stored.clear()
  const dock=new Flight(),write=logbook(dock)
  dock.go(1);dock.sleep(5000)
  for(let i=0;i<120;i++)dock.step(1/60,idle)
  assert.equal(dock.openPort,1)
  dock.pos.copy(dock.body[1]).addScaledVector(dock.dockAxis,15/U);dock.updatePort()
  dock.aboardWalk=dock.walk=true;dock.view=1;dock.inRanger=inRanger;dock.zone='float'
  dock.walkPos.set(0,inRanger?1.575:0,inRanger?rangerFace+.7:receiver+1.2);dock.yaw=Math.PI
  write(true);stored.set(old,stored.get(key));stored.delete(key)
  const restored=new Flight();logbook(restored)
  assert(Math.abs(restored.range-contactRange)<.001)
  restored.step(1/60,idle);assert.equal(restored.inRanger,inRanger)
  for(let i=0;i<30;i++)restored.step(1/60,{...idle,drive:1})
  assert.notEqual(restored.inRanger,inRanger)
 }
 console.log('Legacy docking passage on both sides of the seal passed.')
 assert(newerVersion('5.100','5.99')&&newerVersion('6.0','5.100'))
 for(const candidate of ['5.9','5.99','4.999','latest',null])assert(!newerVersion(candidate,'5.99'))
 // Simulate a slow update navigation and a second tab writing its own save.
 stored.clear()
 const tab=new Map(),clock=globalThis.performance
 globalThis.sessionStorage={getItem:k=>tab.get(k),setItem:(k,v)=>tab.set(k,v),removeItem:k=>tab.delete(k)}
 globalThis.performance={now:()=>clock.now(),getEntriesByType:()=>[{type:'navigate'}]}
 const cruise=new Flight(),write=logbook(cruise)
 cruise.go(2);cruise.sleep(cruise.auto.duration+1);cruise.sleep(30)
 assert(cruise.auto.curve)
 cruise.viewAs(3);cruise.fromCam=false;cruise.freePos.x+=61
 write(true);cruise.sleep(.25)
 assert(write(true,'5.100'))
 const shared=stored.get(key)
 saveTanks(true)
 Date.now=()=>520000
 window.location={search:'?debug&update=5.100'}
 const resumed=new Flight();logbook(resumed)
 assert(resumed.pos.equals(cruise.pos)&&resumed.vel.equals(cruise.vel)&&resumed.q.equals(cruise.q))
 assert(resumed.view===3&&resumed.freePos.equals(cruise.freePos)&&resumed.freeQ.equals(cruise.freeQ))
 assert(resumed.t===cruise.t&&resumed.auto.elapsed===cruise.auto.elapsed&&tab.size===0)
 stored.set(key,shared)
 const reopened=new Flight();logbook(reopened)
 assert(Math.abs(reopened.auto.elapsed-cruise.auto.elapsed-20)<1e-6)
 globalThis.performance=clock;delete globalThis.sessionStorage
 console.log('Build ordering, update flight and camera restore, normal cruise catch-up passed.')
 Date.now=now;delete globalThis.window;delete globalThis.localStorage
 console.log('Saved throttle, rendezvous reload, older schedule migration and departure passed.')
}

{
 const h=new Flight()
 const actions=()=>Array.from(linkedActions(h).matchAll(/data-do="([^"]+)"/g),m=>m[1])
 const ranger=['toHelm','undock']
 assert.deepEqual(actions(),[])
 h.helm();assert(h.inRanger&&!h.linked)
 h.lock()
 for(const view of [1,2,3,7]){
  h.viewAs(view)
  assert.deepEqual(actions(),ranger)
 }
 h.helm()
 assert(h.carrier&&!h.inRanger&&!h.walk&&!h.aboardWalk&&h.view===1&&h.walkPos.equals(commandEye))
 assert.deepEqual(actions(),['toRanger'])
 h.teleportToRanger()
 assert(h.walk&&h.inRanger)
 assert.deepEqual(actions(),ranger)
 h.seatChange(true);assert(h.seatMove)
 h.helm()
 assert(!h.seatMove&&!h.walk&&h.walkPos.equals(commandEye))
 h.teleportToRanger();h.go(2)
 const course=h.auto
 assert(course&&h.inRanger&&h.carrier)
 assert.deepEqual(actions(),ranger)
 h.helm()
 assert(h.auto===course&&h.view===1&&!h.inRanger)
 assert.deepEqual(actions(),['toRanger'])
 console.log('Docked Ranger to Endurance pilot seat, return, camera modes and course retention passed.')
}
{
 const messages=[],h=new Flight(id=>messages.push(id))
 const advance=(ticks,drive=0)=>{for(let i=0;i<ticks;i++)h.step(1/60,{...idle,drive})}
 h.go(1);h.sleep(5000);advance(125);assert(h.docked)
 h.viewAs(2)
 const cam=new PerspectiveCamera(),frame=cam.quaternion.clone(),center=V(3,-2,10)
 const stationView=tracking=>followEndurance(cam,h,center,frame,tracking,1,false,800,600)
 stationView(false)
 const behind=cam.position.clone()
 assert(behind.clone().sub(center).dot(h.dockAxis)<-100)
 advance(180);stationView(true)
 assert(cam.position.distanceTo(behind)<1e-6)
 h.seatChange(false);advance(100);advance(390,1)
 assert(h.walk&&!h.inRanger&&h.docked)
 h.go(1);assert(h.docked&&!h.auto)
 h.teleportToRanger()
 assert(h.docked&&h.walk&&atPilotSeat(h)&&!h.rangerSeated)
 h.viewAs(2);h.undock()
 assert(h.linked&&h.pendingRelease==='undock'&&messages.at(-1)!=='seatFirst')
 advance(100);assert(h.linked&&h.rangerSeated&&h.engine==='start')
 advance(220);assert(!h.linked&&h.view===2&&h.engine==='ready'&&messages.at(-1)==='undock')
 h.lock();h.updateEnvironment()
 h.viewAs(2);advance(20,1);stationView(true)
 assert(h.carrier&&h.thrust>0&&cam.position.distanceTo(behind)<1e-6)
 h.helm()
 const velocity=h.vel.clone()
 h.teleportToRanger();assert(h.carrier&&h.walk&&h.inRanger&&h.vel.equals(velocity))
 h.seatChange(true);advance(100);h.viewAs(2);h.undock()
 assert(!h.linked&&h.view===2&&h.departure.orbit===0)
 assert(Math.abs(h.omega.z+h.stationSpin)<1e-8)
 advance(120);assert(!h.departure.powered)
 assert(h.q.angleTo(h.stationQ.clone().multiply(aft))<1e-5,'Conserve spin on release from the helm')
 const relative=()=>{
  followRelease(cam,h,center,1,chaseMount(false,1,0))
  return cam.position.clone().sub(center).applyQuaternion(h.q.clone().invert())
 }
 assert(relative().distanceTo(V(0,0,-26))<1e-6)
 advance(60,1)
 assert(h.departure.powered&&h.departure.orbit===0)
 for(let i=0;i<900&&h.departure.orbit===0;i++){
  assert(relative().distanceTo(V(0,0,-26))<1e-6)
  advance(1,1)
 }
 assert(h.range-contactRange>=70&&h.departure.orbit>0)
 for(let i=0;i<300;i++){
  for(const [scale,touch] of [[1,false],[1.65,false],[1,true],[1.65,true]]){
   followRelease(cam,h,center,scale,chaseMount(touch,scale,h.t))
   const eye=cam.position.clone().sub(center).addScaledVector(h.pos.clone().sub(h.body[1]),U)
   assert(eye.length()>40,'Clear the rotating station throughout the swing')
  }
  if(i===149)assert(Math.abs(relative().x)>26)
  advance(1)
 }
 advance(6);assert(!h.departure||h.departure.orbit===1)
 advance(600);assert(!h.departure)
 assert(h.omega.length()<.001&&h.q.angleTo(h.mount.clone().multiply(aft))<.001)
 for(const view of [1,3]){
  h.reset();h.go(1);h.sleep(5000);h.viewAs(view);h.undock()
  assert.equal(h.view,view)
  advance(180);assert(Math.abs(h.omega.z+h.stationSpin)<1e-6)
  advance(3100)
  assert(h.range-contactRange>70&&!h.departure.powered&&h.departure.orbit===0)
  assert(h.omega.length()<.001&&h.q.angleTo(h.mount.clone().multiply(aft))<.001)
  h.viewAs(2);advance(3,1);assert(h.departure.orbit>0)
 }
 for(let phase=0;phase<12;phase++){
  h.reset();h.t=phase*Math.PI/(6*spinRate);h.updateEnvironment();h.lock();h.undock()
  for(let i=0;i<1200&&h.departure;i++){
   const spin=h.omega.z
   h.step(1/60,{...idle,drive:1,boost:true})
   assert(h.omega.z>=spin-1e-8&&h.omega.z<=1e-8,'Brake without reversing roll')
   assert(h.omega.z-spin<=.32/60+1e-7,'Respect roll torque limit')
   if(i<180)assert(Math.abs(h.omega.z+spinRate)<1e-7)
  }
  assert(!h.departure&&h.q.angleTo(h.mount.clone().multiply(aft))<.001,'Level at every release phase')
 }
 h.reset();h.lock();h.undock();h.step(1/60,{...idle,z:1})
 assert(h.departure.elapsed==null&&h.omega.z>-spinRate,'Manual roll overrides release assistance')
 for(let i=0;i<36;i++){
  h.q.copy(h.mount).multiply(aft).multiply(euler(0,i*Math.PI/18,0))
  followRelease(cam,h,center,1,chaseMount(false,1,0))
  const lens=cam.position.clone().sub(center)
  assert(Math.abs(lens.length()-26)<1e-6&&lens.dot(h.dockAxis)+h.range>=11.999)
 }
 console.log('Station Chase, crew transfer, seat interlock, camera clearance and 12 release phases passed.')
}

// Walk from the aft hatch with the camera detached. The dock remains
// latched while the pilot passes TARS, sits, and starts the engines.
for(const view of [1,2,3])for(const z of [null,2.78,4.92,5.51,6.12,6.53,6.85]){
 const heard=[],h=new Flight(id=>heard.push(id))
 h.lock();h.viewAs(1);h.seatChange(false)
 for(let i=0;i<140;i++)h.step(1/60,idle)
 h.walkPos.set(.22,1.575,7.85);h.viewAs(view)
 if(z!==null){
  h.called=true
  Object.assign(h.tars,{x:0,z,yaw:0,wait:true})
 }
 const eye=h.freePos.clone(),rotation=h.freeQ.clone(),prior=h.walkPos.clone()
 h.undock()
 let sitting=false,starting=false
 for(let i=0;i<660&&h.linked;i++){
  h.step(1/60,idle)
  assert(h.walkPos.distanceTo(prior)<.08&&h.view===view)
  assert(Math.hypot(h.walkPos.x-h.tars.x,h.walkPos.z-h.tars.z)>=crewClearance-1e-8)
  prior.copy(h.walkPos)
  if(h.seatMove?.sit)sitting=true
  if(h.engine==='start'){assert(h.rangerSeated);starting=true}
 }
 assert(sitting&&starting&&h.rangerSeated&&h.walkPos.equals(V(...rangerEye)))
 assert(!h.linked&&!h.pendingRelease&&h.engine==='ready'&&h.view===view)
 assert.equal(heard.filter(id=>id==='undock').length,1)
 if(view===3)assert(h.freePos.equals(eye)&&h.freeQ.equals(rotation))
}
console.log('Automatic return from the aft hatch, engine startup and all three cabin camera modes passed.')

// With the port facing away from the world, a turn at the clamps would
// send the ship back through the hub. Check the complete path to touchdown.
for(const id of [2,3,4])for(const route of ['direct','reversed','handoff']){
 const h=new Flight()
 h.go(id);h.sleepToArrival()
 if(route!=='direct'){
  h.q.setFromUnitVectors(V(0,0,-1),h.pos.clone().sub(h.body[id]).normalize())
  h.updateEnvironment()
 }
 if(route==='handoff'){
  h.viewAs(3);h.startDescent(false)
  for(let i=0;i<240;i++)h.step(1/60,idle)
  assert(h.entry&&h.freeCamera&&!h.guided)
 }
 h.startDescent()
 assert(h.departure?.guiding&&h.guided)
 const prior=h.q.clone(),p=h.pos.clone(),cam=new PerspectiveCamera()
 for(let i=0;i<7500&&h.surface?.phase!=='landed';i++){
  h.step(1/30,idle)
  if(h.surface)continue
  assert(!structureHit(h,U)&&h.q.angleTo(prior)<.03&&h.pos.distanceTo(p)*U<2)
  p.copy(h.pos);prior.copy(h.q)
  if(h.alignment>5||h.entry)assert(h.range>100,'Clear Endurance before turning for entry')
  if(h.departure){
   followRelease(cam,h,h.pos.clone().sub(h.body[1]).multiplyScalar(U),1,chaseMount(false,1,0))
   assert(cam.position.length()>38)
  }
 }
 assert(h.descentStart.pos.distanceTo(h.body[1])*U>100)
 assert(h.surface?.phase==='landed'&&!h.dead&&!h.damage.length&&h.surface.id===id)
 if(route==='handoff')assert.equal(h.view,3)
}
{
 // Manual local flight uses different velocity units. A nose-first impact
 // at the receiver must still separate and damage both pressure shells.
 const h=new Flight()
 h.go(4);h.sleepToArrival();h.startDescent(false)
 for(let i=0;i<240;i++)h.step(1/60,idle)
 h.pos.copy(h.body[1]).addScaledVector(h.dockAxis,19/U)
 h.q.setFromUnitVectors(V(0,0,-1),h.dockAxis.clone().negate())
 h.entry.velocity.copy(h.dockAxis).multiplyScalar(-12)
 h.vel.copy(h.entry.velocity).divideScalar(h.localFrame().scale)
 h.updateEnvironment()
 for(let i=0;i<400&&!h.damage.length;i++)h.step(1/60,idle)
 assert(h.damage.length===1&&!h.entry&&!h.guided&&!h.departure&&h.closing<0)
 assert(h.sections.E12&&h.sections.R0&&h.range>15.5)
}
console.log('Nine guided descents with normal, reversed and manual departures, camera clearance and a receiver impact passed.')

// Both ends of the step can be outside the station. Test the hub, a ring
// module, a fast crossing in one frame, and a real miss outside the rim.
for(const [x,z,speed,dt,contact] of [[0,90,100,2,true],[25,98,100,1.3,true],[0,600,37000,1/30,true],[40,90,100,2,false]]){
 const h=new Flight()
 h.pos.copy(h.body[1]).addScaledVector(V(x,0,z).applyQuaternion(h.stationQ),1/U)
 h.q.copy(h.mount);h.vel.copy(h.dockAxis).multiplyScalar(-speed/U)
 h.updateEnvironment();h.step(dt,idle)
 const along=h.pos.clone().sub(h.body[1]).dot(h.dockAxis)*U
 if(contact)assert(h.damage.length===1&&along>0&&!structureHit(h,U),'Crossed Endurance before impact')
 else assert(!h.damage.length&&along<0,'False contact outside the ring')
}
console.log('Swept hub, module and high-speed contacts and clear flyby passed.')

// A requested return holds at stand-off. A direct Auto Dock request
// and a transfer with docking already agreed stay fully automatic.
{
 for(const speed of [32,500])for(const choice of ['manual','accept','timeout']){
  const reports=[],h=new Flight(id=>reports.push(id))
  h.go(1,'return');h.warp=speed
  h.sleep(5000)
  assert.equal(h.dockCountdown,10)
  assert.equal(h.warp,1)
  assert(reportable(h,'dockCountdown')&&h.auto.spinLocked)
  h.sleep(5000);assert.equal(h.dockCountdown,10)
  for(let i=0;i<599;i++)h.step(1/60,{...idle,drive:1,y:1})
  assert(h.dockCountdown>0&&!h.docked&&!h.seal)
  assert(Math.abs(h.range-contactRange-12)<.01&&Math.abs(h.closing)<.01)
  assert.deepEqual(reports.filter(k=>k==='dockCountdown'),['dockCountdown'])
  if(choice==='manual'){
   h.viewAs(3);h.interrupt()
   assert(!h.assisting&&!h.interrupted&&h.view===2&&h.warp===1)
   for(let i=0;i<60;i++)h.step(1/60,{...idle,drive:-1,precision:true})
   assert(h.closing>0&&!h.docked&&!h.seal)
  }else{
   if(choice==='accept')h.acceptDock()
   else h.step(1/60,idle)
   assert.equal(h.warp,speed)
   assert(!h.dockCountdown&&h.assisting)
   h.sleep(5000);assert(h.docked)
  }
  assert(!reportable(h,'dockCountdown'))
 }
 console.log('Return to Endurance, ten-second hold, manual control, immediate and timed capture passed.')
}

for(const camera of [2,3]){
 g.reset();g.viewAs(camera);g.seatChange(false);t(1.5)
 assert(atPilotSeat(g));g.seatChange(true);t(1.5)
 assert.equal(g.view,camera)
}
// Regressions for the pilot, clocks, manual crossing and pressure model.
{
 g.reset();g.viewAs(1);g.go(2);const plan=g.auto
 g.seatChange(false);t(1.5);assert(g.walk&&atPilotSeat(g));t(1,{drive:1})
 assert(g.auto===plan&&!g.interrupted);t(2,{drive:-1});g.seatChange(true);t(1.5)
 g.sleep(plan.contact-plan.elapsed+1);assert(g.seal&&g.canStand)
 g.seatChange(false);t(1.5);t(5,{drive:1})
 assert(g.seal&&g.inRanger&&g.walkPos.z<transom);t(7)
 assert(g.walk&&g.carrier&&g.auto.id===2)
 g.sleep();assert(g.offerEntry&&g.walk)
 g.startDescent();assert(g.carrier&&!g.entry)
 g.practice(2);t(35);const earth=g.far;t(2);assert(Math.abs(g.far-earth-2*61362)<.01)
 g.practice(4);t(40)
 for(let n=0;n<97;n++){t(1,{vtol:true});assert(g.liftPower>.99&&!g.assisting)}
 assert(g.liftAxis);t(.05);assert(g.liftAxis&&g.liftPower>.5&&g.liftPower<.6)
 t(.1);assert(!g.liftAxis&&g.liftPower===0)
 console.log('Seat changes in flight, orbit prompt, time dilation and sustained VTOL passed.')
}
{
 g.reset();g.go(5);g.sleep(g.auto.duration+.1);g.sleep()
 t(18,{drive:1});assert(!g.sol)
 t(8,{drive:1});assert(g.sol&&g.carrier&&g.vel.length()*U>100)
 g.startDescent();assert(!g.entry&&!g.surface)
 g.transit();t(125);assert(!g.sol&&!g.auto)
 console.log('Manual crossing, conserved exit speed, observation restriction and automatic return passed.')
}
{
 function strike(x,speed){
  g.reset()
  g.pos.copy(g.body[1]).addScaledVector(V(x,0,x?13:contactRange).applyQuaternion(g.stationQ),1/U)
  g.q.copy(g.mount);g.vel.copy(port).multiplyScalar(-speed/U)
  t(1)
 }
 strike(0,9);assert(g.sections.E12.area>0&&g.sections.R0.area>0)
 assert(g.stationVelocity.length()>.1&&Math.abs(g.stationSpin-spinRate)<1e-8)
 strike(26,8);assert(g.sections.E0.area>0&&!g.sections.E12&&!g.eva)
 const pressure=g.sections.E0.pressure
 assert(Math.abs(g.stationSpin-spinRate)>.001);t(18)
 assert(g.sections.E0.pressure<pressure&&g.sections.R0.pressure<pressure)
 assert(Object.keys(g.sections).length===2)
 g.go(1);g.sleep(g.auto.duration+.5);assert(g.docked)
 console.log('Localized breaches, hub recoil, off-axis angular momentum, pressure decay and re-docking passed.')
}

{
 // A craft at rest in the turning frame is not on a geodesic of the hole, so it feels a real inward pull.
 const p=V(0,0,29),v=V(),f=frameOf(p,V(0,1,0),.94)
 const circular=p.clone();geoStep(circular,v,f,10)
 assert(Math.abs(circular.length()-29)<1e-4,'circular reference holds its radius')
 const held=V(0,0,29),vh=V(),still={...f,omega:0}
 geoStep(held,vh,still,10)
 assert(held.length()<29&&vh.dot(held)<0,'an inertially held craft is pulled inward')
 const expected=1/(29*29)/492.55**2
 assert(Math.abs(vh.length()/10-expected)<.15*expected,'inward acceleration matches 1/r^2 within the Kerr correction')
 // Clock rate of a circular orbit times the coordinate rate is one.
 for(const r of [isco(.94),8,15,29,60])assert(Math.abs(circularClockRate(r,.94)*orbitRate(r,.94)-1)<1e-9)
 // The tide the stretch is driven by matches the readout.
 for(const r of [1.4,5,29])assert(Math.abs(tidalGPerM(r)-tideEigen(r)*299792458**2/147660000000**2/9.80665)<1e-4*tidalGPerM(r))
 // Miller's orbit runs at the film rate; closer in is faster, rising toward the horizon; farther out is slower.
 assert(Math.abs(timeRate(millerMap,.94)-millerRate)<1e-6)
 const clock=new Flight()
 clock.practice(2)
 for(let i=0;i<60*90&&clock.surface?.phase!=='landed';i++)clock.step(1/60,idle)
 assert.equal(clock.surface.phase,'landed')
 const ship=clock.local,earth=clock.far
 clock.sleep(3600)
 assert.equal(clock.local-ship,3600)
 assert(Math.abs(clock.far-earth-7*365.25*86400)<.001)
 assert.equal(earthTime(clock.far-earth),'7 y 0 d 00 h')
 assert.equal(earthTime(86400),'1 d 00 h')
 assert.equal(localHour(clock.rate),'1 h here = 7.0 y on Earth')
 console.log('Elapsed Earth time at Miller after a ship hour passed.')
 assert(timeRate(6.86,.94)>millerRate&&timeRate(2,.94)>timeRate(6.86,.94)&&timeRate(30,.94)<millerRate)
 for(let r=1.4;r<60;r+=.2)assert(timeRate(r,.94)>=timeRate(r+.2,.94)-1e-9,'monotone '+r)
 assert(Math.abs(timeRate(200,.94)-orbitRate(200,.94))/orbitRate(200,.94)<1e-3)
 // Plunge: spag rises monotonically to 1 and the card waits for it plus the hold.
 const plunge=startPlunge(horizon(.94),.9,.94);let last=0
 for(let i=0;i<2000&&plunge.spag<1;i++){plungeStep(plunge,1/60);assert(plunge.spag>=last);last=plunge.spag}
 assert(plunge.spag===1)
 g.reset();g.go(0,'dive');let sawBefore=false
 for(let i=0;i<60*60&&!g.dead;i++){g.step(1/60,idle);if(g.fall&&g.spag<1)sawBefore=true;assert(!g.dead||g.spag>=1)}
 assert(g.dead&&g.spag===1&&g.lostAt!==null&&g.fall-g.lostAt>=lostHold-1/30&&lostHold>=3.5&&sawBefore)
 // Interrupting the dive leaves a real state: speed below c and controls that move the craft.
 g.reset();g.go(0,'dive');t(11,{drive:1});assert(g.auto)
 g.interrupt()
 t(.5,{drive:1});assert(!g.auto&&g.speed<299792.458&&g.speed>0&&g.r>horizon(g.spin))
 const rr=g.r;t(1);assert(g.r!==rr)
 // Spawn: the hole is centered in the windscreen.
 g.reset();t(60)
 const fwd=V(0,0,-1).applyQuaternion(g.q.clone().multiply(euler(-cockpitPitch,0,0))),toHole=g.pos.clone().negate().normalize()
 assert(Math.acos(Math.min(1,fwd.dot(toHole)))<Math.PI/180,'hole within one degree of cockpit forward')
 console.log('Hover pull, clock rates, tide, Miller rate, spaghettification timing, dive handoff and spawn centering passed.')
}
import lines from './dialogue.json'
{
 g.reset();g.viewAs(1);g.seatChange(false);t(1.5)
 const checkNear=()=>{
  const b=g.tars,start=[b.x,b.y,b.z,b.stride]
  assert(withinReach(g));assert.equal(callTars(g),'ready');t(1)
  assert.deepEqual([b.x,b.y,b.z,b.stride],start)
  assert(!b.moving)
 }
 checkNear()
 assert(Math.abs(Math.cos(g.tars.yaw-Math.atan2(-g.tars.x,g.walkPos.z-g.tars.z))-1)<1e-6)
 g.walkPos.z=6.9;assert(!withinReach(g));assert.equal(callTars(g),'walk');t(5)
 assert(g.tars.z>=4.9&&g.tars.z<5.1)
 checkNear()
 g.yaw=0
 for(const drive of [1,-1]){
  const b=g.tars,p=g.walkPos
  for(let i=0;i<110;i++){
   g.step(.05,{...idle,drive,side:.5,boost:drive===1})
   assert(Math.hypot(p.x-b.x,p.z-b.z)>=crewClearance-1e-8)
   const half=(robotSize.width*Math.abs(Math.cos(b.yaw))+robotSize.depth*Math.abs(Math.sin(b.yaw)))/2
   assert(Math.abs(b.x)+half<.651)
  }
  assert(drive===1?p.z<=.89:p.z>7.5,'Pass TARS in both directions')
 }
 g.reset();g.go(1);g.sleep();g.sleep(5000);g.board();g.teleport(12)
 g.walkPos.z=receiver-.4;g.tars.x=0;g.tars.z=rangerFace-.7
 checkNear()
 g.walkPos.z=1
 assert.equal(callTars(g),'walk');t(9)
 assert(g.tars.zone==='float'&&Math.abs(g.tars.z-g.walkPos.z)<=2)
 checkNear()
 g.teleport(2);assert.equal(callTars(g),'walk');t(26)
 assert(g.tars.zone==='ring'&&Math.abs(g.tars.x-2*bay)<=2)
 checkNear()
 g.called=false;t(35)
 assert(g.tars.zone==='ranger'&&Math.abs(g.tars.x-1.055)<.01)
 // Stand across the ring seam as well as in a straight section of the deck.
 for(const start of [2*bay,11.5*bay-.72])for(const direction of [1,-1]){
  const from=start+(direction===1?0:1.44),to=start+(direction===1?1.44:0)
  toStation(from,eyeHeight,.5,g.walkPos)
  const b=g.tars
  Object.assign(b,{zone:'ring',x:to>=11.5*bay?to-12*bay:to,z:.5,y:0,wait:true})
  g.called=true
  for(let i=0;i<30;i++)g.walkStation(V(direction,0,0),1/60,{boost:true})
  const {u,w}=toPlan(g.walkPos)
  const gap=Math.hypot(u-b.x-12*bay*Math.round((u-b.x)/(12*bay)),w-b.z)
  assert(gap>=crewClearance-1e-8&&gap<crewClearance+.01,'Stop within reach of TARS on the ring')
 }
 console.log('Two-way Ranger aisle and Endurance crew clearance passed.')
 g.practice(4);t(31);surfaceAct(g,'exit');t(4);t(12,{drive:1});t(6)
 const s=g.surface
 assert.equal(callTars(g),'walk');t(15)
 assert(Math.hypot(s.bot.x-s.x,s.bot.z-s.z)<=2)
 s.heading+=Math.PI
 const before=s.bot.clone(),stride=s.stride
 assert.equal(callTars(g),'ready');t(1.5)
 assert(before.distanceTo(s.bot)<1e-7&&s.stride-stride<1e-7)
 assert(Math.cos(s.heading-Math.atan2(s.x-s.bot.x,s.z-s.bot.z))>.999)
 for(const [x,z,bx,bz] of [[0,-10.65,10,1],[2,8.75,10,1],[2,8.75,-10,1],[0,12,0,5]]){
  const p=onHull(s,x,z);s.x=p.x;s.z=p.z
  s.bot.copy(onHull(s,bx,bz));s.leaving=bz===5
  assert.equal(callTars(g),'walk');t(15)
  assert(Math.hypot(s.bot.x-s.x,s.bot.z-s.z)<=2&&s.order==='hold')
 }
 s.closing=true;assert.equal(callTars(g),'back');t(10)
 assert(s.crewInside&&s.returning&&!s.path.length)
 console.log('TARS approach, close acknowledgment, facing and return on both ships and surface passed.')
}
import {pick,fits,toneOf,talkOrder} from './lines'
import {chatter,dilation} from './chatter'
import {audio} from './sound'
{
 const voice=audio()
 const ship=new Flight(k=>{if(reportable(ship,k))voice.say(k,true)})
 for(const [id,planet] of [[2,'Miller’s Planet'],[3,'Mann’s Planet'],[4,'Edmunds’ Planet']]){
  for(const route of ['fly','solo']){
   ship.reset();ship.go(id,route);ship.sleepToArrival()
   assert.equal(voice.caption,'We have arrived at '+planet+'. Would you like me to land for you?')
   const clip=lines[voice.captionKey][0]
   assert(clip.dur>3&&!clip.start)
   if(route==='fly')ship.entryOffer=0
   else ship.startDescent()
   voice.update(ship)
   assert.equal(voice.caption,'')
   assert.equal(voice.captionKey,null)
  }
 }
 ship.reset();ship.lock();ship.board();ship.helm()
 for(let i=0;i<600&&!ship.spinRisk;i++)ship.step(1/60,{z:-1})
 assert.equal(voice.captionKey,'spinHigh')
 assert.equal(voice.caption,'Endurance is spinning too fast. Please slow down to prevent structural failure.')
 assert.equal(lines.spinHigh[0].id,'spin_high')
 for(let i=0;i<600&&ship.spinRisk;i++)ship.step(1/60,{z:1})
 voice.update(ship)
 assert.equal(voice.caption,'')
 console.log('Spoken arrival questions on six routes, dismissals and Endurance overspeed warning passed.')
}
import {crewSounds} from './footsteps'
{
 const bank=readFileSync('assets/footsteps.bin')
 const frames=8640
 assert.equal(bank.length,24*frames*2)
 const samples=new Int16Array(bank.buffer,bank.byteOffset,bank.length/2)
 const takes=[]
 for(let i=0;i<24;i++){
  const clip=samples.subarray(i*frames,(i+1)*frames)
  const peak=Math.max(...clip.map(Math.abs))
  assert(peak>4000&&peak<32000&&clip[0]===0&&clip.at(-1)===0)
  assert(clip.subarray(0,480).some(v=>Math.abs(v)>500),'Footstep attack must be within 20 ms of contact')
  assert(!takes.some(a=>a.every((v,n)=>v===clip[n])),'Use distinct recordings for the two feet')
  takes.push(clip)
 }
 console.log('Recorded footsteps for six surfaces, unique takes and onset within 20 ms passed.')
}
{
 const clips=[],sides=[]
 const context={
  currentTime:0,state:'running',
  createStereoPanner:()=>({pan:{},connect(){}}),
  createBuffer(channels,length,rate){
   assert.equal(channels,1);assert.equal(rate,24000)
   const data=new Float32Array(length)
   clips.push(data)
   return {getChannelData:()=>data}
  },
  createBufferSource:()=>({playbackRate:{},connect(bus){sides.push(bus.pan.value)},start(){assert(this.buffer)}})
 }
 const play=crewSounds(context,{})
 const sounds=['deck','run','cabin','rush','grip','up','down','land']
 for(const type of sounds)for(let i=0;i<20;i++){
  play(type);play(type)
  context.currentTime+=.25
 }
 assert.equal(sides.length,160,'Skip stacked contacts in the same frame')
 assert(sides.every((x,i)=>i%2?x>0:x<0))
 assert.equal(clips.length,16,'Two reusable samples per sound')
 context.state='suspended';play('run');assert.equal(sides.length,160)
 for(const data of clips){
  const peak=Math.max(...data.map(Math.abs))
  assert(peak>.08&&peak<1&&data[0]===0&&data.at(-1)===0,'Audible contact with quiet endpoints and headroom')
 }
 console.log('Crew audio sample peaks, stereo alternation and reuse passed.',clips.reduce((n,a)=>n+a.byteLength,0),'bytes')
}
import {existsSync,readdirSync} from 'node:fs'
{
 // Every key said anywhere has lines, every line has both audio files, and no line strays outside the film.
 const said=new Set()
 for(const f of readdirSync('src').filter(f=>f.endsWith('.js')&&f!=='checks.js')){
  const s=readFileSync('src/'+f,'utf8')
  for(const m of s.matchAll(/\b(?:say|warn|respond|report)\(\s*'([a-zA-Z0-9]+)'/g))said.add(m[1])
 }
 for(const k of said)assert(lines[k]?.length,'no lines for '+k)
 for(const [k,list] of Object.entries(lines))for(const e of list){
  assert(existsSync('assets/voice/'+e.id+'.webm')&&existsSync('assets/voice/'+e.id+'.m4a'),'audio for '+e.id)
  assert(!/repositor|\bgit|\bissues?\b|\bcommit|\bfeed\b|station/i.test(e.text),'off-film line '+e.id)
  assert(e.dur>0&&typeof e.text==='string'&&e.text.length>1,k)
 }
 // Each tone selects the same literal report every time, with an untagged fallback.
 for(const h of [20,80])for(const o of [20,80]){
  const tone=toneOf({humor:h,honesty:o})
  for(const [k,list] of Object.entries(lines)){
   const selected=pick(list,tone)
   assert(selected&&fits(selected,tone)&&list.some(e=>!e.tone),k)
   assert.equal(pick(list,tone),selected)
  }
 }
 const order=talkOrder(lines),seen=new Set(order.map(t=>t.key+(t.id||'')))
 assert.equal(seen.size,order.length)
 assert.deepEqual(talkOrder(lines),order)
 assert.deepEqual(order.map(t=>t.id||t.key),['ready','help','guide','e_02','e_16','first','second','third'])
 assert(!/on course, on schedule|best behavior|wake you on approach|ap_mid_|"poke\d+"/i.test(JSON.stringify(lines)))
 // Routine flight and walking past TARS must stay quiet, even on a long autopilot leg.
 let now=0
 const heard=[],h=new Flight(k=>heard.push(k))
 h.chat=chatter(h,()=>now)
 const tick=(sec,c={})=>{for(let i=0;i<sec*10;i++){now+=.1;h.chat.step(.1,c)}}
 tick(600)
 h.walk=true;h.walkPos.set(h.tars.x,0,h.tars.z);tick(120);h.walk=false
 tick(1,{x:1});h.q.identity();tick(10)
 tick(5,{drive:1,boost:true});tick(10)
 h.auto={duration:90,elapsed:46};tick(120)
 for(const k of ['idle','walkby','turn','boost','boostoff','cruise','first','fourth','talk'])assert(!reportable(h,k),k)
 assert.deepEqual(heard,[])
 h.auto=null;tick(25,{drive:1,boost:true});tick(5)
 assert.deepEqual(heard,[])
 for(const k of ['boostfuel','fuel','empty'])assert(!reportable(h,k))
 h.setFuelMode(true);tick(25,{drive:1,boost:true});tick(5)
 assert.deepEqual(heard,[])
 h.r=1;tick(10)
 assert.deepEqual(heard,['noreturn'])
 // A changing port alignment as we drift out must not trigger instructions to dock.
 h.reset();heard.length=0
 Object.assign(h,{range:35,closing:-1,offset:1,alignment:12});tick(5)
 h.offset=h.alignment=0;tick(5)
 assert.deepEqual(heard,[])
 h.closing=1;h.offset=1;tick(5);h.offset=0;tick(5)
 assert.deepEqual(heard,['aligned'])
 const voice=audio()
 for(let i=0;i<2;i++){
  voice.say('undock',true);assert.equal(voice.caption,'Undocking. Clamps released.')
 }
 for(const {key,id} of order){
  const requested=id?lines[key].find(e=>e.id===id):lines[key][0]
  voice.say(key,false,id);assert.equal(voice.caption,requested.text)
 }
 voice.say('transfer',true)
 assert.equal(voice.caption,'Transfer burn started.')
 assert.equal(lines.transfer[0].dur,1.455)
 for(const k of ['idle','walkby','cruise','poke3','humor75','honesty90','lie']){
  voice.say(k,true);assert.equal(voice.caption,'Transfer burn started.')
 }
 // Dilation calls: once per decade crossed, with no chatter while hovering on a boundary.
 const st={},calls=[]
 for(const r of [5,50,120,99,101,98,102,1500,900,1100,80,40])calls.push(dilation(st,r))
 assert.deepEqual(calls.filter(Boolean),['faster','faster','faster','slower'])
 console.log('TARS quiet flight and cabin, requested speech, consistent callouts, warnings, tone and audio files passed.')
}
{
 // The end of a burn is a physical cutoff, including the first coast tick.
 // A changing orientation must not steer an unpowered velocity vector.
 const quietCoast=(ship,ticks,c=idle)=>{
  const fuel=ship.fuel,velocity=ship.vel.clone(),origin=ship.pos.clone()
  for(let i=0;i<ticks;i++){
   ship.step(1/60,c)
   assert.equal(ship.thrust,0)
   assert.equal(exhaust(ship),0)
   assert.equal(ship.translation.lengthSq(),0)
   assert.equal(ship.fuel,fuel)
   assert(ship.vel.equals(velocity))
  }
  assert(ship.pos.distanceTo(origin.addScaledVector(velocity,ticks/60))*U<1e-6)
 }
 const ship=new Flight()
 ship.setFuelMode(true)
 ship.go(1)
 const a=ship.auto,leg=a.legs.find(l=>l.label==='Coasting')
 assert(leg.seconds>3)
 ship.sleep(leg.time)
 assert(Math.abs(ship.vel.length()-speedLimit)<1e-9)
 assert.equal(ship.thrust,0)
 quietCoast(ship,180)
 assert.equal(a.stage,'Coasting')
 ship.sleep(a.cruise.flipStart-a.elapsed)
 assert(Math.abs(ship.range-contactRange-100)<.01)
 ship.sleep(120);assert(ship.docked)
 ship.undock()
 for(let i=0;i<60;i++)ship.step(1/60,{drive:1})
 assert(ship.vel.length()*U>4&&ship.thrust>.9)
 quietCoast(ship,90,{y:.4})
 ship.reset()
 for(let i=0;i<600;i++)ship.step(1/60,{drive:1,boost:true})
 assert(Math.abs(ship.vel.length()-speedLimit)<1e-9)
 quietCoast(ship,60,{drive:1,boost:true})
 const boundary=new Flight()
 boundary.pos.copy(boundary.body[1]).addScaledVector(port,3999.8/U)
 boundary.vel.copy(port).multiplyScalar(100/U)
 boundary.step(1/60,{})
 assert(Math.abs(boundary.vel.length()*metresPerM-100)<1e-7)
 boundary.step(1/60,{})
 assert(boundary.speed<80000,'Departure impulse must retain its physical units')
 const beforeBrake=ship.fuel
 ship.step(1/60,{brake:true})
 assert(ship.vel.length()<speedLimit&&ship.fuel<beforeBrake)
 console.log('Coasting at cruise, manual cutoff, conserved velocity, zero fuel use and braking passed.')
}

import {solarPlan,solarPosition} from './solar'
import {planetRotation} from './rotation'
import {timeFactors} from './flight'
{
 const h=new Flight()
 for(let v=1;v<=8;v++){
  h.reset();h.viewAs(v);h.go(3)
  assert.equal(h.view,v===1?1:2)
  assert.equal(h.auto.next.id,3)
 }
 h.reset();h.viewAs(3);h.cycleSpeed()
 const selected=h.travelSpeed
 const origin=h.freePos.clone(),ship=h.pos.clone()
 const rise=V(0,1,0).applyQuaternion(h.freeQ)
 h.step(.1,{ascend:1})
 assert(h.freeMoved&&h.freePos.distanceTo(origin.addScaledVector(rise,.1*selected))<1e-7)
 assert(h.pos.equals(ship)&&h.thrust===0&&Math.abs(h.freeSpeed-selected)<1e-6)
 h.step(.1,{ascend:1,drive:1,side:1})
 assert(Math.abs(h.freePos.distanceTo(origin)-.1*selected)<1e-7,'Diagonal ascent keeps the selected speed')
 h.step(.1,idle);assert.equal(h.freeSpeed,0)
 console.log('Free Cam ascent, diagonal speed, release and ship isolation passed.')
 h.freeFly(.1,{drive:1,boost:true})
 assert(h.freeSpeed>selected)
 h.viewAs(2);h.viewAs(3)
 assert.equal(h.travelSpeed,selected)
 assert.equal(h.freeSpeed,0)
 assert(timeFactors.includes(500))
 for(const factor of timeFactors){
  h.reset();h.go(1);h.warp=factor
  const frames=Math.ceil(h.auto.duration*60/factor)+3
  for(let i=0;i<frames&&h.auto;i++){
   const n=Math.ceil(factor*24/60)
   for(let j=0;j<n&&h.auto;j++)h.step(factor/(60*n),{})
  }
  assert(h.docked,'Missed capture at '+factor+'x')
 }
 h.reset();h.go(5,'cross');h.sleep(h.auto.duration+.1);h.sleep()
 assert.equal(h.auto.type,'passage')
 for(let j=0;j<110*24&&!h.sol;j++)h.step(1/24,{})
 assert(h.sol)
 const angle=h.vel.angleTo(h.pos.clone().sub(h.body[5]))
 assert(angle>.4&&angle<.9,'Oblique arrival')
 for(let j=0;j<110*24&&h.auto;j++)h.step(1/24,{})
 assert(h.carrier&&!h.auto)
 const epoch=Date.UTC(2026,11,13,12)
 for(let i=0;i<8;i++){
  const plan=solarPlan(h,i,epoch)
  assert(plan?.allowed&&plan.meters>0&&plan.duration>0)
  assert(solarPosition(h,i,epoch).distanceTo(plan.center)<1e-8)
  assert(Math.abs(planetRotation(i,epoch).length()-1)<1e-8)
 }
 h.viewAs(5);h.setFuelMode(true)
 const tank=h.endFuel
 h.flySolar(2)
 assert.equal(h.view,2)
 const endCost=h.auto.cost
 h.sleep()
 assert.equal(h.solarBody,2);assert(Math.abs(tank-h.endFuel-endCost)<1e-7)
 h.ranger();h.undock();h.viewAs(1)
 const initial=h.fuel,held=h.endFuel
 h.flySolar(3)
 assert(!h.auto.boost&&h.view===1)
 h.sleep(20);h.interrupt();h.resume();assert.equal(h.auto.destination,3)
 h.sleep();assert(h.fuel<initial&&h.endFuel===held&&h.solarBody===3)
 h.go(1);assert.equal(h.auto.destination,9);h.sleep()
 assert(h.auto.legs);h.sleep(h.auto.duration+.1);assert.equal(h.dockCountdown,10)
 h.acceptDock();h.sleep(5000);assert(h.docked)
 h.transit();if(h.auto.curve)h.sleep()
 for(let j=0;j<125*24&&h.auto;j++)h.step(1/24,{})
 assert(!h.sol&&!h.auto)
 console.log('Course views, all warp rates, angled passage, Solar System flights, fuel, redocking and return passed.')
}

{
 const bot=new Scene(),point=V()
 const fit=new Flight()
 assert(fit.canDock)
 fit.go(1,'dock')
 assert(fit.auto?.legs&&!fit.canDock&&fit.canSleep)
 fit.sleepToArrival()
 assert(fit.linked&&!fit.canDock)
 fit.practice(4)
 assert(!fit.canDock)
 let widest=0
 for(const back of [false,true]){
  let seal=[]
  for(const station of [false,true]){
   for(let i=0;i<=200;i++){
    const z=(station?receiver:rangerFace)*i/200
    if(!station&&z<4)continue
    placeShipRobot(bot,{zone:station?'float':'ranger',x:0,y:0,z,yaw:station===back?0:Math.PI},true)
    bot.updateMatrix()
    let k=0
    for(const x of [-1,1])for(const y of [0,robotSize.height])for(const d of [-1,1]){
     point.set(x*robotSize.width/2,y,d*(robotSize.depth/2+.002)).applyMatrix4(bot.matrix)
     if(!station){
      assert(Math.abs(point.x)<.69&&point.y>=-1e-8&&point.y<bayHeight,'Robot must clear the handrails, deck and roof')
      point.set(-point.y-deckY,-point.x,contactRange-point.z)
     }
     if(point.z>=hub.front-.01&&point.z<=contactRange-transom+.25)
      widest=Math.max(widest,Math.hypot(point.x,point.y))
     if(i===200){
      if(station)assert(seal[k++].distanceTo(point)<1e-7,'No jump at the pressure seal')
      else seal.push(point.clone())
     }
    }
   }
  }
 }
 assert(widest<hub.throat)
 console.log('Direct docking and two-way robot transfer passed. Minimum collar clearance in meters',(hub.throat-widest).toFixed(3))
 // Calling from the hub can leave TARS folded on either side of the seal.
 // Walk through from both ends without changing his order or the camera.
 for(const toHub of [false,true])for(const start of [landing,3.2,3.6,4.1,4.9]){
  const h=new Flight()
  h.lock();h.board();h.teleport(12)
  for(let i=0;i<60;i++)h.step(.05,idle)
  const p=h.walkPos,b=h.tars
  p.z=start
  assert.equal(callTars(h),'walk')
  for(let i=0;i<240;i++)h.step(.05,idle)
  assert(b.wait&&withinReach(h))
  if(toHub){h.teleportToRanger();h.yaw=0}
  let crossings=0
  for(let i=0;i<220;i++){
   const before=h.inRanger
   h.step(.05,{...idle,drive:-1,boost:true})
   if(h.inRanger!==before)crossings++
   const z=h.inRanger?p.z:contactRange-p.z,x=h.inRanger?p.x:-p.y
   const botZ=b.zone==='ranger'?b.z:contactRange-b.z
   assert(Math.hypot(z-botZ,x-b.x)>=crewClearance-1e-8)
  }
  assert.equal(crossings,1)
  assert(toHub?!h.inRanger&&Math.abs(p.z-landing)<.01:h.inRanger&&p.z<.9)
 }
 console.log('Single-file collar crossings with TARS on either side of the seal passed.')
}
import {hoverPower} from './poweredFlight'
for(const id of [2,3,4]){
 const h=new Flight(),step=(n,c={})=>{for(let i=0;i<n;i++)h.step(1/60,c)}
 h.practice(id);step(2100)
 const s=h.surface,mark=hoverPower(h)
 assert(Math.abs(mark-gravity[id]/(gravity[id]+17))<.001)
 step(50,{liftSetting:mark*.8})
 assert(s.phase==='landed'&&Math.abs(h.liftPower-mark*.8)<1e-8)
 step(150,{drive:.35,liftSetting:.72})
 assert(s.h>10&&s.sink<0&&h.liftPower===.72&&h.thrust===.35&&hoverPower(h)<mark)
 step(30,{drive:.35,liftSetting:0})
 assert(h.liftPower===0&&h.thrust===.35)
 // At zero incidence there is no wing lift, even above the former trim speed.
 Object.assign(s,{h:650,sink:0,pitch:0,yaw:0,bank:0,vz:-110,vx:0})
 step(1,{lift:1})
 assert(s.sink>0&&s.support===0&&!h.liftPower)
 step(90)
 assert(s.h<645&&s.sink>4&&s.vz<0&&s.vz>-110&&h.thrust===0)
 step(45,{liftSetting:.7,drive:.2})
 h.realisticFuel=true;h.fuel=0
 step(1,{liftSetting:1,drive:1})
 assert(!h.liftJet&&h.liftPower===0&&h.thrust===0)
 h.practice(id,true)
 const f=h.localFrame()
 h.pos.copy(h.body[id]).addScaledVector(f.normal,f.radius+1810/f.scale)
 h.vel.copy(f.normal).multiplyScalar(-20/f.scale)
 step(14,{liftSetting:.25,drive:.35})
 assert(h.thrust>0&&h.thrust<=.35)
 step(1,{liftSetting:.25})
 assert(h.entry&&hoverPower(h)<mark&&h.liftPower===.25&&h.thrust===0)
 step(30,{liftSetting:.25})
 assert(h.surface?.free&&h.liftPower===.25)
 step(10,{liftSetting:0})
 assert(!h.liftJet&&h.liftPower===0&&h.surface.sink>0)
}
console.log('Fractional main and lift, local hover markers, unpowered glide, fuel cut and atmospheric handoff passed.')

import {landingGear} from './gear'
import {cabin as rangerCabin} from './cabin'
import {walker} from './sable'
import {hullCeiling} from './hullfit'
import {Matrix4} from 'three'
{
 const aft=readFileSync('assets/ship.bin')
 const ceiling=hullCeiling(rangerHull(new Float32Array(aft.buffer,aft.byteOffset,aft.byteLength/4)))
 const load=globalThis.fetch
 globalThis.fetch=async url=>{
  assert.equal(url,'assets/columns.bin')
  return new Response(readFileSync(url))
 }
 try{
  const interior=rangerCabin(new Scene(),{array(){}})
  const unit=walker(new Scene())
  // Wait for the supplied column meshes to attach before measuring any poses.
  setImmediate(()=>{
   const {bot}=unit,bounds=new Box3()
   const measure=()=>{bot.updateMatrixWorld(true);return bounds.setFromObject(bot,true)}
   const size=measure().getSize(V())
   assert.equal(robotSize.height,2)
   assert(Math.abs(size.x-robotSize.width)<.001&&Math.abs(size.y-robotSize.height)<1e-6&&Math.abs(size.z-robotSize.depth)<.001)
   let clearance=Infinity
   for(const x of [0,1.055,.49])for(let i=0;i<32;i++){
    const z=x>1?2.754:2.94+i*4/31,yielding=x===.49
    placeShipRobot(bot,{zone:'ranger',x,z,yaw:yielding?-Math.PI/2:Math.PI,yielding},false)
    unit.pose(i*Math.PI/16,yielding?0:1,0,1)
    measure()
    assert(bounds.min.y>=robotDeckRise-.0001)
    clearance=Math.min(clearance,bayHeight-bounds.max.y)
   }
   assert(clearance>.01,'Moving columns clear the interior header')
   console.log('Full-size TARS and moving columns passed. Height (m) and minimum header gap (mm)',size.y.toFixed(3),Math.floor(clearance*1000))
  })
  interior.fit(ceiling)
  const {room,bot,rear}=interior
  assert(bot.parent===room&&rear.parent===room)
  let trimmed=0
  room.traverse(o=>{if(o.material?.customProgramCacheKey?.().endsWith('|hullfit'))trimmed++})
  assert(trimmed>0)
  for(const node of [bot,rear])node.traverse(o=>assert(!o.material?.customProgramCacheKey?.().endsWith('|hullfit')))
  console.log('Assembled cabin fitting, aft pressure door and free-standing TARS passed.')
 }finally{globalThis.fetch=load}
 const body=new Scene(),travel=landingGear({body,ceiling}),rig=body.getObjectByName('Landing gear')
 const pads=rig.getObjectByName('Ranger skids'),upper=rig.getObjectByName('Upper forks'),lower=rig.getObjectByName('Lower forks')
 const m=new Matrix4(),a=V(),b=V(),c=V(),p=V()
 let moving=Infinity,fixed=Infinity
 for(let step=0;step<=40;step++){
  const t=step/40,floor=-1.24-gearDrop(t),feet=[Infinity,Infinity,Infinity,Infinity]
  const flat={id:4,shipX:0,shipZ:0,pitch:0,yaw:0,bank:0,gearHeight:gearDrop(t)}
  assert(Math.abs(contactFloor(flat))<1e-6,'No ground offset on the flat landing field')
  travel(t);body.updateMatrixWorld()
  assert(rig.visible&&pads.visible&&upper.visible&&lower.visible)
  for(let i=0;i<8;i++){
   upper.getMatrixAt(i,m);a.set(0,-.315,0).applyMatrix4(m)
   lower.getMatrixAt(i,m);b.set(0,.315,0).applyMatrix4(m)
   assert(a.distanceTo(b)<1e-6,'Both forks must share the same knee pin')
  }
  rig.traverseVisible(mesh=>{
   if(!mesh.isMesh)return
   const stationary=mesh.parent===rig&&!mesh.isInstancedMesh
   if(stationary&&step)return
   const pos=mesh.geometry.attributes.position
   for(let k=0;k<(mesh.isInstancedMesh?mesh.count:1);k++){
    if(mesh.isInstancedMesh){mesh.getMatrixAt(k,m);m.premultiply(mesh.matrixWorld)}
    else m.copy(mesh.matrixWorld)
    assert(Math.abs(m.determinant()-1)<1e-6,'Landing gear remains rigid')
    for(let i=0;i<pos.count;i++){
     p.fromBufferAttribute(pos,i).applyMatrix4(m)
     assert(p.y>=floor-1e-6&&Math.abs(p.x)>2.38,'Keep the ground and center hatch clear')
     if(mesh.parent===pads){
      const index=(p.x<0?2:0)+(p.z<0?1:0)
      feet[index]=Math.min(feet[index],p.y)
     }
     if(!stationary)moving=Math.min(moving,ceiling.under(p.x,p.z)-p.y)
     else if(i%3===2){
      a.fromBufferAttribute(pos,i-2);b.fromBufferAttribute(pos,i-1);c.copy(p)
      for(let j=0;j<=16;j++)for(let n=0;n<=16-j;n++){
       p.copy(a).multiplyScalar((16-j-n)/16).addScaledVector(b,j/16).addScaledVector(c,n/16)
       fixed=Math.min(fixed,ceiling.under(p.x,p.z)-p.y)
      }
     }
    }
   }
  })
  assert(feet.every(y=>Math.abs(y-floor)<1e-6))
 }
 assert(gearDrop(0)===0&&gearDrop(1)===.32&&moving>.05&&fixed>0)
 console.log('Four rigid skids and eight folding knees at 41 travel positions passed. Minimum moving and fixed hull gaps (mm):',Math.floor(moving*1000),Math.floor(fixed*1000))
}
