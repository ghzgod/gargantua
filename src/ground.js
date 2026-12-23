import {approachFrame,nearSurface,planetSun,skyKey,skyFill,soilFill,night,globeSurface} from './atmosphere'
import {deckHeight} from './airlock'
import {mounted} from './mounts'
import {exhaust} from './power'
import * as T from 'three'
import {crouch} from './airframe'
import {V,clamp} from './render'
import {walker} from './sable'
import {batch,group,glow,metal,amber,black,makeLander} from './model'
import {ripples,width} from './ripples'
import {waveShader,lead} from './breaker'
import {front,water,weather as oceanWeather,windSea,windStrength} from './swell'
import {astronaut} from './suit'
const shared=`
uniform float t,storm,front,world,touch,alt,stepRate,hullYaw,planing;
uniform vec3 sun,air,deep,lightColor;
uniform vec2 boots,robot,craft;
uniform sampler2D randomField;
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);
 return texture2D(randomField,(a+f*f*(3.-2.*f)+.5)/256.).r;
}
float fb(vec2 p){
 float y=0.,amp=.54;
 for(int i=0;i<5;i++){
  y+=noise(p)*amp; p=mat2(1.63,1.19,-1.19,1.63)*p+15.;amp*=.49;
 }
 return y;
}

`
const patchShader=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${width.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`
const groundVert=patchShader+`
uniform float t,world,front,globeRadius,relief;uniform vec2 craft;uniform vec4 hullPlane;uniform vec3 patchEye;
varying vec3 P,N;
varying float swell,lod;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${waveShader}
  vec2 p=P.xz;
  float height=swell*h;
  ${windSea}
  P.y=height+localWave(p).x*.375;
  // Overturning lip and wind-driven crest chop, confined to the breaking region.
  float peak=smoothstep(.72,1.,swell);
  P.z+=peak*(3.6+1.5*sin(x*.36+t*1.34)+.49*sin(x*1.12-t*3.));
  P.y+=peak*(1.12*sin(x*.56+q*.37+t*2.)+.65*sin(x*1.12-t*3.1));
  // Displace breaking water around the solid hull on the crest. The plane
  // follows the buoyancy probes, keeping the deck above the contact line.
  vec2 rel=P.xz-craft;
  float proximity=1.-smoothstep(4.,12.,length(rel*vec2(1.,.51)));
  float waterline=hullPlane.z+dot(hullPlane.xy,rel);
  P.y=mix(P.y,min(P.y,waterline),hullPlane.w*proximity);
 }
 if(world>2.5){
  P=(modelMatrix*vec4(P,1.)).xyz;
  N=mat3(modelMatrix)*N;
 }
 // Resolve local relief around the observer on the same spherical surface
 // as the orbital globe. Keep the immediate landing footprint planar.
 vec2 delta=P.xz-craft;
 float range=length(delta);
 float sag=dot(delta,delta)/(globeRadius+sqrt(max(0.,globeRadius*globeRadius-dot(delta,delta))));
 lod=1.-smoothstep(840.,1730.,length(vec3(patchEye.x-P.x,patchEye.y,patchEye.z-P.z)));
 // Keep the kilometer-high tide visible over the geometric horizon
 // long after capillary waves and the lander's wake are subpixel.
 if(world<2.5)lod=max(lod,relief*smoothstep(.001,.05,swell));
 P.y=P.y*lod-sag*smoothstep(80.,480.,range);
 gl_Position=projectionMatrix*(world<2.5?modelViewMatrix:viewMatrix)*vec4(P,1.);
}`
const groundFrag=patchShader+shared+globeSurface+`
uniform float detail,craftY,gear,globeRadius;
uniform mat3 toWorld;uniform vec3 patchEye;
varying vec3 P,N;
varying float swell,lod;
uniform vec4 hullPlane;
void main(){
 if(lod<.001)discard;
 vec3 toEye=patchEye-P;
 float dist=length(toEye);
 vec3 v=normalize(toEye);
 vec2 p=P.xz;
 vec3 n=normalize(N),color;
 if(world<2.5){
  vec2 rel=p-craft;
  vec2 local=mat2(cos(hullYaw),sin(hullYaw),-sin(hullYaw),cos(hullYaw))*rel;
  if(alt<.6&&abs(local.x)<.84&&local.y> -2.&&local.y<8.23&&swell<.009)discard;
  vec2 slopeUV=vec2(p.x,p.y+P.y*.36);
  float a=fb(slopeUV*vec2(.65,3.)+t*vec2(.25,.65));
  a+=.26*(fb(slopeUV*vec2(4.,8.)-t*vec2(.31,1.3))-.5)*exp(-dist*.026);
  float b=fb(slopeUV*vec2(1.62,4.7)-t*vec2(.22,.79));
  vec3 geometric=normalize(cross(dFdx(P),dFdy(P)));
  if(geometric.y<0.&&swell<.02)geometric=-geometric;
  vec4 wakeData=localWave(p);
  vec2 slope=vec2(a-.5,b-.5)*.47-.95*wakeData.yz;
  if(detail>.5){
   vec2 capillary=vec2(fb(p*vec2(13.,6.)+vec2(t*1.6,t*.8)),fb(p*vec2(8.,20.)-vec2(t*.3,t*2.7)));
   slope+=(capillary-.5)*.24*exp(-dist*.045);
  }
  n=normalize(geometric+vec3(slope.x,0.,slope.y));
  float f=.04+.96*pow(1.-clamp(dot(n,v),.0,1.),4.);
  vec3 refl=reflect(-v,n);
  color=mix(vec3(.032,.052,.056),mix(air,deep,clamp(refl.y*2.,0.,1.))*(1.-storm*.42),.2+.76*f);
  color+=lightColor*(pow(max(dot(refl,sun),0.),64.)*.6+pow(max(dot(refl,sun),0.),2400.)*1.55);
  if(detail>.5){
   float reflection=fb(refl.xz/max(.09,abs(refl.y))*.81+vec2(.02*t,0.));
   color*=1.+.69*(reflection-.5)*f;
   color+=vec3(.58,.65,.68)*pow(max(0.,dot(refl,sun)),720.)*.4;
  }
  color*=1.-swell*.54;
  // Follow the moving front in its own frame. Foam accumulates on compressed
  // slopes and breaks up into streaks advected down the face.
  vec2 flow=vec2(P.x,P.z-front-P.y*.75);
  float ridge=fb(flow*.043+vec2(-.14*t,.3*t));
  float spindrift=fb(flow*vec2(.21,.105)+vec2(2.4*ridge-t*.31,t*.76));
  float crossSea=fb(flow*.77+vec2(-t*1.56,spindrift*4.+t*.88));
  float facing=smoothstep(.09,.47,swell);
  vec3 wall=mix(vec3(.012,.036,.043),vec3(.072,.169,.175),ridge*ridge+spindrift*.37);
  color=mix(color,wall*(.4+.62*spindrift)+.075*f*air,facing);
  float tip=smoothstep(.855,1.045,swell+.28*(ridge-.46)+.085*(crossSea-.43));
  float roil=fb(flow*vec2(.36,.055)+ridge*1.6+vec2(-.18*t,t*.7));
  float streak=spindrift*.22+crossSea*.13+ridge*.21+roil*.44;
  float froth=tip*(.4+.84*crossSea)+smoothstep(.53,.8,streak)*facing*(.18+tip*.61);
  froth+=wakeData.w*(.25+.75*a);
  // A pair of aerated wakes peel away from the hull as it planes.
  float astern=local.y*sqrt(1.+hullPlane.y*hullPlane.y);
  float span=abs(local.x)-3.4-.31*astern;
  float turbulence=fb(vec2(local.x,astern-t*42.)*.21);
  float wakeFan=(1.-smoothstep(.0,1.8+max(0.,astern)*.21,abs(span+2.7*turbulence-1.3)));
  froth+=planing*wakeFan*smoothstep(-3.,4.,astern)*(1.-smoothstep(7.,58.,astern))*(.36+1.36*turbulence);
  froth+=smoothstep(.48,.83,streak)*smoothstep(.016,.16,swell)*(1.-facing)*.49;
  float l=length((p-craft)*vec2(1.,.51));
  float ring=abs(l-3.-max(0.,touch)*3.);
  froth+=exp(-ring*ring*.18)*max(0.,1.-touch/7.)*step(0.,touch)*b;
  froth+=smoothstep(.71,.91,a*.58+b*.54)*.64;
  float churn=stepRate*exp(-length(p-boots)*1.7);
  froth+=churn*crossSea;
  froth+=exp(-abs(length(p-boots)-.32)*5.)*a*.61;
  froth+=.76*exp(-abs(l-4.)*1.8)*b*exp(-alt*.21);
  froth+=exp(-abs(length(p-robot)-.57)*5.)*.46*b;
  froth+=.66*exp(-abs(l-4.-mod(t*3.,6.))*1.13)*b*exp(-alt*.21)*step(.01,alt);
  // Break up the suit reflection with the same ripples as the sky.
  vec2 ghost=p-boots;
  ghost+=vec2(.32*(a-.5),.44*(b-.5));
  float reflection=exp(-ghost.x*ghost.x*14.-ghost.y*ghost.y*.44);
  color*=1.-reflection*(.6+.24*b);
  color=mix(color,air*1.37,clamp(froth,0.,.94)*(.61+.55*b));
 }else{
  float a=fb(p*.47+P.y*.4),b=fb(p*4.85);
  float strata=sin(P.y*2.7+3.*a)*.04;
  vec3 soil=world<3.5?vec3(.11,.205,.28):vec3(.26,.084,.043);
  vec3 cap=world<3.5?vec3(.86,.95,1.):vec3(.704,.344,.145);
  float layer=smoothstep(.61,.96,n.y+(a-.51)*.65+strata);
  n=normalize(n+vec3(a-.53,0.,b-.45)*.34);
  color=mix(soil,cap,layer)*(.42+a*.49+b*.46+strata)*(.35+max(dot(n,sun),0.)*1.18);
  color+=lightColor*pow(max(dot(reflect(-v,n),sun),0.),35.)*.32;
 }
 float above=max(0.,craftY-P.y);
 vec2 projected=p-craft+sun.xz*above/max(.075,sun.y);
 mat2 localAxes=mat2(cos(hullYaw),sin(hullYaw),-sin(hullYaw),cos(hullYaw));
 vec2 oriented=localAxes*projected;
 float width=5.5-.31*abs(oriented.y);
 float edge=max(abs(oriented.x)-width,abs(oriented.y+.95)-9.25);
 float blur=.12+above*.043;
 float shadow=(1.-smoothstep(-blur,blur,edge))*exp(-above*.017);
 color*=1.-.75*shadow*smoothstep(-.03,.15,sun.y);
 if(world>2.5&&gear>.0&&above<4.){
  vec2 foot=abs(abs(localAxes*(p-craft))-vec2(${skidX},${skidZ}));
  float occlusion=1.-smoothstep(-.02,.37,max(foot.x-.345,foot.y-1.05));
  color*=1.-.78*occlusion*gear*exp(-max(0.,above-1.56)*4.);
 }
 vec2 footprint=(p-boots)*vec2(1.7,2.4);
 color*=1.-.84*exp(-dot(footprint,footprint)*2.1);
 color*=1.-.43*exp(-dot(p-boots,p-boots)*1.8);
 color*=1.-.74*exp(-dot(p-robot,p-robot)*3.);
 color*=1.-.65*exp(-dot(p-vec2(13.,-22.),p-vec2(13.,-22.))*2.);
 // Spray and suspended dust stay near ground level. The long path through
 // the atmosphere is integrated by the shared sky pass, once per pixel.
 float nearFog=1.-exp(-dist*(world<2.5?.000032:.00046)*(1.+storm*2.15+pow(storm,5.)*12.));
 color=mix(color,air*(1.-storm*.4),nearFog);
 vec3 radial=normalize(vec3(P.x-craft.x,P.y+globeRadius,P.z-craft.y));
 float mu=dot(radial,sun);
 color*=${night}+(1.-${night})*smoothstep(-.13,.34,mu);
 if(lod<1.)color=mix(globe(toWorld*radial,toWorld*v,toWorld*sun,world),color,lod);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`
import {terrain,groundLevel,surfaceHeight,grid,divisions,tileWidth,tileIndex,tileSign,rockField,rockGeometry,skidX,skidZ,skidStroke,surveyUnit} from './terrain'
import {cockpitPitch} from './flight'
// A mirrored border extends beyond the dry-world fog in every direction.
// One static buffer serves both the initial flight and distant crossings.
function dryLandscape(id){
 const border=20,size=divisions+2*border,stride=size+1
 const geom=new T.PlaneGeometry(1,1,size,size)
 const {axis,rows}=grid(id)
 const index=i=>i<0?-i:i>divisions?2*divisions-i:i
 const coord=i=>i<0?-tileWidth-axis[-i]:i>divisions?tileWidth-axis[2*divisions-i]:axis[i]
 for(let row=0;row<=size;row++)for(let col=0;col<=size;col++){
  const i=col-border,j=row-border,a=row*stride+col
  geom.attributes.position.setXYZ(a,coord(i),rows[index(j)][index(i)],coord(j))
  if(col===size||row===size)continue
  // Reflect the triangle diagonal along with the heights. Interpolation
  // must agree with terrain() even halfway across a nonplanar cell.
  if((i<0||i>=divisions)!==(j<0||j>=divisions)){
   const b=a+stride,c=b+1,d=a+1
   geom.index.array.set([a,b,c,a,c,d],6*(row*size+col))
  }
 }
 return geom
}
function landscape(id,uniforms){
 const ocean=id===2
 const geom=ocean?new T.PlaneGeometry(1,1,228,512):dryLandscape(id)
 let pos=geom.attributes.position,expand=v=>v*94+v**3*1950+v**15*12500
 if(ocean)for(let i=0;i<pos.count;i++){
  let a=pos.getX(i)*2,b=-pos.getY(i)*2
  pos.setXYZ(i,expand(a),0,b*144+6900*b**3+7700*b**21)
 }
 geom.computeVertexNormals()
 let mesh=new T.Mesh(geom,new T.ShaderMaterial({uniforms,vertexShader:groundVert,fragmentShader:groundFrag,side:T.DoubleSide}))
 mesh.frustumCulled=false;return mesh
}
export function groundRenderer(view,model,interior,noiseMap){
 const {renderer,camera}=view
 const scene=new T.Scene(),unit=walker(scene),suit=astronaut(scene)
 const randomField=new T.DataTexture(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,T.RedFormat)
 randomField.wrapS=randomField.wrapT=T.RepeatWrapping;randomField.magFilter=randomField.minFilter=T.LinearFilter;randomField.needsUpdate=true
 const u={};for(let [k,v] of Object.entries({detail:0,randomField,noiseMap,globeRadius:0,toWorld:new T.Matrix3(),hullPlane:new T.Vector4(),wake:randomField,wakeOrigin:new T.Vector2(),t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new T.Vector2(),craft:new T.Vector2(),boots:new T.Vector2(),sun:V(),air:new T.Color(),lightColor:new T.Color(),deep:new T.Color()}))u[k]={value:v}
 u.craftY={value:0};u.gear={value:0};u.pixelHeight={value:0}
 u.relief={value:1};u.patchEye={value:V()}
 const sun=new T.DirectionalLight(skyKey,2.4)
 const ambient=new T.HemisphereLight(skyFill,soilFill,1.65)
 scene.add(sun,ambient)
 let lander
 const beacon=group(scene,13,0,-22),b=batch(beacon)
 b.cyl(metal,0,.7,0,.11,1.7,0);b.box(black,0,1.37,0,.6,.77,.44,0,0,0,.065)
 for(let s of [-1,1])b.rod(metal,[0,1.18,0],[s*.54,.05,0],.057)
 b.cyl(amber,0,1.886,0,.126,.31,0,0,0,12,.126,1)
 b.finish();let lamp=glow(beacon,0,1.98,0,3.8,3.8,0xff9634,1)
 const wreck=group(scene,13,0,-23.55),shell=batch(wreck)
 shell.box(black,0,.26,0,2.88,.5,.75,.19,0,-.1,.05)
 for(let i=0;i<6;i++)shell.box(i===2?amber:metal,i*.49-1.23,.56,.05,.465,.098,.81,.07*i,0,(i-2)*.13)
 shell.rod(metal,[-1.2,.39,0],[-.65,1.3,0],.05)
 shell.finish()
 const outpost=group(scene,13,0,-26),base=batch(outpost)
 base.box(0xc5c8c0,0,1.09,0,4.5,2.32,2.56,0,0,.04,.22)
 base.box(black,-1.15,.88,1.29,.87,1.8,.12,0,0,0,.08)
 base.box(0x243b4c,.69,1.52,1.28,1.96,.52,.11,0,0,0,.04)
 base.box(amber,.69,1.14,1.3,1.96,.065,.09)
 base.finish()
 // The shelter's broken crawler has one thrown track and a hinged sensor mast.
 const crawler=group(scene,surveyUnit.x,0,surveyUnit.z),chassis=batch(crawler)
 crawler.name='Ice survey robot'
 chassis.box(0x454947,0,.24,0,.69,.32,1.02,0,0,.06,.06)
 chassis.box(0xd8d1b9,0,.44,0,.72,.24,.89,0,0,.06,.04)
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){
   const z=.39-i*.26
   chassis.cyl(black,side*.42,.16,z,.145,.16,0,0,Math.PI/2,16)
   chassis.cyl(metal,side*.51,.16,z,.086,.02,0,0,Math.PI/2,10)
  }
  for(let i=0;i<12;i++){
   const z=.48-i*.087
   chassis.box(0x35312d,side*.415,side>0?.31:.028,z,.191,.047,.067,0,0,0,.008)
  }
  chassis.rod(amber,[side*.33,.56,.27],[side*.33,.56,-.39],.022)
 }
 for(let i=0;i<6;i++)chassis.box(black,.285-i*.11,.45,.465,.067,.117,.038)
 chassis.finish()
 const mast=group(crawler,0,.535,-.11),sensor=batch(mast)
 sensor.cyl(metal,0,.17,0,.07,.35)
 sensor.box(0x998e7c,0,.37,0,.48,.21,.23,0,0,0,.036)
 sensor.box(black,0,.37,.11,.44,.176,.04,0,0,0,.016)
 for(const x of [-.11,.11])sensor.cyl(0x507585,x,.37,.135,.062,.025,Math.PI/2,0,0,16)
 sensor.finish()
 const signal=glow(mast,0,.474,0,.48,.48,0xff842f,1)
 const flash=glow(crawler,0,.61,.18,4,4,0xffbf79,0)
 const flag=group(wreck,1.28,0,0),fabric=batch(flag)
 fabric.rod(metal,[0,0,0],[0,2.6,0],.022)
 for(let j=0;j<13;j++)fabric.box(j%2?0xeeeeea:0xa42931,-.45,2.54-j*.037,0,.9,.038,.009)
 fabric.box(0x18365b,-.18,2.429,0,.36,.26,.013)
 for(let j=0;j<9;j++)for(let i=0;i<6-j%2;i++)fabric.box(0xffffff,-.03-.06*i-.03*(j%2),2.54-.028*j,0,.012,.012,.018)
 fabric.finish()
 const legs=group(model.body),skids=group(legs),struts=group(legs)
 const rack=batch(skids),supports=batch(struts)
 legs.name='Landing gear';skids.name='Ranger skids'
 legs.visible=false
 for(let s of [-1,1])for(let f of [-1,1]){
  const x=s*skidX,z=f*skidZ
  supports.box(0x22262b,x,-.48,z,.84,.12,1.95,0,0,0,.055)
  for(const side of [-1,1]){
   supports.rod(0x9b9686,[x+side*.17,-.44,z-.68],[x+side*.13,-1.39,z+.17],.073,10)
   supports.rod(metal,[x+side*.13,-1.39,z+.17],[x+side*.17,-.46,z+.64],.041,8)
   rack.cyl(0x858179,x+side*.18,-1.31,z,.092,.084,0,0,Math.PI/2,12)
  }
  supports.rod(metal,[s*1.66,.14,z-.64],[x,-1.42,z],.096)
  supports.rod(0xa6a7a5,[x,-1.42,z],[s*2.05,-.36,z+.78],.073)
  rack.cyl(black,x,-1.36,z,.147,.46,0,0,Math.PI/2)
  rack.box(black,x,-1.465,z,.69,.19,2.1,0,0,0,.075)
  rack.box(metal,x,-1.38,z-1.11,.69,.13,.49,.43,0,0,.034)
  for(let j=0;j<7;j++)rack.box(metal,x,-1.375,z-.81+j*.28,.51,.027,.05)
 }
 rack.finish()
 supports.finish()
 const count=1400,points=new Float32Array(count*3),rain=new T.BufferGeometry()
 for(let j=0;j<points.length;j++)points[j]=Math.random()
 rain.setAttribute('position',new T.BufferAttribute(points,3))
 let weather=new T.Points(rain,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:`
 uniform float t,world,storm,alt;
 uniform vec3 sun;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5*(1.-smoothstep(.25,.55,length(p)))*(1.-smoothstep(330.,1220.,alt))*smoothstep(-.2,.22,sun.y);
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}))
 weather.frustumCulled=false;scene.add(weather)
 const spray=new T.Points(rain,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...u,vent:{value:0},lift:{value:0},pixels:{value:0},origin:{value:V()},pose:{value:new T.Matrix3()}},
 vertexShader:`
 uniform mat3 pose;uniform vec3 origin;uniform float t,vent,lift,planing,pixels;
 varying float a;
 void main(){
  float age=fract(position.x+t*1.12),side=position.z<.5?-1.:1.;
  float ang=position.y*6.283;
  vec3 p;
  if(vent>0.){
   p=vec3(1.86*side+sin(ang)*age*2.,cos(ang)*age*1.4+age*(1.-age)*2.-age*age*1.4,8.+age*(4.+position.z*5.)*vent);
   a=vent;
  }else if(planing>0.){
   p=vec3(side*(3.25+age*(5.+2.*sin(ang))),-.7+age*(1.-age)*(5.+15.*position.z),-3.+age*(11.+21.*position.z));
   a=planing*.8;
  }else{
   p=vec3(sin(ang)*(3.+age*7.),-.74+position.z*age*(1.-age)*8.,cos(ang)*(5.+age*7.));
   a=lift;
  }
  vec4 v=viewMatrix*vec4(origin+pose*p,1.);
  a*=.39*(1.-age);gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixels*(.26+age)/max(1.,-v.z),1.,57.);
 }`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}))
 spray.frustumCulled=false;scene.add(spray)
 let field,rocks,id,solver,wake
 function release(){
  if(!field)return
  if(lander){scene.remove(lander);lander.traverse(o=>o.geometry?.dispose());lander=null}
  if(wake){wake.dispose();solver=wake=null;u.wake.value=randomField}
  field.removeFromParent();scene.remove(rocks);field.geometry.dispose();field.material.dispose()
  rocks.dispose();rocks.geometry.dispose();rocks.material.dispose();field=rocks=id=null
 }
 function generate(k){
  release()
  if(k===2){
   solver=ripples()
   wake=new T.DataTexture(solver.pixels,solver.N,solver.N,T.RGBAFormat)
   wake.magFilter=wake.minFilter=T.LinearFilter;wake.needsUpdate=true
   u.wake.value=wake
  }
  id=k;field=landscape(id,u);scene.add(field)
  for(const item of [beacon,wreck,outpost])item.position.y=terrain(item.position.x,item.position.z,id)
  flag.visible=id===4;outpost.visible=crawler.visible=id===3
  crawler.position.y=terrain(surveyUnit.x,surveyUnit.z,id)
  let ice=id===3
  if(ice){
   lander=makeLander(scene)
   lander.rotation.set(.05,-1.35,-.12,'YXZ')
  }
  u.air.value.set([0,0,0xc0c0b9,0xb5cdda,0xe6b386][id])
  u.deep.value.set([0,0,0x434d58,0x304966,0x482835][id])
  u.lightColor.value.set(ice?0xccedff:0xffe6c6)

  const fieldRocks=rockField(id)
  rocks=new T.InstancedMesh(rockGeometry(),new T.MeshStandardMaterial({color:ice?0x82a8bb:0x86513b,roughness:.96}),fieldRocks.length)
  // Subpixel stones flicker against the terrain during descent. Ease them
  // into view over the first two screen pixels, at any render resolution.
  rocks.material.onBeforeCompile=shader=>{
   shader.uniforms.pixelHeight=u.pixelHeight
   shader.vertexShader='uniform float pixelHeight;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float depthToRock=-(modelViewMatrix*instanceMatrix[3]).z;
    float diameter=length(instanceMatrix[1].xyz)*projectionMatrix[1][1]*pixelHeight/max(.01,depthToRock);
    transformed*=smoothstep(.45,2.,diameter);
   `)
  }
  let obj=new T.Object3D()
  for(let i=0;i<rocks.count;i++){
   const {x,y,z,rotation,stretch}=fieldRocks[i]
   obj.position.set(x,y,z);obj.rotation.copy(rotation)
   obj.scale.copy(stretch);obj.updateMatrix();rocks.setMatrixAt(i,obj.matrix)
  }
  scene.add(rocks)
 }
 function lighting(air,basis){
  u.globeRadius.value=air.radius;u.relief.value=air.weight
  u.toWorld.value.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(basis))
  u.sun.value.copy(planetSun).applyQuaternion(basis.clone().invert())
 }
 function render(g,sound,dt,mount,orbit,air){
  u.detail.value=+view.ultra()
  u.pixelHeight.value=renderer.domElement.height
  let s=g.surface
  if(s.id!==id)generate(s.id)
  const wet=id===2,h=s.h,time=s.t,hit=s.impact
  if(field.parent!==scene){
   scene.add(field)
   field.position.set(0,0,0);field.quaternion.identity();field.scale.setScalar(1)
  }
  // Project the same world light used by the orbital planet shader.
  model.lighting.dir.copy(planetSun)
  lighting(air,s.basis)
  sun.position.copy(u.sun.value)
  ambient.intensity=1.65*air.sky;sun.intensity=2.4*air.sun
  model.lighting.keyLight.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(air.sun)
  model.lighting.diskWrap.value=0
  model.lighting.starlight.value=air.sky
  // A separate crew transport crosses the ice field beyond the landing site.
  if(lander){
   if(h<310&&s.phase==='down')s.flybyStart??=time
   const elapsed=time-(s.flybyStart??time)
   lander.visible=s.flybyStart!=null&&elapsed<40
   lander.position.set(-260+elapsed*40,147-elapsed*1.1,-93-elapsed*3.8)
  }
  if(wet&&h<30){
   u.wakeOrigin.value.set(...solver.update(s,dt));wake.needsUpdate=true
  }
  u.planing.value=s.flood==='riding'?T.MathUtils.smoothstep(Math.hypot(s.vx,s.vz),26,100):0
  u.hullYaw.value=s.yaw;u.stepRate.value=Math.min(1,s.move);u.t.value=s.weatherTime??time;u.storm.value=s.wind;u.front.value=wet?front(s):0;u.world.value=id;u.alt.value=h
  u.craft.value.set(s.shipX,s.shipZ)
  if(wet&&s.flood==='riding'){
   const normal=V(0,1,0).applyQuaternion(s.attitude)
   u.hullPlane.value.set(-normal.x/normal.y,-normal.z/normal.y,s.heave+.03,1)
  }else u.hullPlane.value.set(0,0,0,0)
  u.touch.value=s.touch<0?-1:time-s.touch;u.robot.value.set(s.out?s.bot.x:400,s.out?s.bot.z:400);u.boots.value.set(s.out?s.x:400,s.out?s.z:400)
  const ship=model.ship
  if(ship.parent!==scene)scene.add(ship,interior.room)
  // One Ranger: the hull is drawn from the seat too, its glass the cabin's windows.
  ship.visible=true
  const envelope=1-nearSurface(s)
  ship.position.set(s.shipX,h+(wet?.96:1.24+s.gearHeight)+s.heave+hit*2,s.shipZ)
  u.craftY.value=ship.position.y;u.gear.value=s.gearHeight/.32
  ship.quaternion.copy(s.attitude)
  if(g.view===1||g.view>=4)model.body.rotation.set(0,0,0)
  else model.body.rotation.set(-.023*envelope,0,-.057*envelope)
  model.update(g.t,Math.max(exhaust(g),s.spark||0),0,1,s,null,g.liftPower)
  const sprayU=spray.material.uniforms
  // Keep the spray in world scale at low resolution so it clears the hull.
  sprayU.pixels.value=.33*renderer.domElement.height*camera.projectionMatrix.elements[5]
  sprayU.origin.value.copy(ship.position)
  sprayU.pose.value.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(ship.quaternion))
  sprayU.vent.value=s.vent|| (s.flood==='draining'?.31:0)
  sprayU.lift.value=Math.min(1,g.liftPower*2)*Math.exp(-h*.2)+Math.exp(-Math.abs(time-s.touch))+.5*Math.min(1,s.heave/20)
  spray.visible=wet&&(sprayU.vent.value>0||sprayU.lift.value>.02)
  render.gear(g)
  interior.update(g,sound,dt)
  interior.room.visible=true;interior.follow(model.body)
  const foot=(x,z)=>deckHeight(s,x,z,groundLevel(x,z,id)-(wet?.34:0))
  const height=foot(s.x,s.z)
  suit.pose(s,g,height,foot)
  unit.bot.visible=s.out||s.hatch>0;unit.bot.position.copy(s.bot);unit.bot.position.y=foot(s.bot.x,s.bot.z)
  unit.bot.scale.setScalar(1)
  unit.bot.rotation.y=s.heading
  const sampling=/Sampling|Testing/.test(s.botActivity||'')
  unit.bot.rotation.x=sampling?-.16*Math.sin(Math.PI*clamp((s.nextJob-s.t)/10,0,1)):0
  if(s.out)unit.pose(s.stride*3.13,Math.min(1,s.robotSpeed*.48),sound.level,false,s.roll,s.stride);if(s.out)unit.refresh(g,sound)
  lamp.material.opacity=.72+.27*Math.sin(time*6);beacon.visible=!s.sample
  if(crawler.visible){
   const age=time-(s.unitBurst??-100)
   signal.visible=!g.surveyLog
   signal.material.opacity=.54+.42*Math.cos(time*5)
   flash.visible=age>=0&&age<.8
   flash.material.opacity=flash.visible?1.8*Math.exp(-age*7):0
   mast.rotation.z=g.surveyLog==='lost'?.23+1.23*T.MathUtils.smoothstep(age,0,.53):.23
  }
  if(s.out){
   const sleeve=s.inPassage?crouch(s.depth):0
   const eyeHeight=T.MathUtils.lerp(s.eye||1.628,1.21,sleeve)
   const phase=(s.gait||0)*2*Math.PI,bob=(s.effort||0)*(s.jumpHeight?0:1)
   camera.position.set(s.x,height+(s.jumpHeight||0)-.071*(s.landFlex||0)+eyeHeight-Math.cos(phase*2)*.027*bob,s.z)
   camera.rotation.set(g.pitch,g.yaw,.017*Math.sin(phase)*bob,'YXZ')
   if(g.view!==1){
    const focus=suit.root.position.clone().add(V(0,1.13,0))
    let off=g.view===2?V(.46,.79,3.54).applyEuler(new T.Euler(clamp(g.pitch,-.88,.17),g.yaw,0,'YXZ')):
     V(0,0,5).applyEuler(new T.Euler(-s.orbitPitch,s.orbitYaw,0,'YXZ'))
    for(let i=1;i<=16;i++){
     let p=focus.clone().addScaledVector(off,i/16).sub(ship.position).applyQuaternion(ship.quaternion.clone().invert())
     if(Math.abs(p.x)<.65&&p.z>.25&&p.z<9.5&&p.y<.97)continue
     if(Math.abs(p.x)<5.66&&Math.abs(p.y)<1.55&&p.z> -10.35&&p.z<8.65){off.multiplyScalar((i-1)/16);break}
    }
    camera.position.copy(focus).add(off)
    camera.position.y=Math.max(camera.position.y,.6+surfaceHeight(s,camera.position.x,camera.position.z))
    camera.lookAt(focus)
    if(off.length()<.66){
     suit.root.visible=false;camera.position.copy(focus).add(V(0,.488,0));camera.rotation.set(g.pitch,g.yaw,0,'YXZ')
    }
   }
  }else if(g.view>=4)mounted(camera,g,ship)
  else if(g.view===1){
   interior.eye(camera.position,g).applyQuaternion(interior.room.quaternion).add(interior.room.position)
   camera.rotation.set(g.walk?g.pitch:g.pitch-cockpitPitch,g.yaw,0,'YXZ')
   camera.quaternion.premultiply(interior.room.quaternion)
  }else{
   let offset=(mount.pitch?V(3.2,mount.height,mount.distance):V(5,6.6,29)).applyAxisAngle(V(0,1,0),s.yaw)
   if(g.view===3)offset=V(0,0,26).applyEuler(new T.Euler(-s.orbitPitch,s.orbitYaw,0,'YXZ'))
   if(wet&&h<1250){
    if(g.view===2&&s.phase==='landed'){
     const angle=T.MathUtils.smoothstep(front(s)-s.shipZ,-lead-460,-lead+115)*(1-T.MathUtils.smoothstep(front(s)-s.shipZ,2850,4500))
     offset.applyAxisAngle(V(0,1,0),angle*(1.53-s.yaw))
     offset.multiplyScalar(1+angle*.27)
     offset.y+=angle*Math.min(6,s.heave*.15)
    }
    // Keep the entire ray clear, including the lee side of the breaker.
    // Increase elevation smoothly as a ridge moves across the sightline.
    const focusY=ship.position.y+1.8
    let clearance=offset.y+Math.min(3,s.heave*.21)
    for(let i=2;i<=16;i++){
     const f=i/16
     const level=water(s,s.shipX+offset.x*f,s.shipZ+offset.z*f)
     clearance=Math.max(clearance,1.8+(level-focusY+f*7)/f)
    }
    const previous=s.cameraLift??clearance
    offset.y=s.cameraLift=Math.max(clearance,previous+(clearance-previous)*(1-Math.exp(-dt*3.1)))
   }
   camera.position.copy(ship.position).add(offset)
   camera.lookAt(g.view===2&&mount.pitch?ship.position:ship.position.clone().add(V(0,1.8,-1)))
   if(g.view===3&&envelope>0){
    const orbit=offset.clone().applyQuaternion(ship.quaternion)
    const rot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(orbit,V(),V(0,1,0).applyQuaternion(ship.quaternion)))
    camera.position.lerp(ship.position.clone().add(orbit),envelope)
    camera.quaternion.slerp(rot,envelope)
   }
   if(g.view===2&&envelope>0){
    const chase=V(0,mount.height,mount.distance).applyQuaternion(ship.quaternion)
    camera.position.lerp(ship.position.clone().add(chase),envelope)
    const pose=ship.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-mount.pitch))
    camera.quaternion.slerp(pose,envelope)
   }
  }
  if(g.view===2&&id===3&&!s.out){
   // Look down the approach corridor while descending through the ice.
   const fade=T.MathUtils.smoothstep(h,150,355)*(1-T.MathUtils.smoothstep(h,1210,1770))
   const follow=V(0,31,11).applyAxisAngle(V(0,1,0),s.yaw)
   const facing=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(follow,V(),V(0,1,0)))
   camera.position.lerp(follow.add(ship.position),fade)
   camera.quaternion.slerp(facing,fade)
  }
  if(orbit){
   orbit(ship.position)
   // Keep the new sightline above terrain or a passing wave. Tilt the
   // camera with the corrected offset so the ship stays in frame.
   const offset=camera.position.clone().sub(ship.position)
   let rise=offset.y
   for(let i=2;i<=16;i++){
    const f=i/16,x=ship.position.x+offset.x*f,z=ship.position.z+offset.z*f
    const level=wet?water(s,x,z):surfaceHeight(s,x,z)
    rise=Math.max(rise,1.8+(level-ship.position.y-1.8)/f+(wet?2:1.2))
   }
   if(rise>offset.y){
    const safe=offset.clone().setY(rise)
    camera.position.copy(ship.position).add(safe)
    camera.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(offset.normalize(),safe.normalize()))
   }
  }
  if(g.view===3){
   const p=camera.position
   if(!s.cameraAnchor){
    s.cameraAnchor=p.clone()
    // At entry the camera has the ship's bank and pitch. Preserve its
    // actual local sightline when handing it to the independent controls.
    if(envelope>.99&&s.entry){
     const pose=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ')
     s.orbitPitch=-pose.x;s.orbitYaw=pose.y;s.cameraBank=pose.z
    }else s.cameraBank=0
   }
   if(s.cameraTravel)s.cameraAnchor.add(s.cameraTravel)
   p.copy(s.cameraAnchor)
   p.y=Math.max(p.y,.62+(wet?water(s,p.x,p.z):surfaceHeight(s,p.x,p.z)))
   s.cameraAnchor.copy(p)
   camera.rotation.set(-s.orbitPitch,s.orbitYaw,s.cameraBank,'YXZ')
   s.cameraTravel=null
  }else s.cameraAnchor=null
  if(s.out&&unit.bot.visible){
   const eye=camera.position,ray=V(s.x,height+1.23,s.z).sub(eye)
   const delta=unit.bot.position.clone().add(V(0,1.12,0)).sub(eye)
   const fraction=clamp(delta.dot(ray)/Math.max(ray.lengthSq(),.001),0,1)
   if(delta.addScaledVector(ray,-fraction).length()<.83)unit.bot.visible=false
  }
  if(g.view!==3){
   const shake=.001*s.wind*(1-envelope)+.000091*Math.abs(s.heaveRate)+.028*Math.exp(-Math.abs(time-s.touch)*2)+.087*hit
   camera.rotateZ(Math.sin(time*19)*shake+hit*.42);camera.rotateX(Math.sin(time*41)*shake)
  }
  u.patchEye.value.copy(camera.position)
  if(!wet){
   const i=tileIndex(camera.position.x),j=tileIndex(camera.position.z)
   field.position.set(i*tileWidth,0,j*tileWidth)
   field.scale.set(tileSign(i),1,tileSign(j))
  }
  return scene
 }
 // Above Miller's local flight frame, project the same moving crest into
 // the orbital scene. Use the mission clock even before local touchdown.
 render.tide=(stage,g,air)=>{
  const {x,z,basis}=approachFrame(g,air)
  const ocean={id:2,shipZ:z}
  oceanWeather(g,ocean);lighting(air,basis)
  if(field.parent!==stage)stage.add(field)
  field.position.set(-x,-air.alt,-z).applyQuaternion(basis).multiplyScalar(air.scale).add(model.ship.position)
  field.quaternion.copy(basis);field.scale.setScalar(air.scale)
  field.worldToLocal(u.patchEye.value.copy(camera.position))
  u.world.value=2;u.alt.value=u.craftY.value=air.alt;u.craft.value.set(x,z)
  u.t.value=ocean.weatherTime;u.front.value=front(ocean);u.storm.value=windStrength(ocean)
  u.touch.value=-1;u.robot.value.set(400,400);u.boots.value.set(400,400)
  u.hullPlane.value.set(0,0,0,0);u.planing.value=u.stepRate.value=0
 }
 render.gear=g=>{
  legs.visible=g.gearTravel>.001
  skids.position.y=.95-skidStroke(g.gearTravel)
  // Keep the pads rigid while the linkages fold into their bays.
  struts.scale.y=1-skids.position.y/.98
  struts.position.y=-.44*(1-struts.scale.y)
 }
 render.prepare=k=>{if(id!==k)generate(k)}
 render.release=release
 return render
}
