import * as T from 'three'
import {V} from './render'
import {fractureReach} from './impacts'
import {glow} from './model'
import {astronaut} from './suit'
import {connector} from './layout'

// Keep each manufactured part intact. Group the original triangles by
// module and release each module at its tangential speed, v = omega x r.
function splitRing(station,event,parts,group){
 const axis=V(0,0,1).applyQuaternion(event.stationQ)
 const p=V(),v=V()
 for(const mesh of station.children){
  const source=mesh.geometry,sizes=source?.userData.pieces
  if(!sizes)continue
  const bins=Array.from({length:13},()=>[])
  let first=0
  for(const size of sizes){
   p.set(0,0,0)
   for(let j=first;j<first+size;j++)p.add(v.fromBufferAttribute(source.attributes.position,j))
   p.divideScalar(size)
   const sector=Math.hypot(p.x,p.y)<15?12:(12+Math.round(Math.atan2(p.y,p.x)*6/Math.PI))%12
   for(let j=first;j<first+size;j++)bins[sector].push(j)
   first+=size
  }
  bins.forEach((ids,i)=>{
   if(!ids.length)return
   const a=i*Math.PI/6,r=i===12?0:connector
   const center=V(r*Math.cos(a),r*Math.sin(a),0)
   const geom=new T.BufferGeometry()
   for(const [key,attr] of Object.entries(source.attributes))geom.setAttribute(key,attr)
   geom.setIndex(ids)
   const pivot=new T.Group(),piece=new T.Mesh(geom,mesh.material)
   piece.position.copy(center).negate()
   pivot.add(piece);group.add(pivot)
   center.applyQuaternion(event.stationQ)
   const pos=center.clone().add(event.origin)
   const speed=axis.clone().cross(center).multiplyScalar(event.spin)
   const tumble=axis.clone().addScaledVector(center,.009*Math.sin(i*37)).normalize()
   parts.push({event,pivot,geom,pos,speed,axis:tumble,rotation:event.stationQ,rate:event.spin})
  })
 }
}

// Keep each original mesh part in the batched draw call until damaged.
// For the one-piece STL, cluster adjacent triangles into small hull panels.
// The intact geometry stays immutable so a restart restores every face.
function fracture(root,event,name,losses,fragments,group,age){
 const inverse=root.matrixWorld.clone().invert()
 const point=event[name],rotation=event[name+'Q']
 const candidates=[]
 const cent=V(),v=V()
 root.traverse(obj=>{
  if(!obj.isMesh||!obj.visible)return
  const mesh=losses.get(obj)?.original||obj.geometry
  if(!mesh.userData.pieces&&!mesh.userData.shell)return
  const mat=inverse.clone().multiply(obj.matrixWorld),pos=mesh.attributes.position
  const missing=losses.get(obj)?.missing
  function include(ids,p){
   const distance=p.distanceTo(point)
   if(distance<fractureReach(event))candidates.push({obj,mesh,mat,ids,p,distance})
  }
  if(mesh.userData.shell){
   const chunks=new Map()
   for(let j=0;j<pos.count;j+=3){
    if(missing?.has(j))continue
    cent.set(0,0,0)
    for(let k=j;k<j+3;k++)cent.add(v.fromBufferAttribute(pos,k))
    cent.divideScalar(3).applyMatrix4(mat)
    if(cent.distanceToSquared(point)>25)continue
    const code=[cent.x,cent.y,cent.z].map(a=>Math.floor(a/.72)).join()
    if(!chunks.has(code))chunks.set(code,{ids:[],p:cent.clone()})
    chunks.get(code).ids.push(j,j+1,j+2)
   }
   for(const {ids,p} of chunks.values())include(ids,p)
  }else{
   let j=0
   for(const size of mesh.userData.pieces){
    if(!missing?.has(j)){
     cent.set(0,0,0)
     for(let k=j;k<j+size;k+=3)cent.add(v.fromBufferAttribute(pos,k))
     cent.multiplyScalar(3/size).applyMatrix4(mat)
     if(cent.distanceToSquared(point)<42)include([j],cent.clone())
     if(candidates.at(-1)?.obj===obj&&candidates.at(-1).ids[0]===j)candidates.at(-1).count=size
    }
    j+=size
   }
  }
 })
 candidates.sort((a,b)=>a.distance-b.distance)
 const dirty=new Set()
 let seed=1273+Math.floor(event.t*8743)+(name==='ship'?396:0)
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(const part of candidates.slice(0,Math.round(4+31*event.strength))){
  const {obj,mesh,p,mat,count}=part
  const ids=count?Array.from({length:count},(_,i)=>i+part.ids[0]):part.ids
  if(!losses.has(obj))losses.set(obj,{original:mesh,missing:new Set()})
  const loss=losses.get(obj)
  for(const id of ids)loss.missing.add(id)
  dirty.add(obj)
  if(age>600)continue
  const geom=new T.BufferGeometry()
  // Extract the exact source attributes, including STL normals and AO.
  for(const [key,attr] of Object.entries(mesh.attributes)){
   const buffer=new Float32Array(ids.length*attr.itemSize)
   let n=0
   for(const id of ids)for(let k=0;k<attr.itemSize;k++)buffer[n++]=attr.getComponent(id,k)
   geom.setAttribute(key,new T.BufferAttribute(buffer,attr.itemSize))
  }
  const piece=new T.Mesh(geom,obj.material)
  const pivot=new T.Group();pivot.add(piece);group.add(pivot)
  piece.matrixAutoUpdate=false
  piece.matrix.makeTranslation(-p.x,-p.y,-p.z).multiply(mat)
  const pos=p.clone().sub(point).applyQuaternion(rotation).add(event.origin)
  const axis=V(rand()-.5,rand()-.5,rand()-.5).normalize()
  const speed=V(rand()-.5,rand()-.5,rand()-.5).normalize().addScaledVector(event.n,.55)
  speed.multiplyScalar((2+rand()*18)*(.3+event.strength))
  if(name==='station')speed.add(event.velocity)
  fragments.push({event,pivot,geom,pos,speed,axis,rotation,rate:1+rand()*7})
 }
 for(const obj of dirty){
  const {original,missing}=losses.get(obj)
  const ids=[]
  for(let i=0;i<original.attributes.position.count;i++)if(!missing.has(i))ids.push(i)
  if(obj.geometry===original)obj.geometry=original.clone()
  else obj.geometry.dispose()
  obj.geometry.setIndex(ids)
 }
}
export function breakup(scene){
 let losses=new Map(),parts=[],events=null,processed=0,previous=null,person
 const group=new T.Group();scene.add(group)
 const burst=new T.Group();scene.add(burst)
 const light=new T.PointLight(0xff9f52,0,32);burst.add(light)
 const vents=new Map()
 function venting(g,station,ship){
  for(const [id,s] of Object.entries(g.sections)){
   const active=s.area>0&&s.pressure>.8
   let jet=vents.get(id)
   if(!jet&&!active)continue
   if(!jet){
    jet=new T.Group();scene.add(jet);vents.set(id,jet)
    for(let i=0;i<12;i++)glow(jet,0,0,0,1,1,0xc0e1fc,0)
   }
   const source=id[0]==='R'?ship:station
   jet.visible=active&&source.visible
   if(!jet.visible)continue
   jet.position.copy(s.arm).applyQuaternion(source.quaternion).add(source.position)
   jet.quaternion.setFromUnitVectors(V(0,0,1),s.normal.clone().applyQuaternion(source.quaternion))
   const rate=Math.min(1,Math.sqrt(s.area/.028))*s.pressure/101.325
   jet.children.forEach((p,i)=>{
    const u=(g.t*2.7+i/12)%1
    p.position.set(.56*u*Math.sin(i*31),.48*u*Math.cos(i*17),.12+u*6.5)
    p.scale.setScalar(.68+u*3.1)
    p.material.opacity=rate*.55*(1-u)**1.4
   })
  }
 }
 const flash=[]
 for(let i=0;i<14;i++){
  const p=glow(burst,0,0,0,1,1,i%3?0xff822c:0xfff5c2,1)
  const dir=V(Math.cos(i*2.4),Math.sin(i*2.4),Math.sin(i*5.7)).multiplyScalar(i?.45+(i%4)*.26:0)
  flash.push({dir,p})
 }
 function clear(){
  for(const [obj,{original}] of losses){obj.geometry.dispose();obj.geometry=original}
  for(const f of parts)f.geom.dispose()
  for(const jet of vents.values()){scene.remove(jet);for(const p of jet.children)p.material.dispose()}
  vents.clear()
  parts=[];processed=0;losses.clear();group.clear()
 }
 return (g,ship,station,camera,ready)=>{
  if(g.damage!==events||station!==previous){clear();events=g.damage;previous=station}
  burst.visible=false
  if(person)person.root.visible=false
  if(!events.length)return
  venting(g,station,ship)
  if(ready&&processed<events.length){
   station.updateMatrixWorld(true);ship.updateMatrixWorld(true)
   for(;processed<events.length;processed++){
    const e=events[processed]
    if(e.rupture){
     if(g.t-e.t<=600)splitRing(station,e,parts,group)
     continue
    }
    fracture(station,e,'station',losses,parts,group,g.t-e.t)
    fracture(ship,e,'ship',losses,parts,group,g.t-e.t)
   }
  }
  for(let j=parts.length-1;j>=0;j--){
   const f=parts[j],age=g.t-f.event.t
   if(age>600&&f.pivot.position.distanceToSquared(camera.position)>40000){group.remove(f.pivot);f.geom.dispose();parts.splice(j,1);continue}
   f.pivot.position.copy(f.pos).addScaledVector(f.speed,age)
   f.pivot.quaternion.setFromAxisAngle(f.axis,age*f.rate).multiply(f.rotation)
  }
  const e=events.at(-1),age=g.t-e.t
  if(age<1.46){
   burst.visible=true;burst.position.copy(e.origin)
   const energy=(.16+e.strength)*Math.exp(-age*3.9)
   light.intensity=3200*energy
   for(const {p,dir} of flash){
    p.position.copy(dir).multiplyScalar(age*11)
    p.scale.setScalar((9+age*28)*(1.26-.44*dir.length())*(.32+e.strength))
    p.material.opacity=Math.min(1,energy*2.7)
   }
  }
  if(!g.eva)return
  person??=astronaut(scene)
  const {pos,orientation}=g.eva
  person.pose({out:true,move:0,t:g.t,x:0,z:0,jumpHeight:.2,landFlex:0},g,0,()=>0)
  person.root.quaternion.copy(orientation).multiply(new T.Quaternion().setFromEuler(new T.Euler(.25*Math.sin(age*.8),0,.38*Math.cos(age*.46))))
  person.root.position.copy(pos).addScaledVector(V(0,1,0).applyQuaternion(orientation),-1)
  person.root.visible=g.view!==1
  if(g.view===3)return
  if(g.view===1){
   camera.position.copy(pos).addScaledVector(V(0,1,0).applyQuaternion(orientation),.62)
   camera.quaternion.copy(orientation);camera.updateMatrixWorld();return
  }
  const mix=T.MathUtils.smoothstep(age,1,5)
  const start=e.origin.clone().add(V(14,7,21).applyQuaternion(e.shipQ))
  const follow=pos.clone().add(V(1.3,1.3,5.1).applyQuaternion(orientation))
  camera.position.copy(start.lerp(follow,mix))
  camera.up.set(0,1,0).applyQuaternion(orientation)
  camera.lookAt(e.origin.clone().lerp(pos,mix))
  camera.up.set(0,1,0)
  camera.updateMatrixWorld()
 }
}
