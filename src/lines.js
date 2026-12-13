// TARS line selection. Each key maps to entries { id, text, tone, dur }. An untagged entry always fits; a tagged
// one fits when the humor letter (d below 50, else w) and, for two letters, the honesty letter (s below 50, else b) match.
export const toneOf=({humor=75,honesty=90}={})=>({humor:humor<50?'d':'w',honesty:honesty<50?'s':'b'})
export const fits=(entry,tone)=>{
 const t=entry.tone||''
 return !t||(t[0]===tone.humor&&(t.length<2||t[1]===tone.honesty))
}
export const eligible=(entries,tone)=>entries.filter(e=>fits(e,tone))
// Never the previous pick for this key while another entry fits.
export function pick(entries,tone,last,rand=Math.random){
 const all=eligible(entries,tone)
 if(!all.length)return null
 const rest=all.filter(e=>e.id!==last)
 const from=rest.length?rest:all
 return from[Math.min(from.length-1,Math.floor(rand()*from.length))]
}
// The Talk button walks every poke line and every talk line once in a fixed shuffled order, then repeats.
export function talkOrder(lines,rand=Math.random){
 const items=[]
 for(const k of Object.keys(lines)){
  if(/^poke\d+$/.test(k))items.push({key:k})
  else if(k==='talk')for(const e of lines[k])if(!e.tone)items.push({key:k,id:e.id})
 }
 for(let i=items.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 return items
}
// Setting an exact favourite value gets its own reply instead of the generic confirmation.
export const settingKey=(k,v)=>k==='humor'&&v===75?'humor75':k==='honesty'&&v===90?'honesty90':k
