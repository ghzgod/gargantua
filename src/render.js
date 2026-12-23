import {asset,starMap} from './assets'
import {makeSky} from './sky'
import coast from './coast.glsl'
import * as T from 'three'
import ray from './ray.glsl'
import lightSource from './light.glsl'
import {blackbodyGLSL,fluxNorm} from './disk'
import {spaceEnvironment} from './envmap'
const light=lightSource.replace('//BLACKBODY',blackbodyGLSL)
export const V=(...a)=>new T.Vector3(...a),clamp=T.MathUtils.clamp;
export const horizon=a=>1+Math.sqrt(1-a*a)
export const viewScale=aspect=>Math.max(1,.74/aspect)
export const fieldOfView=aspect=>2*Math.atan(.51*viewScale(aspect))*180/Math.PI
export function isco(a){
 const z=1+Math.cbrt(1-a*a)*(Math.cbrt(1+a)+Math.cbrt(1-a)),b=Math.sqrt(3*a*a+z*z)
 return 3+b-Math.sqrt((3-z)*(3+z+2*b))
}
// An illustrative distant stellar outburst, timed at light arrival.
// No dependence on heading, distance from the hole or the local frame rate.
export function stellarTransient(seconds){
 const days=seconds/86400
 const era=Math.floor(days/(365.25*120))
 const fraction=Math.sin(era*83.17+12.47)*43758.5453
 const age=days-(era*120+15+90*(fraction-Math.floor(fraction)))*365.25
 if(age<=0||age>=460)return [0,0,0,0]
 const angle=era*2.4+.68,y=.11*Math.sin(era*17+2),r=Math.sqrt(1-y*y)
 const light=age<18?(age/18)**2:Math.exp(-(age-18)/64)
 return [r*Math.cos(angle),y,r*Math.sin(angle),light]
}
let vertexShader='out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }'
export function flightRenderer(canvas){
 let renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 let gl=renderer.getContext(),ext=gl.getExtension("WEBGL_debug_renderer_info")
 let slow=ext&&/swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 const hdr=!!gl.getExtension('EXT_color_buffer_float')
 let gpu=null,loading=false,forced=new URLSearchParams(location.search).get('renderer')
 if(navigator.gpu&&(!slow||forced==='webgpu')&&forced!=='webgl'){
  loading=true;makeSky(!!slow).then(v=>{gpu=v;canvas.before(v.canvas)}).catch(e=>console.warn('Using WebGL 2',e)).finally(()=>loading=false)
 }
 if(forced==='webgl')slow=false
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.025,1e5)
 const loader=new T.TextureLoader()
 const wide=loader.load(asset('orbit.webp')),field=starMap()
 let galaxy=null
 // The ships reflect the same star field and Milky Way the sky pass draws.
 const skyMap=loader.load(asset('milkyway.jpg'));skyMap.wrapS=T.RepeatWrapping
 const environment=spaceEnvironment(renderer,scene,field,skyMap)
 let grit=new T.DataTexture(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,T.RedFormat)
 grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.magFilter=grit.minFilter=T.LinearFilter;grit.needsUpdate=true
 const tex=(count=1)=>new T.WebGLRenderTarget(1,1,{count,type:T.HalfFloatType,depthBuffer:false})
 let map=tex(2),rgb=tex(),mips=Array.from({length:6},()=>[tex(),tex()])
 let common={transient:{value:[0,0,0,0]},basis:{value:new T.Matrix3()},size:{value:new T.Vector2()},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}}
 function quad(fragmentShader,extra){
  let uniforms={...common};for(let k in extra) uniforms[k]={value:extra[k]}
  let m=new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader,fragmentShader,uniforms,depthWrite:false,depthTest:false})
  let mesh=new T.Mesh(new T.PlaneGeometry(2,2),m);mesh.frustumCulled=false;return mesh
 }
 let trace=quad(ray),shade=quad(light,{disks:map.textures[0],skies:map.textures[1],galaxy,stars:field,grit,norm:1,brightness:9})
 let home=new T.Matrix3().setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(-.114,.072,-.145,'ZXY'))).transpose()
 let cached=quad(coast,{home,wide,field,exposure:1})
 let blur=quad(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new T.Vector2()})
 let post=quad(`in vec2 uv0;out vec4 color;
 uniform sampler2D src,b0,b1,b2,b3,b4,b5,grit;
 uniform float exposure;
 void main(){
  vec3 x=texture(src,uv0).rgb;
  vec3 sharp=x-texture(b0,uv0).rgb;
  vec3 haze=texture(b0,uv0).rgb*.09+texture(b1,uv0).rgb*.08+texture(b2,uv0).rgb*.1+texture(b3,uv0).rgb*.12+texture(b4,uv0).rgb*.14+texture(b5,uv0).rgb*.17;
  x=max(x+.15*sharp,0.)+haze*vec3(.33,.31,.3);
  // ACES filmic fit, then the sRGB transfer curve
  x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*(x*exposure/.6);
  x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);
  x=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);
  x*=1.-.3*dot(uv0-.5,uv0-.5);
  x=mix(1.055*pow(x,vec3(1./2.4))-.055,x*12.92,vec3(lessThanEqual(x,vec3(.0031308))));
  color=vec4(x+(texture(grit,gl_FragCoord.xy/512.).r-.5)*.008,1.);
 }`,{src:rgb.texture,grit,exposure:1.04,...Object.fromEntries(mips.map((m,i)=>['b'+i,m[1].texture]))})
 // Display resolution and the amount of work per ray are separate. A 1080p
 // panel gets the same Ultra integrator and material detail as a 4K one.
 const limit=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),renderer.capabilities.maxTextureSize,...gl.getParameter(gl.MAX_VIEWPORT_DIMS))
 const constrained=slow||navigator.deviceMemory<=4||limit<4096
 const pixelBudget=constrained?2560*1440:3840*2160
 let profile='adaptive',active='Initializing',W,H,dpr,prev='',last=0,scale=slow?.34:.95
 function resize(){
  const ultra=profile==='ultra',low=profile==='economy'
  const width=Math.max(1,innerWidth),height=Math.max(1,innerHeight)
  dpr=devicePixelRatio||1
  const budget=ultra?pixelBudget:low?1100000:slow?1450000:3400000
  const density=ultra?dpr:low?Math.min(dpr*.74,1.1):Math.min(dpr,slow?1.35:2)
  const px=Math.min(density,Math.sqrt(budget/(width*height)),limit/Math.max(width,height))
  W=Math.max(1,Math.round(width*px));H=Math.max(1,Math.round(height*px))
  if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false)
  camera.aspect=W/H;camera.fov=fieldOfView(camera.aspect);camera.updateProjectionMatrix()
  let h=2*Math.tan(camera.fov*Math.PI/360)
  common.size.value.set(h*camera.aspect,h)
  prev=''
 }
 renderer.autoClear=false;resize();window.addEventListener('resize',resize)
 // Ships are drawn in linear HDR and tone-mapped with the sky's own curve: three's ACESFilmic is the
 // same fit (exposure/.6, the same input and output matrices), at the post pass's exposure of 1.04.
 function ships(scale=1,stage=scene){
  const mapping=renderer.toneMapping,level=renderer.toneMappingExposure
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04*scale
  renderer.render(stage,camera)
  renderer.toneMapping=mapping;renderer.toneMappingExposure=level
 }
 function pass(q,out){renderer.setRenderTarget(out);renderer.render(q,camera)}
 let stable=0
 function render(t,r,a,el,orientation,exposure=1,force=false,sol=false,accelerated=false,earthSeconds=0,stage=scene){
  const transient=common.transient.value=stellarTransient(earthSeconds)
  if(dpr!==devicePixelRatio)resize()
  let basis=common.basis.value;basis.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(orientation))
  common.r0.value=r;common.elev.value=el;common.a.value=a
  let ultra=profile==='ultra',low=profile==='economy'
  // Keep the 3D scene native even when a software driver needs a smaller
  // HDR sky buffer. At 4K, trace at full density once the view settles.
  const key=[...basis.elements,r,a,el,W,H].map(v=>v.toFixed(5)).join(',')
  const change=key!==prev
  stable=change||accelerated?0:stable+1
  const movingBudget=slow?480000:constrained?1920*1080:2560*1440
  const fraction=ultra?Math.min(1,Math.sqrt((!slow&&stable>=6?pixelBudget:movingBudget)/(W*H))):low?.48:slow?.66:scale
  if(sol){
   active='WebGL 2 · Solar System'
   cached.material.uniforms.exposure.value=-1
   pass(cached,null);renderer.clearDepth();ships(1,stage);prev='';return
  }
  if(gpu){
   try{
    gpu.render(W,H,basis,common.size.value,r,a,el,isco(a),t,exposure,fraction,profile,transient)
    if(gpu.canvas.dataset.ready==='yes'){
     active='WebGPU'
     renderer.setRenderTarget(null);renderer.clear();ships(exposure,stage);prev=key;return
    }
   }catch(e){gpu.canvas.remove();gpu=null;force=true;console.warn('WebGL 2 fallback',e)}
  }
  if(!hdr||loading||gpu||slow&&!force&&!ultra&&Math.abs(a-.94)<.001){
   active=loading?'Compiling WebGPU':'WebGL 2 · Cached sky';cached.material.uniforms.exposure.value=exposure;pass(cached,null);renderer.clearDepth();ships(gpu?1:exposure,stage);prev='';return
  }
  active='WebGL 2 · Kerr tracer'
  if(!galaxy){galaxy=loader.load(asset('milkyway.jpg'));galaxy.wrapS=T.RepeatWrapping;shade.material.uniforms.galaxy.value=galaxy}
  const refine=ultra?stable===6&&map.width<W&&!slow:stable===2&&!low
  shade.material.uniforms.norm.value=fluxNorm(a)
  let u=common;u.a.value=a;u.inner.value=isco(a);u.r0.value=r;u.time.value=t;u.elev.value=el
  if(change||refine||force){
   const k=ultra?fraction:refine||force?Math.min(1.,(slow?900:2300)/W):slow?Math.min(.4,scale):fraction
   const w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k))
   map.setSize(w,h);rgb.setSize(w,h)
   u.stepAngle.value=ultra?.04:refine||force?.052:slow||low||scale<.89?.154:.102
   pass(trace,map);prev=key
  }
  if(change||refine||force||!slow||t-last>.5){
   pass(shade,rgb);last=t
   let source=rgb,bu=blur.material.uniforms
   mips.forEach(([x,y],i)=>{
    let w=Math.max(2,rgb.width>>(i+1)),h=Math.max(2,rgb.height>>(i+1));x.setSize(w,h);y.setSize(w,h)
    bu.src.value=source.texture;bu.shift.value.set(.82/w,0);pass(blur,x)
    bu.src.value=x.texture;bu.shift.value.set(0,.82/h);pass(blur,y);source=y
   })
  }
  post.material.uniforms.exposure.value=exposure;pass(post,null);renderer.clearDepth();ships(1,stage)
 }
 function surfaceSize(detail){
  if(dpr!==devicePixelRatio)resize()
  const target=profile==='ultra'?1:profile==='economy'?.61:slow?.76:Math.min(1,Math.max(.63,Math.round(scale*10)/10))
  const k=1-(1-target)*Math.round(detail*6)/6
  const width=Math.max(1,Math.round(W*k)),height=Math.max(1,Math.round(H*k))
  if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
 }
 function restore(){
  for(const rt of [map,rgb,...mips.flat()])rt.dispose()
  gpu?.suspend()
  if(galaxy){galaxy.dispose();shade.material.uniforms.galaxy.value=null;galaxy=null}
  environment.clear();field.dispose();wide.dispose();grit.dispose()
  renderer.renderLists.dispose();prev='';stable=0
  gpu?.canvas.remove();gpu=null;resize()
 }
 return {renderer,camera,scene,render,ships,environment,hdr,surfaceSize,slow,constrained,restore,profile:p=>{profile=p;resize()},ultra:()=>profile==="ultra",backend:()=>active+" · "+canvas.width+" × "+canvas.height,ready:()=>wide.image?.width,quality:s=>scale=s}
}
