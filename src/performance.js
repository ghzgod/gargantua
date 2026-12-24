// The existing "adaptive" preference means Auto, including in older saves.
export const profiles={adaptive:'Auto',economy:'Low',high:'High',ultra:'Ultra'}
export const frameRates=['auto','20','30','60','max']

// Density is a ceiling in device pixels per CSS pixel. Ray tracing and
// terrain have separate budgets so the controls always stay at native size.
const levels=[
 {label:'Reduced',density:.7, pixels:360000, sky:.34,ground:.6},
 {label:'Low',    density:1,  pixels:720000, sky:.46,ground:.72},
 {label:'Medium', density:1.4,pixels:1450000,sky:.68,ground:.82},
 {label:'High',   density:2,  pixels:3400000,sky:.95,ground:1},
 {label:'Ultra',  density:Infinity,pixels:3840*2160,sky:1,ground:1}
]

export class FlightPerformance{
 constructor(mobile,constrained){
  this.constrained=constrained
  this.configure({mobile})
 }
 configure({mobile=this.mobile,profile=this.profile,frameRate=this.frameRate}){
  if(!Object.keys(profiles).includes(profile))profile='adaptive'
  if(!frameRates.includes(frameRate))frameRate='auto'
  const layoutChanged=mobile!==this.mobile
  this.mobile=mobile
  this.ceiling=mobile?1:this.constrained?2:3
  this.normalRate=mobile||this.constrained?30:60
  // Changing one setting leaves any adjustments to the other intact.
  if(layoutChanged||this.profile!==profile)this.level=({economy:1,high:3,ultra:4})[profile]??this.ceiling
  if(layoutChanged||this.frameRate!==frameRate)this.fps=frameRate==='auto'?this.normalRate:frameRate==='max'?0:Number(frameRate)
  this.profile=profile
  this.frameRate=frameRate
  this.resetTiming()
 }
 get quality(){return levels[this.level]}
 get low(){return this.level<=1}
 get ultra(){return this.profile==='ultra'}
 dimensions(width,height,dpr,limit){
  const {density,pixels}=this.quality
  const budget=this.constrained?Math.min(pixels,2560*1440):pixels
  const ratio=Math.min(dpr,density,Math.sqrt(budget/(width*height)),limit/Math.max(width,height))
  return [width,height].map(n=>Math.max(1,Math.round(n*ratio)))
 }
 resetTiming(){
  this.next=null
  this.start=null
  this.frames=this.work=this.good=this.callbacks=this.skipped=0
 }
 // Advance a deadline, not a frame counter. This also paces a 30 fps
 // target on displays whose refresh rate is not a multiple of 30.
 due(now){
  this.callbacks++
  if(!this.fps)return true
  if(this.next!==null&&now<this.next-1)return false
  const interval=1000/this.fps
  if(this.next===null||now-this.next>=interval)this.next=now
  this.next+=interval
  return true
 }
 // Measure delivered frames and main-thread work, excluding time spent
 // waiting for the frame cap. Recover more slowly than we shed work.
 observe(now,work){
  if(this.profile!=='adaptive'&&this.frameRate!=='auto')return
  if(this.start===null){this.start=now;this.callbacks=this.skipped=0;return}
  this.frames++
  this.work+=work
  const elapsed=now-this.start
  if(elapsed<1800)return
  const target=this.fps||60
  // The sky can skip a submission even when the CPU keeps up.
  const delivered=(this.frames-this.skipped)*1000/(elapsed*target)
  const busy=this.work*target/(this.frames*1000)
  const refresh=this.callbacks*1000/elapsed
  this.start=now
  this.work=this.frames=this.callbacks=this.skipped=0
  const graphics=this.profile==='adaptive',pace=this.frameRate==='auto'
  if(delivered<.84||busy>.85){
   this.good=0
   if(graphics&&this.level>0)this.level--
   else if(pace&&this.fps>20)this.fps=this.fps===60?30:20
   else return
  }else{
   // A slow display may deliver every capped frame but still have no
   // headroom for the next cap. Count skipped animation callbacks too.
   const nextRate=pace&&this.fps<this.normalRate?(this.fps===20?30:60):target
   const room=nextRate===target||refresh>=nextRate*.94&&busy*nextRate/target<.8
   this.good=delivered>=.95&&busy<.6&&room?this.good+1:0
   if(this.good<4)return
   this.good=0
   if(nextRate!==target)this.fps=nextRate
   else if(graphics&&this.level<this.ceiling)this.level++
   else return
  }
  this.next=null
 }
}
