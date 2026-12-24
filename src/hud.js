import {contactRange} from './rendezvous'
import {recoveryAction} from './swell'
import {nextShelf,clearance} from './ice'
import {mountName} from './mounts'
import {atPilotSeat,airlockReady,airlockOpen} from './airlock'
import {hatchLabel} from './sensors'
import {withinReach} from './companion'
import {engineLabel,propulsion,relativeSpeed} from './power'
import {atPort,atSurveyUnit,sampleRange,risk,onHull} from './landing'
import {surveyUnit} from './terrain'
import {solarPlan} from './solar'
import {eta} from './transfers'
import {rooms,placeName} from './layout'
import {icon} from './icons'
import {arrivalCalls} from './lines'
import {build,buildDate} from './version'
import {solarNames,destinations,secs,earthTime,localHour,U,lostHold,timeFactors,dockDecisionSeconds} from './flight'
import {horizon,clamp,V} from './render'
import * as T from 'three'
export function sectionName(id){
 const i=+id.slice(1)
 return id[0]==='E'?(rooms[i]||'Access spine'):['Ranger cabin','Aft lock','Port engine','Starboard engine','Port wing','Starboard wing'][i]
}
export const $=s=>document.getElementById(s)
export const rangerLabel=g=>g.inRanger?'Undock Ranger':'Teleport to Ranger'
export const key=k=>'<kbd>'+k+'</kbd>'
export const btn=(act,body,title='',klass='')=>`<button class="${klass}" data-do="${act}"${title?` title="${title}" aria-label="${title}"`:''}>${body}</button>`
export function linkedActions(g){
 if(!g.linked||g.fall||g.dead||g.eva)return ''
 const helm=g.inRanger||g.aboardWalk?btn('toHelm','<span>Teleport to helm</span>'+key('O'),'Teleport to Endurance pilot seat','rangerAction'):''
 return helm+btn(g.inRanger?'undock':'toRanger',rangerLabel(g)+(g.freeCamera?'':' '+key('U')),rangerLabel(g),'rangerAction')
}
const tool=(a,i,t)=>btn(a,icon(i,20),t,'tool')
const label=(i,txt)=>icon(i,15)+'<span>'+txt+'</span>'
const keys=(k,t)=>'<span>'+k.split(' ').map(key).join('')+'<em>'+t+'</em></span>'
const quick=(action,image,title,hotkey='')=>btn(action,icon(image,18)+'<span>'+title+'</span>'+(hotkey?key(hotkey):icon('arrow',15)),title,'quick')
export function setup(compact){
 const shade=document.createElement('div')
 shade.id='vision';shade.hidden=true;shade.setAttribute('aria-hidden','true')
 $('hud').after(shade)
 $('hud').innerHTML=`
 <header>
 <div class="brand">${icon('logo',40)}<b>GARGANTUA</b></div>
 <button id="cameraToggle" aria-expanded="false" aria-label="Camera views" aria-controls="cameraViews">${icon('camera',22)}${icon('down',12)}</button>
 <nav id="cameraViews" aria-label="Camera views">${['Cockpit','Chase','Free cam'].map((l,i)=>btn('view'+(i+1),icon(['cockpit','chase','free'][i],17)+'<span>'+l+'</span>',l+' ('+(i+1)+')','camera')).join('')}${btn("mounts",icon("camera",17)+"<span>Mounts</span>","Cycle mounted cameras (4–8)","camera")}<button id="dockCam" class="camera" data-do="view7" aria-label="Dock cam (7)" title="Dock cam (7)" hidden>${icon('orbit',17)}<span>Dock cam</span></button><button id="cameraRate" data-do="cameraRate" title="Cycle free cam speed (Shift)" hidden><b id="rateValue"></b></button></nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${icon('menu',18)}<span>Flight menu</span>${icon('down',15)}</button>
  ${btn('full',icon('full',20)+'<span>Enter fullscreen</span>','Enter fullscreen','tool')}${tool('pause','pause','Pause (Esc)')}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   <button id="dockShortcut" class="quick" data-do="dock" hidden>${icon('orbit',18)}<span>Dock to Endurance</span>${icon('arrow',15)}</button>
   <div id="crewOptions"></div>
   ${quick('settings','settings','Flight settings')}${quick('help','keys','Controls','?')}
   ${quick('sound','sound','Sound','M')}${quick('hideHud','eye','Hide HUD','H')}
   ${quick('credits','download','Credits & downloads')}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="sightTarget" hidden></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station • Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${icon('speed',15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${label('fuel','Fuel')}</small><output id="fuel">∞</output><sub id="fuelUnit"></sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div id="clockRail">
 <div id="actions"></div>
 <button class="tars" data-do="tars" aria-label="Talk to TARS" aria-keyshortcuts="E"><span class="vox">${icon('wave',21)}</span><span><span class="talkLabel">Talk to </span>TARS</span>${key('E')}</button>
 <div class="instruments right">
 <div class="clock"><small>${label('clock','Ship time')}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${label('earth','Earth time')}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 <div id="localHour"></div>
 </div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-describedby="timeValue" aria-controls="timeChoices" aria-expanded="false">${icon('time',17)}<span id="timeValue">1×</span>${icon('down',14)}</button>
  <div id="timeChoices" hidden>${timeFactors.map(k=>btn('warp'+k,k+'×','Set speed to '+k+'×')).join('')}</div>
 </div>
 <div id="flightData" hidden>
  <button id="flightBrief" aria-expanded="false" aria-controls="instruments" aria-label="Flight details" aria-describedby="briefTitle briefValue"><span><strong id="briefTitle"></strong><span id="briefValue"></span></span></button>
  <div id="instruments">
   <div id="mobileGuide"></div><div id="entryBand"></div><span id="flightReadings"></span><span id="clocks"></span>
   <button id="routeInfo" data-do="location">System data</button>
  </div>
 </div>
 <div id="spinMatch" hidden></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${icon('cockpit',18)} Leave seat ${key('F')}</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button id="arrivalRanger" data-do="toRanger" hidden>Teleport to Ranger</button>
   <button data-do="land">TARS landing ${key('X')}</button>
   <button data-do="manualEntry">Fly manually</button>
   <button data-do="stayOrbit">Stay in orbit</button>
  </div>
 </aside>
 <aside id="coursePrompt" hidden>
  <div role="status"><b id="courseName"></b><span id="courseEstimate"></span></div>
  <button data-do="resumeCourse">Resume course</button>
  <button data-do="dropCourse">Cancel course</button>
  <button data-do="foldCourse" title="Minimize" aria-label="Minimize course prompt">−</button>
  <button data-do="unfoldCourse" title="Show paused course" aria-label="Show paused course">Course paused</button>
 </aside>
 <div id="subtitle"></div>
 <footer>
 <div id="flightKeys" class="legend">${keys('W S','Thrust')+keys('A D','Strafe')+keys('← →','Roll')+keys('↑ ↓','Pitch')+keys('Shift','Boost')+keys('Space','Brake')}</div>
 <div id="cameraKeys" class="legend" hidden>${keys('I J K L','Move cam')+keys('U N','Height')+keys('W A S D','Fly')+keys('Shift','Speed')+keys('Drag','Look')}</div>
 <button id="mobileSleep" data-do="sleep" aria-label="Sleep to arrival" hidden>Sleep</button><button id="mobilePilot" data-do="autopilot" hidden></button><button id="trimToggle" aria-expanded="false" aria-controls="trim" hidden>Roll</button>
 <div class="buildStamp">v${build.version} · Updated <time datetime="${new Date(build.time).toISOString()}">${buildDate}</time></div>
 <button id="gameUpdate" hidden type="button" title="Update and resume from this position"></button>
 ${btn('map',icon('orbit',21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+key('G'),'Open system map (G)','map')}
 </footer>
`
 const talk=document.querySelector('#hud .tars'),tools=document.querySelector('#hud .tools')
 const full=tools.querySelector('[data-do=full]')
 function placeControls(){
  full.className=compact.matches?'quick':'tool'
  if(compact.matches){
   $('spinMatch').after($('actions'))
   document.querySelector('#hud footer').prepend(talk)
   tools.prepend($('warp'))
   $('crewOptions').after(full)
  }else{
   $('clockRail').prepend($('actions'),talk)
   $('meters').after($('warp'))
   $('optionsToggle').after(full)
  }
 }
 placeControls()
 compact.addEventListener('change',placeControls)
}
function put(k,v){let el=$(k);if(el.textContent!=v)el.textContent=v}
function ball(g){
 let c=$('attitude').getContext('2d')
 c.setTransform(2,0,0,2,210,136);c.clearRect(-105,-68,210,136)
 function arc(r,a,b,col,l=1){c.beginPath();c.arc(0,0,r,a,b);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
 function line(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 let {x,y,z}=new T.Euler().setFromQuaternion(g.view===3?g.freeQ:g.q,'YXZ'),gold='#ffc577',wh='#d4dae1',faint='#939fab80'
 arc(43,0,Math.PI*2,faint)
 c.save();c.clip();c.rotate(z)
 let dy=x*28
 c.fillStyle='#19253288';c.fillRect(-45,-90,90,90+dy)
 c.fillStyle='#55402d66';c.fillRect(-45,dy,90,90)
 for(let i=-4;i<=4;i++){
  let h=dy+i*10
  line(-44,h,44,h,i===0?'#edf0efba':'#ddeeff2e',.7)
  if(i)line(-8,h,8,h,'#e1eaff94',1)
 }
 for(let i=-3;i<=3;i++){
  let k=Math.sin(i*.62+y%0.62)
  c.beginPath();c.moveTo(0,-43);c.bezierCurveTo(k*56,-26,k*56,26,0,43);c.strokeStyle='#d5e0eb40';c.lineWidth=.72;c.stroke()
 }
 c.restore()
 for(let i=0;i<60;i++){
  c.save();c.rotate(i*Math.PI/30);line(0,-47,0,i%5?-49:-53,i%5?faint:wh,i%5?.84:1.3);c.restore()
 }
 for(let s of [-1,1]){
  line(s*56,0,s*78,0,wh)
  line(s*22,0,s*8,0,gold,1.8);line(s*8,0,s*5,4,gold,1.8)
  for(let i of [-2,-1,1,2])line(s*58,i*7,s*(i%2?61:64),i*7,faint)
 }
 arc(2,0,Math.PI*2,gold,1.5)
 c.beginPath();c.moveTo(0,-47);c.lineTo(-4,-56);c.lineTo(4,-56);c.closePath();c.fillStyle=gold;c.fill()
}
function dockDecision(){
 return '<div class="guidance docking dockDecision" role="group" aria-label="Auto Dock">'+
  '<strong>Auto Dock</strong><span id="dockSeconds" role="timer"></span>'+
  btn('dockYes','Yes '+key('Y'),'Start automatic docking')+
  btn('dockNo','No '+key('N'),'Dock manually')+'</div>'
}
let old='',lastReq,estimateAt=0
// Hold the same button through a press, even if a speed or countdown
// changes between pointerdown and click.
function syncActions(box,content){
 const next=content.children
 if(box.children.length!==next.length||[...next].some((el,i)=>{
  const prior=box.children[i]
  return prior.tagName!==el.tagName||prior.dataset.do!==el.dataset.do||prior.id!==el.id
 })){
  box.replaceChildren(content)
  return
 }
 for(let i=0;i<next.length;i++){
  const prior=box.children[i],item=next[i]
  if(prior.className!==item.className)prior.className=item.className
  for(const name of ['title','aria-label']){
   const nextValue=item.getAttribute(name)
   if(prior.getAttribute(name)===nextValue)continue
   if(nextValue==null)prior.removeAttribute(name)
   else prior.setAttribute(name,nextValue)
  }
  if(prior.innerHTML===item.innerHTML)continue
  prior.innerHTML=item.innerHTML
  if(item.dataset.do==='autopilot')stopCue(prior)
 }
}
const briefActions={undock:'Undock',toRanger:'Ranger',toHelm:'Helm',entryOptions:'Descent',engine:'Start engines',cancelRelease:'Cancel',dock:'Auto dock',scan:'Scan',exit:'Hatch',transit:'Passage',scopeOff:'Exit',guideHome:'Locate',surveyUnit:'Inspect',collect:'Recover',floatSpoke:'Float'}
function arrangeActions(markup,small,g,details){
 const state=[small,details,g.engine==='off',!$('warp').hidden,!!g.dockCountdown,$('leaveSeat').hidden,markup].join('|')
 if(state===old)return
 old=state
 const template=document.createElement('template')
 template.innerHTML=markup
 const content=template.content,crew=document.createDocumentFragment(),guide=document.createDocumentFragment()
 if(small){
  // When piloting, leave one relevant action at the edge of the view.
  // Secondary actions stay in the flight menu with their full names.
  const buttons=[...content.children].filter(b=>b.tagName==='BUTTON')
  const urgent=buttons.find(b=>['cancelRelease','bail','exit','ladder','collect','surveyUnit','scopeOff','drain','ignite','purge'].includes(b.dataset.do))
  const primary=urgent||buttons.find(b=>b.dataset.do==='undock')||buttons.find(b=>b.id==='seatPrompt')||
   buttons.find(b=>b.dataset.do==='engine'&&g.engine==='off')||
   buttons.find(b=>!['autopilot','stand','tars','engine','toHelm'].includes(b.dataset.do))||
   buttons.find(b=>b.dataset.do==='stand'&&$('leaveSeat').hidden)
  for(const button of buttons){
   const cmd=button.dataset.do
   if(cmd==='autopilot'){
    button.remove()
   }else if(button!==primary||!$('warp').hidden){
    if(cmd==='stand'&&!$('leaveSeat').hidden){button.remove();continue}
    button.className='quick'
    crew.append(button)
   }else{
    const label=button.id==='seatPrompt'?'Sit':cmd==='scan'&&g.scan?'Scanning':briefActions[cmd]
    if(label){
     const key=button.querySelector('kbd')
     key?.remove()
     const full=button.textContent.trim()
     button.title=full;button.setAttribute('aria-label',full)
     button.textContent=label
     if(key)button.append(key)
    }
   }
  }
  if(details&&!g.dockCountdown)guide.append(...content.querySelectorAll('.guidance'))
 }
 syncActions($('actions'),content)
 syncActions($('crewOptions'),crew)
 syncActions($('mobileGuide'),guide)
}
function stopCue(button){
 for(const effect of button.getAnimations())if(effect.id==='takeControl')effect.cancel()
}
export function cueTakeControl(){
 const button=$('actions').querySelector('[data-do="autopilot"]')||$('mobilePilot')
 if(button.hidden||button.getAnimations().some(a=>a.id==='takeControl'))return
 const dim={boxShadow:'0 0 0 0 #ffbb6e00, inset 0 0 0 1px #ffbb6e00',borderColor:'#ffbb6e75',easing:'ease-in-out'}
 const lit={boxShadow:'0 0 14px 2px #ffbb6e70, inset 0 0 0 1px #ffcb88',borderColor:'#ffdb9a',easing:'ease-in-out'}
 button.animate([dim,lit,dim],{id:'takeControl',duration:1150})
}
function manualPrompt(g,small){
 const req=g.interrupted,el=$('coursePrompt')
 el.hidden=!req?.prompt||g.fall||g.dead||g.surface||g.seal||g.linked&&g.walk
 if(el.hidden)return
 el.classList.toggle('folded',req.folded??small)
 if(req===lastReq&&g.t<estimateAt)return
 lastReq=req;estimateAt=g.t+3
 const name=req.type==='solar'?solarName(req.destination):req.type==='tour'?'scenic orbit':destinations[req.id][0]
 put('courseName','TARS · '+name+'?')
 const plan=req.type==='solar'?solarPlan(g,req.destination):(req.type==='fly'||req.type==='cross')&&req.id!==1?g.plan(req.id,req.via):null
 put('courseEstimate',plan?.solar?eta(plan.duration):plan?eta(plan.duration+plan.dockingTime)+(g.realisticFuel?' · '+(plan.cost+.04*plan.rangerCost).toFixed(2)+' t':''):'Manual control')
}
const solarName=i=>solarNames[i]||(i===8?'Wormhole':'Endurance')
// Use the active leg. The last arrival may still be a different planet.
export function routeBrief(leg){
 if(!leg||leg.type!=='tour'&&!leg.curve)return null
 const orbit=leg.type==='tour'
 const name=leg.solar?solarName(leg.destination):destinations[leg.id][0]
 const phase=orbit?'Orbit':leg.braking?'Braking':'Arrival'
 const remaining=eta(leg.duration-leg.elapsed)
 return {name,orbit,remaining,summary:phase+' · '+remaining.split(' ',2).join(' ')}
}
function spinVision(g){
 const risk=g.spinRisk,shade=$('vision')
 const depth=risk?.blackout?1-Math.min(1,risk.wake/1.4):risk?.exposure||0
 shade.hidden=depth<=0
 if(shade.hidden)return
 // Peripheral vision closes first. Two slow blinks leave the center
 // readable until the final fade. Recovery opens the field just once.
 const blink=risk.blackout?0:Math.pow(Math.sin(depth*2*Math.PI),8)
 shade.style.setProperty('--field',Math.max(1,80-76*depth)+'%')
 shade.style.setProperty('--lid',Math.max(1,(80-76*depth)*(1-.84*blink))+'%')
 shade.style.opacity=String(Math.min(1,depth*2.7))
 shade.style.setProperty('--dark',Math.max(0,(depth-.68)/.32))
}
export function updateHud(g,camera,sound,small){
 spinVision(g)
 const st=g.arrival,route=routeBrief(g.auto)
 const dockButton=!g.ringLost&&!g.walk&&!g.surface&&!g.fall&&(g.auto?.legs||g.seal||g.docked||(!g.carrier&&g.sol===g.stationSol&&g.range<125))
 $('dockCam').hidden=!dockButton
 $('dockShortcut').hidden=!g.canDock
 const atHub=g.view===7&&dockButton
 document.querySelectorAll('.camera').forEach((el,i)=>{
  const current=String(i===4?!!atHub:i===3?g.view>=4&&!atHub:g.view===i+1)
  if(el.getAttribute('aria-current')!==current)el.setAttribute('aria-current',current)
  if(i===3){
   el.disabled=!!g.surface?.out
   const span=el.querySelector('span'),txt=atHub?'Mounts':mountName(g)||'Mounts'
   if(span.textContent!==txt){
    span.textContent=txt
    el.title=txt+' · Cycle mounted cameras (4–8)'
    el.setAttribute('aria-label',el.title)
   }
  }
  if(i<2){
   const name=(g.surface?.out?['Helmet','Third person']:['Cockpit','Chase'])[i]
   const label=el.querySelector('span')
   if(label.textContent!==name){label.textContent=name;el.title=name;el.setAttribute('aria-label',name)}
  }
 })
 const sight=$('sightTarget')
 let target=0,nearest=Infinity
 if(!g.surface&&!g.entry&&!g.sol&&!g.walk&&!g.fall&&!g.eva&&!g.offerEntry&&g.view<=3&&!g.auto){
  for(let i=2;i<=5;i++){
   const point=g.body[i].clone().multiplyScalar(U)
   point.project(camera)
   const offset=Math.hypot(point.x*camera.aspect,point.y)
   if(point.z>0&&point.z<1&&offset<.22*Math.min(1,camera.aspect)&&offset<nearest){target=i;nearest=offset}
  }
 }
 sight.hidden=!target
 if(target){sight.dataset.do='chart'+target;put('sightTarget',destinations[target][0])}
 const report=$('damageAlert')
 report.hidden=!g.damage.length
 if(!report.hidden){
  const leak=Object.entries(g.sections).filter(([,s])=>s.area>0).sort((a,b)=>a[1].pressure-b[1].pressure)[0]
  const line=g.ringLost?'Endurance lost':leak?sectionName(leak[0])+' · '+leak[1].pressure.toFixed(1)+' kPa':'Ranger hull · '+Math.ceil(g.integrity)+'%'
  const label=line+'   ›'
  if(report.textContent!==label)report.textContent=label
 }
 const free=g.freeCamera
 $('flightKeys').hidden=free
 $('cameraKeys').hidden=!free
 if(free&&g.walk){
  const km=g.freeSpeed>=1000,rate=km?g.freeSpeed/1000:g.freeSpeed
  put('speedLabel','Camera speed')
  put('speedUnit',km?'km/s':'m/s')
  put('speed',String(+rate.toFixed(rate>=100?0:rate>=10?1:2)))
 }else if(g.enduranceChase){
  const speed=g.maneuverSpeed,km=speed>=1000
  put('speedLabel','Local speed')
  put('speedUnit',km?'km/s':'m/s')
  put('speed',(km?speed/1000:speed).toFixed(speed>=100000?0:2))
 }else{
  const relative=relativeSpeed(g)
  // Inside the horizon no observer can hold still, so speed is shown as the light speed reached at the crossing.
  const local=relative?(g.docked?0:g.vel.length()*U):g.speed*1000
  const km=g.fall||local>=1000
  const max=g.atSpeedLimit
  put('speedLabel',g.fall?'Infall':max?'Speed · Max':'Speed')
  put('speedUnit',km?'km/s':'m/s')
  put('speed',g.fall?'299,792':(km?local/1000:local).toLocaleString('en-US',{maximumFractionDigits:local>=100000?0:2}))
 }
 put('fuel',g.realisticFuel?Math.ceil(g.carrier||g.enduranceChase?g.endFuel:g.fuel):'∞')
 put('fuelUnit',g.realisticFuel?'%':'')
 const {rcs,activity,label,percent}=propulsion(g)
 const drifting=g.auto?.legs&&activity<.0005&&g.vel.length()*U>.02
 const liveLabel=g.liftAxis&&g.liftPower&&!activity?'Lift':drifting?'Coasting':(g.auto?g.auto.boost:g.boosting)&&label==='Thrust'&&activity>.01?'Boost':label
 put('propulsionLabel',free&&g.carrier&&liveLabel==='Thrust'?'Endurance':liveLabel)
 put('thrust',liveLabel==='Lift'?Math.round(100*g.liftPower)+'%':percent)
 $('burn').style.width=(liveLabel==='Lift'?g.liftPower:activity)*100+'%'
 put('shiptime',secs(g.local))
 const visit=g.surface?.id===2
 const elapsed=earthTime(visit?g.surface.t*g.rate:g.far)
 const clockLabel=$('earth').previousElementSibling
 if(clockLabel.dataset.visit!==String(visit)){clockLabel.dataset.visit=String(visit);clockLabel.lastChild.textContent=visit?'Earth · Visit':'Earth · Mission'}
 put('earth',elapsed)
 put('dilation',(g.rate>=100?Math.round(g.rate).toLocaleString('en-US'):g.rate.toFixed(3))+'×')
 put('localHour',localHour(g.rate))
 $('meters').classList.toggle('planetTime',!!(g.entry||g.surface))
 put('status',g.enduranceChase?'Manual flight':g.fall?'Signal fading':g.docked?'Docked':g.walk?'Cabin':g.view===3?'Free camera':g.auto?'Autopilot':g.vel.length()>.0001?'In flight':'Stable orbit')
 put('name',g.carrier||g.enduranceChase?'Endurance':g.sol?'Saturn':destinations[g.docked||g.auto?.legs?1:st][0])
 let dist=(g.r-horizon(g.spin))*147.66
 const rotation=g.weightless?'0 rpm · Zero gravity':(g.ringRate*30/Math.PI).toFixed(2)+' rpm'
 put('class',g.carrier||g.enduranceChase?(g.walk?placeName(g):g.weightless?rotation:'Ranger secured · '+rotation):g.sol?'Solar system':g.docked?'Endurance station':g.auto?.legs?'Hub approach':st?destinations[st][1]:g.fall?'Inside the event horizon':(dist>1000?(dist/1000).toFixed(2)+'B':Math.max(0,dist).toFixed(1)+'M')+' km to horizon')
 let p=g.body[1].clone().multiplyScalar(U).project(camera)
 const now=performance.now()
 const centered=g.view>=1&&g.view<=3&&!g.walk&&!g.ringLost&&!g.carrier&&!g.surface&&!g.entry&&!g.docked&&!g.fall&&g.sol===g.stationSol&&g.range>=120&&p.z>=0&&p.z<=1&&Math.hypot(p.x,p.y)<.38
 if(centered){
  if(g.markerLast==null||now-g.markerLast>30000)g.markerUntil=now+4500
  g.markerLast=now
 }
 $('marker').hidden=!centered||now>=g.markerUntil
 $('marker').style.left=((p.x+1)*50)+'%';$('marker').style.top=((1-p.y)*50)+'%'
 put('range',g.range>1000?(g.range/1000).toFixed(1)+' km':Math.round(g.range)+' m')
 let n=g.alarm||(g.t<g.until?g.notification:'')
 if(route?.orbit&&n==='Scenic orbit · '+route.name)n=''
 const overspeed=g.carrier&&!g.auto&&g.spinRisk&&!g.spinRisk.wake&&!g.unconscious
 if(overspeed){
  const left=g.ringRate>0
  const control=small?(left?'Roll left':'Roll right'):(left?'Hold ←':'Hold →')
  const warning=Math.abs(g.ringRate)*30/Math.PI>=13?'Endurance · Ring failure imminent':'Endurance · Excessive spin'
  n=warning+' · '+g.pilotG.toFixed(1)+' g · '+(g.aboardWalk?'Return to helm':control+' to slow')
 }
 if(g.fall)n=g.lostAt===null?'Horizon crossed    /    Hull failing':'Horizon crossed    /    Signal loss in '+Math.max(0,lostHold-(g.fall-g.lostAt)).toFixed(1)+' s'
 if(g.view===8)put('class','Ranger · Floor port sealed')
 if(g.walk&&g.inRanger&&!g.surface&&g.walkPos.z>3.32)put('class','Airlock · Floor port sealed')
 put('notice',n);$('notice').className=/hull damage/i.test(n)?'warning hullAlert':g.alarm||g.fall||overspeed?'warning':''
 const seat=atPilotSeat(g)
 const gap=Math.max(0,g.range-contactRange)
 const distance=gap<5?Math.round(gap*100)+' cm':gap.toFixed(1)+' m'
 // Keep this control independent of the frequently replaced guidance panel.
 const assistedSeat=g.view===1&&(g.assisting||g.seal)&&g.canStand
 $('leaveSeat').hidden=!assistedSeat
 const apLabel=g.assisting?'Take control':'Engage autopilot'
 const ap=()=>btn('autopilot',apLabel+' '+key('T'),apLabel)
 let a='',approach=''
 if(g.auto)a=ap()
 else if(g.canBail)a=btn('bail','Bail out')
 else if(g.walk&&!g.linked)a=''
 else if(st&&!g.sol&&!g.scans.includes(st))a=btn('scan',g.scan?'Scanning '+Math.floor(g.scan/3*100)+'%':'Scan '+destinations[st][0]+' '+key(st===5?'X':'Q'))
 else if(st===5)a=btn('transit',(g.sol?'Return through passage':'Travel to Saturn')+' '+key('X'))
 else if(g.view===1&&!g.linked&&!g.entry&&!assistedSeat)a=btn('stand','Leave seat '+key('F'))
 if(g.linked){
  if(g.view===1){
   put('status',g.walk?'On foot':g.auto?'Autopilot':'Docked')
   put('name',g.inRanger?'Ranger':'Endurance')
   put('class',g.inRanger?(g.walkPos.z>3?'Aft passage · To hub':'Flight deck · Docked to Endurance'):(g.walk?placeName(g):g.weightless?rotation:'Command deck · '+rotation))
  }
  if(!g.aboardWalk&&!assistedSeat)a+=btn('stand','Leave seat '+key('F'))
 }
 if(!g.ringLost&&!g.surface&&g.range<125&&!g.docked&&g.sol===g.stationSol&&!g.fall){
  if(g.departure&&g.closing<-.01&&!g.auto){
   put('class','Port '+distance+' · Separating '+(-g.closing).toFixed(1)+' m/s')
   a+=btn('dock','Auto Dock '+key('X'))
  }else a='<div class="guidance">Port '+distance+' · Offset '+g.offset.toFixed(1)+' m<br>Closing '+g.closing.toFixed(1)+' m/s · Aim '+g.alignment.toFixed(0)+'°<br>Roll Δ '+g.phase.toFixed(0)+'° · Spin Δ '+g.spinError.toFixed(1)+'°/s</div>'+(g.auto?a:btn('dock','Auto Dock '+key('X')))
 }
 if(st>=2&&st<=4&&!g.auto&&(!g.walk||g.entry)&&!g.sol&&!g.surface&&!g.fall&&!g.seal){
  const e=g.entry,aboard=g.docked||g.carrier
  if(aboard){if(!g.offerEntry&&g.inPlanetOrbit)a+=btn('entryOptions','Enter '+destinations[st][0]+' '+key('X'),'Undock and plan descent')}
  else if(g.range>=125||e||g.manualEntry||g.guided){
   put('status',g.departure?.guiding?'TARS · Departure':e?(g.guided?'TARS · Descent':'Local flight'):'Planetary orbit')
   put('class',Math.max(0,g.altitude/1000).toFixed(2)+' km above surface')
   const local=g.maneuverSpeed,km=local>=1000
   const velocity=(km?local/1000:local).toFixed(km?2:1)
   put('speedLabel','Local speed');put('speedUnit',km?'km/s':'m/s')
   put('speed',velocity)
   let rate=e?Math.abs(e.sink).toFixed(1)+' m/s '+(e.sink<0?'climb':'descent'):'Aim at the planet · Hold W'
   let stage=e?(e.departing?'Ascent to orbit':e.braking?'Entry braking':e.density>0?'Atmospheric entry':'Orbital approach'):destinations[st][0]
   let band=''
   if(e?.band){
    const {rate,min,max,pitch,desired,warning}=e.band
    const hint={hotentry:'Too fast · Brake B',lowentry:'Too slow · Thrust W',steep:'Steep · Pitch up',shallow:'Shallow · Pitch down'}[warning]||'On profile'
    const bar=(val,lo,hi,limit)=>'<div class="band"><i style="left:'+100*lo/limit+'%;width:'+100*(hi-lo)/limit+'%"></i><b style="left:'+clamp(val/limit*100,1,99)+'%"></b></div>'
    band=bar(rate,min,max,max*1.25)+'Nose down '+pitch.toFixed(0)+'° · Aim '+desired.toFixed(0)+'°'+bar(pitch,desired-10,desired+10,90)+'<strong class="'+(warning?'caution':'nominal')+'">TARS · '+hint+'</strong>'
   }
   if(e)approach=stage+' · '+Math.round(g.altitude).toLocaleString('en-US')+' m<br>'+rate+band
   else if(g.departure?.guiding)approach=(g.departure.bypass?'Passing outside the ring':'Clearing Endurance')+' · '+Math.round(g.range)+' m'
   a=ap()+(!e&&!g.guided&&g.range>=125?a:'')

  }
 }
 const matching=g.auto?.legs&&(g.auto.spinLocked||g.auto.stage==='Matching spin')
 $('spinMatch').hidden=!small||!matching||!!g.dockCountdown
 if(g.auto?.legs){
  const rollRate='Roll '+(g.omega.z*180/Math.PI).toFixed(1)+'°/s'
  if(!$('spinMatch').hidden)put('spinMatch',rollRate+'\nSpin Δ '+g.spinError.toFixed(1)+'°/s')
  let d=g.auto
  const coast=d.drive===0&&d.peakThrust>0
  const brakeLeg=d.legs.find(l=>l.time>=d.elapsed&&(l.damping||l.brakeBurn||l.drive<0))
  const power=rcs?percent+' RCS':activity<.0005?'':percent+(label==='Reverse'?' reverse':d.boost?' boost':' thrust')
  const speed=g.vel.length()*U
  const velocity=gap<5?Math.round(g.closing*100)+' cm/s':speed>=1000?(speed/1000).toFixed(2)+' km/s':speed.toFixed(2)+' m/s'
  const detail=matching?['Roll Δ '+g.phase.toFixed(1)+'°','Spin Δ '+g.spinError.toFixed(1)+'°/s']:
   coast&&brakeLeg?['Thrust 0%','Brake in '+eta(brakeLeg.time-d.elapsed)]:
   ['Offset '+g.offset.toFixed(1)+' m','Aim '+g.alignment.toFixed(1)+'°']
  const delay=d.type==='return'&&d.dockCountdown==null?dockDecisionSeconds:0
  const rows=[['TARS · '+(d.stage||'Rendezvous'),power],[distance+' to port',velocity],detail,[rollRate,eta(d.duration-d.elapsed+delay)]]
  a=(g.dockCountdown?dockDecision():'<div class="guidance docking">'+rows.map(([left,right])=>'<div><span>'+left+'</span><span>'+right+'</span></div>').join('')+'</div>')+ap()
 }
 if(g.auto?.curve){
  let trip=g.auto
  if(trip.solar){put('name',solarName(trip.destination));put('class','Solar System · Transfer')}
  a='<div class="guidance">'+(trip.via?(trip.passed?'Flyby complete':'Flyby · '+destinations[trip.via][0])+'<br>':'')+(g.carrier?'Endurance':'Ranger')+' · '+(trip.braking?'Braking':'Accelerating')+' · '+(g.carrier?2:1)+'g<br>'+eta(trip.duration-trip.elapsed)+' to arrival</div>'+ap()
 }
 if(!g.surface&&!g.fall&&!g.carrier&&!g.docked&&!g.entry&&!g.walk&&!g.auto&&!g.seal&&!g.guided){
  if(g.engine==='start'||g.engine==='stop')a='<div class="guidance">'+engineLabel(g)+' · '+Math.round(g.spool*100)+'%</div>'

 }
 $('warp').hidden=free||!g.auto||g.auto.type==='dive'||!!g.seal
 $('timeToggle').hidden=free
 $('cameraRate').hidden=!free&&!(g.surface&&g.view===3)
 if(g.surface&&g.view===3)put('rateValue',(g.surface.cameraRate||12)+' m/s')
 if(free)put('rateValue',g.travelSpeed>=1000?g.travelSpeed/1000+' km/s':g.travelSpeed+' m/s')
 $('timeToggle').disabled=!!g.dockCountdown
 if(g.dockCountdown)put('timeValue','1×')
 if(free||$('warp').hidden||g.dockCountdown){
  if(!$('timeChoices').hidden){$('timeChoices').hidden=true;$('timeToggle').setAttribute('aria-expanded','false')}
 }else{
  put('timeValue',g.warp+'×')
  for(const button of $('timeChoices').children){
   const selected=button.dataset.do==='warp'+g.warp
   if(selected!==button.classList.contains('chosen')){
    button.classList.toggle('chosen',selected);button.setAttribute('aria-pressed',String(selected))
   }
  }
 }
 if(g.auto?.next)a='<div class="guidance">Next · '+destinations[g.auto.next.id][0]+'</div>'+a
 if(route?.orbit){
  put('name',route.name)
  put('class',destinations[g.auto.id][1])
  a='<div class="guidance">Scenic orbit · '+route.remaining+'</div>'+ap()
 }
 manualPrompt(g,small)
 $('centerHead').hidden=g.view!==1||g.walk||Math.hypot(g.yaw,g.pitch)<.08
 let s=g.surface
 document.body.classList.toggle('atmo',!!g.entry||!!s&&!s.out&&s.phase!=='landed')
 document.body.classList.toggle('surface',!!s)
 document.body.classList.toggle('outside',!!s?.out)
 document.body.classList.toggle('recovery',!!s?.flood&&s.flood!=='ready'&&s.phase==='landed')
 document.body.classList.toggle('descending',s?.phase==='down')
 $('impact').style.opacity=s?.impact?Math.min(1,s.impact*.91):0
 $('waypoint').hidden=!s?.out
 if(s){
  const down=s.phase==='down',up=s.phase==='up',warn=s.left<30
  put('status',down?(s.h>680?'Cloud deck':s.hover?'Hover':s.h<10?'Touchdown assist':'Final approach'):up?'Climbing':s.out?'EVA':s.id===2?'Water landing':'Landed')
  put('name',destinations[s.id][0])
  put('class',down||up?Math.round(s.h)+' m · '+Math.abs(s.sink).toFixed(1)+' m/s '+(s.sink<0?'↑':'↓'):s.out?'TARS · '+(s.botActivity||'Standing by'):'Ranger · Hatch sealed')
  $('marker').hidden=true
  a=''
  $('expedition').className=warn?'danger':''
  put('expedition',down?(g.gearTravel===1?'DESCENT   /   GEAR DOWN':'DESCENT   /   GEAR UP'):up&&s.h>60?'POWERED ASCENT':s.id===3?'MANN  /  0.80 g':s.id===4?'EDMUNDS  /  1.00 g':risk(s)+' arrival   '+eta(s.left))
  if(s.id===2&&s.left<=0&&!down)put('expedition',s.phase==='up'?'Powered ascent':'Swell passing')
  if((down||up)&&!s.impact){
   const ice=nextShelf(s)
   if(ice){
    const dx=ice.x-s.shipX
    const safe=clearance(s,ice)>1
    const dir=dx*Math.cos(s.yaw)>0?'Right →':'← Left'
    const hint=safe?'Gap aligned':(s.guided?'Correcting':dir)+' · '+Math.ceil(Math.abs(dx))+' m'
    a='<div class="guidance">Frozen cloud · '+Math.max(0,Math.round(Math.abs(s.h-ice.h)-24))+' m<br>'+hint+'</div>'
    $('expedition').classList.toggle('danger',!safe&&Math.abs(s.h-ice.h)<245)
   }
   a+=ap()
   if(up)put('expedition',s.manualLift?(s.hover?'Hover':g.liftPower>.01?'VTOL   /   Lift':'Coasting'):'TARS   /   Ascent')
  }
  if(s.phase==='landed'&&!s.impact){
   if(s.out&&s.inPassage){
    $('waypoint').hidden=true
    const wait=!airlockOpen(s)||s.closing
    const status=wait?hatchLabel(s,true):'Hatch open'
    put('status',s.depth<3?'Ranger cabin':s.depth<8.21?'Airlock':'Ramp')
    put('class',s.seatMotion?'Harness':status)
    if(!s.seatMotion&&(!seat||!s.crossed&&Math.cos(g.yaw-s.yaw)<0))
     a='<div class="guidance">'+(wait?status:s.crossed?'Walk between the seats':'Walk toward the ramp')+'</div>'
   }else if(s.out){
    const unit=s.id===3&&s.sample&&!g.surveyLog
    let home=s.sample&&!unit||warn||s.manualHome,port=atPort(s),d=sampleRange(s)
    if(home&&port)$('waypoint').hidden=true
    let target=home?onHull(s,0,10).setY(1.6):unit?V(surveyUnit.x,1.42,surveyUnit.z):V(13,2.38,-22)
    let dist=target.distanceTo(camera.position),screen=target.clone().project(camera)
    let direction=target.sub(camera.position).applyQuaternion(camera.quaternion.clone().invert())
    const m=$('waypoint'),behind=direction.z>=0
    m.style.left=(behind?(direction.x>0?82:18):clamp(50+screen.x*50,18,82))+'%'
    m.style.top=(behind?52:clamp(50-screen.y*50,34,64))+'%'
    const goal=unit?'Survey robot':'Wreckage'
    put('waypoint',(behind&&direction.x<0?'◀ ':'')+(home?'Hatch':goal)+' · '+Math.round(dist)+' m'+(behind&&direction.x>0?' ▶':''))
    if(atSurveyUnit(s)&&!g.surveyLog)a=btn('surveyUnit','Inspect robot '+key('X'))
    else if(!s.sample&&d<3)a=btn('collect','Recover recorder '+key('X'))
    if(port)a+='<div class="guidance">Walk up the ramp</div>'
    if((!port&&!a||port&&home)&&(!s.sample||unit)&&!warn)a+=btn('guideHome',home?'Locate '+goal.toLowerCase():'Locate Ranger')

   }else if(s.flood&&s.flood!=='ready'){
    const pct=Math.ceil(100*s.water)+'%'
    const riding=s.flood==='riding',pressure=Math.round(s.charge*100)+'%'
    const phase={riding:(s.surfing?'Sliding':Math.abs(s.heaveRate)<4&&s.heave>900?'Crest':'Rising')+' · '+Math.round(s.heave)+' m  /  '+Math.round(s.surfSpeed)+' m/s',drain:'Intakes flooded',draining:'Draining · '+pct,purge:'Water '+pct+'  /  Pressure '+pressure,ignite:'Dry  /  Pressure '+pressure,starting:'Ignition · '+Math.round(s.spool*100)+'%'}
    put('status',riding?'Wave contact':'Engine recovery')
    put('class',riding?(s.surfing?Math.round(s.runout)+' m across wave':'Hatch sealed'):(g.realisticFuel?g.fuel.toFixed(1)+'%':'∞')+' propellant')
    put('expedition',phase[s.flood])
    const action={drain:'Open drains',purge:g.realisticFuel?'Oxygen pulse · −0.75%':'Oxygen pulse',ignite:'Ignite engines'}[recoveryAction(g)]
    const hint=g.aboardWalk?'Return to the Ranger pilot seat':action?'':s.flood==='ignite'?(!g.fuel?'Fuel exhausted':'Ignition needs 78% pressure'):s.flood==='purge'?(g.fuel<.75?'Insufficient propellant':'Recharging'):''
    a=s.recovering?'<div class="guidance">TARS · Recovering engines</div>':(hint?'<div class="guidance">'+hint+'</div>':'')+(action?btn(s.flood,action+' '+key('X'),action):'')
   }else{
    const ready=airlockReady(s)
    put('class',!ready?hatchLabel(s,true):engineLabel(g)+' · '+Math.round(g.spool*100)+'%')
    if(!ready)a='<div class="guidance">'+hatchLabel(s,true)+'</div>'
    if(ready&&!s.launchQueued){
     if(g.aboardWalk){
      put('class',g.walkPos.z>3.3?'Airlock · Hatch sealed':'Ranger cabin · Hatch sealed')
      if(g.walk&&!g.seatMove)a=g.walkPos.z>=6.5?btn('exit','Open hatch '+key('X')):'<div class="guidance">Walk aft to open the hatch</div>'
     }else a=btn('stand','Leave seat '+key('F'))
    }else if(s.launchQueued)a=ap()
   }
  }
 }
 const current=s||g.entry
 const data=$('flightData')
 const readouts=!!current&&!s?.out&&!s?.impact&&!(s?.phase==='landed'&&g.aboardWalk)&&(!s?.flood||s.flood==='ready')
 const profile=$('entryBand')
 if(profile.innerHTML!==approach)profile.innerHTML=approach
 if(readouts){
  const gear=g.gearTravel===0?'Up':g.gearTravel===1?'Down':'Moving'
  // Show horizontal speed across the cloud boundary, separately from sink.
  const speed=s?Math.hypot(s.vx,s.vz):Math.sqrt(Math.max(0,current.velocity.lengthSq()-current.sink**2))
  const level=s?s.h:g.altitude
  const alt=level>=10000?(level/1000).toFixed(1)+' km':Math.round(level)+' m'
  const alert=s?.unsafe?'Brake':current.band?.warning?({steep:'Pitch up',shallow:'Pitch down',hotentry:'Brake',lowentry:'Thrust'})[current.band.warning]:''
  put('briefValue',(alert?alert+' · ':'')+alt+'\n'+(current.sink<0?'↑':'↓')+Math.abs(current.sink).toFixed(1)+' m/s')
  $('flightBrief').classList.toggle('caution',!!alert)
  const mode=current.hold!=null?'HOLD  '+current.hold.toFixed(1)+' m':g.assisting?'TARS':s?.phase==='landed'?'ON SURFACE':s?.support>.97?'FORWARD FLIGHT':s?.support>.03?'TRANSITION':'MANUAL'
  const warning=s?.unsafe?'PULL UP · BRAKE':mode
  data.classList.toggle('unsafe',!!s?.unsafe)
  put('flightReadings',warning+'\nGround '+speed.toFixed(1)+' m/s\nMain '+Math.round(g.thrust*100)+'%  Lift '+Math.round(g.liftPower*100)+'%\nGear '+gear+'  Fuel '+(g.realisticFuel?g.fuel.toFixed(1)+'%':'∞'))
  if(s?.free&&!s.impact&&s.phase!=='landed'){
   put('status',current.hold!=null?'Altitude hold':s.sink<0?'Climbing':'Descending')
   put('expedition','')
  }
 }
 if(g.seal){
  const stage=g.seal<3.12?'Contact · Closing hooks':g.seal<6.6?'Drawing seals together':g.seal<8?'Hard capture':'Equalizing pressure'
  a='<div class="guidance">'+stage+'<br>'+Math.min(6,Math.max(0,1+Math.floor((g.seal-.62)*2)))+' / 6 hooks · '+Math.ceil(12-g.seal)+' s<br>Hatch interlocked</div>'
 }
 const offer=$('arrivalPrompt')
 const walkingInOrbit=g.offerEntry&&g.inRanger&&!g.canStartDescent
 offer.hidden=!g.offerEntry||small&&walkingInOrbit
 if(small&&walkingInOrbit)put('status','Sit to descend')
 if(!offer.hidden){
  const available=g.canStartDescent
  put('arrivalPlace','Arrived at '+destinations[st][0])
  put('entryQuestion',available?'Would you like me to land for you?':g.inRanger?'Sit in the Ranger pilot seat to descend.':'Select Teleport to Ranger before descent.')
  $('arrivalRanger').hidden=!small||g.inRanger||!g.linked
  offer.classList.toggle('away',!available)
 }
 if(g.aboardWalk&&g.view===1){
  if(!s&&!g.entry){
   put('status',g.assisting?'On foot · TARS flying':'On foot')
   put('name',g.inRanger?'Ranger':'Endurance')
   put('class',g.inRanger?(g.walkPos.z>3.3?g.openPort>.99?'Transfer passage':'Airlock · Hatch sealed':'Flight deck'):placeName(g))
  }
 }
 const byGate=g.sol?g.arrival===5&&g.solarBody<0:g.gateZone||g.arrival===5
 if((byGate||g.auto?.type==='passage')&&!g.docked&&!g.seal&&!g.walk&&(!g.auto||g.auto.type==='passage')){
  const away=g.pos.distanceTo(g.body[5])*U-1000
  put('name',g.sol?'Saturn':'Wormhole')
  put('class',g.sol?'Solar System · Outer rings':'Passage to Saturn')
  const d=away>1000?(away/1000).toFixed(2)+' km':Math.max(0,Math.round(away))+' m'
  a='<div class="guidance">'+(g.auto?'TARS · '+g.auto.stage:'Wormhole · '+d+' to surface')+'<br>'+(g.auto?d+' · ':'')+(g.vel.length()*U).toFixed(1)+' m/s</div>'
   +(g.auto?ap():btn('transit',(g.sol?'TARS · Fly back':'TARS · Fly through')+' '+key('X')))
  if(!g.sol&&!g.auto&&!g.scans.includes(5))a+=btn('scan',g.scan?'Scanning '+Math.floor(g.scan/3*100)+'%':'Scan wormhole '+key('Q'))
  if(!g.auto&&g.view===1&&!g.aboardWalk)a+=btn('stand','Leave seat '+key('F'))
 }
 if(g.sol&&!g.auto&&!g.walk&&!g.docked&&!g.seal&&(g.solarBody>=0||g.arrival!==5)){
  put('name',solarNames[g.solarBody]||'Solar System');put('class',g.carrier?'Endurance':'Ranger')
  if(g.carrier)a=''
 }
 if(g.sol&&g.scope>=0){
  put('name',solarNames[g.scope]);put('class','Telescope · '+new Date().toISOString().slice(11,19)+' UTC')
  $('marker').hidden=$('dockCam').hidden=$('leaveSeat').hidden=true
  a=btn('scopeOff','Exit telescope')+(g.auto?ap():'')
 }
 if(g.eva){
  put('status','Emergency EVA')
  put('name','Oxygen '+secs(Math.ceil(g.eva.oxygen)).slice(-5))
  put('class','Drift · '+g.eva.drift.length().toFixed(2)+' m/s')
  a=''
  for(const id of ['marker','dockCam','leaveSeat'])$(id).hidden=true
 }
 $('hud').classList.toggle('evacuated',!!g.eva)
 $('location').disabled=!!g.eva
 $('location').classList.toggle('lowAir',!!g.eva&&g.eva.oxygen<=30)
 if(g.assisting&&!g.seal&&!g.eva&&!g.dead&&!s?.impact&&!a.includes('data-do="autopilot"'))a+=ap()
 if(g.fall)a=''
 if(g.walk&&!g.eva&&!g.fall&&!g.dead&&!g.seatMove&&!g.surface?.impact){
  if(seat&&!g.ladderMove)a+='<button id="seatPrompt" data-do="stand" aria-keyshortcuts="F">Sit in pilot seat '+key('F')+'</button>'
  const ladder=g.ladderDirection
  if(ladder||g.ladderMove){
   if(g.canFloatSpoke)a+=btn('floatSpoke',ladder>0?'Float to Command':'Float to hub')
   const action=g.spokeDrift?'Climb ladder':g.ladderMove?'Stop climbing':g.ladderStopped?'Resume climb':ladder>0?'Ladder down':'Ladder up'
   a+='<button data-do="ladder" aria-keyshortcuts="L">'+action+' '+key('L')+'</button>'
  }
 }
 a+=linkedActions(g)
 document.body.classList.toggle('walking',g.walk)
 const offline=g.engine==='off'
 const idle=s?s.phase==='landed'&&!s.launchQueued&&airlockReady(s)&&!s.impact&&(!s.flood||s.flood==='ready'):!g.entry&&!g.guided&&(!g.carrier&&!g.docked||g.linked&&offline)
 if(idle&&!g.walk&&!g.eva&&!g.fall&&!g.seal&&!g.auto&&g.scope<0&&(offline||g.engine==='ready'))
  a+=btn('engine',(offline?'Start engines':'Shut down engines')+(g.freeCamera?'':' '+key('I')))
 if(g.pendingRelease){
  const stage=g.rangerSeated?'Starting engines':g.seatMove?.sit?'Securing harness':'Returning to pilot seat'
  a='<div class="guidance" role="status">'+stage+'</div>'+btn('cancelRelease','Cancel undock')
 }
 $('mobileSleep').hidden=!small||!g.canSleep
 if(g.canSleep&&!small)a+=btn('sleep','Sleep to arrival')
 const pilot=$('mobilePilot')
 pilot.hidden=!small||!a.includes('data-do="autopilot"')
 const command=g.assisting?'Take control':'Autopilot'
 if(pilot.textContent!==command){stopCue(pilot);put('mobilePilot',command)}
 // On a phone, the two-line readout opens the full instrument list.
 // Keep it at the same edge from the first burn to touchdown.
 const orbital=small&&!readouts&&!g.walk&&!g.surface&&!g.fall&&!g.eva&&!g.dead&&g.scope<0
 const brief=$('flightBrief')
 const cruising=!!(orbital&&route)
 $('hud').classList.toggle('cruising',cruising)
 put('briefTitle',cruising?route.name:'')
 if(orbital){
  const speed=$('speed').textContent+' '+$('speedUnit').textContent
  const thrust=$('propulsionLabel').textContent+' '+$('thrust').textContent
  const fuel='Fuel '+$('fuel').textContent+$('fuelUnit').textContent
  const journey=g.auto
  let summary=speed+'\n'+(g.realisticFuel&&!activity?fuel:thrust)
  if(g.pendingRelease)summary=(g.rangerSeated?'Starting engines':g.seatMove?.sit?'Securing harness':'Returning to seat')+'\nUndocking'
  else if(g.seal)summary='Sealing port\n'+Math.ceil(12-g.seal)+' s'
  else if(g.departure?.guiding)summary=(g.departure.bypass?'Passing ring':'Clearing port')+'\n'+Math.round(g.range)+' m'
  else if(journey?.legs)summary=(journey.stage||'Rendezvous')+'\n'+distance
  else if(route)summary=route.summary
  else if(journey?.type==='passage')summary='Wormhole\n'+journey.stage
  else if(journey)summary=(journey.stage||'Arrival')+'\n'+eta(journey.duration-journey.elapsed)
  else if(g.linked)summary=(g.carrier?'Endurance':'Docked')+'\n'+rotation
  else if(!g.ringLost&&!g.sol&&g.range<125)summary='Port '+distance+'\n'+g.closing.toFixed(1)+' m/s'
  put('briefValue',summary)
  put('flightReadings',speed+'  ·  '+fuel+'\n'+thrust+'\n'+$('class').textContent)
  brief.classList.toggle('caution',!!g.alarm)
 }
 data.hidden=!readouts&&!approach&&!orbital
 $('flightReadings').hidden=!readouts&&!orbital
 brief.hidden=!readouts&&!orbital
 const details=small&&!brief.hidden
 if(!details||g.offerEntry||g.dockCountdown)brief.setAttribute('aria-expanded','false')
 if(details&&brief.getAttribute('aria-expanded')==='true'){
  put('clocks','Ship  '+$('shiptime').textContent+'\nEarth  '+elapsed+'\nDilation  '+$('dilation').textContent+($('localHour').textContent?'\n'+$('localHour').textContent:''))
 }
 arrangeActions(a,small,g,details)
 if($('dockSeconds'))put('dockSeconds',Math.ceil(g.dockCountdown)+' s')
 document.body.classList.toggle('interior',g.view===1)
 // The active arrival prompt already contains both halves of the spoken report.
 const offered=g.offerEntry&&g.canStartDescent&&sound.captionKey===arrivalCalls[g.arrival]
 const caption=g.t<g.spinReportUntil?'I slowed the ring to 5.6 rpm. You blacked out. Don’t do that again.':offered?'':sound.caption
 $('subtitle').innerHTML=caption?'<b>TARS</b> '+caption:''
 $('hud').classList.toggle('talking',!!sound.caption)
 $('hud').classList.toggle('nearTars',!!g.walk&&!g.eva&&withinReach(g))
 ball(g)
}
