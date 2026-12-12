import {propulsion,relativeSpeed} from './power'
import {contactRange} from './rendezvous'
import * as T from 'three'
import {group,batch,white,dark,metal,amber,black} from './model'
import {orbital,secs,U} from './flight'
import {horizon} from './render'
const graphite=0x20232b,alloy=0x7b7f81,ivory=0xd9d8c8,button=0x41444a,orange=0xffac41
// A single set of live displays is shared by the two flight decks.
export function instruments(){
 let displays=Array.from({length:6},()=>{
  let cv=document.createElement('canvas');cv.width=448;cv.height=332
  let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  let mat=new T.MeshBasicMaterial({map:t})
  return {mat,t,c:cv.getContext('2d')}
 })
 let then=-1
 function update(g){
  if(g.view!==1||g.t>then&&g.t-then<.12)return
  then=g.t
  let info=orbital(g.r,g.spin),spd=g.sol?9.69:g.speed??info.speed
  let values=[['PROPULSION',(g.carrier?g.endFuel:g.fuel).toFixed(1)+' %', 'FUEL', 'THR', Math.round(g.thrust*100)+' %'],['VELOCITY',Math.round(spd).toLocaleString('en-US'),'KM / S','ORBIT',(info.period/3600).toFixed(2)+' H'],['CHRONO',secs(g.local),'SHIP','EARTH',secs(g.far)],['ORBITAL MAP','','','ALT',Math.round(147.66*(g.r-horizon(g.spin)))+' M KM'],['ATTITUDE','','','ROLL',(g.omega.z*57.2958).toFixed(1)+' DEG/S'],['TRAJECTORY',g.auto?'AUTO':'MANUAL','NAV','SPIN',g.spin.toFixed(3)]]
  const docking=relativeSpeed(g)
  if(docking){
   const {label,percent}=propulsion(g)
   values[0][3]=label==='Reverse'?'REV':label==='RCS'?'RCS':'THR'
   values[0][4]=percent
   values[1]=['RELATIVE',g.vel.length()?(g.vel.length()*U).toFixed(2):'0.00','M/S','PORT',Math.max(0,g.range-contactRange).toFixed(2)+' M']
   values[3]=['AFT GUIDANCE','','','OFFSET',g.offset.toFixed(2)+' M']
   values[5]=['ROLL ERROR',g.phase.toFixed(1),'DEG','SPIN ERR',g.spinError.toFixed(2)+' DEG/S']
  }
  if(g.entry||g.surface){
   const f=g.entry||g.surface,h=g.entry?f.alt:f.h
   values[0]=['THRUST',Math.round(g.thrust*100)+' %','MAIN','LIFT',Math.round(g.liftPower*100)+' %']
   values[1]=['VERTICAL SPEED',Math.abs(f.sink).toFixed(1),'M/S',f.sink<0?'UP':'DOWN',Math.ceil(h)+' M']
   if(f.flood&&f.flood!=='ready'){
    values[0]=['INTAKE',Math.ceil(f.water*100)+' %','WATER','PRESS',Math.round(f.charge*100)+' %']
    values[1]=['SEA STATE',Math.round(f.heave)+' M','SWELL','PITCH',Math.round(f.pitch*57.3)+' DEG']
   }
   values[5]=f.flood&&f.flood!=='ready'?['ENGINE',f.flood.toUpperCase(),'','RPM',Math.round(f.spool*100)+' %']:['APPROACH',g.gearTravel>.99?'LOCKED':g.gearTravel>.01?'MOVING':'UP','GEAR','RADAR',Math.round(h)+' M']
  }
  displays.forEach(({c,t},i)=>{
   let [heading,val,unit,k,v]=values[i]
   let col=i===0||i===2?'#a2edbf':'#8de1fc'
   c.fillStyle='#061116';c.fillRect(0,0,448,332)
   c.strokeStyle='#1b3947';c.lineWidth=1
   for(let j=0;j<20;j++){c.beginPath();c.moveTo(24*j,0);c.lineTo(24*j,332);c.moveTo(0,24*j);c.lineTo(448,24*j);c.stroke()}
   function text(s,x,y,size,color=col){c.font='bold '+size+'px monospace';c.fillStyle=color;c.fillText(s,x,y)}
   function line(x,y,a,b,w=2,color=col){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
   text(heading,16,34,25);text('0'+(i+1),394,34,23)
   line(14,48,432,48,3);line(14,272,432,272,2)
   text(k,16,313,26);text(v,199,313,28,'#e1faff')
   if(i===3&&docking){
    const dp=g.body[1].clone().sub(g.pos).multiplyScalar(U).applyQuaternion(g.q.clone().invert())
    const mag=76/Math.max(3,Math.hypot(dp.x,dp.y))
    c.save();c.translate(224,160)
    line(-140,0,140,0);line(0,-95,0,95)
    c.translate(-dp.x*mag,-dp.y*mag)
    const pin=new T.Vector3(0,1,0).applyQuaternion(g.stationQ).applyQuaternion(g.q.clone().invert())
    c.rotate(Math.atan2(-pin.x,pin.y))
    c.strokeStyle=g.phase<3&&g.offset<1?'#87f6c0':'#ffb964';c.lineWidth=6
    c.beginPath();c.arc(0,0,39,0,6.29);c.stroke()
    line(0,-39,0,-62,9,c.strokeStyle);c.restore()
   }else if(i===3){
    c.save();c.translate(226,156);c.rotate(-.29)
    for(let j=0;j<5;j++){c.strokeStyle=j===2?'#ffcd79':col;c.beginPath();c.ellipse(0,0,33+35*j,11+14*j,0,0,Math.PI*2);c.stroke()}
    c.fillStyle='#ffbc74';c.beginPath();c.arc(0,0,13,0,6.29);c.fill()
    c.fillStyle='white';c.fillRect(105*Math.sin(g.t*.06)-6,40*Math.cos(g.t*.06)-6,12,12);c.restore()
   }else if(i===4){
    c.save();c.translate(224,160);c.rotate(new T.Euler().setFromQuaternion(g.q,'YXZ').z)
    for(let j=-3;j<=3;j++)line(-40-j%2*20,j*21,40+j%2*20,j*21,2.4)
    line(-173,0,-15,0,3.8);line(15,0,173,0,3.8)
    c.beginPath();c.arc(0,0,97,0,6.29);c.stroke();c.restore()
    line(158,160,287,160,5,'#ffb964');line(223,145,223,174,4,'#ffb964')
   }else{
    text(val,14,115,53,'#dbfaff');text(unit,311,111,25)
    for(let j=0;j<12;j++){
     let f=.67+.19*Math.sin(g.t*.9+j)+.08*Math.sin(j*3.71)
     line(184+j*21,244,184+j*21,244-111*f,12,j%4?col:'#ffca79')
    }
    text(g.surface?.water?'IGN  LOCK':'RCS   OK',16,172,23);text('PWR   ON',16,205,23);text('SYS  '+(g.alarm?'WRN':'NOM'),16,238,23)
   }
   for(let j=0;j<332;j+=4){c.fillStyle='#04080f44';c.fillRect(0,j,448,1)}
   t.needsUpdate=true
  })
 }
 function array(parent,x,y,z,kind,w=.26,h=.195,angle=0){
  let panel=group(parent,x,y,z);panel.rotation.x=angle
  let {box,cyl,finish}=batch(panel)
  box(0x121519,0,0,-.045,w+.084,h+.078,.078,0,0,0,.013)
  box(0x36393c,0,0,-.014,w+.023,h+.026,.024)
  for(let s of [-1,1]){
   for(let k=0;k<6;k++){
    box(0x161a1c,(k-2.5)*w/6,s*(h/2+.022),0,w*.135,.018,.021)
    box(k===3?orange:0xaab4ae,(k-2.5)*w/6,s*(h/2+.024),.011,.012,.003,.001,0,0,0,0,1)
   }
   for(let j=0;j<5;j++)box(j===1?alloy:button,s*(w/2+.025),(j-2)*h/5,.002,.023,h*.152,.017)
   for(let v of [-1,1])cyl(alloy,s*(w/2+.024),v*(h/2+.021),.002,.01,.028,Math.PI/2,0,0,8)
  }
  finish()
  let o=new T.Mesh(new T.PlaneGeometry(w,h),displays[kind].mat);panel.add(o)
  return panel
 }
 return {update,array}
}
export function breakers(b,x,y,z,n,offset=0){
 let {box,cyl,rod}=b
 box(graphite,x,y,z,n*.056+.02,.115,.038,0,0,0,.008)
 for(let i=0;i<n;i++){
  let a=x+(i-(n-1)/2)*.056
  box((i+offset)%3?orange:0xb6d8d1,a,y+.036,z+.022,.028,.012,.006,0,0,0,0,1)
  cyl(alloy,a,y-.009,z+.024,.017,.024,Math.PI/2,0,0,8)
  cyl(black,a,y-.009,z+.04,.012,.013,Math.PI/2,0,0,8)
  rod(ivory,[a,y-.009,z+.044],[a,y+((i+offset)%4?.01:-.03),z+.069],.006)
  box(0xbdb7a7,a,y-.042,z+.022,.023,.004,.002)
 }
}
export function dial(parent,b,x,y,z,r,seed){
 let {box,cyl,tor,rod}=b
 cyl(alloy,x,y,z,r,.038,Math.PI/2,0,0,24)
 cyl(black,x,y,z+.016,r*.893,.02,Math.PI/2,0,0,32)
 tor(0x5c6366,x,y,z+.024,r*.87,.0038,0,0,0,32)
 for(let j=-12;j<=12;j++){
  let a=j*.185
  box(j<-9?orange:0xf6eed1,x+Math.sin(a)*r*.711,y+Math.cos(a)*r*.711,z+.028,r*.032,j%3===0?r*.17:r*.071,.003,0,0,-a,0,1)
 }
 rod(orange,[x,y,z+.033],[x+Math.sin(seed)*r*.58,y+Math.cos(seed)*r*.58,z+.033],r*.033)
 cyl(metal,x,y,z+.034,r*.124,.01)
}
export function chair(b,x,y,z){
 let {box,cyl,rod}=b
 for(let s of [-1,1]){
  // Contoured wings and piping around each shoulder, with rear hinge pins.
  box(0x191c21,x+s*.271,y+1.141,z+.197,.106,.461,.195,.112,-s*.17,-s*.067,.043)
  rod(0x777368,[x+s*.284,y+.954,z+.09],[x+s*.307,y+1.34,z+.139],.004)
  for(let i=0;i<16;i++)box(0xb0a796,x+s*(.274+i*.00142),y+.961+i*.024,z+.09+i*.003,.004,.013,.004)
  rod(0x60615e,[x+s*.226,y+.25,z+.325],[x+s*.096,y+.579,z+.393],.026)
  cyl(0x89887f,x+s*.226,y+.25,z+.359,.047,.03)
  cyl(black,x+s*.226,y+.25,z+.379,.023,.013)
  box(0x2a2926,x+s*.14,y+1.328,z+.417,.042,.183,.026,.11,0,0,.006)
  // Shoulder webbing passes through metal keepers to the lap coupling.
  box(0x272829,x+s*.138,y+.957,z+.124,.078,.933,.025,.096,0,-s*.134,.009)
  box(0x9e9c92,x+s*.161,y+1.116,z+.118,.091,.068,.018,.1,0,-s*.134,.012)
  box(black,x+s*.161,y+1.116,z+.104,.068,.032,.011,.1,0,-s*.134)
  box(0x353639,x+s*.144,y+.517,z-.021,.29,.037,.087,0,-s*.41)
  box(0xa39482,x+s*.083,y+.543,z-.061,.036,.027,.083)
  rod(0x949795,[x+s*.248,y+.07,z+.21],[x+s*.248,y+.452,z-.15],.043)
  box(black,x+s*.334,y+.59,z-.027,.088,.127,.64,0,0,0,.035)
  box(0x55585a,x+s*.334,y+.49,z+.167,.072,.44,.079)
  box(0x888684,x+s*.281,y+.956,z+.336,.029,.785,.057,.092)
  box(0x2c3036,x+s*.212,y+.922,z+.17,.072,.754,.033,.11,0,0,.012)
  for(let a of [-1,1])for(let i=0;i<32;i++){
   let h=.624+i*.025
   box(0x8e8781,x+s*.253,y+h,z+.385+(h-.94)*.095+a*.003,.007,.012,.007)
   if(i<26)box(0x857f73,x+s*.235,y+h,z+.137+(h-.94)*.1,.005,.014,.006)
  }
 }
 box(0x444441,x,y+.52,z-.181,.061,.034,.266)
 cyl(0x86837b,x,y+.546,z-.077,.066,.029,0)
 cyl(0xa43d2d,x,y+.564,z-.077,.042,.016,0)
 box(black,x,y+.374,z,.671,.246,.703,0,0,0,.082)
 box(0x20252d,x,y+.94,z+.28,.648,.986,.2,.096,0,0,.069)
 for(let j=0;j<7;j++)box(0x191d24,x,y+.62+j*.094,z+.368+(j-3)*.009,.448,.081,.064,.094,0,0,.022)
 box(black,x,y+1.483,z+.29,.435,.307,.245,.096,0,0,.072)
 box(0x252a32,x,y+1.47,z+.412,.388,.253,.061,.092,0,0,.025)
 box(0x57534e,x,y+1.49,z+.449,.146,.071,.009)
 for(let j=0;j<5;j++)box(0xaca89e,x-.051+j*.024,y+1.489,z+.455,.012,.034,.004,0,0,-.21)
 for(let j=0;j<22;j++){
  box(0x96948c,x-.164+.0155*j,y+1.56,z+.454,.008,.005,.006)
  box(0x77756c,x-.164+.0155*j,y+1.389,z+.436,.008,.005,.006)
 }
 for(let s of [-1,1])box(alloy,x+s*.146,y+.32,z+.33,.046,.183,.043)
}
export function knobs(b,x,y,z,n){
 for(let j=0;j<n;j++){
  let l=x+(j-(n-1)/2)*.074
  b.cyl(0x8a8782,l,y,z,.031,.039,Math.PI/2,0,0,12)
  b.cyl(black,l,y,z+.019,.025,.048,Math.PI/2,0,0,12)
  b.box(ivory,l,y,z+.045,.004,.035,.005,0,0,Math.sin(j*4)*1.3)
 }
}
