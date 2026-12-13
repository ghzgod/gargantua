// Four 16-bar movements in D minor. Each voicing lasts two bars.
// The first note is the bass, the next four are the organ from low to high.
const chords={
 d:[38,53,57,60,64], bb:[34,53,57,60,62], f:[41,52,57,60,67], c:[36,52,55,62,69],
 g:[43,53,58,62,69], fa:[33,53,57,60,64], e:[40,55,58,62,65], a:[33,52,55,61,64],
 df:[41,50,57,60,64], b:[34,53,57,62,64], am:[33,52,55,60,64], cg:[43,52,60,62,67]
}
const progression=[
 ['d','bb','fa','c','g','df','b','a'],
 ['bb','c','am','d','g','cg','f','fa'],
 ['g','bb','d','c','g','df','e','a'],
 ['d','fa','bb','cg','df','g','bb','a']
]
// Pairs of eighth-note position and voicing index. Upper notes chime one octave above the organ.
const figures=[
 [[0,2],[3,4],[5,3],[8,2],[10,1],[13,3]],
 [[0,3],[2,1],[4,2],[7,4],[9,3],[12,1],[14,2]],
 [[0,1],[2,2],[3,3],[5,4],[8,3],[9,2],[11,4],[14,3]],
 [[0,2],[3,4],[5,3],[9,1],[12,2]]
]
// A quiet answering voice above the repeated figure, entering on the second bar.
const replies=[
 [76,72,69,67,70,69,65,64],
 [74,76,79,81,77,76,72,67],
 [81,77,76,79,77,72,70,73],
 [74,72,69,67,64,65,62,61]
]
const beat=60/76,step=beat/2
const hz=n=>440*2**((n-69)/12)

// Schedule against the audio clock so neither a slow frame nor a paused game changes the tempo.
export function createScore(ac,output){
 function gain(parent,level){
  const g=ac.createGain()
  g.gain.value=level;g.connect(parent)
  return g
 }
 function filter(parent,type,hz,q=.55){
  const f=ac.createBiquadFilter()
  f.type=type;f.frequency.value=hz;f.Q.value=q;f.connect(parent)
  return f
 }
 function pan(parent,x){
  const p=ac.createStereoPanner()
  p.pan.value=x;p.connect(parent)
  return p
 }
 // Soft tape saturation followed by a rolled-off top end.
 const tape=ac.createWaveShaper()
 tape.curve=Float32Array.from({length:2049},(_,i)=>.91*Math.tanh(1.6*(i/1024-1)))
 tape.connect(filter(output,'lowpass',8000))
 const room=gain(tape,1)
 for(const [time,side] of [[.75,-.56],[1.25,.56]]){
  const delay=ac.createDelay(1.1)
  delay.delayTime.value=time*beat
  const tail=filter(pan(tape,side),'lowpass',2400)
  room.connect(delay);delay.connect(gain(tail,.18))
  delay.connect(filter(gain(delay,.29),'lowpass',1900))
 }
 const keys=filter(room,'lowpass',2900),organ=filter(room,'lowpass',1450)
 const bass=filter(tape,'lowpass',410),hat=filter(tape,'highpass',5400)
 const snare=filter(tape,'bandpass',1650,.8),clock=filter(room,'bandpass',3300,1.9)
 const wave=partials=>ac.createPeriodicWave(new Float32Array(partials.length),Float32Array.from(partials))
 const pipe=wave([0,1,.46,.12,.17,.028,.05]),felt=wave([0,1,.36,.15,.035,.02]),round=wave([0,1,.21,.08])
 const noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1

 function envelope(parent,t,level,attack,length,hold=0){
  const g=gain(parent,0),v=g.gain
  v.setValueAtTime(0,t);v.linearRampToValueAtTime(level,t+attack)
  if(hold)v.linearRampToValueAtTime(level*.72,t+attack+hold)
  v.exponentialRampToValueAtTime(.00001,t+length)
  return g
 }
 function note(parent,t,n,timbre,level,attack,length,hold=0,cents=0){
  const o=ac.createOscillator()
  o.setPeriodicWave(timbre);o.frequency.value=hz(n);o.detune.value=cents
  o.connect(envelope(parent,t,level,attack,length,hold))
  o.start(t);o.stop(t+length)
 }
 function brush(parent,t,level,length){
  const source=ac.createBufferSource()
  source.buffer=noise;source.connect(envelope(parent,t,level,.002,length))
  source.start(t,Math.random()*.5,length)
 }
 function kick(t,level){
  const o=ac.createOscillator()
  o.frequency.setValueAtTime(131,t);o.frequency.exponentialRampToValueAtTime(49,t+.072)
  o.frequency.exponentialRampToValueAtTime(41,t+.37)
  o.connect(envelope(tape,t,level,.005,.48,.032))
  o.start(t);o.stop(t+.48)
 }
 function piano(t,pitch,volume,length){
  note(pan(keys,(pitch-72)*.024),t,pitch,felt,volume,.009,length)
  // The hammer attack dies away faster than the string.
  note(keys,t,pitch+12,felt,volume*.21,.003,.19,0,3)
  brush(clock,t,.013,.043)
 }
 function arrange(index,t){
  const i=index%16,phrase=Math.floor(index/16)%32,movement=Math.floor(phrase/8),bar=phrase%8
  const chord=chords[progression[movement][bar]],root=chord[0]
  const swing=i%2?.044:0
  if(!i){
   const swell=[.05,.057,.068,.046][movement]
   for(let j=1;j<=4;j++){
    const side=j%2?.34:-.34
    note(pan(organ,side),t,chord[j],pipe,swell,index?1.7:.49,beat*11,beat*4,-3)
    note(pan(organ,-side),t,chord[j],pipe,swell*.65,2.1,beat*11,beat*3.6,4)
   }
  }
  const entry=figures[movement].find(([when])=>when===i)
  if(entry)piano(t+swing*.44,chord[entry[1]]+12,i===0?.139:i===5?.092:.111,beat*3.5)
  if(i===8&&phrase>0)piano(t+.012,replies[movement][bar],.083,beat*5)
  if(i===0||i===8)note(bass,t,root,round,i?.146:.18,.053,beat*4.6,beat*2.5)
  if(i===14&&(movement===1||movement===2))note(bass,t,root+12,round,.081,.02,beat*1.35)
  if(i%2===0)brush(pan(clock,i%4?.32:-.32),t,.049,.051)
  if(phrase>=30||phrase===16)return
  if(i===0||i===8)kick(t,i?.24:.31)
  if((i===11&&bar%2)||(i===6&&movement===2))kick(t+swing,.17)
  if(i%8===4){
   brush(snare,t+.024,.15,.27)
   note(tape,t+.024,54,round,.069,.004,.17)
  }
  if(phrase||i>=4){
   brush(pan(hat,i%2?.25:-.23),t+swing,i%2?.048:.028,i%4===3?.16:.085)
   if(i===15&&bar%2)brush(hat,t+step*.59,.022,.063)
  }
 }
 let index=0,origin=ac.currentTime+.045
 return function schedule(now=ac.currentTime){
  // Skip missed notes after background throttling. Never replay a backlog.
  index=Math.max(index,Math.ceil((now-origin)/step))
  while(origin+index*step<now+1.6){
   arrange(index,origin+index*step)
   index++
  }
 }
}
