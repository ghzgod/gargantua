// Bake each solid before render batching. Project the portion between boot and
// helmet height into deck space, retaining sloped faces and rounded corners.
const radius=.235,lo=.145,hi=1.79
const cross=(a,b,c)=>(b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x)
function hull(points){
 points.sort((a,b)=>a.x-b.x||a.z-b.z)
 const side=()=>{
  const line=[]
  for(const p of points){
   while(line.length>1&&cross(line.at(-2),line.at(-1),p)<=1e-8)line.pop()
   line.push(p)
  }
  line.pop();return line
 }
 const a=side();points.reverse()
 return a.concat(side())
}
export function deckCollisions(){
 const grid=new Map(),key=(x,z)=>x+z*256
 function attach(group){
  group.updateMatrix()
  const e=group.matrix.elements
  group.userData.solid=geo=>{
   geo.computeBoundingBox()
   const {min,max}=geo.boundingBox
   if(max.y<lo||min.y>hi||Math.max(max.x-min.x,max.z-min.z)<.025)return
   const a=geo.attributes.position.array,ps=[]
   function add(x,z){ps.push({x:e[0]*x+e[8]*z+e[12],z:e[2]*x+e[10]*z+e[14]})}
   for(let i=0;i<a.length;i+=3){
    const y=a[i+1],j=i%9===6?i-6:i+3,b=a[j+1]
    if(y>=lo&&y<=hi)add(a[i],a[i+2])
    if(y!==b)for(const h of [lo,hi]){
     const t=(h-y)/(b-y)
     if(t>0&&t<1)add(a[i]+t*(a[j]-a[i]),a[i+2]+t*(a[j+2]-a[i+2]))
    }
   }
   const poly=hull(ps)
   if(poly.length<3)return
   const xs=poly.map(p=>p.x),zs=poly.map(p=>p.z)
   for(let x=Math.floor(Math.min(...xs)-radius);x<=Math.max(...xs)+radius;x++){
    for(let z=Math.floor(Math.min(...zs)-radius);z<=Math.max(...zs)+radius;z++){
     const id=key(x,z)
     if(!grid.has(id))grid.set(id,[])
     grid.get(id).push(poly)
    }
   }
  }
 }
 function resolve(p,poly){
  let inside=true,best=Infinity,dx,dz
  for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length]
   if(cross(a,b,p)<0)inside=false
   const x=b.x-a.x,z=b.z-a.z,t=Math.min(1,Math.max(0,((p.x-a.x)*x+(p.z-a.z)*z)/(x*x+z*z)))
   const u=p.x-a.x-t*x,v=p.z-a.z-t*z,d=u*u+v*v
   if(d<best){best=d;dx=u;dz=v}
  }
  if(!inside&&best>=radius*radius-1e-10)return false
  if(best<1e-16)return false
  const factor=(inside?-radius:radius)/Math.sqrt(best)-1
  p.x+=dx*factor;p.z+=dz*factor
  return true
 }
 function move(p,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)/.065)
  for(let k=0;k<n;k++){
   p.x+=dx/n;p.z+=dz/n
   for(let j=0;j<4;j++){
    const list=grid.get(key(Math.floor(p.x),Math.floor(p.z)))
    let hit=false
    if(list)for(const poly of list)if(resolve(p,poly))hit=true
    if(!hit)break
   }
  }
 }
 return {attach,move}
}
