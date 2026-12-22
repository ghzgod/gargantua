import {clamp,V} from './render'
import {pitch,spokeZ,spokeEnd,toPlan,roomAt} from './layout'
import {receiver,rangerFace,contactRange} from './rendezvous'

const reach=2,home={zone:'ranger',x:1.055,y:0,z:2.754,yaw:Math.PI}
export function atPost(){
 return {...home,stride:0,moving:false}
}
// X runs across the aisle, along the unrolled ring or across the hub.
// In the hub, Y measures distance down the spoke toward Command.
function crewPosition(g){
 const p=g.walkPos,b=g.tars
 // One step through the hatch switches coordinate systems. A player
 // still within reach stays in the walker's frame for the greeting.
 if(g.linked&&g.zone==='float'&&(g.inRanger?b.zone==='float':b.zone==='ranger')){
  const across={zone:b.zone,x:g.inRanger?-p.x:-p.y,y:g.inRanger?0:p.x,z:contactRange-p.z}
  if(separation(b,across)<=reach)return across
 }
 if(g.inRanger)return {zone:'ranger',x:p.x,y:0,z:p.z}
 if(g.zone==='ring'){
  const u=toPlan(p).u
  const ladder={zone:'float',x:arc(u),y:spokeEnd,z:p.z}
  if(b.zone==='float'&&separation(b,ladder)<=reach)return ladder
  return {zone:'ring',x:u,y:0,z:p.z}
 }
 if(b.zone==='ring'){
  const landing={zone:'ring',x:p.y,y:spokeEnd-p.x,z:p.z}
  if(separation(b,landing)<=reach)return landing
 }
 return {zone:'float',x:p.y,y:p.x,z:p.z}
}
const arc=d=>d-Math.round(d/(12*pitch))*12*pitch
function separation(b,p){
 if(b.zone!==p.zone)return Infinity
 return Math.hypot(b.zone==='ring'?arc(p.x-b.x):p.x-b.x,p.y-b.y,p.z-b.z)
}
export function withinReach(g){
 const s=g.surface
 return s?.out?!!s.bot&&Math.hypot(s.x-s.bot.x,s.z-s.bot.z)<=reach:
  !!g.tars&&separation(g.tars,crewPosition(g))<=reach
}
export function callTars(g){
 const s=g.surface
 const near=withinReach(g)
 if(s?.out){
  if(s.closing||s.left<24)return 'back'
  order(s,near?'hold':'call')
  s.leaving=s.returning=false
  s.faceCrew=true
  if(near)s.paceBot=s.robotSpeed=s.roll=0
 }else{
  const b=g.tars
  b.wait=near
  g.called=true
  if(near)b.moving=false
 }
 return near?'ready':'walk'
}
// A single walker goes through the center aisle, the hatch, the spoke
// and the shortest arc of the ring. A call stops when within reach.
export function shipCrew(g,dt){
 let b=g.tars
 if(!b?.zone||(!g.linked&&b.zone!=='ranger'))b=g.tars=atPost()
 const target=g.called?crewPosition(g):home
 const d=separation(b,target)
 if(!g.called&&d===0&&!b.moving&&b.yaw===home.yaw)return
 b.wait=g.called&&(b.wait||d<=reach)
 b.moving=false
 let {x,y,z}=target,next
 if(b.zone==='ranger'){
  if(target.zone!=='ranger'){x=0;y=0;z=rangerFace;next='float'}
  else if(g.called)x=0
  if(Math.abs(b.x)>.01&&Math.abs(z-b.z)>.01){x=0;z=home.z;next=null}
  else if(!g.called&&Math.abs(b.z-home.z)>.01)x=0
  if(g.openPort<.99&&next)return
 }else if(b.zone==='float'){
  if(target.zone==='ranger'){x=0;y=0;z=receiver;next='ranger'}
  if(target.zone==='ring'){x=0;y=spokeEnd;z=spokeZ;next='ring'}
  if(b.y>2&&y<=2){x=0;y=0;z=spokeZ;next=null}
  else if(y>2&&Math.abs(b.z-spokeZ)>.01){x=0;y=0;z=spokeZ;next=null}
 }else{
  if(target.zone!=='ring'){x=0;y=0;z=spokeZ;next='float'}
  x=b.x+arc(x-b.x)
  // The lane half a meter aft of center clears every bay's furniture.
  if(Math.abs(x-b.x)>.05){z=.5;next=null;if(Math.abs(b.z-z)>.02)x=b.x}
 }
 let dx=x-b.x,dy=y-b.y,dz=z-b.z
 if(b.wait){
  if(target.zone!==b.zone)return
  dx=target.x-b.x;dz=target.z-b.z
  if(b.zone==='ring')dx=arc(dx)
 }
 const len=Math.hypot(dx,dy,dz)
 const yaw=!g.called&&d<.01?home.yaw:Math.hypot(dx,dz)>.001?Math.atan2(dx,dz):b.yaw
 const a=yaw-b.yaw
 const turn=Math.atan2(Math.sin(a),Math.cos(a))
 b.yaw=Math.abs(turn)<=dt*4?yaw:b.yaw+Math.sign(turn)*dt*4
 if(b.wait||(!g.called&&d===0))return
 const k=len>0?Math.min(1,dt*(b.zone==='ranger'?1.1:2.3)/len):1
 if(b.zone==='ring'){
  const p=V(b.x,0,b.z)
  if(g.deckMove)g.deckMove(p,dx*k,dz*k)
  else {p.x+=dx*k;p.z+=dz*k}
  if(g.vented(roomAt({u:p.x,w:p.z})))return
  b.x=p.x-Math.floor((p.x+.5*pitch)/(12*pitch))*12*pitch;b.z=p.z
 }else{b.x+=dx*k;b.y+=dy*k;b.z+=dz*k}
 b.stride+=len*k
 b.moving=len>0
 if(next&&k===1){
  if(next==='float'){
   if(b.zone==='ranger'){b.z=receiver;b.yaw+=Math.PI}
   else b.y=spokeEnd
  }else if(next==='ranger'){b.z=rangerFace;b.yaw+=Math.PI}
  else b.y=0
  b.x=0;b.zone=next
 }
}
// Waypoints in landed hull coordinates. Plan only on a change of destination.
// The two rows of corners give a clear walk around the hull to the ramp.
const corners=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]]
const aftClearance=9.17
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function clear(a,b){
 let lo=0,hi=1
 for(const [k,min,max] of [[0,-5.43,5.43],[1,-10.9,aftClearance]]){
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
 s.order=mode;s.path=[];s.jobIndex=0;s.nextJob=0;s.botActivity='Standing by';s.faceCrew=mode==='call'
}
const ramp=[0,11.8],post=[1.055,2.72],aisle=[0,2.72]
const sites=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]]
// The pilot can stand closer to the hull than the robot's clearance.
// Approach the nearest edge, including the front and back of the ship.
function fieldTarget(x,z){
 if(Math.abs(x)>=5.65||z>=9.5||z<=-11.2)return [x,z]
 const side=5.75-Math.abs(x)
 if(9.5-z<side)return [x,9.5]
 if(z+11.2<side)return [x,-11.2]
 return [Math.sign(x||1)*5.75,z]
}
export function crewRoute(s,dt,bot,player){
 const [x,z]=player,[bx,bz]=bot
 const aboard=bz<11.75&&bz>.3&&Math.abs(bx)<1.18
 const recall=s.closing||s.left<24
 if(z>=11.75)s.crossed=true
 if(s.faceCrew&&!recall&&distance(bot,player)<=reach){
  s.path.length=0;s.leaving=s.returning=false;s.order='hold';s.botActivity='Holding position'
  return bot
 }
 if(!s.returning&&(recall||s.crossed&&s.inPassage&&z<10.5&&Math.abs(x)<1.02)){
  s.returning=true;s.leaving=false
  s.path=(aboard?[]:outsideRoute(bot,ramp)).concat([aisle,post])
 }else if(s.crossed&&aboard&&bz<=aftClearance&&!s.returning&&!s.leaving&&s.order!=='hold'){
  s.path=bz>3?[ramp]:[aisle,ramp];s.leaving=true
 }
 const path=s.path
 if(s.returning)s.botActivity=path.length?'Returning to Ranger':'Aboard Ranger'
 else if(!s.crossed){
  if(s.order!=='call'){s.botActivity='Standing by';return bot}
  path.length=0
  if(Math.abs(bx)>.01)path.push(aisle)
  path.push([0,z]);s.botActivity='Regrouping'
 }
 else if(s.leaving)s.botActivity='Clearing ramp'
 else if(s.order==='recover'){
  if(!path.length){
   // Convert the fixed wreck site into the landed ship frame.
   const dx=13-s.shipX,dz=-20.8-s.shipZ,c=Math.cos(s.yaw),n=Math.sin(s.yaw)
   path.push(...outsideRoute(bot,fieldTarget(dx*c-dz*n,dz*c+dx*n)))
  }
  s.botActivity='Retrieving flight recorder'
 }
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
  // A call tracks the player until TARS arrives. Following waits
  // until the crew has separated, then closes the gap to a stand-off.
  const call=s.order==='call'
  if((!path.length||call)&&s.t>=s.nextJob){
   if(distance(bot,player)>(call?reach:7)){
    path.length=0
    path.push(...outsideRoute(bot,fieldTarget(x,z)))
   }
   s.nextJob=s.t+(call?.35:1.6)
  }
  if(!call&&path.length===1&&distance(bot,path[0])<3.1)path.length=0
  s.botActivity=path.length?'Regrouping':'Watching perimeter'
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
