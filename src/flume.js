// One-dimensional nondimensional long waves over a sloping bed.
// Finite-volume Rusanov flux with hydrostatic reconstruction at each face.
// Lengths use offshore depth d, time uses sqrt(d/g). Positive x is offshore.
export function flume(dx=.025) {
 const left=-12,n=Math.ceil(62/dx),x=i=>left+(i+.5)*dx
 const row=()=>new Float64Array(n)
 const bed=row(),depth=row(),q=row(),dh=row(),dq=row(),start=row(),qs=row()
 const height=.3,k=Math.sqrt(.75*height),center=19.85+Math.acosh(Math.sqrt(20))/k
 for(let i=0;i<n;i++){
  const p=x(i),eta=height/Math.cosh(k*(p-center))**2
  bed[i]=Math.max(-1,-p/19.85)
  depth[i]=Math.max(0,eta-bed[i])
  q[i]=-Math.sqrt(1+height)*eta
 }
 let t=0
 function advance(step,blend){
  let incoming=0,momentum=0
  for(let i=0;i<n-1;i++){
   const j=i+1,L=depth[i],R=depth[j],b=Math.max(bed[i],bed[j])
   const a=Math.max(0,L+bed[i]-b),c=Math.max(0,R+bed[j]-b)
   const u=L>1e-7?q[i]/L:0,v=R>1e-7?q[j]/R:0
   const speed=Math.max(Math.abs(u)+Math.sqrt(a),Math.abs(v)+Math.sqrt(c))
   const mass=.5*(a*u+c*v-speed*(c-a))
   const pressure=.5*(a*u*u+c*v*v+.5*(a*a+c*c)-speed*(c*v-a*u))
   dh[i]=incoming-mass;dq[i]=momentum-pressure-.5*(L*L-a*a)
   incoming=mass;momentum=pressure+.5*(R*R-c*c)
  }
  for(let i=1;i<n-1;i++){
   depth[i]=Math.max(0,(depth[i]+step*dh[i])*(1-blend)+blend*start[i])
   q[i]=depth[i]>1e-7?(q[i]+step*dq[i])*(1-blend)+blend*qs[i]:0
  }
 }
 return {
  run(time){
   while(t<time-1e-10){
    const step=Math.min(time-t,dx*.32)
    start.set(depth);qs.set(q)
    advance(step/dx,0);advance(step/dx,.5)
    t+=step
   }
   const elevation=depth.map((v,i)=>v+bed[i])
   function sample(p){
    const f=(p-left)/dx-.5,i=Math.floor(f)
    return elevation[i]+(elevation[i+1]-elevation[i])*(f-i)
   }
   let peak=0
   for(let i=1;i<n;i++)if(depth[i]>.0001&&(!peak||elevation[i]>elevation[peak]))peak=i
   return {x:x(peak),height:elevation[peak],sample}
  }
 }
}
