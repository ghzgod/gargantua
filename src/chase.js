import {Euler,MathUtils,Quaternion,Vector3} from 'three'
import {aft,U} from './flight'

// Keep the full wing span inside a narrow viewport. The same rigid camera
// mount is used on both sides of the orbital / terrain frame change.
export function chaseMount(touch,scale,t){
 const distance=touch?25:31.2
 const height=(touch?8.1:5.57*scale)+Math.sin(t*.5)*.077
 const pitch=touch?Math.atan2(height,distance)+.052:0
 return {height,distance,pitch}
}

// Track changes in the thrust axis without inheriting the ring's spin.
export function followEndurance(camera,g,center,chase,tracking,scale,touch,height,focal){
 const axis=g.carrier?g.q:g.mount.clone().multiply(aft)
 if(!tracking)chase.copy(axis)
 const old=new Vector3(0,0,-1).applyQuaternion(chase)
 const now=new Vector3(0,0,-1).applyQuaternion(axis)
 chase.premultiply(new Quaternion().setFromUnitVectors(old,now)).normalize()
 camera.quaternion.copy(chase)
 if(g.fall)camera.quaternion.multiply(new Quaternion().setFromEuler(new Euler(-.08*g.fall,.081*g.fall,0,'YXZ')))
 let distance=(106+g.fall*6)*scale,tilt=0
 if(touch){
  // In portrait, allow for the upper instruments and lower thumb controls.
  const vertical=camera.aspect<1?MathUtils.clamp(height-270,height*.4,height*.54):height*.54
  const room=Math.min(vertical,height*camera.aspect*.81)
  distance=Math.max(102+g.fall*6,70*focal/room)
  tilt=Math.atan2(10*scale,distance)+.071
 }
 camera.position.set(0,10*scale,distance).applyQuaternion(camera.quaternion).add(center)
 return tilt
}

export function followRelease(camera,g,center,scale,mount){
 const u=MathUtils.smoothstep(g.departure.orbit,0,1)
 camera.quaternion.copy(g.q)
 camera.rotateY(Math.PI*(1-u))
 const height=mount.pitch?mount.height:mount.height*u
 const distance=mount.pitch?mount.distance:MathUtils.lerp(26*scale,mount.distance,u)
 const offset=camera.position.set(0,height,distance).applyQuaternion(camera.quaternion)
 // A turn before clearing the ring can point the nose camera straight
 // into a passing module. Keep the lens outside its entire swept volume.
 const relative=g.pos.clone().sub(g.body[1]).multiplyScalar(U)
 const axial=relative.dot(g.dockAxis)
 const along=offset.dot(g.dockAxis)
 if(axial>=12&&axial+along<12&&relative.add(offset).addScaledVector(g.dockAxis,-axial-along).length()<40){
  const before=offset.clone().normalize()
  const tangent=Math.sqrt(Math.max(0,offset.lengthSq()-(12-axial)**2))
  offset.addScaledVector(g.dockAxis,-along)
  if(offset.lengthSq()<1e-8)offset.set(1,0,0).applyQuaternion(g.mount)
  offset.setLength(tangent).addScaledVector(g.dockAxis,12-axial)
  camera.quaternion.premultiply(new Quaternion().setFromUnitVectors(before,offset.clone().normalize()))
 }
 offset.add(center)
 return u
}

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
  if(!e.buttons){release();return true}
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
 function frame(enabled,rear=false){
  if(enabled&&rear){angles.set(0,Math.PI,0);return orbit}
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
