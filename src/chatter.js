import {isco} from './render'
// When TARS speaks unprompted. Every ambient line passes one gate: a minimum gap since any line, plus a
// per-key cooldown. Warnings are urgent and skip the gap. The clock is wall time in play and injectable in tests.
export const GAP=8
export const URGENT=new Set(['warn','deep','isco','noreturn','fall','stress','fast','fail','backnow','wave','missed','hotentry'])
export const IDLE_FIRST=90,IDLE_MIN=90,IDLE_SPAN=60,WALKBY_NEAR=1.6,WALKBY_COOL=45,TURN_DEG=30,TURN_COOL=60
const HOME={x:1.055,z:2.754}
export const NEAR_RANGE=4000,NEAR_REARM=6000,BOOST_OFF_MIN=3,BOOST_FUEL=10,CRUISE_MIN=20
// Retrograde photon orbit is outside this; the prograde one is where an outbound ray from a circular orbit still escapes.
export const photon=a=>2*(1+Math.cos(2/3*Math.acos(-Math.max(-1,Math.min(1,a)))))
// Radii of the descent calls, outermost first.
export const bands=a=>[['deep',3*isco(a)],['isco',isco(a)],['noreturn',photon(a)]]
// Time dilation by decades with hysteresis: a new decade is committed only when the rate is clearly past the boundary.
export const DECADE_MARGIN=.06
export function dilation(state,rate){
 if(!(rate>0))return null
 const x=Math.log10(rate)
 if(state.decade==null){state.decade=Math.floor(x);return null}
 if(x>state.decade+1+DECADE_MARGIN){state.decade=Math.floor(x-DECADE_MARGIN);return 'faster'}
 if(x<state.decade-DECADE_MARGIN){state.decade=Math.floor(x+DECADE_MARGIN);return 'slower'}
 return null
}
export function chatter(g,clock=()=>performance.now()/1000,rand=Math.random){
 const c={clock,rand,last:-1e9,cool:{}}
 const fresh=()=>Object.assign(c,{last:clock(),stepAt:clock(),inputAt:clock(),idleWait:IDLE_FIRST,cool:{},quiet:true,
  turning:null,cruiseFor:null,cruised:false,boostAt:-1,boostFuel:false,decade:null,descent:null,nearArmed:false,docking:{},hold:{}})
 // Any spoken line counts as activity.
 c.mark=()=>{c.last=clock()}
 // Gate and speak one ambient line.
 c.say=(k,o={})=>{
  const now=clock(),gap=o.urgent||URGENT.has(k)?0:o.gap??GAP
  if(now-c.last<gap)return false
  if(o.cool&&now-(c.cool[k]??-1e9)<o.cool)return false
  c.cool[k]=now
  g.say(k)
  return true
 }
 c.reset=()=>{fresh()}
 function flying(){
  return !g.surface&&!g.entry&&!g.fall&&!g.docked&&!g.seal&&!g.eva&&!g.dead&&!g.walk&&!g.aboardWalk&&g.view!==3&&
   !(g.sol===g.stationSol&&!g.carrier&&g.range<500)
 }
 c.step=(dt,input={})=>{
  const now=clock()
  // A pause or a menu stops stepping; coming back counts as activity.
  if(now-c.stepAt>2)c.inputAt=now
  c.stepAt=now
  const {x=0,y=0,z=0,drive=0,boost=false,brake=false,lift=0,strafe=0,side=0}=input
  const active=!!(x||y||z||drive||brake||lift||strafe||side)
  if(active)c.inputAt=now
  // idle: quiet for a while in orbit or cruising
  const quietFor=now-Math.max(c.last,c.inputAt)
  if(flying()&&!g.sol&&quietFor>=c.idleWait&&c.say('idle',{gap:0})){
   c.idleWait=IDLE_MIN+rand()*IDLE_SPAN
  }
  // walkby: the player walks within reach of TARS in the Ranger cabin
  if(g.walk&&g.inRanger&&!g.eva&&!g.surface?.out&&!g.called&&(!g.tars?.zone||g.tars.zone==='ranger')){
   const bot=g.tars||HOME
   if(Math.hypot(g.walkPos.x-bot.x,g.walkPos.z-bot.z)<WALKBY_NEAR)c.say('walkby',{cool:WALKBY_COOL})
  }
  // boost: engaged, released after a real burn, held long enough to worry about propellant
  const boosting=!!(boost&&drive&&flying()&&!g.auto&&g.engine==='ready')
  if(boosting){
   if(c.boostAt<0){c.boostAt=now;c.boostFuel=false;c.say('boost',{gap:3})}
   else if(!c.boostFuel&&now-c.boostAt>BOOST_FUEL){c.boostFuel=true;c.say('boostfuel',{gap:3})}
  }else if(c.boostAt>=0){
   if(now-c.boostAt>=BOOST_OFF_MIN)c.say('boostoff',{gap:3})
   c.boostAt=-1
  }
  // turn: a manual attitude change of more than 30 degrees that has settled
  if(flying()&&!g.auto){
   if((x||y||z)&&!c.turning)c.turning=g.q.clone()
   if(c.turning&&!(x||y||z)&&g.omega.length()<.003){
    const angle=c.turning.angleTo(g.q)*180/Math.PI
    c.turning=null
    if(angle>TURN_DEG)c.say('turn',{cool:TURN_COOL})
   }
  }else c.turning=null
  // faster and slower: the dilation factor crosses a power of ten
  if(!g.sol&&!g.surface){
   const k=dilation(c,g.rate)
   if(k)c.say(k,{gap:3})
  }else c.decade=null
  // near: flying toward Endurance by hand
  if(g.range!=null&&g.sol===g.stationSol&&!g.carrier&&!g.docked){
   if(g.range>NEAR_REARM)c.nearArmed=true
   else if(c.nearArmed&&g.range<NEAR_RANGE){
    c.nearArmed=false
    if(!g.auto&&g.closing>0&&flying())c.say('near',{gap:3})
   }
  }
  // descent calls: deep, isco, noreturn once each, recover after climbing back out
  if(!g.sol&&!g.surface&&!g.fall&&!g.docked&&!g.carrier){
   const list=bands(g.spin),r=g.r,s=c.descent||(c.descent={done:[],outer:0})
   if(r<list[0][1]){
    let deepest=-1
    list.forEach(([k,rad],i)=>{if(r<rad&&!s.done.includes(k)){s.done.push(k);deepest=i;s.outer=Math.max(s.outer,rad)}})
    if(deepest>=0)c.say(list[deepest][0],{urgent:true})
   }else if(s.done.length&&r>s.outer*1.04){
    c.say('recover',{gap:2});c.descent=null
   }
  }else if(g.fall)c.descent=null
  // cruise: halfway through an autopilot leg
  const a=g.auto
  if(a&&!a.world&&!['tour','dive','passage'].includes(a.type)){
   let start=0,span=a.duration
   const leg=a.legs?.find(l=>l.time+l.seconds>a.elapsed+1e-8)
   if(leg){start=leg.time;span=leg.seconds}
   const id=leg||a
   if(c.cruiseFor!==id){c.cruiseFor=id;c.cruised=false}
   if(!c.cruised&&span>CRUISE_MIN&&a.elapsed>=start+span/2){c.cruised=true;c.say('cruise',{gap:3})}
  }else c.cruiseFor=null
  // docking guidance: called when a tolerance is met after having been missed
  if(!g.auto&&!g.carrier&&!g.entry&&g.sol===g.stationSol&&g.range<125){
   const k=c.docking
   const lined=g.offset<.22&&g.alignment<4,rolled=g.phase<6&&g.spinError<2
   if(!lined)k.lostLine=true
   else if(k.lostLine&&!k.aligned){k.aligned=true;c.say('aligned',{gap:3})}
   if(!rolled)k.lostRoll=true
   else if(k.lostRoll&&!k.spinok){k.spinok=true;c.say('spinok',{gap:3})}
  }else if(!(g.range<150))c.docking={}
 }
 fresh()
 return c
}
