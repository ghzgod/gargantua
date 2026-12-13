import {V} from './render'
import {Matrix4} from 'three'
const ranger=[
 ['Wing',[-4.18,1.51,5.63],[-2.08,.87,-5.24]],
 ['Aft',[-3.97,1.76,13.85],[.36,-.22,7.36]],
 ['Nose',[4.53,2.4,-19.8],[0,.12,-2.16]]
]
const endurance=[
 ['Rim',[29.8,2.2,5.96],[6.8,10.4,1.74]],
 ['Berth',[9.7,-1.7,8.28],[0,0,7.3]],
 ['Drives',[-9.2,32.4,-12.1],[-20,11.8,-1.13]]
]
export const mountName=g=>g.view===8?'Belly cam':g.view===7?"Dock cam":(g.carrier?endurance:ranger)[g.view-4]?.[0]
export function mounted(camera,g,ship){
 const [,from,to]=(g.carrier?endurance:ranger)[g.view-4]
 const eye=V(...from),aim=V(...to),up=V(0,1,0)
 camera.position.copy(eye).applyQuaternion(ship.quaternion).add(ship.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,up)).premultiply(ship.quaternion)
}

import {contactRange,receiver} from './rendezvous'
export function dockCam(camera,g,station,ship){
 // A receiver-mounted lens looks across the mating plane. When the station
 // is out of this system, inspect the stowed adapter from the Ranger instead.
 const onHub=station.visible&&(g.carrier||g.docked||g.range<125)
 const gap=g.carrier||g.docked?0:Math.max(0,g.range-contactRange)
 const host=onHub?station:ship
 const eye=onHub?V(2.28,.53,receiver+.63):V(-3.74,1.42,12.12)
 const aim=onHub?V(.46,.13,receiver+.12+Math.min(3,gap*.46)):V(0,0,8.52)
 camera.position.copy(eye).applyQuaternion(host.quaternion).add(host.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,V(0,1,0))).premultiply(host.quaternion)
}
import {floorPort} from './airframe'
export function ventralCam(camera,ship){
 const eye=V(1.34,-4.59,7.88),aim=V(0,floorPort.outerY,floorPort.z)
 camera.position.copy(eye).applyQuaternion(ship.quaternion).add(ship.position)
 camera.quaternion.setFromRotationMatrix(new Matrix4().lookAt(eye,aim,V(0,0,-1))).premultiply(ship.quaternion)
}
