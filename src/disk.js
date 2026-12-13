// Thin-disk physics shared by the WebGPU and WebGL 2 sky passes.
// Page and Thorne (1974) radiative flux, and blackbody colour from Planck's law integrated
// against the CIE 1931 colour matching functions (Wyman, Sloan and Shirley 2013 fit), then XYZ to linear sRGB.
import {isco} from './render'
export const DISK_OUT=22,DISK_TEMP=9000,BB_MIN=1000,BB_MAX=40000,BB_SIZE=48

const lobe=(l,mu,s1,s2)=>{const t=(l-mu)/(l<mu?s1:s2);return Math.exp(-.5*t*t)}
export function blackbody(T){
 let X=0,Y=0,Z=0
 for(let l=360;l<=830;l++){
  const B=1/(l**5*(Math.exp(1.4388e7/(l*T))-1))
  X+=B*(1.056*lobe(l,599.8,37.9,31)+.362*lobe(l,442,16,26.7)-.065*lobe(l,501.1,20.4,26.2))
  Y+=B*(.821*lobe(l,568.8,46.9,40.5)+.286*lobe(l,530.9,16.3,31.1))
  Z+=B*(1.217*lobe(l,437,11.8,36)+.681*lobe(l,459,26,13.8))
 }
 const rgb=[3.2404542*X-1.5371385*Y-.4985314*Z,-.969266*X+1.8760108*Y+.041556*Z,.0556434*X-.2040259*Y+1.0572252*Z].map(v=>Math.max(v,0))
 const m=Math.max(...rgb)||1
 return rgb.map(v=>v/m)
}
const table=Array.from({length:BB_SIZE},(_,i)=>blackbody(BB_MIN*(BB_MAX/BB_MIN)**(i/(BB_SIZE-1))))
const list=f=>table.map(c=>f+'('+c.map(v=>v.toFixed(5)).join(',')+')').join(',')
// Shader source for the lookup: index by log temperature, linear between entries.
export const blackbodyWGSL=`var<private> BB: array<vec3f,${BB_SIZE}> = array<vec3f,${BB_SIZE}>(${list('vec3f')});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${BB_MIN.toFixed(1)})/${Math.log(BB_MAX/BB_MIN).toFixed(6)},0.,1.)*${(BB_SIZE-1).toFixed(1)};
 let i=u32(min(floor(x),${(BB_SIZE-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`
export const blackbodyGLSL=`const vec3 BB[${BB_SIZE}]=vec3[${BB_SIZE}](${list('vec3')});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${BB_MIN.toFixed(1)})/${Math.log(BB_MAX/BB_MIN).toFixed(6)},0.,1.)*${(BB_SIZE-1).toFixed(1)};
 int i=int(min(floor(x),${(BB_SIZE-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`

// Roots of x^3 - 3x + 2a = 0 used by the Page-Thorne bracket.
export function roots(a){
 const t=Math.acos(a)
 return [2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]
}
// Unnormalised Page-Thorne flux at radius r (zero inside the ISCO).
export function pageThorne(r,a,inner=isco(a)){
 if(r<inner)return 0
 const x=Math.sqrt(r),x0=Math.sqrt(inner),[x1,x2,x3]=roots(a)
 const term=(xi,xj,xk)=>Math.abs(xi)<1e-6?0:3*(xi-a)**2/(xi*(xi-xj)*(xi-xk))*Math.log((x-xi)/(x0-xi))
 const bracket=x-x0-1.5*a*Math.log(x/x0)-term(x1,x2,x3)-term(x2,x1,x3)-term(x3,x1,x2)
 return 1.5*Math.max(bracket,0)/(x**4*(x**3-3*x+2*a))
}
// 1 / peak flux over the disk, so the brightest ring has flux 1.
const norms=new Map()
export function fluxNorm(a){
 const key=a.toFixed(4)
 if(!norms.has(key)){
  const inner=isco(a);let peak=0
  for(let i=0;i<2000;i++)peak=Math.max(peak,pageThorne(inner+(DISK_OUT-inner)*i/1999,a,inner))
  norms.set(key,peak>0?1/peak:1)
 }
 return norms.get(key)
}
