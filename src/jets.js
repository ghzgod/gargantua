import * as T from 'three'
import {V} from './render'
import {hull} from './layout'
import {jetPort} from './ranger'
import {shellScale} from './airframe'
// Transparent expanding vapor, emitted in pairs on opposite corners.
// Pulse strength follows angular acceleration so braking swaps the active jets.
export function attitudeJets(parent,ring=false){
 const ports=[]
 const geo=new T.BufferGeometry(),coords=[]
 for(let i=0;i<88;i++){
  const a=i*2.39996,r=Math.sqrt(Math.random())
  coords.push(r*Math.cos(a),r*Math.sin(a),Math.random())
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 for(let side of [-1,1])for(let aft of [-1,1])for(let vertical of [-1,0,1]){
  const dir=V(vertical?side*.37:side,vertical,.07*aft).normalize()
  const origin=ring?V():jetPort(side,aft,vertical).origin
  if(ring){
   // Pods on the outer faces. The reaction couple is resolved in ring axes.
   origin.set(side*(vertical?hull.outer-2.5:hull.outer+.1),vertical*(hull.half+.1),aft*(hull.depth-1.2))
  }
  const uniforms={strength:{value:0},phase:{value:0}}
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms,
   vertexShader:`
    uniform float phase,strength;
    varying float alpha;
    void main(){
     float d=fract(position.z+phase);
     vec3 p=vec3(position.xy*(.55+d*6.),d*(13.+14.*strength));
     vec4 mv=modelViewMatrix*vec4(p,1.);
     alpha=strength*(1.-d)*(.36+.24*d);
     gl_PointSize=clamp((1.1+d*3.1)*190./-mv.z,1.,27.);
     gl_Position=projectionMatrix*mv;
    }`,
   fragmentShader:`
    varying float alpha;
    void main(){
     vec2 q=gl_PointCoord*2.-1.;
     gl_FragColor=vec4(.64,.81,.94,alpha*exp(-3.2*dot(q,q)));
    }`})
  const puff=new T.Points(geo,mat)
  puff.name=ring?'Endurance RCS':'Ranger RCS'
  puff.scale.setScalar(ring?.23:shellScale)
  puff.position.copy(origin);puff.quaternion.setFromUnitVectors(V(0,0,1),dir)
  puff.frustumCulled=false;puff.visible=false;parent.add(puff)
  ports.push({puff,side,aft,vertical,uniforms})
 }
 const prev=V()
 let last=0,tracking=false
 return (t,omega,translation,roll=0,precision=false)=>{
  const dt=Math.max(.001,t-last),acc=omega&&tracking?omega.clone().sub(prev).divideScalar(dt):V()
  tracking=!!omega
  if(omega)prev.copy(omega);else prev.set(0,0,0)
  if(ring)acc.set(-acc.x,acc.y,-acc.z).applyAxisAngle(V(0,0,1),-roll)
  last=t
  for(const {puff,side,aft,vertical,uniforms:u} of ports){
   const force=vertical?vertical*(aft*acc.x-side*acc.z):-aft*side*acc.y
   // Threshold below the slow docking slew. Pulse at low duty instead of
   // emitting a continuous plume while coasting or at constant spin.
   const trim=translation?(vertical?-vertical*translation.y:-side*translation.x):0
   const axial=translation&&!vertical&&(precision||aft<0)?Math.max(0,-aft*translation.z):0
   const demand=Math.max(force>.000055?Math.sqrt(force*65):0,Math.sqrt(Math.max(0,trim+axial)*3))
   const pulse=(((t*1.63)%1)<Math.min(1,.24+demand*.58))||demand>=1
   const target=demand>.005&&pulse?Math.min(1,.41+demand*.62):0
   if(!vertical){
    const dir=V(side,0,aft*(axial>.0001?1.5:.07)).normalize()
    puff.quaternion.setFromUnitVectors(V(0,0,1),dir)
   }
   u.strength.value=omega?Math.max(target,u.strength.value*Math.exp(-dt*7)):0
   u.phase.value=t%100*4.8;puff.visible=u.strength.value>.04
  }
 }
}
