import {Color,MathUtils,Quaternion,Vector3,DataTexture,LinearFilter,RepeatWrapping,RGFormat} from 'three'
import {gearDrop} from './terrain'

// The chart compresses the system much more than the surface flight model.
// All ray distances, the weather and the flight computer use local meters.
export const planetRadius=[0,0,12000,13500,14700]
export const ceiling=1800
export const planetSun=new Vector3(-.84,.53,.2).normalize()
export const skyKey=new Color(0xffeed9)
export const skyFill=new Color(0xe2edff),soilFill=new Color(0x897265)
export const night=.004
const {smoothstep,smootherstep}=MathUtils

export const airTop=id=>planetRadius[id]*.2
export function airDensity(id,h){
 return Math.exp(-Math.max(0,h)/4200)*(1-smoothstep(h,ceiling,airTop(id)))
}
// Normalize dynamic pressure for wind noise and airframe vibration. The
// same velocity may be expressed in orbital or local horizontal axes.
export function airLoad(g){
 const s=g.surface,e=g.entry
 if(!s&&!e||s?.phase==='landed')return 0
 const speed2=s?s.vx*s.vx+s.vz*s.vz+s.sink*s.sink:e.velocity.lengthSq()
 return Math.min(1,airDensity(s?.id??e.id,s?.h??e.alt)*speed2/39000)
}
export const nearSurface=s=>s?1-smoothstep(s.h,410,ceiling):0
// Cloud base, lower and upper shoulders and top. Mann's frozen cloud
// shelves sit below the main deck. Edmunds has broken, dusty high cloud.
export const cloudLayers=[null,null,[480,1360,1930,2300],[970,1510,2030,2510],[880,1600,2110,2690]]
export function cloudProfile(id,h){
 const [base,low,high,top]=cloudLayers[id]
 const cover=smoothstep(h,base,low)*(1-smoothstep(h,high,top))
 return {radius:planetRadius[id],haze:airDensity(id,h),cover,immersed:smoothstep(cover,.2,1)}
}
// At elevation the visible limb dips below the local tangent. Sample the
// extended light source across that limb instead of flipping at sunset.
export function sunlightAt(cosine,h,radius){
 const ratio=radius/(radius+Math.max(0,h))
 const dip=Math.sqrt(Math.max(0,1-ratio*ratio))
 return smoothstep(cosine+dip,-.045,.045)
}
export function daylight(id,cosine,h){
 const sun=sunlightAt(cosine,h,planetRadius[id])
 const sky=night+(1-night)*sun*smoothstep(cosine,-.18,.27)
 const overcast=cloudProfile(id,h).immersed*[0,0,.37,.44,.09][id]
 return {sun:sun*(1-overcast),sky}
}
// A single observer position defines both the apparent globe and the
// scattering volume. At close range a 30 m chase offset must mean 30 m,
// including when the flight computer changes to its tangent frame.
export function localSky(g,unit){
 const s=g.surface,e=g.entry,id=s?.id??e?.id??g.arrival
 if(!g.body||g.sol||g.fall||!planetRadius[id])return null
 const radius=planetRadius[id],clearance=s?s.h+s.heave:e?.alt??g.altitude
 if(!Number.isFinite(clearance))return null
 const weight=1-smootherstep(clearance,airTop(id),radius*2)
 // The flight computer tracks pad clearance. Ray origins instead start
 // at the hull reference point, including the extended leg stroke.
 const alt=clearance+weight*(id===2?.96:1.24+(s?.gearHeight??gearDrop(g.gearTravel)))
 const radial=s?new Vector3(0,1,0).applyQuaternion(s.basis):g.pos.clone().sub(g.body[id]).normalize()
 const light=daylight(id,radial.dot(planetSun),alt)
 const chart=unit*g.body[id].distanceTo(g.pos)/(radius+clearance)
 const scale=MathUtils.lerp(chart,1,weight)
 return {id,alt,radius,radial,weight,scale,magnification:scale/chart,...light}
}
export function observer(air,offset,basis){
 const eye=offset.clone()
 if(basis)eye.applyQuaternion(basis)
 return eye.divideScalar(air.scale).addScaledVector(air.radial,air.radius+air.alt)
}
// Estimate the landing footprint from horizontal velocity and remaining
// descent time. Freeze it at the top of the air, so steering can't drag
// the ice or the tide along with the ship.
export function landingSite(entry,{normal,basis}){
 if(!entry||entry.sink<=0)return basis
 const seconds=Math.min(20,Math.max(0,entry.alt-ceiling)/entry.sink)
 const drift=entry.velocity.clone().projectOnPlane(normal)
 const aim=normal.clone().multiplyScalar(planetRadius[entry.id]).addScaledVector(drift,seconds).normalize()
 return new Quaternion().setFromUnitVectors(normal,aim).multiply(basis)
}
// Inverse of the surface flight model's great-circle transport.
export function siteFrame(site,radial,radius){
 const n=radial.clone().applyQuaternion(site.clone().invert())
 const horizontal=Math.hypot(n.x,n.z)
 const length=horizontal?radius*Math.atan2(horizontal,n.y)/horizontal:0
 const basis=new Quaternion().setFromUnitVectors(new Vector3(0,1,0),n).premultiply(site)
 return {x:length*n.x,z:length*n.z,basis}
}
export function approachFrame(g,air){
 const site=g.entry?.site??landingSite(g.entry,g.localFrame())
 return siteFrame(site,air.radial,air.radius)
}

// Stable geographic relief and weather from a wrapped 3-D value field.
// Store consecutive slices in adjacent channels for trilinear sampling.
export function atmosphereNoise(){
 const data=new Uint8Array(256*256*2)
 let seed=17239
 for(let i=0;i<65536;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  data[2*i]=seed>>>24
 }
 for(let i=0;i<65536;i++){
  const j=((i+37)&255)|(((i>>8)+113&255)<<8)
  data[2*i+1]=data[2*j]
 }
 const noise=new DataTexture(data,256,256,RGFormat)
 noise.wrapS=noise.wrapT=RepeatWrapping
 noise.magFilter=noise.minFilter=LinearFilter
 noise.needsUpdate=true
 return noise
}
export const weatherField=`
uniform sampler2D noiseMap;
float fieldNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 coord=i.xy+f.xy+i.z*vec2(37.,113.);
 vec2 r=texture2D(noiseMap,(coord+.5)/256.).rg;
 return mix(r.x,r.y,f.z);
}`

// Orbital and local terrain share the same geographic surface shader.
// Cloud optical depth is evaluated along the actual view ray separately.
export const globeSurface=weatherField+`
float macroNoise(vec3 p){
 float r=0.,a=.5;
 for(int i=0;i<5;i++){r+=a*fieldNoise(p);p=p.yzx*2.08+17.6;a*=.5;}
 return r;
}
vec3 globe(vec3 n,vec3 eye,vec3 light,float id){
 vec3 p=n*4.;
 float ground=macroNoise(p+macroNoise(p*1.52)*1.3);
 float facet=macroNoise(p*3.8+3.*ground);
 float sun=dot(n,light);
 vec3 c;
 if(id<2.5){
  c=mix(vec3(.013,.036,.07),vec3(.071,.16,.19),ground);
  c+=pow(max(0.,dot(eye,reflect(-light,n))),65.)*vec3(.83,.78,.62);
 }else if(id<3.5){
  c=mix(vec3(.045,.12,.23),vec3(.71,.87,.98),smoothstep(.24,.74,ground));
  c+=vec3(.27,.32,.35)*smoothstep(.51,.68,facet);
  c*=.53+.47*smoothstep(.0,.04,abs(ground-.417));
 }else{
  c=mix(vec3(.098,.04,.016),vec3(.62,.27,.106),smoothstep(.14,.66,ground));
  c*=.66+.78*facet;
  c=mix(c,vec3(.84,.56,.33),smoothstep(.5,.8,ground)*smoothstep(.4,.69,facet));
 }
 return c*(${night}+1.23*pow(max(0.,sun),.82));
}`
