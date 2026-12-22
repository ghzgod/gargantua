// Bake the sole, floor and early reflections into one short mono sample.
// Only the one-shot source is new on a step. Both stereo positions persist.
const rate=24000
export function crewSounds(ac,master){
 const feet=[-.16,.16].map(x=>{
  const pan=ac.createStereoPanner()
  pan.pan.value=x;pan.connect(master)
  return {pan,clips:new Map()}
 })
 function sample(foot,kind){
  if(!foot.clips.has(kind))foot.clips.set(kind,contact(ac,kind))
  return foot.clips.get(kind)
 }
 // Warm the synthesis loop after audio unlock, before the crew leaves a seat.
 const warm=()=>sample(feet[0],'cabin')
 if(globalThis.requestIdleCallback)globalThis.requestIdleCallback(warm)
 else warm()
 let side=0,next=0
 return kind=>{
  const t=ac.currentTime
  if(t<next||ac.state!=='running')return
  const foot=feet[side]
  side=1-side
  const src=ac.createBufferSource()
  src.buffer=sample(foot,kind)
  src.playbackRate.value=.965+Math.random()*.07
  src.connect(foot.pan);src.start()
  next=t+.14
 }
}

function contact(ac,kind){
 const rung=kind==='grip'||kind==='up'||kind==='down'
 const cabin=kind==='cabin'||kind==='rush'
 const run=kind==='run'||kind==='rush',land=kind==='land'
 const buffer=ac.createBuffer(1,rate*.36,rate),data=buffer.getChannelData(0)
 const pitch=.974+Math.random()*.052
 // A soft heel excites the deck at low frequencies. A steel rail has a
 // shorter, brighter attack and several independently ringing overtones.
 const modes=rung?[[173,.12,.038],[512,.08,.056],[1241,.044,.035],[3067,.016,.026]]
  :cabin?[[104,.16,.036],[183,.09,.024],[372,.048,.019]]
  :[[76,.17,.053],[141,.095,.037],[296,.06,.025],[721,.018,.042]]
 function strike(delay,weight,brightness){
  const start=Math.round(delay*rate),end=Math.min(start+rate*.24,data.length)
  for(const [hz,level,decay] of modes){
   const w=2*Math.PI*hz*pitch/rate,d=Math.exp(-1/(rate*decay))
   const a=2*d*Math.cos(w),b=d*d
   let last=0,prev=-Math.sin(w)*level*weight
   for(let i=start;i<end;i++){
    const value=a*last-b*prev
    data[i]+=value*Math.min(1,(i-start)/42)
    prev=last;last=value
   }
  }
  // Band-limited grit and the longer brush as the boot rolls to the toe.
  let low=0,high=0,amp=weight*brightness
  const fade=Math.exp(-1/(rate*(rung?.012:.023)))
  for(let i=start;i<end;i++){
   high+=(Math.random()*2-1-high)*(rung?.78:.48)
   low+=(high-low)*.13
   data[i]+=(high-low)*amp*Math.min(1,(i-start)/16)
   amp*=fade
  }
 }
 if(kind==='gravel'||kind==='ice'||kind==='water'){
  const water=kind==='water',ice=kind==='ice'
  // Multiple independently timed contacts as the sole rolls through loose material.
  strike(0,water?.19:.45,.48)
  for(let n=0;n<(water?52:32);n++){
   const start=Math.floor(rate*Math.random()**1.6*.16)
   const decay=water?.043:ice?.009:.016
   let amp=(water?.105:ice?.22:.18)*Math.random(),low=0
   const fade=Math.exp(-1/(rate*decay))
   for(let j=start;j<data.length&&amp>.0002;j++){
    low+=((Math.random()*2-1)-low)*(ice?.94:water?.34:.61)
    data[j]+=amp*low
    amp*=fade
   }
  }
 }else if(rung){
  strike(0,kind==='grip'?.59:kind==='up'?.8:1.04,.39)
  strike(kind==='up'?.112:.084,.31,.52)
 }else{
  const weight=land?1.54:run?1.16:cabin?.74:.91
  strike(0,weight,run?.41:.31)
  strike((land?.032:run?.048:.075)+Math.random()*.012,weight*(land?.79:.46),.48)
 }
 for(let i=0;i<data.length;i++){
  if(i>=431)data[i]+=data[i-431]*.13
  if(i>=751)data[i]-=data[i-751]*.085
  data[i]*=Math.min(1,(data.length-1-i)/480)
 }
 return buffer
}
