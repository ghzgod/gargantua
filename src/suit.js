import * as T from 'three'
import {crouch} from './airframe'
import {batch,group,black,metal} from './model'
import {clamp} from './render'

// Each pressure garment spans three bones, with blended joint weights and
// circumferential pleats. Hard hardware is parented directly to its bone.
function bone(parent,name,x,y,z){
 const b=new T.Bone();b.name=name;b.position.set(x,y,z);parent.add(b);return b
}
// Cross sections are height, half-width, half-depth and fore/aft center.
// The same pattern cuts soft fabric and rigid, rounded pressure hardware.
function contour(sections,cloth=false){
 const sides=32,p=[],tri=[]
 const path=new T.CatmullRomCurve3(sections.map(([y,w,d])=>new T.Vector3(w,y,d)))
 const rings=4*(sections.length-1)
 for(let j=0;j<=rings;j++){
  const {x:w,y,z:d}=path.getPoint(j/rings)
  const k=Math.min(sections.length-2,Math.floor(j/4))
  const center=T.MathUtils.lerp(sections[k][3],sections[k+1][3],j/4-k)
  for(let i=0;i<sides;i++){
   const a=2*Math.PI*i/sides
   const ease=cloth?1+.018*Math.sin(77*y+3*Math.sin(a))+.012*Math.sin(5*a+44*y):1
   p.push(w*Math.cos(a)*ease,y,center+d*Math.sin(a)*ease)
   if(!j)continue
   const b=j*sides+i,next=j*sides+(i+1)%sides
   tri.push(b-sides,b,next,next,next-sides,b-sides)
  }
 }
 for(let i=1;i<sides-1;i++){
  const top=rings*sides
  tri.push(0,i,i+1,top,top+i+1,top+i)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometry.setIndex(tri);geometry.computeVertexNormals()
 return geometry
}
function sleeve(root,bones,x,y,len,arm,material){
 const p=[],indices=[],ids=[],weights=[],shade=[]
 const rings=56,sides=28,split=arm?.309:.408
 for(let j=0;j<=rings;j++){
  const t=j/rings,d=t*len
  const joint=T.MathUtils.smoothstep(d,split-.094,split+.083)
  const end=T.MathUtils.smoothstep(t,.87,1)
  const swell=(center,width)=>Math.exp(-(((t-center)/width)**2))
  const radius=arm?.068+.036*swell(.16,.29)+.018*swell(.72,.15)
   :.085+.034*swell(.09,.31)+.019*swell(.71,.16)
  for(let i=0;i<sides;i++){
   const a=i*Math.PI*2/sides
   let pleat=Math.sin(d*125+2*Math.cos(a*2)+Math.sin(a+12*d))
   let fold=.044*Math.cos(54*d+2.3*Math.sin(a)*Math.sin(17*d))+.047*pleat
   const seam=i===7||i===21
   const r=radius*(1+fold-(seam?.034:0))*(1-.09*Math.exp(-((d-split)**2)/.003))
   const offset=arm?.012*swell(.52,.18):-.014*swell(.22,.2)+.018*swell(.7,.19)
   p.push(x+r*Math.cos(a),y-d,offset+r*(arm?1.03:1.13)*Math.sin(a))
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
 mesh.castShadow=mesh.receiveShadow=true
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
 // Let the hip yoke turn with the legs while the rib cage counter-rotates.
 const hips=batch(pelvis)
 hips.add(contour([[-.105,.143,.081,.017],[-.062,.204,.137,.018],[.02,.224,.16,.012],[.107,.197,.144,0]],true),shell,0,0,0)
 hips.add(contour([[.066,.213,.157,0],[.098,.214,.16,0],[.119,.201,.154,0]]),leather,0,0,0)
 for(const side of [-1,1])hips.box(binding,side*.18,.094,-.083,.062,.07,.07,0,side*.6,0,.014)
 hips.finish()
 const torso=new T.Mesh(contour([
  [-.038,.171,.12,.02],[.068,.2,.14,.006],[.146,.181,.137,0],
  [.254,.201,.152,-.007],[.367,.224,.166,-.011],[.442,.246,.151,0],
  [.485,.226,.139,.002],[.535,.151,.117,0],[.553,.121,.111,0]
 ],true),new T.MeshStandardMaterial({color:shell,roughness:.89}))
 torso.castShadow=torso.receiveShadow=true
 body.add(torso)
 // A tapered life-support pack follows the back and leaves the waist free.
 b.add(contour([[.113,.113,.059,.139],[.165,.151,.091,.156],[.383,.171,.104,.153],[.469,.157,.088,.133],[.505,.12,.054,.114]]),leather,0,0,0)
 b.add(contour([[.135,.099,.035,.203],[.172,.142,.058,.206],[.308,.155,.067,.21],[.44,.143,.056,.2],[.493,.101,.038,.182]]),shell,0,0,0)
 for(let i=0;i<6;i++){
  const y=.188+i*.014
  b.rod(0x686a66,[-.078,y,.267+i*.001],[.078,y,.267+i*.001],.004)
 }
 for(let s of [-1,1]){
  b.rod(0x605f5a,[s*.025,.329,.265],[s*.113,.435,.229],.021,10)
  b.rod(0xccc9be,[s*.025,.329,.277],[s*.113,.435,.239],.014,10)
  b.cyl(0x595c5c,s*.101,.422,.254,.011,.022)
  b.box(0xe4ddca,s*.145,.355,-.129,.085,.195,.037,0,-s*.54,-s*.2,.016)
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
 b.box(seal,0,.159,.248,.041,.045,.02,0,0,0,.008)
 b.box(shell,0,.333,-.151,.216,.188,.081,0,0,0,.034)
 b.cyl(leather,0,.39,-.194,.047,.015)
 for(let i=0;i<5;i++)b.box(i===2?0xa64a28:seal,(i-2)*.034,.283,-.196,.021,.022,.01)
 b.cyl(seal,0,.544,0,.159,.119,0)
 for(let i=0;i<5;i++)b.tor(i%2?leather:seal,0,.517+.013*i,0,.155,.01,Math.PI/2)
 b.box(black,0,.632,.151,.093,.37,.056,-.18,0,0,.017)
 for(let x of [-.023,.023])b.rod(0x22272b,[x,.456,.194],[x,.848,.133],.015,10)
 for(let i=0;i<6;i++)b.box(metal,0,.594+.033*i,.184,.073,.009,.014)
 b.tor(binding,0,.578,0,.146,.018,Math.PI/2)
 const neck=bone(body,'neck',0,.57,0),helmet=batch(neck)
 helmet.add(contour([[0,.133,.141,0],[.076,.164,.163,0],[.206,.161,.16,0],[.292,.117,.127,0],[.33,.034,.038,0]]),shell,0,0,0)
 round(helmet,seal,0,.135,-.045,.172,.143,.166)
 helmet.cyl(black,0,.119,0,.171,.091,0,0,0,36)
 const visor=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshPhysicalMaterial({color:0x172b32,roughness:.1,metalness:0,specularIntensity:1,clearcoat:.6,clearcoatRoughness:.05}))
 visor.scale.set(.164,.129,.15);visor.position.set(0,.138,-.071);neck.add(visor)
 const joints=[]
 for(let side of [-1,1]){
  const x=side*.128
  b.rod(leather,[side*.051,.57,.135],[side*.041,.858,.117],.011)
  b.box(0x863c23,side*.068,.164,.251,.044,.014,.021,0,0,side*.16)
  b.box(binding,x,.46,.139,.058,.099,.098,0,0,0,.021)
  helmet.cyl(binding,side*.171,.13,-.015,.057,.027,0,0,Math.PI/2)
  helmet.cyl(leather,side*.185,.13,-.015,.043,.012,0,0,Math.PI/2)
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

  f.box(leather,0,-.129,.065,.105,.147,.048,0,0,0,.018)
  f.cyl(seal,0,-.252,0,.076,.061,0)
  f.tor(binding,0,-.237,0,.077,.005,Math.PI/2)
  const glove=batch(hand)
  round(glove,leather,0,-.063,0,.049,.075,.061)
  round(glove,shell,side*.027,-.058,0,.026,.057,.054)
  for(let i=0;i<4;i++){
   const z=(i-1.5)*.026,tip=-.16+.007*(i-1)**2
   glove.rod(leather,[0,-.096,z],[-side*.009,tip+.018,z],.014,8)
   glove.rod(black,[-side*.009,tip+.018,z],[-side*.031,tip,z],.013,8)
  }
  glove.rod(black,[-side*.02,-.05,-.042],[-side*.061,-.099,-.057],.022,10)

  th.box(shell,side*.098,-.217,.006,.034,.15,.13,0,0,0,.018)

  calf.box(binding,0,-.026,-.105,.138,.143,.052,0,0,0,.027)
  for(let i=0;i<4;i++){
   th.tor(i%2?shell:0xb5b0a7,0,-.318-i*.019,0,.089,.012,Math.PI/2+.065*Math.sin(i),0,0,20)
   calf.tor(shell,0,-.097-i*.026,.016,.099,.009,Math.PI/2+.08*Math.cos(i),0,0,20)
   a.tor(shell,0,-.224-i*.017,0,.078,.009,Math.PI/2,0,0,16)
  }
  const boot=batch(ankle)
  boot.cyl(leather,0,.038,0,.102,.127,0)
  boot.tor(binding,0,.087,0,.097,.012,Math.PI/2)
  boot.box(0x686763,0,-.003,-.052,.186,.139,.327,0,0,0,.053)
  boot.box(seal,0,-.066,-.051,.193,.049,.334,0,0,0,.018)
  for(let i=0;i<9;i++)boot.box(black,0,-.093,-.194+i*.035,.183,.017,.024)
  for(let i=0;i<3;i++)boot.box(binding,0,.02+i*.029,.111,.139,.013,.012)
  for(const segment of [a,f,glove,th,calf,boot])segment.finish()
  joints.push({arm,elbow,hand,leg,knee,ankle,side})
 }
 b.finish();helmet.finish()
 const anchor=new T.Vector3()
 return {root,seated(chair,t=1){
  // Settle onto the moving cushion from the walking pose. The pilot and
  // the cockpit eye share the chair pivot as it banks and pitches.
  const blend=(p,x,y,z)=>p.set(p.x+(x-p.x)*t,p.y+(y-p.y)*t,p.z+(z-p.z)*t)
  root.position.lerp(anchor.set(0,-.66,.045).applyQuaternion(chair.quaternion).add(chair.position),t)
  root.quaternion.slerp(chair.quaternion,t)
  blend(pelvis.position,0,.905,0);blend(pelvis.rotation,0,0,0)
  blend(body.position,0,.015,0);blend(body.rotation,.055,0,0)
  blend(neck.rotation,0,0,0)
  // Draw the knees up when the seat tips toward the instrument panel.
  // The boots stay level relative to the chair and clear the tread plates.
  const flex=Math.max(0,-chair.rotation.x+.55*Math.abs(chair.rotation.z))
  for(const {arm,elbow,hand,leg,knee,ankle,side} of joints){
   blend(leg.rotation,1.48+flex,0,0);blend(knee.rotation,-1.24-flex,0,0);blend(ankle.rotation,-.24,0,0)
   blend(arm.rotation,.52,0,side*.08);blend(elbow.rotation,1.06,0,0);blend(hand.rotation,0,0,0)
  }
 },pose(s,g,height,foot){
  root.visible=s.out&&g.view!==1
  if(!root.visible)return
  const yaw=g.yaw+(s.walkAngle||0),sn=Math.sin(yaw),cs=Math.cos(yaw)
  const air=clamp(s.jumpHeight*4,0,1)
  const phase=s.gait||0,w=(s.effort||0)*(1-air),run=s.runBlend||0
  root.position.set(s.x,height+s.jumpHeight,s.z);root.rotation.set(0,yaw,0)
  // Bend at the knees and hips under the pressure sleeve. Keep the
  // boots planted with the same leg solver used on uneven terrain.
  const duck=s.inPassage&&g.linked?crouch(s.depth):0
  const stride=phase*2*Math.PI,sign=s.reverse?-1:1,breath=Math.sin(s.t*2)
  const load=Math.sin(stride-.21)*w,turn=Math.cos(stride-.36)*w*sign
  // Double support gives way to a short flight phase at running speed.
  const length=s.stepLength||1.36,stance=(.765-.15*run)/length
  const compression=Math.cos(2*stride-.61-.82*run)
  pelvis.position.x=-(.033-.014*run)*load
  pelvis.position.z=.103*duck
  pelvis.rotation.y=-(.13+.035*run)*turn
  body.rotation.y=(.237+.068*run)*w*sign*Math.cos(stride-.15)
  body.rotation.z=-.038*load
  body.rotation.x=-.043*s.move-.57*duck-.129*s.landFlex+.012*w*compression
  body.position.y=.015+.003*breath
  neck.rotation.set(-body.rotation.x*.66+clamp(g.pitch||0,-.52,.41)*.53,
   -pelvis.rotation.y-body.rotation.y-clamp(s.walkAngle||0,-.7,.7)*.56,-body.rotation.z*.71)
  pelvis.position.y=.905-.266*duck-.105*s.landFlex-w*(.056+.008*run+(.037+.016*run)*compression)
  const hipSin=Math.sin(pelvis.rotation.y),hipCos=Math.cos(pelvis.rotation.y)
  for(const j of joints){
   const {side}=j
   const u=(phase+(side===1?.5:0))%1
   const swing=clamp((u-stance)/(1-stance),0,1)
   const arc=Math.sin(swing*Math.PI)**2
   const lift=(side>0?.148:.088)*air+arc*w*(.105+run*.07)*(1+.5*run*Math.cos(swing*Math.PI))
   // The loaded foot travels exactly the distance covered by the body.
   // Recover that distance in swing with matching velocity at both ends.
   const track=sign*w*length*(u-stance*.5-T.MathUtils.smoothstep(swing,0,1))
   const heel=.16-.06*run,toe=.31+.23*run,ease=T.MathUtils.smoothstep
   const roll=w*sign*(heel*(1-ease(u,0,.1))-toe*ease(u,stance-.14,stance)
    +(heel+toe)*ease(swing,.21,.83)-(.13+.11*run)*arc)
   // Rock around the tread contact rather than lifting a flat boot.
   const pivot=roll>0?.098:-.206
   const z=track+.101*Math.sin(roll)+pivot*(1-Math.cos(roll))
   const x=side*.128,across=x-pelvis.position.x
   j.z=hipSin*across+hipCos*(z-pelvis.position.z)
   j.across=hipCos*across-hipSin*(z-pelvis.position.z)-x
   const floor=d=>foot(s.x+x*cs+d*sn,s.z+d*cs-x*sn)
   const slope=clamp(Math.atan2(floor(z-.1)-floor(z+.1),.2),-.47,.47)*(1-air)
   j.sole=floor(z)-height+lift+(.101*Math.cos(roll)+pivot*Math.sin(roll))/Math.cos(slope)
   j.pitch=slope+roll
   // A loaded boot limits hip height on the downhill side. In swing the
   // knee can still flex and lift the boot on its way to heel strike.
   const reach=Math.sqrt(Math.max(.04,(.805-.012*w-.027*arc)**2-j.z*j.z-j.across*j.across))
   if(swing){
    // Ease into full extension to avoid a snap just before contact.
    const extension=pelvis.position.y-j.sole-reach
    j.sole+=.5*(extension+Math.sqrt(extension*extension+.014*arc))
   }else pelvis.position.y=Math.min(pelvis.position.y,j.sole+reach)
  }
  for(const {arm,elbow,hand,leg,knee,ankle,side,z,across,sole,pitch} of joints){
   const down=pelvis.position.y-sole,vertical=Math.hypot(down,across)
   const d=clamp(Math.hypot(z,vertical),.22,.8068)
   leg.rotation.order='ZXY'
   leg.rotation.z=Math.atan2(across,down)
   leg.rotation.x=Math.atan2(-z,vertical)+Math.acos(clamp((d*d+.408**2-.399**2)/(.816*d),-1,1))
   knee.rotation.x=-Math.acos(clamp((d*d-.408**2-.399**2)/(2*.408*.399),-1,1))
   ankle.rotation.x=pitch-leg.rotation.x-knee.rotation.x
   ankle.rotation.z=-leg.rotation.z
   ankle.rotation.y=-pelvis.rotation.y-side*.034
   const swing=side*sign*w*Math.cos(stride-.28)
   const reach=side*sign*w*Math.cos(stride-.53)
   arm.rotation.z=side*(.126+.086*w+.36*air)
   arm.rotation.y=side*(.07*w+.22*run)*(.55+.45*swing)
   arm.rotation.x=(.34+.23*run)*swing-.083-.217*run+.017*breath-.17*duck
   elbow.rotation.x=.24+.26*w+.81*run+.18*reach+.45*duck
   hand.rotation.x=-.11-.08*reach
   hand.rotation.z=-side*.077
  }
 }}
}
