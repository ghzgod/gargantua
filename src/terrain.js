import {clamp} from './render'
// Sample the actual triangles of the nonuniform ground grid. Sampling the
// fractal directly between vertices creates invisible peaks at long range.
export const divisions=282
const axis=Float32Array.from({length:divisions+1},(_,i)=>{
 const v=i*2/divisions-1
 return v*94+v**3*1950+v**15*12500
})
const heights=new Map()
export function grid(id){
 if(!heights.has(id))heights.set(id,Array.from(axis,z=>Float32Array.from(axis,x=>relief(x,z,id))))
 return {axis,rows:heights.get(id)}
}
function cell(v){
 let lo=0,hi=divisions
 while(hi-lo>1){const mid=(lo+hi)>>1;if(axis[mid]<=v)lo=mid;else hi=mid}
 return lo
}
export function terrain(x,z,id){
 if(id===2)return 0
 const {rows}=grid(id),i=cell(x),j=cell(z)
 const u=clamp((x-axis[i])/(axis[i+1]-axis[i]),0,1)
 const v=clamp((z-axis[j])/(axis[j+1]-axis[j]),0,1)
 const a=rows[j],b=rows[j+1]
 if(u+v<=1)return a[i]*(1-u-v)+a[i+1]*u+b[i]*v
 return b[i+1]*(u+v-1)+a[i+1]*(1-v)+b[i]*(1-u)
}
// One stable distribution for the visible rocks, boots and undercarriage.
const fields=new Map()
export function rockField(id){
 if(fields.has(id))return fields.get(id)
 let seed=id*3943
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const rocks=[],cells=new Map()
 for(let i=0;i<1000&&id!==2;i++){
  const r=14+random()**2*102,a=random()*Math.PI*2,x=r*Math.sin(a),z=r*Math.cos(a)
  const w=.05+random()**3*r*.055,rock={x,z,a,w:r<50?w*.29:w}
  rocks.push(rock)
  const radius=rock.w*1.14
  for(let u=Math.floor((x-radius)/8);u<=Math.floor((x+radius)/8);u++){
   for(let v=Math.floor((z-radius)/8);v<=Math.floor((z+radius)/8);v++){
    const key=u*64+v
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(rock)
   }
  }
 }
 fields.set(id,rocks)
 rocks.cells=cells
 return rocks
}
export function groundLevel(x,z,id){
 let level=terrain(x,z,id)
 if(id===2||Math.abs(x)>125||Math.abs(z)>125)return level
 const rocks=rockField(id).cells.get(Math.floor(x/8)*64+Math.floor(z/8))
 if(rocks)for(const rock of rocks){
  const {w,a}=rock,dx=x-rock.x,dz=z-rock.z,c=Math.cos(a),s=Math.sin(a)
  const inside=1-((dx*c-dz*s)/w)**2-((dx*s+dz*c)/(w*1.14))**2
  if(inside>0)level=Math.max(level,terrain(rock.x,rock.z,id)+w*((id===3?1.66:.73)*Math.sqrt(inside)-.51))
 }
 return level
}
// Match the skid stations and the ship's pitch, bank and heading.
export function contactFloor(s){
 const x=s.shipX,z=s.shipZ,id=s.id
 if(id===2)return 0
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw),sp=Math.sin(s.pitch),cp=Math.cos(s.pitch)
 const sb=Math.sin(s.bank),cb=Math.cos(s.bank),height=1.24+(s.gearHeight||0)
 const surface=(px,pz)=>{
  const ground=groundLevel(px,pz,id)
  if(Math.abs(px-13)>2.25||pz< -27.28||pz> -21.4)return ground
  if(id===3&&Math.abs(pz+26)<=1.28)return Math.max(ground,2.25)
  if(!s.sample&&Math.hypot(px-13,pz+22)<.48)return Math.max(ground,2.04)
  if(Math.abs(px-13)<1.44&&Math.abs(pz+23.55)<.45)return Math.max(ground,.62)
  return ground
 }
 let level=surface(x,z)
 for(const a of [-2.84,2.84])for(const b of [-4.6,4.6]){
  const u=a*cb+height*sb,v=a*sb-height*cb,f=v*sp+b*cp
  const floor=surface(x+u*cs+f*sn,z-u*sn+f*cs)
  level=Math.max(level,floor-(height+v*cp-b*sp))
 }
 return level
}
function relief(x,z,id){
 if(id===2)return 0
 let r=Math.hypot(x,z),d=Math.max(0,r-46)
 let p=x*.008,q=z*.008,v=0,w=1
 for(let j=0;j<7;j++){
  v+=w*Math.abs(Math.sin(p+Math.sin(q*.83))*Math.cos(q-.5*Math.sin(p*1.7)))
  let k=p;p=p*1.65-q*1.22;q=q*1.65+k*1.22;w*=.51
 }
 return (.11*Math.sin(.51*x)+.13*Math.sin(.31*z))*clamp((r-36)/11,0,1)+Math.min(d*.296,149)*v**(id===3?1.8:1.42)
}
