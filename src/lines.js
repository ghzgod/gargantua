// Each arrival recording names the world before offering to land.
export const arrivalCalls={2:'arriveMiller',3:'arriveMann',4:'arriveEdmunds'}
// TARS line selection. Each key maps to entries { id, text, tone, dur }. An untagged entry always fits; a tagged
// one fits when the humor letter (d below 50, else w) and, for two letters, the honesty letter (s below 50, else b) match.
export const toneOf=({humor=75,honesty=90}={})=>({humor:humor<50?'d':'w',honesty:honesty<50?'s':'b'})
export const fits=(entry,tone)=>{
 const t=entry.tone||''
 return !t||(t[0]===tone.humor&&(t.length<2||t[1]===tone.honesty))
}
// Prefer the matching radio variant. Each report ends with a neutral fallback.
export function pick(entries,tone,id){
 return entries?.find(e=>id?e.id===id:fits(e,tone))
}
// Only direct requests advance the briefing, independently of flight events.
export function talkOrder(lines){
 return [{key:'ready'},{key:'help'},{key:'guide'},...lines.talk.map(({id})=>({key:'talk',id}))]
}
