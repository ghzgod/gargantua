import {clamp} from './render'
// Waypoints in landed hull coordinates. Plan only on a change of destination.
// The two rows of corners give a clear walk around the hull to the ramp.
const corners=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function clear(a,b){
 let lo=0,hi=1
 for(const [k,min,max] of [[0,-5.43,5.43],[1,-10.9,9.17]]){
  const v=b[k]-a[k]
  if(Math.abs(v)<1e-8){if(a[k]<min||a[k]>max)return true;continue}
  const i=(min-a[k])/v,j=(max-a[k])/v
  lo=Math.max(lo,Math.min(i,j));hi=Math.min(hi,Math.max(i,j))
 }
 return lo>hi
}
function outsideRoute(a,b){
 if(clear(a,b))return [b]
 let length=Infinity,route=[]
 for(const c of corners)for(const d of corners){
  if(!clear(a,c)||!clear(c,d)||!clear(d,b))continue
  const cost=distance(a,c)+distance(c,d)+distance(d,b)
  if(cost<length){length=cost;route=c===d?[c,b]:[c,d,b]}
 }
 return route
}
export function order(s,mode){
 s.order=mode;s.path=[];s.jobIndex=0;s.nextJob=0;s.botActivity='Standing by'
}
const ramp=[0,11.8],post=[1.055,2.72],aisle=[0,2.72]
const sites=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]]
export function crewRoute(s,dt,bot,player){
 const [x,z]=player,[bx,bz]=bot
 if(!s.crossed&&z>=11.75){s.crossed=true;s.path=[aisle,ramp];s.leaving=true}
 if(s.crossed&&!s.returning&&(s.closing||s.left<24||s.inPassage&&z<10.5&&Math.abs(x)<1.02)){
  s.returning=true;s.leaving=false
  s.path=(bz<11.75&&bz>1.5&&Math.abs(bx)<1.18?[]:outsideRoute(bot,ramp)).concat([aisle,post])
 }
 const path=s.path
 if(!s.crossed){s.botActivity='Standing by';return bot}
 if(s.returning)s.botActivity=path.length?'Returning to Ranger':'Aboard Ranger'
 else if(s.leaving)s.botActivity='Clearing ramp'
 else if(s.order==='survey'){
  if(!path.length&&s.t>=s.nextJob){
   const goal=sites[s.jobIndex++%sites.length]
   path.push(...outsideRoute(bot,goal));s.nextJob=Infinity
  }
  if(!path.length&&s.nextJob===Infinity){
   s.nextJob=s.t+10;s.readings++
  }
  s.botActivity=path.length?'Walking to sample site':['','','Testing water','Sampling ice','Sampling soil'][s.id]
 }else if(s.order==='hold')s.botActivity='Holding position'
 else{
  // A single call goes to the last reported location. Following waits
  // until the crew has separated, then closes the gap to a stand-off.
  if(!path.length&&s.t>=s.nextJob){
   if(distance(bot,player)>(s.order==='call'?3.2:7)){
    const target=[x,z]
    if(Math.abs(x)<5.65&&z<9.5&&z> -11.2)target[0]=Math.sign(x||1)*5.75
    path.push(...outsideRoute(bot,target))
   }
   s.nextJob=s.t+1.6
  }
  if(path.length===1&&distance(bot,path[0])<3.1)path.length=0
  if(!path.length&&s.order==='call')s.order='hold'
  s.botActivity=path.length?'Regrouping':s.order==='hold'?'Holding position':'Watching perimeter'
 }
 if(!path.length)return bot
 const goal=path[0],d=distance(bot,goal)
 const urgent=s.returning&&s.left<24||s.order==='call'||s.order==='follow'
 const fast=urgent&&d>(s.robotSpeed>2.6?3:9)&&!(Math.abs(bx)<1.55&&bz<12)
 const speed=fast?4.6:s.returning?2.36:1.75
 s.paceBot=(s.paceBot||0)+clamp(Math.min(speed,Math.sqrt(9*d))-(s.paceBot||0),-dt*5,dt*4)
 const k=Math.min(1,Math.max(.24,s.paceBot)*dt/Math.max(.000001,d))
 if(k===1){path.shift();if(!path.length)s.leaving=false}
 return [bx+(goal[0]-bx)*k,bz+(goal[1]-bz)*k]
}
