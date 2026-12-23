import {MathUtils} from 'three'
// Meters, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
export const seatX=.86,seatZ=.205
// Both flight seats sit behind the sill on matching low pedestals.
export const pilotRiser=.066
export const rangerEye=[-seatX,1.304+pilotRiser,seatZ-.032]
export const transom=8.205
export function deckOffset(ranger){return ranger?deckY:0}
export const shellScale=18.5/178.39099

// Ease the helmet below the flight-deck crossbar and the aft pressure sleeve.
// The walking camera and suit use the same headroom along the aisle.
export function crouch(depth){
 const ease=MathUtils.smootherstep
 const beam=.58*ease(depth,2.34,2.88)*(1-ease(depth,3.49,3.97))
 const sleeve=ease(depth,5.25,6.83)*(1-ease(depth,8.35,9.78))
 return Math.max(beam,sleeve)
}
