import {flume} from './flume'
import {envelope,celerity,nose,tail} from './breaker'
import samples from './gauges.json'
// NOAA NCTR laboratory benchmark. Test the envelope without using t=20
// amplitudes to tune the fitted widths. Fit pressure and motion nowhere.
const rms=(rows,fn)=>Math.sqrt(rows.reduce((e,[x,y])=>e+(fn(x)-y)**2,0)/rows.length)
const peak=rows=>rows.reduce((a,b)=>a[1]>b[1]?a:b)
function fit(rows,front){
 const [xc,h]=peak(rows)
 let width,error=Infinity
 for(let i=1;i<=700;i++){
  const w=i/100
  const side=rows.filter(([x])=>front?x<xc:x>xc)
  const err=rms(side,x=>h*envelope(xc-x,w/(front?nose:tail)))
  if(err<error){width=w;error=err}
 }
 return width
}
export function laboratory(){
 const model=flume(),scores=[]
 for(const t of [15,20,25,30]){
  const frame=model.run(t),rows=samples[t],[xc,h]=peak(rows)
  scores.push({t,n:rows.length,x:xc,h,simPeak:frame.height,simX:frame.x,
   rmse:rms(rows,frame.sample),profile:rms(rows,x=>h*envelope(xc-x))/h,
   oldProfile:rms(rows,x=>h*Math.exp(-((xc-x)**2)/(xc>x?1.04:1.04*1000/650)**2))/h})
 }
 const [a,b]=scores
 return {front:fit(samples[15],true),rear:fit(samples[15],false),
  speed:(a.x-b.x)/(b.t-a.t),calibratedSpeed:celerity,scores}
}
