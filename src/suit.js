import * as T from 'three'
import {batch,group,black,metal} from './model'
import {clamp,V} from './render'

// Each pressure garment spans three bones, with blended joint weights and
// circumferential pleats. Hard hardware is parented directly to its bone.
function bone(parent,name,x,y,z){
 const b=new T.Bone();b.name=name;b.position.set(x,y,z);parent.add(b);return b
}
function sleeve(root,bones,x,y,len,arm,material){
 const p=[],indices=[],ids=[],weights=[],shade=[]
 const rings=56,sides=28,split=arm?.309:.408
 for(let j=0;j<=rings;j++){
  const t=j/rings,d=t*len
  const joint=T.MathUtils.smoothstep(d,split-.094,split+.083)
  const end=T.MathUtils.smoothstep(t,.87,1)
  const radius=arm?.088+.021*Math.cos(t*2.7):.112+.01*Math.cos(t*3.3)
  for(let i=0;i<sides;i++){
   const a=i*Math.PI*2/sides
   let pleat=Math.sin(d*125+2*Math.cos(a*2)+Math.sin(a+12*d))
   let fold=.044*Math.cos(54*d+2.3*Math.sin(a)*Math.sin(17*d))+.047*pleat
   const seam=i===7||i===21
   const r=radius*(1+fold-(seam?.034:0))*(1-.09*Math.exp(-((d-split)**2)/.003))
   p.push(x+r*Math.cos(a),y-d,r*(arm?1.03:1.13)*Math.sin(a))
   ids.push(0,1,2,0);weights.push(1-joint,joint-end,end,0)
   let c=(seam?.49:.9)+fold*1.65
   shade.push(c,c*.979,c*.92)
   if(j===0)continue
   const b=j*sides+i,k=j*sides+(i+1)%sides
   indices.push(b-sides,k-sides,b,b,k-sides,k)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 root.updateMatrixWorld(true)
 const mesh=new T.SkinnedMesh(geo,material)
 root.add(mesh);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false
 return mesh
}

// A sealed survey suit. Independent hip, knee, shoulder and elbow pivots.
export function astronaut(scene){
 const shell=0xd6d2c7,leather=0x34383b,binding=0x979892,seal=0x1d2226
 const root=group(scene),pelvis=bone(root,'pelvis',0,.905,0),body=bone(pelvis,'spine',0,.015,0),b=batch(body)
 const cloth=new T.MeshStandardMaterial({color:0xe1dfd7,roughness:.91,vertexColors:true,side:T.DoubleSide})
 function round(b,c,x,y,z,w,h,d){
  const shape=new T.SphereGeometry(1,24,24)
  if(c===shell&&y<.49){
   const verts=shape.attributes.position
   for(let i=0;i<verts.count;i++){
    const u=verts.getX(i),v=verts.getY(i),l=verts.getZ(i)
    const fold=1+.046*Math.sin(24*v+u*5+2*l)+.025*Math.cos(12*v-7*l)
    verts.setXYZ(i,u*fold,v,l*fold)
   }
   shape.computeVertexNormals()
  }
  b.add(shape.scale(w,h,d),c,x,y,z)
 }
 round(b,shell,0,.286,0,.254,.344,.168)
 round(b,shell,0,.374,.008,.251,.211,.174)
 round(b,shell,0,.035,0,.227,.162,.148)
 for(let i=0;i<6;i++)b.tor(i%2?shell:binding,0,.087+i*.017,0,.163,.012,Math.PI/2,0,0,24)
 b.box(leather,0,.24,.14,.407,.4,.15,0,0,0,.055)
 b.box(shell,0,.29,.221,.365,.424,.117,0,0,0,.041)
 b.box(binding,0,.285,.28,.338,.011,.012)
 for(let i=0;i<9;i++)b.box(0xbcb9af,0,.184+i*.011,.281,.317,.005,.009)
 for(let s of [-1,1]){
  b.rod(0x605f5a,[0,.36,.289],[s*.158,.49,.296],.042,8)
  b.rod(0xccc9be,[0,.363,.307],[s*.158,.493,.311],.034,8)
  b.cyl(0x595c5c,s*.117,.459,.339,.014,.019)
  b.cyl(0x484c4e,s*.061,.389,.339,.01,.014)
  b.box(0xe4ddca,s*.164,.362,-.156,.128,.213,.053,0,0,-s*.2,.016)
  for(let j=0;j<9;j++){
   const a=-1.24+j*.33
   b.box(j%3?0xa9a8a2:seal,s*.176,.441+.103*Math.cos(a),.177*Math.sin(a),.092,.039,.061,-a,0,0,.007)
   b.box(leather,s*.176,.459+.103*Math.cos(a),.178*Math.sin(a),.027,.023,.063,-a)
  }
 }
 b.box(0x292f33,.139,.328,-.192,.108,.029,.008)
 b.cyl(0x183e69,0,.39,-.211,.042,.016)
 b.box(metal,0,.226,-.168,.103,.101,.024,0,0,0,.009)
 for(let j=0;j<3;j++)for(let n of [-1,1])b.cyl(black,.021*n,.197+.026*j,-.187,.009,.017)
 b.box(shell,0,.13,.217,.472,.1,.152,0,0,0,.023)
 b.box(seal,0,.128,.3,.04,.095,.017)
 b.box(shell,0,.333,-.151,.297,.25,.081,0,0,0,.034)
 b.cyl(leather,0,.39,-.194,.047,.015)
 for(let i=0;i<5;i++)b.box(i===2?0xa64a28:seal,(i-2)*.034,.283,-.196,.021,.022,.01)
 b.cyl(seal,0,.544,0,.159,.119,0)
 for(let i=0;i<5;i++)b.tor(i%2?leather:seal,0,.517+.013*i,0,.155,.01,Math.PI/2)
 b.box(black,0,.632,.151,.093,.37,.056,-.18,0,0,.017)
 for(let x of [-.023,.023])b.rod(0x22272b,[x,.456,.194],[x,.848,.133],.015,10)
 for(let i=0;i<6;i++)b.box(metal,0,.594+.033*i,.184,.073,.009,.014)
 b.tor(binding,0,.578,0,.146,.018,Math.PI/2)
 round(b,shell,0,.72,0,.168,.184,.174)
 round(b,seal,0,.705,-.045,.172,.143,.166)
 b.cyl(black,0,.689,0,.171,.091,0,0,0,36)
 const visor=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshPhysicalMaterial({color:0x172b32,roughness:.1,metalness:0,specularIntensity:1,clearcoat:.6,clearcoatRoughness:.05}))
 visor.scale.set(.164,.129,.15);visor.position.set(0,.708,-.071);body.add(visor)
 const joints=[]
 for(let side of [-1,1]){
  const x=side*.128
  b.rod(binding,[x*1.52,.46,.281],[0,.332,.292],.025)
  b.rod(shell,[x*1.49,.476,.289],[0,.353,.308],.02)
  b.rod(leather,[side*.051,.57,.135],[side*.041,.858,.117],.011)
  b.rod(binding,[side*.055,.191,.28],[side*.055,.313,.281],.01)
  b.box(0x863c23,x,.124,.297,.056,.018,.021,0,0,side*.16)
  b.box(binding,x,.462,.171,.067,.14,.19,0,0,0,.021)
  b.cyl(binding,side*.171,.7,-.015,.057,.027,0,0,Math.PI/2)
  b.cyl(leather,side*.185,.7,-.015,.043,.012,0,0,Math.PI/2)
  const arm=bone(body,'shoulder'+side,side*.248,.435,0),elbow=bone(arm,'elbow'+side,0,-.309,0)
  const hand=bone(elbow,'wrist'+side,0,-.26,0)
  const leg=bone(pelvis,'hip'+side,x,0,0),knee=bone(leg,'knee'+side,0,-.408,0)
  const ankle=bone(knee,'ankle'+side,0,-.399,0)
  sleeve(root,[arm,elbow,hand],side*.248,1.355,.569,true,cloth)
  sleeve(root,[leg,knee,ankle],x,.905,.807,false,cloth)
  const a=batch(arm),f=batch(elbow),th=batch(leg),calf=batch(knee)
  round(a,shell,0,0,0,.109,.106,.112)

  a.box(binding,side*.104,-.108,0,.012,.123,.114,0,0,0,.008)
  for(let i=0;i<5;i++)a.box(i%2?shell:0xa04436,side*.112,-.09-i*.013,0,.006,.012,.086)

  f.box(leather,0,-.129,.065,.123,.205,.048,0,0,0,.018)
  f.cyl(seal,0,-.261,0,.084,.084,0)
  round(f,leather,0,-.338,0,.065,.098,.08)
  round(f,black,-side*.044,-.326,-.062,.032,.069,.032)

  th.box(shell,side*.107,-.217,.006,.034,.174,.165,0,0,0,.021)

  calf.box(binding,0,-.026,-.105,.138,.143,.052,0,0,0,.027)
  for(let i=0;i<7;i++){
   th.tor(i%2?shell:0xb5b0a7,0,-.303-i*.017,0,.094,.019,Math.PI/2+.065*Math.sin(i),0,0,20)
   calf.tor(shell,0,-.093-i*.022,0,.101,.016,Math.PI/2+.11*Math.cos(i),0,0,20)
   a.tor(shell,0,-.202-i*.014,0,.077,.012,Math.PI/2,0,0,16)
  }
  const boot=batch(ankle)
  boot.cyl(leather,0,.038,0,.102,.127,0)
  boot.tor(binding,0,.087,0,.097,.012,Math.PI/2)
  boot.box(0x686763,0,-.003,-.052,.186,.139,.327,0,0,0,.053)
  boot.box(seal,0,-.066,-.051,.193,.049,.334,0,0,0,.018)
  for(let i=0;i<9;i++)boot.box(black,0,-.093,-.194+i*.035,.183,.017,.024)
  for(let i=0;i<3;i++)boot.box(binding,0,.02+i*.029,.111,.139,.013,.012)
  for(const segment of [a,f,th,calf,boot])segment.finish()
  joints.push({arm,elbow,leg,knee,ankle,side})
 }
 b.finish()
 return {root,seated(){
  // Seat pivot is 34 cm above the cabin deck. Match the seated eye height.
  root.position.set(0,-.66,.045)
  body.rotation.x=.055
  for(const {arm,elbow,leg,knee,ankle,side} of joints){
   leg.rotation.x=1.48;knee.rotation.x=-1.24;ankle.rotation.x=-.24
   arm.rotation.set(.52,0,side*.08);elbow.rotation.x=1.06
  }
 },pose(s,g,height,foot){
  root.visible=s.out&&g.view!==1
  if(!root.visible)return
  const yaw=g.yaw+(s.walkAngle||0),sn=Math.sin(yaw),cs=Math.cos(yaw)
  const air=clamp(s.jumpHeight*4,0,1)
  const phase=s.gait||0,w=(s.effort||0)*(1-air),run=clamp((s.move-2)/1.7,0,1)
  root.position.set(s.x,height+s.jumpHeight,s.z);root.rotation.y=yaw
  // Bend at the knees and hips under the pressure sleeve. Keep the
  // boots planted with the same leg solver used on uneven terrain.
  const duck=s.inPassage?T.MathUtils.smootherstep(s.depth,5.25,6.83)*(1-T.MathUtils.smootherstep(s.depth,8.35,9.78)):0
  pelvis.position.y=.905-.34*duck-.105*s.landFlex-w*(.044+.022*Math.cos(phase*4*Math.PI))
  pelvis.position.x=.027*w*Math.sin(phase*Math.PI*2)
  pelvis.rotation.y=-.078*Math.cos(phase*2*Math.PI)*w
  body.rotation.y=-2*pelvis.rotation.y
  body.rotation.z=-.048*w*Math.sin(phase*2*Math.PI)
  body.rotation.x=-.044*s.move-.45*duck
  body.position.y=.015+.003*Math.sin(s.t*2)
  for(const {arm,elbow,leg,knee,ankle,side} of joints){
   const u=(phase+(side===1?.5:0))%1
   const stance=.59-run*.18
   const swing=clamp((u-stance)/(1-stance),0,1)
   const length=s.stepLength||1.42
   const sign=s.reverse?-1:1
   const z=sign*w*length*(u<stance?u-stance*.5:stance*(.5-T.MathUtils.smoothstep(swing,0,1)))
   const lift=(side>0?.148:.088)*air+Math.sin(swing*Math.PI)*w*(.128+run*.12)
   const x=side*.128
   const floor=d=>foot(s.x+x*cs+d*sn,s.z+d*cs-x*sn)
   const ground=floor(z)-height
   const down=pelvis.position.y-.101-ground-lift
   const d=clamp(Math.hypot(z,down),.22,.8068)
   // Solve the thigh/shin triangle and keep the sole tangent to the deck.
   leg.rotation.x=Math.atan2(-z,down)+Math.acos(clamp((d*d+.408**2-.399**2)/(.816*d),-1,1))
   knee.rotation.x=-Math.acos(clamp((d*d-.408**2-.399**2)/(2*.408*.399),-1,1))
   ankle.rotation.x=clamp(Math.atan2(floor(z-.1)-floor(z+.1),.2),-.47,.47)-leg.rotation.x-knee.rotation.x-.28*lift
   arm.rotation.z=side*(.14+.034*w+.36*air)
   arm.rotation.x=1.05*z+.04+.02*Math.sin(s.t*2)
   elbow.rotation.x=.18+.28*w+.54*run
  }
 }}
}
