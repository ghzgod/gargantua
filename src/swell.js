import {clamp} from './render'
// Phase is derived from mission time even when terrain is unloaded.
import {speed,spacing,lead,period,nominalHeight,depthScale,envelope,spill} from './breaker'
export {speed,spacing}
export const front=s=>s.waveFront
export const windStrength=s=>s.flood==='riding'?1:s.id!==2?.12:clamp(1-s.left/78,0,1)*clamp((s.left+34)/22,0,1)
export function forecastHazard(id,t,z=0){
 const until=(offset,period,tail)=>((offset-t+tail)%period+period)%period-tail
 if(id===2)return until(120+z/speed,period,0)
 return Infinity
}
export function weather(g,s){
 const eta=forecastHazard(s.id,g.t,s.shipZ)
 s.weatherTime=g.t%62831.853071795864
 if(s.id===2){
  // Use world phase, independent of observer, time warp and landing time.
  const centre=speed*((g.t-120)%period)-lead
  s.waveFront=centre+spacing*Math.round((s.shipZ-centre)/spacing)
 }
 if(eta>s.left+60)s.warning=0
 s.left=eta
}
// Superimposed gravity waves, using the same k and finite-depth dispersion
// relation on the CPU and GPU. Short waves travel at different phase speeds.
import {gravity} from './gravity'
const waves=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]]
 .map(([length,a,h],i)=>{
  const k=2*Math.PI/length
  return [k*Math.sin(a),k*Math.cos(a),Math.sqrt(gravity[2]*k*Math.tanh(k*.46)),h,i*2.39]
 })
export const windSea=waves.map(([kx,kz,w,h,phi])=>
 'height+='+h.toFixed(5)+'*sin(dot(p,vec2('+kx.toFixed(7)+','+kz.toFixed(7)+'))-t*'+w.toFixed(7)+'+'+phi.toFixed(4)+');').join('\n')
export function water(s,x,z){
 const t=s.weatherTime??s.t
 const offset=front(s)+32*Math.sin(.002*x+.062*t)+4*Math.sin(.009*x-.094*t)+.48*Math.sin(.044*x+.28*t)
 const q=z-offset-spacing*Math.round((z-offset)/spacing)
 const h=nominalHeight+31*Math.sin(x*.0021+t*.055)+6*Math.sin(x*.009-t*.06)+.72*Math.sin(x*.042+t*.25)
 let height=h*envelope(q,depthScale)*spill(z-q)
 for(const [kx,kz,wave,h,phase] of waves)height+=h*Math.sin(kx*x+kz*z-t*wave+phase)
 return height
}
export function floatHull(g,s,dt){
 const x=s.shipX,z=s.shipZ,a=s.yaw
 const sn=Math.sin(a),cs=Math.cos(a)
 const bow=water(s,x-7*sn,z-7*cs),stern=water(s,x+7*sn,z+7*cs)
 const port=water(s,x-4*cs,z+4*sn),starboard=water(s,x+4*cs,z-4*sn)
 const mid=water(s,x,z),height=(bow+stern+port+starboard+mid*2)/6
 s.swell=height
 const severity=clamp(height/85,0,1)
 if(s.phase!=='landed'&&mid>s.h+1){
  s.phase='landed';s.free=s.guided=s.manualLift=false;s.hold=null;s.h=s.sink=0;s.heave=mid
 }
 if(s.phase!=='landed')return
 if(height>.86&&s.flood!=='riding'){
  s.launchQueued=false;g.engine='off';g.spool=s.spool=g.thrust=g.liftPower=0
  s.flood='riding';s.water=1;s.passes++;s.charge=1;s.vent=0;s.spark=0
  s.runout=0;s.crest=0;s.peakSpeed=0;s.sliding=false
  g.message('Intakes flooded · Ignition locked',4)
 }
 // Estimate the tangent plane from the four outer contact probes.
 const along=(stern-bow)/14,across=(starboard-port)/8
 const dx=cs*across+sn*along,dz=cs*along-sn*across
 const norm=1+dx*dx+dz*dz
 // Project gravity onto that plane. Drag increases with relative speed
 // and submerged area. A planing hull sheds drag on the descending face.
 // On the steep face the surge accelerates the flooded hull. As it
 // planes, less hull is submerged and the tangential drag drops sharply.
 // Integrate momentum in world space, independently of the moving front.
 const high=clamp((height-850)/350,0,1)
 const flow=speed*severity*(.31+1.02*high*high*(3-2*high))
 const downhill=s.sliding&&dz<0
 const slip=Math.hypot(s.vx,s.vz-flow)
 const drag=downhill?.009+.00026*slip:.036+.009*slip
 const factor=(1-severity)*.92+severity*drag
 s.vx+=dt*(-gravity[2]*dx/norm*severity-s.vx*factor)
 s.vz+=dt*(-gravity[2]*dz/norm*severity+(flow-s.vz)*factor)
 if(height>650&&s.vz>speed&&dz<0)s.sliding=true
 // A submerged stern acts as a skeg. Turn the hull into the direction
 // of travel under hydrodynamic torque, with angular inertia and damping.
 const heading=Math.atan2(-s.vx,-s.vz)
 const slipAngle=Math.atan2(Math.sin(heading-s.yaw),Math.cos(heading-s.yaw))
 const authority=severity*clamp((Math.hypot(s.vx,s.vz)-10)/25,0,1)
 s.yawRate+=(clamp(slipAngle*.64,-.25,.25)*authority-s.yawRate)*(1-Math.exp(-dt*1.7))
 s.yaw+=dt*s.yawRate
 s.shipZ+=dt*s.vz;s.shipX+=dt*s.vx
 const rising=(height-(s.lastLevel??height))/dt
 s.lastLevel=height
 s.heaveRate+=dt*(64*(height-s.heave)+12*(rising-s.heaveRate))
 s.heave=Math.max(mid-.16,s.heave+s.heaveRate*dt)
 s.pitchRate+=dt*(22*(-Math.atan(along)-s.pitch)-7*s.pitchRate)
 s.rollRate+=dt*(16*(Math.atan(across/Math.hypot(1,along))-s.bank)-5*s.rollRate)
 s.pitch+=dt*s.pitchRate;s.bank+=dt*s.rollRate
 if(s.flood==='riding'){
  g.thrust=g.liftPower=g.spool=0;g.engine='off';s.launchQueued=false
  s.free=s.guided=s.manualLift=false;s.hold=null
  s.crest=Math.max(s.crest,height)
  s.surfing=(s.sliding||dz>0)&&s.crest>height+1
  s.surfSpeed=Math.hypot(s.vx,s.vz,rising)
  if(s.surfing){
   s.runout+=dt*Math.hypot(s.vx,s.vz)
   s.peakSpeed=Math.max(s.peakSpeed,s.surfSpeed)
  }
  if(height<.42&&(s.sliding||front(s)>s.shipZ||spill(front(s))<.0004)){
   s.flood='drain';s.surfing=false;g.message('Open the drains to clear the engines',5)
  }
 }
 // Free water drains under gravity, trapped liquid needs pressure pulses.
 s.vent=Math.max(0,(s.vent||0)-dt*1.6)
 s.spark=Math.max(0,(s.spark||0)-dt*3.1)
 if(s.flood==='draining'){
  s.water=Math.max(.31,s.water-dt*(.033+.076*s.water))
  if(s.water<=.31)s.flood='purge'
 }else if(s.flood==='purge'||s.flood==='ignite'){
  s.charge=Math.min(1,s.charge+dt*.32)
 }else if(s.flood==='starting'){
  s.spool=g.spool
  if(g.engine==='ready'){s.flood='ready';g.message('Engines online · Hold Space for lift')}
 }
}
// The keyboard, touch controls and the valve all use the same interlocks.
export function recoveryAction(g){
 const s=g.surface
 if(!s||s.phase!=='landed'||s.impact||s.out||s.hatch||g.dead||(g.aboardWalk&&!s.recovering))return null
 if(s.flood==='drain')return 'drain'
 if(s.flood==='purge'&&s.vent<=.05&&s.charge>.24&&s.water>0&&g.fuel>=.75)return 'purge'
 if(s.flood==='ignite'&&!s.water&&s.vent<=0&&s.charge>=.78&&g.fuel>0)return 'ignite'
 return null
}
export function service(g,s,k){
 if(!k||k!==recoveryAction(g))return
 if(k==='drain')s.flood='draining'
 else if(k==='purge'){
  if(s.vent>.05){g.message('Valve cycling',.45);return}
  if(g.fuel<.75){g.message('Insufficient propellant');return}
  // Short cycling costs gas but delivers a weaker, often ineffective pulse.
  g.fuel-=.75
  s.vent=.32+.68*s.charge;s.pulses=(s.pulses||0)+1
  const cleared=Math.max(0,s.charge-.24)*(.105+.17*s.water)
  s.charge=0
  s.water=Math.max(0,s.water-cleared)
  if(!s.water)s.flood='ignite'
  else g.message(cleared<.026?'Weak pulse · Let pressure rebuild':'Water expelled · Recharging',1.25)
 }else if(k==='ignite'){
  s.spark=1;s.attempts=(s.attempts||0)+1
  if(s.charge<.78||s.vent>0){g.message('Ignition failed · Wait for pressure',1.3);return}
  if(!g.fuel){g.message('Fuel exhausted');return}
  s.flood='starting';g.engine='start'
 }
}
