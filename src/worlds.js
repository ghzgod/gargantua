import {asset,starMap} from './assets'
import * as T from 'three'
import {V} from './render'
import {U,radii} from './flight'
const planet=`
varying vec3 n;
uniform float time;
uniform float kind,scope;
uniform sampler2D albedo,cloudMap,cityMap,ringMap;
uniform float angle;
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
 vec3 light=normalize(vec3(-.84,.53,.2)),normal=normalize(mat3(modelMatrix)*loc);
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
   vec2 uv=vec2(.5+atan(loc.x,loc.z)/6.283185+angle,.5+asin(clamp(loc.y,-1.,1.))/3.141593);
   vec3 base=texture2D(albedo,uv).rgb;
   vec3 haze=vec3(.11,.125,.18);
   vec3 lights=vec3(0.);
   if(scope==0.)haze=vec3(.018);
   if(scope==1.){
    float cloud=texture2D(cloudMap,uv+vec2(time*.00004,0.)).r;
    base=mix(base,vec3(1.,.79,.52)*(.5+cloud*.67),.965);
    haze=vec3(.46,.29,.12);
   }
   if(scope==2.){
    float cloud=texture2D(cloudMap,uv+vec2(.00012*time,0.)).r;
    float sea=smoothstep(.03,.13,base.b-base.r);
    lights=texture2D(cityMap,uv).rgb*(1.-smoothstep(-.2,.08,sun))*(1.-cloud)*.85;
    base=mix(base,vec3(.98),smoothstep(.01,.84,cloud));
    base+=pow(max(0.,dot(view,reflect(-light,normal))),80.)*.65*sea*(1.-cloud);
    haze=vec3(.06,.32,.88);
   }
   if(scope==3.)haze=vec3(.25,.125,.06);
   if(scope==5.){
    vec3 incoming=normalize(light*mat3(modelMatrix));
    float reach=-loc.y/incoming.y;
    float radius=length((loc+reach*incoming).xz);
    if(reach>0.&&radius>1.11&&radius<2.32)sun*=1.-.86*texture2D(ringMap,vec2((radius-1.11)/1.21,.5)).a;
    haze=vec3(.18,.145,.096);
   }
   c=base*(.009+1.55*pow(max(0.,sun),.75))+lights+haze*pow(limb,3.8)*smoothstep(-.32,.56,sun);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   return;
 }
 float relief=clamp(1.+15.*(dFdx(land)+dFdy(land)),.45,1.44);
 if(kind<4.5)c*=mix(1.,relief,.25);
 c=c*(.004+1.23*pow(max(0.,sun),.82))+air*pow(limb,4.2)*smoothstep(-.4,.74,sun);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
const gate=`
varying vec3 n;
uniform sampler2D stars,galaxy;uniform float reverseSide;
uniform float time;
void main(){
 vec3 normal=normalize(mat3(modelMatrix)*normalize(n));
 vec3 dir=normalize(cameraPosition-modelMatrix[3].xyz),r=reflect(-dir,normal);
 float f=max(0.,dot(normal,dir)),a=atan(r.x,r.z);
 vec2 uv=vec2(.5+a/6.283+time*.008,.5+asin(r.y)/3.14159);
 vec3 c=texture2D(stars,uv).rgb*.8+vec3(.027,.043,.09);
 float ring=pow(max(0.,1.-abs(f-.84)),170.);
 c+=vec3(.42,.85,1.)*(ring+pow(1.-f,4.));
 vec2 p=vec2(dot(normal,normalize(cross(vec3(0.,1.,0.),dir))),normal.y)*2.65;
 p=mat2(.96,-.28,.28,.96)*p;
 float d=length(p),b=length(p*vec2(1.,5.));
 if(d<.89)c=mix(vec3(.027,.015,.006),vec3(1.,.8,.56),.48-.48*p.x+.053*sin(p.y*83.));
 if((d>.89||p.y<.0)&&b<1.99&&b>1.17)c+=vec3(.86,.74,.57)*(.58+.23*cos(b*86.));
 vec3 lens=normalize(mix(dir,r,.78)+.28*normal);
 vec2 field=vec2(atan(lens.x,lens.z)*.15915494+.5,asin(clamp(lens.y,-1.,1.))*.31831+.5);
 vec3 dust=texture2D(galaxy,field).rgb;
 if(reverseSide>.5)c=.016+dust*.74+texture2D(stars,field).rgb;
 else c+=.23*dust;
 c+=vec3(.67,.68,.71)*pow(1.-f,9.)+vec3(.23,.19,.14)*ring;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
export function worlds(scene){
 let points=new Uint8Array(256*256*2)
 for(let i=0;i<65536;i++)points[2*i]=Math.random()*256
 for(let i=0;i<65536;i++)points[i*2+1]=points[2*((i+37+256*113)%65536)]
 let noiseMap=new T.DataTexture(points,256,256,T.RGFormat);noiseMap.wrapS=noiseMap.wrapT=T.RepeatWrapping;noiseMap.magFilter=noiseMap.minFilter=T.LinearFilter;noiseMap.needsUpdate=true
 let objs=[],time={value:0},stars=starMap()
 let galaxy=null
 let geo=new T.SphereGeometry(1,96,64)
 for(let i=2;i<=6;i++){
  let m=new T.ShaderMaterial({vertexShader:'varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:(i!==5?'uniform mat4 modelMatrix;'+planet:'uniform mat4 modelMatrix;'+gate),uniforms:{albedo:{value:stars},cloudMap:{value:stars},cityMap:{value:stars},ringMap:{value:stars},angle:{value:0},galaxy:{value:stars},reverseSide:{value:0},scope:{value:-1},kind:{value:i},noiseMap:{value:noiseMap},time,stars:{value:stars}}})
  let o=new T.Mesh(geo,m);objs[i]=o;scene.add(o);o.scale.setScalar((radii[i]||.85)*U)
 }
 const photos=new Map(),loader=new T.TextureLoader()
 function image(name){
  if(!photos.has(name)){
   const tex=loader.load(asset(name))
   tex.wrapS=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   photos.set(name,tex)
  }
  return photos.get(name)
 }
 const rings=new T.Mesh(new T.RingGeometry(1.11,2.32,256,1),new T.ShaderMaterial({
  uniforms:{band:{value:stars},light:{value:V()}},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:'varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`
 }))
 objs[6].add(rings);rings.rotation.x=Math.PI/2
 let used=-1
 return (g,cam)=>{
  time.value=g.t
  const idx=g.sol?(g.scope>=0?g.scope:5):-1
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
    if(g.arrival===5||g.sol){
     if(!galaxy)galaxy=new T.TextureLoader().load(asset('milkyway.jpg'))
     o.material.uniforms.galaxy.value=galaxy
    }else if(galaxy){galaxy.dispose();galaxy=null;o.material.uniforms.galaxy.value=stars}
    o.material.uniforms.reverseSide.value=+g.sol
   }
   if(i!==6){o.position.copy(g.body[i]).multiplyScalar(U);o.rotation.y=g.t*.008}
   else if(g.sol){
    const viewing=g.scope>=0,scope=viewing?g.scope:5
    rings.visible=scope===5;o.material.uniforms.scope.value=scope
    // Draw Saturn on the distant sky at its apparent angular size from
    // about 180,000 km. Never place a landable globe at the mouth.
    const axis=viewing?cam.getWorldDirection(V()):g.solarAxis||V(0,0,-1)
    o.position.copy(cam.position).addScaledVector(axis,47000)
    o.scale.setScalar(47000*(viewing?.316*Math.min(1,cam.aspect/(scope===5?1.55:.8)):58232/180000))
    o.quaternion.copy(viewing?cam.quaternion:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(V(),axis,g.solarUp||V(0,1,0))))
    o.rotateZ(scope===5?.27:.14)
    if(scope===5)o.rotateX(.275)
    if(scope===5||scope===4)o.scale.y*=scope===5?.902:.935
    o.material.uniforms.angle.value=(viewing?g.scopeTurn||0:0)+g.t*.00025%1
    rings.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(o.quaternion.clone().multiply(rings.quaternion).invert())
   }
  }
 }
}
