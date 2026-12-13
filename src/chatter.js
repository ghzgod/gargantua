import {isco} from './render'
// Automatic callouts require a change in flight conditions. Hazards bypass the usual gap.
export const NEAR_RANGE=4000,NEAR_REARM=6000,BOOST_FUEL=10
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
export function chatter(g,clock=()=>performance.now()/1000){
 const c={}
 c.reset=()=>Object.assign(c,{last:clock(),boostFor:0,decade:null,descent:null,nearArmed:false,docking:{}})
 c.mark=()=>{c.last=clock()}
 function report(k,gap=3){if(clock()-c.last>=gap)g.say(k)}
 function flying(){
  return !g.surface&&!g.entry&&!g.fall&&!g.docked&&!g.seal&&!g.eva&&!g.dead&&!g.walk&&!g.aboardWalk&&g.view!==3&&
   !(g.sol===g.stationSol&&!g.carrier&&g.range<500)
 }
 c.step=(dt,{drive,boost}={})=>{
  // Warn once per sustained burn. Paused time does not consume propellant.
  if(g.realisticFuel&&boost&&drive&&flying()&&!g.auto&&g.engine==='ready'){
   const previous=c.boostFor
   c.boostFor+=dt
   if(previous<BOOST_FUEL&&c.boostFor>=BOOST_FUEL)report('boostfuel')
  }else c.boostFor=0
  // faster and slower: the dilation factor crosses a power of ten
  if(!g.sol&&!g.surface){
   const k=dilation(c,g.rate)
   if(k)report(k)
  }else c.decade=null
  // near: flying toward Endurance by hand
  if(g.range!=null&&g.sol===g.stationSol&&!g.carrier&&!g.docked){
   if(g.range>NEAR_REARM)c.nearArmed=true
   else if(c.nearArmed&&g.range<NEAR_RANGE){
    c.nearArmed=false
    if(!g.auto&&g.closing>0&&flying())report('near')
   }
  }
  // descent calls: deep, isco, noreturn once each, recover after climbing back out
  if(!g.sol&&!g.surface&&!g.fall&&!g.docked&&!g.carrier){
   const list=bands(g.spin),r=g.r,s=c.descent||(c.descent={done:[],outer:0})
   if(r<list[0][1]){
    let deepest=-1
    list.forEach(([k,rad],i)=>{if(r<rad&&!s.done.includes(k)){s.done.push(k);deepest=i;s.outer=Math.max(s.outer,rad)}})
    if(deepest>=0)g.say(list[deepest][0])
   }else if(s.done.length&&r>s.outer*1.04){
    report('recover',2);c.descent=null
   }
  }else if(g.fall)c.descent=null
  // docking guidance: called when a tolerance is met after having been missed
  if(!g.auto&&!g.carrier&&!g.entry&&!g.docked&&!g.seal&&g.sol===g.stationSol&&g.range<125&&g.closing>0){
   const k=c.docking
   const lined=g.offset<.22&&g.alignment<4,rolled=g.phase<6&&g.spinError<2
   if(!lined)k.lostLine=true
   else if(k.lostLine&&!k.aligned){k.aligned=true;report('aligned')}
   if(!rolled)k.lostRoll=true
   else if(k.lostRoll&&!k.spinok){k.spinok=true;report('spinok')}
  }else if(!(g.range<150))c.docking={}
 }
 c.reset()
 return c
}
