import {propulsion} from './power'
import {localXZ,sill} from './airlock'
import {forecastHazard} from './swell'
import {arrivalCalls} from './lines'
const stages={
 sealed:'Sealed',isolating:'Isolating airlock',venting:'Depressurizing',equalizing:'Equalizing',
 unlatching:'Unlocking hatch',opening:'Opening hatch',deploying:'Extending ramp',open:'Open',
 waiting:'Waiting for TARS',stowing:'Retracting ramp',closing:'Closing hatch',
 latching:'Locking hatch',repressurizing:'Repressurizing'
}
export function hatchLabel(s,detail=false){
 const lock=s.airlock
 if(!lock)return !s.hatch?'Sealed':s.hatch<1?'Moving':'Open'
 const label=stages[lock.stage]||'Moving'
 if(!detail||['sealed','open','waiting'].includes(lock.stage))return label
 if(['venting','equalizing','repressurizing'].includes(lock.stage))return label+' · '+lock.pressure.toFixed(1)+' kPa'
 return lock.stage==='isolating'?label:label+' · '+Math.floor(lock.progress*100)+'%'
}
export function crewLocation(g){
 const s=g.surface
 if(!s||g.aboardWalk)return g.inRanger?(g.aboardWalk?(g.walkPos.z>3.3?'Airlock':'Ranger cabin'):'Ranger pilot seat'):(g.aboardWalk?'Endurance deck':'Endurance helm')
 if(!s.out)return 'Ranger pilot seat'
 const [x,z]=localXZ(s,s.x,s.z)
 if(s.seatMotion)return 'Ranger cabin'
 if(Math.abs(x)<1.11&&z>.25&&z<=sill)return z<3?'Ranger cabin':'Airlock'
 return 'Outside'
}
export function sensors(g){
 const s=g.surface||g.entry,ground=g.surface,crew=crewLocation(g)
 const riding=ground?.flood==='riding'
 const hazard=riding?0:s?forecastHazard(s.id,g.t,ground?.shipZ||0):Infinity
 const hatch=ground?hatchLabel(ground):g.linked?'Connected':g.seal?'Interlocked':'Sealed'
 const state=riding?(ground.surfing?'Sliding down wave':'On wave'):ground?.phase==='landed'?'Landed':s?.hold!=null?'Hover':g.linked?'Docked':s?s.sink<0?'Climbing':'Descending':'Spaceflight'
 const {main,jets}=propulsion(g)
 return {crew,hatch,state,outside:crew==='Outside',hazard,controls:g.assisting?'TARS':s?.hold!=null?'Altitude hold':'Manual',fuel:g.carrier?g.endFuel:g.fuel,engine:ground?.flood&&ground.flood!=='ready'?ground.flood:g.engine,main,rcs:jets,lift:g.liftPower,gear:g.gearTravel<=0?'Up':g.gearTravel>=1?'Down':'Moving',sink:riding?-ground.heaveRate:s?.sink,altitude:riding?ground.heave:s?.alt??s?.h,water:ground?.water,pressure:ground?.charge}
}
const flightReports=['engineup','enginedown','leave','faster','slower','near','aligned','spinok','soft','deep','isco','noreturn','recover']
export function reportable(g,k){
 if(g.eva)return false
 if(!g.realisticFuel&&['fuel','empty'].includes(k))return false
 const s=g.surface
 if(['stay','exit','down','sample','seal','idle','walkby','boost','boostoff','turn','cruise'].includes(k))return false
 if(g.offerEntry&&k===arrivalCalls[g.arrival])return true
 if(k==='spinHigh')return !!g.spinRisk&&!g.unconscious&&!g.spinRisk.wake
 if(k==='spinRestored')return g.t<g.spinReportUntil
 if(k==='dockCountdown')return g.dockCountdown>0
 if(k==='backnow'||k==='dustwarn')return crewLocation(g)==='Outside'&&s?.left<50
 if(k==='wave'||k==='missed')return s&&!s.impact&&s.h<45&&s.left<50
 if(k==='hotentry')return !!(s?.unsafe||g.entry?.band?.warning===k)
 if(['lowentry','steep','shallow'].includes(k))return g.entry?.band?.warning===k
 if(k==='icepath')return s?.id===3&&s.phase==='down'
 if(['fast','align','spin','fail','portbroken','collarbroken','fuel','empty','stress','fall','warn','dock','undock',...flightReports].includes(k))return true
 if(k==='wet'||k==='ground')return !!s?.guided&&!s.out&&s.phase==='landed'&&s.t-s.touch<4
 return g.assisting&&['auto','transfer','vtol','tour','home'].includes(k)
}
