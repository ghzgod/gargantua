import {Quaternion,Vector2,Vector4,Euler,CatmullRomCurve3} from 'three'
import {V} from './render'
import {U} from './flight'
import {surfaceBasis} from './landing'
import {commandEye} from './layout'
import {rangerEye} from './airframe'
import {contactRange,rangerFace,receiver} from './rendezvous'
// An active course is persisted. Rebuild the arc from the departure
// point and integrate the unsimulated time. The same clock applies during docking.
const key='gargantua.transfer.v1',legacyKey='periapsis.transfer.v1'
function replan(g,course){
 g.stopAuto(true);g.go(1,course.type,0,true)
 if(g.auto&&course.next)g.auto.next=course.next
}
function migrate(g,v){
  if(v&&Number.isFinite(v.elapsed)&&Number.isInteger(v.id)&&v.id>=0&&v.id<=5){
   for(let p of ['t','far','local','spin','scans','won','carrier','stationSol','sol','view'])g[p]=v[p]
   restoreTanks(g,v)
   if(v.anchor)g.anchor=V().fromArray(v.anchor)
   g.pos.fromArray(v.from);g.q.fromArray(v.fromQ);if(v.entryVelocity)g.vel.fromArray(v.entryVelocity);g.mount.fromArray(v.mount)
   if(v.carrier&&v.inRanger===false){g.helm();g.view=v.view}
   g.updateEnvironment();g.go(v.id,v.type,v.via||0,true)
   if(g.auto?.type==='tour'&&v.arc){g.auto.duration=v.duration;g.auto.arc=v.arc}
   if(g.auto&&v.next)g.auto.next=v.next
   const last=g.auto
   if(last?.curve||last?.legs||last?.type==='tour'){
    // Retain progress on older 1g transfers when reloading at 2g.
    last.elapsed=last.curve&&v.duration>0?v.elapsed*last.duration/v.duration:v.elapsed
    if(last.legs){
     if(v.position){
      g.pos.fromArray(v.position);g.q.fromArray(v.attitude);g.omega.fromArray(v.omega);g.vel.fromArray(v.velocity)
      last.peakThrust=v.peakThrust||0
      g.thrust=Number.isFinite(v.thrust)?v.thrust:0
      g.updateEnvironment()
      if(Math.abs(last.duration-v.duration)>.01){
       // A previous release may have used a different speed schedule. Keep
       // the saved state and replan, never apply elapsed time to a new path.
       replan(g,v)
      }else if(v.elapsed>=last.contact&&v.type!=='approach')g.seal=Math.max(.001,v.elapsed-last.contact)
     }else{
      last.elapsed=0;g.t-=v.elapsed;g.local-=v.elapsed;g.far-=v.elapsed*g.rate;g.sleep(v.elapsed)
     }
    }
    const gap=(Date.now()-v.at)/1000
    if(gap>0)g.sleep(gap)
    if(!g.offerEntry)g.message(g.auto?'Course resumed':'Course complete',6)
   }
  }
}
// Older saves put each tank directly on the flight. Preserve its balance
// if the pilot selects realistic fuel later.
function restoreTanks(g,saved){
 if(Number.isFinite(saved.fuel))g.tanks.ranger=saved.fuel
 if(Number.isFinite(saved.endFuel))g.tanks.endurance=saved.endFuel
}
// Flight is pure simulation state. Keep GPU resources, audio, DOM and input
// devices outside the snapshot. Three.js objects require their prototypes back.
function pack(k,v){
 // TARS chatter state is runtime only.
 if(k==='chat')return undefined
 const obj=this[k]
 if(obj?.isVector3)return {v3:obj.toArray()}
 if(obj?.isQuaternion)return {quat:obj.toArray()}
 if(obj?.isVector2)return {v2:obj.toArray()}
 if(obj?.isVector4)return {v4:obj.toArray()}
 if(obj?.isEuler)return {euler:obj.toArray()}
 if(obj?.isCatmullRomCurve3)return {path:obj.points}
 if(typeof v==='number'&&!Number.isFinite(v))return {limit:Math.sign(v)}
 return v
}
function unpack(k,v){
 if(!v||typeof v!=='object')return v
 if(v.v3)return V().fromArray(v.v3)
 if(v.quat)return new Quaternion().fromArray(v.quat)
 if(v.v2)return new Vector2().fromArray(v.v2)
 if(v.v4)return new Vector4().fromArray(v.v4)
 if(v.euler)return new Euler().fromArray(v.euler)
 // A surface team also has a path, the list of TARS's next waypoints.
 if(Array.isArray(v.path)&&Object.keys(v).length===1)return new CatmullRomCurve3(v.path)
 if(Object.keys(v).length===1&&Math.abs(v.limit)===1)return v.limit*Infinity
 return v
}
export function logbook(g,prefs={}){
 let stamp=0,failed=false
 function save(force=false,update=null){
  const at=Date.now()
  if(!force&&at-stamp<1000)return
  stamp=at
  try{
   // The full flight includes walkPos, zone, deck, yaw and pitch.
   const data={version:2,at,flight:g,prefs:prefs.read?.()}
   const snapshot=JSON.stringify(data,pack)
   localStorage.setItem(key,snapshot)
   // Other tabs can overwrite the shared save while this page reloads.
   if(update)sessionStorage.setItem(key+'.'+update,snapshot)
   return true
  }catch(e){if(!failed)console.warn('Flight save unavailable',e);failed=true;return false}
 }
 const update=new URLSearchParams(window.location?.search).get('update')
 let handoff
 if(update)try{
  handoff=sessionStorage.getItem(key+'.'+update)
  if(handoff)sessionStorage.removeItem(key+'.'+update)
 }catch{ /* The shared save still works if tab storage is unavailable. */ }
 try{
  const current=handoff||localStorage.getItem(key)
  const v=JSON.parse(current??localStorage.getItem(legacyKey)??'null',unpack)
  if(v?.version===2){
   const f=v.flight
   if(!f.pos?.isVector3||!f.q?.isQuaternion||!Number.isFinite(f.t)||!f.vel?.isVector3)throw Error('Invalid flight')
   for(const [k,val] of Object.entries(f))if(!(k in Object.getPrototypeOf(g))&&k!=='say'&&k!=='chat')g[k]=val
   restoreTanks(g,f)
   // Resolve the pilot's eyepoint against the current seat. Preserve an
   // independent look angle and the progress of either seating animation.
   if(g.inRanger&&!g.eva&&!g.surface?.out){
    if(g.seatMove){
     g.seatMove.chair.set(...rangerEye)
     g.moveSeat(0)
    }else if(g.rangerSeated)g.walkPos.set(...rangerEye)
   }else if(g.linked&&!g.inRanger&&!g.eva){
    if(g.seatMove){
     g.seatMove.chair.copy(commandEye)
     g.moveSeat(0)
    }else if(!g.aboardWalk){
     g.walkPos.copy(commandEye);g.deck=0;g.zone='ring'
    }
   }
   g.freeSpeed=0;g.fastCamera=false
   if(g.docked||g.seal){g.thrust=g.liftPower=0;g.translation.set(0,0,0)}
   if(g.surface?.entry)g.surface.local=g.surface.entry
   if(g.surface)surfaceBasis(g.surface)
   if(v.prefs?.panel==='damage'&&!g.damage.length)v.prefs.panel=''
   // Saves from the earlier contact-only build had no section map.
   if(g.damage.some(e=>!e.hits))g.damage=g.damage.filter(e=>e.hits)
   if(g.auto?.first)g.auto.curve=g.auto.first.curve
   // The old collars extended farther on both ships. Keep a saved walker
   // on the same side of the seal until they actually walk through.
   if(g.linked&&g.aboardWalk&&(g.inRanger||g.zone==='float')){
    const face=g.inRanger?rangerFace:receiver
    if(g.walkPos.z>=face)g.walkPos.z=face-.01
   }
   if((g.docked||g.seal)&&Math.abs(g.range-contactRange)>.01){
    g.pos.copy(g.body[1]).addScaledVector(g.dockAxis,contactRange/U)
    g.updatePort()
   }
   // Older approaches stop at the old gasket. Keep the saved position,
   // velocity and onward destination, then target the current collar.
   const a=g.auto
   if(a?.legs?.length&&a.center&&!g.seal&&a.type!=='approach'&&
      Math.abs(a.legs.at(-1).end.distanceTo(a.center)*U-contactRange)>.01)replan(g,a)
   prefs.write?.(v.prefs||{})
   // On refresh, preserve the exact frame. When reopening a long cruise
   // later, keep the established real-time travel behavior.
   if(v.prefs?.runInBackground!==false&&!handoff&&globalThis.performance?.getEntriesByType?.('navigation')[0]?.type==='navigate'&&g.auto?.curve&&!v.prefs?.panel){
    const gap=(Date.now()-v.at)/1000
    if(gap>5)g.sleep(gap)
   }
  }else if(v)migrate(g,v)
  if(current==null&&v)save(true)
 }catch(e){console.warn('Cannot restore flight',e);g.reset()}
 window.addEventListener('pagehide',()=>save(true))
 globalThis.document?.addEventListener?.('visibilitychange',()=>{if(document.hidden)save(true)})
 return save
}
