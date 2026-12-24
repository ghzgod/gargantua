import {clamp} from './render'
import {airlockReady} from './airlock'
export function engineLabel(g){
 if(g.engine==='off')return 'Engines off'
 if(g.engine==='ready')return Math.abs(g.thrust)>.025?'Burn':'Idle'
 if(g.engine==='stop')return g.spool>.32?'Cutoff':'Cooling'
 return g.spool<.32?'Priming':g.spool<.73?'Igniting':'Stabilizing'
}
export function engineToggle(g){
 const s=g.surface
 if(!s&&g.integrity<=.01){g.message('Ranger disabled · Engines lost');return}
 if(g.auto||g.carrier||g.aboardWalk||g.docked&&g.engine!=='off'||g.seal||g.fall||g.entry||g.guided||s&&(s.phase!=='landed'||!airlockReady(s)||s.flood&&s.flood!=='ready')){
  g.message('Engine controls locked during this operation');return
 }
 if(g.engine==='ready'||g.engine==='start'){
  g.engine='stop';g.thrust=0;if(s)s.launchQueued=false
 }else if(g.engine==='off')g.engine='start'
 else return
 g.message(g.engine==='start'?'Fuel feed open · Ignition sequence':'Fuel cutoff · Cooling engines',2.2)
 g.say(g.engine==='start'?'engineup':'enginedown')
}
export function engineStep(g,dt){
 if(g.engine==='start'){
  g.spool=clamp(g.spool+dt/3.6,0,1)
  if(g.spool===1){g.engine='ready';g.message('Engines online',1.8)}
 }else if(g.engine==='stop'){
  g.spool=clamp(g.spool-dt/2.1,0,1)
  if(g.spool===0){g.engine='off';g.message('Engines offline',1.6)}
 }
}
export function exhaust(g){
 if(g.docked||g.carrier||g.seal)return 0
 if(g.engine==='start')return .29*Math.sin(Math.PI*clamp((g.spool-.35)/.65,0,1))
 if(g.engine==='stop')return .22*g.spool*g.spool
 if(g.engine!=='ready'||g.thrust<.012)return 0
 return Math.sqrt(g.thrust)
}

// Both flight decks, the HUD and telemetry read the same actuator outputs.
export function propulsion(g){
 const secured=g.docked||g.seal
 const main=secured||g.precision?0:g.thrust
 const jets=secured?0:Math.max(Math.abs(g.translation.x),Math.abs(g.translation.y),g.precision?Math.abs(g.translation.z):0)
 const rcs=jets>.0005&&Math.abs(main)<.0005
 const activity=rcs?jets:Math.abs(main)
 const label=rcs?'RCS':main<-.0005?'Reverse':'Thrust'
 const percent=(activity>.0005&&activity<.01?(activity*100).toFixed(1):Math.round(activity*100))+'%'
 return {main,jets,rcs,activity,label,percent}
}
export const relativeSpeed=g=>!g.auto?.curve&&!!(g.sol||g.gateZone||g.auto?.legs||g.docked||
 (!g.auto&&!g.carrier&&g.sol===g.stationSol&&(g.range<4000||g.interrupted?.id===1)))
