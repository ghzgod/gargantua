// Metres, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82,hubY=-.988
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
export const seatX=.86,seatZ=.483
export const rangerEye=[-seatX,1.304,seatZ-.032]
export const commandEye=[0,1.438,-26.19]
export const irisZ=3.194,transom=8.205
export function deckOffset(ranger){return ranger?deckY:hubY}
export const shellScale=18.5/178.39099
