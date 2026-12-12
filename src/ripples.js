import {gravity} from './gravity'
// Linear shallow water equation on a moving patch. The local solve uses a
// fixed timestep independent of rendering, with absorbing edges and viscosity.
const N=128,dx=.25,step=1/40,depth=.46
const c2=gravity[2]*depth,ratio=c2*step*step/(dx*dx)
export const width=N*dx
export function ripples(){
 let h=new Float32Array(N*N),prev=h.slice(),tmp=h.slice(),drag=h.slice()
 const pixels=new Uint8Array(N*N*4)
 let ox=0,oz=0,elapsed=0,pace=0,robot=0,hit=-1
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  const edge=Math.min(x,z,N-1-x,N-1-z)
  drag[z*N+x]=.984-.49*Math.max(0,1-edge/12)**2
 }
 function impulse(x,z,strength){
  x=Math.round(x/dx)-ox;z=Math.round(z/dx)-oz
  if(x<3||z<3||x>=N-3||z>=N-3)return
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const r=i*i+j*j
   prev[(z+j)*N+x+i]+=strength*(r===0?1:r<=2?.31:-.2175)
  }
 }
 function advance(){
  for(let z=1;z<N-1;z++)for(let i=z*N+1;i<(z+1)*N-1;i++){
   const mid=h[i],lap=h[i-1]+h[i+1]+h[i-N]+h[i+N]-4*mid
   tmp[i]=(mid+(mid-prev[i])*drag[i]+ratio*lap)*(.999-.04*(1-drag[i]))
  }
  const old=prev;prev=h;h=tmp;tmp=old
 }
 function update(s,dt){
  const px=Math.floor((s.out?s.x:s.shipX)/dx)-N/2,pz=Math.floor((s.out?s.z:s.shipZ)/dx)-N/2
  if(Math.abs(px-ox)>8||Math.abs(pz-oz)>8){
   for(const a of [h,prev]){
    tmp.fill(0)
    for(let j=1;j<N-1;j++){
     const row=j+pz-oz,start=Math.max(1,1+ox-px),end=Math.min(N-1,N-1+ox-px)
     if(row>0&&row<N-1&&end>start)tmp.set(a.subarray(row*N+start+px-ox,row*N+end+px-ox),j*N+start)
    }
    a.set(tmp)
   }
   ox=px;oz=pz
  }
  if(s.touch>=0&&s.touch!==hit){
   hit=s.touch
   for(let i=0;i<36;i++)impulse(s.shipX+3.9*Math.sin(i*.17453),s.shipZ+7.6*Math.cos(i*.17453),.046)
  }
  if(s.out&&!s.inPassage&&!s.jumpHeight){
   const foot=Math.floor(s.pace/.52),bot=Math.floor(s.stride/.61)
   if(foot!==pace||s.landFlex>.94)impulse(s.x+(foot%2?.13:-.13),s.z,s.landFlex>.94?.096:.04)
   if(bot!==robot)impulse(s.bot.x,s.bot.z,.067)
   pace=foot;robot=bot
  }
  elapsed+=Math.min(.25,dt)
  while(elapsed>=step){advance();elapsed-=step}
  for(let i=N;i<N*N-N;i++){
   pixels[4*i]=128.5+Math.max(-127,Math.min(127,h[i]*680))
   pixels[4*i+1]=128.5+Math.max(-127,Math.min(127,(h[i+1]-h[i-1])*740))
   pixels[4*i+2]=128.5+Math.max(-127,Math.min(127,(h[i+N]-h[i-N])*740))
   pixels[4*i+3]=Math.min(255,Math.abs(h[i]-prev[i])*12000)
  }
  return [ox*dx,oz*dx]
 }
 pixels.fill(128)
 return {pixels,update,N}
}
