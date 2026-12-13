import * as T from 'three'
import {hulls} from './surface'
// The Ranger is one object: the cabin lives inside the printed hull. The hull's top and bottom surfaces
// are sampled every 5 cm in the ship frame, and any cabin geometry outside them is cut away, so nothing
// shows through the skin and the hull itself is the cabin's ceiling, its glass the cabin's windows.
const cell=.05,x0=-5,z0=-10.5,W=200,D=410
// The print's belly rises to 0.43 m below the centreline over the airlock, shallower than the stat sheet's
// 3 m deep hull with its flat belly (film still 26). A flat fairing closes it under the walkable floor.
export const fairing={x:2.2,z0:.2,z1:8.2,y:-1}
export function hullCeiling(values,scale,offset){
 const top=new Float32Array(W*D).fill(-99),bottom=new Float32Array(W*D).fill(99)
 const p=[[0,0,0],[0,0,0],[0,0,0]]
 for(let i=0;i<values.length;i+=24){
  // STL axes to the ship frame: x stays, the print's up becomes +y, its length becomes -z.
  for(let k=0;k<3;k++){const j=i+8*k;p[k][0]=values[j]*scale;p[k][1]=values[j+2]*scale+offset.y;p[k][2]=-values[j+1]*scale+offset.z}
  const [a,b,c]=p
  const d=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2])
  if(Math.abs(d)<1e-12)continue
  const i0=Math.max(0,Math.floor((Math.min(a[0],b[0],c[0])-x0)/cell)),i1=Math.min(W-1,Math.ceil((Math.max(a[0],b[0],c[0])-x0)/cell))
  const k0=Math.max(0,Math.floor((Math.min(a[2],b[2],c[2])-z0)/cell)),k1=Math.min(D-1,Math.ceil((Math.max(a[2],b[2],c[2])-z0)/cell))
  for(let kz=k0;kz<=k1;kz++)for(let ix=i0;ix<=i1;ix++){
   const x=x0+(ix+.5)*cell,z=z0+(kz+.5)*cell
   const l1=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/d,l2=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/d,l3=1-l1-l2
   if(l1<0||l2<0||l3<0)continue
   const y=l1*a[1]+l2*b[1]+l3*c[1],n=kz*W+ix
   if(y>top[n])top[n]=y
   if(y<bottom[n])bottom[n]=y
  }
 }
 // The fairing's skirts run from its flat underside up to the printed belly along each edge.
 const raw=(x,z)=>{const n=Math.min(D-1,Math.max(0,Math.floor((z-z0)/cell)))*W+Math.min(W-1,Math.max(0,Math.floor((x-x0)/cell)));return Math.min(bottom[n]+.03,0)}
 const skirt=[],{x:fx,z0:fa,z1:fb,y:fy}=fairing,step=.25
 skirt.push([[-fx,fy,fa],[fx,fy,fa],[fx,fy,fb],[-fx,fy,fb]])
 for(let z=fa;z<fb-1e-6;z+=step){const z2=Math.min(fb,z+step)
  skirt.push([[fx,fy,z],[fx,raw(fx,z),z],[fx,raw(fx,z2),z2],[fx,fy,z2]],[[-fx,fy,z2],[-fx,raw(-fx,z2),z2],[-fx,raw(-fx,z),z],[-fx,fy,z]])}
 for(let x=-fx;x<fx-1e-6;x+=step){const x2=Math.min(fx,x+step)
  skirt.push([[x,fy,fa],[x,raw(x,fa),fa],[x2,raw(x2,fa),fa],[x2,fy,fa]],[[x2,fy,fb],[x2,raw(x2,fb),fb],[x,raw(x,fb),fb],[x,fy,fb]])}
 for(let kz=0;kz<D;kz++)for(let ix=0;ix<W;ix++){
  const x=x0+(ix+.5)*cell,z=z0+(kz+.5)*cell,n=kz*W+ix
  if(top[n]>-99&&Math.abs(x)<=fx&&z>=fa&&z<=fb)bottom[n]=Math.min(bottom[n],fy)
 }
 // Nearest sampling: linear filtering of float textures is optional in WebGL and reads as zero without it.
 const both=new Float32Array(W*D*2)
 for(let n=0;n<W*D;n++){both[2*n]=top[n];both[2*n+1]=bottom[n]}
 const map=new T.DataTexture(both,W,D,T.RGFormat,T.FloatType,T.UVMapping,T.ClampToEdgeWrapping,T.ClampToEdgeWrapping,T.NearestFilter,T.NearestFilter)
 map.needsUpdate=true
 const cellAt=(x,z)=>{const ix=Math.floor((x-x0)/cell),kz=Math.floor((z-z0)/cell);return ix<0||kz<0||ix>=W||kz>=D?-1:kz*W+ix}
 return {map,top,bottom,skirt,at(x,z){const n=cellAt(x,z);return n<0?-99:top[n]},under(x,z){const n=cellAt(x,z);return n<0?99:bottom[n]}}
}
// Clone every material under root with a fragment cut. The test reads vCut, the fragment in the frame
// whose inverse world matrix is fromWorld (or, with frame, the live inverse of that object's matrix).
export function cutMaterials(root,{fromWorld=new T.Matrix4(),frame=null,uniforms={},declare='',test,after='',key}){
 const done=new Map()
 const patch=m=>{
  if(done.has(m))return done.get(m)
  const c=m.clone(),before=m.onBeforeCompile
  if(hulls.has(m))hulls.add(c)
  c.onBeforeCompile=(s,r)=>{
   before?.call(m,s,r)
   if(!s.vertexShader.includes('#include <project_vertex>'))return
   Object.assign(s.uniforms,uniforms);s.uniforms.cutFromWorld={value:fromWorld}
   s.vertexShader='uniform mat4 cutFromWorld;\nvarying vec3 vCut;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    {vec4 h=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    h=instanceMatrix*h;
    #endif
    vCut=(cutFromWorld*modelMatrix*h).xyz;}`)
   s.fragmentShader=declare+'\nvarying vec3 vCut;\n'+s.fragmentShader.replace(/void main\(\)\s*\{/,`void main(){\n{${test}}`).replace('#include <dithering_fragment>',after+'\n#include <dithering_fragment>')
  }
  c.customProgramCacheKey=()=>(m.customProgramCacheKey?.()||'')+'|'+key
  done.set(m,c);return c
 }
 const track=frame&&(()=>fromWorld.copy(frame.matrixWorld).invert())
 root.traverse(o=>{
  if(!o.material||o.isSprite)return
  o.material=Array.isArray(o.material)?o.material.map(patch):patch(o.material)
  if(track)o.onBeforeRender=track
 })
 return fromWorld
}
// Clone every cabin material with the cut. fromWorld carries the ship's inverse world matrix each frame.
export function fitInside(root,ceiling,fromWorld){
 cutMaterials(root,{fromWorld,uniforms:{hullTop:{value:ceiling.map}},declare:'uniform sampler2D hullTop;',key:'hullfit',test:`
  vec2 hullUv=vec2((vCut.x+${(-x0).toFixed(2)})/${(W*cell).toFixed(2)},(vCut.z+${(-z0).toFixed(2)})/${(D*cell).toFixed(2)});
  // Bilinear by hand: float textures are sampled nearest, and nearest leaves 5 cm steps along the cut.
  vec2 hullCell=hullUv*vec2(${W}.,${D}.)-.5,hullF=fract(hullCell),hullB=(floor(hullCell)+.5)/vec2(${W}.,${D}.),hullD=1./vec2(${W}.,${D}.);
  vec2 span=mix(mix(texture2D(hullTop,hullB).rg,texture2D(hullTop,hullB+vec2(hullD.x,0.)).rg,hullF.x),mix(texture2D(hullTop,hullB+vec2(0.,hullD.y)).rg,texture2D(hullTop,hullB+hullD).rg,hullF.x),hullF.y);
  if(any(lessThan(hullUv,vec2(0.)))||any(greaterThan(hullUv,vec2(1.)))||vCut.y>span.x-.012||vCut.y<span.y+.012)discard;`})
}
