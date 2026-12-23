import {V} from './render'
import {MathUtils,Matrix4} from 'three'
import {contactRange,receiver,rangerFace} from './rendezvous'
const ranger=[
 ['Wing',[-4.18,1.51,5.63],[-2.08,.87,-5.24]],
 ['Aft',[-3.97,1.76,13.85],[.36,-.22,7.36]],
 ['Nose',[4.53,2.4,-19.8],[0,.12,-2.16]]
]
const endurance=[
 ['Rim',[29.8,2.2,5.96],[6.8,10.4,1.74]],
 ['Berth',[13.6,-1.7,6.1],[0,0,3.9]],
 ['Drives',[-9.2,32.4,-12.1],[-20,11.8,-1.13]]
]
export const mountName=g=>g.view===8?'Belly cam':g.view===7?"Dock cam":(g.carrier?endurance:ranger)[g.view-4]?.[0]
export function mounted(camera,g,ship,station){
 if(g.view===8)return ventralCam(camera,ship,g.surface)
 if(g.view===7)return dockCam(camera,g,station,ship)
 if(g.carrier)ship=station
 const [,from,to]=(g.carrier?endurance:ranger)[g.view-4]
 const eye=V(...from),aim=V(...to),up=V(0,1,0)
 if(g.view===5&&!g.carrier&&!g.surface&&g.sol===g.stationSol&&g.range<contactRange+20){
  // Lift the aft lens clear of the hub before the Ranger reaches it.
  // The same path reverses on release.
  const gap=Math.max(0,g.range-contactRange)
  const close=1-MathUtils.smoothstep(gap,9,20)
  eye.lerp(V(-1.3,11.3,rangerFace-.7),close)
  aim.lerp(V(.2,0,rangerFace-.95),close)
 }
 camera.position.copy(eye).applyQuaternion(ship.quaternion).add(ship.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,up)).premultiply(ship.quaternion)
}

function dockCam(camera,g,station,ship){
 // A receiver-mounted lens looks across the mating plane. When the station
 // is out of this system, inspect the recessed hatch from the Ranger.
 const onHub=station?.visible&&(g.carrier||g.docked||g.range<125)
 const gap=g.carrier||g.docked?0:Math.max(0,g.range-contactRange)
 const host=onHub?station:ship
 const eye=onHub?V(2.76,.64,receiver-.1):V(-3.74,1.42,12.12)
 const aim=onHub?V(.46,.13,receiver+.01+Math.min(3,gap*.46)):V(0,0,rangerFace)
 camera.position.copy(eye).applyQuaternion(host.quaternion).add(host.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,V(0,1,0))).premultiply(host.quaternion)
}
import {floorPort} from './airframe'
function ventralCam(camera,ship,surface){
 // Retract the inspection boom as the skids approach the ground. Leave
 // a little clearance under the hatch, even when the hull is afloat.
 const arm=surface?MathUtils.clamp(surface.h+1.24+surface.gearHeight+floorPort.outerY-.09,.18,3.528):3.528
 const eye=V(1.34,floorPort.outerY-arm,7.88),aim=V(0,floorPort.outerY,floorPort.z)
 camera.position.copy(eye).applyQuaternion(ship.quaternion).add(ship.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,V(0,0,-1))).premultiply(ship.quaternion)
}
