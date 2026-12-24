import {MathUtils} from 'three'
// Meters, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82
// Four 2 m columns on 251 mm centers, including the display faces.
export const robotSize={height:2,width:.998,depth:.260}
export const robotDeckRise=.018
const suitRadius=.39
export const crewClearance=suitRadius+.5*Math.hypot(robotSize.width,robotSize.depth)
export const foldedGap=suitRadius+robotSize.height/2
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
// The pilot's visor sits 32 mm in front of the seat pivot.
export const seatX=.86,seatZ=.055
export const rangerEye=[-seatX,1.304,seatZ-.032]
export const transom=8.205
// Clear dimensions inside the gasket, from the finished walking surface.
export const bayHalf=.824,bayHeight=2.055,bayTop=deckY+bayHeight
export function deckOffset(ranger){return ranger?deckY:0}
export const shellScale=18.5/178.39099

// Only the circular station coupling needs a crouch. The whole square
// pressure door lowers for a surface exit.
export const sleeveStart=5.85
export function crouch(depth){
 return MathUtils.smootherstep(depth,sleeveStart,7.36)
}
