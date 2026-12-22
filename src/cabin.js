import {astronaut} from './suit'
import {deckY,seatX,seatZ,pilotRiser,floorPort,transom} from './airframe'
import {floorInterface,pressureFace} from './model'
import {fitInside} from './hullfit'
import {walker} from './sable'
import * as T from 'three'
import {group,batch,white,dark,metal,amber,black} from './model'
import {U} from './flight'
import {frameAt,toStation} from './layout'
import {V,clamp} from './render'
import {chair,knobs,breakers,dial} from './panels'
export function cabin(scene,av){
 const room=group(scene),rack=batch(room),{box,rod,cyl,finish}=rack
 const seats=[]
 function seat(x,z){
  const rise=z===seatZ?pilotRiser:0
  const pivot=group(room,x,.34+rise,z),b=batch(pivot)
  chair(b,0,-.34,0);b.finish();seats.push(pivot)
  box(black,x,.082,z,.645,.11,.563,0,0,0,.033)
  cyl(metal,x,.173+rise/2,z,.23,.118+rise,0,0,0,24)
  for(const a of [-1,1])cyl(0xa6a7a5,x+.281*a,.268+rise,z,.084,.093,0,0,Math.PI/2)
 }
 const lit=(x,y,z,w,h,d)=>box(0xffedd6,x,y,z,w,h,d,0,0,0,0,1)
 const aluminum=0xa9a89f,gunmetal=0x323640
 box(dark,0,-.08,.32,4,.16,6.1)
 box(gunmetal,0,2.26,1.947,4,.15,2.86)
 for(let a of [-1,1])box(dark,a*1.43,1.11,3.3,1.27,2.38,.2)
 box(dark,0,2.11,3.3,1.61,.26,.23)
 box(black,0,.4,-1.62,4,.82,.33)
 // Longitudinal keel and the overhead instrument trunk.
 box(0x161921,0,2.167,.49,.695,.23,4.27,0,0,0,.052)
 // The central stack flares into a two-row navigation panel above the throttle.
 box(0x16181d,0,1.41,-1.066,.52,1.29,.341,-.18,0,0,.05)
 box(0x262930,0,1.405,-.91,.533,1.31,.218,0,0,0,.021)
 for(let row=0;row<2;row++)for(let col=-1;col<=1;col++)
  av.array(room,col*.188,.966+row*.197,-.723,[0,3,2,5,4,7][row*3+col+1],.116,.122)
 av.array(room,0,1.402,-.722,3,.234,.155)
 av.array(room,0,1.662,-.691,5,.24,.167,.24)
 breakers(rack,0,1.819,-.652,8)
 knobs(rack,0,.777,-.732,6)
 box(dark,0,.48,-.201,.473,.618,1.146,0,0,0,.058)
 for(let j=0;j<7;j++){
  box(black,0,.793,-.61+j*.139,.4,.023,.12)
  for(let i=0;i<5;i++){
   let x=(i-2)*.07,z=-.607+j*.139
   cyl(i%2?metal:gunmetal,x,.825,z,.022,.04,0,0,0,10)
   box((i+j)%3?white:amber,x,.848,z,.006,.003,.022,0,.3*j,0,0,1)
  }
 }
 // Brushed aluminum cap on the aft end of the center console, lettered TARS where the robot locks in
 // between the pilots (film still 40), with the rows of round holes along its face.
 box(aluminum,0,.47,.392,.49,.64,.05,0,0,0,.012)
 for(let i=0;i<2;i++)for(let j=0;j<5;j++)cyl(black,(i-.5)*.29,.26+j*.06,.418,.013,.01,Math.PI/2,0,0,10)
 {
  const cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=512;cv.height=128
  c.font='700 92px sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.fillStyle='rgba(255,255,255,.55)';c.fillText('TARS',259,68)
  c.fillStyle='#2b2d2f';c.fillText('TARS',256,64)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const plate=new T.Mesh(new T.PlaneGeometry(.36,.09),new T.MeshStandardMaterial({map,transparent:true,roughness:.45,metalness:.4,depthWrite:false}))
  plate.position.set(0,.66,.4185);room.add(plate)
 }
 // Laptop on a swing arm above and outboard of the pilot, screen turned to the left seat (film still 42).
 {
  const arm=[-1.36,2.2,-.24],hub=[-1.36,1.9,-.24]
  rod(metal,arm,hub,.022)
  rod(metal,hub,[-1.3,1.82,-.17],.018)
  const lap=group(room,-1.3,1.78,-.17)
  lap.rotation.set(.55,.67,0,'YXZ')
  const b=batch(lap)
  b.box(0x2a2c30,0,0,0,.34,.022,.24,0,0,0,.008)
  b.box(0x17191c,0,.012,.01,.3,.003,.14)
  b.box(metal,0,-.016,-.05,.07,.012,.07)
  b.finish()
  av.array(lap,0,.1,-.13,5,.29,.18,-.15)
 }
 for(let s of [-1,1]){
  let x=s*seatX
  // Paired recessed side lights behind the flight consoles.
  for(const [a,b] of [[-2.35,-.06],[1.36,3.27]])box(black,s*1.94,1.04,(a+b)/2,.225,2.44,b-a)
  for(const y of [.812,1.482,2.152]){
   box(0x9c988e,s*1.826,y,.65,.23,.123,1.42,0,0,0,.027)
  }
  for(const y of [1.147,1.817]){
   for(const [r,w,col] of [[.135,.045,0x151617],[.112,.022,0xd7d3c5]]){
    const pts=[]
    for(let i=0;i<4;i++)for(let j=0;j<=5;j++){
     const a=(i+j/5)*Math.PI/2
     pts.push([s*(1.81+w),y+(i<2?.166:-.166)+r*Math.sin(a),.65+(i===0||i===3?.53:-.53)+r*Math.cos(a)])
    }
    for(let i=0;i<pts.length;i++)rod(col,pts[i],pts[(i+1)%pts.length],w)
   }
   for(const a of [-1,1]){
    box(0xbab9af,s*1.843,y,.65+a*.684,.228,.61,.112,0,0,0,.027)
    for(let i=-1;i<=1;i++)cyl(metal,s*1.719,y+.21*i,.65+a*.685,.011,.022,0,0,Math.PI/2)
   }
  }
  box(metal,s*1.83,.41,.26,.23,.82,5.42)
  for(let j=0;j<8;j++){
   let z=-1.52+j*.62
   if(j>4){
    box(0xbbbab2,s*1.766,1.503,z,.14,1.21,.606,0,0,0,.041)
    box(0x666863,s*1.692,1.567,z,.034,.782,.457,0,0,0,.012)
    box(0x242732,s*1.665,1.567,z,.028,.659,.398)
    box(metal,s*1.633,1.726,z,.058,.055,.23)
    rod(white,[s*1.575,1.067,z-.229],[s*1.575,1.067,z+.229],.019)
   }
   box(0x818893,s*.968,.011,z,.994,.021,.587)
   box(black,s*.968,.024,z,.86,.021,.481,0,0,0,.01)
   if(j>2)lit(x,2.17,z,.18,.051,.47)
  }
  for(let side of [-1,1]){
   let a=x+side*.543
   rod(dark,[a,2.133,-1.12],[a,2.133,2.67],.071)
   if(side===1)for(let z of [-1.12,-.586,-.056,.474]){
    box(black,x,2.148,z,1.072,.174,.118,0,0,0,.025)
    box(0x747573,x,2.081,z,1.015,.031,.11)
    lit(x,2.063,z,.741,.01,.026)
   }
   if(side===1)for(let j=0;j<4;j++)dial(room,rack,s*.211,1.342+j*.11,-.733,.041,j-1)
  }
  for(let j=0;j<3;j++){
   let z=-.94+j*.56
   box(metal,s*1.633,1.78,z,.102,.946,.095,0,0,s*.389,.024)
   rod(0x656765,[s*1.443,2.023,z],[s*1.443,2.023,z+.436],.026)
  }
  // Pale welded window reveals, broad at the shoulder and tight at the keel.
  const rail=[[.495,1.763,-1.14],[1.197,1.763,-1.14],[1.292,1.692,-1.23],[1.37,1.32,-1.58],[.423,1.32,-1.58]]
  // Tie the glazing to the overhead panel, shoulder post and center stack.
  // The return behind the seal blocks the sliver of sky outside the frame.
  const reveal=[[.16,2.1,-1.08],[1.52,2.04,-1.08],[1.77,1.55,-1.16],[1.69,.89,-1.42],[.16,.89,-1.42]]
  const sidePoint=([x,y,z])=>[s*x,y,z]
  for(let i=0;i<rail.length;i++){
   const j=(i+1)%rail.length
   const [u,v,w]=rail[i],[u1,v1,w1]=rail[j]
   rack.patch(gunmetal,sidePoint(rail[i]),sidePoint(rail[j]),sidePoint(reveal[j]),sidePoint(reveal[i]))
   rod(0x272b2f,[s*u,v,w],[s*u1,v1,w1],.058,8)
   rod(0xbab9ad,[s*u,v,w+.036],[s*u1,v1,w1+.036],.034,8)
   for(const f of [.15,.85])cyl(metal,s*(u+(u1-u)*f),v+(v1-v)*f,w+(w1-w)*f+.069,.009,.009,Math.PI/2,0,0,8)
  }
  for(const z of [-.54,.02,.58,1.14]){
   const y=1.852+.055*(z+.54)
   box(0x514f48,x,y,z,.938,.058,.079,0,0,0,.017)
   lit(x,y-.032,z,.721,.01,.028)
   for(const a of [-1,1])box(metal,x+a*.384,y-.018,z,.041,.067,.11)
  }
  box(dark,x,.61,-1.103,1.178,.651,.68,0,0,0,.047)
  for(let a of [-1,1]){
   let x0=x+a*.493
   rod(0x555453,[x0,1.025,-1.207],[x0,1.098,-1.111],.012)
   rod(0x5c5b58,[x0,1.098,-1.111],[x0-a*.143,1.098,-1.111],.012)
   rod(0x555453,[x0-a*.143,1.098,-1.111],[x0-a*.143,1.025,-1.207],.012)
  }
  for(let j=-4;j<=4;j++){
   box(black,x+j*.075,.968,-1.124,.069,.021,.203)
   for(let k=0;k<6;k++)box(0x4d5053,x+j*.075,.98,-1.206+k*.032,.064,.007,.012)
  }
  box(black,x,.907,-1.1,1.18,.107,.678,0,0,0,.031)
  for(let i=0;i<3;i++)av.array(room,x+(i-1)*.349,.841,-.66,[1,4,3,2,7,6][i+(s>0?3:0)],.256,.19,-.148)
  for(let j=0;j<3;j++){
   breakers(rack,x+(j-1)*.345,.628,-.693,5,j)
   knobs(rack,x+(j-1)*.345,.503,-.685,4)
  }
  box(gunmetal,x,1.006,-.891,1.069,.069,.205,0,0,0,.012)
  for(let i=-6;i<=6;i++){
   let a=x+i*.077
   box(black,a,1.011,-.787,.068,.046,.017)
   box(i%5?0xcad3ca:amber,a,1.012,-.774,.032,.006,.008,0,0,0,0,1)
  }
  // Outboard electrical rack, analog instruments and annunciator panel.
  box(gunmetal,s*1.579,.849,-.912,.346,.904,.449,0,0,0,.039)
  for(let j=0;j<2;j++)for(let v=0;v<2;v++)dial(room,rack,s*(1.498+j*.148),.932+v*.148,-.664,.065,j*2.7-v*1.63)
  av.array(room,s*1.574,1.238,-.662,s>0?8:2,.231,.135)
  for(let j=0;j<3;j++)breakers(rack,s*1.563,.535+j*.124,-.661,5,j)
  av.array(room,s*.434,1.661,-.879,5,.193,.139,.31)
  seat(x,seatZ);seat(x,1.76)
  // Recessed overhead breakers and bus indication above the aisle.
  for(let j=0;j<7;j++){
   const z=-.57+.352*j
   box(black,s*.169,2.04,z,.292,.05,.314,0,0,0,.013)
   for(let k=0;k<4;k++){
    const a=z+(k-1.5)*.069
    cyl(metal,s*.118,2.003,a,.023,.042,0,0,0,8)
    rod(white,[s*.118,1.985,a],[s*.14,1.954,a+.01],.008)
    box(k===1?amber:k===2?0xa72a22:0x9acab9,s*.248,2.01,a,.052,.016,.028,0,0,0,0,1)
   }
  }
  for(let j=0;j<12;j++){
   let z=.176+j*.235
   box(black,s*.184,.017,z,.333,.028,.213)
   for(let k=0;k<5;k++)box(0x62605d,s*.184,.038,z+(k-2)*.038,.311,.014,.017)
  }
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   let u=s*(.892+j*.235),v=.22+.272*k
   box((j+k)%3?0x8e8171:0x9c9081,u,v,3.051,.235,.268,.086,0,0,0,.041)
   cyl(0x6a6158,u,v,3.004,.012,.007)
  }
  if(s<0){
   const comm=group(room,-1.23,1.38,2.968);comm.rotation.y=Math.PI
   av.array(comm,0,0,0,2,.427,.309)
   const b=batch(comm);breakers(b,0,-.266,0,8);knobs(b,0,-.412,0,6);b.finish()
  }
  for(let i=0;i<5;i++){
   const y=1.029+i*.212
   box(0x25272a,s*1.548,y,3.006,.061,.16,.053)
   lit(s*1.548,y,2.974,.025,.052,.01)
  }
  // Raised backlit switch plate alongside the cyan flight displays.
  const pad=group(room,s*1.378,.814,-.566)
  pad.rotation.set(-.21,-s*.32,0,'YXZ')
  const keys=batch(pad)
  keys.box(0x666560,0,0,0,.172,.291,.051,0,0,0,.011)
  keys.box(black,0,0,.026,.153,.277,.01)
  for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){
   let x=i*.046,y=j*.049
   keys.box(0x3c3934,x,y,.041,.041,.043,.017,0,0,0,.004)
   keys.box(j===2||j===-2&&i===1?amber:0xe9ebd2,x,y,.05,.028,.017,.002,0,0,0,0,1)
   for(let k=0;k<2;k++)keys.box(black,x-.006+k*.011,y,.052,.003,.009,.001,0,0,(j+i)*.3)
  }
  keys.finish()
  let hand=x+.285
  rod(metal,[hand,.39,-.144],[hand,.786,-.197],.032)
  for(let i=0;i<5;i++)cyl(black,hand,.573+.026*i,-.168,.069-.007*i,.03,0)
  box(black,hand,.803,-.186,.097,.192,.126,.184,0,0,.029)
  box(0xa32a19,hand,.902,-.187,.04,.027,.039)
  cyl(metal,hand,.849,-.106,.02,.031)
  box(0x393d43,s*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06)
  for(let k=0;k<8;k++)box(black,s*1.17,1.8-k*.081,3.066,.63,.023,.064)
 }
 // The rounded passage is open all the way to the aft pressure hatch.
 for(const s of [-1,1]){
  const corner=(r,a,z)=>[s*(.47+r*Math.cos(a)),1.525+r*Math.sin(a),z]
  for(let i=0;i<12;i++){
   const a=i*Math.PI/24,b=a+Math.PI/24
   for(const [r,R,z,c] of [[.217,.264,3.051,0x353639],[.264,.36,3.04,0xcac6b9],[.36,.41,3.057,0x797871]]){
    rack.patch(c,corner(r,a,z),corner(R,a,z),corner(R,b,z),corner(r,b,z))
    rack.patch(c,corner(r,a,z),corner(r,b,z),corner(r,b,3.37),corner(r,a,3.37))
   }
  }
  box(0xcac6b9,s*.784,.766,3.156,.098,1.53,.232,0,0,0,.014)
  box(0x353639,s*.71,.766,3.21,.049,1.53,.32)
  for(let i=0;i<12;i++)box(metal,s*.784,.106+i*.117,3.034,.058,.009,.012)
  box(0x99978c,s*.31,1.823,3.041,.083,.176,.039,0,0,0,.009)
  for(const k of [-1,1])cyl(dark,s*.31,1.823+k*.055,3.064,.012,.012)
 }
 box(0xcac6b9,0,1.84,3.157,.94,.197,.23)
 box(0x353639,0,1.725,3.21,.94,.035,.317)
 box(0x454749,0,1.984,3.28,1.53,.111,.24)
 box(0x454749,0,-.041,5.64,1.77,.082,5.18)
 box(0x676863,0,1.951,5.69,1.77,.076,4.96)
 for(let side of [-1,1]){
  box(0x97958c,side*.884,.952,5.67,.132,1.91,5)
  rod(metal,[side*.718,.913,3.33],[side*.718,.913,6.99],.026)
  for(let i=0;i<8;i++){
   const z=3.41+i*.635
   box(0x444642,side*.794,.953,z,.08,1.91,.083)
   box(0xc3bfb0,side*.808,1.359,z+.302,.035,.507,.505,0,0,0,.017)
   box(black,side*.799,.442,z+.302,.052,.377,.505,0,0,0,.026)
   for(let j=0;j<5;j++)box(metal,side*.769,.306+j*.067,z+.302,.022,.028,.433)
   box(0xbdbbb1,side*.667,1.792,z+.32,.37,.09,.59,0,0,-side*.75)
   lit(side*.434,1.883,z+.32,.08,.066,.5)
   for(let j=0;j<5;j++)if(Math.abs(z+j*.125-.041-floorPort.z)>.815)box(metal,side*.378,.007,z+j*.125-.041,.706,.021,.081)
   box(amber,side*.682,.027,z+.14,.042,.021,.222,0,0,0,0,1)
  }
  box(dark,side*.845,.935,8.17,.119,1.989,.193)
  box(white,side*.83,.925,8.25,.078,1.898,.062)
  for(let j=0;j<9;j++)cyl(metal,side*.831,.113+.2*j,8.297,.018,.024)
 }
 box(dark,0,1.906,8.17,1.73,.107,.166)
 lit(0,1.84,8.117,.612,.048,.095)
 finish()
 // The scan stops short of the transom. Bridge it to the outer sill on
 // every flight, stopping just inside the hinged hatch.
 const liner=group(room,0,-deckY,0),seal=batch(liner)
 // Back the overhead panels all the way to the aisle. The outer roof
 // slopes down over the last bay, below the top of the cabin panels.
 seal.box(0x454644,0,1.056,4.63,1.79,.059,3.04)
 seal.box(0x656764,0,.919,6.53,1.8,.086,.98,.327)
 seal.box(0x242931,0,.764,6.98,1.72,.078,.152)
 for(const s of [-1,1]){
  seal.box(0x4a4b49,s*.859,.098,5.08,.087,1.95,3.98)
  seal.box(0x343536,s*.488,.933,6.34,.12,.064,.64,.327)
  seal.box(0xffecd4,s*.488,.898,6.33,.075,.019,.54,.327,0,0,0,1)
  for(let i=0;i<5;i++){
   const z=3.47+i*.625
   if(s===1)seal.box(0x343637,0,1.019,z,1.63,.036,.044)
   seal.box(0x33363a,s*.458,1.004,z+.29,.115,.057,.534)
   seal.box(0xffebce,s*.458,.973,z+.29,.081,.017,.475,0,0,0,0,1)
  }
  seal.box(0x918e85,s*.802,.08,7.53,.127,1.91,1.23)
  seal.box(0x6a6964,0,s*.792,7.53,1.62,.105,1.23)
  for(let j=0;j<4;j++){
   const z=7.03+j*.35
   seal.box(metal,s*.739,0,z,.038,1.49,.045)
   seal.box(metal,0,s*.739,z,1.48,.038,.045)
  }
  seal.box(0xffefd6,s*.53,.726,7.53,.062,.025,1.13,0,0,0,0,1)
  seal.rod(amber,[s*.7,.093,6.94],[s*.7,.093,8.1],.023)
  seal.box(0x777771,0,s*.94,6.97,1.8,.4,.12)
 }
 seal.finish()
 const floor=floorInterface(room,true)
 // The folded ramp backs the sealed aft hatch.
 const rear=group(room,0,0,transom-.24),bulk=batch(rear)
 bulk.box(0x33383d,0,.937,0,1.655,1.95,.083)
 for(const i of [-1,1]){
  bulk.box(0x666762,i*.766,.96,-.061,.069,1.846,.071)
  for(let j=0;j<5;j++)bulk.box(0xffbe61,i*.758,.4+.241*j,-.105,.024,.088,.012,0,0,0,0,1)
 }
 bulk.finish()
 const outer=pressureFace(rear,true,true)
 outer.rotation.y=Math.PI;outer.position.set(0,-deckY,-.091)
 const pilot=astronaut(seats[0])
 pilot.seated()
 const stationCrew=group(scene),unit=walker(room),bot=unit.bot
 bot.position.set(1.055,0,2.754);bot.rotation.y=Math.PI

 let step=0
 function update(g,sound,dt){
  pilot.root.visible=g.view!==1&&g.inRanger&&!g.walk&&!g.aboardWalk&&!g.surface?.out&&!g.eva
  rear.visible=g.openPort<.01&&!(g.surface?.hatch>0)
  bot.visible=!g.surface?.out&&!g.surface?.hatch
  // Drawn whenever the eye is aboard or close enough to see in through the windows.
  room.visible=g.view===1||!!g.surface?.out||g.cabinInView
  if(!room.visible){bot.visible=false;return}
  {
   const pitch=clamp(-g.omega.x*.35-(g.surface?.pitch||0)*.18+g.thrust*.041,-.16,.22)
   const bank=clamp(-g.omega.z*.29-(g.surface?.bank||0)*.44,-.15,.15)
   for(const pivot of seats){
    const f=1-Math.exp(-dt*3.2)
    pivot.rotation.z+=(bank-pivot.rotation.z)*f;pivot.rotation.x+=(pitch-pivot.rotation.x)*f
   }
   const b=g.tars
   if(g.linked&&b.zone&&b.zone!=='ranger'){
    if(bot.parent!==stationCrew)stationCrew.add(bot)
    stationCrew.position.copy(g.body[1]).multiplyScalar(U)
    stationCrew.quaternion.copy(g.stationQ)
    if(b.zone==='ring')toStation(b.x,0,b.z,bot.position)
    else bot.position.set(b.y+1,b.x,b.z)
    frameAt(bot.position,b.zone,bot.quaternion)
    bot.rotateY(b.yaw)
   }else{
    if(bot.parent!==room)room.add(bot)
    bot.position.set(b.x,0,b.z);bot.rotation.set(0,b.yaw??Math.PI,0)
   }
   const phase=(b.stride||0)*3.59%(Math.PI*2)
   if((g.surface||g.linked&&!g.weightless)&&b.moving&&phase<step&&bot.visible&&bot.position.distanceTo(g.walkPos)<6)sound.clunk(.32)
   step=phase
   unit.pose(phase,b.moving?1:0,sound.level,b.moving)
  }
  unit.refresh(g,sound)
 }
 function eye(out,g){
  out.copy(g.walkPos)
  // Duck into the narrower pressure sleeve without putting the eye
  // inside the overhead seal. Meet the other ship at the shared axis.
  if(g.inRanger&&g.walk){
   out.y=T.MathUtils.lerp(out.y,1.21,T.MathUtils.smootherstep(out.z,5.25,6.83))
   if(g.linked)out.y=T.MathUtils.lerp(out.y,-deckY,T.MathUtils.smoothstep(out.z,5.25,7.36))
  }
  if(g.inRanger&&!g.walk&&!g.seatMove){
   const seat=seats[0]
   out.sub(seat.position).applyQuaternion(seat.quaternion).add(seat.position)
  }
  return out
 }
 // The cabin rides in the hull's own frame, so the inside and the outside can never part.
 const hullFromWorld=new T.Matrix4()
 function follow(body){
  // The ship moved since the previous render, including across scene changes.
  body.updateWorldMatrix(true,false)
  body.matrixWorld.decompose(room.position,room.quaternion,room.scale)
  room.position.add(V(0,deckY,0).applyQuaternion(room.quaternion))
  hullFromWorld.copy(body.matrixWorld).invert()
 }
 function fit(ceiling){
  // The walker can leave the hull. Only the fixed interior gets the hull cut.
  const aboard=bot.parent===room
  if(aboard)room.remove(bot)
  // These parts form the missing shell itself. Cutting them against the
  // sampled mesh opens the aft wall directly onto the sky.
  room.remove(liner,rear)
  fitInside(room,ceiling,hullFromWorld)
  room.add(liner,rear)
  if(aboard)room.add(bot)
 }
 return {room,update,bot,floor,rear,seats,eye,follow,fit}
}
