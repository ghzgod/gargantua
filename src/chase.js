import {Euler,MathUtils,Quaternion,Vector3} from 'three'

// Keep the drag separate from steering and the saved free camera. Apply the
// offset to each new chase frame so the return follows the moving craft.
export function chaseLook(camera){
 let pointer=null,x,y,yaw=0,pitch=0,released=0,fromYaw,fromPitch
 const local=new Vector3(),rotation=new Quaternion(),angles=new Euler(0,0,0,'YXZ')
 function begin(e){
  pointer=e.pointerId;x=e.clientX;y=e.clientY
 }
 function release(id=pointer){
  if(pointer==null||pointer!==id)return
  pointer=null;released=performance.now();fromYaw=yaw;fromPitch=pitch
 }
 function move(e,sense){
  if(pointer!==e.pointerId)return false
  if(!e.ctrlKey||!e.buttons){release();return true}
  const scale=.005*sense/100
  yaw-=(e.clientX-x)*scale
  yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw))
  pitch=MathUtils.clamp(pitch-(e.clientY-y)*scale,-1.34,1.34)
  x=e.clientX;y=e.clientY
  return true
 }
 function orbit(target){
  local.copy(camera.position).sub(target).applyQuaternion(rotation.copy(camera.quaternion).invert())
  camera.quaternion.multiply(rotation.setFromEuler(angles))
  camera.position.copy(target).add(local.applyQuaternion(camera.quaternion))
 }
 function frame(enabled){
  if(!enabled){pointer=null;yaw=pitch=0}
  if(!yaw&&!pitch)return null
  if(pointer==null){
   const now=performance.now(),u=MathUtils.smoothstep(now-released,0,1600)
   yaw=fromYaw*(1-u);pitch=fromPitch*(1-u)
   if(u===1)return null
  }
  angles.set(pitch,yaw,0)
  return orbit
 }
 return {begin,move,release,frame}
}
