import * as T from 'three'
import {airDensity,ceiling} from './approach'
// The same wind field spans the two scene scales. The depth-tested shell
// sits behind the crew and hull and in front of the distant terrain.
export function cloudDeck(){
 const noise=new T.DataTexture(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true
 const u={noiseMap:{value:noise},t:{value:0},h:{value:0},shade:{value:new T.Color()},opacity:{value:0}}
 const cloud=new T.Mesh(new T.SphereGeometry(31,32,20),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.BackSide,uniforms:u,
  vertexShader:`varying vec3 dir;
  void main(){dir=mat3(viewMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;uniform float t,h,opacity;uniform vec3 shade;uniform sampler2D noiseMap;
   float field(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec2 uv=i.xy+f.xy+i.z*vec2(37.,113.)+.5;
    return mix(texture2D(noiseMap,uv/256.).x,texture2D(noiseMap,(uv+vec2(37.,113.))/256.).x,f.z);
   }
   void main(){
    vec3 d=normalize(dir),p=vec3(t*.038,h*.0038,t*.048);
    float cover=0.,light=0.;
    for(int i=0;i<8;i++){
     vec3 q=p+d*(1.3+float(i)*.52);
     float n=field(q)*.59+field(q*2.36)*.28+field(q*5.7)*.13;
     n+=.06*(field(q*11.4)-.5);
     float a=smoothstep(.23,.72,n)*.48;
     light+=(1.-cover)*a*(.36+1.4*field(q+vec3(-.2,.33,-.1)));
     cover+=(1.-cover)*a;
    }
    vec3 c=shade*(.31+.64*light+.19*d.y);
    gl_FragColor=vec4(c,mix(opacity*(.34+.65*cover),1.,smoothstep(.8,1.,opacity)));
    #include <colorspace_fragment>
   }`
 }))
 // Draw the distant cloud layer before the translucent lift streams.
 cloud.renderOrder=-1
 return (scene,camera,g)=>{
  const s=g.surface,e=g.entry
  const alt=s?s.h:e?.alt??1e6
  const opacity=s?T.MathUtils.smoothstep(alt,s.id===3?900:370,1720):
   e?T.MathUtils.smoothstep(airDensity(e.id,alt),0,airDensity(e.id,ceiling)):0
  cloud.visible=opacity>.001
  if(!cloud.visible)return
  if(cloud.parent!==scene)scene.add(cloud)
  cloud.scale.setScalar(Math.max(1.65,1.35/camera.aspect))
  cloud.position.copy(camera.position)
  u.t.value=g.t;u.h.value=alt;u.opacity.value=opacity
  const normal=s?s.local.normal:g.pos.clone().sub(g.body[e.id]).normalize()
  const day=T.MathUtils.smoothstep(normal.dot(new T.Vector3(-.84,.53,.2).normalize()),-.13,.14)
  u.shade.value.set([0,0,0x93a4b0,0xa9c3d6,0xc29476][s?.id??e.id]).multiplyScalar(.09+.91*day)
 }
}
