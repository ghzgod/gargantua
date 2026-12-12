import {V} from './render'
export const rooms=['Command deck','Lander bay A','Main drive A','Habitat A','Main drive B','Cargo A','Cryo lab','Cargo B','Main drive C','Habitat B','Main drive D','Lander bay B','Docking hub']
export const ring=Array.from({length:12},(_,i)=>V(26*Math.sin(i*Math.PI/6),0,-26*Math.cos(i*Math.PI/6)))
export const nodes=ring.concat([V()])
export const links=[...ring.map((p,i)=>[i,(i+1)%12]),[12,0]]
export const paths=links.map(([i,j])=>{
 let d=nodes[j].clone().sub(nodes[i]),l=d.length(),a=nodes[i],b=nodes[j];d.normalize()
 return {a,b,l,d,i,j,mid:a.clone().lerp(b,.5),yaw:Math.atan2(-d.x,-d.z)}
})
export function roomAt(p){
 let id=nodes.findIndex(o=>Math.hypot(p.x-o.x,p.z-o.z)<3.52)
 if(id!==-1)return id
 return -1
}
