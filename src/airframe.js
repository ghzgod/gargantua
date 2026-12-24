import {MathUtils} from 'three'
// Meters, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82
// Standing envelope of the four joined columns in the supplied scale study.
export const robotSize={height:1.52,width:.79,depth:.20}
const suitRadius=.39
export const crewClearance=suitRadius+.5*Math.hypot(robotSize.width,robotSize.depth)
export const foldedGap=suitRadius+robotSize.height/2
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
export const seatX=.86,seatZ=.205
// Both flight seats sit behind the sill on matching low pedestals.
export const pilotRiser=.066
export const rangerEye=[-seatX,1.304+pilotRiser,seatZ-.032]
export const transom=8.205
// Clear dimensions inside the gasket, from the finished walking surface.
export const bayHalf=.824,bayHeight=1.98,bayTop=deckY+bayHeight
export function deckOffset(ranger){return ranger?deckY:0}
export const shellScale=18.5/178.39099

// Only the circular station coupling needs a crouch. The whole square
// pressure door lowers for a surface exit.
export const sleeveStart=5.85
export function crouch(depth){
 return MathUtils.smootherstep(depth,sleeveStart,7.36)
}
