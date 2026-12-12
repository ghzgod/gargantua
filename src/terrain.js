import {clamp} from './render'
export function terrain(x,z,id){
 if(id===2)return 0
 let r=Math.hypot(x,z),d=Math.max(0,r-46)
 let p=x*.008,q=z*.008,v=0,w=1
 for(let j=0;j<7;j++){
  v+=w*Math.abs(Math.sin(p+Math.sin(q*.83))*Math.cos(q-.5*Math.sin(p*1.7)))
  let k=p;p=p*1.65-q*1.22;q=q*1.65+k*1.22;w*=.51
 }
 return (.11*Math.sin(.51*x)+.13*Math.sin(.31*z))*clamp((r-36)/11,0,1)+Math.min(d*.296,149)*v**(id===3?1.8:1.42)
}
