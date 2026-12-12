import {reportable} from './sensors'
import {asset} from './assets'
import lines from './dialogue.json'
import {clamp} from './render'
import {voiceChain} from './voiceChain'
export function audio(){
 let s={volume:.54,music:.38,muted:false,ready:false,caption:'',level:0,failed:false}
 let ac,master,floor,motor,score,vbank,voice,ana,pan,until=0,started=false,take=0,lastNote=0,note=0,queue
 let wind,sea,roar,pulse,breath,low,texture,stepAt=0,beatAt=0,previous,touched,crashed
 let latch=0
 let meter=new Uint8Array(256)
 async function load(){
  s.failed=false
  for(let ext of ['webm','m4a']){
   try{
    let response=await fetch(asset('tars.'+ext))
    if(!response.ok)continue
    vbank=await ac.decodeAudioData(await response.arrayBuffer())
    s.ready=true
    if(queue&&performance.now()<until)s.say(queue,automatic)
    return
   }catch{}
  }
  s.failed=true
 }
 function gain(vol=0,parent=master){
  let g=ac.createGain();g.gain.value=vol;g.connect(parent);return g
 }
 function tone(f,g,w='sine'){
  let o=ac.createOscillator();o.frequency.value=f;o.type=w;o.connect(g);o.start();return o
 }
 function filter(freq,q,mode,parent){
  let node=ac.createBiquadFilter();node.type=mode;node.frequency.value=freq;node.Q.value=q;node.connect(parent);return node
 }
 function noise(type,f,q,g){
  let buffer=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=buffer.getChannelData(0)
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  let src=ac.createBufferSource();src.buffer=buffer;src.loop=true;src.connect(filter(f,q,type,g));src.start()
 }
 function start(){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context||started)return
  // Play through the iPhone ring/silent switch like a media app.
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  ac=new Context();started=true
  master=gain(s.muted?0:s.volume,ac.destination)
  floor=gain(.036);motor=gain(.001);score=gain(s.music)
  tone(47,floor);tone(48.4,floor);tone(83.2,gain(.008))
  noise('lowpass',150,.7,motor);tone(35,gain(.22,motor))
  wind=gain(0);sea=gain(0);roar=gain(0);pulse=gain(0);breath=gain(0);low=gain(0)
  noise('bandpass',485,.8,wind);noise('lowpass',118,.7,roar);noise('bandpass',2170,.52,sea)
  noise('bandpass',1030,1.9,breath);tone(48,low);tone(49.2,low)
  tone(69,pulse);tone(61,pulse)
  texture=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
  let samples=texture.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  ana=ac.createAnalyser();ana.fftSize=256;pan=ac.createStereoPanner()
  ana.connect(pan)
  let colour=voiceChain(ac);pan.connect(colour.input);colour.output.connect(master)
  load()
 }
 s.unlock=()=>{start();if(ac&&ac.state!=='running')ac.resume().catch(()=>{})}
 s.retry=()=>{s.unlock();if(!s.ready)load()}
 s.pause=flag=>{if(!ac)return;if(flag)ac.suspend();else ac.resume()}
 let automatic=false
 s.say=(k,auto=false)=>{
  automatic=auto
  if(!lines[k])return
  let line=lines[k],slice=line[1+take++%2]
  until=performance.now()+Math.max(2400,(slice[1]+.5)*1000)
  s.caption=line[0];queue=k
  if(!s.ready)return
  if(voice)voice.stop()
  voice=ac.createBufferSource();voice.buffer=vbank;voice.connect(ana)
  voice.start(0,slice[0],slice[1])
  if(k==='dock'||k==='win')s.clunk()
 }
 s.clunk=(x=0)=>{
  if(!ac)return
  let p=ac.createStereoPanner();p.pan.value=x;p.connect(master)
  let g=gain(.22,p),now=ac.currentTime
  for(let f of [73,129,310,978]){let o=tone(f,g,f===73?'triangle':'sine');o.frequency.exponentialRampToValueAtTime(f*.43,now+.22);o.stop(now+.31)}
  g.gain.exponentialRampToValueAtTime(.0001,now+.28)
 }
 // Short filtered transients for spray, snow crust, grit, hatches and impact.
 function burst(freq,level,duration,panX=0){
  let t=ac.currentTime,out=ac.createStereoPanner()
  out.pan.value=panX;out.connect(master)
  let env=gain(.0001,out),src=ac.createBufferSource();src.buffer=texture
  let f=filter(freq,.85,'lowpass',env)
  f.frequency.exponentialRampToValueAtTime(freq*.18,t+duration)
  src.connect(f);src.start(t,Math.random()*.32);src.stop(t+duration)
  env.gain.exponentialRampToValueAtTime(level,t+.021)
  env.gain.exponentialRampToValueAtTime(.0001,t+duration)
 }
 let powerState,hatchState,lastService
 function environment(s,t){
  if(previous!==s){previous=s;crashed=touched=false;stepAt=beatAt=0}
  const out=s?.out,wet=s?.id===2,strength=s?s.wind:0,hit=s?.impact||0
  const factor=s?(out?1:.45)*Math.exp(-hit*1.35):0
  let gust=.79+.08*Math.sin(t*.53)+.13*Math.sin(t*1.92)
  function level(bus,v){bus.gain.setTargetAtTime(v,t,.092)}
  level(wind,factor*(.073+.45*strength)*gust)
  level(roar,factor*(.29+1.24*strength**2+Math.min(s?.h||0,110)*.003))
  level(sea,factor*(wet?.044+.037*Math.sin(t*1.3)+strength*.22:.007+strength*.065))
  level(low,factor*(.008+.063*strength**2))
  level(breath,out?.046*Math.pow(.5+.5*Math.sin(t*(2+strength*2)),2):0)
  if(!s||hit>=3)return
  if(s.pulses&&s.lastPulse!==s.pulses){
   s.lastPulse=s.pulses
   for(const pan of [-.6,.6])burst(5360,.55,.18+.57*s.vent,pan)
   burst(230,.67,.22)
  }
  if(s.attempts&&s.lastIgnition!==s.attempts){
   s.lastIgnition=s.attempts;burst(1800,.6,.16);burst(177,.49,.42)
  }
  if(lastService!==s.flood){
   lastService=s.flood
   if(s.flood==='riding'){burst(139,.91,2.4);burst(2480,.36,1.7)}
   if(s.flood==='draining'){burst(218,.86,.27);burst(720,.55,2)}
   
   if(s.flood==='starting'){burst(164,1,1.86);burst(690,.64,1)}
  }
  if(s.touch>=0&&!touched){touched=true;burst(157,.98,1.3);burst(wet?2400:860,.44,1.53)}
  if(s.landEvent&&out){s.landEvent=0;burst(wet?2400:440,.62,.36);burst(165,.72,.24)}
  if(s.pace>stepAt&&out&&!s.jumpHeight&&s.move>.1){
   stepAt=s.pace+.91
   burst(s.inPassage?1090:wet?3540:s.id===3?2150:1380,.29,s.inPassage?.16:wet?.52:.29,Math.sin(s.pace*3)*.4)
   burst(216,.69,.32)
  }
  if(s.left>0&&s.left<40&&t>beatAt&&!hit&&s.h<58){
   beatAt=t+.4+Math.max(0,s.left)*.012
   for(let at of [t,t+.124]){
    pulse.gain.setValueAtTime(.001,at);pulse.gain.linearRampToValueAtTime(.089,at+.025)
    pulse.gain.exponentialRampToValueAtTime(.0001,at+.12)
   }
   if(s.left<16){
    let gate=gain(.0001),o=tone(874,gate)
    gate.gain.linearRampToValueAtTime(.043,t+.009)
    gate.gain.exponentialRampToValueAtTime(.0001,t+.145);o.stop(t+.16)
   }
  }
  if(hit&&!crashed){crashed=true;burst(3500,.8,.82);burst(290,2.1,1.59)}
 }
 // Original slow organ ostinato, with slowly detuned partials
 function play(m,d,v){
  let now=ac.currentTime,f=440*2**((m-69)/12)
  for(let [k,intensity] of [[1,1],[1.002,.63],[2,.29],[3,.08]]){
   let g=gain(.00001,score),o=tone(f*k,g)
   g.gain.linearRampToValueAtTime(v*intensity,now+d*.18)
   g.gain.exponentialRampToValueAtTime(.0001,now+d);o.stop(now+d+.1)
  }
 }
 let impactEvent=null
 s.update=(g,panX=0)=>{
  if(automatic&&queue&&!reportable(g,queue)){
   queue=null;until=0;s.caption='';if(voice){voice.stop();voice=null}
  }
  if(performance.now()>until)s.caption=''
  if(!ac)return
  let t=ac.currentTime
  const lastImpact=g.damage?.at(-1)
  if(lastImpact&&lastImpact!==impactEvent&&g.t-lastImpact.t<1){
   impactEvent=lastImpact
   // Contact sound conducted by the hull, followed by pressure loss.
   burst(122,1.6,.65);burst(806,.48,.19)
   if(g.eva)burst(2040,.7,1.4)
  }
  environment(g.surface,t)
  if(powerState!==g.engine){
   powerState=g.engine
   if(powerState==='start'){burst(580,.19,1.56);burst(98,.49,2.8)}
   if(powerState==='stop'){burst(176,.22,1.38);burst(1400,.071,1.1)}
  }
  const hatch=g.surface?.hatch
  const stage=hatch>0&&hatch<1?1:hatch===1?2:0
  if(stage!==hatchState&&g.surface?.out){
   burst(stage===1?580:142,.29,stage===1?1.84:.44)
   s.clunk(.23)
  }
  hatchState=stage
  if(g.entry){
   const v=g.entry.heat
   wind.gain.setTargetAtTime(v*.43,t,.15)
   roar.gain.setTargetAtTime(v*.66,t,.13)
   low.gain.setTargetAtTime(v*.044,t,.1)
  }
  const next=g.seal?1+Math.min(6,Math.floor(g.seal*2))+(g.seal>=6?1:0)+(g.seal>=8?1:0):0
  if(next!==latch&&next){
   if(next===9)burst(2350,.12,1.5)
   else {burst(next===8?125:480,.34,.3);s.clunk(next%2?.42:-.42)}
  }
  latch=next
  master.gain.setTargetAtTime(s.muted?0:s.volume,t,.04)
  motor.gain.setTargetAtTime((g.view===1||g.surface)?g.spool*.011+Math.max(Math.abs(g.thrust),g.liftPower)*.64:0,t,.15)

  score.gain.setTargetAtTime((g.surface?.impact?0:g.surface?.32:1)*s.music*(s.caption?.2:1),t,.19)
  pan.pan.setTargetAtTime(clamp(panX,-1,1)*.68,t,.06)
  ana.getByteTimeDomainData(meter);s.level=meter.reduce((p,v)=>p+Math.abs(v-128),0)/2304
  if(t>lastNote){
   let chords=[[38,45,57,62,64,69],[34,41,53,62,65,69],[41,48,57,60,67,72],[36,43,55,60,62,67],[31,38,53,58,62,69],[34,41,57,60,65,70],[38,45,53,57,64,69],[33,40,52,59,64,69]]
   let ch=chords[Math.floor(note/8)%8]
   if(note%8===0){play(ch[0],10,.12);play(ch[1],11,.052);play(ch[3],8,.032)}
   play(ch[[2,4,3,5,4,2,3,4][note%8]],4.8,.047)
   lastNote=t+.86;note++
  }
 }
 return s
}
