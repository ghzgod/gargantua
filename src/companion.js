import {clamp,V} from './render'
import {pitch,spokeZ,spokeEnd,toPlan,roomAt,frameAt,toStation,hub} from './layout'
import {receiver,rangerFace,contactRange} from './rendezvous'
import {crewClearance,deckY,foldedGap,robotSize,robotDeckRise,sleeveStart,transom} from './airframe'
import {MathUtils} from 'three'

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
const hubExit=.55
const halfHeight=robotSize.height/2
// Command's center seat extends into the path. Outside Command, keep
// the outer column inside the corridor handrail on the curved deck.
function ringLane(x){
 return MathUtils.lerp(.78,.32,MathUtils.smoothstep(Math.abs(arc(x)),1.52,2.40))
}
// The post faces forward between the rear seats and the equipment wall.
// Side-step into the aisle before swinging a meter-wide body around.
export function deckHeading(x,z,yaw){
 if(z>=3.3||Math.abs(x)<.01)return yaw
 const a=yaw-Math.PI
 return Math.PI+Math.atan2(Math.sin(a),Math.cos(a))*(1-MathUtils.smootherstep(Math.abs(x),.01,.23))
}
export function deckStride(x,z){
 return 1-.75*MathUtils.smoothstep(Math.abs(x),.02,.16)*(1-MathUtils.smoothstep(z,2.8,3.3))
}
// The station throat is narrower than a standing robot. Bring the four
// columns together and turn lengthwise about their midpoint. At the seal
// both coordinate frames describe the same pose, even on a return trip.
export function placeShipRobot(bot,b,linked){
 const station=linked&&b.zone&&b.zone!=='ranger'
 const {position,quaternion}=bot
 if(station&&b.zone==='ring'){
  const across=Math.abs(b.x-Math.round(b.x/pitch)*pitch)
  const raised=Math.max(MathUtils.smoothstep(across,2.18,2.58),MathUtils.smoothstep(Math.abs(b.z),.42,.71))
  const tread=MathUtils.lerp(.035,.055,raised)
  toStation(b.x,tread,b.z,position)
  frameAt(position,'ring',quaternion)
  bot.rotateY(b.yaw)
  return 0
 }
 const fold=!linked?0:station?MathUtils.smootherstep(b.z,hubExit,hub.front-halfHeight-.1):
  MathUtils.smootherstep(b.z,sleeveStart,transom-halfHeight-.25)
 const angle=fold*Math.PI/2
 if(station){
  position.set((b.y+halfHeight)*(1-fold),b.x*(1-fold),b.z)
  frameAt(position,b.zone,quaternion)
 }else{
  // Keep the pivot above the last supporting corner until the whole
  // assembly can float along the axis of the circular pressure seal.
  const support=halfHeight*Math.cos(angle)+robotSize.depth*.5*Math.sin(angle)
  position.set(b.x*(1-fold),Math.max(-deckY,robotDeckRise+support),b.z)
  quaternion.identity()
 }
 let yaw=b.yaw??Math.PI
 if(!station&&!b.yielding)yaw=deckHeading(b.x,b.z,yaw)
 const turn=(station?Math.PI:0)-yaw
 // Align while upright so a return trip cannot sweep a column into the rail.
 bot.rotateY(yaw+MathUtils.smootherstep(fold,0,.08)*Math.atan2(Math.sin(turn),Math.cos(turn)))
 bot.rotateX(angle)
 bot.translateY(-halfHeight*(station?fold:1))
 return fold
}
// Sweep a pair of upright bodies through the step. Preserve tangential
// motion at first contact so either walker can slide past the other.
export function slidePastCrew(v,x,z,speed=0){
 const dot=x*v.x+z*v.z
 if(dot>=0)return
 const radius=crewClearance+.17*Math.min(1,speed/1.75)
 const length2=v.x*v.x+v.z*v.z
 const disc=dot*dot-length2*(x*x+z*z-radius*radius)
 if(disc<=0)return
 const hit=Math.max(0,(-dot-Math.sqrt(disc))/length2)
 if(hit>=1)return
 x+=hit*v.x;z+=hit*v.z
 const inward=(1-hit)*(x*v.x+z*v.z)/(x*x+z*z)
 v.x-=inward*x;v.z-=inward*z
}
// Both walkers share the same curved floor, including the seam at bay 0.
export function moveOnRing(g,p,dx,dz,other){
 const {x,z}=p,step={x:dx,z:dz}
 if(other)slidePastCrew(step,arc(x-other.x),z-other.z)
 if(g.deckMove)g.deckMove(p,step.x,step.z)
 else{p.x+=step.x;p.z+=step.z}
 if(other){
  // A wall can redirect a glancing step back into the other walker.
  const gap=Math.hypot(arc(p.x-other.x),p.z-other.z)
  if(gap+1e-8<crewClearance&&gap<Math.hypot(arc(x-other.x),z-other.z))p.set(x,0,z)
 }
 return Math.hypot(p.x-x,p.z-z)
}
// Along the sleeve the two crews are single file. Measure across the seal
// in the Ranger frame, even when only one walker has changed coordinates.
function sleeveDistance(g,b){
 if(!g.linked||!g.aboardWalk||(!g.inRanger&&(g.zone!=='float'||g.walkPos.x>hub.radius)))return Infinity
 if(b.zone==='ranger'?b.z<=sleeveStart:b.zone!=='float'||b.y>hub.radius||b.z<=hubExit)return Infinity
 return (b.zone==='ranger'?b.z:contactRange-b.z)-(g.inRanger?g.walkPos.z:contactRange-g.walkPos.z)
}
export function sleeveStep(g,dz){
 if(!dz)return 0
 const distance=sleeveDistance(g,g.tars),travel=g.inRanger?dz:-dz
 if(distance*travel<=0||Math.abs(distance)-Math.abs(travel)>=foldedGap)return dz
 g.tars.clearing=travel>0?'float':'ranger'
 return Math.sign(dz)*Math.max(0,Math.abs(distance)-foldedGap)
}
// Turn edge-on against the starboard rail. Clear the aisle before going
// back to the center line, including during an automatic return to seat.
function makeRoom(g,b,dt){
 const distance=Math.abs(g.walkPos.z-b.z)
 const inAisle=!g.linked||b.z<=sleeveStart
 const near=g.aboardWalk&&g.inRanger&&b.x<.65&&inAisle&&distance<(b.yielding?1.8:1.58)
 if(!near&&!b.yielding)return false
 b.moving=false
 if(near){
  b.yielding=true
  // The slot beside the seats and the aft jamb both narrow. Use the
  // wider stretch beside the rail before letting the pilot squeeze by.
  const dz=clamp(clamp(b.z,2.94,7)-b.z,-dt*1.1,dt*1.1)
  if(Math.hypot(b.x-g.walkPos.x,b.z+dz-g.walkPos.z)>=crewClearance)b.z+=dz
  const turn=-Math.PI/2-b.yaw
  b.yaw+=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-5*dt,5*dt)
  const half=(robotSize.width*Math.abs(Math.cos(b.yaw))+robotSize.depth*Math.abs(Math.sin(b.yaw)))/2
  // Split any existing overlap (for example after restoring a save)
  // across both sides of the aisle, without nudging a suit past the sill.
  const share=.5*Math.sqrt(Math.max(0,crewClearance**2-distance**2))
  b.x=Math.min(Math.max(share,b.x+1.25*dt),.62-half)
 }else{
  b.x=Math.max(0,b.x-1.25*dt)
  if(!b.x)b.yielding=false
 }
 return true
}
export function passRobot(p,b,from,startX,width,dt){
 if(b.zone!=='ranger')return
 const dz=Math.abs(p.z-b.z)
 if(dz>1.5&&Math.abs(from-b.z)>1.5&&(p.z-b.z)*(from-b.z)>0)return
 // Ease the suit onto the clear side. Limit travel until the robot has
 // actually turned, even with a long step or both movement keys held.
 const offset=MathUtils.lerp(Math.min(width,b.x-crewClearance),width,MathUtils.smoothstep(dz,crewClearance,1.5))
 const startGap=Math.sqrt(Math.max(0,crewClearance**2-(from-b.z)**2))
 const lane=Math.max(startX-1.6*dt,offset)
 p.x=Math.min(p.x,Math.max(-width,startGap?Math.min(lane,b.x-startGap):lane))
 const gap=crewClearance**2-(p.x-b.x)**2
 if(gap>1e-10){
  const limit=Math.min(Math.abs(from-b.z),Math.sqrt(gap))
  p.z=from<b.z?Math.min(p.z,b.z-limit):Math.max(p.z,b.z+limit)
 }
}
// A single walker goes through the center aisle, the hatch, the spoke
// and the shortest arc of the ring. A call stops when within reach.
export function shipCrew(g,dt){
 let b=g.tars
 if(!b?.zone||(!g.linked&&b.zone!=='ranger'))b=g.tars=atPost()
 const exit=b.clearing==='ranger'?sleeveStart:hubExit
 if(b.clearing&&(!g.linked||b.zone===b.clearing&&b.z<=exit)){
  b.clearing=null
  b.wait=g.called
 }
 if(b.zone==='ranger'&&makeRoom(g,b,dt))return
 const target=b.clearing?{zone:b.clearing,x:0,y:0,z:exit}:g.called?crewPosition(g):home
 const d=separation(b,target)
 if(!g.called&&d===0&&!b.moving&&b.yaw===home.yaw)return
 b.wait=!b.clearing&&g.called&&(b.wait||d<=reach)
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
  if(Math.abs(x-b.x)>.05){
   x=b.x+(Math.abs(b.z-ringLane(b.x))>.05?0:clamp(x-b.x,-.32,.32))
   z=ringLane(x);next=null
  }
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
 const gap=sleeveDistance(g,b),advance=dz*k*(b.zone==='ranger'?1:-1)
 if(advance*gap<0&&Math.abs(gap)-Math.abs(advance)<foldedGap)return
 let traveled=len*k
 if(b.zone==='ring'){
  const p=V(b.x,0,b.z)
  const walker=g.aboardWalk&&!g.inRanger&&g.zone==='ring'?crewPosition(g):null
  traveled=moveOnRing(g,p,dx*k,dz*k,walker)
  if(next&&Math.hypot(p.x-x,p.z-z)>.01)next=null
  if(g.vented(roomAt({u:p.x,w:p.z})))return
  b.x=p.x-Math.floor((p.x+.5*pitch)/(12*pitch))*12*pitch;b.z=p.z
 }else{b.x+=dx*k;b.y+=dy*k;b.z+=dz*k}
 b.stride+=traveled
 b.moving=traveled>1e-8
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
const ramp=[0,11.8],post=[home.x,home.z],aisle=[0,home.z]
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
// Pick the nearer clear shoulder when a route crosses the pilot's path
// outside. Inside the hull there is only room for single file.
function passPilot(bot,goal,player){
 const length=distance(bot,goal)
 if(length<1||distance(goal,player)<1.1)return
 const dx=(goal[0]-bot[0])/length,dz=(goal[1]-bot[1])/length
 const x=player[0]-bot[0],z=player[1]-bot[1]
 const ahead=x*dx+z*dz,side=x*dz-z*dx
 if(ahead<=0||ahead>=length||Math.abs(side)>1.05)return
 for(const offset of side>0?[-1.28,1.28]:[1.28,-1.28]){
  const left=player[0]+dz*offset,back=player[1]-dx*offset
  const a=[left-dx*Math.min(1.16,ahead),back-dz*Math.min(1.16,ahead)]
  const b=[left+dx*Math.min(1.16,length-ahead),back+dz*Math.min(1.16,length-ahead)]
  if(clear(bot,a)&&clear(a,b)&&clear(b,goal))return [a,b]
 }
}
export function crewRoute(s,dt,bot,player,along){
 const [x,z]=player,[bx,bz]=bot
 const aboard=bz<11.75&&bz>.3&&Math.abs(bx)<1.18
 const recall=s.closing||s.left<24
 const gap=distance(bot,player)
 if(z>=11.75)s.crossed=true
 if(s.path.length&&distance(bot,s.path[0])<.0001){
  s.path.shift()
  if(!s.path.length)s.leaving=false
 }
 const meeting=Math.abs(x)<1.1&&Math.abs(bx)<.84&&bz>.5&&bz<12.6&&gap<2.1&&(bz-z)*along>0
 if(!recall&&meeting&&along>0&&!s.leaving){
  // Back out first, then step off the ramp to let the pilot pass.
  s.returning=false;s.leaving=true
  s.path=bz<11.75?[ramp]:[]
  s.path.push([x>0?-1.5:1.5,12.4])
 }else if(!s.returning&&(recall||along<0&&(meeting||s.crossed&&s.inPassage&&z<10.5&&!s.leaving))){
  s.returning=true;s.leaving=false
  s.path=(aboard?[]:outsideRoute(bot,ramp)).concat([aisle,post])
 }else if(s.returning&&!recall&&z>=11.75&&along>0){
  s.returning=false;s.path.length=0
 }
 if(s.order==='call'&&!s.returning&&gap<=1.6&&!meeting){
  s.path.length=0;s.leaving=false;s.order='hold';s.botActivity='Holding position'
  return bot
 }
 const call=s.order==='call',insideCall=call&&s.inPassage
 if(s.crossed&&aboard&&bz<=aftClearance&&!s.returning&&!s.leaving&&!insideCall&&s.order!=='hold'){
  s.path=bz>3?[ramp]:[aisle,ramp];s.leaving=true
 }
 const path=s.path
 if(s.returning)s.botActivity=path.length?'Returning to Ranger':'Aboard Ranger'
 else if(s.leaving)s.botActivity='Clearing ramp'
 else if(insideCall){
  if(!path.length||s.t>=s.nextJob){
   path.length=0
   if(!aboard)path.push(...outsideRoute(bot,ramp))
   else if(Math.abs(bx)>.01&&bz<3)path.push(aisle)
   path.push([0,z]);s.nextJob=s.t+.4
  }
  s.botActivity='Regrouping'
 }
 else if(!s.crossed&&!call){s.botActivity='Standing by';return bot}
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
  if(gap<=1.6)path.length=0
  else if(s.t>=s.nextJob&&(call||path.length||gap>2.4)){
   path.length=0
   path.push(...outsideRoute(bot,fieldTarget(x,z)))
   s.nextJob=s.t+.4
  }
  s.botActivity=path.length?'Regrouping':'Watching perimeter'
 }
 if(!path.length||s.returning&&bz>z&&s.inPassage&&z>home.z-crewClearance&&gap<1.6){s.paceBot=0;return bot}
 // A person stopped on the landing can occupy the center waypoint.
 // Use the low end of the ramp from the side in that case.
 if(path[0]===ramp&&z>=11.75&&distance(player,ramp)<1.1){
  path[0]=s.returning?[0,10.5]:[x>0?-1.45:1.45,11.4]
 }
 if(!aboard&&gap<3){
  const around=passPilot(bot,path[0],player)
  if(around)path.unshift(...around)
 }
 const goal=path[0],d=distance(bot,goal)
 const urgent=s.returning&&s.left<24||s.order==='call'||s.order==='follow'
 const fast=urgent&&d>(s.robotSpeed>2.6?3:9)&&!(Math.abs(bx)<1.55&&bz<12)
 const speed=fast?4.6:s.returning?2.36:1.75
 s.paceBot=(s.paceBot||0)+clamp(Math.min(speed,Math.sqrt(9*d))-(s.paceBot||0),-dt*5,dt*4)
 const k=Math.min(1,Math.max(.24,s.paceBot)*dt/Math.max(.000001,d))
 return [bx+(goal[0]-bx)*k,bz+(goal[1]-bz)*k]
}
