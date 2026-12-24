import {asset} from './assets'
import { GPU } from './starfield/gpu/GPU.js'
import { Texture } from './starfield/gpu/Texture.js'
import { UniformBlock } from './starfield/gpu/Uniforms.js'
import { FullscreenPass } from './starfield/render/FullscreenPass.js'
import kerrSource from './kerr.wgsl'
import {blackbodyWGSL,fluxNorm} from './disk'
const kerr=kerrSource.replace('//BLACKBODY',blackbodyWGSL)
const clear=[0,0,0,1]
const DISK_GAIN=9
// ACES filmic fit (Narkowicz / Hill) and the sRGB transfer curve.
const FILMIC=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`
const imageTexture=async name=>{
 const bitmap=await createImageBitmap(await(await fetch(asset(name))).blob())
 const {width,height}=bitmap
 const out=new Texture({width,height,usage:['sample','copyDst','render']})
 GPU.queue.copyExternalImageToTexture({source:bitmap,flipY:true},{texture:out.getGPU()},[width,height])
 bitmap.close();return out
}
export async function makeSky(readback,powerPreference){
 const canvas=document.createElement('canvas')
 canvas.id='starfield'
 // Software Vulkan drivers may have a WebGPU device without a presentable swapchain.
 await GPU.init({canvas,headless:readback,powerPreference})
 let busy=false,transfer,stage,ctx
 if(readback){
  GPU.format='rgba8unorm'
  ctx=canvas.getContext('2d',{alpha:false})
  stage=new Texture({format:GPU.format,usage:['render','copySrc']})
 }
 const [milky,points]=await Promise.all([imageTexture('milkyway.jpg'),imageTexture('stars.webp')])
 const grain=new Texture({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:'r8unorm'})
 const hole=new UniformBlock('Hole',{camera:'mat3x3f',span:'vec2f',jitter:'vec2f',spin:'f32',radius:'f32',latitude:'f32',inner:'f32',delta:'f32',t:'f32',history:'f32',exposure:'f32',norm:'f32',brightness:'f32',transient:'vec4f'})
 const trace=new FullscreenPass({label:'Kerr geodesics',bindings:{hole:{uniform:hole},milky:{texture:milky},points:{texture:points},grain:{texture:grain}},code:kerr})
 const target=()=>new Texture({format:'rgba16float',usage:['sample','render']})
 let raw=target(),saved=target(),output=target(),chain=Array.from({length:6},target)
 const history=new FullscreenPass({label:'Temporal accumulation',bindings:{hole:{uniform:hole},src:{texture:raw},prev:{texture:()=>saved}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`})
 let blur=chain.map((o,i)=>new FullscreenPass({label:'Bloom '+i,bindings:{src:{texture:()=>i?chain[i-1]:output}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`}))
 let binds={hole:{uniform:hole},hdr:{texture:()=>output},grain:{texture:grain}}
 chain.forEach((v,i)=>binds['mip'+i]={texture:v})
 const end=new FullscreenPass({label:'Filmic response',bindings:binds,colorFormats:[GPU.format],code:`
 fn fragment(input: FSIn)->vec4f{
  let p=input.uv;
  var x=textureSampleLevel(hdr,smpLinearClamp,p,0.).rgb;
  let m=textureSampleLevel(mip0,smpLinearClamp,p,0.).rgb;
  let haze=.09*m+.08*textureSampleLevel(mip1,smpLinearClamp,p,0.).rgb+
   .1*textureSampleLevel(mip2,smpLinearClamp,p,0.).rgb+.12*textureSampleLevel(mip3,smpLinearClamp,p,0.).rgb+
   .14*textureSampleLevel(mip4,smpLinearClamp,p,0.).rgb+.17*textureSampleLevel(mip5,smpLinearClamp,p,0.).rgb;
  x=max(x+.2*(x-m),vec3f(0.))+haze*vec3f(.33,.31,.3);
  x=srgb(aces(x*hole.exposure)*(1.-.3*dot(p-.5,p-.5)));
  let noise=textureSampleLevel(grain,smpLinearRepeat,input.pos.xy/512.,0.).r-.5;
  return vec4f(x+vec3f(noise*.008),1.);
 }`+FILMIC})
 await GPU.pipelinesReady()
 if([trace,history,...blur,end].some(p=>!p.pipeline))throw new Error('starfield pipeline unavailable')
 let last='',count=0,lost=false,pending=0
 GPU.device.lost.then(()=>lost=true)
 GPU.device.addEventListener('uncapturederror',()=>lost=true)
 let samples=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]]
 return {canvas,suspend(){
  // Retire temporal history and the entire HDR pyramid between flights.
  for(const image of [raw,saved,output,...chain])image.destroy()
  last='';count=0
  if(!busy&&stage){stage.destroy();transfer?.destroy();transfer=null}
 },render(W,H,matrix,span,r,a,el,inner,t,exposure,scale,profile,transient){
  if(lost)throw new Error('WebGPU device lost')
  // Do not queue unbounded work behind a slow high-resolution sky frame.
  if(busy||pending>=2)return false
  if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
  let w=Math.max(2,Math.round(W*scale)),h=Math.max(2,Math.round(H*scale))
  let key=profile+[...matrix.elements,W,H,w,r,a,el].map(x=>x.toFixed(5)).join(',')
  count=last===key?count+1:0;last=key
  raw.resize(w,h);output.resize(W,H);saved.resize(W,H)
  let [x,y]=samples[count%8]
  Object.assign(hole.values,{transient,camera:matrix,span:[span.x,-span.y],jitter:[x/w,y/h],spin:a,radius:r,latitude:el,inner,delta:profile==='ultra'?.04:profile==='economy'?.16:count>2?.069:scale<.88?.146:.102,t,history:Math.min(.84,count/(count+1)),exposure,norm:fluxNorm(a),brightness:DISK_GAIN})
  GPU.beginFrame()
  trace.render({colorViews:[raw],clear});history.render({colorViews:[output],clear})
  for(let i=0;i<chain.length;i++){
   let v=chain[i];v.resize(Math.max(W>>(i+1),2),Math.max(H>>(i+1),2));blur[i].render({colorViews:[v],clear})
  }
  if(readback){
   if(stage.resize(W,H)) { transfer?.destroy();transfer=null }
   const pitch=Math.ceil(W/64)*256
   transfer??=GPU.device.createBuffer({size:pitch*H,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})
   end.render({colorViews:[stage],clear})
   GPU.getEncoder().copyTextureToBuffer({texture:stage.getGPU()},{buffer:transfer,bytesPerRow:pitch},[W,H])
  }else end.render({colorViews:[GPU.context.getCurrentTexture().createView()],clear})
  GPU.submit();[saved,output]=[output,saved]
  if(readback){
   busy=true
   transfer.mapAsync(GPUMapMode.READ).then(()=>{
    const pixels=new Uint8ClampedArray(transfer.getMappedRange()).slice()
    transfer.unmap()
    ctx.putImageData(new ImageData(pixels,pixels.length/(H*4),H),0,0)
    canvas.dataset.ready='yes';busy=false
   }).catch(()=>{lost=true})
  }else{
   pending++
   GPU.queue.onSubmittedWorkDone().then(()=>{pending--;canvas.dataset.ready='yes'}).catch(()=>{lost=true})
  }
  return true
 }}
}
