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
// The four skid pads use the same stations as the visible gear.
export function contactFloor(s){
 const x=s.shipX,z=s.shipZ,id=s.id
 if(id===2)return 0
 const sn=Math.sin(s.yaw),cs=Math.cos(s.yaw)
 let level=terrain(x,z,id)
 for(const a of [-2.84,2.84])for(const b of [-4.6,4.6]){
  level=Math.max(level,terrain(x+a*cs+b*sn,z-a*sn+b*cs,id))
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
