import * as T from 'three'
import {V} from './render'
// The walkable Endurance lives in the station's own frame: spin axis +Z, ring in XY,
// module i at angle i*30 degrees, hub on the axis, spoke out along +X to Command.
export const rooms=['Command deck','Main drive A','Lander bay A','Habitat A','Cargo A','Main drive B','Cryo lab','Main drive C','Cargo B','Habitat B','Lander bay B','Main drive D','Docking hub','Spoke']
// Ring floor radius. Spin gravity points out from the axis, 1 g at 28.5 m.
export const floorR=26.8,roomScale=.86,roomRadius=3.83*roomScale
export const pitch=2*Math.PI*floorR/12,corridor=pitch-2*roomRadius
export const spokeZ=1.5,spokeRadius=1.2,connector=25.5
// Window bays face forward (-Z): half-angles for Command and for the four bays that carry them.
export const windows=[.92,.39],windowRooms=[0,2,3,9,10]
export const hub={radius:2.25,back:-3.35,front:2.95,throat:.6}
export const eyeHeight=1.54
export const gravity=r=>r/28.5
export const placeName=g=>g.deck===13?'Spoke · '+gravity(g.walkPos.x).toFixed(2)+' g':rooms[g.deck]||'Ring corridor'
// Plan coordinates unroll the ring: u along the floor (arc length), h above the floor, w axial.
export function toStation(u,h,w,out=V()){const a=u/floorR,r=floorR-h;return out.set(r*Math.cos(a),r*Math.sin(a),w)}
export function toPlan(p){
 let a=Math.atan2(p.y,p.x)
 if(a<-Math.PI/12)a+=2*Math.PI
 return {u:a*floorR,h:floorR-Math.hypot(p.x,p.y),w:p.z}
}
// Inside a piece of the ring whose center sits at plan u0, local x runs along the floor,
// y up toward the axis, z axial. Bending keeps every floor on the true circle.
export function bend(v){const f=v.x/floorR,r=floorR-v.y;return v.set(r*Math.sin(f),floorR-r*Math.cos(f),v.z)}
export const bendAngle=x=>x/floorR
// The rigid frame of a ring piece centered at plan u0.
export function pieceFrame(u0,obj){
 const a=u0/floorR
 obj.position.set(floorR*Math.cos(a),floorR*Math.sin(a),0)
 obj.quaternion.setFromAxisAngle(V(0,0,1),a+Math.PI/2)
}
export function roomAt(plan){
 const i=((Math.round(plan.u/pitch)%12)+12)%12,du=plan.u-Math.round(plan.u/pitch)*pitch
 return Math.hypot(du,plan.w)<roomRadius-.05?i:-1
}
// Look frame: hub keeps the Ranger's up (+Y); the spoke and ring look up toward the axis.
const zAxis=V(0,0,1),hubQ=new T.Quaternion(),spokeQ=new T.Quaternion().setFromAxisAngle(zAxis,Math.PI/2)
export function frameAt(p,zone,out=new T.Quaternion()){
 if(zone==='ring')return out.setFromAxisAngle(zAxis,Math.atan2(p.y,p.x)+Math.PI/2)
 return out.slerpQuaternions(hubQ,spokeQ,T.MathUtils.smoothstep(p.x,hub.radius-.4,hub.radius+2.6))
}
// Zero-g volumes, for the eye: the hub drum, the docking throat and the spoke shaft
// down to standing height on the Command floor.
const spokeEnd=floorR-eyeHeight,inset=.42
const shapes=[
 p=>V(p.x,p.y,p.z).setZ(T.MathUtils.clamp(p.z,hub.back+inset,hub.front-.2)).setX(0).setY(0).add(V(p.x,p.y,0).clampLength(0,hub.radius-inset)),
 p=>V(p.x,p.y,0).clampLength(0,hub.throat-.25).setZ(T.MathUtils.clamp(p.z,hub.front-.3,6.2)),
 p=>{const d=V(0,p.y,p.z-spokeZ).clampLength(0,spokeRadius-.5);return V(T.MathUtils.clamp(p.x,0,spokeEnd),d.y,spokeZ+d.z)}
]
export function floatClamp(p){
 let best=null,d=Infinity
 for(const s of shapes){const q=s(p),e=q.distanceToSquared(p);if(e<d){d=e;best=q}}
 return p.copy(best)
}
export {spokeEnd}
