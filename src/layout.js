import * as T from 'three'
import {V} from './render'
import {receiver} from './rendezvous'
// The walkable Endurance lives in the station's own frame: spin axis +Z, ring in XY,
// module i at angle i*30 degrees, hub on the axis, spoke out along +X to Command.
export const rooms=['Command deck','Main drive A','Lander bay A','Habitat A','Cargo A','Main drive B','Cryo lab','Main drive C','Cargo B','Habitat B','Lander bay B','Main drive D','Docking hub','Spoke']
// The hull as measured off the stat-sheet plan and side view (film still 045 agrees): every module
// 7.4 m along the ring (the four drive modules 7.85 m), 12.9 m radially and 12.4 m deep along the
// axis; the connector drums sit at 24.2 m and four carry outboard docking ports.
export const hull={inner:19.3,outer:31.95,half:3.62,driveHalf:3.82,depth:6.2,pods:[0,4,6,10]},driveModules=[1,5,7,11]
// Ring floor radius: the corridors run through the connector drums. Spin gravity points out from the axis, 1 g at 28.5 m.
export const floorR=25.5,roomScale=.86,roomRadius=3.83*roomScale
export const pitch=2*Math.PI*floorR/12,corridor=pitch-2*roomRadius
export const spokeZ=1.5,spokeRadius=1.2,connector=24.2
// Window bays face forward (-Z): half-widths of the light wells out to the hull face, for Command
// and for the four bays that carry them.
export const windows=[2.5,1.25],windowRooms=[0,2,3,9,10]
// Heights above the curved floor and distance to the outer pressure pane.
export const glazing={sill:.66,head:2.2,face:hull.depth+.3}
export const hub={radius:2.25,back:-3.35,front:2.95,throat:.70}
export const eyeHeight=1.54
export const gravity=(radius,rate)=>radius*rate*rate
export const placeName=g=>g.deck===13?'Spoke · '+(gravity(g.walkPos.x,g.ringRate)/9.80665).toFixed(2)+' g':rooms[g.deck]||'Ring corridor'
// Plan coordinates unroll the ring: u along the floor (arc length), h above the floor, w axial.
export function toStation(u,h,w,out=V()){const a=u/floorR,r=floorR-h;return out.set(r*Math.cos(a),r*Math.sin(a),w)}
// The chair is built in module coordinates. Eye level sits just forward
// of the headrest, toward the ring axis from the floor.
export const commandSeat=[0,.105,-.18]
export const commandEye=toStation(commandSeat[0]*roomScale,(commandSeat[1]+1.425)*roomScale,(commandSeat[2]-.04)*roomScale)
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
// Look frame: the ring looks up toward the axis; the hub and spoke share the docked Ranger's up,
// the station's -X, so the spoke drops away below the hub floor.
const zAxis=V(0,0,1),floatQ=new T.Quaternion().setFromAxisAngle(zAxis,Math.PI/2)
export function frameAt(p,zone,out=new T.Quaternion()){
 if(zone==='ring')return out.setFromAxisAngle(zAxis,Math.atan2(p.y,p.x)+Math.PI/2)
 return out.copy(floatQ)
}
export const spokeEnd=floorR-eyeHeight,hubFloor=1.91,hubEye=hubFloor-eyeHeight
export const landing=spokeZ+.92,opening=.61
// The aisle runs along Z. Duck through the transfer sleeve, then stand
// on the hub floor with local +X underfoot. Pitch only changes the view.
export function walkHub(p,across,along,open,floating=false){
 const z=p.z,previous=p.y
 p.z=T.MathUtils.clamp(p.z+along,hub.back+.42,open?receiver:hub.front+.6)
 const sleeve=T.MathUtils.smootherstep(p.z,landing,hub.front-.08)
 const width=T.MathUtils.lerp(1.05,hub.throat-.25,sleeve)
 // Ignore small lateral stick drift when pushing into the landing.
 if(along<0&&z>=landing&&Math.abs(across)<-along*.18)across=0
 p.y=T.MathUtils.clamp(p.y+across,-width,width)
 // Walk around the shaft on either side, never across the opening.
 const side=opening+.19,lip=landing-spokeZ
 if(!floating&&Math.abs(p.z-spokeZ)<lip&&Math.abs(p.y)<side){
  if(Math.abs(previous)>=side)p.y=Math.sign(previous)*side
  else p.z=spokeZ+(z>=spokeZ?lip:-lip)
 }
 p.x=hubEye*(1-sleeve)
 return 1.1*(1-sleeve) // Headroom above standing height tapers to zero at the gasket.
}
