import {clamp} from './render'
import {DodecahedronGeometry,Euler,Vector3} from 'three'
// Sample the actual triangles of the nonuniform ground grid. Sampling the
// fractal directly between vertices creates invisible peaks at long range.
export const divisions=282
const axis=Float32Array.from({length:divisions+1},(_,i)=>{
 const v=i*2/divisions-1
 return v*94+v**3*1950+v**15*12500
})
// Reflect alternate tiles so that the last height on one tile is exactly
// the first on the next. The ship, cameras and mission objects stay in
// world coordinates. Only queries into the underlying relief are folded.
export const tileWidth=axis[divisions]*2
export const tileIndex=v=>Math.floor(v/tileWidth+.5)
export const tileSign=i=>i%2===0?1:-1
function fold(v){
 const i=tileIndex(v)
 return (v-i*tileWidth)*tileSign(i)
}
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
 x=fold(x);z=fold(z)
 const {rows}=grid(id),i=cell(x),j=cell(z)
 const u=clamp((x-axis[i])/(axis[i+1]-axis[i]),0,1)
 const v=clamp((z-axis[j])/(axis[j+1]-axis[j]),0,1)
 const a=rows[j],b=rows[j+1]
 if(u+v<=1)return a[i]*(1-u-v)+a[i+1]*u+b[i]*v
 return b[i+1]*(u+v-1)+a[i+1]*(1-v)+b[i]*(1-u)
}
// One stable distribution for the visible rocks, boots and undercarriage.
// Cache the upward-facing planes of each rendered boulder for vertical probes.
export const rockGeometry=()=>new DodecahedronGeometry(1,0)
function rockPlanes(rock,position){
 const {x,y,z,rotation,stretch}=rock
 const faces=[]
 const point=i=>new Vector3().fromBufferAttribute(position,i).multiply(stretch).applyEuler(rotation)
 for(let i=0;i<position.count;i+=3){
  const a=point(i),b=point(i+1).sub(a),c=point(i+2).sub(a)
  const det=b.x*c.z-b.z*c.x
  if(det>=-1e-10)continue
  faces.push({x:x+a.x,z:z+a.z,y:y+a.y,b,c,det})
 }
 return faces
}
const fields=new Map()
// A damaged survey unit lies beside the eastern wall of the ice shelter.
export const surveyUnit={x:16.5,z:-25,height:1.04}
export const unitRange=(x,z)=>Math.hypot(x-surveyUnit.x,z-surveyUnit.z)
export function rockField(id){
 if(fields.has(id))return fields.get(id)
 let seed=id*3943
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const rocks=[],cells=new Map(),geometry=rockGeometry()
 for(let i=0;i<1000&&id!==2;i++){
  const r=14+random()**2*102,a=random()*Math.PI*2,x=r*Math.sin(a),z=r*Math.cos(a)
  const w=(.05+random()**3*r*.055)*(r<50?.29:1)
  if(id===3&&unitRange(x,z)<1.9+w*1.66){i--;continue}
  const rock={x,z,a,w,y:terrain(x,z,id)-w*.51,rotation:new Euler(.34,a,.21),stretch:new Vector3(w,w*(id===3?1.66:.73),w*1.14)}
  rock.faces=rockPlanes(rock,geometry.attributes.position)
  rocks.push(rock)
  const radius=Math.max(rock.stretch.y,rock.stretch.z)
  for(let u=Math.floor((x-radius)/8);u<=Math.floor((x+radius)/8);u++){
   for(let v=Math.floor((z-radius)/8);v<=Math.floor((z+radius)/8);v++){
    const key=u*64+v
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(rock)
   }
  }
 }
 geometry.dispose()
 fields.set(id,rocks)
 rocks.cells=cells
 return rocks
}
export function groundLevel(x,z,id){
 let level=terrain(x,z,id)
 if(id===2||Math.abs(x)>128||Math.abs(z)>128)return level
 const rocks=rockField(id).cells.get(Math.floor(x/8)*64+Math.floor(z/8))
 if(rocks)for(const rock of rocks){
  if(Math.abs(x-rock.x)>rock.w*1.66||Math.abs(z-rock.z)>rock.w*1.66)continue
  for(const face of rock.faces){
   const {b,c,det}=face,dx=x-face.x,dz=z-face.z
   const u=(dx*c.z-dz*c.x)/det,v=(dz*b.x-dx*b.z)/det
   if(u>=0&&v>=0&&u+v<=1)level=Math.max(level,face.y+u*b.y+v*c.y)
  }
 }
 return level
}
// Stowed soles sit flush with the keel. Travel raises the hull by the same amount.
export const skidX=2.84,skidZ=4.6
export const skidStroke=t=>.32*t*t*(3-2*t)
export const gearDrop=skidStroke
// Underside profile, in meters relative to the Ranger origin.
const belly=[[0,0,1.24],[0,5.56,1.062],[0,8,1.01],[0,-6.54,.234],[0,-9.55,-.1]]
const pads=[]
for(const side of [-1,1]){
 belly.push([side*1.8,7.8,1],[side*1.8,3,1.05],[side*3.956,.31,1.186],
  [side*5.6,.54,.842],[side*3.09,-3.23,.171],[side*2.755,-6.54,.234],[side*2.297,-10.196,-.184])
 for(const end of [-1,1]){
  for(const offset of [-.97,0,.97])pads.push([side*skidX,end*skidZ+offset])
 }
}
// The aircraft and exterior cameras share the same solid surface.
export function surfaceHeight(s,px,pz){
 const id=s.id
 const ground=groundLevel(px,pz,id)
 if(id===3&&unitRange(px,pz)<.7)return Math.max(ground,surveyUnit.height)
 if(Math.abs(px-13)>2.25||pz< -27.28||pz> -21.4)return ground
 if(id===3&&Math.abs(pz+26)<=1.28)return Math.max(ground,2.25)
 if(!s.sample&&Math.hypot(px-13,pz+22)<.48)return Math.max(ground,2.04)
 if(Math.abs(px-13)<1.44&&Math.abs(pz+23.55)<.45)return Math.max(ground,.62)
 return ground
}
// Match the skid stations and the ship's pitch, bank and heading.
export function contactFloor(s){
 const x=s.shipX,z=s.shipZ,id=s.id
 if(id===2)return 0
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw),sp=Math.sin(s.pitch),cp=Math.cos(s.pitch)
 const sb=Math.sin(s.bank),cb=Math.cos(s.bank),height=1.24+(s.gearHeight||0)
 let level=-Infinity
 function probe(a,b,depth){
  const u=a*cb+depth*sb,v=a*sb-depth*cb,f=v*sp+b*cp
  const floor=surfaceHeight(s,x+u*cs+f*sn,z-u*sn+f*cs)
  level=Math.max(level,floor-(height+v*cp-b*sp))
 }
 for(const [a,b,depth] of belly)probe(a,b,depth)
 // Even at zero travel the folded runners are exposed at keel height.
 for(const [a,b] of pads)probe(a,b,height)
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
