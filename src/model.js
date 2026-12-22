import {floorPort,shellScale,transom} from './airframe'
import {rangerFace,receiver} from './rendezvous'
import {attitudeJets} from './jets'
import {asset} from './assets'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {V} from './render'
import {hullCeiling,cutMaterials} from './hullfit'
import {floorR,pitch,spokeZ,spokeRadius,hub,roomRadius,connector,windows,windowRooms,hull,driveModules,glazing,toStation} from './layout'
import {paintedMetal} from './surface'
export const dark=0x1b2029,metal=0x575f6b,white=0xe6e1d6,amber=0xf0993a,black=0x070b12
const mats=[paintedMetal(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false})]
export function group(par,x=0,y=0,z=0){
 let g=new T.Group();par.add(g);g.position.set(x,y,z);return g
}
export function batch(par){
 let arr=[[],[]]
 function add(geo,col,x,y,z,rx=0,ry=0,rz=0,unlit=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv')
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  par.userData.solid?.(geo)
  let c=new T.Color(col),n=geo.attributes.position.count,cols=new Float32Array(3*n)
  for(let i=0;i<n;i++) c.toArray(cols,i*3)
  geo.setAttribute('color',new T.BufferAttribute(cols,3));arr[+unlit].push(geo)
 }
 function box(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,bevel=0,unlit=0){add(bevel?new RoundedBoxGeometry(w,h,d,1,bevel):new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz,unlit)}
 function cyl(c,x,y,z,r,h,rx=Math.PI/2,ry=0,rz=0,n=16,r2=r,unlit=0){add(new T.CylinderGeometry(r,r2,h,n),c,x,y,z,rx,ry,rz,unlit)}
 function tor(c,x,y,z,r,h,rx=0,ry=0,rz=0,n=64,unlit=0){add(new T.TorusGeometry(r,h,6,n),c,x,y,z,rx,ry,rz,unlit)}
 function rod(c,a,b,r=.04,n=6){
  let p=V(...a),q=V(...b),mid=p.clone().lerp(q,.5)
  let geo=new T.CylinderGeometry(r,r,p.distanceTo(q),n)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),q.sub(p).normalize()))
  add(geo,c,...mid.toArray())
 }
 function patch(c,a,b,d,e){
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d,...d,...e,...a],3));geo.computeVertexNormals()
  add(geo,c,0,0,0)
 }
 function finish(){
  arr.forEach((g,i)=>{if(g.length){let mesh=new T.Mesh(mergeGeometries(g),mats[i]);mesh.geometry.userData.pieces=g.map(p=>p.attributes.position.count);mesh.castShadow=mesh.receiveShadow=!i;par.add(mesh)}})
  arr=[[],[]];return par
 }
 return {box,cyl,rod,patch,tor,finish,add,par}
}
let glowMap
export function glow(par,x,y,z,w,h,col,op=1){
 if(!glowMap){
  let cv=document.createElement('canvas');cv.width=cv.height=128
  let c=cv.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
  for(let [p,l] of [[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+l+')')
  c.fillStyle=g;c.fillRect(0,0,128,128);glowMap=new T.CanvasTexture(cv)
 }
 let s=new T.Sprite(new T.SpriteMaterial({toneMapped:false,map:glowMap,color:col,opacity:op,depthWrite:false,blending:T.AdditiveBlending,transparent:true}))
 par.add(s);s.position.set(x,y,z);s.scale.set(w,h,1);return s
}
// Uploaded obj_1_Ranger2.stl. The print bed's +Y is the nose, +Z is dorsal.
// Register the modeled canopy with the seats. Rake the glass through
// eye level and continue the sill into the foredeck. Both seats look
// through the same individual triangles visible from outside.
// Widen the outboard panels to the 11.2 m span without moving the cabin.
function wingX(x){
 return x+Math.sign(x)*.702/shellScale*T.MathUtils.smoothstep(Math.abs(x)*shellScale,3,4.898)
}
export function shapeProw(values){
 // The print also tags isolated shoulder and vent facets as glass.
 // Exclude them before extracting the shared pane and trim boundaries.
 for(let j=0;j<values.length;j+=24){
  if(values[j+7]<.5)continue
  const outboard=Math.max(Math.abs(values[j]),Math.abs(values[j+8]),Math.abs(values[j+16]))
  if(outboard>21.8||outboard>20&&values[j+1]<105)values[j+7]=values[j+15]=values[j+23]=0
 }
 for(let j=0;j<values.length;j+=8){
  values[j]=wingX(values[j])
  const y=values[j+1]
  const rake=T.MathUtils.smoothstep(y,135,147)
  const nose=T.MathUtils.smoothstep(y,162,217)
  // Compress the glazed slope around the sightline. Share the remap
  // with the surrounding shell so its gasket edges remain watertight.
  const taper=T.MathUtils.smoothstep(y,110,133)*(1-T.MathUtils.smoothstep(y,147,178))
  values[j+1]+=taper*(140-y)*.31
  values[j+2]-=rake*(6.8+1.9*nose)
 }
 const a=V(),b=V(),c=V()
 for(let j=0;j<values.length;j+=24){
  if(Math.max(values[j+1],values[j+9],values[j+17])<=105&&Math.max(Math.abs(values[j]),Math.abs(values[j+8]),Math.abs(values[j+16]))*shellScale<=3)continue
  a.fromArray(values,j);b.fromArray(values,j+8);c.fromArray(values,j+16)
  b.sub(a).cross(c.sub(a)).normalize()
  for(let k=0;k<3;k++)b.toArray(values,j+8*k+3)
 }
}
// The collar shoulder is measured back from the common sealing plane.
const captureDepth=.043
function gasket(batch,z,radius=.05){
 batch.add(new T.TorusGeometry(.793,radius,12,64),black,0,0,z-radius)
}
export function aftHatch(body){
 const hinge=group(body,0,-.87,transom),leaf=group(hinge,0,.87,0)
 leaf.name='Ranger aft hatch'
 const port=batch(leaf),rim=rangerFace-transom,shoulder=rim-captureDepth
 const plate=new T.Shape(),hole=new T.Path()
 plate.moveTo(-.865,-.865)
 plate.lineTo(.865,-.865);plate.lineTo(.865,.96)
 plate.quadraticCurveTo(.865,1.04,.785,1.04);plate.lineTo(-.785,1.04)
 plate.quadraticCurveTo(-.865,1.04,-.865,.96);plate.closePath()
 hole.absarc(0,0,hub.throat+.012,0,Math.PI*2,true)
 plate.holes.push(hole)
 port.add(new T.ExtrudeGeometry(plate,{depth:.085,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:32}),white,0,0,-.07)
 // A shallow lip leaves a slot for the six radial jaws behind the seal.
 const bore=hub.throat
 const profile=[[.753,.015],[.753,shoulder],[.87,shoulder],[.87,rim-.035],
  [.85,rim-.022],[.73,rim-.022],[bore,rim-.038],[bore,-.075],[.726,-.075]]
 port.add(new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),64),0xb6ada0,0,0,0,Math.PI/2)
 gasket(port,rim,.018)
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,x=Math.cos(a),y=Math.sin(a)
  port.cyl(dark,.84*x,.84*y,rim-.021,.017,.009,Math.PI/2,0,0,6)
  if(i%2===0)port.box(metal,.737*x,.737*y,rim-.021,.056,.094,.019,0,0,a,.004)
 }
 for(const x of [-.705,.705])for(const y of [-.677,.775]){
  port.cyl(dark,x,y,.024,.084,.009)
  port.tor(0xb1ac9d,x,y,.03,.081,.012)
  port.box(0xc99757,x,y,.042,.152,.031,.024,0,0,0,.007)
 }
 port.finish()
 // The spoked pressure door sits below the skin. Only the center and
 // folded treads clear the passage while the outer seal remains engaged.
 const plug=group(leaf,0,0,-.032),door=batch(plug)
 door.cyl(0x494647,0,0,-.043,bore+.004,.008,Math.PI/2,0,0,64)
 for(const r of [.16,.48,.62,.68])door.tor(r===.68?black:0xaaa394,0,0,-.023,r,.016)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,x=Math.cos(a),y=Math.sin(a)
  door.box(0xbdb6a8,.39*x,.39*y,-.013,.542,.032,.041,0,0,a,.006)
  door.rod(0x908a80,[.31*x,.31*y,-.018],[.54*x-.312*y,.54*y+.312*x,-.018],.012)
  door.box(metal,.625*x,.625*y,-.008,.067,.097,.041,0,0,a,.008)
  door.cyl(0xd2cabc,.625*x,.625*y,.013,.016,.012,Math.PI/2,0,0,6)
 }
 door.cyl(metal,0,0,-.008,.148,.047)
 door.cyl(0xbcb5a5,0,0,.019,.095,.018,Math.PI/2,0,0,8)
 door.finish()
 const ramp=group(hinge),step=batch(ramp)
 step.box(dark,0,.88,-.124,1.62,1.78,.086)
 for(let j=0;j<13;j++)step.box(metal,0,.078+j*.133,-.172,1.43,.088,.024)
 for(const side of [-1,1]){
  step.box(0xbdb9ae,side*.786,.89,-.18,.064,1.77,.093)
  for(let j=0;j<5;j++)step.box(amber,side*.734,.126+j*.36,-.201,.037,.162,.024,0,0,0,0,1)
 }
 step.finish()
 return (hatch,drop,openPort)=>{
  const k=T.MathUtils.smootherstep(hatch,0,1)
  plug.visible=ramp.visible=openPort<.01
  hinge.rotation.x=k*(Math.PI/2+Math.atan2(drop,3.53))
  ramp.position.z=leaf.position.z=.121*k
  ramp.scale.y=1+k*(Math.hypot(3.53,drop)/1.77-1)
 }
}
export function makeShip(scene){
 let ship=group(scene),body=group(ship),scale=shellScale,ready=false,out={}
 // keyLight carries the live light color and strength (relative to the old fixed sun); starlight scales the cool fill.
 let engines=[],light={value:V(-.54,.88,.53).normalize()},lighting={dir:V(-.57,.96,.46).normalize(),keyLight:{value:V(1,.79,.58)},starlight:{value:1},diskWrap:{value:0}}
 const loaded=fetch(asset('ship.bin')).then(r=>r.arrayBuffer()).then(buf=>{
  let values=new Float32Array(buf)
  if(values.length!==25846*24)throw new Error('Ranger geometry is incomplete.')
  shapeProw(values)
  let bufgeo=new T.BufferGeometry(),data=new T.InterleavedBuffer(values,8)
  for(let [name,n,k] of [['position',3,0],['normal',3,3],['occlusion',1,6],['glass',1,7]])bufgeo.setAttribute(name,new T.InterleavedBufferAttribute(data,n,k))
  let mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sun:light,...lighting},vertexShader:`
    varying vec3 p,N,eye;
    varying float shade,pane;
    attribute float occlusion,glass;
    void main(){
      p=position;N=normal;shade=occlusion;pane=glass;
      vec4 v=modelViewMatrix*vec4(position,1.);
      eye=normalize(-v.xyz)*normalMatrix;
      gl_Position=projectionMatrix*v;
    }
  `,fragmentShader:`
   varying vec3 p,N,eye;
   varying float shade,pane;
   uniform vec3 sun,keyLight;
   uniform float starlight,diskWrap;
   float random(vec2 v){return fract(sin(dot(v,vec2(23.41,47.78)))*5678.5);}
   void main(){
    vec3 n=normalize(N);
    float x=abs(p.x),y=p.y,h=p.z;
    // The aft pressure leaf and the boarding ramp close this rectangular opening.
    if(y<95.&&x<7.95&&h>2.05&&h<19.95)discard;
    vec2 uv=abs(n.z)>.44?p.xy:(abs(n.y)>.68?p.xz:p.yz);
    bool clearPane=pane>.5;
    bool vent=y<54.&&x>10.&&x<26.&&h>4.5&&h<14.5;
    bool collar=(x>36.&&y<162.)||(y>151.&&x>19.5+max(0.,175.-y)*.38);
    bool bottom=n.z<-.31||h<3.7||(y>216.3&&n.z<.35);
    bool frame=vent||bottom||collar||y<47.7||(y>55.6&&y<57.3);
    // Sparse access joints follow the canopy shoulders. No tiled grid
    // across the nose. Fade sub-pixel engraving instead of widening it.
    float shoulder=abs(x-18.2-max(0.,y-146.)*.17);
    float joint=min(shoulder,min(abs(y-76.),min(abs(y-111.5),abs(y-151.))));
    joint=min(joint,min(abs(y-165.),abs(y-209.)));
    if(y>151.)joint=min(joint,abs(x-16.2+.034*(y-151.)));
    if(y>81.&&y<128.)joint=min(joint,abs(x-15.5));
    float px=max(.01,fwidth(joint));
    float seam=(1.-smoothstep(.017,.048+px*.5,joint))*min(1.,.18/px);
    float variation=.018*random(floor(vec2(x*.046,y*.028)));
    vec3 base=frame?vec3(.034,.04,.05):vec3(.77,.755,.696);
    if(!frame&&n.z>.35&&x>27.5)base*=mix(.85,.37,smoothstep(27.5,31.,x));
    if(y<76.&&h>21.5&&x<28.)base=vec3(.036,.054,.072);
    if(y<75.&&y>55.&&h>20.)base=mix(vec3(.07,.084,.093),vec3(.56,.57,.53),smoothstep(20.8,21.52,h));
    // The foredeck is a pale ceramic slab flanked by ribbed titanium
    // shoulders. A narrow recessed strip breaks the two nose panels.
    if(!bottom&&y>152.&&n.z>.2){
     float rim=19.3+max(0.,181.-y)*.32;
     float rib=.5+.5*cos(y*10.);
     if(x<rim)base=vec3(.69,.679,.638)*(.88+.12*smoothstep(173.,177.,y));
     else base=vec3(.17,.18,.19)*(.79+.14*rib*(1.-smoothstep(.06,.45,fwidth(y)))+.1*random(floor(uv*1.6)));
     if(y>=173.&&y<175.4)base*=.32;
     if(abs(x-rim)<.38||abs(y-209.)<.17)base*=.31;
     if(x>15.7&&x<18.6&&y>189.&&y<205.)base*=.56;
    }
    if(x>27.&&x<34.&&y>93.&&y<108.&&h<14.)base*=.17;
    if(y>199.&&x>17.&&h<16.)base*=.18;
    if(y<52.&&x>9.&&n.y<-.6)base*=.37;
    float micro=random(floor(uv*8.))*.036*(1.-smoothstep(.09,.5,length(fwidth(uv))));
    base*=1.-seam*(frame?.18:.31)-variation-micro;
    if(bottom&&n.z<-.4){
     vec2 tile=vec2(p.x/2.5,y/3.7);
     tile.x+=.5*mod(floor(tile.y),2.);
     vec2 edgeDist=.5-abs(fract(tile)-.5);
     float joint=min(edgeDist.x,edgeDist.y);
     float relief=smoothstep(.005,.025+fwidth(joint),joint);
     base=vec3(.033,.037,.042)*(.78+.36*random(floor(tile)))*mix(.38,1.,relief);
    }
    if(y>77.&&y<129.&&x>14.&&x<15.2&&abs(y-100.)<.43)base=vec3(.76,.44,.08);
    float diff=max(dot(n,sun),0.);
    float edge=pow(1.-abs(dot(normalize(eye),n)),3.);
    // The disk and its lensed arc fill a wide patch of sky, so light wraps past the terminator.
    float wrap=max(dot(n,sun)+.6,0.)/1.6;
    vec3 c=base*(vec3(.23,.27,.325)*(.77+n.z*.23)*starlight+keyLight*(diff*1.14+wrap*.42*diskWrap));
    float spec=pow(max(0.,dot(normalize(sun+normalize(eye)),n)),34.);
    // Broad glossy lobe of the light source plus a thin rim lit from its side.
    vec3 refl=reflect(-normalize(eye),n);
    float lobe=pow(max(0.,dot(refl,sun)),7.)*(frame?.03:.075);
    c+=keyLight*(spec*(frame?.13:.24)+lobe)+edge*(vec3(.061,.074,.09)*starlight+keyLight*.05*(.35+.65*max(dot(n,sun),0.)));
    c*=mix(.12,1.,shade*shade);
    // Window panes are glass: a dark tint with a Fresnel sheen and the light's highlight, the cabin visible behind.
    float alpha=1.;
    if(clearPane){
     float glint=pow(spec,8.);
     c=vec3(.004,.009,.014)+vec3(.04,.065,.09)*edge+keyLight*(.04*lobe+glint*.09);
     alpha=min(1.,.58+edge*.33+glint);
    }
    // Seen from inside, the skin is the cabin's padded lining (film stills 22 and 44): dark quilting lit
    // by the cabin lamps, and the panes clear enough to fly by.
    if(!gl_FrontFacing){
     vec2 q=abs(fract(uv/2.4)-.5);
     float quilt=1.-.35*smoothstep(.36,.5,max(q.x,q.y));
     c=vec3(.02,.021,.023)*quilt*(.6+.4*shade);
     if(clearPane){c=vec3(.004,.008,.012)+spec*spec*vec3(.4,.5,.7);alpha=.12+spec*spec;}
    }
    #ifdef OPAQUE_SHELL
    if(clearPane)discard;
    #else
    if(!clearPane)discard;
    #endif
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
  bufgeo.userData.shell=true
  mat.defines={OPAQUE_SHELL:''}
  let mesh=new T.Mesh(bufgeo,mat)
  mesh.scale.setScalar(scale);mesh.rotation.x=-Math.PI/2;mesh.position.set(0,-10*scale,8.212+39.69*scale);body.add(mesh)
  // The same panes drawn again after the opaque pass as glass, over the cabin behind them.
  const panes=[]
  for(let i=0;i<values.length/8;i+=3){
   const j=i*8
   if(values[j+7]>.5||values[j+15]>.5||values[j+23]>.5)panes.push(i,i+1,i+2)
  }
  const glassGeo=new T.BufferGeometry()
  for(const name of ['position','normal','occlusion','glass'])glassGeo.setAttribute(name,bufgeo.getAttribute(name))
  glassGeo.setIndex(panes)
  const glass=new T.Mesh(glassGeo,mat.clone());glass.material.defines={};glass.material.transparent=true;glass.material.depthWrite=false
  glass.material.uniforms=mat.uniforms
  glass.scale.copy(mesh.scale);glass.rotation.copy(mesh.rotation);glass.position.copy(mesh.position);glass.renderOrder=2;body.add(glass)
  fitWindowTrim(mesh,values)
  out.ceiling=hullCeiling(values,scale,mesh.position)
  const shield=batch(group(body))
  // The aft service deck bridges the recessed print above the passage.
  // The lower edge follows the sill, leaving the full square hatch free.
  for(const s of [-1,1]){
   shield.patch(0x595a58,[s*.91,1.02,6.52],[s*2.7,.74,6.52],[s*2.07,.52,8.04],[s*.91,.94,8.15])
   shield.patch(0x34363a,[s*.91,.94,8.15],[s*2.07,.52,8.04],[s*2.07,.29,8.04],[s*.91,.26,8.15])
   shield.box(metal,s*.92,.012,8.13,.098,1.81,.128,0,0,0,.027)
   shield.rod(amber,[s*1.04,-.48,8.21],[s*1.04,.42,8.21],.032)
   for(const y of [-.48,.42])shield.rod(metal,[s*1.04,y,8.21],[s*.92,y,8.08],.034)
   shield.box(0x393e41,s*.892,.56,7.44,.105,.87,1.45)
   for(let j=0;j<6;j++)shield.box(0x15181c,s*1.53,.843-j*.045,6.94+j*.18,1.04,.063,.087,.22,0,-s*.29)
  }
  shield.box(0x94948c,0,.941,7.375,1.86,.091,1.57,.05)
  for(let j=0;j<11;j++)shield.box(0x33373a,0,1.034-j*.0062,6.75+j*.124,1.68,.041,.078,.05)
  for(const [a,c,d,e] of out.ceiling.skirt)shield.patch(0x2b2e33,a,c,d,e)
  // Stagger the ceramic rows around the circular service hatch.
  for(let i=0;i<25;i++)for(let j=0;j<14;j++){
   const x=(j-6.5)*.308,z=.365+i*.312
   if(Math.hypot(x,z-floorPort.z)<.83)continue
   shield.box([0x282b30,0x2d3034,0x303338,0x26292d][(i*7+j*j+i*j)%4],x,-1.006,z,.301,.014,.305)
  }
  for(const side of [-1,1]){
   shield.box(black,side*1.78,-1.019,4.27,.13,.035,6.6)
   for(let i=0;i<9;i++){
    shield.box(metal,side*1.78,-1.04,1.31+i*.73,.115,.018,.58)
    shield.cyl(black,side*1.78,-1.052,1.1+i*.73,.027,.012,0,0,0,8)
   }
  }
  shield.finish()
  ready=true
 })
 let parts=group(body),{box,cyl,tor,finish}=batch(parts)
 const cores=group(parts),lit=batch(cores)
 const jets=attitudeJets(parts)
 parts.scale.setScalar(scale);parts.position.set(0,-10*scale,8.212+39.69*scale)
 for(let s of [-1,1]){
  let x=17.87*s
  // Each throat sits inside the original recess (STL y from 41 to 51).
  box(black,x,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68)
  for(let i=0;i<5;i++){
   let l=x+(i-2)*2.56
   box(metal,l,9.3,-46.2,2.27,5.63,.93)
   box(0x0b2433,l,9.3,-45.67,2.04,5.18,.44)
   for(let j=0;j<3;j++)lit.box(0xb9edff,l,7.92+1.39*j,-45.32,1.8,1.07,.42,0,0,0,0,1)
  }
  engines.push(glow(parts,x,9.2,-44.97,27,15,0x4ab7ff,.88))
  engines.push(glow(parts,x,9.2,-44.84,16,6.4,0xd7faff,.86))
  let plume=glow(parts,x,9.2,-42.85,22,12,0x76ceff,.2);plume.userData.jet=true;engines.push(plume)
  let red=s<0?0xff5634:0x6dffcc
  box(red,s*wingX(45.78),2.77,-113,.72,.56,1.83,0,0,0,0,1)
  glow(parts,s*wingX(45.78),3,-113,6.8,6.8,red,.94)
  for(let j of [6.8,12.41])box(0xffcd86,s*9.36,j,-40.63,.38,.42,.3,0,0,0,0,1)
 }

 lit.finish()
 const coreMat=cores.children[0].material=cores.children[0].material.clone()
 // Permanent pressure-vessel underside in the printed part's coordinates.
 // Leave the rear opening clear for the boarding ramp.
 box(0x282c33,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28)
 for(const s of [-1,1]){
  box(0x242830,s*8.46,4.2,-71.8,.89,7.42,64.7)
  box(metal,s*7.57,.26,-72,.32,.13,62)
 }
 box(dark,0,3,-102,17.56,5.61,7)
 box(0x34383e,0,-.26,-116,6,.45,9,0,0,0,.18)
 for(let j=0;j<4;j++){
  box(0x171a20,0,.29,-48-j*15,14.95,.11,.17)
  for(const s of [-1,1])cyl(metal,s*2.35,-.52,-113-j*2,.156,.125,0,0,0,8)
 }
 // Heat shield recess and pressure barrel between hatch and outer plate.
 floorInterface(body,false)
 const sleeve=batch(body)
 sleeve.cyl(0x242830,0,-.94,floorPort.z,floorPort.rim,.236,0,0,0,64)
 sleeve.finish()
 const moveHatch=aftHatch(body)
 const liftPlumes=[]
 for(let side of [-1,1])for(let pos of [78,136]){
  let x=side*(pos===78?24:18)
  const stream=group(parts,x,-1.6,-pos)
  for(let n=0;n<10;n++){
   const vapor=glow(stream,0,-1-n*6.4,0,12+n*1.75,16+n*2.15,n?0x89c9ed:0xd9faff,0)
   vapor.userData.strength=1.42*Math.exp(-n*.255);vapor.renderOrder=3
  }
  liftPlumes.push(stream)
  cyl(0x34383b,x,1.65,-pos,6.05,5.6,0,0,0,8,5.92)
  cyl(black,x,-1.21,-pos,5.26,.24,0,0,0,32)
  tor(metal,x,-1.34,-pos,5.36,.22,Math.PI/2,0,0,32)
  tor(0x48494a,x,-1.36,-pos,3.98,.16,Math.PI/2,0,0,32)
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8
   box(0x3e4449,x+Math.cos(a)*2.65,-1.39,-pos+Math.sin(a)*2.65,2.52,.19,.38,.28,-a)
   if(!(i%2))cyl(0x8c8981,x+Math.cos(a)*5.64,-1.41,-pos+Math.sin(a)*5.64,.13,.22,0,0,0,6)
  }
  cyl(metal,x,-1.51,-pos,1.57,.49,0,0,0,16,1.05)
  cyl(black,x,-1.8,-pos,.84,.12,0,0,0,16)
 }
 finish()
 return Object.assign(out,{ship,body,loaded,lighting,ready:()=>ready,update(t,thrust,turn,stretch,surface,translation,vertical=0,precision=false,openPort=0){
  const lift=Math.sqrt(vertical)
  for(const column of liftPlumes){
   column.visible=lift>.001
   if(column.visible){
    column.scale.y=.57+.49*lift
    for(const plume of column.children)plume.material.opacity=plume.userData.strength*lift*(.96+.04*Math.sin(t*21))
   }
  }
  const powered=thrust>.001
  coreMat.color.setScalar(thrust*thrust*1.35)
  cores.visible=powered
  const drop=surface?.id===2?.48:.42+(surface?.gearHeight||0)
  moveHatch(surface?.hatch||0,drop,openPort)
  body.scale.z=stretch
  const sunlight=lighting.dir.clone()
  if(surface){
   sunlight.applyQuaternion(surface.local.basis.clone().invert())
  }
  sunlight.applyQuaternion(ship.quaternion.clone().invert())
  light.value.set(sunlight.x,-sunlight.z,sunlight.y)
  let power=Math.abs(thrust)
  for(let s of engines){
   s.visible=powered
   if(s.userData.jet){s.position.z=-42.85+power*7.8;s.scale.y=11+power*14;s.material.opacity=power*.86}
   else s.material.opacity=power*(.98+Math.sin(42*t)*.045)
  }
  jets(t,turn,translation,0,precision)
 }})
}
const f=x=>x.toFixed(3)
const ringCut=`
 float rho=length(vCut.xy),h=${f(floorR)}-rho;
 bool cut=vCut.z>${f(hub.back)}&&vCut.z<${f(hub.front)}&&rho<${f(hub.radius-.05)};
 cut=cut||portOpen>.5&&vCut.z>${f(hub.front-.1)}&&vCut.z<${f(receiver)}&&rho<${f(hub.throat+.025)};
 cut=cut||vCut.x>${f(hub.radius-.3)}&&vCut.x<${f(floorR-2.6)}&&length(vCut.yz-vec2(0.,${f(spokeZ)}))<${f(spokeRadius-.02)};
 if(h>-.06&&h<2.74){
  float u=atan(vCut.y,vCut.x)*${f(floorR)},k=floor(u/${f(pitch)}+.5),du=u-k*${f(pitch)},d=length(vec2(du,vCut.z));
  k=mod(k,12.);
  float bay=k<.5?${f(windows[0])}:(${windowRooms.slice(1).map(r=>`abs(k-${r}.)<.5`).join(`||`)})?${f(windows[1])}:0.;
  cut=cut||d<${f(roomRadius-.09)};
  cut=cut||abs(vCut.z)<1.22&&h<2.42&&abs(du)>3.;
  cut=cut||bay>0.&&abs(du)<bay&&h>${f(glazing.sill)}&&h<${f(glazing.head)}&&vCut.z<0.&&vCut.z>${f(-glazing.face-.1)};
 }
 if(cut)discard;`
// Lander in its own frame: nose -Z, pressure coupling on top of the spine.
export function makeLander(parent){
 const craft=group(parent),{box,cyl,tor,rod,patch,finish}=batch(craft)
 craft.name='Lander'
 const skin=0x938e83,armor=0x555557,edge=0xbeb9ac
 box(dark,0,.54,0,4.55,2.1,17.8,0,0,0,.48)
 box(skin,0,1.56,0,3.8,.34,17.55,0,0,0,.13)
 cyl(black,0,1.81,0,1.26,.24,0,0,0,24)
 tor(edge,0,1.99,0,1.04,.125,Math.PI/2)
 for(const s of [-1,1]){
  for(let i=0;i<9;i++){
   const z=(i-4)*1.84
   box(armor,s*2.19,.47,z,.26,1.69,1.76,0,0,0,.07)
   box(metal,s*1.65,1.76,z,.27,.11,1.76)
   if(i<3)box(0x101d25,s*.75,1.765,z,1.15,.064,1.28,0,0,0,.03)
   if(i<2)box(black,s*.75,-.53,z,1.15,.12,1.28)
  }
  for(const end of [-1,1]){
   const z=end*4.85
   // Each pair of canted nacelles has an angled outboard shoulder and a flat sole.
   const face=[[1.32,1.61],[3.32,2.12],[6.91,1.23],[7.5,.44],[6.37,-1.69],[4.32,-3.07],[2.67,-3.07],[1.84,-1.64]]
   const corner=(k,d)=>[s*face[k][0],face[k][1],z+d*(k===2||k===3?1.95:2.61)]
   for(let i=0;i<face.length;i++){
    const n=(i+1)%face.length
    patch([skin,armor,edge,skin,armor,dark,metal,armor][i],corner(i,-1),corner(n,-1),corner(n,1),corner(i,1))
    for(const d of [-1,1]){
     const a=corner(i,d),b=corner(n,d),center=[s*4.12,-.38,z+d*2.92]
     const mid=b.map((v,k)=>(v+center[k])*.5)
     patch(i%2?armor:metal,a,b,mid,center)
     rod(edge,a,b,.059)
    }
   }
   for(let i=0;i<4;i++){
    box(i===1?skin:0x716f6a,s*5.09,1.73,z+(i-1.5)*.99,3.54,.14,.94,0,0,-s*.245,.035)
    const bay=z+(i-1.5)*.87
    box(armor,s*6.97,-.62,bay,.115,2.12,.84,0,0,-s*.49)
    box(black,s*6.98,-.75,bay,.094,.72,.56,0,0,-s*.49)
    for(let n=0;n<5;n++)box(metal,s*(6.861+.067*n),-1+n*.125,bay,.095,.044,.52,0,0,-s*.49)
    box(i%2?metal:armor,s*5.36,-2.42,bay,2.28,.11,.84,0,0,s*.59)
    box(dark,s*5.36,-2.49,bay,1.51,.045,.58,0,0,s*.59)
    for(let k of [-1,1])box(skin,s*(5.36+k*.44),-2.53+k*.295,bay,.08,.056,.54,0,0,s*.59)
   }
   cyl(dark,s*3.48,-3.06,z,.79,.22,0,0,0,8)
   tor(metal,s*3.48,-3.19,z,.62,.067,Math.PI/2)
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    box(0x83827f,s*3.48+.339*Math.cos(a),-3.205,z+.339*Math.sin(a),.413,.054,.072,.38,-a)
   }
   for(const d of [-1,1]){
    box(metal,s*3.47,-3.083,z+1.62*d,1.41,.122,1.26)
    box(black,s*3.47,-3.157,z+1.62*d,1.16,.042,.98)
    for(let j=-2;j<=2;j++)box(armor,s*3.47,-3.203,z+1.62*d+j*.18,1.05,.072,.1)
   }
   if(end<0){
    box(skin,s*2.58,-.16,-8.22,2.78,3.72,3.2,0,0,-s*.23,.49)
    for(let i=0;i<3;i++){
     const x=s*(2.77-i*.16),y=.89-i*.74
     box(metal,x,y,-9.828,1.72,.69,.057,0,0,-s*.23,.026)
     box(0x101d25,x,y,-9.865,1.55,.55,.045,0,0,-s*.23,.022)
     box(skin,x,y,-9.905,.06,.55,.04,0,0,-s*.23)
    }
   }else{
    box(armor,s*3.82,-.5,8.06,2.68,4.94,3.07,0,0,-s*.43,.44)
    for(let i=-1;i<=1;i++){
     const x=s*(3.82+i*.58),y=-.5+i*1.26
     cyl(dark,x,y,9.68,.7,.67,Math.PI/2,0,0,16,.48)
     cyl(black,x,y,10.02,.593,.025,Math.PI/2,0,0,24)
     tor(metal,x,y,10.03,.633,.055)
     tor(0x5c5249,x,y,10.04,.388,.043)
     // Stepped exhaust liners inside the two canted banks of three.
     for(let k=0;k<3;k++)tor(k===2?dark:0x747678,x,y,10.04+k*.016,.55-k*.068,.018,0,0,0,28)
     cyl(0x161824,x,y,10.045,.35,.03,Math.PI/2,0,0,24)
     for(let k=0;k<8;k++){
      const a=k*Math.PI/4
      cyl(edge,x+.626*Math.cos(a),y+.626*Math.sin(a),10.086,.034,.045,Math.PI/2,0,0,6)
     }
    }
   }
  }
 }
 finish()
 return craft
}
// One draw call for all twelve bells. Each plume starts at the lip and
// expands into a faint blue exhaust that fades along the thrust axis.
function stationExhaust(station,drives){
 const jet=new T.CylinderGeometry(1.42,.77,1,24,12,true).translate(0,.5,0).rotateX(-Math.PI/2)
 const colors=[],vertices=jet.attributes.position
 for(let i=0;i<vertices.count;i++){
  const u=-vertices.getZ(i)
  colors.push(.12+.68*(1-u)**5,.48+.47*(1-u)**3,1,(1-u)**2)
 }
 jet.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 const geometry=mergeGeometries(drives.map(({position:p})=>jet.clone().translate(p.x,p.y,0)))
 const exhaust=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,transparent:true,
  side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
 exhaust.name='Endurance exhaust'
 exhaust.position.z=drives[0].position.z
 station.add(exhaust)
 return (thrust,boost)=>{
  const power=Math.sqrt(Math.max(0,thrust))
  exhaust.visible=power>.01
  exhaust.scale.z=power*(boost?15:9)
  exhaust.material.opacity=power*(boost?.78:.6)
  for(const light of drives){
   light.visible=exhaust.visible
   light.material.opacity=power
   light.scale.setScalar(3.22+power*(boost?3.5:2))
  }
 }
}
// The outer pressure windows follow the same arc as the deck and light wells.
// Fit them after the hull cut so the glass and frames survive that cut.
function fitWindows(station){
 const {sill,head,face}=glazing
 const trim=batch(station),panes=[]
 for(const i of windowRooms){
  const u=i*pitch,w=windows[i?1:0],a=u/floorR
  const glass=new T.RingGeometry(floorR-head,floorR-sill,24,1,a-w/floorR,2*w/floorR)
  panes.push(glass.translate(0,0,-face))
  const at=(x,y,d)=>toStation(u+x,y,-face-d).toArray()
  // A sloped outer lip bridges the panel seams. The inner black seal
  // carries two narrow mullions on Command, clear of the pilot's centerline.
  for(const [h,sign] of [[sill,-1],[head,1]]){
   for(let j=0;j<20;j++){
    const x=w*(j/10-1),end=x+w/10
    const rail=(color,y0,d0,y1,d1)=>trim.patch(color,at(x,y0,d0),at(end,y0,d0),at(end,y1,d1),at(x,y1,d1))
    rail(black,h,-.06,h+sign*.08,.13)
    rail(i?metal:white,h+sign*.08,.13,h+sign*.21,-.08)
   }
  }
  for(const side of [-1,1]){
   const x=side*(w+.085),angle=a+x/floorR
   trim.box(i?metal:white,...at(x,(head+sill)/2,.01),head-sill+.39,.21,.23,0,0,angle,.035)
   if(i===0){
    const post=side*.87
    trim.box(dark,...at(post,(head+sill)/2,.046),head-sill+.09,.072,.126,0,0,a+post/floorR,.014)
    trim.box(0xffcd86,...at(x,head-.14,.138),.24,.095,.026,0,0,angle,.009,1)
   }
  }
 }
 trim.finish()
 const glass=new T.Mesh(mergeGeometries(panes),new T.MeshPhysicalMaterial({
  color:0x79aec6,metalness:0,roughness:.09,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide
 }))
 glass.name='Endurance pressure windows'
 station.add(glass)
}
export function makeStation(scene){
 const portOpen={value:0}
 let station=group(scene),{box,cyl,tor,rod,add,finish}=batch(station)
 // Twelve distinct pressure modules, one radial access spine and four main drives.
 const drives=[]
 let dim=0x32353a,pale=0xd6d2c7,gray=0x858587
 for(let i=0;i<12;i++){
  let a=i*Math.PI/6,co=Math.cos(a),si=Math.sin(a)
  let point=(r,w,z)=>[r*co-w*si,r*si+w*co,z]
  let block=(c,r,w,z,d,l,h,b=0,emit=0)=>box(c,...point(r,w,z),d,l,h,0,0,a,b,emit)
  let thruster=driveModules.includes(i),solar=i%3===0
  // Radial center R and half extents: tip along the radius, hw along the ring, D along the axis.
  const R=(hull.inner+hull.outer)/2,tip=(hull.outer-hull.inner)/2,hw=thruster?hull.driveHalf:hull.half,D=hull.depth
  block(pale,R,0,0,tip*2,hw*2,D*2,.34)
  if(thruster)for(let side of [-1,1]){
   for(let j=0;j<4;j++){
    const r=R-tip+(.5+j)*tip*.5
    block(j%2?gray:pale,r,side*(hw-1.2),D+.02,tip*.48,2.25,.16,.031)
    block(dim,r,side*(hw-1.2),-D-.02,tip*.48,2.21,.16)
    for(let k=0;k<4;k++)block(0x77797c,r,side*(hw-1.95+.51*k),-D-.14,tip*.39,.36,.15)
   }
   for(let j=0;j<10;j++)block(j%3?pale:gray,R-tip+tip*(j+.5)/5,side*hw,0,tip*.188,.18,D*2-.53)
   cyl(dim,...point(R,side*(hw-1.2),D+.19),.75,.53)
   tor(0x968577,...point(R,side*(hw-1.2),D+.52),.59,.094,0,0,0,24)
  }
  // Fore and aft faces: service rails, the solar or radiator panel and the lamps toward the hub.
  const panel=tip*2-2.3,row=(hw*2-.56)/3
  for(let s of [-1,1]){
   block(gray,R-tip+1.4,0,s*(D-.02),.27,hw*2-.47,.19)
   block(0xebe6d9,R-tip+2.25,0,s*(D+.02),1.12,hw*2-.42,.16)
   block(dim,R-tip+2.18,s*(hw-1.04),s*(D+.13),.57,.58,.13)
   block(solar||thruster?dark:0xb8b7b1,R+1.1,0,s*(D+.03),panel,hw*2-.56,.13)
   for(let j=-1;j<2;j++){
    block(solar||thruster?0x273440:white,R+1.09,j*row,s*(D+.13),panel-.27,row-.2,.12)
    if(solar||thruster){
     for(let k=0;k<24;k++)block(k%6?0x465059:0x8e8f91,R+1.09-panel/2+(k+.5)*panel/24,j*row,s*(D+.21),.028,row-.31,.035)
     for(let k=-1;k<=1;k++)block(0x616d77,R+1.09,(j+k*.248)*row,s*(D+.21),panel-.3,.026,.034)
    }else{
     for(let k=-2;k<=2;k++)block(gray,R+1.09+k*panel*.189,j*row,s*(D+.201),.039,row-.22,.026)
     for(let e of [-1,1])block(dim,R+1.09+e*panel*.432,j*row,s*(D+.215),.31,.59,.056)
    }
   }
   for(let k=0;k<4;k++){
    block(k===2&&i%2?0xa78a60:0xc2c4c0,R+tip*(k-1.5)*.49,s*(hw+.01),0,2.2,.15,D*2-.99)
    block(dim,R+tip*(k-1.5)*.49,s*(hw+.05),D*.55,.52,.1,.72)
   }
   for(let j=0;j<4;j++)block(0xffdfae,R-tip+.18,(j-1.5)*1.13,s*(D-.39),.32,.5,.31,0,1)
  }
  if(thruster){
   // Film still 14: a bevelled box frame stands off the face and the three bells sit inside it.
   block(black,R+2,0,-D-.1,3.2,6.6,.2)
   for(let e of [-1,1]){
    block(dim,R+2+e*1.65,0,-D-.6,.36,7,1.2,.08)
    block(dim,R+2,e*3.32,-D-.6,3.3,.36,1.2,.08)
   }
   for(let k of [-1,0,1]){
    cyl(0x313236,...point(R+2,k*2.08,-D-.65),.81,1,Math.PI/2,0,a,32,1)
    cyl(black,...point(R+2,k*2.08,-D-.22),.8,.06)
    cyl(black,...point(R+2,k*2.08,-D-1.151),.92,.025,Math.PI/2,0,a,32)
    for(let n=0;n<3;n++)tor(n?0x393736:0x9b958c,...point(R+2,k*2.08,-D-1.17),.95-n*.089,.026,0,0,0,32)
    drives.push(glow(station,...point(R+2,k*2.08,-D-1.3),3.22,3.22,0xc0eaff,.24))
   }
  }
  for(let sign of [-1,1]){
   for(let k=0;k<8;k++){
    block(k%3?gray:dim,R-tip+(.5+k)*tip*.25,sign*(hw+.04),0,1.14,.08,3.32)
    block(dim,R-tip+(.5+k)*tip*.25,sign*(hw+.08),-.49,.18,.04,1.1)
   }
   for(let k=0;k<7;k++){
    block(k%3?pale:0xb1b1aa,R+tip+.04,sign*(.26+.44*k),0,.1,.414,D*2-.87)
   }
   block(0x797875,R-tip+.23,sign*1.65,-D-.18,1.65,2.95,.32,.05)
   for(let k=0;k<6;k++)block(dim,R-tip-.4+.23*k,sign*1.65,-D-.36,.11,2.39,.085)
  }
  // Connector drums stand along the axis between the modules; the tubes through them are wide
  // enough for the walkway and open at the module walls, so the corridor runs straight into each room.
  let aa=a+Math.PI/12,C=connector
  let P=(r,w,z)=>[r*Math.cos(aa)-w*Math.sin(aa),r*Math.sin(aa)+w*Math.cos(aa),z]
  const sleeve=(c,r,w0,w1,n=20)=>{
   const p=V(...P(C,w0,0)),q=V(...P(C,w1,0)),geo=new T.CylinderGeometry(r,r,p.distanceTo(q),n,1,true)
   geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize()))
   add(geo,c,...p.lerp(q,.5).toArray())
  }
  sleeve(metal,1.95,-3.3,3.3)
  for(let k of [-1,1]){
   sleeve(pale,2.08,k*1.15,k*2.57)
   sleeve(dim,2.16,k*1.83,k*2.14)
   rod(metal,P(C-1.4,-3.3,k*1.4),P(C-1.4,3.3,k*1.4),.121)
  }
  cyl(pale,...P(C,0,0),2.4,4.7,Math.PI/2,0,0,12)
  cyl(dim,...P(C,0,2.45),1.9,.22)
  tor(gray,...P(C,0,2.66),1.4,.17)
  cyl(dim,...P(C,0,-2.36),1.88,.36)
  cyl(gray,...P(C,0,-2.57),1.6,.12)
  tor(pale,...P(C,0,-2.65),1.25,.067,0,0,0,24)
  for(let k=0;k<6;k++)box(dim,...P(C-.61+k*.237,0,-2.66),.13,1.12,.09,0,0,aa)
  // Four drums carry an outboard docking port, as on the stat-sheet plan.
  if(hull.pods.includes(i)){
   rod(pale,P(C+1.5,0,0),P(26.6,0,0),1.3,12)
   cyl(pale,...P(28.6,0,0),1.1,4.2,0,0,aa-Math.PI/2,16,1.9)
   for(const [r,rad,h,c] of [[29.1,1.26,.18,dim],[30.75,1.05,.3,gray],[30.95,.62,.12,black]])cyl(c,...P(r,0,0),rad,h,0,0,aa-Math.PI/2,20)
  }
 }
 // The spoke rises from the hub beside the docking throat and carries the ladder down to Command.
 const spokeTop=hull.inner+.2,step=(spokeTop-.4-3.2)/5
 rod(gray,[2.3,0,spokeZ],[spokeTop,0,spokeZ],1.7,12)
 for(let i=0;i<5;i++){
  rod(i===1?dim:pale,[3.2+i*step,0,spokeZ],[3.2+(i+.94)*step,0,spokeZ],1.95,16)
  rod(dim,[3.4+i*step,0,spokeZ],[3.72+i*step,0,spokeZ],1.98,16)
 }
 for(let s of [-1,1]){
  box(dim,0,s*4.29,-1.23,9,4,7.81,0,0,0,.7)
  box(pale,0,s*4.29,-1.23,8.6,4.42,6.24,0,0,0,.41)
  for(let j=0;j<6;j++)box(gray,-2.62+j*1.04,s*4.3,1.98,.88,3.77,.3)
  rod(metal,[3,s*1.6,1.25+spokeZ],[spokeTop-.7,s*1.6,1.25+spokeZ],.17)
  // Aft of the hub, the two faceted cradle arms of the Lander bay span the hub across the spoke.
  box(0x6b6f75,0,s*7.3,-7.2,10.4,2.6,6.2,0,0,0,.3)
  box(dim,0,s*7.3,-7.2,9.6,2.9,4.6,0,0,0,.2)
  for(let x of [-1,1]){
   box(0x6b6f75,x*6,s*5.7,-7.2,2.9,5,6.2,0,0,-x*s*.5,.3)
   box(gray,x*3.6,s*5.2,-4.6,2.2,2.2,1.4,0,0,0,.15)
  }
 }
 // The aft Lander port on the axis and a spare port out along -X.
 const lander=makeLander(station)
 lander.position.z=-12.3
 lander.rotation.x=Math.PI/2
 cyl(dim,0,0,-6.9,2.2,5.6,Math.PI/2,0,0,24)
 for(const [z,r,c] of [[-9.75,2.45,gray],[-10.05,1.7,black]])cyl(c,0,0,z,r,.3,Math.PI/2,0,0,32)
 rod(pale,[-4.3,0,-1.23],[-8.8,0,-1.23],1.4,16)
 cyl(gray,-8.9,0,-1.23,1.55,.3,0,0,Math.PI/2,24)
 cyl(black,-9.1,0,-1.23,1.05,.12,0,0,Math.PI/2,24)
 for(let j=0;j<10;j++)cyl([white,dark,white,metal,dark,pale,metal,pale,dim,black][j],0,0,-4+j*.78,4.63-j*.296,.8,Math.PI/2,0,0,16)
 // Receiver coordinates start at the outermost surface of its gasket.
 const socket=group(station,0,0,receiver),face=batch(socket)
 socket.name='Endurance receiver'
 // The station carries the transfer passage from the hub to the ramp.
 const reach=receiver-3.79
 face.cyl(gray,0,0,-(reach+.55)/2,1.02,reach+.15,Math.PI/2,0,0,64,1.37)
 for(let i=1;i<7;i++){
  const t=i/7
  face.tor(i%3?metal:pale,0,0,-.2-(reach+.15)*t,1.02+.35*t,.032)
 }
 for(let [r,z,c,w] of [[1.94,-.69,gray,.087],[1.68,-.3,metal,.095],[1.55,-.23,pale,.057],[1.32,-.26,dim,.095],[1.16,-.24,gray,.096],[.91,-.2,pale,.06]]){
  face.tor(c,0,0,z-reach,r,w,0,0,0,56)
 }
 face.cyl(dim,0,0,-.19,1.18,.18)
 face.cyl(metal,0,0,-.096,.932,.066,Math.PI/2,0,0,64)
 gasket(face,0)
 const hooks=[],pivot=-.15,draw=.005,padDepth=.012
 const pad=captureDepth-pivot+draw
 for(let j=0;j<36;j++){
  const a=j*Math.PI/18,x=Math.cos(a),y=Math.sin(a)
  face.cyl(metal,x*1.43,y*1.43,-reach-.23,.056,.15,Math.PI/2,0,0,8)
  if(j%3===0){
   face.box(j%6?gray:pale,x*1.85,y*1.85,-reach-.42,.51,.5,.32,0,0,a,.04)
   face.box(j%6?0xffbe5b:0xc2ecfc,x*1.85,y*1.85,-reach-.25,.063,.24,.048,0,0,a,0,1)
  }
  if(j%6!==0)continue
  const mount=group(socket,1.02*x,1.02*y,pivot)
  mount.rotation.z=a
  const arm=group(mount),b=batch(arm)
  face.box(dim,1.1*x,1.1*y,-.21,.47,.32,.2,0,0,a,.026)
  b.box(gray,0,0,0,.121,.24,.14,0,0,0,.011)
  for(let side of [-1,1]){
   b.box(0xbab9af,0,side*.066,pad/2,.075,.054,pad+.028,0,0,0,.007)
   b.box(metal,-.112,side*.066,pad+.014,.243,.057,.012,0,0,0,.003)
  }
  b.box(amber,0,0,pad-.018,.081,.174,.046,0,0,0,.006)
  b.box(black,-.2,0,pad+padDepth/2,.074,.17,padDepth)
  b.finish();hooks.push(arm)
 }
 face.finish()
 finish()
 // Attach animated jets after cutting the hull. The cut pass clones
 // materials, which would disconnect the live RCS shader uniforms.
 cutMaterials(station,{frame:station,uniforms:{portOpen},declare:'uniform float portOpen;',key:'ring',test:ringCut})
 fitWindows(station)
 const drive=stationExhaust(station,drives),jets=attitudeJets(station,true),reverse=V(),rates=V()
 station.userData.actuate=g=>{
  portOpen.value=g.openPort>.01?1:0
  const sec=g.docked||g.carrier?12:g.seal
  for(let i=0;i<6;i++){
   const arm=hooks[i],t=T.MathUtils.smoothstep(sec,.5*i,.5*i+.62)
   // Slide under the lip before pulling the pad against its back face.
   arm.position.x=.21*(1-t)
   arm.position.z=-draw*T.MathUtils.smoothstep(sec,3.4,6.6)
  }
  const active=g.carrier&&!g.fall,thrust=active?g.thrust:0
  drive(thrust,g.boosting||g.auto?.boost)
  reverse.z=Math.min(0,thrust)
  if(active){rates.copy(g.omega);rates.z=-g.ringRate}
  jets(g.t,active?rates:null,reverse,g.roll,true)
 }
 return station
}

// Follow boundary edges of the actual glass triangles in the uploaded print.
// One buffer holds all of the raised gasket profiles.
function fitWindowTrim(hull,data){
 const edges=new Map(),vertices=[],indices=[]
 for(let i=0;i<data.length;i+=24){
  if(data[i+7]<.5||data[i+15]<.5||data[i+23]<.5)continue
  for(let j=0;j<3;j++){
   const a=V().fromArray(data,i+8*j),b=V().fromArray(data,i+8*((j+1)%3))
   const key=[a.toArray().join(','),b.toArray().join(',')].sort().join(':')
   if(edges.has(key))edges.delete(key)
   else edges.set(key,[a,b,V().fromArray(data,i+3)])
  }
 }
 for(const [a,b,n] of edges.values()){
  const t=b.clone().sub(a).normalize(),u=n.clone().cross(t).normalize(),v=t.clone().cross(u)
  const base=vertices.length/3
  for(let j=0;j<6;j++){
   const angle=Math.PI*j/3
   const off=u.clone().multiplyScalar(.195*Math.cos(angle)).addScaledVector(v,.085+.15*Math.sin(angle))
   for(const p of [a,b])vertices.push(p.x+off.x,p.y+off.y,p.z+off.z)
   const k=base+2*j,l=base+2*((j+1)%6)
   indices.push(k,l,k+1,l,l+1,k+1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals()
 hull.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:0x393e43,metalness:.7,roughness:.42,side:T.DoubleSide})))
}

// A sealed bulkhead face. Both sides use the same local XY pattern, +Z
// points at the viewer. Keep the floor side flush with the tread plates.
export function pressureFace(parent,inside,bulkhead=false){
 const h=group(parent),b=batch(h),{tor,box,rod,cyl}=b
 const light=inside?0xb7b6ac:0x55575a,edge=inside?0x767970:0x8e9293
 const r=floorPort.radius
 const pin=(c,x,y,z,w,d,n=16)=>cyl(c,x,y,z,w,d,Math.PI/2,0,0,n)
 pin(0x161b20,0,0,-.013,.765,.032,64)
 tor(edge,0,0,.001,.743,.023)
 tor(black,0,0,.005,.694,.023)
 tor(edge,0,0,.008,.662,.012)
 pin(0x20232b,0,0,.006,r,.012,64)
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6,cs=Math.cos(a),sn=Math.sin(a)
  const pt=(d,t,z)=>[d*Math.cos(t),d*Math.sin(t),z]
  const t0=a+.013,t1=a+Math.PI/6-.013
  // Raised webs with inset panels and individual fasteners.
  b.patch(j%3?light:edge,pt(.195,t0,.014),pt(.639,t0,.014),pt(.639,t1,.014),pt(.195,t1,.014))
  rod(edge,pt(.196,a,.013),pt(.639,a,.013),.009)
  for(const d of [.246,.575,.719])pin(d===.719?black:edge,d*cs,d*sn,.018,.012,.008,6)
  if(j%2===0){
   box(black,.701*cs,.701*sn,.019,.082,.141,.019,0,0,a,.006)
   box(edge,.699*cs,.699*sn,.029,.053,.115,.008,0,0,a)
   box(amber,.695*cs,.695*sn,.035,.038,.033,.005,0,0,a)
  }
 }
 pin(black,0,0,.014,.196,.025,48)
 tor(edge,0,0,.022,.184,.013)
 tor(0x272b2c,0,0,.022,.148,.012)
 pin(0x0d1822,0,0,.028,.132,.007,48)
 for(let j=0;j<20;j++)pin(metal,.165*Math.sin(j*Math.PI/10),.165*Math.cos(j*Math.PI/10),.031,.007,.008,6)
 if(inside){
  const reach=bulkhead?.115:.034
  pin(black,.34,-.24,.018,.116,.01,32)
  pin(edge,.34,-.24,.023,.091,.012,32)
  tor(metal,.34,-.24,reach,.084,.013)
  rod(dark,[.18,-.045,.032],[.34,-.24,reach],.019)
  pin(amber,.34,-.24,reach,.026,.014,8)
 }
 b.finish()
 return h
}
export function floorInterface(parent,inside){
 const port=pressureFace(parent,inside)
 port.name=inside?'Floor pressure hatch':'Ventral port'
 port.rotation.x=inside?-Math.PI/2:Math.PI/2
 port.position.set(0,inside?.009:floorPort.outerY,floorPort.z)
 return port
}
