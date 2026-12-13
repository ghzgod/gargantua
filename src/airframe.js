// Metres, starboard +X, dorsal +Y, tail +Z. One set of registrations for
// the orbit camera, terrain, external pressure shell and walkable interiors.
export const deckY=-.82
export const floorPort={z:5.56,radius:.65,rim:.775,outerY:-1.062}
export const seatX=.86,seatZ=.483
export const rangerEye=[-seatX,1.304,seatZ-.032]
// Endurance helm eye in station metres: Command at the top of the ring (+X), seat facing forward (-Z).
export const commandEye=[25.563,0,-.163]
export const irisZ=3.194,transom=8.205
export function deckOffset(ranger){return ranger?deckY:0}
export const shellScale=18.5/178.39099
