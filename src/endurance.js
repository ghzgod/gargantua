import {hubY} from './airframe'
import {deckCollisions} from './collision'
import {chair,knobs,breakers,dial} from './panels'
import * as T from 'three'
import {nodes,rooms,paths} from './layout'
import {group,batch,dark,metal,white,black,amber} from './model'
import {V} from './render'
import {U} from './flight'
const bone=0xbcb9ab,light=0xf2f1e7,gray=0x75797c,soft=0xe6e1d3,pad=0x303540,glow=0xffdca1,cyan=0x8be4dd
const tag=i=>i===12?'HUB':String(i+1).padStart(2,'0')
function sign(room,text,x,y,z,w,h,color='#9edfdc',angle=0){
 let cv=document.createElement('canvas'),s=cv.getContext('2d')
 cv.width=640;cv.height=128;s.fillStyle='#111a22';s.fillRect(0,0,640,128)
 s.fillStyle=color;s.fillRect(0,0,11,128);s.font='600 48px monospace';s.textAlign='center'
 s.fillText(text.toUpperCase(),320,81,588)
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));m.userData.sign=true;room.add(m);m.position.set(x,y,z);m.rotation.y=angle
}
function module(deck,i,av,solids){
 const n=nodes[i],grp=group(deck,n.x,0,n.z)
 grp.rotation.y=-i*Math.PI/6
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
  let door=(i!==12&&(Math.abs(k-7)<2||Math.abs(k-17)<2))||(i===0&&Math.abs(k-12)<2)||(i===12&&(k<2||k>22||Math.abs(k-12)<2))
  let window=(i===0&&(k<=3||k>=21))||([3,9,1,11].includes(i)&&(k<2||k>=23))
  let pt=(r,y)=>[Math.sin(a)*r,y,-Math.cos(a)*r]
  if(!door){
   if(!window){
    box(soft,...pt(3.69,1.53),1.01,3.19,.15,0,-a)
    for(let b=0;b<3;b++)box((k+b)%4===0?bone:light,...pt(3.56,.54+b*.98),.893,.878,.122,0,-a,0,.041)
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
 if(i!==12){
  for(let s of [-1,1]){
   let yaw=-s*7*Math.PI/12
   sign(grp,tag((i+s+12)%12)+' / '+rooms[(i+s+12)%12],s*3.1,2.73,.832,2.25,.285,'#94ebd3',yaw)
  }
 }
 if(i===12){
  sign(grp,'01   /   Command   ↑',0,2.65,-3.05,2.35,.355,'#ffb660')
  sign(grp,'RANGER   /   AFT',0,2.54,2.94,1.92,.32,'#ffcb89',Math.PI)
  sign(grp,'ENDURANCE   /   HUB',0,1.691,2.87,1.22,.196,'#99ffe6')
  // Replace the decorative dead end with an open, pressure-lined throat.
  // Bake only the jambs. A convex hull around an annulus would block its bore.
  for(const s of [-1,1]){
   box(gray,s*1.131,1.47,3.35,.96,3.18,.5)
   box(bone,s*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047)
   box(metal,s*.737,1,5.08,.196,2.02,3.52)
   for(let j=0;j<4;j++)emits(j===2?0x7affc3:glow,s*1.29,1.08+j*.102,2.997,.113,.039,.03)
  }
  const lining=group(grp),sleeve=batch(lining)
  sleeve.box(bone,0,2.437,3.32,1.57,1.62,.55)
  sleeve.box(dark,0,.238,3.31,1.45,.49,.5)
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,x=Math.sin(a),y=Math.cos(a)
   sleeve.box(i%3?soft:bone,x*.639,.988+y*.639,4.963,.177,.083,3.79,0,0,-a)
   sleeve.box(metal,x*.922,.988+y*.922,3.102,.263,.69,.113,0,0,-a)
   sleeve.cyl(dark,x*.819,.988+y*.819,3.029,.029,.048)
   if(i%6===3)sleeve.box(i===3||i===21?0xffefcf:0xffba57,x*.591,.988+y*.591,4.971,.045,.02,3.511,0,0,-a,0,1)
  }
  for(const [r,w,c] of [[.913,.048,metal],[.781,.052,black],[.69,.062,white]])sleeve.tor(c,0,.988,3.012,r,w)
  for(const z of [3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75]){
   sleeve.tor(z===5.79?amber:metal,0,.988,z,.599,.031)
   sleeve.tor(black,0,.988,z+.05,.596,.018)
  }
  for(let s of [-1,1])sleeve.rod(amber,[s*.501,.878,3.08],[s*.501,.878,6.76],.023,12)
  sleeve.finish()
  for(let s of [-1,1]){
   for(let j=0;j<3;j++){
    box(bone,s*2.08,.476+j*.792,-1.34,.775,.742,1.14,0,0,0,.095)
    box(dark,s*2.08,.53+j*.792,-.755,.34,.1,.047)
    box(amber,s*2.32,.65+j*.792,-.758,.098,.2,.04)
   }
   box(metal,s*2.97,1.38,0,.63,2.76,1.18);box(black,s*2.632,1.35,0,.07,2.1,1)
   for(let j=0;j<8;j++)emits(j%2?cyan:glow,s*2.575,.61+j*.17,.08,.04,.031,.75)
  }
 }else if(i===0){
  sign(grp,'Endurance   /   01',0,2.71,-3.27,2.15,.275)
  sign(grp,'Docking hub',0,2.68,3.09,2.15,.302,'#ffcb89',Math.PI)
  box(dark,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085)
  box(black,0,.911,-2.66,4.57,.14,.98,0,0,0,.044)
  chair(rack,0,.105,-.18)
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
  sign(grp,tag(i)+'  /  '+kind,0,2.54,-2.95,2.35,.35,i===6?'#97e6ff':'#ffce87')
  for(let s of [-1,1]){
   if(kind.includes('Main')){
    cyl(metal,s*1.59,1.37,-2.4,.74,2.68,0)
    for(let j=0;j<7;j++){
     cyl(j%2?dark:gray,s*1.59,.37+j*.34,-2.4,.82,.22,0)
     cyl(0x9fe5ff,s*1.59,.5+j*.34,-2.4,.756,.048,0,0,0,20,.756,1)
    }
    for(let j=0;j<3;j++)rod(amber,[s*(.22+j*.14),.12,-2.67],[s*(.22+j*.14),2.97,-2.67],.044)
   }else if(i===6){
    // Horizontal sealed caskets on a low insulated plinth, plates 15–18.
    const x=s*1.22,z=-1.574
    box(black,x,.233,z,1.09,.412,2.36,0,0,0,.108)
    box(gray,x,.448,z,1.025,.144,2.185,0,0,0,.065)
    box(soft,x,.567,z,1.145,.192,2.316,0,0,0,.071)
    box(pad,x,.673,z,1.089,.061,2.267,0,0,0,.03)
    box(white,x,.814,z,1.135,.268,2.285,0,0,0,.117)
    box(bone,x,.937,z-.039,.967,.068,1.875,0,0,0,.03)
    for(let a of [-1,1])for(let b of [-1,1]){
     box(black,x+.559*a,.687,z+.706*b,.062,.234,.226,0,0,0,.029)
     tor(gray,x+.603*a,.68,z+.706*b,.079,.014,0,Math.PI/2,0,24)
    }
    for(let i=0;i<6;i++)for(let j=0;j<5;j++){
     box(soft,s*(.259+i*.525),.294+j*.562,-2.962,.518,.55,.084,0,0,0,.026)
     if(j===3)emits(0xdce9e9,s*(.259+i*.525),2.032,-2.91,.488,.128,.021)
    }
    av.array(grp,x,1.205,-2.703,2,.39,.256)
    for(let j=0;j<9;j++)emits(j%3?cyan:glow,x-.301+j*.076,.559,z+1.163,.044,.024,.016)
   }else if(kind.includes('Cargo')){
    for(let x=0;x<2;x++)for(let y=0;y<3;y++){
     box(x===1?gray:bone,s*(.51+x),.447+y*.83,-2.21,.943,.782,.807,0,0,0,.073)
     box(dark,s*(.51+x),.58+y*.83,-1.792,.29,.097,.047)
     box(amber,s*(.81+x),.46+y*.83,-1.782,.065,.75,.052)
    }
   }else if(kind.includes('Habitat')){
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
}
function tube(deck,path,solids){
 let g=group(deck,...path.mid.toArray());g.rotation.y=path.yaw
 solids.attach(g)
 let {box,rod,finish}=batch(g),l=path.l-6.46,count=Math.round(l/1.26)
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
}
export function deck(scene,av){
 const deck=group(scene)
 let built=false,solids
 function update(g){
  deck.visible=g.linked&&g.view===1
  if(!deck.visible)return
  if(!built){
   solids=deckCollisions()
   nodes.forEach((v,i)=>module(deck,i,av,solids))
   paths.forEach(p=>tube(deck,p,solids))
   g.deckMove=solids.move
   built=true
  }
  deck.position.copy(g.body[1]).multiplyScalar(U);deck.quaternion.copy(g.stationQ);deck.position.add(V(0,hubY,0).applyQuaternion(g.stationQ))
 }
 update.release=g=>{
  if(!built)return
  deck.traverse(o=>{
   o.geometry?.dispose()
   if(o.userData.sign){o.material.map.dispose();o.material.dispose()}
  })
  deck.clear();solids=null;built=false;g.deckMove=null
 }
 return update
}
