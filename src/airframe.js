// Meters, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
export const seatX=.86,seatZ=.483
// Both forward chairs sit on raised pedestals, including the pilot rig.
export const pilotRiser=.196
export const rangerEye=[-seatX,1.304+pilotRiser,seatZ-.032]
export const transom=8.205
export function deckOffset(ranger){return ranger?deckY:0}
export const shellScale=18.5/178.39099
