import {breakup} from './breakup'
import {chaseLook,chaseMount,followEndurance,followRelease} from './chase'
import {touchDeck,compactLayout} from './touch'
import {planetThrottle} from './throttle'
import {deckOffset} from './airframe'
import {frameAt} from './layout'
import {reportable} from './sensors'
import {lockHeight} from './poweredFlight'
import {contactRange,receiver} from './rendezvous'
import {mounted} from './mounts'
import {exhaust} from './power'
import {cloudDeck} from './clouds'
import {airLoad,atmosphereNoise,localSky,planetSun,skyKey,skyFill,soilFill} from './atmosphere'
import {logbook} from './logbook'
import {watchBuild} from './version'
import {groundRenderer} from './ground'
import {landingGear} from './gear'
import {asset} from './assets'
import * as T from 'three'
import {flightRenderer,V,clamp,horizon,viewScale} from './render'
import {makeStation,makeShip} from './model'
import {Flight,U,euler,cockpitPitch,stationPitch,aft} from './flight'
import {setup,updateHud,cueTakeControl,$} from './hud'
import {deck} from './endurance'
import {instruments} from './panels'
import {cabin} from './cabin'
import {solarPosition} from './solar'
import {worlds} from './worlds'
import {menus} from './menu'
import {audio} from './sound'
import {blackbody} from './disk'
import {hullTier} from './surface'
function fail(){
 $('boot').innerHTML='<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>'
 $('boot').style.background='linear-gradient(#05070b55,#05070bc9),url('+asset('orbit.webp')+') center/cover'
}
function main(){
 const compact=matchMedia(compactLayout)
 let canvas=$('space'),view
 try{view=flightRenderer(canvas,compact)}catch(e){console.error(e);return fail()}
 const tuning=view.performance
 let {scene,camera}=view,sound=audio(),options={tuning,compact,backend:view.backend,sense:100,refresh:true},g=new Flight(k=>{if(reportable(g,k))sound.say(k,true)})
 setup(compact)
 options.resetInputs=resetInputs
 let ui=menus(g,sound,options)
 let key=new T.DirectionalLight(0xffdfb1,4.7);key.position.set(-5,5,-9);scene.add(key)
 // The sun key is centered on the current room to keep shadow precision local.
 scene.add(key.target)
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23})
 key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00026;key.shadow.normalBias=.007
 view.renderer.shadowMap.enabled=!view.slow
 view.renderer.shadowMap.type=T.PCFSoftShadowMap
 // The disk light reads at 4500 K, the gold the disk shows on screen. Color is converted to linear RGB once.
 const diskRGB=blackbody(4500),diskColor=new T.Color().setRGB(diskRGB[0],diskRGB[1],diskRGB[2],T.LinearSRGBColorSpace),sunColor=new T.Color(0xffdfb1)
 let panelLight=new T.PointLight(0x9fe5fc,0,2.1,2),lamp=new T.PointLight(0xffe6c6,0,4.1,2)
 scene.add(panelLight,lamp)
 let fill=new T.DirectionalLight(0xb9cfe9,.82);fill.position.set(1,2,5);scene.add(fill)
 const hemi=new T.HemisphereLight(0xc8d7f0,0x514b44,1.34),hemiSky=new T.Color(0xc8d7f0),hemiGround=new T.Color(0x514b44),starSky=new T.Color(0x949bab),starGround=new T.Color(0x23242b)
 scene.add(hemi)
 ui.syncSound()
 const damageView=breakup(scene)
 const noise=atmosphereNoise(),updateWorld=worlds(scene,noise),clouds=cloudDeck(noise)
 let av=instruments(),model=makeShip(scene),station=makeStation(scene),interior=cabin(scene,av),updateDeck=deck(scene,av)
 model.gear=landingGear(model)
 // Treat gear and cabin fitting as part of the same model load.
 model.loaded=model.loaded.then(()=>interior.fit(model.ceiling))
 if(new URLSearchParams(location.search).has('debug'))globalThis.__game={g,camera,model,station,sound,view,interior,T}
 model.loaded.catch(e=>{console.error(e);let boot=$('boot');if(boot)boot.innerHTML='<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>'})
 // The sky is drawn in a separate pass. This depth occluder stops
 // foreground scene geometry on the far side from leaking through it.
 const shadow=new T.Mesh(new T.SphereGeometry(1,96,64),new T.MeshBasicMaterial({color:0,side:T.DoubleSide}))
 shadow.renderOrder=-100;shadow.material.colorWrite=false;scene.add(shadow)
 const q=new T.Quaternion(),envHome=V(0,0,1)
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
 const chase=new T.Quaternion(),blackout=new T.Color(0)
 let tracking=false,shipWas=null,shipRadius=0
 const sun=V(-4.3,5.6,-8.1),sunAxes=[V(),V()],keyDir=V()
 // A cabin-scale near plane costs depth precision on distant hull plates, which then
 // z-fight as the ring turns. Push it out to half the clearance to the nearest hull.
 function nearPlane(){
  if((g.entry||g.surface)&&!g.surface?.out&&[2,3].includes(g.view))return .4
  if(g.entry||g.surface||g.fall||g.eva||!model.ready())return .025
  if(!shipRadius){const s=new T.Box3().setFromObject(model.ship).getBoundingSphere(new T.Sphere());shipRadius=s.radius+s.center.distanceTo(model.ship.position)}
  let gap=camera.position.distanceTo(model.ship.position)-shipRadius
  if(station.visible){
   const l=camera.position.clone().sub(station.position).applyQuaternion(station.quaternion.clone().invert())
   gap=Math.min(gap,Math.hypot(Math.max(Math.hypot(l.x,l.y)-36,0),Math.max(Math.abs(l.z)-8,0)))
  }
  return clamp(gap*.5,g.view===5?.35:.025,2)
 }
 let keys=new Set(),pointers=new Map(),dx=0,dy=0,pinch=0,hide=false
 const look=chaseLook(camera)
 const canOrbit=()=>g.view===2&&(!g.departure||g.departure.orbit===1)&&!g.surface?.out&&!g.eva&&!(g.sol&&g.scope>=0)
 const pad=touchDeck(g,tapLift,()=>dispatch('KeyL'),compact)
 const flightKeys=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','Space','KeyZ','KeyJ','KeyK','KeyU','KeyN','KeyB'])
 const surfaceFree=()=>g.surface&&g.view===3
 const locked=()=>g.assisting&&!g.aboardWalk&&!g.walk&&(g.view!==3||g.entry)
 let throttle=false,boosted=false
 options.clearDrive=()=>{throttle=false;boosted=false}
 const manualDrive=()=>!g.assisting&&!g.walk&&!g.aboardWalk&&!g.eva&&(!g.docked||g.enduranceChase)&&!g.seal&&!g.fall&&!g.surface?.out&&g.scope<0&&g.engine==='ready'
 function toggleDrive(code){
  if(!manualDrive())return false
  if(code==='KeyW'&&options.throttleToggle){
   power.releaseMain()
   throttle=!throttle
   if(!throttle)boosted=false
  }else if(code?.startsWith('Shift')&&options.boostToggle)boosted=!boosted
  else return false
  return true
 }
 $('touchDeck').addEventListener('pointerdown',e=>{
  if(toggleDrive(e.target.closest('[data-hold]')?.dataset.hold)){e.preventDefault();e.stopPropagation();return}
  if(locked()&&!surfaceFree()){e.preventDefault();e.stopPropagation();cueTakeControl()}
 },true)
 let pressed=k=>Number(keys.has(k)||pad.down(k))
 function resetInputs(){options.clearDrive();shiftTap=null;look.release();pad.reset();lastSpace=-Infinity;pendingLift=pendingJump=false;keys.clear();pointers.clear();dx=dy=pinch=0;document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))}
 let lastSpace=-Infinity,previousHold=false,pendingLift=false,pendingJump=false,shiftTap=null
 const power=planetThrottle(g,compact,options.clearDrive,resetInputs)
 function tapLift(){
  if(!g.surface&&!g.entry)return false
  const now=performance.now()
  if(now-lastSpace<=390){
   lastSpace=-Infinity;pendingLift=false
   if(previousHold){(g.surface||g.entry).hold=null;g.message('Altitude hold off',1.6)}
   else{power.releaseLift();lockHeight(g)}
   return true
  }
  // Keep a key or touch tap that began and ended between two frames.
  previousHold=(g.surface||g.entry).hold!=null;lastSpace=now;pendingLift=true;return false
 }
 function dispatch(k){
  if(g.dead){if(k==='Space')ui.act('confirm');return}
  if(g.incapacitated&&k!=='Escape')return
  if(k==='Escape'){if(ui.collapse(true))return;if(ui.state.panel)ui.close();else if(hide)toggleHud();else if(!(compact.matches||document.activeElement?.closest('#powerStrip'))||!power.collapse())ui.show('pause');return true}
  if(k==='KeyM'){ui.act('sound');return}
  if(ui.state.panel&&({KeyG:'map',KeyE:'tars',KeyP:'pause',Slash:'help'})[k]===ui.state.panel){ui.close();return true}
  if(ui.paused)return true
  if(g.dockCountdown&&(k==='KeyY'||k==='KeyN')){ui.act(k==='KeyY'?'dockYes':'dockNo');return true}
  if(k==='KeyO'&&g.linked&&(g.inRanger||g.aboardWalk)){ui.act('toHelm');return true}
  if(k==='KeyX'&&g.surface&&!g.surface.out&&g.aboardWalk&&g.walk&&g.walkPos.z>=6.5){ui.act('exit');return true}
  if((surfaceFree()||g.freeCamera&&!g.walk)&&['KeyI','KeyJ','KeyK','KeyL','KeyU','KeyN'].includes(k))return
  if(k==='KeyU'&&g.linked){ui.act(g.inRanger?'undock':'toRanger');return true}
  if(k==='KeyL'&&g.walk&&!g.inRanger){ui.act('ladder');return true}
  if(g.assisting&&(k==='KeyX'||k==='KeyI'||k==='KeyL'||locked()&&flightKeys.has(k))){
   cueTakeControl();return true
  }
  if(k==='Space'&&!g.aboardWalk&&(g.entry||g.surface&&!g.surface.out)&&tapLift())return true
  if(k==='KeyH')toggleHud()
  if(k==='KeyV')centerHead()
  
  if(k==='KeyI')ui.act('engine')
  if(k==='KeyT'){ui.act('autopilot');return true}
  if(k==='KeyL')ui.act('gear')
  if(k==='KeyX'&&(g.entry||g.surface&&g.surface.phase!=='landed')){ui.act('autopilot');return}
  if(k==='KeyB'&&(g.entry||g.surface))return
  if(k==='KeyX'&&g.offerEntry&&g.canStartDescent){ui.act('land');return}
  if(k==='KeyX'&&g.carrier&&$('seatPrompt')){ui.act('stand');return}
  if(k==='KeyX')Array.from(document.querySelectorAll('#actions button,#crewOptions button')).find(b=>b.querySelector('kbd')?.textContent==='X')?.click()
  if(k==='KeyQ')document.querySelector('#actions [data-do="scan"],#crewOptions [data-do="scan"]')?.click()
  if(k==='KeyC')ui.act('view'+(g.view%(g.surface?.out||g.eva?3:g.surface?6:8)+1))
  let a={Digit1:'view1',Digit2:'view2',Digit3:'view3',Digit4:'view4',Digit5:'view5',Digit6:'view6',Digit7:'view7',Digit8:'view8',KeyP:'pause',KeyF:'stand',KeyE:'tars',KeyG:'map',Slash:'help'}[k]
  if(a)ui.act(a)
 }
 function toggleHud(){
  ui.collapse();hide=!hide;$('hud').hidden=hide;$('showHud').hidden=!hide
  if(hide)pad.reset()
 }
 $('showHud').onclick=toggleHud
 options.toggleHud=toggleHud
 // A flight panel leaves the visible controls usable. Skip controls behind
 // it in both directions, without trapping the keyboard inside the panel.
 function tabThroughFlight(e){
  const panel=$('panel')
  const stops=[...document.querySelectorAll('button,input,select,a[href],[tabindex]')]
  const from=stops.indexOf(document.activeElement),step=e.shiftKey?-1:1
  for(let i=from+step;i>=0&&i<stops.length;i+=step){
   const next=stops[i]
   if(next.disabled||next.tabIndex<0||next.closest('[inert]'))continue
   const rect=next.getBoundingClientRect()
   if(!rect.width||!rect.height||getComputedStyle(next).visibility!=='visible')continue
   if(!panel.contains(next)){
    const top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)
    if(panel.contains(top))continue
   }
   e.preventDefault()
   next.focus()
   return
  }
 }
 addEventListener('keydown',e=>{
  if(e.code==='Tab'&&ui.state.panel&&!ui.paused&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
   tabThroughFlight(e)
   return
  }
  if(e.target.matches('input')&&e.code!=='Escape'&&(!e.target.closest('#powerStrip')||/^(Arrow|Page|Home|End)/.test(e.code)))return
  if(e.code==='Space'&&e.target.closest('#panel button,#powerStrip button,#powerToggle')&&e.target.matches(':focus-visible'))return
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault()
  sound.unlock();ui.syncSound()
  if(e.repeat)return
  if(e.code.startsWith('Shift')&&g.freeCamera&&!ui.paused)shiftTap={code:e.code,at:e.timeStamp}
  if(dispatch(e.code))return
  if(e.code==='Space'&&g.walk&&!g.inRanger&&!ui.paused)pendingJump=true
  if(!ui.paused&&!toggleDrive(e.code))keys.add(e.code)
 })
 addEventListener('keyup',e=>{
  keys.delete(e.code)
  if(shiftTap?.code===e.code){
   if(g.freeCamera&&!ui.paused&&e.timeStamp-shiftTap.at<300)g.cycleSpeed()
   shiftTap=null
  }
  if(e.key==='Control'&&!e.ctrlKey)look.release()
 })
 addEventListener('blur',resetInputs)
 addEventListener('orientationchange',resetInputs)
 // Never carry held controls across a switch to another tab.
 document.addEventListener('visibilitychange',resetInputs)
 // Touch input only grants audio permission on pointerup, touchend and click, never on pointerdown.
 for(let type of ['pointerdown','pointerup','touchend','click'])addEventListener(type,()=>{sound.unlock();if(!sound.initialized){ui.syncSound();sound.initialized=true}},{capture:true})
 function gap(){let [p,q]=pointers.values();return Math.hypot(p.x-q.x,p.y-q.y)}
 canvas.oncontextmenu=e=>e.preventDefault()
 let head=null
 const save=logbook(g,{
  read:()=>({runInBackground:!!options.runInBackground,pitchUp:!!options.pitchUp,throttleToggle:!!options.throttleToggle,boostToggle:!!options.boostToggle,profile:tuning.profile,frameRate:tuning.frameRate,sense:options.sense,volume:sound.volume,music:sound.music,muted:sound.muted,
   hide,panel:ui.state.panel,id:ui.state.id,humor:ui.state.humor,honesty:ui.state.honesty,chase:tracking?chase:null}),
  write:p=>{
   if(p.chase?.isQuaternion){chase.copy(p.chase);tracking=true}
   tuning.configure({profile:p.profile,frameRate:p.frameRate})
   options.runInBackground=!!p.runInBackground;options.pitchUp=!!p.pitchUp
   options.throttleToggle=!!p.throttleToggle;options.boostToggle=!!p.boostToggle
   if(p.sense!=null)options.sense=p.sense
   for(const k of ['volume','music','muted'])if(p[k]!=null)sound[k]=p[k]
   for(const k of ['id','humor','honesty'])if(p[k]!=null)ui.state[k]=p[k]
   sound.setTone(ui.state)
   ui.syncSound()
   if(p.hide)toggleHud()
   if(p.panel&&['damage','settings','credits','pause','map','help','tars','mounts','end'].includes(p.panel))ui.show(p.panel)
  }
 })
 options.saveSettings=()=>save(true)
 const release=watchBuild(g,$('gameUpdate'),save)
 function centerHead(){if(g.view===1&&!g.walk)head={yaw:0,pitch:0}}
 canvas.ondblclick=centerHead
 $('centerHead').onclick=centerHead
 canvas.onpointerdown=e=>{
  if(ui.paused)return
  if(ui.state.panel)ui.close()
  if(g.sol&&g.scope>=0)return
  canvas.setPointerCapture(e.pointerId)
  if(e.pointerType==='mouse'&&canOrbit()){
   e.preventDefault();look.begin(e);return
  }
  if(locked()&&g.view!==1&&g.view!==3){cueTakeControl();return}
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,origin:[e.clientX,e.clientY],look:e.button===2,t:performance.now()})
  if(pointers.size===2)pinch=gap()
 }
 canvas.onpointermove=e=>{
  if(look.move(e,options.sense))return
  let p=pointers.get(e.pointerId);if(!p)return
  const mx=e.clientX-p.x,my=e.clientY-p.y
  p.x=e.clientX;p.y=e.clientY
  if(locked()&&(g.view!==1&&g.view!==3||pointers.size>1)){
   if(mx||my){cueTakeControl();pointers.clear();pinch=0}
   return
  }
  if(g.sol&&g.scope>=0)return
  if(pointers.size===1){
   if(g.view===1&&!g.walk){
    const f=.0046*options.sense/100
    head??={yaw:g.yaw,pitch:g.pitch}
    head.yaw=clamp(head.yaw-mx*f,-2.14,2.14)
    head.pitch=clamp(head.pitch-my*f,-1.23,1.31)
   }else{dx+=mx;dy+=my}
  }
 }
 canvas.onpointerup=e=>{
  look.release(e.pointerId)
  let p=pointers.get(e.pointerId)
  if(!p||g.view!==1||!g.walk||performance.now()-p.t>290||pointers.size!==1||Math.hypot(p.x-p.origin[0],p.y-p.origin[1])>8)return
  let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(p.x/innerWidth*2-1,-p.y/innerHeight*2+1),camera)
  if(g.inRanger){
   if(ray.intersectObject(interior.bot,true).length)ui.act('tars')
  }else if(g.deck===12&&!g.ladderMove&&g.ladderDirection===1&&updateDeck.guide){
   if(ray.intersectObject(updateDeck.guide,true).length)ui.act('ladder')
  }
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{look.release(e.pointerId);pointers.delete(e.pointerId);if(pointers.size<2)pinch=0}
 function controls(dt){
  const axes=pad.axes()
  const manual=manualDrive(),setting=power.sync(manual)
  const brake=pressed(g.surface||g.entry?'KeyB':'Space')
  if(!manual||pressed('KeyS')||brake||axes?.drive<0){
   options.clearDrive();power.releaseMain()
   if(brake)power.releaseLift()
  }
  if(g.sol&&g.scope>=0)return {}
  let drive=(throttle?1:pressed('KeyW'))-pressed('KeyS'),side=pressed('KeyD')-pressed('KeyA')
  if(pointers.size===2&&!pad.enabled.matches)drive=clamp((gap()-pinch)/64,-1,1)
  const foot=g.walk||g.aboardWalk||g.surface?.out||g.eva,steer=foot?1.6:1
  let x=pressed('ArrowUp')-pressed('ArrowDown'),y=pressed('ArrowLeft')-pressed('ArrowRight')
  const vacuum=!foot&&!g.surface&&!g.entry
  if(!foot&&!options.pitchUp)x=-x
  const roll=vacuum?y:-side+Number(pad.down('ArrowLeft'))-Number(pad.down('ArrowRight'))
  if(!foot&&!vacuum)y-=Number(pad.down('ArrowLeft'))-Number(pad.down('ArrowRight'))
  if(vacuum)y=g.freeCamera?0:pressed('KeyJ')-pressed('KeyK')
  if(foot&&drive&&side){y-=side;side=0}
  if(axes&&!g.freeCamera&&!surfaceFree()){
   drive=clamp(drive+axes.drive,-1,1);side=clamp(side+axes.side,-1,1)
   x+=axes.x;y+=axes.y
  }
  if(!drive)drive=setting.main
  const seatedLook=g.view===1&&!g.walk
  if(!seatedLook)head=null
  else if(head){
   const f=1-Math.exp(-13*dt)
   g.yaw+=(head.yaw-g.yaw)*f;g.pitch+=(head.pitch-g.pitch)*f
   if(Math.hypot(g.yaw-head.yaw,g.pitch-head.pitch)<.00015){g.yaw=head.yaw;g.pitch=head.pitch;head=null}
  }
  if(pointers.size===1&&!g.walk&&g.view!==3&&!seatedLook){
   let p=pointers.values().next().value
   let f=options.sense*.01
   if(!p.origin)p.origin=[p.x,p.y]
   x-=clamp((p.y-p.origin[1])*f/72,-1,1);y-=clamp((p.x-p.origin[0])*f/72,-1,1)
  }
  if((seatedLook||g.walk||g.view===3)&&(dx||dy)){
   const f=.0038*options.sense/100
   if(surfaceFree()){
    g.surface.orbitYaw-=dx*f;g.surface.orbitPitch=clamp(g.surface.orbitPitch+dy*f,-1.54,1.54)
   }else if(g.walk){g.yaw-=dx*f;g.pitch=clamp(g.pitch-dy*f,-g.walkTilt,g.walkTilt)}
   else g.freeQ.multiply(euler(-dy*f,-dx*f,0))
  }
  if(surfaceFree()){
   const s=g.surface
   const vector=V(pressed('KeyL')-pressed('KeyJ')+(axes?.side||0),0,pressed('KeyK')-pressed('KeyI')-(axes?.drive||0))
   vector.applyQuaternion(euler(-s.orbitPitch,s.orbitYaw,0))
   vector.y+=pressed('KeyU')-pressed('KeyN')+pressed('CameraUp')-pressed('CameraDown')
   s.cameraTravel=vector.clampLength(0,1).multiplyScalar(dt*(pressed('ShiftLeft')||pressed('ShiftRight')?48:s.cameraRate||12))
  }
  dx=dy=0
  const movement={x:clamp(x,-1,1)*steer,y:clamp(y,-1,1)*steer,drive,side,boost:boosted||pressed('ShiftLeft')||pressed('ShiftRight')}
  if(g.freeCamera&&!g.walk)movement.camera={drive:(axes?.drive||0)+pressed('KeyI')-pressed('KeyK'),side:(axes?.side||0)+pressed('KeyL')-pressed('KeyJ'),ascend:pressed('CameraUp')-pressed('CameraDown')+pressed('KeyU')-pressed('KeyN'),boost:movement.boost,crewRate:1}
  const lateral=vacuum?side:g.freeCamera||surfaceFree()?0:pressed('KeyK')-pressed('KeyJ')
  const localLift=(g.surface&&!g.surface.out||g.entry||g.liftAxis)&&!g.walk&&!g.aboardWalk
  return {vtol:!!localLift&&!!pressed('Space'),liftSetting:setting.lift,precision:pressed('KeyZ')||axes?.precision,strafe:clamp(lateral+(axes?.strafe||0),-1,1),lift:g.freeCamera?0:clamp(pressed('KeyU')-pressed('KeyN')+(axes?.lift||0),-1,1),...movement,z:foot?0:roll,brake:localLift?pressed('KeyB'):pressed('Space')||pendingJump&&g.walk&&!g.inRanger}
 }
 let roll=-.058,ground,local=false
 const shearM=new T.Matrix4()
 function prepare(id){
  ground??=groundRenderer(view,model,interior,noise)
  ground.prepare(id)
 }
 function placeStation(stage,air){
  if(station.parent!==stage)stage.add(station)
  station.visible=!g.ringLost&&(g.sol===g.stationSol||g.carrier)
  station.position.copy(g.body[1]).multiplyScalar(U)
  station.quaternion.copy(g.stationQ)
  // The port and Ranger share meter-scale coordinates when near one
  // another. Once clear, the orbital separation expands with the globe.
  if(air?.weight&&!g.linked&&!g.seal){
   const outer=T.MathUtils.smootherstep(g.range,130,320)
   station.position.addScaledVector(g.pos,-U).multiplyScalar(T.MathUtils.lerp(1,air.magnification,outer))
   if(g.surface){
    const inverse=g.surface.basis.clone().invert()
    station.position.applyQuaternion(inverse)
    station.quaternion.premultiply(inverse)
   }
   station.position.add(model.ship.position)
  }
 }
 function buffeting(){
  if(g.view===3||reducedMotion.matches)return
  const wind=airLoad(g)
  if(!wind)return
  camera.rotateX(.007*Math.sin(g.t*18)*wind)
  camera.rotateZ(.012*Math.cos(g.t*15)*wind)
 }
 function draw(dt){
  view.fit(g.surface?1-T.MathUtils.smoothstep(g.surface.h,220,1430):0)
  const {ultra,low}=tuning
  hullTier(ultra||!view.slow&&!low)
  const air=localSky(g,U),proximity=air?.weight||0
  const orbit=look.frame(canOrbit(),pressed('KeyR'))
  const scale=viewScale(camera.aspect)
  const touch=pad.enabled.matches
  const mount=chaseMount(touch,scale,g.t)
  if(g.surface){
   camera.near=nearPlane();camera.updateProjectionMatrix()
   if(model.ready()&&$('boot'))$('boot').remove()

   if(!local){
    // Carry the independent camera into the same tangent frame as the
    // ship, including its bank. A fixed launch orbit would reset the view.
    const s=g.surface
    if(g.view===3&&s.entry&&!s.cameraAnchor&&!g.fromCam){
     const inv=s.basis.clone().invert()
     s.cameraAnchor=g.freePos.clone().sub(shipWas||g.pos.clone().multiplyScalar(U)).applyQuaternion(inv)
     s.cameraAnchor.add(V(s.shipX,air.alt,s.shipZ))
     const pose=new T.Euler().setFromQuaternion(g.freeQ.clone().premultiply(inv),'YXZ')
     s.orbitPitch=-pose.x;s.orbitYaw=pose.y;s.cameraBank=pose.z
    }
    prepare(g.surface.id);local=true
    // Surface views share one camera. A distant chase view can leave its
    // near plane two meters out, cutting away the cockpit and nearby crew.
    camera.near=nearPlane();camera.updateProjectionMatrix()
    view.environment.clear()
    updateDeck.release(g)
   }
   if(g.view===1||g.surface.out)av.update(g)
   const stage=ground(g,sound,dt,mount,orbit,air)
   buffeting()
   camera.updateMatrixWorld()
   placeStation(stage,air)
   updateWorld(g,camera,air,model.ship,stage)
   clouds(stage,camera,g,air,model.ship)
   const pose=camera.quaternion.clone().premultiply(g.surface.basis)
   if(g.view===3){
    shipWas=(shipWas||V()).copy(g.pos).multiplyScalar(U)
    g.freePos.copy(camera.position).sub(model.ship.position).applyQuaternion(g.surface.basis).add(shipWas)
    g.freeQ.copy(pose);g.fromCam=false
   }
   const [r,a,el,o]=g.sky(pose,g.view===3?g.freePos.clone().divideScalar(U):g.pos)
   view.render(g.t,r,a,el,o,1,false,false,false,g.far,stage)
   updateHud(g,camera,sound,touch)
   return
  }
  if(local){
   local=false
   scene.add(model.ship,interior.room)
  }
  const tide=air?.id===2&&air.weight>0
  if(tide)prepare(2)
  else if(g.entry&&!g.entry.departing&&g.entry.alt<5100)prepare(g.entry.id)
  else ground?.release()
  station.userData.actuate(g)
  model.ship.position.copy(g.pos).multiplyScalar(U);model.ship.quaternion.copy(g.q)
  // One Ranger in every view: the hull and the cabin inside it are both drawn, from the pilot seat and from outside.
  model.ship.visible=true
  placeStation(scene,air)
  if(g.carrier||g.docked){
   if(g.carrier)station.position.copy(g.pos).multiplyScalar(U)
   model.ship.position.copy(station.position).add(V(0,0,contactRange).applyQuaternion(g.mount))
   model.ship.quaternion.copy(g.stationQ).multiply(aft)
  }
  g.cabinInView=camera.position.distanceTo(model.ship.position)<160
  interior.update(g,sound,dt)
  let free=g.view===3
  // The free camera rides along with the ship's orbit; its own thrust moves it relative to that frame.
  if(free&&!g.fromCam&&shipWas)g.freePos.add(model.ship.position).sub(shipWas)
  shipWas=(shipWas||V()).copy(model.ship.position)
  if(free&&g.fromCam){g.freePos.copy(camera.position);g.freeQ.copy(camera.quaternion);g.fromCam=false}
  camera.quaternion.copy(g.q)
  if(!g.linked||g.view!==2)tracking=false
  if(g.view>=4)mounted(camera,g,model.ship,station)
  else if(g.view===2){
   const focal=innerHeight*camera.projectionMatrix.elements[5]/2
   let tilt=0
   if(g.linked){
    tilt=followEndurance(camera,g,station.position,chase,tracking,scale,touch&&!g.fall,innerHeight,focal)
    tracking=true
   }else if(g.fall){
    camera.quaternion.multiply(euler(-.11-.032*g.fall,.14+.102*g.fall,0))
    camera.position.copy(V(0,0,(34+g.fall*8)*scale).applyQuaternion(camera.quaternion)).add(model.ship.position)
   }
   else if(g.departure){
    followRelease(camera,g,model.ship.position,scale,mount)
    tilt=mount.pitch
   }else{
    // Keep the hub in view as the Ranger pitches through 180 degrees.
    // The camera orbits to port for a clear view of both docking collars.
    const facing=V(0,0,-1).applyQuaternion(g.q).dot(g.dockAxis)
    const close=(g.auto?.legs||g.seal||g.closing>0)&&!g.entry&&!g.manualEntry&&g.sol===g.stationSol?(g.auto?.legs?T.MathUtils.smoothstep(190-g.range,0,70):T.MathUtils.smoothstep(125-g.range,0,52)):0
    const weight=close*(g.auto?.legs?1:T.MathUtils.smoothstep(facing,-.6,.7))
    // Ease toward a three-quarter view as the flip begins. End on the
    // existing collar camera so the capture and departure views join.
    const line=g.auto?.cruise
    const orbitIn=line?.rapid ? .66*T.MathUtils.smoothstep(g.auto.elapsed-line.flipStart,-.8,4.7) : 0
    const offset=(orbitIn+(1-orbitIn)*T.MathUtils.smoothstep(54-g.range,0,37))*weight
    camera.quaternion.slerp(g.mount,weight)
    camera.position.copy(V(0,mount.height,mount.distance).applyQuaternion(camera.quaternion)).add(model.ship.position)
    tilt=mount.pitch*(1-offset)
    if(offset){
     const closeup=T.MathUtils.smoothstep(contactRange+3-g.range,0,2.4)
     camera.quaternion.multiply(euler(-.18*offset,(-1.03-.42*closeup)*offset,0))
     const distance=T.MathUtils.lerp(mount.distance+7*orbitIn,3.55,closeup)
     camera.position.copy(V(0,mount.height*(1-offset),distance).applyQuaternion(camera.quaternion)).add(model.ship.position).addScaledVector(g.dockAxis,-6*offset)
     // Keep the gasket and the locking fingers in profile through capture.
     if(closeup){
      const z=camera.position.clone().sub(station.position).dot(g.dockAxis)
      camera.position.addScaledVector(g.dockAxis,(receiver-.1-z)*T.MathUtils.smoothstep(19-distance,0,10))
     }
    }
   }
   orbit?.(g.linked?station.position:model.ship.position)
   if(tilt)camera.rotateX(-tilt)
   // Leave the flight computer its own strip of sky beside the maneuver.
   if(g.auto?.legs&&!touch&&!hide&&!g.carrier&&camera.aspect>1.18){
    const framing=T.MathUtils.smoothstep(g.auto.elapsed,0,1.25)*(1-T.MathUtils.smoothstep(g.seal,0,1.6))
    camera.rotateY(-framing*Math.atan(Math.min(306/innerHeight,.60)*.46))
   }
  }else if(free){
   camera.position.copy(g.freePos);camera.quaternion.copy(g.freeQ)
   let off=camera.position.clone().sub(model.ship.position)
   if(g.freeMoved===false);else if(off.length()<9.2)camera.position.copy(model.ship.position).add(off.setLength(9.2))
   let local=camera.position.clone().sub(station.position).applyQuaternion(station.quaternion.clone().invert())
   if(station.visible&&Math.abs(local.z)<7&&Math.hypot(local.x,local.y)<35){
    local.z=Math.sign(local.z||1)*7;camera.position.copy(station.position).add(local.applyQuaternion(station.quaternion))
   }
   if(air){
    const radial=camera.position.clone().sub(model.ship.position).addScaledVector(air.radial,(air.radius+air.alt)*air.scale)
    const below=air.radius*air.scale+.62-radial.length()
    if(below>0){
     camera.position.addScaledVector(radial.lengthSq()?radial.normalize():air.radial,below)
     g.freePos.copy(camera.position)
    }
   }
  }else if(!g.inRanger){
   // Step along the local vertical before applying the player's look angle.
   frameAt(g.walkPos,g.zone,camera.quaternion).premultiply(station.quaternion)
   camera.position.copy(g.walkPos).applyQuaternion(station.quaternion).add(station.position)
   if(g.walk&&!g.seatMove&&!reducedMotion.matches)camera.translateY(g.headBob)
   camera.quaternion.multiply(euler(g.walk?g.pitch:g.pitch-stationPitch,g.yaw,0))
  }else{
   const frame=model.ship
   camera.quaternion.copy(frame.quaternion)
   interior.eye(camera.position,g)
   camera.position.y+=deckOffset(g.inRanger)
   camera.position.applyQuaternion(frame.quaternion).add(frame.position)
   camera.quaternion.multiply(euler(g.walk?g.pitch:g.pitch-cockpitPitch,g.yaw,0))
  }
  let cockpit=g.view===1
  key.castShadow=ultra||(cockpit&&!view.slow&&!low)
  const box=cockpit?3.86:g.linked?40:12
  const extent=ultra?(view.constrained?2048:4096):cockpit&&tuning.level>=3?2048:1024
  view.renderer.shadowMap.enabled=key.castShadow
  if(key.shadow.mapSize.x!==extent){
   key.shadow.mapSize.set(extent,extent)
   key.shadow.map?.dispose();key.shadow.map=null
  }
  if(key.shadow.camera.right!==box){
   Object.assign(key.shadow.camera,{left:-box,right:box,top:box,bottom:-box,far:box*5+10})
   key.shadow.camera.updateProjectionMatrix()
  }
  // Key light. Near the hole it comes from the disk: it points at the hole with y squashed to 75%,
  // wears the disk's 4500 K color, and falls as 1/max(d^2,4) capped at 60. The distance d is the
  // orbital radius in GM/c^2 (the disk spans r 2 to 22, so d=r keeps the reference's 20-unit scale);
  // DISK_SCALE puts r=27 at today's 4.7, so the starting orbit is no darker than before.
  const lit=g.sol,from=g.carrier?station.position:model.ship.position,dist=from.length()/U
  const blend=g.gateZone?T.MathUtils.smoothstep(g.pos.distanceTo(g.body[5])*U,1000,1800):1
  const sunlight=lit?.5+.5*blend:.5-.5*blend
  keyDir.copy(from).negate().normalize();keyDir.y*=.75;keyDir.normalize()
  if(sunlight){
   const source=g.solarFrame?solarPosition(g,10).sub(g.pos):sun.clone()
   keyDir.lerp(source.normalize(),sunlight).normalize()
  }
  if(proximity)keyDir.lerp(planetSun,proximity).normalize()
  sunAxes[0].set(0,1,0).cross(keyDir);if(sunAxes[0].lengthSq()<1e-6)sunAxes[0].set(1,0,0);sunAxes[0].normalize()
  sunAxes[1].copy(keyDir).cross(sunAxes[0])
  // Snap the shadow frustum to whole texels so shadow edges hold still while the ring turns.
  const anchor=(cockpit?camera.position:g.linked?station.position:model.ship.position).clone(),texel=2*box/extent
  for(const axis of sunAxes){const d=anchor.dot(axis);anchor.addScaledVector(axis,Math.round(d/texel)*texel-d)}
  key.target.position.copy(anchor)
  // Normal bias follows the texel size: enough to clear acne, small enough to avoid peter-panning.
  key.shadow.normalBias=T.MathUtils.clamp(texel*.7,.003,.03)
  key.position.copy(anchor).addScaledVector(keyDir,10.9*(cockpit?1:box*.2))
  const baseKey=T.MathUtils.lerp(.7786*Math.min(4400/Math.max(dist*dist,4),60),4.7,sunlight)
  key.intensity=baseKey*(cockpit?.668:1)
  key.color.copy(diskColor).lerp(sunColor,sunlight)
  // Outside the hull the ambient is dim cool starlight; cabins keep their old fill.
  const outside=g.view!==1&&g.view!==8?1-sunlight:0
  model.lighting.dir.copy(keyDir)
  model.lighting.keyLight.value.set(key.color.r,key.color.g,key.color.b).multiplyScalar(baseKey/4.7)
  model.lighting.starlight.value=1-.1*outside
  model.lighting.diskWrap.value=outside
  hemi.color.copy(hemiSky).lerp(starSky,outside);hemi.groundColor.copy(hemiGround).lerp(starGround,outside)
  hemi.intensity=1.34-.54*outside;fill.intensity=.82-.52*outside
  hemi.position.set(0,1,0)
  if(proximity){
   key.intensity=T.MathUtils.lerp(key.intensity,2.4*air.sun,proximity)
   key.color.lerp(skyKey,proximity)
   model.lighting.keyLight.value.lerp(V(skyKey.r,skyKey.g,skyKey.b).multiplyScalar(air.sun),proximity)
   model.lighting.starlight.value=T.MathUtils.lerp(model.lighting.starlight.value,air.sky,proximity)
   model.lighting.diskWrap.value*=1-proximity
   hemi.position.lerp(air.radial,proximity).normalize()
   hemi.color.lerp(skyFill,proximity);hemi.groundColor.lerp(soilFill,proximity)
   hemi.intensity=T.MathUtils.lerp(hemi.intensity,1.65*air.sky,proximity)
   fill.intensity*=1-proximity
  }
  // Baked environment: stars, Milky Way and a lobe toward the light. The cube is rebuilt only when the
  // light source (sun or disk) or the spin changes; the live direction just rotates it. Software
  // rendering and the economy tier skip or shrink it.
  {
   const size=ultra?(view.constrained?256:512):low?64:128
   if(view.slow||!view.hdr||proximity===1)view.environment.clear()
   else{
    view.environment.update(lit?sunColor:diskColor,2.2,1,size,(lit?'sun':'disk')+Math.round(g.spin*200))
    q.setFromUnitVectors(keyDir,envHome);scene.environmentRotation.setFromQuaternion(q)
    scene.environmentIntensity=(g.view===1||g.view===8?.12:1)*(1-proximity)
   }
  }
  panelLight.intensity=cockpit?.084:0;lamp.intensity=cockpit?.78:g.view===8?9.5:0
  panelLight.intensity*=1-proximity;lamp.intensity*=1-proximity
  if(g.view===8)lamp.position.copy(camera.position).add(V(-1.6,2,-1.7).applyQuaternion(model.ship.quaternion))
  if(cockpit){
   panelLight.position.copy(V(...g.inRanger?[-.86,1.083+deckOffset(true),-.326]:[25.87,0,-1.19]).applyQuaternion(g.inRanger?model.ship.quaternion:station.quaternion)).add(g.inRanger?model.ship.position:station.position)
   lamp.position.copy(camera.position).add(V(.29,.674,.25).applyQuaternion(g.q))
  }
  buffeting()
  const telescope=g.sol&&g.scope>=0
  if(telescope){
   const direction=solarPosition(g,g.scope).sub(g.pos).normalize()
   camera.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(V(),direction,V(0,1,0)))
  }
  const near=nearPlane()
  if(Math.abs(camera.near-near)>1e-4){camera.near=near;camera.updateProjectionMatrix()}
  camera.updateMatrixWorld()
  if(tide)ground.tide(scene,g,air)
  roll+=(-.057+g.omega.y*.44-roll)*(1-Math.exp(-dt*3.1))
  const drift=g.docked||g.carrier?0:T.MathUtils.smoothstep(g.range,50,100)
  if(g.view>=4||g.view===1)model.body.rotation.set(0,0,0)
  else model.body.rotation.set(drift*(-.023+g.omega.x*.22),0,drift*roll)
  model.gear(g.gearTravel)
  model.update(g.t,exhaust(g),g.carrier||g.docked||g.seal||g.fall||g.eva?null:g.omega,1,null,g.translation,g.liftPower,g.precision,g.openPort)
  interior.follow(model.body)
  if(cockpit)av.update(g)
  updateDeck(g,!telescope&&station.visible&&camera.position.distanceTo(station.position)<140)
  damageView(g,model.ship,station,camera,model.ready())
  // Tidal shear about the eye (cockpit) or the craft (chase views): stretched along the radial line to the singularity, squeezed across it.
  {
   const on=g.fall>0&&g.lam>1.0005
   if(on){
    const lam=Math.min(g.lam,60),sq=1/Math.sqrt(lam),n=g.pos.clone().normalize(),e=g.view===1?camera.position:g.carrier?station.position:model.ship.position,k=lam-sq
    const m=[[sq+k*n.x*n.x,k*n.x*n.y,k*n.x*n.z],[k*n.y*n.x,sq+k*n.y*n.y,k*n.y*n.z],[k*n.z*n.x,k*n.z*n.y,sq+k*n.z*n.z]]
    const t=m.map(row=>row[0]*e.x+row[1]*e.y+row[2]*e.z)
    shearM.set(m[0][0],m[0][1],m[0][2],e.x-t[0],m[1][0],m[1][1],m[1][2],e.y-t[1],m[2][0],m[2][1],m[2][2],e.z-t[2],0,0,0,1)
   }
   for(const part of [station,model.ship,interior.room]){
    if(on){part.matrixAutoUpdate=false;part.updateMatrix();part.matrix.premultiply(shearM);part.matrixWorldNeedsUpdate=true}
    else if(!part.matrixAutoUpdate){part.matrixAutoUpdate=true;part.matrixWorldNeedsUpdate=true}
   }
  }
  let [r,a,el,o]=g.sky(camera.quaternion,free?g.freePos.clone().divideScalar(U):g.pos)
  updateWorld(g,camera,air,model.ship);clouds(scene,camera,g,air,model.ship)
  if(g.sol){
   r=110;o.copy(camera.quaternion)
   if(telescope){model.ship.visible=false;station.visible=false;interior.room.visible=false}
  }
  shadow.visible=!g.sol&&!g.fall
  shadow.material.colorWrite=g.r<horizon(g.spin)+.36
  shadow.scale.setScalar(U*horizon(g.spin))
  if(g.fall){
   // Cut both sky backends and every external object, including markers.
   // Keep the vessel lit briefly to show radial stretching and compression.
   station.visible=g.carrier&&!g.ringLost
   key.intensity*=Math.exp(-g.fall*.25)
   scene.background=blackout
   view.renderer.setRenderTarget(null);view.renderer.clear();view.ships()
   scene.background=null
  }else view.render(g.t,r,a,el,o,g.sol?1:T.MathUtils.smoothstep(r-horizon(a),0,1.5),false,g.sol,g.warp>1,g.far)
  canvas.style.opacity=String(1-T.MathUtils.smoothstep(g.spag,.97,1))
  for(const other of canvas.parentNode.querySelectorAll('canvas[data-ready]'))if(other!==canvas)other.style.visibility=g.fall?'hidden':'' 
  updateHud(g,camera,sound,touch)
  if(model.ready()&&view.ready()&&$('boot'))$('boot').remove()
 }
 let last=null,pausedAt=0,unfocused=false
 const suspended=()=>!options.runInBackground&&(document.hidden||unfocused)
 function resetClock(){
  last=null
  tuning.resetTiming()
 }
 addEventListener('blur',()=>{unfocused=true;if(suspended()){save();resetClock()}})
 addEventListener('focus',()=>{unfocused=false;if(!options.runInBackground)resetClock()})
 document.addEventListener('visibilitychange',()=>{if(!options.runInBackground)resetClock()})
 addEventListener('resize',()=>{options.refresh=true;tuning.resetTiming()})
 function tick(now){
  requestAnimationFrame(tick)
  const boot=$('boot')
  if(!boot&&(document.hidden||suspended()))return
  const paused=boot||ui.paused
  const idle=paused&&!boot&&last===null&&!options.refresh
  if(paused&&!boot){
   // Only poll live menus. The pause screen stays idle until an input.
   if(idle&&(ui.state.panel==='pause'||now-pausedAt<200))return
   pausedAt=now
  }else if(!tuning.due(now))return
  const start=performance.now()
  const lastGap=last===null?0:Math.max(0,(now-last)/1000),dt=Math.min(.4,lastGap)
  if(!idle){
   pad.sync()
   if(paused){resetInputs();if(!boot)resetClock()}
   else{last=now;simulate(dt,lastGap)}
  }
  save();sound.update(g,g.walk?Math.sin(g.yaw)*.4:0)
  if(!paused||options.refresh||boot){draw(dt);options.refresh=false}
  if(paused||ui.state.panel&&now-pausedAt>=200){pausedAt=now;ui.poll()}
  if(!paused)tuning.observe(now,performance.now()-start)
 }
 function simulate(dt,lastGap){
   if(release.updating)return
   if(g.incapacitated)resetInputs()
   let c=controls(dt)
   if(locked()){
    if(c.x||c.y||c.z||c.drive||c.brake||c.lift||c.strafe||c.vtol)cueTakeControl()
    c={};pendingLift=false
   }
   const counting=g.dockCountdown
   if(g.auto){
    if(counting)dt=Math.min(dt,.1)
    const capturing=g.auto.legs&&g.auto.elapsed>=g.auto.spinStart
    const scale=capturing||g.auto.type==='dive'?1:g.warp
    if(!capturing&&!counting&&(g.auto.curve||g.auto.legs||g.auto.type==='tour')&&lastGap>dt){
     g.sleep((lastGap-dt)*scale)
     if(!counting&&g.dockCountdown)return
    }
    c.crewRate=1/scale
    dt*=scale
   }
   // Analytic transfers need only attitude updates. Bound the work per
   // rendered frame while keeping a finer tick for the docking controller.
   const hz=g.auto?.curve||g.auto?.type==='tour'?8:g.auto?.legs||g.auto?.type==='passage'?24:60
   const count=Math.ceil(dt*hz)
   let walking=g.walk
   for(let i=0;i<count;i++){
    if(pendingLift&&!c.vtol&&(g.surface||g.entry))g.step(dt/count,{...c,vtol:true})
    else g.step(dt/count,c)
    if(!counting&&g.dockCountdown||c.crewRate<1&&(!g.auto||g.warp===1))break
    pendingLift=false
    if(walking&&!g.walk){walking=false;resetInputs();c={crewRate:c.crewRate}}
   }
   if(count){pad.consume();pendingJump=false}
   if(g.dead&&ui.state.panel!=='end')ui.show('end')
 }
 // Browsers stop animation frames in a hidden tab, so a timer carries the flight until the tab is back.
 setInterval(()=>{
  if(!options.runInBackground||!document.hidden||last===null||$('boot')||ui.paused)return
  if(g.dockCountdown){last=performance.now();return}
  const now=performance.now();let gap=Math.min(120,(now-last)/1000);last=now
  while(gap>0&&!g.dockCountdown){const d=Math.min(.4,gap);gap-=d;simulate(d,d)}
  save();sound.update(g,0)
 },250)
 document.addEventListener('click',()=>options.refresh=true)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ui.show('pause')})
 canvas.addEventListener('webglcontextrestored',()=>{view.restore();options.refresh=true})
 requestAnimationFrame(tick)
}
main()
