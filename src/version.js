export const build=typeof __BUILD__!=='undefined'?__BUILD__:{version:'dev',time:Date.now()}
export const buildDate=new Date(build.time).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})

// The second component counts commits. 5.100 follows 5.99.
export function newerVersion(next,current=build.version){
 if(typeof next!=='string'||!/^\d+\.\d+$/.test(next))return false
 const [major,minor]=next.split('.').map(Number),[a,b]=current.split('.').map(Number)
 return major>a||major===a&&minor>b
}

async function latest(){
 const response=await fetch('version.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout?.(10000)})
 if(!response.ok)throw Error('Version unavailable')
 const {version}=await response.json()
 return newerVersion(version)?version:null
}

export function watchBuild(g,button,save){
 const state={updating:false}
 if(globalThis.gargantuaFiles||!/^https?:$/.test(location.protocol))return state
 let checking=false
 async function check(){
  if(document.hidden||checking||state.updating)return
  checking=true
  try{
   const next=await latest()
   if(!state.updating){
    button.hidden=!next
    if(next)button.textContent='Update to '+next
   }
  }catch{ /* A temporary outage should never interrupt a flight. */ }
  finally{checking=false}
 }
 button.onclick=async()=>{
  if(state.updating)return
  const label=button.textContent
  state.updating=button.disabled=true
  button.textContent='Updating…'
  try{
   // Recheck connectivity before leaving a playable page.
   const next=await latest()
   if(!next)button.hidden=true
   else if(!save(true,next))g.message('Could not save your position. Update canceled.',6)
   else{
    const url=new URL(location.href)
    url.searchParams.set('update',next)
    location.replace(url.href)
    return
   }
  }catch{g.message('Update unavailable. Try again when online.',6)}
  state.updating=button.disabled=false
  button.textContent=label
 }
 setInterval(check,60000)
 document.addEventListener('visibilitychange',check)
 window.addEventListener('online',check)
 check()
 return state
}
