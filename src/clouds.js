import * as T from 'three'
import {cloudProfile} from './approach'
// The same wind field spans the two scene scales. The depth-tested shell
// sits behind the crew and hull and in front of the distant terrain.
export function cloudDeck(){
 const voxels=new Uint8Array(256*256*2)
 for(let i=0;i<65536;i++)voxels[2*i]=Math.random()*256
 for(let i=0;i<65536;i++)voxels[2*i+1]=voxels[2*((i+37+256*113)%65536)]
 const noise=new T.DataTexture(voxels,256,256,T.RGFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true
 const light=new T.Vector3(-.84,.53,.2).normalize(),key=new T.Color(0xffeed9)
 const normal=new T.Vector3(),rotation=new T.Matrix4(),tint=new T.Vector3()
 const u={noiseMap:{value:noise},wind:{value:new T.Vector3()},shade:{value:new T.Color()},
  planet:{value:new T.Vector4()},optics:{value:new T.Vector3()},sun:{value:light},basis:{value:new T.Matrix3()}}
 const cloud=new T.Mesh(new T.SphereGeometry(48,32,20),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.BackSide,uniforms:u,
  vertexShader:`varying vec3 dir;uniform mat3 basis;
  void main(){dir=basis*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;uniform vec3 wind,shade,optics,sun;uniform vec4 planet;uniform sampler2D noiseMap;
   float field(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec2 uv=i.xy+f.xy+i.z*vec2(37.,113.)+.5;
    vec2 pair=texture2D(noiseMap,uv/256.).rg;
    return mix(pair.x,pair.y,f.z);
   }
   void main(){
    vec3 d=normalize(dir);
    float r=length(planet.xyz),mu=dot(d,planet.xyz)/r;
    float outer=planet.w+2250.;
    float discriminant=outer*outer-r*r*(1.-mu*mu);
    float horizon=-sqrt(max(0.,1.-outer*outer/(r*r)));
    float limb=1.-smoothstep(.0,.13,abs(mu-horizon));
    float facing=1.-smoothstep(horizon-.025,horizon+.04,mu);
    float nearEdge=max(0.,-r*mu-sqrt(max(0.,discriminant)));
    vec3 start=(planet.xyz+nearEdge*d)*.0021+wind;
    float cover=0.,scatter=0.;
    float forward=pow(max(0.,dot(d,sun)),12.);
    for(int i=0;i<7;i++){
     if(optics.y<=.001)break;
     vec3 q=start+d*(.22+float(i)*.43);
     float n=field(q)*.56+field(q*2.17)*.26+field(q*5.51)*.13+field(q*12.7)*.05;
     float a=smoothstep(.36,.68,n)*.64;
     float edge=clamp(.53+1.7*(n-field(q+.36*sun)),.09,1.);
     scatter+=(1.-cover)*a*(.22+.96*edge+.31*forward);
     cover+=(1.-cover)*a;
     if(cover>.99)break;
    }
    float haze=optics.x*(.10*facing+.36*limb);
    float opacity=optics.y*cover*mix(facing,1.,optics.z);
    vec3 vapor=shade*(.39+scatter+.13*mu);
    vec3 c=mix(shade*vec3(.75,.91,1.18),vapor,clamp(opacity+optics.z,0.,1.));
    gl_FragColor=vec4(c,mix(1.-(1.-haze)*(1.-opacity),1.,optics.z));
    #include <colorspace_fragment>
   }`
 }))
 // Draw the distant cloud layer before the translucent lift streams.
 cloud.renderOrder=-1
 function render(scene,camera,g){
  const s=g.surface,e=g.entry
  const id=s?.id??e?.id
  if(!id){cloud.visible=false;return}
  const alt=s?s.h:e.alt
  const {haze,cover,immersed,radius}=cloudProfile(id,alt)
  cloud.visible=(s?cover:haze)>.001
  if(!cloud.visible)return
  if(cloud.parent!==scene)scene.add(cloud)
  cloud.position.copy(camera.position)
  // Sample the same physical direction even as the renderer rotates
  // into a local tangent frame. Camera movement no longer drags the sky.
  if(s)u.basis.value.setFromMatrix4(rotation.makeRotationFromQuaternion(s.basis))
  else u.basis.value.identity()
  normal.copy(g.pos).sub(g.body[id]).normalize()
  u.planet.value.set(normal.x,normal.y,normal.z,0).multiplyScalar(radius+alt)
  u.planet.value.w=radius
  u.wind.value.set(g.t*.019%256,0,g.t*.032%256)
  u.optics.value.set(s?cover:haze,cover,immersed)
  const day=T.MathUtils.smoothstep(normal.dot(light),-.13,.14)
  u.shade.value.set([0,0,0x93a4b0,0xa9c3d6,0xc29476][id]).multiplyScalar(.09+.91*day)
 }
 render.light=(lighting,g)=>{
  if(!g.entry)return
  const {id,alt}=g.entry
  const {cover}=cloudProfile(id,alt)
  if(!cover)return
  normal.copy(g.pos).sub(g.body[id]).normalize()
  const day=T.MathUtils.smoothstep(normal.dot(light),-.13,.14)
  lighting.dir.lerp(light,cover).normalize()
  lighting.keyLight.value.lerp(tint.set(key.r,key.g,key.b).multiplyScalar(day),cover)
  lighting.starlight.value=T.MathUtils.lerp(lighting.starlight.value,.08+.92*day,cover)
  lighting.diskWrap.value*=1-cover
 }
 return render
}
