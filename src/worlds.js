import {asset,starMap} from './assets'
import * as T from 'three'
import {V} from './render'
import {U,radii} from './flight'
import {solarPosition,solarRadius,heliocentric} from './solar'
import {planetRotation} from './rotation'
// Corresponding edges in the 8192-sample ring profile and in Saturn
// equatorial radii. Use the same coordinates for the shadow and the ice.
const ringProfile=`
float ringU(float r){
 if(r<1.239)return .06*clamp((r-1.11)/.129,0.,1.);
 if(r<1.526)return mix(.06,.316,(r-1.239)/.287);
 if(r<1.950)return mix(.316,.672,(r-1.526)/.424);
 if(r<2.030)return mix(.672,.738,(r-1.950)/.080);
 if(r<2.214)return mix(.738,.895,(r-2.030)/.184);
 if(r<2.270)return mix(.895,.941,(r-2.214)/.056);
 return mix(.941,1.,clamp((r-2.270)/.050,0.,1.));
}
// A radial profile has only one meaningful texture axis. Integrate the
// full pixel width on that axis even at a grazing angle to the ring plane.
vec4 ringSample(sampler2D band,float r){
 float u=ringU(r);
 float width=length(vec2(dFdx(u),dFdy(u)))*float(textureSize(band,0).x);
 return textureLod(band,vec2(u,.5),log2(max(1.,width)));
}
float opacity(float r,float alpha){
 float w=max(fwidth(r),.001);
 float gap=smoothstep(1.95-w,1.95+w,r)*(1.-smoothstep(2.03-w,2.03+w,r));
 return alpha*(1.-.81*gap);
}`
const solarVertex=`
varying vec3 n,worldNormal,incident;
uniform vec3 sunDirection;
void main(){
 n=position;
 mat3 local=inverse(mat3(modelMatrix));
 worldNormal=normalize(normal*local);
 incident=normalize(local*sunDirection);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const planet=`
varying vec3 n,worldNormal,incident;
uniform vec3 sunDirection;
${ringProfile}
uniform float time;
uniform float kind,scope;
uniform sampler2D albedo,cloudMap,cityMap,ringMap;
uniform sampler2D noiseMap;
float N(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 coord=i.xy+f.xy+i.z*vec2(37.,113.);
 vec2 r=texture2D(noiseMap,(coord+.5)/256.).rg;
 return mix(r.x,r.y,f.z);
}
float fbm(vec3 p){
 float r=0.,a=.5;
 for(int i=0;i<7;i++){r+=a*N(p);p=p.yzx*2.08+17.6;a*=.5;}
 return r;
}
void main(){
 vec3 loc=normalize(n),p=loc*4.;
 vec3 view=normalize(cameraPosition-(modelMatrix*vec4(loc,1.)).xyz);
 vec3 light=kind<4.5?normalize(vec3(-.84,.53,.2)):normalize(sunDirection);
 vec3 normal=normalize(worldNormal);
 float limb=1.-max(0.,dot(normal,view)),sun=dot(normal,light);
 float land=fbm(p+fbm(p*1.52)*1.3);
 vec3 c,air;
 float clouds=fbm(p*2.8+3.*land+time*.014);
 if(kind<2.5){
   float tide=pow(max(0.,sin(6.*p.y+6.*land+2.*clouds+time*.2)),9.);
   c=mix(vec3(.008,.04,.11),vec3(.024,.27,.39),land);
   c+=vec3(.27,.47,.56)*tide*clouds;
   c+=pow(max(0.,dot(view,reflect(-light,normal))),65.)*vec3(.83,.78,.62);
   air=vec3(.13,.5,1.3);
   c=mix(c,vec3(.84,.9,1.),smoothstep(.535,.72,clouds));
 }else if(kind<3.5){
   c=mix(vec3(.015,.083,.15),vec3(.75,.92,1.),smoothstep(.24,.74,land));
   c+=vec3(.35,.47,.49)*smoothstep(.51,.68,clouds);
   c*=.53+.47*smoothstep(.0,.04,abs(land-.417));
   air=vec3(.36,.8,1.);
 }else if(kind<4.5){
   c=mix(vec3(.043,.026,.016),vec3(.62,.27,.106),smoothstep(.14,.66,land));
   c*=.66+.78*clouds;
   c=mix(c,vec3(.92,.67,.48),smoothstep(.5,.8,land)*smoothstep(.4,.69,clouds));
   air=vec3(.78,.32,.11);
 }else{
   vec2 uv=vec2(.5+atan(loc.x,loc.z)/6.283185,.5+asin(clamp(loc.y,-1.,1.))/3.141593);
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=round(dx.x);dy.x-=round(dy.x);
   vec3 base=textureGrad(albedo,uv,dx,dy).rgb;
   vec3 haze=vec3(.11,.125,.18);
   vec3 lights=vec3(0.);
   if(scope==0.)haze=vec3(.018);
   if(scope==1.){
    float cloud=textureGrad(cloudMap,uv,dx,dy).r;
    base=mix(base,vec3(1.,.79,.52)*(.5+cloud*.67),.965);
    haze=vec3(.46,.29,.12);
   }
   if(scope==2.){
    float cloud=textureGrad(cloudMap,uv,dx,dy).r;
    float sea=smoothstep(.03,.13,base.b-base.r);
    lights=textureGrad(cityMap,uv,dx,dy).rgb*(1.-smoothstep(-.2,.08,sun))*(1.-cloud)*.85;
    base=mix(base,vec3(.98),smoothstep(.01,.84,cloud));
    base+=pow(max(0.,dot(view,reflect(-light,normal))),80.)*.65*sea*(1.-cloud);
    haze=vec3(.06,.32,.88);
   }
   if(scope==3.)haze=vec3(.25,.125,.06);
   if(scope==5.){
    // Intersect the ray toward the Sun with the equatorial plane.
    // Inverse scaling in the vertex stage accounts for polar flattening.
    float reach=-loc.y/(abs(incident.y)<.00001?.00001:incident.y);
    float radius=length((loc+reach*incident).xz);
    float shade=opacity(radius,ringSample(ringMap,radius).a);
    if(reach<=0.||radius<=1.11||radius>=2.32)shade=0.;
    float day=pow(max(0.,sun),.74)*(1.-.94*shade);
    float twilight=smoothstep(-.105,.18,sun)*(1.-.83*shade);
    vec3 scatter=mix(vec3(.30,.22,.115),vec3(.21,.29,.37),smoothstep(.41,.9,abs(loc.y)));
    c=base*(.006+1.25*day)+scatter*pow(limb,3.8)*twilight;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    return;
   }
   c=base*(.009+1.55*pow(max(0.,sun),.75))+lights+haze*pow(limb,3.8)*smoothstep(-.32,.56,sun);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   return;
 }
 float relief=clamp(1.+15.*(dFdx(land)+dFdy(land)),.45,1.44);
 if(kind<4.5)c*=mix(1.,relief,.25);
 c=c*(.004+1.23*pow(max(0.,sun),.82))+air*pow(limb,8.)*smoothstep(-.4,.74,sun);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
// Draw the far face of a larger volume so rays outside the physical mouth
// bend too. The eye can move inside this volume during a crossing.
const lensExtent=2.2
const gate=`
varying vec3 n;
uniform sampler2D stars,galaxy;
uniform mat3 skyFrame;
uniform vec3 travelAxis;
uniform float phase;
vec3 field(sampler2D map,vec3 v){
 vec2 uv=vec2(atan(v.x,-v.z)*.15915494,.5+asin(clamp(v.y,-1.,1.))*.31831);
 // Longitude wraps. A derivative across the seam would select the
 // coarsest mip and cut a moving black stripe through the bent image.
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=round(dx.x);dy.x-=round(dy.x);
 return textureGrad(map,uv,dx*.65,dy*.65).rgb;
}
// In the throat use a frame carried by the ship's velocity. Its axis
// stays continuous when the chart swaps mouths and the radial axis flips.
vec3 tunnel(vec3 ray){
 float forward=dot(ray,travelAxis);
 vec3 off=ray-forward*travelAxis;
 vec3 outwards=off/max(.00001,length(off));
 float polar=atan(length(off),forward);
 float radius=.395+.51*phase*phase;
 float delta=polar-radius;
 float width=max(.0025,fwidth(polar)*.66);
 float wrap=atan(delta,.067);
 float angle=polar+.96*(wrap+atan(radius,.067));
 float twist=.22*wrap+.42*phase;
 vec3 meridian=cos(twist)*outwards+sin(twist)*cross(travelAxis,outwards);
 vec3 lensed=normalize(travelAxis*cos(angle)+meridian*sin(angle));
 vec3 points=field(stars,lensed);
 vec3 dust=field(galaxy,lensed.yzx);
 float band=exp(-abs(delta)*8.);
 float core=.0025*width/(delta*delta+width*width);
 vec3 tint=mix(vec3(.59,.77,1.),vec3(1.,.79,.52),.5+.5*meridian.x);
 vec3 fog=dust*dust*(.49+band*2.7);
 float arc=.32+.68*pow(1.-abs(meridian.y),2.);
 return points*(points+.1)+fog+tint*arc*(core*.83+.082*band)+vec3(.0005,.00065,.001);
}
void main(){
 const float throat=${(U*radii[5]).toFixed(3)};
 vec3 center=(modelMatrix[3].xyz-cameraPosition)/throat;
 vec3 ray=normalize(center+mat3(modelMatrix)*n/throat);
 float range=max(length(center),.0001);
 vec3 axis=center/range;
 float along=dot(axis,ray);
 float passage=1.-smoothstep(.025,1.,abs(phase));
 if(along<=0.&&passage<=0.)discard;
 // Impact parameter in throat radii. Use the transverse vector rather
 // than 1-cos^2(theta) to preserve precision on distant, grazing views.
 vec3 transverse=ray-axis*along;
 float b=range*length(transverse);
 float fade=1.-smoothstep(1.47,2.16,b);
 vec3 radial=transverse/max(length(transverse),.00001);
 float edge=abs(b-1.);
 float pixel=max(fwidth(b),.001);
 float outside=smoothstep(1.-pixel,1.+pixel,b);
 float closeUp=1.-smoothstep(1.05,2.05,range);
 // Logarithmic winding at the critical curve folds the background into
 // repeated arcs. Resolve only the innermost turn that fits a pixel.
 float bend=.82*log(1.+.42/(edge*(1.+b)+max(.003,pixel*.45)));
 float angle=atan(length(transverse),along)+bend*mix(b,-fade,outside);
 vec3 bent=cos(angle)*axis+sin(angle)*radial;
 vec3 source=normalize(skyFrame*bent);
 vec3 points=field(stars,source);
 vec3 dust=field(galaxy,normalize(bent.yzx));
 float crossing=mix(closeUp,1.,outside);
 vec3 c=vec3(.00028,.00036,.0006)+points*(points+.04)*(.04+.72*crossing);
 c+=dust*dust*vec3(.52,.48,.42)*(.018+.35*crossing)*(1.-smoothstep(6.,10.,range));
 // The thin bright image of the sky at the rim is strongest toward
 // the galactic plane. Keep its energy steady as it falls below a pixel.
 float width=max(.004,pixel*.55);
 float line=.004*width/(edge*edge+width*width);
 float arc=.24+.76*pow(1.-abs(radial.y),3.);
 vec3 tint=mix(vec3(.63,.78,1.),vec3(1.,.82,.61),.5+.5*radial.x);
 c+=tint*arc*(.54*line+.048*exp(-edge*24.)+.009*exp(-edge*6.));
 float alpha=fade*smoothstep(0.,.07,along);
 if(passage>0.){
  float cover=mix(alpha,1.,passage);
  c=mix(c,tunnel(ray),passage/max(cover,.00001));
  alpha=cover;
 }
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
}`
// At flyby scale resolve nearby ice in the equatorial plane. The map
// compresses the planet, so individual chunks are sized against the Ranger.
// Each annulus keeps its own phase as the camera passes through it.
const iceRange=88,laneWidth=8
export function ringIce(eye,seconds,emit){
 if(Math.abs(eye.z)>=iceRange)return
 const distance=Math.hypot(eye.x,eye.y),angle=Math.atan2(eye.y,eye.x)
 const center=Math.round(distance/laneWidth),radius=solarRadius(5)
 const random=n=>{const x=Math.sin(n*17.27)*43758.5453;return x-Math.floor(x)}
 for(let i=center-12;i<=center+12;i++){
  const r=(i+.8*random(i)-.4)*laneWidth,ratio=r/radius
  if(ratio<1.526||ratio>2.214||ratio>=1.95&&ratio<=2.03)continue
  const count=Math.round(2*Math.PI*r/laneWidth),step=2*Math.PI/count
  const phase=2*Math.PI*random(i+2000)+seconds*Math.sqrt(3.79312e7/(60268*ratio)**3)
  const first=Math.round((angle-phase)/step)
  for(let j=first-12;j<=first+12;j++){
   const k=i*8192+((j%count)+count)%count
   const a=phase+step*(j+.8*random(k)-.4)
   const x=r*Math.cos(a),y=r*Math.sin(a),z=6*random(k+483)-3
   const d=Math.hypot(eye.x-x,eye.y-y,eye.z-z)
   if(d>=iceRange)continue
   const size=(.07+1.02*random(k+159)**4)*(1-T.MathUtils.smoothstep(d,.62*iceRange,iceRange))
   emit(x,y,z,size,a,random(k+63))
  }
 }
}
export function worlds(scene){
 let points=new Uint8Array(256*256*2)
 for(let i=0;i<65536;i++)points[2*i]=Math.random()*256
 for(let i=0;i<65536;i++)points[i*2+1]=points[2*((i+37+256*113)%65536)]
 let noiseMap=new T.DataTexture(points,256,256,T.RGFormat);noiseMap.wrapS=noiseMap.wrapT=T.RepeatWrapping;noiseMap.magFilter=noiseMap.minFilter=T.LinearFilter;noiseMap.needsUpdate=true
 let objs=[],time={value:0},stars=starMap()
 let galaxy=null
 const skyFrame=new T.Matrix3(),basis=new T.Matrix4(),identity=new T.Quaternion()
 let geo=new T.SphereGeometry(1,96,64)
 const sunDirection={value:V(-.84,.53,.2).normalize()}
 const travelAxis={value:V(0,0,-1)},phase={value:1}
 for(let i=2;i<=6;i++){
  let m=new T.ShaderMaterial({vertexShader:solarVertex,fragmentShader:'uniform mat4 modelMatrix;'+(i===5?gate:planet),uniforms:{sunDirection,albedo:{value:stars},cloudMap:{value:stars},cityMap:{value:stars},ringMap:{value:stars},travelAxis,phase,galaxy:{value:stars},skyFrame:{value:skyFrame},scope:{value:-1},kind:{value:i},noiseMap:{value:noiseMap},time,stars:{value:stars}}})
  let o=new T.Mesh(i===6?new T.SphereGeometry(1,192,128):geo,m);objs[i]=o;scene.add(o);o.scale.setScalar((radii[i]||.85)*U)
  if(i===5){
   o.scale.multiplyScalar(lensExtent)
   m.side=T.BackSide;m.transparent=true;m.depthWrite=false
  }
 }
 const photos=new Map(),loader=new T.TextureLoader()
 function image(name){
  if(!photos.has(name)){
   const tex=loader.load(asset(name))
   if(name!=='rings.png'){tex.wrapS=T.RepeatWrapping;tex.anisotropy=4}
   tex.colorSpace=T.SRGBColorSpace
   photos.set(name,tex)
  }
  return photos.get(name)
 }
 const rings=new T.Mesh(new T.RingGeometry(1.11,2.32,512,1),new T.ShaderMaterial({
  uniforms:{band:{value:stars},sunDirection},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:solarVertex,
  fragmentShader:`varying vec3 n,incident;uniform sampler2D band;
   ${ringProfile}
   void main(){
    float d=length(n);
    vec4 ring=ringSample(band,d);
    ring.a=opacity(d,ring.a);
    float h=length(n+incident*max(0.,-dot(n,incident)));
    float penumbra=max(.002,fwidth(h));
    float lit=smoothstep(1.-penumbra,1.+penumbra,h);
    float opening=sqrt(abs(incident.z));
    bool sunward=gl_FrontFacing==(incident.z>0.);
    float exposure=sunward?1.05+1.34*opening:.62+.84*(1.-ring.a);
    ring.rgb*=mix(.019,exposure,lit);
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`
 }))
 objs[6].add(rings);rings.rotation.x=Math.PI/2
 // Orient ice by the pole, independently of the planet's daily rotation.
 const ice=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xc2c4c6,roughness:.92}),625)
 const shard=new T.Object3D(),north=V(0,0,1)
 ice.visible=false;ice.frustumCulled=false;scene.add(ice)
 function resolveIce(t,eye,saturn){
  ice.position.copy(saturn.position)
  ice.quaternion.setFromUnitVectors(north,V(0,1,0).applyQuaternion(saturn.quaternion))
  const local=eye.clone().sub(ice.position).applyQuaternion(ice.quaternion.clone().invert())
  ice.count=0
  ringIce(local,t,(x,y,z,size,a,seed)=>{
   shard.position.set(x,y,z)
   shard.rotation.set(seed*6+t*(.004+.014*seed),a,seed*17)
   shard.scale.set(size,.77*size,.52*size)
   shard.updateMatrix();ice.setMatrixAt(ice.count++,shard.matrix)
  })
  ice.visible=ice.count>0
  if(ice.visible)ice.instanceMatrix.needsUpdate=true
 }
 let used=-1
 return (g,cam)=>{
  ice.visible=false
  time.value=g.t
  const ms=Date.now(),viewing=g.sol&&g.scope>=0
  const offset=g.pos.clone().sub(g.body[5]),distance=offset.length()/radii[5]
  phase.value=1
  if(distance<1.8&&g.vel.lengthSq()>0&&!viewing){
   travelAxis.value.copy(g.vel).normalize()
   const radial=travelAxis.value.dot(offset.normalize())
   const away=cam.position.distanceTo(g.pos.clone().multiplyScalar(U))/(U*radii[5])
   const follow=1-T.MathUtils.smoothstep(away,.18,.4)
   const approach=T.MathUtils.smoothstep(Math.abs(radial),0,.22)
   phase.value=Math.sign(radial||1)*(1-approach*follow*T.MathUtils.clamp((1.8-distance)/.8,0,1))
  }
  // Start loading Saturn before the crossing, behind the opaque throat.
  const idx=viewing?g.scope:g.sol?(g.auto?.solar&&g.auto.destination<8?g.auto.destination:
   g.solarBody>=0&&g.solarBody<8?g.solarBody:5):distance<5?5:-1
  if(idx!==used){
   const u=objs[6].material.uniforms
   const needed=new Set()
   const photo=name=>{needed.add(name);return image(name)}
   u.albedo.value=idx>=0?photo('planet'+idx+'.jpg'):stars
   u.cityMap.value=idx===2?photo('nights.jpg'):stars
   u.cloudMap.value=idx===2?photo('clouds.jpg'):idx===1?photo('venus-clouds.jpg'):stars
   u.ringMap.value=rings.material.uniforms.band.value=idx===5?photo('rings.png'):stars
   for(const [name,tex] of photos)if(!needed.has(name)){tex.dispose();photos.delete(name)}
   used=idx
  }
  for(let i=2;i<=6;i++){
   let o=objs[i];o.visible=!g.fall&&(g.sol?i===6||i===5&&g.scope<0:i!==6)
   if(i===5){
    const position=g.view===3?g.freePos.clone().divideScalar(U):g.pos
    const orientation=g.sol?identity:g.sky(identity,position)[3]
    skyFrame.setFromMatrix4(basis.makeRotationFromQuaternion(orientation))
    if(position.distanceTo(g.body[5])<radii[5]*10){
     if(!galaxy){galaxy=loader.load(asset('milkyway.jpg'));galaxy.wrapS=T.RepeatWrapping}
     o.material.uniforms.galaxy.value=galaxy
    }else if(galaxy){galaxy.dispose();galaxy=null;o.material.uniforms.galaxy.value=stars}
   }
   if(i!==6){
    o.position.copy(g.body[i]).multiplyScalar(U);o.rotation.y=g.t*.008
    if(i<=4){
     // Miller's orbital sphere can be only 43 scene units below the
     // Ranger. Keep the whole globe behind the cloud shell at all FOVs
     // without changing its apparent radius or the landing bearing.
     const distance=o.position.distanceTo(cam.position)-radii[i]*U
     const factor=g.entry?.id===i?Math.max(1,64/Math.max(1,distance)):1
     o.scale.setScalar(radii[i]*U*factor)
     if(factor>1)o.position.sub(cam.position).multiplyScalar(factor).add(cam.position)
    }
   }
   else if(g.sol){
    rings.visible=idx===5;o.material.uniforms.scope.value=idx
    sunDirection.value.copy(heliocentric(idx,ms)).negate().normalize()
    o.quaternion.copy(planetRotation(idx,ms))
    if(g.solarFrame){sunDirection.value.applyQuaternion(g.solarFrame);o.quaternion.premultiply(g.solarFrame)}
    const center=solarPosition(g,idx,ms)
    if(viewing){
     // Keep the real bearing while fitting the entire planet into the
     // telescope, including the projected extent of Saturn's tilted rings.
     const axis=center.sub(g.pos).normalize()
     const frame=Math.tan(cam.fov*Math.PI/360)
     const aperture=frame*Math.min(1,cam.aspect)*.78
     let scale=aperture/Math.hypot(1,aperture)
     if(idx===5){
      // Project the four frustum edge normals onto Saturn's equator.
      // This bounds even the foreshortened near edge of a tilted ring.
      const pole=V(0,1,0).applyQuaternion(o.quaternion).applyQuaternion(cam.quaternion.clone().invert())
      for(const [a,slope] of [[pole.x,frame*cam.aspect*.88],[pole.y,frame*.82]]){
       const h=Math.abs(a)-Math.abs(pole.z)*slope
       scale=Math.min(scale,slope/(2.32*Math.sqrt(1+slope*slope-h*h)))
      }
     }
     o.position.copy(cam.position).addScaledVector(axis,16000)
     o.scale.setScalar(16000*scale)
    }else{
     // Preserve angular size for chart positions beyond the far plane.
     const vector=center.multiplyScalar(U).sub(cam.position)
     const compression=Math.min(1,.5*cam.far/Math.max(1,vector.length()))
     o.position.copy(cam.position).addScaledVector(vector,compression)
     o.scale.setScalar(solarRadius(idx)*compression)
    }
    if(idx===5&&!viewing&&o.position.distanceTo(cam.position)<3*o.scale.x)resolveIce(g.t,cam.position,o)
    if(idx===5||idx===4)o.scale.y*=idx===5?54364/60268:.935
   }
  }
 }
}
