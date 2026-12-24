import {airlockReady} from './airlock'
import {hoverPower} from './poweredFlight'

// The levers set engine output. Speed and height still follow the forces
// on the Ranger, even when both levers are left in place.
export function planetThrottle(g,compact,clearDrive,resetInputs){
 const toggle=document.createElement('button'),strip=document.createElement('section')
 toggle.id='powerToggle';toggle.hidden=true
 toggle.setAttribute('aria-controls','powerStrip')
 toggle.innerHTML='Thrust<small></small>'
 document.getElementById('trimToggle').before(toggle)
 strip.id='powerStrip';strip.hidden=true;strip.setAttribute('aria-label','Planetary thrust')
 function lever(name,action){
  return '<div class="lever"><label for="'+name+'Power">'+name+'<output for="'+name+'Power">0%</output></label>'+
   '<div class="travel"><input id="'+name+'Power" type="range" min="0" max="100" step="0.1" value="0" aria-label="'+name+' thrust"></div>'+action+'</div>'
 }
 strip.innerHTML=lever('Main','<button id="cutPower" aria-label="Cut both thrusters and altitude hold">Cut</button>')+
  lever('Lift','<button id="setHover" title="Balance gravity in level flight">Hover<small></small></button>')
 document.getElementById('hud').append(strip)
 const [main,lift]=strip.querySelectorAll('input')
 const summary=toggle.querySelector('small'),hover=strip.querySelector('#setHover')
 const landscape=matchMedia('(orientation:landscape) and (max-height:550px)')
 function orient(){
  const upright=landscape.matches&&compact.matches
  strip.classList.toggle('upright',upright)
  for(const slider of [main,lift])slider.setAttribute('aria-orientation',upright?'vertical':'horizontal')
 }
 landscape.addEventListener('change',orient)
 compact.addEventListener('change',orient)
 orient()
 let expanded=!compact.matches&&innerWidth>=980,active=false,planet=null,landed=false
 const settings={main:0,lift:0}
 function disclose(open){
  expanded=open
  strip.hidden=!open||!active
  toggle.setAttribute('aria-expanded',String(!strip.hidden))
 }
 function change(input,value){
  const percent=(value*100).toFixed(1)
  input.value=percent
  input.parentElement.previousElementSibling.querySelector('output').value=+percent+'%'
  input.setAttribute('aria-valuetext',+percent+' percent')
  if(input===main)settings.main=value
  else settings.lift=value
  const running=!!(settings.main||settings.lift)
  summary.textContent=running?'M'+Math.round(settings.main*100)+' L'+Math.round(settings.lift*100):''
  toggle.classList.toggle('running',running)
 }
 function releaseMain(){if(settings.main)change(main,0)}
 function releaseLift(){if(settings.lift)change(lift,0)}
 function setLift(value){
  const target=g.surface||g.entry
  if(target)target.hold=null
  change(lift,value)
 }
 main.oninput=()=>{clearDrive();change(main,+main.value/100)}
 lift.oninput=()=>setLift(+lift.value/100)
 hover.onclick=()=>setLift(hoverPower(g))
 strip.querySelector('#cutPower').onclick=()=>{
  resetInputs();releaseMain();setLift(0)
  g.message('Main and lift cut',1.4)
 }
 toggle.onclick=()=>disclose(!expanded)
 document.getElementById('trimToggle').addEventListener('click',()=>disclose(false))
 compact.addEventListener('change',()=>disclose(!compact.matches&&innerWidth>=980))
 function sync(manual){
  const s=g.surface,target=s||g.entry
  const ready=!!(manual&&target&&!g.dead&&!g.incapacitated&&g.fuel>0&&airlockReady(s)&&
   !s?.impact&&(!s?.flood||s.flood==='ready'))
  const grounded=s?.phase==='landed'
  if(!ready||planet!==target.id||grounded&&!landed){
   releaseMain();releaseLift()
  }else if(target.hold!=null)releaseLift()
  planet=target?.id;landed=grounded
  if(active!==ready){
   active=ready;toggle.hidden=!ready;disclose(expanded)
  }
  if(!strip.hidden){
   const value=(hoverPower(g)*100).toFixed(1)+'%'
   if(hover.lastChild.textContent!==value){
    hover.lastChild.textContent=value
    lift.parentElement.style.setProperty('--balance',value)
   }
  }
  return settings
 }
 return {sync,releaseMain,releaseLift,collapse(){
  if(strip.hidden)return false
  disclose(false);toggle.focus({preventScroll:true});return true
 }}
}
