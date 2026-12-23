import * as T from 'three'
import {clamp} from './render'
// Both the mesh and the collision envelope use these same inner cliff faces.
export const shelves=[{h:945,x:16},{h:405,x:-15}]
const gap=14,thickness=24,width=375,length=620
export function nextShelf(s){
 if(s.id!==3)return
 if(s.phase==='down')return shelves.find(p=>s.h>=p.h-thickness-10)
 if(s.phase==='up')return shelves.findLast(p=>s.h<=p.h+thickness+10)
}
export function clearance(s,p){
 const extent=5.1*Math.abs(Math.cos(s.yaw))+9.5*Math.abs(Math.sin(s.yaw))
 return gap-extent-Math.abs(s.shipX-p.x)
}
export function guidance(s){
 const p=nextShelf(s)
 const dx=(p?.x||0)-s.shipX
 const hold=p&&Math.abs(s.h-p.h)<Math.max(135,54+s.sink*s.sink/34)&&clearance(s,p)<2.5
 const lateral=clamp(2.5*dx-1.9*s.vx,-11,11)
 return {hold,lateral}
}
export function checkIce(s,g){
 if(s.id!==3||s.impact||Math.abs(s.shipZ)>length/2)return
 for(const p of shelves){
  if(Math.abs(s.h-p.h)<=thickness+8&&Math.abs(s.shipX-p.x)<width+gap+thickness&&clearance(s,p)<0){
   s.impact=.01;g.thrust=0;g.message('Impact · Frozen cloud shelf',3)
  }
 }
}
export function iceField(){
 const group=new T.Group()
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.71,flatShading:true,alphaHash:true})
 for(const {h,x} of shelves)for(const side of [-1,1]){
  const geo=new T.BoxGeometry(1,1,1,28,10,64)
  const pos=geo.attributes.position,colors=[]
  for(let i=0;i<pos.count;i++){
   const u=pos.getX(i)*side+.5,v=pos.getY(i),w=pos.getZ(i)
   const z=w*length,edge=Math.max(0,Math.abs(z)-38)
   const wave=Math.sin(z*.095+u*26)*.55+Math.sin(z*.021-u*14)*.3+Math.cos(u*52+z*.37)*.15
   const rough=clamp(edge/56+u*9,0,1)
   const rim=gap+Math.min(1,edge/45)*(10+wave*13)+Math.abs(v)*1.2
   const y=h+v*(thickness*2+rough*wave*31)+wave*rough*13+Math.sin(z*.1)*rough*3
   pos.setXYZ(i,x+side*(rim+u**1.7*width),y,z)
   const t=clamp(.24+(v+.5)*.49+.12*wave+.105*Math.cos(v*71+z*.018)+.09*Math.sin(z*.43),.06,1)
   colors.push(.052+.79*t*t,.14+.72*t,.225+.73*t)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  group.add(new T.Mesh(geo,mat))
 }
 group.userData.release=()=>{group.children.forEach(o=>o.geometry.dispose());mat.dispose()}
 return group
}
