import {reportable} from './sensors'
import {asset} from './assets'
import lines from './dialogue.json'
import {toneOf,pick as pickLine} from './lines'
import {clamp} from './render'
import {voiceChain} from './voiceChain'
import {createScore} from './score'
import {crewSounds} from './footsteps'
import {airLoad,nearSurface} from './atmosphere'
export function audio(){
 const s={volume:.54,music:.38,musicCredit:'',muted:false,ready:false,caption:'',level:0,failed:false,
  get captionKey(){return this.caption?queue:null}}
 let ac,master,floor,motor,score,voice,ana,pan,until=0,started=false,queue,chosen,token=0
 let wind,sea,roar,pulse,breath,low,texture,beatAt=0,previous,touched,crashed
 let latch=0,playStep
 let meter=new Uint8Array(256)
 // Voice clips: one small file per line, decoded on demand into a small LRU. Warnings are fetched at audio start.
 const URGENT=['warn','spinHigh','deep','isco','noreturn','fall','stress','fast','fail','backnow','wave','missed','hotentry','dockCountdown']
 const CACHE=40
 let voiceTone=toneOf(),ext=globalThis.gargantuaFiles?['m4a','webm']:['webm','m4a'],clips=new Map(),inflight=new Map(),pinned=new Set()
 const report=(k,id)=>pickLine(lines[k],voiceTone,id)
 function remember(id,buffer){
  clips.delete(id);clips.set(id,buffer)
  for(const old of clips.keys()){
   if(clips.size<=CACHE+pinned.size)break
   if(!pinned.has(old))clips.delete(old)
  }
 }
 function clip(id){
  if(clips.has(id)){const b=clips.get(id);clips.delete(id);clips.set(id,b);return Promise.resolve(b)}
  if(inflight.has(id))return inflight.get(id)
  const job=(async()=>{
   for(const e of ext){
    try{
     const response=await fetch(asset('voice/'+id+'.'+e))
     if(!response.ok)continue
     const buffer=await ac.decodeAudioData(await response.arrayBuffer())
     if(ext[0]!==e)ext=[e,...ext.filter(x=>x!==e)]
     remember(id,buffer);s.failed=false
     return buffer
    }catch{}
   }
   s.failed=true
   throw new Error('voice '+id)
  })()
  inflight.set(id,job)
  const done=()=>inflight.delete(id)
  job.then(done,done)
  return job
 }
 function prefetch(){
  if(!ac)return
  pinned=new Set()
  const ids=[]
  for(const k of URGENT){const e=report(k);if(e){ids.push(e.id);pinned.add(e.id)}}
  let i=0
  const worker=async()=>{while(i<ids.length){try{await clip(ids[i++])}catch{}}}
  for(let n=0;n<3;n++)worker()
 }
 function settle(){
  const was=s.ready
  s.ready=!!ac&&ac.state==='running'
  if(s.ready&&!was)play()
 }
 // Play the chosen line if it is still wanted.
 function play(){
  if(!chosen||!s.ready||performance.now()>=until)return
  const mine=++token,line=chosen
  clip(line.id).then(buffer=>{
   if(mine!==token||!ac||performance.now()>=until)return
   if(voice)voice.stop()
   voice=ac.createBufferSource();voice.buffer=buffer;voice.connect(ana)
   // Duration is in source seconds. Cut transfer and boost reports in
   // the quiet gap after their first sentence, in either audio format.
   voice.start(0,line.start||0,line.dur)
   // Spoken once: an audio resume after a tab switch must not say it again.
   if(chosen===line)chosen=null
  },()=>{})
 }
 s.setTone=t=>{
  const next=toneOf(t)
  if(next.humor===voiceTone.humor&&next.honesty===voiceTone.honesty)return
  voiceTone=next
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
  playStep=crewSounds(ac,master)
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
  // Apply the original mono speaker response before the stereo pan.
  // The compressor must see the same input level anywhere in the cabin.
  const color=voiceChain(ac)
  ana.connect(color.input);color.output.connect(pan);pan.connect(master)
  ac.onstatechange=settle;settle();prefetch();loadMusic()
 }
 s.unlock=()=>{start();if(ac&&ac.state!=='running')ac.resume().then(settle,()=>{});else settle();if(cur&&!halted&&cur.el.paused)cur.el.play().catch(()=>{})}
 s.retry=()=>{s.unlock();if(s.failed){s.failed=false;prefetch()}}
 s.pause=flag=>{if(!ac)return;halted=!!flag;if(flag){ac.suspend();cur?.el.pause()}else{ac.resume();cur?.el.play().catch(()=>{})}}
 let automatic=false
 s.say=(k,auto=false,only)=>{
  const line=report(k,only)
  if(!line)return
  automatic=auto;chosen=line
  until=performance.now()+Math.max(2400,(line.dur+.5)*1000)
  s.caption=line.text;queue=k
  if(voice){voice.stop();voice=null}
  token++
  play()
 }
 s.clunk=(x=0)=>{
  if(!ac)return
  let p=ac.createStereoPanner();p.pan.value=x;p.connect(master)
  let g=gain(.22,p),now=ac.currentTime
  for(let f of [73,129,310,978]){let o=tone(f,g,f===73?'triangle':'sine');o.frequency.exponentialRampToValueAtTime(f*.43,now+.22);o.stop(now+.31)}
  g.gain.exponentialRampToValueAtTime(.0001,now+.28)
 }
 // Conducted vibration from the collar. A short strike excites several
 // fixed hull modes, followed by a smaller rebound inside the ratchet.
 function catchArm(index,weight=1){
  const out=ac.createStereoPanner()
  out.pan.value=Math.sin(index*Math.PI/3+.43)*.56;out.connect(master)
  const now=ac.currentTime,variation=1+.016*Math.sin(7*index)
  const strike=(delay,level)=>{
   const t=now+delay
   for(const [hz,amp,decay] of [[56,.14,.53],[103,.085,.29],[189,.05,.22],[428,.025,.13],[913,.009,.08]]){
    const env=gain(0,out),mode=ac.createOscillator()
    mode.frequency.value=hz*variation
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(amp*level,t+.004)
    env.gain.exponentialRampToValueAtTime(.00001,t+decay)
    mode.connect(env);mode.start(t);mode.stop(t+decay)
   }
   const env=gain(0,out),src=ac.createBufferSource()
   src.buffer=texture;src.connect(filter(1700*variation,1.3,'bandpass',env))
   env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.19*level,t+.002)
   env.gain.exponentialRampToValueAtTime(.00001,t+.084)
   src.start(t,.12*index);src.stop(t+.09)
  }
  strike(0,weight);strike(.043+.012*variation,.33*weight)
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
 function environment(s,t,near,load){
  if(previous!==s){previous=s;crashed=touched=false;beatAt=0}
  const out=s?.out,wet=s?.id===2,strength=s?s.wind:0,hit=s?.impact||0
  const factor=near*(out?1:.45)*Math.exp(-hit*1.35)
  let gust=.79+.08*Math.sin(t*.53)+.13*Math.sin(t*1.92)
  function level(bus,v){bus.gain.setTargetAtTime(v,t,.092)}
  level(wind,load*.43+factor*(.073+.45*strength)*gust)
  level(roar,load*.66+factor*(.29+1.24*strength**2+Math.min(s?.h||0,110)*.003))
  level(sea,factor*(wet?.044+.037*Math.sin(t*1.3)+strength*.22:.007+strength*.065))
  level(low,load*.044+factor*(.008+.063*strength**2))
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
 // The Web Audio score and local playlists share the same music gain and speech ducking.
 function startScore(){
  const schedule=createScore(ac,score)
  let timer
  function pump(){
   clearTimeout(timer)
   if(ac.state!=='running')return
   schedule()
   timer=setTimeout(pump,300)
  }
  ac.addEventListener('statechange',pump)
  document.addEventListener('visibilitychange',pump)
  pump()
 }
 // Local playlists stream one file at a time and crossfade into the next.
 let tracks=[],deck=[],cur,halted=false,bad=0,nextAt=0
 const FADE=2
 function pick(){
  if(!deck.length)deck=tracks.map((_,i)=>i).sort(()=>Math.random()-.5)
  return tracks[deck.pop()]
 }
 function fade(g,to,t){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(to,t+FADE)}
 function next(){
  if(!tracks.length||!ac)return
  let el=new Audio(),ext=el.canPlayType('audio/webm; codecs=opus')?'webm':'m4a'
  el.preload='auto';el.src=asset('music/'+pick().file+'.'+ext)
  let g=gain(0,score),src=ac.createMediaElementSource(el),old=cur,t=ac.currentTime
  src.connect(g);cur={el,g,src}
  el.onplaying=()=>{bad=0}
  let me=cur
  el.onerror=()=>{kill(me);if(++bad<=tracks.length*2)setTimeout(next,600)}
  el.onended=()=>kill(me)
  if(!halted)el.play().catch(()=>{})
  fade(g,1,t)
  if(old){fade(old.g,0,t);setTimeout(()=>kill(old),FADE*1000+200)}
  nextAt=0
 }
 function kill(d){
  if(!d||d.dead)return
  d.dead=true;d.el.pause();d.el.removeAttribute('src');d.el.load()
  try{d.src.disconnect();d.g.disconnect()}catch{}
 }
 async function loadMusic(){
  try{
   let response=await fetch(asset('music/tracks.json'))
   if(!response.ok){startScore();return}
   let data=await response.json()
   tracks=data.tracks||[];s.musicCredit=data.credit||''
   if(data.score==='original'){startScore();return}
   next()
  }catch{startScore()}
 }
 function musicTick(){
  if(!cur||halted||cur.dead)return
  let el=cur.el
  if(el.paused&&!el.ended&&el.readyState>0)el.play().catch(()=>{})
  if(el.duration>FADE*3&&el.currentTime>el.duration-FADE&&!nextAt){nextAt=1;next()}
 }
 let impactEvent=null,nextHullTone=0
 s.update=(g,panX=0)=>{
  // Consume only the latest contact across all physics steps this frame.
  // Pausing, unlocking audio or returning to the tab must never replay it.
  if(g.footfall){
   if(playStep&&g.walk&&!g.dead&&!s.muted&&s.volume&&!halted&&!document.hidden)playStep(g.footfall)
   g.footfall=null
  }
  if(automatic&&queue&&!reportable(g,queue)){
   chosen=queue=null;until=0;token++;s.caption='';if(voice){voice.stop();voice=null}
  }
  if(performance.now()>until)s.caption=''
  if(!ac)return
  let t=ac.currentTime
  if(g.alarm==='Hull damage'&&t>=nextHullTone&&!halted&&!s.muted){
   nextHullTone=t+1.6
   for(let i=0;i<4;i++){
    const start=t+i*.16,env=gain(0,master),pulse=ac.createOscillator()
    pulse.frequency.value=278;pulse.type='triangle';pulse.connect(env)
    env.gain.setValueAtTime(0,start)
    env.gain.linearRampToValueAtTime(.17,start+.006)
    env.gain.exponentialRampToValueAtTime(.0001,start+.11)
    pulse.start(start);pulse.stop(start+.12)
   }
  }
  const lastImpact=g.damage?.at(-1)
  if(lastImpact&&lastImpact!==impactEvent&&g.t-lastImpact.t<1){
   impactEvent=lastImpact
   // Contact sound conducted by the hull, followed by pressure loss.
   burst(122,1.6,.65);burst(806,.48,.19)
   if(g.eva)burst(2040,.7,1.4)
  }
  const near=nearSurface(g.surface)
  environment(g.surface,t,near,airLoad(g))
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
  // Follow the same six arm stops and seal travel as the station model.
  // Time compression can skip stops. Only sound the latest contact.
  const sec=g.seal
  if(sec>0){
   if(!latch){burst(104,.9,.76);catchArm(0,1.15)}
   const hook=Math.min(5,Math.floor((sec-.62)*2))
   if(hook>=0&&latch<.62+.5*hook)catchArm(hook,.74+.03*hook)
   if(latch<3.4&&sec>=3.4){burst(610,.18,2.9);burst(165,.34,3.2)}
   if(latch<6.6&&sec>=6.6){catchArm(6,1.48);burst(108,1,.81)}
   if(latch<8&&sec>=8)burst(1880,.105,2.6)
  }
  latch=sec
  master.gain.setTargetAtTime(s.muted?0:s.volume,t,.04)
  const power=Math.max(Math.abs(g.thrust),g.liftPower)
  motor.gain.setTargetAtTime(g.enduranceChase?power*.38:(g.view===1?1:near)*(g.spool*.011+power*.64),t,.15)

  score.gain.setTargetAtTime((g.surface?.impact?0:1-.68*near)*s.music*(s.caption?.45:1),t,.19)
  pan.pan.setTargetAtTime(clamp(panX,-1,1)*.68,t,.06)
  ana.getByteTimeDomainData(meter);s.level=meter.reduce((p,v)=>p+Math.abs(v-128),0)/2304
  musicTick()
 }
 return s
}
