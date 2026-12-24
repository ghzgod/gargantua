import {sensors} from './sensors'
import {manual} from './poweredFlight'
import {atPilotSeat} from './airlock'
import {callTars,order} from './companion'
import {engineToggle} from './power'
import {atSurveyUnit,surfaceAct} from './landing'
import {rendezvous} from './rendezvous'
import {solarPlan} from './solar'
import {eta,dockCost} from './transfers'
import {asset} from './assets'
import {forecast} from './orbit'
import {icon} from './icons'
import {profiles,frameRates} from './performance'
import {talkOrder} from './lines'
import lines from './dialogue.json'
import {sectionName,rangerLabel,btn,key,cueTakeControl,$} from './hud'
import {solarNames,destinations,orbital,timeFactors,dockDecisionSeconds} from './flight'
import {horizon,isco,clamp} from './render'
import {build,buildDate} from './version'
// Version and last update, with a live "how long ago" in the player's own clock.
function updated(){
 const s=(build.time-Date.now())/1000,rel=new Intl.RelativeTimeFormat('en',{numeric:'auto'})
 const units=[['year',31536000],['month',2592000],['day',86400],['hour',3600],['minute',60],['second',1]]
 const [u,d]=units.find(([,d])=>Math.abs(s)>=d)||units.at(-1)
 const n=Math.round(s/d)
 return '<p class="build"><span>Version '+build.version+'</span> · <span>Updated '+buildDate+'</span><span>'+rel.format(n,u)+'</span></p>'
}
const tones=['#ffad43','#dadbce','#51bdef','#acf7ff','#e38d69','#cf97f5']
function performanceSettings(tuning,backend){
 const group=(title,id,buttons)=>'<div class="tuning" role="group" aria-label="'+title+'">'+
  line(title,'<output id="'+id+'"></output>')+row(...buttons)+'</div>'
 return group('Graphics','graphicsLevel',Object.entries(profiles).map(([id,name])=>A('profile-'+id,name,tuning.profile===id)))+
  group('Frame rate','frameLimit',frameRates.map(rate=>A('fps-'+rate,rate==='auto'?'Auto':rate==='max'?'Max':rate,tuning.frameRate===rate)))+
  '<p class="powerNote">Auto adjusts during flight. Higher settings use more power.</p>'+
  line('Sky renderer','<span id="engine">'+backend+'</span>')
}
let A=(a,t,primary=false)=>btn(a,t,t.replace(/<[^>]*>/g,''),primary?'primary':'action')
let line=(k,v)=>'<div class="kv"><span>'+k+'</span><b>'+v+'</b></div>'
let row=(...a)=>'<div class="row">'+a.join('')+'</div>'
let slider=(name,k,val,max=100,step=1)=>'<label class="slider"><div class="kv"><span>'+name+'</span><b id="'+k+'-val">'+val+'</b></div><input aria-label="'+name+'" type="range" min="0" max="'+max+'" step="'+step+'" value="'+val+'" data-slide="'+k+'"></label>'
export function menus(g,sound,options){
 let state={panel:'',id:2,humor:75,honesty:90,pokes:0}
 const dialog=$('panel')
 const edge=new Set(['tars','map','control','itinerary','landing','location'])
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let closing=null,opener=null,context='',nextPrediction=0
 function flightContext(){
  const s=g.surface
  return [g.sol,g.linked,g.inRanger,g.canDock,g.arrival,!!g.entry,!!g.interrupted,g.assisting,!!g.seal,g.ringLost,
   s?.phase,s?.out,s?.flood,s?.returning,s?.closing,s?.crossed,s?.sample,s?.leaving,s?.left<24].join('/')
 }
 function motion(out){
  const sheet=dialog.firstElementChild
  if(!sheet||reduced.matches||!sheet.animate)return
  return sheet.animate([{transform:'translateX(calc(100% + var(--side)))',opacity:.25},
   {transform:'translateX(0)',opacity:1}],{direction:out?'reverse':'normal',duration:out?140:230,easing:out?'ease-in':'cubic-bezier(.16,1,.3,1)'})
 }
 function clearPanel(){
  dialog.hidden=true;dialog.className='';dialog.replaceChildren();closing=null
 }
 const screenButton=document.querySelector('.tools [data-do=full]')
 function screenLabel(){
  const on=!!(document.fullscreenElement||document.webkitFullscreenElement)
  screenButton.title=on?'Exit fullscreen':'Enter fullscreen'
  screenButton.querySelector('span').textContent=screenButton.title
  screenButton.setAttribute('aria-label',screenButton.title)
  screenButton.setAttribute('aria-pressed',String(on))
 }
 // Launched from the Home Screen the game already fills the display.
 const installed=navigator.standalone||matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches
 screenButton.hidden=installed
 document.addEventListener('fullscreenchange',screenLabel)
 document.addEventListener('webkitfullscreenchange',screenLabel)
 screenLabel()
 const {compact,tuning}=options
 const brief=$('flightBrief')
 brief.onclick=()=>{
  const opening=brief.getAttribute('aria-expanded')!=='true'
  if(opening&&edge.has(state.panel))close()
  collapse()
  if(opening){
   $('instruments').scrollTop=0
   brief.setAttribute('aria-expanded','true')
  }
 }
 const popovers=[['optionsToggle','flightOptions'],['timeToggle','timeChoices'],['cameraToggle','cameraViews']]
 function collapse(focus=false){
  let closed=false
  if(brief.getAttribute('aria-expanded')==='true'){
   brief.setAttribute('aria-expanded','false');closed=true
   if(focus)brief.focus({preventScroll:true})
  }
  for(const [toggle,box] of popovers)if($(toggle).getAttribute('aria-expanded')==='true'){
   $(box).hidden=true;$(toggle).setAttribute('aria-expanded','false');closed=true
   if(focus)$(toggle).focus({preventScroll:true})
  }
  return closed
 }
 function cameraMenu(){
  collapse()
  $('cameraViews').hidden=compact.matches
 }
 cameraMenu()
 compact.addEventListener('change',cameraMenu)
 for(const [toggle,box] of popovers)$(toggle).onclick=()=>{
  const opening=$(box).hidden
  if(opening&&edge.has(state.panel))close()
  collapse()
  if(opening){$(box).hidden=false;$(toggle).setAttribute('aria-expanded','true')}
 }
 function closeOutside(e){
  if(!e.target.closest('#optionsToggle,#flightOptions,#warp,#cameraToggle,#cameraViews,#flightData'))collapse()
 }
 document.addEventListener('pointerdown',closeOutside)
 document.addEventListener('focusin',closeOutside)
 function close(){
  if(!state.panel)return
  const exit=edge.has(state.panel)
  state.panel=''
  if(dialog.contains(document.activeElement)&&opener?.isConnected)opener.focus({preventScroll:true})
  opener=null;dialog.inert=true
  closing=exit&&motion(true)
  if(closing)closing.onfinish=clearPanel
  else clearPanel()
  sound.pause(false)
 }
 function show(panel){
  if(g.dead&&panel!=='end')return
  const same=panel===state.panel,drawer=edge.has(panel),opening=drawer&&!edge.has(state.panel)
  if(closing){closing.onfinish=null;closing.cancel();closing=null}
  if(!state.panel)opener=document.activeElement
  dialog.inert=false
  if(drawer)context=flightContext()
  const scroll=same?dialog.querySelector('.dialogBody')?.scrollTop:0
  const focus=same&&dialog.contains(document.activeElement)?document.activeElement:null
  state.panel=panel
  if(panel==='pause')sound.pause(true);else sound.pause(false)
  dialog.hidden=false;dialog.className=drawer?'edge':''
  let title='',content='',footer='',layout=panel
  if(panel==='damage'&&g.ringLost){
   title='Endurance lost'
   content='<p>The ring broke apart at '+(Math.abs(g.damage.at(-1).spin)*30/Math.PI).toFixed(1)+' rpm. The Ranger separated at the hub. Docking is unavailable.</p>'
   footer=row(A('close','Back to flight',true))
  }else if(panel==='damage'){
   title='Impact report'
   const rpm=g.ringRate*60/(2*Math.PI)
   content='<small>Endurance · Motion</small>'+line('Rotation',rpm.toFixed(4)+' rpm')+line('Hub drift',g.stationVelocity.length().toFixed(3)+' m/s')
   content+='<div class="sections">'
   for(const prefix of ['E','R']){
    content+='<hr><small>'+(prefix==='E'?'Endurance':'Ranger')+' · Affected sections</small>'
    for(const [id,v] of Object.entries(g.sections))if(id[0]===prefix){
     content+=line(sectionName(id),Math.round(v.integrity)+'% integrity')+line(v.area?'Breach · Isolated':v.pressure===null?'Exterior':'Sealed',v.pressure===null?'Unpressurized':v.pressure.toFixed(2)+' kPa')
    }
   }
   content+='</div><p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>'
   footer=row(A('close','Back to flight',true))
  }else if(panel==='map'&&g.sol){
   title='Solar System';layout='solar'
   const target=state.planet??(g.scope>=0?g.scope:5),name=solarNames[target]
   const plan=g.auto?null:solarPlan(g,target)
   content='<small>'+new Date().toISOString().slice(0,16).replace('T',' ')+' UTC · '+(g.linked?'Endurance':'Ranger')+'</small><div class="grid">'+solarNames.map((n,i)=>A('planet'+i,n,target===i)).join('')+'</div>'
   content+='<div class="trip" aria-live="polite">'
   if(plan)content+=(plan.meters/1e9).toFixed(1)+' million km · '+(plan.boost?2:1)+'g · '+eta(plan.duration)+(g.realisticFuel?' · '+plan.cost.toFixed(1)+'% fuel':'')
   else if(!g.auto)content+=g.solarBody===target?'In orbit at '+name:'Course unavailable'
   content+='</div>'
   content+=row(A('scope'+target,'Telescope'),plan?A('solar'+target,'TARS · Fly to '+name,true):A('scopeOff','Flight view'))
   if(!g.auto){
    content+=row(A('transit','Return through wormhole'))
    if(g.canDock)content+=row(A('dock','Dock to Endurance'))
   }
  }else if(panel==='control'){
   title='Manual control'
   if(g.interrupted)content=row(A('resumeCourse','Resume course'),A('dropCourse','Cancel course'))
   if(g.canDock)content+=row(A('dock','Dock to Endurance'))
   if(g.surface||g.entry)content+=row(A('gear',g.gear?'Retract gear':'Lower gear'),A('launch','Fly to orbit'))
   content+=row(A('tars','Talk to TARS'),A('map','System map'))
  }else if(panel==='map'&&(g.surface||g.entry)){
   title='Surface operations';layout='surface'
   const s=g.surface
   if(s?.out)content='<p>Follow the amber signal to the recorder. Board through the aft hatch'+(s.id===2?' before the wave arrives':'')+'.</p>'
   else if(g.assisting)content=row(A('autopilot','Take control',true))
   else if(s?.flood&&s.flood!=='ready')content=row(A('recover','Recover engines',true))
   else content=row(A('launch','Fly to orbit',true))
   content+='<p>Return to orbit to dock with Endurance or set a new course.</p>'+row(A('tars','Talk to TARS'),A('help','Controls'))
  }else if(panel==='itinerary'){
   const id=state.id,plans=g.options(id),p=plans[0]
   title='Flight plan'
   const join=p?.dockingTime>0
   const solo=!g.realisticFuel&&!g.linked&&!g.aboardWalk
   content='<small>Destination · '+destinations[id][0]+'</small>'
   if(!p)content+='<p>Already at the requested orbit.</p>'
   else{
    function route(plan,ship){
     const via=plan.via||0,stop=id===5?'Stop at wormhole':'Direct flight'
     const name=via?'Fly by '+destinations[via][0]:stop
     const time=eta(plan.dockingTime+plan.duration)
     const details=[]
     if(via)details.push('+'+(plan.gain/1000).toFixed(2)+' km/s', (plan.turn*180/Math.PI).toFixed(1)+'° turn')
     if(g.realisticFuel)details.push((plan.cost+.04*plan.rangerCost).toFixed(2)+' t total',plan.cost.toFixed(2)+'% Endurance')
     if(!plan.allowed)details.push('Insufficient propellant')
     const body='<b>'+name+'</b><span>'+time+'</span>'+(details.length?'<em>'+details.join(' · ')+'</em>':'')
     const label=(ship==='solo'?'Ranger':join?'Dock and depart':'Endurance')+' · '+name+' · '+time
     return plan.allowed?btn(ship+via,body,label,(via?'action':'primary')+' routeOpt'):'<div class="routeOpt unavailable">'+body+'</div>'
    }
    content+='<div class="routes">'
    if(solo){
     content+='<section><h3>Ranger</h3><p>Fly now without docking.</p>'
     for(const via of [0,2,3,4]){
      const plan=g.plan(id,via,true)
      if(plan)content+=route(plan,'solo')
     }
     content+='</section>'
    }
    content+='<section><h3>Endurance</h3><p>'+(join?'Dock first · '+eta(p.dockingTime)+' for approach and pressure checks.':'Depart with the Ranger docked.')+'</p>'
    if(g.realisticFuel){
     if(join)content+=line('Ranger · docking',p.rangerCost.toFixed(2)+'% of '+g.fuel.toFixed(1)+'% available')
     content+=line('Endurance · available',g.endFuel.toFixed(2)+'%')
    }
    for(const plan of plans)content+=route(plan,'depart')
    if(id===5&&p.allowed)content+=A('cross',join?'Dock and fly through to Saturn':'Fly through to Saturn',true)
    content+='</section></div><div class="bottominfo">Times include docking when needed, acceleration and braking to orbit. Select a route to depart. You can sleep through the flight.</div>'
   }
   footer=row(A('map','Back to map'))
  }else if(panel==='sleep'){
   title='Crew sleep'
   const onward=g.auto?.next
   const destination=onward?destinations[onward.id][0]:'Endurance'
   const docking=g.seal||g.auto?.legs
   content='<p>'+(docking?'TARS will complete docking and pressure checks'+(onward?', then fly to '+destination:'')+'.':'TARS will fly the remaining '+eta(g.auto.duration-g.auto.elapsed)+'.')+' Both clocks will advance.</p>'
   footer=row(A('rest','Sleep to arrival',true),A('close','Stay awake'))
  }else if(panel==='landing'){
   title=destinations[g.arrival][0]
   const aboard=g.docked||g.carrier
   content='<small>Ranger · Atmospheric entry</small><p>'+(aboard?'Endurance will hold orbit. Deploy the Ranger when ready. ':'')+'Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. Press T or select Take control to fly manually.</p>'
   if(g.arrival===3)content+='<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>'
   footer=row(A('land','TARS · Guide landing',true),A('manualEntry','Fly manually'))+row(A('close',g.entry?'Continue flight':'Stay in orbit'))
  }else if(panel==='end'&&g.ringLost&&!g.inRanger){
   title='Endurance lost'
   content='<p>The ring broke apart at '+(Math.abs(g.damage.at(-1).spin)*30/Math.PI).toFixed(1)+' rpm. Counter the spin with ← or → when the warning appears.</p>'
   footer=row(A('confirm','Restart flight',true))
  }else if(panel==='end'&&g.eva){
   title='Oxygen depleted'
   content='<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>'
   footer=row(A('confirm','Restart flight',true))
  }else if(panel==='end'&&g.surface){
   title=g.surface.crash||['','','Overtaken by the wave','Frozen cloud collision','Buried in the storm'][g.surface.id]
   content='<p>'+(g.surface.crash&&g.surface.crash!=='Hard landing'?'Contact detected. Check terrain clearance and reduce speed before impact.':g.surface.crash?'Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.':g.surface.id===3?'The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.':'Reach the rear hatch before the wave hits or launch ahead of the storm on land.')+'</p>'
   footer=(g.lastLanding?.id===g.surface.id?row(A('retryLanded','Restart from landing',true)):'')+row(A('retrySurface','Retry approach'),A('confirm','Restart flight'))
  }else if(panel==='surveyUnit'){
   title='Damaged survey robot'
   content='<small>Ice outpost · Fault detected</small><p>Someone bypassed the safety cutoff. Restarting the robot could rupture its power cell and destroy the survey log.</p><p>TARS can read the memory with the power disconnected.</p>'
   footer=row(A('isolateUnit','Isolate power and read log',true))+row(A('restartUnit','Risk restart'),A('close','Leave'))
  }else if(panel==='pause'){
   title='Flight paused'
   content='<small>Survey mission · '+g.scans.length+' of 4</small><p>Scan Miller’s Planet, Mann’s Planet, Edmunds’ Planet and the Passage. Dock at Endurance to deliver the data.</p>'+row(A('close',icon('play')+'Resume flight',true))+row(A('map','System map'),A('help','Flight controls'))+row(A('settings','Settings'),A('reset','Restart flight'))
   content+=updated()
  }else if(panel==='map'){
   title='System map'
   let i=state.id,info=destinations[i]
   let planet=i>1&&i<5,land=planet&&g.arrival===i&&!g.auto&&!g.sol
   let plan=g.plan(i)
   let dock=!g.ringLost&&i===1&&!plan&&!g.carrier&&!g.docked?rendezvous(g.pos,g.body[1],g.dockAxis,840,false,g.vel,g.q,g.dockingBudget):null
   const positions=g.body.slice(0,6).map(chartPoint)
   // At station keeping the planet and Endurance can project to one pixel.
   // Keep the true position at the end of a leader and separate the controls.
   const [sx,sy]=positions[1]
   let leader=''
   const clear=(x,y)=>x>=13&&x<=87&&y>=10&&y<=92&&positions.every(([px,py],j)=>j===1||Math.abs(x-px)>20||Math.abs(y-py)>14)
   if(!clear(sx,sy)){
    const pos=[[0,-16],[0,16],[22,0],[-22,0],[12,16],[-12,16],[12,-16],[-12,-16],[0,32],[0,-32]]
     .map(([dx,dy])=>[sx+dx,sy+dy]).find(([x,y])=>clear(x,y))
    if(pos){
     positions[1]=pos
     leader='<path d="M'+sx+' '+sy+'L'+pos.join(' ')+'" stroke="'+tones[1]+'" stroke-width=".34"/><circle cx="'+sx+'" cy="'+sy+'" r=".8" fill="'+tones[1]+'"/>'
    }
   }
   let pins=positions.map(([x,y],j)=>'<button class="pin '+(i===j?'selected':'')+'" data-do="select'+j+'" style="left:'+x+'%;top:'+y+'%;--tone:'+tones[j]+'">'+'<span>'+destinations[j][0]+'</span></button>').join('')
   const orbit=g.body.slice(2,5).map(chartRadius).map(r=>'<ellipse cx="50" cy="50" rx="'+r+'" ry="'+r*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join('')
   let controls=destinations.map((d,j)=>btn('select'+j,'<div class="spot" style="--tone:'+tones[j]+'"></div>'+d[0]+(g.scans.includes(j)?' ✓':''),d[0],'choice '+(i===j?'selected':''))).join('')
   content=(g.canDock&&i!==1?row(A('dock','Dock to Endurance')):'')+`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${orbit}${leader}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="3.5" stroke="#92e5dd" stroke-width=".55" id="vessel"/></svg>${pins}</div>
   <div class="bottominfo">Teal marks your position and projected path. The chart uses fixed planet positions and compressed distances. <br>Orbital period · ${(orbital(g.r,g.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission · ${g.scans.length} / 4 complete</small>
   <div class="grid">${controls}</div>
   <h3>${info[0]}</h3><small>${info[1]}</small><p>${info[2]}</p>
   <div class="trip" aria-live="polite">${dock?'Docking · '+eta(dock.duration+dockDecisionSeconds)+' · '+(g.realisticFuel?dockCost(dock).toFixed(2)+'% fuel':'Fuel ∞'):''}
   ${plan&&!land&&!(g.carrier&&i===1)?'2g transfer · '+eta(plan.duration+plan.dockingTime)+' · '+(g.realisticFuel?(plan.cost+.04*plan.rangerCost).toFixed(2)+' t direct':'Fuel ∞'):''}</div>
   <div class="courseActions">
   ${g.ringLost&&!land?row(A('close','Endurance lost · Resume flight')):i===5&&g.arrival===5&&!g.auto?row(A('transit','TARS · Cross wormhole',true)):land?row(A('landing','Plan descent to '+info[0],true)):g.assisting?row(A('autopilot','Take control',true)):i===1&&g.canDock?row(A('dock','Dock to Endurance',true)):row(A('go'+i,(i===1?(g.linked?rangerLabel(g):'Return to Endurance'):i===0?'Return to orbit':'Plan flight to '+info[0])+' '+icon('arrow',17),true))}
   ${i!==1?row(A('tour',icon('orbit')+'Scenic tour · '+info[0])):''}
   ${i===1&&g.canDock?row(A('approach','Start manual approach')):''}
   ${i===0?row(A('location','Spin controls'),A('dive','Cross horizon')):''}
   </div>
   <div class="bottominfo">Compare ${g.realisticFuel?'fuel and time':'travel times'} before departure. Use 1× to ${timeFactors.at(-1)}× during flight. Press T or select Take control to fly manually.</div></div></div>`
  }else if(panel==='location'){
   title='Gargantua'
   content='<small>Rotating Kerr black hole</small>'+line('Mass','100M M☉')+line('Altitude',Math.max(0,(g.r-horizon(g.spin))*147.66).toFixed(1)+'M km')+line('Orbital period',(orbital(g.r,g.spin).period/3600).toFixed(1)+' h')+'<hr>'+slider('Black hole spin','spin',g.spin,.998,.001)+line('Horizon radius','<span id="event">'+horizon(g.spin).toFixed(3)+'</span> GM/c²')+line('Innermost orbit','<span id="isco">'+isco(g.spin).toFixed(3)+'</span> GM/c²')+row(A('tour','Scenic tour',true),A('dive','Cross horizon'))+row(A('close','Back to flight'))
  }else if(panel==='settings'){
   title='Flight settings'
   content=performanceSettings(tuning,options.backend())+slider('Master volume','volume',Math.round(sound.volume*100))+slider('Music','music',Math.round(sound.music*100))+slider('Steering sensitivity','sense',options.sense,150)+slider('Black hole spin','spin',g.spin,.998,.001)+line('Throttle · W',row(A('throttle-hold','Hold',!options.throttleToggle),A('throttle-toggle','Toggle',options.throttleToggle)))+line('Boost · Shift',row(A('boost-hold','Hold',!options.boostToggle),A('boost-toggle','Toggle',options.boostToggle)))+line('Fuel',row(A('fuel-infinite','Infinite (∞)',!g.realisticFuel),A('fuel-realistic','Realistic',g.realisticFuel)))+line('Pitch · ↑',row(A('pitch-down','Nose down',!options.pitchUp),A('pitch-up','Nose up',options.pitchUp)))+line('Run in background',row(A('background-off','Off',!options.runInBackground),A('background-on','On',options.runInBackground)))+row(A('location','Black hole data'),installed?'':A('full',icon('full')+'Fullscreen'))+row(A('hideHud','Hide HUD · H'),A('credits','Credits'),A('reset','Restart flight'))+row(A('close','Back to flight',true))
   content+=updated()
  }else if(panel==='credits'){
   title='Credits'
   const portable=!!globalThis.gargantuaFiles
   const local=document.documentElement.hasAttribute('data-local')
   content='<small>Gargantua · Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way © ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(sound.musicCredit?' Music: '+sound.musicCredit:'')+'</p>'
   content+='<a class="source" href="'+(portable?asset('CREDITS.txt'):'CREDITS.txt')+'" target="_blank" rel="noopener">Full credits and licenses</a>'
   content='<div class="downloads">'+(portable?'<a download="Gargantua.html" href="'+location.href.split('#')[0]+'">'+icon('download',16)+' Save offline game</a>':'<a download href="Gargantua.html">'+icon('download',16)+' Save offline game</a>')+(!portable&&!local?'<a download href="Gargantua.zip">'+icon('download',16)+' Download source</a>':'')+'</div>'+content
   content+=row(A('settings','Settings'))
  }else if(panel==='help'){
   title='Flight controls'
   content='<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann’s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Walk aft and press X to open the hatch. Follow the amber signal and press X to recover the recorder. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller’s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. While TARS flies, press T or choose Take control before steering. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the recorder from the wreckage. Return to Endurance and dock to finish.</p>'+[
    ['W / S · Shift','Thrust / reverse · Boost'],['Arrows','Spaceflight · Pitch and roll'],['A / D','Atmosphere · Bank left / right'],['Z + W / S','Precision docking thrust'],['J / K · U / N','Yaw · Up / down'],['I J K L · U N','Free cam · Move · Rise / lower'],['Shift in free cam','Tap to cycle speed · Hold for a boost'],['O','Take the Endurance helm while docked'],['U','Teleport to Ranger or return to the pilot seat and undock. Use the on-screen button in Free cam.'],['T','Engage autopilot / Take control'],['Space','Jump on foot · Lift in local flight'],['L / Z / B','Gear / air brake / brake in local flight'],['Drag','Look around while seated'],['Drag','Orbit in chase view · Release to return'],['V','Face forward · Or double-click'],['A / D · Space','In space · Strafe and brake'],['1 / 2 / 3 · C','Cockpit / Chase / Free · Cycle'],['4 / 5 / 6','Mounted cameras'],['7 / 8','Dock cam / Ranger underside'],['I','Start or shut down engines'],['F · WASD','Stand or sit · Walk'],['G · E','System map · TARS'],['X / Q','Context action / Planet scan'],['M · H','Sound · Hide or show HUD'],['R · Esc','Hold to look back · Pause or back']
   ].map(([k,t])=>line(t,k.split(' ').map(key).join(' '))).join('')+'<p>For manual capture, reverse with S. Match roll with ← and → and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, fly Endurance in Chase or from Command. Use ← to slow the starting spin and → to speed it up. Release at zero to float or hold through the pause to reverse. Press F to stand. Use WASD to walk, hold Shift to run and press Space to jump. In zero gravity, push off a deck or rail with W and coast. Look down at the hub hatch or up behind the Command seat and press W to float through the spoke. Press Space in the spoke to grab a rung. Use L to climb, pause or resume the ladder. Press O to teleport to the Endurance helm.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4°, offset under 22 cm, closing speed below 0.15 m/s, roll within 6° and spin within 2°/s.</p><p>On touchscreens, drag to look in the cockpit or look around in chase view and pinch to move. Hold the flight buttons to maneuver.</p>'+row(A('map','System map',true),A('close','Resume'))
   if(compact.matches)content='<small>Touch controls</small><p>Tap Take control before steering with the left stick. Hold Main or Retro for thrust. Open Roll in space or Bank near a planet. Hold Left or Right to lower that wing. Gear and Drag are under Bank. Tap the flight readings to expand them. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run to sprint. Tap Jump outside or on Endurance. In zero gravity, tap Push off and use the stick to steer. Tap Ladder down in the hub or Ladder up behind the Command seat. Tap the seat prompt to sit.</p><p>Tap the camera at the top left to switch views. Choose Mounts repeatedly to cycle through the cameras. The flight menu at the top right holds engine and crew actions. Tap Sleep after planning a flight to skip docking and the trip.</p>'+content
  }else if(panel==='tars'){
   title='TARS'
   const crew=g.view===1?row(A('call','Call TARS'),g.called?A('post','Return to post'):''):''
   content='<div class="voiceStatus"><small id="link">Co-pilot · '+(sound.ready?'Online':sound.failed?'Audio error':'Loading voice')+'</small>'+A('retry','Retry')+'</div><p id="reply" role="status" tabindex="0">'+(sound.caption||'Select a command or enter a destination, humor setting or honesty percentage.')+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann’s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+icon('arrow')+'</button></form>'+row(A('talk','Talk'),A('hint','Mission brief'),A('tour','Scenic tour'))+row(A('map','Set course'),g.linked?A(g.inRanger?'undock':'toRanger',rangerLabel(g)):g.assisting?A('autopilot','Take control'):g.canDock?A('dock','Dock to Endurance'):'')+crew+'<hr>'+slider('Humor %','humor',state.humor)+slider('Honesty %','honesty',state.honesty)+row(A('close','Back to flight',true))
   if(g.surface?.out){
    const s=g.surface
    content='<small>Surface team · <span id="teamStatus">'+(s.botActivity||'Standing by')+'</span></small><p>Local readings collected · <span id="readingCount">'+s.readings+'</span></p>'
    content+=s.returning||s.closing||s.left<24?'<p>TARS is returning to the Ranger.</p>':
     s.leaving||!s.crossed?row(A('bot-call','Call TARS'))+'<p>Survey and follow commands are available once TARS clears the ramp.</p>':
     (s.sample?'':row(A('bot-recover','Retrieve recorder',s.order==='recover')))+row(A('bot-survey','Survey area',s.order==='survey'),A('bot-hold','Hold position',s.order==='hold'))+row(A('bot-follow','Follow me',s.order==='follow'),A('bot-call','Call TARS'))
    content+=row(A('talk','Talk'),A('close','Back'))
   }
   const d=sensors(g)
   if(g.surface&&!g.surface.out||g.entry){
    const landing=g.surface?.phase==='landed'
    content=d.pressure!=null&&g.surface.flood!=='ready'&&!g.surface.recovering?row(A('recover','Recover engines',true)):!g.assisting?row(A('launch','Fly to orbit'),landing?'':A(g.surface?'icePilot':'land','Guide landing')):row(A('autopilot','Take control',true))
    if(g.surface&&!landing&&!g.assisting)content+=row(A('explore','Explore terrain'))
    content+=row(A('close','Back'))
   }
   content+='<hr><small>Sensor readings</small><div id="sensorReadings"></div>'
  }else if(panel==='end'){
   title='Signal lost';content='<small>Ship time frozen · '+secsSafe(g.local)+'</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>'
   footer=row(A('confirm','Return to orbit '+key('Space'),true))
  }else if(panel==='reset'||panel==='dive'){
   title=panel==='reset'?'Restart flight?':'Cross the horizon?'
   content='<p>'+(panel==='reset'?'The clocks, position, fuel and survey progress will reset.':'Start the cinematic descent'+(g.carrier||g.docked?' with Endurance and the attached Ranger':' in the Ranger')+'? Cancel before crossing to stay outside. Crossing ends this flight.')+'</p>'
   footer=row(A('close','Cancel'),panel==='reset'?A('confirm','Restart',true):A('fall','Begin descent',true))
  }
  dialog.innerHTML='<section role="'+(drawer?'region':'dialog')+'" aria-label="'+title+'" class="window '+layout+'Window"><div class="head"><h2>'+title+'</h2>'+(panel==='end'?'':btn('close',icon('close',21),'Close'))+'</div><div class="dialogBody">'+content+'</div>'+(footer?'<div class="dialogFooter">'+footer+'</div>':'')+'</section>'
  if(opening)motion(false)
  if(!same&&drawer)dialog.querySelector('.head button')?.focus({preventScroll:true})
  if(scroll)dialog.querySelector('.dialogBody').scrollTop=scroll
  if(focus?.dataset.do){
   const selector=focus.classList.contains('pin')?'.pin':focus.classList.contains('choice')?'.choice':''
   dialog.querySelector(selector+'[data-do="'+focus.dataset.do+'"]')?.focus({preventScroll:true})
  }
  if(panel==='settings'||panel==='tars')poll()
  if(panel==='settings')for(const button of dialog.querySelectorAll('[data-do^="profile-"],[data-do^="fps-"],[data-do^="fuel-"],[data-do^="throttle-"],[data-do^="boost-"],[data-do^="pitch-"],[data-do^="background-"]'))button.setAttribute('aria-pressed',String(button.classList.contains('primary')))
  if(panel==='map'&&$('forecast'))predict()
  if(panel==='tars'&&$('command'))$('command').onsubmit=e=>{e.preventDefault();command(e.target.querySelector('input').value);e.target.reset()}
 }
 function chartRadius(p){return 5.5*Math.sqrt(p.length())}
 function chartPoint(p){
  const radius=chartRadius(p),phase=Math.atan2(p.x,p.z)-2.34
  const x=Math.cos(phase)*radius,y=Math.sin(phase)*radius*.76
  return [50+x*.891+y*.454,50-x*.454+y*.891]
 }
 function predict(){
  nextPrediction=performance.now()+1200
  let points=[]
  for(let p of forecast(g.pos,g.vel,g.frame)){
   const [X,Y]=chartPoint(p)
   if(!points.length){$('vessel').setAttribute('cx',X);$('vessel').setAttribute('cy',Y)}
   points.push((points.length?'L':'M')+X.toFixed(2)+' '+Y.toFixed(2))
  }
  $('forecast').setAttribute('d',points.join(' '))
 }
 const secsSafe=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].map(n=>('0'+n).slice(-2)).join(':')
 function respond(id,only){sound.say(id,false,only);if($('reply')){$('reply').textContent=sound.caption;$('reply').scrollTop=0}}
 const talks=talkOrder(lines)
 function setting(k){sound.setTone(state);respond(k)}
 function command(raw){
  let s=raw.toLowerCase(),i=destinations.findIndex(d=>s.includes(d[0].toLowerCase().replace('the ','')))
  if(g.sol){
   const planet=solarNames.findIndex(name=>s.includes(name.toLowerCase()))
   if(planet>=0){state.planet=planet;act(/view|look|scope/.test(s)?'scope'+planet:'planet'+planet);return}
   if(/worm\s*hole|return home|gargantua|passage/.test(s)){act('transit');return}
  }
  if(/miller|water|ocean/.test(s))i=2
  if(/mann|frozen|ice planet/.test(s))i=3
  if(/edmund/.test(s))i=4
  if(/dock|endurance|station|our ship|mother ship|big ship/.test(s))i=1
  if(/worm\s*hole|saturn|solar system|passage/.test(s))i=5
  if(i<0&&/home|black hole/.test(s))i=0
  if(/land|touch down/.test(s)&&g.arrival>=2&&g.arrival<=4&&(i<0||i===g.arrival)&&!g.auto)act('land')
  else if(/tour/.test(s))act('tour')
  else if(i>=0)act('go'+i)
  else if(/humou?r|honest/.test(s)){
   let k=/honest/.test(s)?'honesty':'humor',v=parseInt(s.match(/\d+/)?.[0])
   if(!isNaN(v)){state[k]=clamp(v,0,100);setting(k)
    dialog.querySelector('[data-slide="'+k+'"]').value=state[k]
    $(k+'-val').textContent=state[k]}
   else respond('ready')
  }else if(/help|mission/.test(s))respond('help')
  else if(/come|here/.test(s)&&g.view===1)act('call')
  else if(/hello|hi\b/.test(s))respond('hello')
  else if(/stop|cancel/.test(s))act('cancel')
  else respond('no')
 }
 // Keep focus, scroll position and sliders in place on settings changes.
 function selectSetting(k,selector='[data-do^="'+k.split('-')[0]+'-"]'){
  options.refresh=true
  for(const button of dialog.querySelectorAll(selector)){
   button.className=button.dataset.do===k?'primary':'action'
   button.setAttribute('aria-pressed',String(button.dataset.do===k))
  }
 }
 function act(k){
  // Rendering preferences are available even while flight controls are locked.
  if(state.panel==='settings'&&k&&(k.startsWith('profile-')||k.startsWith('fps-'))){
   const [group,value]=k.split('-')
   tuning.configure(group==='profile'?{profile:value}:{frameRate:value})
   selectSetting(k)
   poll()
   options.saveSettings()
   return
  }
  if(g.incapacitated&&!g.dead&&!['pause','close','sound','confirm','reset'].includes(k))return
  if(!k||g.dead&&!['confirm','retrySurface','retryLanded'].includes(k))return
  if(k==='surveyUnit'){
   if(atSurveyUnit(g.surface)&&!g.surveyLog)show('surveyUnit')
   return
  }
  if(k==='isolateUnit'||k==='restartUnit'){
   if(state.panel!=='surveyUnit')return
   close()
   if(!atSurveyUnit(g.surface)){g.message('Move closer to the survey robot');return}
   surfaceAct(g,k);sound.clunk()
   return
  }
  if(/^chart[2-5]$/.test(k)){state.id=+k.slice(-1);show('map');return}
  if(k==='sleep'||k==='rest'){
   if(!g.canSleep){close();return}
   if(k==='sleep')show('sleep')
   else{close();options.resetInputs();g.sleepToArrival()}
   return
  }
  if(/^(throttle|boost)-(hold|toggle)$/.test(k)){
   const [control,mode]=k.split('-')
   options[control+'Toggle']=mode==='toggle'
   options.clearDrive();selectSetting(k);return
  }
  if(/^pitch-(up|down)$/.test(k)||/^background-(on|off)$/.test(k)){
   if(k.startsWith('pitch-'))options.pitchUp=k==='pitch-up'
   else options.runInBackground=k==='background-on'
   selectSetting(k);return
  }
  if(k==='fuel-infinite'||k==='fuel-realistic'){
   g.setFuelMode(k==='fuel-realistic')
   selectSetting(k)
   return
  }
  if(g.eva&&!/^view[123]$/.test(k)&&!['damage','pause','sound','reset','confirm','close','help','settings','credits','hideHud','full'].includes(k))return
  if((g.fall||g.seal&&k!=="stand"&&!k.startsWith("view")&&k!=="mounts")&&!g.dead&&!['pause','sound','reset','confirm','close','help','settings','credits','hideHud','full'].includes(k))return
  if(k!=='sound')collapse()
  if(k==='call'||k==='bot-call'){g.chat.mark();respond(callTars(g));close();return}
  if(k.startsWith('bot-')&&g.surface?.out){order(g.surface,k.slice(4));close();return}
  if(k==='cameraRate'){if(g.surface&&g.view===3)g.surface.cameraRate=({3:12,12:48,48:3})[g.surface.cameraRate||12];else if(g.freeCamera)g.cycleSpeed();return}
  if(k==='dockYes'||k==='dockNo'){
   if(!g.dockCountdown)return
   if(k==='dockYes')g.acceptDock()
   else act('autopilot')
   return
  }
  if(k.startsWith('warp')){if(!g.dockCountdown&&!g.freeCamera&&g.auto&&timeFactors.includes(+k.slice(4)))g.warp=+k.slice(4);return}
  if(k==='foldCourse'||k==='unfoldCourse'){if(g.interrupted)g.interrupted.folded=k==='foldCourse';return}
  if(k==='resumeCourse'){close();g.resume();return}
  if(k==='dropCourse'){g.interrupted=null;close();g.message('Course cancelled');return}
  if(k==='go1'&&g.linked)k=g.inRanger?'undock':'toRanger'
  if(k==='toRanger'||k==='toHelm'){
   if(!g.linked||(k==='toHelm'?!g.inRanger&&!g.aboardWalk:g.inRanger))return
   close();options.resetInputs()
   if(k==='toHelm')g.helm()
   else g.teleportToRanger()
   return
  }
  if(k==='cancelRelease'){g.pendingRelease=null;g.message('Undocking canceled');return}
  if(g.pendingRelease&&['stand','engine','entryOptions','land','manualEntry','undock'].includes(k))return
  if(k==='dock'&&!g.canDock){close();g.message(g.linked?'Ranger already docked':g.surface||g.entry?'Return to orbit before docking':'Docking unavailable');return}
  if(g.assisting&&(k.startsWith('solo')||k.startsWith('solar')||k.startsWith('go')||k.startsWith('depart')||['cancel','manualEntry','manualFlight','flyManual','approach','launch','icePilot','land','tour','fall','transit','undock','engine','gear','cross'].includes(k))){
   close();cueTakeControl();return
  }
  if(g.sol&&k.startsWith('planet')){state.planet=Number(k.slice(6));show('map');return}
  if(g.sol&&k.startsWith('solar')){close();g.flySolar(Number(k.slice(5)));return}
  if(k==='cross'){close();g.go(5,'cross');return}
  if(k.startsWith('solo')){close();g.go(state.id,'solo',+k.slice(4));return}
  if(k.startsWith('depart')){close();g.go(state.id,'fly',+k.slice(6));return}

  if(k==='hideHud'){close();options.toggleHud();return}
  if(k==='stayOrbit'){g.entryOffer=0;return}
  if(k==='entryOptions'&&g.inPlanetOrbit){g.entryOffer=g.arrival;return}
  if(k==='floatSpoke'){g.floatSpoke();return}
  if(k==='ladder'){g.useLadder();return}
  if(k==='gear'){
   if(g.walk||g.carrier||g.docked)return
   g.gear=!g.gear;g.message(g.gear?'Extending landing gear':'Retracting landing gear',2)
   if(state.panel==='control')show('control')
   return
  }
  if(k==='autopilot'){
   if(g.walk&&!g.assisting)return
   options.resetInputs()
   if(g.assisting){
    const countdown=g.dockCountdown
    if(g.auto)g.interrupt()
    else{if(g.surface)g.surface.launchQueued=g.surface.explore=g.surface.recovering=false;manual(g)}
    if(countdown)close()
    else show('control')
    return
   }
   if(g.interrupted){close();g.resume()}
   else if(g.surface||g.entry)show('tars')
   else{state.id=g.arrival||0;show('map')}
   return
  }
  if(k==='cancel')return
  if(k==='engine'){engineToggle(g);return}
  if(k==='location'&&g.sol)k='map'
  if(k.startsWith('view')||k==='mounts')g.scope=-1
  if(k==='mounts')k='view'+(g.view>=4?4+(g.view-3)%5:4)
  if(g.surface?.out&&k.startsWith('view')&&+k.slice(-1)>3)return
  if(k==='guideHome'&&g.surface)g.surface.manualHome=!g.surface.manualHome
  else if(k==='manualEntry'){close();options.resetInputs();g.startDescent(false)}
  else if(k==='manualFlight'){manual(g);g.message('Manual flight')}
  else if(k==='launch'&&g.entry){
   close()
   g.guided=false;g.entry.hold=null;g.entry.departing=!g.entry.departing
   if(g.entry.departing)g.say('vtol')
  }
  else if(k==='icePilot'&&g.surface){
   close();const s=g.surface
   if(s.guided&&s.phase==='down'||s.phase==='up'&&!s.manualLift)manual(g)
   else{s.hold=null;s.free=s.manualLift=false;s.phase='down';s.guided=true;s.run=0;s.abortAttitude=s.attitude.clone();s.local.attitude.copy(s.attitude)}
  }
  else if(k==='retryLanded'){close();surfaceAct(g,k)}
  else if(k==='retrySurface'){close();g.retryApproach()}
  else if(k==='land'){close();options.resetInputs();g.startDescent()}
  else if(k==='flyManual'){close();g.guided=false;if(g.entry)g.entry.departing=false}
  else if(k==='bail'){close();g.bail()}
  else if(k==='stand'){
   if(g.seatMove||g.ladderMove||g.surface?.seatMotion)return
   if(g.aboardWalk&&g.view!==1){
    const view=g.view
    g.viewAs(1)
    if(!atPilotSeat(g)){g.viewAs(view);g.message('Move closer to the pilot seat');return}
    g.crewView=view
   }
   if(g.surface?.out){
    close();surfaceAct(g,'board');return
   }
   if(g.walk&&!atPilotSeat(g)){g.message(g.inRanger?'Walk forward to the Ranger pilot seat':'Walk to the Command seat');return}
   close();g.seatChange(g.walk)
  }
  else if(g.surface&&['recover','explore','drain','ignite','purge','exit','collect','launch','board'].includes(k)){close();surfaceAct(g,k)}
  else if(g.surface&&(k.startsWith('view')||['tour','dock','station','location'].includes(k)||k.startsWith('go'))){
   close()
   if(k.startsWith('view')){
    if(g.surface.out)g.view=+k.slice(-1)
    else g.viewAs(+k.slice(-1))
   }
   else g.message(g.surface.out?'Return to the Ranger first':'Launch to return to orbit')
  }
  else if(k==='close')close()
  else if(k==='confirm'){g.reset();close()}
  else if(k.startsWith('view')){g.viewAs(+k.slice(-1));close()}
  else if(k==='sound'){sound.muted=!sound.muted;syncSound()}
  else if(k==='station'){state.id=1;show('map')}
  else if(k.startsWith('select')){state.id=+k.slice(-1);show('map')}
  else if(k.startsWith('go')){
   const id=+k.slice(-1)
   if(id===5&&(g.arrival===5||g.sol||g.gateZone))act('transit')
   else if(id!==1){state.id=id;show('itinerary')}
   else{close();g.go(1,'return')}
  }

  else if(k==='tour'){
   const id=state.panel==='location'?0:state.id
   close()
   if(id===1){show('map');return}
   if(id===0||id===g.arrival)g.go(id,'tour')
   else{
    g.go(id,!g.realisticFuel&&!g.linked&&!g.aboardWalk?'solo':'fly')
    if(g.auto)(g.auto.next||g.auto).tourAfter=true
   }
  }
  else if(k==='fall'||k==='dock'||k==='approach'){
   close();g.go(k==='dock'||k==='approach'?1:0,k==='fall'?'dive':k)
  }else if(k==='undock'){close();options.resetInputs();g.undock()}
  else if(k==='transit'){close();g.transit()}
  else if(k.startsWith('scope')&&g.sol){close();g.scope=k==='scopeOff'?-1:Number(k.slice(5));if(g.scope>=0)g.viewAs(2)}
  else if(k==='solMap')show('map')
  else if(k==='scan'){if(!g.scan)g.scan=.01}
  else if(k==='tars'){show('tars')}
  else if(k==='talk'){const t=talks[state.pokes++%talks.length];respond(t.key,t.id)}
  else if(k==='hint')respond('help')
  else if(k==='post'){g.called=false;respond('back');close()}
  else if(k==='retry')sound.retry()
  else if(k==='full'){
   const root=document.documentElement
   const on=!!(document.fullscreenElement||document.webkitFullscreenElement)
   const change=on?document.exitFullscreen||document.webkitExitFullscreen:root.requestFullscreen||root.webkitRequestFullscreen
   // iPhone Safari has no element fullscreen; a Home Screen launch is the full-screen path there.
   const phone=/iPhone|iPod/.test(navigator.userAgent)
   const unavailable=()=>{close();g.message(phone?'Full screen on iPhone · Share, Add to Home Screen, then open Gargantua from there':'This browser blocks fullscreen · Open the game in its own tab',phone?9:5)}
   if(change)Promise.resolve(change.call(on?document:root,on?undefined:{navigationUI:'hide'})).catch(unavailable)
   else unavailable()
  }else if(k!=='stand'&&k!=='call')show(k)
 }
 const syncSound=()=>{
  const button=document.querySelector('[data-do=sound]')
  const muted=sound.muted
  if(button.getAttribute('aria-pressed')===String(!muted))return
  button.setAttribute('aria-pressed',String(!muted))
  button.innerHTML=icon(muted?'mute':'sound',18)+'<span>Sound · '+(muted?'Off':'On')+'</span>'+key('M')
 }
 dialog.addEventListener('input',e=>{
  let k=e.target.dataset.slide;if(!k)return
  let v=+e.target.value;$(k+'-val').textContent=v
  if(k==='volume'||k==='music'){sound[k]=v/100;sound.muted=false;syncSound()}
  if(k==='spin'){
   g.spin=v;options.refresh=true
   if($('event')){$('event').textContent=horizon(v).toFixed(3);$('isco').textContent=isco(v).toFixed(3)}
  }
  if(k==='sense')options.sense=v
  if(k==='humor'||k==='honesty')state[k]=v
 })
 dialog.addEventListener('change',e=>{if(['humor','honesty'].includes(e.target.dataset.slide))setting(e.target.dataset.slide)})
 document.addEventListener('click',e=>{
  const target=e.target.closest('button[data-do]')
  if(target&&!dialog.contains(target)&&edge.has(state.panel)&&target.dataset.do===state.panel){close();return}
  if(target)act(target.dataset.do)
  if(e.target===dialog&&state.panel!=='end')close()
 })
 function poll(){
  if(!state.panel)return
  if(edge.has(state.panel)){
   if(g.eva||g.fall||g.seal||g.dockCountdown){close();return}
   if(context!==flightContext()){
    if(state.panel==='control'&&g.assisting||['landing','itinerary'].includes(state.panel)){close();return}
    show(state.panel)
    return
   }
   if($('forecast')&&performance.now()>=nextPrediction)predict()
  }
  const readings=$('sensorReadings')
  if(readings){
   const d=sensors(g)
   let status=line('Crew',d.crew)+line('Vessel',d.state)+line('Aft hatch',d.hatch)+(g.surface?.airlock?line('Airlock',g.surface.airlock.pressure.toFixed(1)+' kPa'):'')+(g.inRanger?line('Floor port','Sealed'):'')+line('Control',d.controls)+line('Engine',d.engine)+line('Main / lift',Math.round(d.main*100)+'% / '+Math.round(d.lift*100)+'%')+line('Translation jets',Math.round(d.rcs*100)+'%')+line('Propellant',g.realisticFuel?d.fuel.toFixed(2)+'%':'∞')+line('Gear',d.gear)+(d.altitude==null?'':line('Altitude',Math.round(d.altitude)+' m')+line('Sink rate',d.sink.toFixed(1)+' m/s'))+(Number.isFinite(d.hazard)?line('Wave front',d.hazard<=0?'Passing':eta(d.hazard)):'')
   if(d.pressure!=null)status+=line('Water remaining',Math.ceil(d.water*100)+'%')+line('Purge pressure',Math.round(d.pressure*100)+'%')
   if(readings.innerHTML!==status)readings.innerHTML=status
   if($('teamStatus')){
    $('teamStatus').textContent=g.surface.botActivity||'Standing by'
    $('readingCount').textContent=g.surface.readings
   }
  }
  if($('engine')){
   const values={graphicsLevel:tuning.quality.label+' detail',frameLimit:tuning.fps?tuning.fps+' fps limit':'Display rate',engine:options.backend()}
   for(const [id,value] of Object.entries(values))if($(id).textContent!==value)$(id).textContent=value
  }
  if($('link')){
   $('link').textContent=sound.failed?'Audio unavailable':sound.ready?'Co-pilot · Online':'Loading voice'
   dialog.querySelector('[data-do=retry]').hidden=!sound.failed
  }
 }
 return {state,show,close,act,poll,syncSound,collapse,get paused(){return !!state.panel&&!edge.has(state.panel)}}
}
