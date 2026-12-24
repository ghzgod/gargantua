import {icon} from './icons'

export const compactLayout='(any-pointer:coarse),(max-width:600px),(max-width:960px) and (max-height:500px)'

// Map each contact to a held command. Lifting a finger cannot release a
// different finger or a physical key. Ship dynamics live in the flight loop.
export function touchDeck(g,tapLift,toggleGear,enabled){
 const root=document.createElement('div')
 root.id='touchDeck'
 root.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim" role="group" aria-labelledby="trimToggle"></div><div id="powerPad"></div>'
 document.getElementById('hud').appendChild(root)
 const stick=root.firstChild,knob=stick.firstChild
 const toggle=document.getElementById('trimToggle')
 function expand(open){
  toggle.setAttribute('aria-expanded',String(open))
  root.classList.toggle('expanded',open)
 }
 toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true')
 document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#trim,#trimToggle,#stick,#powerPad'))expand(false)
 })
 const contacts=new Map(),pending=new Set()
 let axisX=0,axisY=0,pointer=null,mode='',fine=false,rcs=false
 function held(code){
  for(const entry of contacts.values())if(entry.keys.includes(code))return true
  return false
 }
 const down=code=>pending.has(code)||held(code)
 function center(){
  pointer=null;axisX=axisY=0
  knob.style.transform=''
  stick.classList.remove('held')
 }
 function release(id,canceled=false){
  if(id===pointer)center()
  const cmd=contacts.get(id)
  if(!cmd)return
  contacts.delete(id)
  for(const k of cmd.keys)if(!held(k)){
   if(canceled)pending.delete(k)
   root.querySelector('[data-hold="'+k+'"]')?.classList.remove('held')
  }
 }
 function reset(){
  expand(false)
  pending.clear()
  for(const id of contacts.keys())release(id)
  center()
  root.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))
 }
 function move(e){
  if(pointer!==e.pointerId)return
  let r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  const max=r.width*.33,d=Math.hypot(x,y),amount=Math.max(0,Math.min(1,(d/max-.14)/.86))
  axisX=x/(d||1)*amount;axisY=-y/(d||1)*amount
  if(Math.abs(axisX)<.055)axisX=0
  if(Math.abs(axisY)<.055)axisY=0
  knob.style.transform='translate('+axisX*max+'px,'+(-axisY*max)+'px)'
 }
 stick.onpointerdown=e=>{
  if(pointer!=null)return
  e.preventDefault();pointer=e.pointerId;stick.setPointerCapture(pointer);stick.classList.add('held');move(e)
 }
 stick.onpointermove=move
 root.oncontextmenu=e=>e.preventDefault()
 for(const name of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(name,e=>release(e.pointerId,name!=='pointerup'))
 function button(parent,k,label,aria=label){
  const el=document.createElement('button')
  el.type='button';el.dataset.hold=k;el.setAttribute('aria-label',aria)
  if(k==='ArrowLeft'||k==='ArrowRight')el.innerHTML=icon('roll'+label,22)+'<span>'+label+'</span>'
  else el.textContent=label
  parent.append(el)
  if(['gear','fine','rcs'].includes(k)){
   el.onclick=()=>{
    if(k==='gear')toggleGear()
    if(k==='fine')fine=!fine
    if(k==='rcs')rcs=!rcs
    sync()
   }
   return el
  }
  el.onpointerdown=e=>{
   e.preventDefault()
   if(k==='Space'&&mode==='air'&&tapLift()){pending.delete(k);return}
   el.setPointerCapture(e.pointerId)
   // A quick tap can start and finish between two low-power frames.
   contacts.set(e.pointerId,{keys:[k]})
   pending.add(k)
   el.classList.add('held')
  }
  // Keep the other thumb on the stick during a running jump or a climb.
  if(k==='KeyW'||k==='Space'||k==='ShiftLeft')el.onpointermove=e=>{
   const cmd=contacts.get(e.pointerId)
   const running=mode==='foot'&&k==='ShiftLeft'
   if(!cmd||!running&&mode!=='air')return
   const other=k==='Space'?'KeyW':'Space'
   const sibling=root.querySelector('[data-hold="'+other+'"]')
   if(!sibling||sibling.hidden)return
   const r=sibling.getBoundingClientRect()
   if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){
    if(cmd.keys.length===1){
     cmd.keys.push(other)
     pending.add(other)
    }
    sibling.classList.add('held')
   }else if(cmd.keys.length>1){
    cmd.keys.pop()
    if(!held(other))sibling.classList.remove('held')
   }
  }
  return el
 }
 function sync(){
  if(!enabled.matches)return
  const next=g.view===3&&!g.entry?'camera':g.eva?'eva':g.walk?'foot':g.aboardWalk||g.docked&&!g.enduranceChase||g.seal?'linked':g.surface||g.entry||g.liftAxis?'air':!g.linked&&g.sol===g.stationSol&&g.range<4000?'dock':'space'
  const trim=root.children[1],power=root.children[2]
  if(mode!==next){
   expand(false)
   // The stick, roll, main and reverse controls keep pointer capture across
   // the atmosphere boundary. Space changes meaning there and must release.
   const flying=m=>m==='dock'||m==='space'||m==='air'
   const sameDeck=flying(next)&&flying(mode)
   if(sameDeck){
    pending.clear()
    for(const [id,cmd] of contacts){
     if(!['KeyW','KeyS','ArrowLeft','ArrowRight'].includes(cmd.keys[0]))release(id)
     else cmd.keys.length=1
    }
    for(const el of [...trim.children,...power.children]){
     if(!['KeyW','KeyS','ArrowLeft','ArrowRight'].includes(el.dataset.hold))el.remove()
     else el.classList.toggle('held',held(el.dataset.hold))
    }
   }else reset()
   mode=next;rcs=fine=false;root.dataset.mode=mode
   if(!sameDeck){trim.replaceChildren();power.replaceChildren()}
   if(next==='foot'||next==='camera'){
    if(next==='foot')button(power,'Space','Jump')
    else{button(power,'CameraUp','Up');button(power,'CameraDown','Down')}
    button(power,'ShiftLeft',next==='foot'?'Run':'Fast')
   }else if(next!=='linked'&&next!=='eva'){
    const turn=mode==='air'?'Bank':'Roll'
    toggle.textContent=turn
    for(const direction of ['Left','Right']){
     const key='Arrow'+direction
     const control=sameDeck?trim.querySelector('[data-hold="'+key+'"]'):button(trim,key,direction)
     control.setAttribute('aria-label',turn+' '+direction.toLowerCase())
    }
    if(mode==='air'){
     button(trim,'gear','Gear','Toggle landing gear')
     button(trim,'KeyZ','Drag','Air brake')
    }else if(mode==='dock'){
     button(trim,'fine','Fine','Precision thrust')
     button(trim,'rcs','RCS','Translate with joystick')
    }
    if(!sameDeck)button(power,'KeyW','Main','Main thrust')
    if(mode==='air')button(power,'Space','Lift','Lift or double tap to hold altitude')
    else button(power,'ShiftLeft','Boost')
    if(!sameDeck)button(power,'KeyS','Retro','Reverse thrust')
    button(power,mode==='air'?'KeyB':'Space','Brake')
   }
  }
  root.hidden=next==='linked'||!!g.fall||!!g.dead||!!(g.surface?.flood&&g.surface.flood!=='ready')
  toggle.hidden=root.hidden||!['dock','air','space'].includes(mode)||g.assisting
  if(toggle.hidden&&root.classList.contains('expanded'))expand(false)
  root.classList.toggle('assisted',g.assisting&&mode!=='foot'&&mode!=='camera')
  const floating=mode==='foot'&&g.linked&&g.weightless
  if(mode==='foot'){
   power.querySelector('[data-hold="ShiftLeft"]').hidden=floating
   const jump=power.querySelector('[data-hold="Space"]')
   jump.hidden=!g.surface?.out&&(g.inRanger||!!g.seatMove||!!g.ladderMove||!!g.ladderStopped)
   const title=g.spokeDrift?'Grab':floating?'Push off':'Jump'
   if(jump.textContent!==title){jump.textContent=title;jump.setAttribute('aria-label',title)}
  }
  const label=rcs?'Move':floating?'Float':mode==='foot'?'Walk':mode==='camera'?'Move':mode==='eva'?'Look':'Steer'
  if(stick.lastChild.textContent!==label){stick.lastChild.textContent=label;stick.setAttribute('aria-label',label)}
  for(const [key,on] of [['fine',fine],['rcs',rcs],['gear',g.gear],['Space',mode==='air'&&(g.surface||g.entry)?.hold!=null]]){
   const b=root.querySelector('[data-hold="'+key+'"]')
   if(b&&b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',String(on))
  }
 }
 function axes(){
  if(!enabled.matches)return null
  const move=mode==='foot'||mode==='camera'
  return {x:move||rcs?0:axisY,y:move||rcs?0:-axisX,drive:move?axisY:0,side:move?axisX:0,
   strafe:rcs?axisX:0,lift:rcs?axisY:0,precision:fine}
 }
 enabled.onchange=()=>{reset();mode='';sync()}
 sync()
 return {enabled,down,reset,axes,sync,consume:()=>pending.clear()}
}
