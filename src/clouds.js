import * as T from 'three'
import {airTop,ceiling,cloudLayers,night,observer,planetSun,weatherField} from './atmosphere'

// Integrate from the eye (or the first intersection with the upper air)
// to the ground or the far limb. The same sphere, wind field and light
// direction apply on both sides of the local flight boundary.
export function cloudDeck(noise){
 const rotation=new T.Matrix4(),eye=new T.Vector3()
 const u={noiseMap:{value:noise},wind:{value:new T.Vector3()},shade:{value:new T.Color()},
  planet:{value:new T.Vector4()},optics:{value:new T.Vector3()},layers:{value:new T.Vector4()},
  sun:{value:planetSun},basis:{value:new T.Matrix3()},scatterTint:{value:new T.Color()}}
 const cloud=new T.Mesh(new T.SphereGeometry(46,32,20),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.BackSide,uniforms:u,
  vertexShader:`varying vec3 dir;uniform mat3 basis;
  void main(){dir=basis*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;uniform vec3 wind,shade,optics,sun,scatterTint;uniform vec4 planet,layers;
   ${weatherField}
   void main(){
    vec3 d=normalize(dir),origin=planet.xyz;
    float R=planet.w,outer=R+optics.x;
    float axial=dot(origin,d);
    vec3 foot=origin-axial*d;
    float perp2=dot(foot,foot);
    float cap=outer*outer-perp2;
    if(cap<=0.)discard;
    float halfChord=sqrt(cap);
    float start=max(0.,-axial-halfChord);
    float stop=-axial+halfChord;
    if(perp2<R*R&&axial<0.)stop=-axial-sqrt(R*R-perp2);
    if(stop<=start)discard;
    // Near tangencies produce a long chord. Bias samples toward the
    // observer so passing through a bank reveals its internal structure.
    float lengthAir=stop-start;
    float cloudiness=optics.y;
    float forward=pow(max(0.,dot(d,sun)),10.);
    float rayleigh=.75*(1.+pow(abs(dot(d,sun)),2.));
    vec3 radiance=vec3(0.);
    float throughput=1.;
    const int steps=12;
    float nearBias=.55*smoothstep(1800.,8500.,lengthAir);
    float left=start;
    for(int i=0;i<steps;i++){
     float x=float(i+1)/float(steps);
     float right=start+lengthAir*mix(x,x*x,nearBias);
     float ds=right-left;
     vec3 p=origin+.5*(left+right)*d;
     left=right;
     float r=length(p),h=max(0.,r-R);
     float gas=exp(-h/4200.)*(1.-smoothstep(${ceiling.toFixed(1)},optics.x,h));
     float bank=smoothstep(layers.x,layers.y,h)*(1.-smoothstep(layers.z,layers.w,h));
     float drops=0.,selfShade=1.;
     if(bank>.002){
      vec3 q=p*.00162+wind;
      // Integral frequencies keep all octaves continuous as wind wraps
      // over the periodic field on a long flight.
      float n=fieldNoise(q)*.55+fieldNoise(q*2.)*.28+fieldNoise(q*5.)*.12+fieldNoise(q*13.)*.05;
      drops=bank*smoothstep(.39,.68,n)*cloudiness;
      selfShade=clamp(.69+1.55*(n-fieldNoise(q+.42*sun)),.16,1.);
     }
     // Sun visibility is evaluated at the scattering point. The planet
     // blocks direct light even when the camera is still in sunlight.
     float mu=dot(p,sun)/r;
     float dip=sqrt(max(0.,1.-R*R/(r*r)));
     float direct=smoothstep(-.045,.045,mu+dip);
     float light=direct*smoothstep(-.18,.27,mu);
     float twilight=direct*(1.-smoothstep(.015,.23,abs(mu)));
     vec3 solar=vec3(${night}+light)+twilight*vec3(.116,.036,.007);
     float mist=.00031*gas,drop=.0027*drops;
     float density=mist+drop;
     float opacity=1.-exp(-ds*density);
     vec3 source=mist*scatterTint*(.56*rayleigh+.36*forward)
                +drop*shade*(.34+.8*selfShade+.19*forward);
     radiance+=throughput*opacity*source*solar/max(1.e-8,density);
     throughput*=1.-opacity;
     if(throughput<.004)break;
    }
    float alpha=1.-throughput;
    gl_FragColor=vec4(radiance/max(.0001,alpha),alpha*optics.z);
    #include <colorspace_fragment>
   }`
 }))
 cloud.renderOrder=-1
 return (scene,camera,g,air,ship)=>{
  cloud.visible=!!air&&air.weight>.0001
  if(!cloud.visible)return
  if(cloud.parent!==scene)scene.add(cloud)
  cloud.position.copy(camera.position)
  const local=g.surface?.basis
  if(local)u.basis.value.setFromMatrix4(rotation.makeRotationFromQuaternion(local))
  else u.basis.value.identity()
  const {id,radius,weight}=air
  eye.copy(camera.position).sub(ship.position)
  const p=observer(air,eye,local)
  u.planet.value.set(p.x,p.y,p.z,radius)
  // Reduce time before adding it to the spatial coordinate. A long
  // cruise then retains the same cloud precision as a new flight.
  u.wind.value.set(g.t*.012%256,0,g.t*.017%256)
  u.optics.value.set(airTop(id),[0,0,1.2,1.4,.37][id],weight)
  u.layers.value.fromArray(cloudLayers[id])
  u.shade.value.set([0,0,0xc4cdd2,0xc9e2f3,0xe5bd96][id])
  u.scatterTint.value.set([0,0,0xa4bad1,0x8fb6d5,0xe4a97e][id])
 }
}
