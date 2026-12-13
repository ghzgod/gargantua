import * as T from 'three'
// A small baked environment for the ships: the same star field and Milky Way the sky pass draws,
// plus a glow lobe toward the light source and a thin band along the disk plane. It is prefiltered
// once with PMREM into scene.environment and rebaked only when the light has moved enough to show.
const fragmentShader=`
 varying vec3 n;
 uniform sampler2D stars,galaxy;
 uniform vec3 L,tint;
 uniform float power,disk;
 void main(){
  vec3 R=normalize(n);
  vec3 d=R;
  d.xy=mat2(.737,.676,-.676,.737)*d.xy;
  d.yz=mat2(.96,-.28,.28,.96)*d.yz;
  vec2 uv=vec2(atan(d.x,-d.z)*.15915494+.56,.5+asin(clamp(d.y,-1.,1.))*.31830988);
  vec3 bg=texture2D(galaxy,uv,2.).rgb,pt=texture2D(stars,uv,1.).rgb;
  float y=dot(bg,vec3(.3,.5,.2));
  vec3 sky=pow(y,2.1)*vec3(.40,.42,.47)*.6+pt*pt*.96*.5;
  // The glow lobe is wide because the lensed disk arcs over and under the hole, so it lights faces turned away too.
  float lobe=exp((dot(R,L)-1.)/.5);
  float az=.5+.5*dot(normalize(R.xz+1e-4),normalize(L.xz+1e-4));
  float dy=R.y-L.y;
  float band=exp(-dy*dy/.084)*az*az*az;
  gl_FragColor=vec4(sky*.55+tint*power*(.5*lobe+.1*band)*disk,1.);
 }`
export function spaceEnvironment(renderer,scene,stars,galaxy){
 const generator=new T.PMREMGenerator(renderer)
 const uniforms={stars:{value:stars},galaxy:{value:galaxy},L:{value:new T.Vector3(0,0,1)},tint:{value:new T.Color()},power:{value:1},disk:{value:1}}
 const sky=new T.Scene()
 sky.add(new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader})))
 let target=null,baked=null
 return {
  clear(){if(target){target.dispose();target=null}baked=null;scene.environment=null},
  // The lobe is baked toward +Z; scene.environmentRotation swings it onto the live light direction,
  // so only a change of key (sun or disk, spin) or of size needs a new bake.
  update(color,power,disk,size,key){
   if(!stars.image?.width||!galaxy.image?.width)return
   if(baked&&baked.key===key&&baked.size===size)return
   uniforms.tint.value.copy(color);uniforms.power.value=power;uniforms.disk.value=disk
   const old=target
   target=generator.fromScene(sky,0,.1,100,{size})
   if(old)old.dispose()
   scene.environment=target.texture
   baked={size,key}
  },
  dispose(){this.clear();generator.dispose()}
 }
}
