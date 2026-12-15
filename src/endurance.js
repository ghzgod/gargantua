import * as T from 'three'
import {receiver} from './rendezvous'
import {deckCollisions} from './collision'
import {chair,knobs,breakers,dial,moveParts} from './panels'
import {rooms,commandSeat,floorR,roomScale,pitch,spokeZ,spokeRadius,hub,hubFloor,opening,bend,bendAngle,pieceFrame,windowRooms,windows,glazing} from './layout'
import {group,batch,dark,metal,white,black,amber} from './model'
import {cutMaterials} from './hullfit'
import {fractureReach} from './impacts'
import {V} from './render'
import {U} from './flight'
const bone=0xbcb9ab,light=0xf2f1e7,gray=0x75797c,soft=0xe6e1d3,pad=0x303540,glow=0xffdca1,cyan=0x8be4dd
const tag=i=>i===12?'HUB':String(i+1).padStart(2,'0')
function sign(room,text,x,y,z,w,h,color='#9edfdc',angle=0,roll=0){
 let cv=document.createElement('canvas'),s=cv.getContext('2d')
 cv.width=640;cv.height=128;s.fillStyle='#111a22';s.fillRect(0,0,640,128)
 s.fillStyle=color;s.fillRect(0,0,11,128);s.font='600 48px monospace';s.textAlign='center'
 s.fillText(text.toUpperCase(),320,81,588)
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}));m.userData.sign=true;room.add(m);m.position.set(x,y,z);m.rotation.set(0,angle,roll)
}
function module(plan,i,av,solids){
 // Built at full size in the plan, then scaled into the module's hull and bent onto the ring.
 const grp=group(plan,i*pitch,0,0)
 grp.scale.setScalar(roomScale)
 solids.attach(grp)
 let rack=batch(grp),{box,cyl,rod,tor,finish}=rack
 const emits=(col,x,y,z,w,h,d)=>box(col,x,y,z,w,h,d,0,0,0,0,1)
 const kind=rooms[i]
 for(let s of [0,1]){
  let y=s?3.14:-.09
  cyl(s?metal:gray,0,y,0,3.83,.18,0,0,0,24)
  for(let k=-2;k<=2;k++){
   let x=k*1.14,w=2*Math.sqrt(12.1-x*x)
   box(s?bone:pad,x,s?3.06:.004,0,1.08,.04,w)
   if(!s){
    for(let j=0;j<8;j++)box(dark,x,.028,(j-3.5)*w/8,1.018,.012,w/8-.047)
   }else emits(0xffefd6,x,3.031,0,.148,.02,w*.84)
  }
 }
 for(let k=0;k<24;k++){
  let a=k*Math.PI/12
  // Doors open along the ring (+X toward the next module); the forward bays carry windows.
  let door=Math.abs(k-6)<2||Math.abs(k-18)<2
  let window=(i===0&&(k<=3||k>=21))||(windowRooms.includes(i)&&i!==0&&(k<2||k>=23))
  let pt=(r,y)=>[Math.sin(a)*r,y,-Math.cos(a)*r]
  if(!door){
   if(!window){
    // Habitats wear the film's teal with the odd white quilted panel.
    const hab=rooms[i].includes('Habitat')
    box(hab?0x24474f:soft,...pt(3.69,1.53),1.01,3.19,.15,0,-a)
    for(let b=0;b<3;b++)box(hab?((k+b)%4===0?0xe4e2d8:0x2f5f6a):(k+b)%4===0?bone:light,...pt(3.56,.54+b*.98),.893,.878,.122,0,-a,0,.041)
    // Fit one padded wall facet beside the ladder, facing into Command.
    if(i===0&&k===14)sign(grp,'Spoke ↑ Hub',...pt(3.45,2.44),.79,.19,'#ffcb89',-a)
    for(let b=0;b<2;b++)box(gray,...pt(3.489,.78+b*.98),.21,.073,.043,0,-a)
   }else{
    box(dark,...pt(3.56,.38),1.04,.76,.27,0,-a)
    box(dark,...pt(3.56,2.822),1.06,.5,.26,0,-a)
   }
   let p=[3.56*Math.sin(a+.131),0,-3.56*Math.cos(a+.131)]
   rod(window?dark:gray,p,[p[0],3.08,p[2]],window?.035:.045)
   box(black,...pt(3.44,2.975),1.01,.22,.33,0,-a)
   box(0xffe6c4,...pt(3.26,2.93),.76,.062,.032,0,-a,0,0,1)
  }
 }
 // The module is deeper than the room, so each window looks out down a light well to the hull face.
 if(windowRooms.includes(i)){
  const hw=windows[i?1:0]/roomScale,face=glazing.face/roomScale,y0=glazing.sill/roomScale,y1=glazing.head/roomScale,t0=Math.asin(hw/3.6)
  const plate=(up,y)=>{
   const s=new T.Shape(),f=up?1:-1
   s.moveTo(-hw,f*face);s.lineTo(hw,f*face)
   for(let j=0;j<=12;j++){const t=t0-2*t0*j/12;s.lineTo(3.6*Math.sin(t),f*3.6*Math.cos(t))}
   rack.add(new T.ShapeGeometry(s).rotateX(up?-Math.PI/2:Math.PI/2),up?dark:gray,0,y,0)
  }
  plate(true,y0);plate(false,y1)
  const z0=Math.sqrt(3.6**2-hw**2)
  for(const s of [-1,1])box(gray,s*(hw+.03),(y0+y1)/2,-(z0+face)/2,.06,y1-y0,face-z0)
 }
 for(let s of [-1,1])sign(grp,tag((i+s+12)%12)+' / '+rooms[(i+s+12)%12],s*3.2,2.73,0,2.25,.285,'#94ebd3',-s*Math.PI/2)
 // Suspend the room name above the lockers and ahead of the drive drums.
 const labelZ=kind.includes('Main')?-1.49:i===0?-3.07:-2.77
 box(dark,0,2.71,labelZ-.044,2.44,.32,.068)
 for(const s of [-1,1])box(metal,s*.81,2.95,labelZ-.044,.06,.2,.05)
 sign(grp,i===0?'Endurance   /   01':tag(i)+'  /  '+kind,0,2.71,labelZ,2.13,.275,
  i===0?'#9edfdc':i===6?'#97e6ff':'#ffce87')
 if(i===0){
  box(dark,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085)
  box(black,0,.911,-2.66,4.57,.14,.98,0,0,0,.044)
  chair(rack,...commandSeat)
  for(let s of [-1,1]){
   chair(rack,s*1.48,.105,-.417)
   box(dark,s*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042)
   for(let j=0;j<3;j++)av.array(grp,s*.79,1.027+j*.271,-1.394,[2,7,5][j],.207,.167)
   for(let j=0;j<2;j++){
    breakers(rack,s*.79,1.753+j*.132,-1.427,5,j)
    dial(grp,rack,s*(.725+j*.128),2.042,-1.43,.059,s*(j+.45))
   }
   box(metal,s*.79,.53,-.695,.336,.71,1.52,0,0,0,.024)
   for(let j=0;j<4;j++){
    rod(black,[s*(.68+j*.066),.81,-.733],[s*(.68+j*.066),1.064,-.856],.016)
    cyl(j===3?amber:dark,s*(.68+j*.066),1.064,-.856,.044,.054,0,0,1.57)
   }
   av.array(grp,s*1.476,.928,-1.776,s>0?0:3,.482,.328,-.14)
   breakers(rack,s*1.48,.648,-1.813,9)
   box(dark,s*.387,2.212,-1.806,.778,.26,.44,.27)
   av.array(grp,s*.211,2.141,-1.55,s>0?6:8,.272,.18,.269)
   breakers(rack,s*.551,2.163,-1.566,5)
  }
  box(black,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035)
  for(let j=-1;j<2;j++){
   av.array(grp,j*.413,.943,-1.552,[1,4,3][j+1],.314,.229,-.199)
   breakers(rack,j*.413,.702,-1.589,6,j)
   knobs(rack,j*.413,.591,-1.582,5)
  }
  for(let k=0;k<18;k++){
   let x=-.568+k*.067
   box(0x51555a,x,1.091,-1.825,.06,.05,.22)
   emits(k%4?cyan:glow,x,1.092,-1.707,.039,.011,.01)
  }
  }else{
  for(let s of [-1,1]){
   if(kind.includes('Main')){
    cyl(metal,s*1.59,1.37,-2.4,.74,2.68,0)
    for(let j=0;j<7;j++){
     cyl(j%2?dark:gray,s*1.59,.37+j*.34,-2.4,.82,.22,0)
     cyl(0x9fe5ff,s*1.59,.5+j*.34,-2.4,.756,.048,0,0,0,20,.756,1)
    }
    for(let j=0;j<3;j++)rod(amber,[s*(.22+j*.14),.12,-2.67],[s*(.22+j*.14),2.97,-2.67],.044)
   }else if(i===6){
    // Cryo bay as filmed: pods on a tiled plinth, chamfered white lids with
    // three filler caps and a chrome LCD control over a dark quilted base;
    // small white wall tiles and rounded alcoves edged in black rubber.
    const x=s*1.22,z=-1.574,tile=0xe9e8e1,lid=0xe2e0d8,teal=0x1c3842,steel=0xb4b8bb
    box(tile,x,.07,z,1.52,.14,2.78,0,0,0,.02)
    for(let j=1;j<11;j++)box(0xc9c8c0,x,.142,z-1.39+j*.253,1.5,.004,.012)
    box(teal,x,.33,z,1.05,.38,2.3,0,0,0,.06)
    for(let j=0;j<3;j++)for(let a of [-1,1])box(0x12252c,x+a*.527,.22+j*.1,z,.012,.018,2.2)
    box(black,x,.53,z,1.1,.035,2.34,0,0,0,.015)
    box(lid,x,.68,z+.2,1.13,.26,1.94,0,0,0,.05)
    box(lid,x,.68,z-.98,.66,.26,.5,0,0,0,.04)
    for(let a of [-1,1]){
     box(lid,x+a*.4,.68,z-.82,.4,.26,.4,0,Math.PI/4,0,.04)
     box(dark,x+a*.24,.72,z-1.12,.16,.05,.11,-.5,0,0,.01)
     box(black,x+a*.569,.65,z+.6,.012,.06,.3)
    }
    for(const c of [-.6,.15,.72]){
     cyl(steel,x,.818,z+c,.085,.024,0,0,0,20)
     tor(0x8d9194,x,.83,z+c,.068,.011,Math.PI/2,0,0,20)
     box(0x7d8285,x,.834,z+c,.07,.012,.022)
    }
    box(steel,x+.27,.82,z+.36,.26,.03,.13,0,0,0,.01)
    emits(0x63dbe6,x+.27,.836,z+.36,.17,.004,.075)
    for(let j=0;j<9;j++)emits(j%3?cyan:glow,x-.301+j*.076,.44,z+1.16,.044,.024,.016)
    // Tile the back wall around one sealed alcove per side.
    const ax=s*1.68,ay=1.42
    for(let i=0;i<11;i++)for(let j=0;j<9;j++){
     const tx=s*(.13+i*.256),ty=.14+j*.256
     if(Math.abs(Math.abs(tx)-1.68)<.66&&Math.abs(ty-ay)<1.04)continue
     box(tile,tx,ty,-2.962,.246,.246,.06,0,0,0,.012)
    }
    box(black,ax,ay,-2.93,1.26,2.02,.12,0,0,0,.2)
    box(0x1f4650,ax,ay,-2.87,1.02,1.78,.02,0,0,0,.009)
    box(0xdfe3e1,ax+s*.08,ay+.18,-2.855,.36,.7,.03,0,0,0,.01)
    for(let j=0;j<4;j++)emits(j===1?0xff6a4a:0x8cf0c8,ax+s*.08-.1+j*.065,ay+.44,-2.838,.03,.03,.008)
    box(0x5b6166,ax-s*.27,ay-.08,-2.85,.16,.98,.05,0,0,0,.01)
    box(steel,ax+s*.08,ay-.42,-2.85,.44,.2,.06,0,0,0,.01)
    box(0xe0b022,s*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02)
    box(black,s*.5,1.32,-2.84,.13,.08,.01)
    av.array(grp,s*.5,1.93,-2.875,2,.34,.23)
   }else if(kind.includes('Cargo')){
    for(let x=0;x<2;x++)for(let y=0;y<3;y++){
     box(x===1?gray:bone,s*(.51+x),.447+y*.83,-2.21,.943,.782,.807,0,0,0,.073)
     box(dark,s*(.51+x),.58+y*.83,-1.792,.29,.097,.047)
     box(amber,s*(.81+x),.46+y*.83,-1.782,.065,.75,.052)
    }
   }else if(kind.includes('Habitat')){
    // Film habitat dressing on the free face between bunk and door: three
    // stacked locker ports in white rounded frames under a pressure gauge.
    const fa=s*Math.PI/3,at=(r,y)=>[Math.sin(fa)*r,y,-Math.cos(fa)*r]
    for(let j=0;j<3;j++){
     const y=.66+j*.74
     box(0xe7e5dc,...at(3.47,y),.6,.6,.05,0,-fa,0,.12)
     box(0x1d3138,...at(3.44,y),.44,.44,.02,0,-fa,0,.08)
     box(0x3f86b0,...at(3.43,y),.04,.4,.008,0,-fa,s*.785)
    }
    cyl(0xc9ccca,...at(3.46,2.7),.07,.04,Math.PI/2,-fa,0)
    for(let j=0;j<2;j++){
     box(dark,s*1.63,.32+j*1.07,-2.12,1.62,.25,.89)
     box(white,s*1.63,.547+j*1.07,-2.1,1.59,.24,.87,0,0,0,.078)
     box(bone,s*2.12,.748+j*1.07,-2.08,.452,.172,.71,0,0,0,.07)
     rod(metal,[s*.827,.75+j*1.07,-1.63],[s*2.42,.75+j*1.07,-1.63],.033)
    }
   }else{
    box(white,s*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088)
    for(let j=0;j<4;j++)box(dark,s*1.8,.47+j*.514,-1.86,.812,.37,.09)
   }
   box(metal,s*1.39,.71,2.47,1.11,1.35,.76)
   box(black,s*1.39,1.54,2.425,1.15,.68,.412)
   for(let k=0;k<6;k++)emits(k%2?cyan:glow,s*1.39,1.45+k*.057,2.206,.241+.064*k,.018,.042)
  }
 }
 finish()
 return grp
}
function tube(plan,u,solids,doors){
 // Runs along the ring between two module walls; local z is the walkway.
 let g=group(plan,u,0,0);g.rotation.y=Math.PI/2;g.scale.setScalar(roomScale)
 solids.attach(g)
 let {box,rod,finish}=batch(g),l=(pitch-2*3.23*roomScale)/roomScale,count=Math.round(l/1.26)
 box(metal,0,-.061,0,2.95,.162,l)
 box(gray,0,2.88,0,2.94,.18,l)
 for(let s of [-1,1]){
  box(bone,s*1.46,1.44,0,.16,2.83,l)
  rod(dark,[s*1.16,.933,-l/2],[s*1.16,.933,l/2],.062)
  rod(metal,[s*1.11,2.52,-l/2],[s*1.11,2.52,l/2],.118)
  for(let k=0;k<count;k++){
   let z=l*((k+.5)/count-.5),w=l/count
   box(k%3?soft:bone,s*1.33,1.4,z,.15,2.17,w-.047,0,0,0,.065)
   box(gray,s*1.238,1.62,z,.035,.817,w*.73)
   box(white,s*1.208,1.62,z,.036,.721,w*.64)
   box(dark,s*1.179,1.68,z,.033,.062,w*.251)
   box(pad,s*.53,.027,z,.986,.036,w-.042)
   for(let i=0;i<5;i++)box(black,s*.53,.05,z+(i-2)*.208,.927,.013,.126)
   box(0xffce86,s*1.106,.102,z,.076,.073,w*.92,0,0,0,0,1)
   box(dark,s*.76,2.781,z,.405,.071,w-.08)
   box(0xfff6dd,s*.76,2.735,z,.204,.04,w-.177,0,0,0,0,1)
   if(k%3===0){
    box(gray,s*1.173,1.431,z,.09,2.78,.111)
    box(dark,s*.61,2.659,z,1.14,.093,.132)
    box(amber,s*1.098,1.877,z,.049,.35,.095)
   }
  }
 }
 finish()
 // Pressure doors at both ends close when either side is open to vacuum.
 for(const end of [-1,1]){
  const d=new T.Mesh(new T.BoxGeometry(2.9,2.84,.09),bulkhead);d.position.set(0,1.42,end*(l/2-.05));d.visible=false;g.add(d)
  doors.push({mesh:d,room:((Math.round(u/pitch-.5)+(end>0?1:0))%12+12)%12})
 }
 return g
}

const bulkhead=new T.MeshStandardMaterial({color:0x8a7c4e,roughness:.6,metalness:.3})
const zAxis=V(0,0,1),tmp=V(),nrm=V()
// Split a batched mesh until no triangle spans more than 45 cm along the ring, then bend it.
// A is the piece's plan rotation and scale; positions come back in the piece's own frame.
function bent(geo,A,Ai){
 const names=Object.keys(geo.attributes),src=names.map(n=>geo.attributes[n]),pi=names.indexOf('position'),ni=names.indexOf('normal')
 const out=names.map(()=>[]),n=src[pi].count,verts=[]
 for(let i=0;i<n;i++){
  const v=src.map(a=>Array.from(a.array.subarray(i*a.itemSize,(i+1)*a.itemSize)))
  v[pi]=tmp.fromArray(v[pi]).applyMatrix4(A).toArray()
  if(ni>=0)v[ni]=nrm.fromArray(v[ni]).transformDirection(A).toArray()
  verts.push(v)
 }
 const emit=t=>{
  for(const v of t){
   tmp.fromArray(v[pi]);const f=bendAngle(tmp.x)
   bend(tmp).applyMatrix4(Ai)
   for(let j=0;j<names.length;j++){
    if(j===pi)out[j].push(tmp.x,tmp.y,tmp.z)
    else if(j===ni){nrm.fromArray(v[j]).applyAxisAngle(zAxis,f).transformDirection(Ai);out[j].push(nrm.x,nrm.y,nrm.z)}
    else out[j].push(...v[j])
   }
  }
 }
 const mid=(a,b)=>a.map((x,k)=>x.map((y,j)=>(y+b[k][j])/2))
 function split(t,depth){
  let e=-1,best=.45
  for(let k=0;k<3;k++){const d=Math.abs(t[k][pi][0]-t[(k+1)%3][pi][0]);if(d>best){best=d;e=k}}
  if(e<0||depth>8){emit(t);return}
  const a=t[e],b=t[(e+1)%3],c=t[(e+2)%3],m=mid(a,b)
  split([a,m,c],depth+1);split([m,b,c],depth+1)
 }
 for(let i=0;i<n;i+=3)split([verts[i],verts[i+1],verts[i+2]],0)
 const g=new T.BufferGeometry()
 names.forEach((name,j)=>g.setAttribute(name,new T.Float32BufferAttribute(out[j],src[j].itemSize)))
 geo.dispose()
 return g
}
// Move a piece built in the flat plan onto the ring: batched meshes bend vertex by vertex,
// small fittings (signs, screens, lamps) ride rigidly at their own spot on the curve.
function place(piece,u0){
 piece.updateMatrix()
 const A=piece.matrix.clone().setPosition(0,0,0),Ai=A.clone().invert(),qa=piece.quaternion.clone(),qi=qa.clone().invert()
 const walk=o=>{
  if(o.isMesh&&!o.isInstancedMesh&&o.geometry.userData.pieces){o.geometry=bent(o.geometry,A,Ai);return}
  if(o.isGroup&&!o.position.lengthSq()&&o.quaternion.w===1&&o.scale.x===1){o.children.forEach(walk);return}
  tmp.copy(o.position).applyMatrix4(A);const f=bendAngle(tmp.x)
  o.position.copy(bend(tmp).applyMatrix4(Ai))
  o.quaternion.premultiply(qi.clone().multiply(new T.Quaternion().setFromAxisAngle(zAxis,f)).multiply(qa))
 }
 piece.children.slice().forEach(walk)
 moveParts(piece,it=>{tmp.set(it.x,it.y,it.z).applyMatrix4(A);bend(tmp).applyMatrix4(Ai);it.x=tmp.x;it.y=tmp.y;it.z=tmp.z})
 pieceFrame(u0,piece);piece.quaternion.multiply(qa)
}
 // The hub drum on the spin axis, the docking throat and the spoke shaft down to Command,
// built directly in the station frame.
function hubAndSpoke(root){
 const grp=group(root),{box,cyl,rod,tor,add,finish}=batch(grp)
 const emits=(col,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>box(col,x,y,z,w,h,d,rx,ry,rz,0,1)
 const R=hub.radius,len=hub.front-hub.back,segs=6,seg=len/segs,mid=(hub.front+hub.back)/2
 for(let k=0;k<24;k++){
  const a=k*Math.PI/12,c=Math.cos(a),s=Math.sin(a),hatch=Math.abs(Math.atan2(s,c))<.62
  for(let j=0;j<segs;j++){
   const z=hub.back+(j+.5)*seg
   if(hatch&&Math.abs(z-spokeZ)<spokeRadius+.4)continue
   box((k+j)%4===0?bone:k%2?light:soft,c*(R+.07),s*(R+.07),z,.12,.6,seg-.05,0,0,a,.03)
   box(gray,c*(R+.22),s*(R+.22),z,.08,.64,seg,0,0,a)
  }
  if(k%3===0&&!hatch)box(gray,c*(R-.03),s*(R-.03),mid,.06,.08,len,0,0,a)
  if(k%6===3)emits(k===9?glow:0xfff2dc,c*(R-.04),s*(R-.04),mid,.02,.09,len*.86,0,0,a)
 }
 // A flat deck bridges the curved drum around the open ladder well.
 const lip=spokeZ+.7,far=spokeZ-.7
 for(const [from,to] of [[hub.back,far],[lip,hub.front]]){
  box(pad,hubFloor+.04,0,(from+to)/2,.08,2.42,to-from)
  for(let z=from+.12;z<to-.06;z+=.18)box(metal,hubFloor-.005,0,z,.012,2.31,.026)
 }
 for(const s of [-1,1]){
  box(pad,hubFloor+.04,s*(1.21+opening)/2,spokeZ,.08,1.21-opening,lip-far)
  box(amber,hubFloor-.012,s*(opening+.031),spokeZ,.025,.062,lip-far)
  box(amber,hubFloor-.012,0,spokeZ+s*.732,.025,1.36,.064)
 }
 // Handholds run fore and aft along the hub walls.
 for(let k=0;k<4;k++){
  const a=(k+.5)*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
  rod(metal,[c*1.92,s*1.92,hub.back+.45],[c*1.92,s*1.92,hub.front-.45],.026,8)
  for(const z of [hub.back+.6,mid,hub.front-.6])rod(gray,[c*1.92,s*1.92,z],[c*(R+.02),s*(R+.02),z],.02,6)
 }
 // Up in the hub is -X. Point down the spoke from the Ranger's sightline.
 cyl(soft,0,0,hub.back-.04,R+.28,.08,Math.PI/2,0,0,24)
 const guide=group(grp,0,0,hub.back+.1),panel=batch(guide)
 panel.box(dark,0,0,-.06,2.32,2.02,.1,0,0,0,.06)
 for(const x of [.08,.43,.78])for(const s of [-1,1])
  panel.box(0xffb660,x,s*.31,0,.74,.08,.018,0,0,-s*1.02,0,1)
 panel.finish()
 sign(guide,'Endurance / Hub',-.87,0,0,1.84,.31,'#99ffe6',0,Math.PI/2)
 sign(guide,'01 Command',-.44,0,0,1.84,.46,'#ffb660',0,Math.PI/2)
 // Fit the round passage through the bulkhead. Its liner overlaps the
 // narrower Ranger sleeve under the gasket so the joint stays light-tight.
 const t=hub.throat+.011,start=hub.front-.07,end=receiver+.039,depth=end-start,midZ=(start+end)/2
 add(new T.CylinderGeometry(t,t,depth,64,1,true),soft,0,0,midZ,Math.PI/2)
 add(new T.RingGeometry(t,1.08,64),bone,0,0,start)
 for(let s of [-1,1]){
  box(bone,s*(R+t+.3)/2,0,hub.front,R-t+.3,2*R+.6,.12)
  box(soft,0,s*(R+t+.3)/2,hub.front,2*t,R-t+.3,.12)
  emits(0xffefd5,-.69,s*.13,midZ,.026,.057,depth-.22)
  rod(amber,[-.093,s*.681,hub.front],[-.093,s*.681,receiver-.06],.023,12)
 }
 for(const z of [start,midZ,receiver-.047])tor(metal,0,0,z,t,.027)
 // Recessed pressure rings and segmented catches surround the open bore.
 for(const [r,w,c] of [[1.42,.046,gray],[1.34,.028,dark],[1.23,.048,metal],[1.16,.045,black],[1.1,.035,white]])tor(c,0,0,hub.front-.09,r,w)
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a)
  cyl(dark,c*1.3,s*1.3,hub.front-.09,.029,.08)
  cyl(gray,c*1.3,s*1.3,hub.front-.135,.018,.016,Math.PI/2,0,0,6)
  if(i%4===2){
   box(pad,c*1.3,s*1.3,hub.front-.15,.23,.31,.095,0,0,a,.02)
   box(bone,c*1.26,s*1.26,hub.front-.21,.22,.21,.062,0,0,a,.016)
   emits(glow,c*1.26,s*1.26,hub.front-.243,.027,.12,.008,0,0,a)
  }
 }
 // Spoke shaft along +X: quilted staves, light rings and a ladder that carries on to the Command floor.
 const x0=R+.12,x1=floorR-2.78,ladder=lip-.1
 for(let k=0;k<12;k++){
  const a=k*Math.PI/6,cy=Math.cos(a),cz=Math.sin(a)
  for(let x=x0;x<x1-.01;x+=2){
   const l=Math.min(2,x1-x)
   box(k%3?soft:bone,x+l/2,cy*(spokeRadius+.06),spokeZ+cz*(spokeRadius+.06),l-.04,.12,.66,a,0,0,.03)
  }
 }
 for(let x=x0+1.5;x<x1;x+=3){
  tor(0xfff2dc,x,0,spokeZ,spokeRadius-.03,.02,0,Math.PI/2,0,32,1)
  tor(gray,x+.12,0,spokeZ,spokeRadius-.01,.035,0,Math.PI/2,0,32)
 }
 for(const x of [x0-.05,x1])tor(metal,x,0,spokeZ,spokeRadius+.05,.07,0,Math.PI/2,0,32)
 for(const s of [-1,1]){
  const y=s*.23
  rod(metal,[hubFloor,y,ladder],[floorR,y,ladder],.022,8)
  rod(amber,[hubFloor,y,ladder],[hubFloor-.38,s*.43,ladder],.024,10)
  rod(amber,[hubFloor-.38,s*.43,ladder],[hubFloor-.38,s*.43,lip+.22],.024,10)
  rod(metal,[hubFloor-.38,s*.43,lip+.22],[hubFloor,s*.43,lip+.22],.024,10)
  for(let x=x0+.6;x<x1;x+=2.56)rod(metal,[x,y,ladder],[x,y,spokeZ+spokeRadius],.018)
 }
 for(let x=x0;x<floorR-.15;x+=.32)rod(gray,[x,-.23,ladder],[x,.23,ladder],.017,6)
 for(const x of [x0+.6,x1-.6])box(amber,x,0,ladder+.08,.4,.5,.02)
 finish()
 sign(grp,'Ranger   /   Aft',-1.68,0,hub.front-.1,1.6,.27,'#ffcb89',Math.PI,-Math.PI/2)
 return guide
}
const f3=x=>x.toFixed(3)
// Breaches knock holes through the same walls the hull lost; vented sections run red.
const ceilingOpening=`
 if(vCut.x>${f3(floorR-2.95)}&&vCut.x<${f3(floorR-2.5)}&&length(vCut.yz-vec2(0.,${f3(spokeZ)}))<${f3(spokeRadius-.03)})discard;`
const deckCut=`
 cutAlarm=0.;
 for(int i=0;i<8;i++){vec4 o=holes[i];if(o.w>0.&&distance(vCut,o.xyz)<o.w)discard;}
 float rho=length(vCut.xy);
 int room=rho>${f3(floorR-2.9)}?int(mod(floor(atan(vCut.y,vCut.x)/.5235988+.5),12.)):rho<${f3(hub.radius+.5)}&&vCut.z<7.?12:13;
 cutAlarm=vented[room];`
const alarmTint=`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11)))*vec3(1.5,.2,.14),cutAlarm*.72);`
export function deck(scene,av){
 const root=group(scene)
 let built=false,doors=[]
 const holes=Array.from({length:8},()=>new T.Vector4(0,0,0,-1)),vented=new Float32Array(14)
 const uniforms={holes:{value:holes},vented:{value:vented}}
 function build(g){
  const solids=deckCollisions()
  for(let i=0;i<12;i++)place(module(root,i,av,solids),i*pitch)
  for(let j=0;j<12;j++)place(tube(root,(j+.5)*pitch,solids,doors),(j+.5)*pitch)
  // The unrolled ring's seam sits mid-corridor; a copy of that corridor's walls guards the far side.
  const ghost=tube(new T.Group(),-.5*pitch,solids,[])
  ghost.traverse(o=>o.geometry?.dispose())
  // Cut the ceiling before adding the ladder that passes through it.
  // Both assemblies still respond to hull breaches and pressure alarms.
  const damage={frame:root,uniforms,after:alarmTint,
   declare:'uniform vec4 holes[8];uniform float vented[14];float cutAlarm;'}
  cutMaterials(root,{...damage,key:'deck',test:ceilingOpening+deckCut})
  update.guide=hubAndSpoke(root)
  cutMaterials(update.guide.parent,{...damage,key:'spoke',test:deckCut})
  g.deckMove=solids.move
  built=true
 }
 function update(g,near=g.linked){
  if(!built&&(near||g.linked))build(g)
  root.visible=built&&near
  if(!built)return
  root.position.copy(g.body[1]).multiplyScalar(U);root.quaternion.copy(g.stationQ)
  const hits=g.damage.filter(e=>e.station).slice(-8)
  holes.forEach((h,i)=>{const e=hits[i];if(e)h.set(e.station.x,e.station.y,e.station.z,.42*fractureReach(e));else h.w=-1})
  for(let i=0;i<14;i++){const s=g.sections['E'+i];vented[i]=s?.area&&s.pressure<60?1:0}
  for(const d of doors)d.mesh.visible=!!vented[d.room]
 }
 update.release=g=>{
  if(!built)return
  root.traverse(o=>{
   o.geometry?.dispose()
   if(o.userData.sign){o.material.map.dispose();o.material.dispose()}
  })
  root.clear();doors=[];built=false;g.deckMove=null;update.guide=null
 }
 return update
}
