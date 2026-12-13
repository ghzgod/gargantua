import {Quaternion,Vector2,Vector4,Euler,CatmullRomCurve3} from 'three'
import {V} from './render'
// An active course is persisted. Rebuild the arc from the departure
// point and integrate the unsimulated time. The same clock applies during docking.
const key='periapsis.transfer.v1'
function migrate(g,v){
  if(v&&Number.isFinite(v.elapsed)&&Number.isInteger(v.id)&&v.id>=0&&v.id<=5){
   for(let p of ['t','far','local','spin','fuel','endFuel','scans','won','carrier','stationSol','sol','view'])g[p]=v[p]
   if(v.anchor)g.anchor=V().fromArray(v.anchor)
   g.pos.fromArray(v.from);g.q.fromArray(v.fromQ);if(v.entryVelocity)g.vel.fromArray(v.entryVelocity);g.mount.fromArray(v.mount)
   g.endFuel??=100
   if(v.carrier&&v.inRanger===false){g.helm();g.view=v.view}
   if(v.carrier&&Number.isFinite(v.startFuel))g.endFuel=v.startFuel
   if(v.id===1&&Number.isFinite(v.startFuel))g.fuel=v.startFuel
   g.updateEnvironment();g.go(v.id,v.type,v.via||0,true)
   if(g.auto?.type==='tour'&&v.arc){g.auto.duration=v.duration;g.auto.arc=v.arc}
   if(g.auto&&v.next)g.auto.next=v.next
   const last=g.auto
   if(last?.curve||last?.legs||last?.type==='tour'){
    // Retain progress on older 1g transfers when reloading at 2g.
    last.elapsed=last.curve&&v.duration>0?v.elapsed*last.duration/v.duration:v.elapsed
    if(v.cabin?.eye?.length===3&&v.cabin.eye.every(Number.isFinite)&&(v.carrier||v.inRanger)){
     g.aboardWalk=true;g.walk=g.view===1;g.walkPos.fromArray(v.cabin.eye)
     g.yaw=v.cabin.yaw;g.pitch=v.cabin.pitch;g.deck=v.cabin.deck;g.innerDoor=v.cabin.innerDoor
    }
    if(last.legs){
     if(v.position){
      g.pos.fromArray(v.position);g.q.fromArray(v.attitude);g.omega.fromArray(v.omega);g.vel.fromArray(v.velocity);g.fuel=v.fuel
      last.peakThrust=v.peakThrust||0
      g.thrust=Number.isFinite(v.thrust)?v.thrust:0
      g.updateEnvironment()
      if(Math.abs(last.duration-v.duration)>.01){
       // A previous release may have used a different speed schedule. Keep
       // the saved state and replan, never apply elapsed time to a new path.
       g.stopAuto(true);g.go(1,v.type,0,true)
       if(g.auto&&v.next)g.auto.next=v.next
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
 if(Array.isArray(v.path))return new CatmullRomCurve3(v.path)
 if(Object.keys(v).length===1&&Math.abs(v.limit)===1)return v.limit*Infinity
 return v
}
export function logbook(g,prefs={}){
 let stamp=0,failed=false
 function save(force=false){
  const at=Date.now()
  if(!force&&at-stamp<1000)return
  stamp=at
  try{
   const data={version:2,at,flight:g,prefs:prefs.read?.()}
   localStorage.setItem(key,JSON.stringify(data,pack))
  }catch(e){if(!failed)console.warn('Flight save unavailable',e);failed=true}
 }
 try{
  const v=JSON.parse(localStorage.getItem(key)||'null',unpack)
  if(v?.version===2){
   const f=v.flight
   if(!f.pos?.isVector3||!f.q?.isQuaternion||!Number.isFinite(f.t)||!f.vel?.isVector3)throw Error('Invalid flight')
   for(const [k,val] of Object.entries(f))if(!(k in Object.getPrototypeOf(g))&&k!=='say'&&k!=='chat')g[k]=val
   if(g.surface?.entry)g.surface.local=g.surface.entry
   if(v.prefs?.panel==='damage'&&!g.damage.length)v.prefs.panel=''
   // Saves from the earlier contact-only build had no section map.
   if(g.damage.some(e=>!e.hits))g.damage=g.damage.filter(e=>e.hits)
   if(g.auto?.first)g.auto.curve=g.auto.first.curve
   prefs.write?.(v.prefs||{})
   // On refresh, preserve the exact frame. When reopening a long cruise
   // later, keep the established real-time travel behavior.
   if(globalThis.performance?.getEntriesByType?.('navigation')[0]?.type==='navigate'&&g.auto?.curve&&!v.prefs?.panel){
    const gap=(Date.now()-v.at)/1000
    if(gap>5)g.sleep(gap)
   }
  }else if(v)migrate(g,v)
 }catch(e){console.warn('Cannot restore flight',e);g.reset()}
 window.addEventListener('pagehide',()=>save(true))
 globalThis.document?.addEventListener?.('visibilitychange',()=>{if(document.hidden)save(true)})
 return save
}
