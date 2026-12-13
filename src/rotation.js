import {Quaternion,Vector3} from 'three'

// IAU rotation elements from https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc
// Pole RA and declination in degrees with rates per Julian century.
// The prime meridian advances in degrees per day, negative for retrograde spin.
const elements=[
 [281.0103,-.0328,61.4155,-.0049,329.5988,6.1385108],
 [272.76,0,67.16,0,160.2,-1.4813688],
 [0,-.641,90,-.557,0,0], // Earth's Greenwich angle uses UT1 below.
 [317.269202,-.10927547,54.432516,-.05827105,176.049863,350.891982443297],
 [268.056595,-.006499,64.495303,.002413,284.95,870.536],
 [40.589,-.036,83.537,-.004,38.9,810.7939024],
 [257.311,0,-15.175,0,203.81,-501.1600928],
 [299.36,0,43.46,0,249.978,541.1397757]
]
const rad=Math.PI/180,epoch=Date.UTC(2000,0,1,12)
const sin=v=>Math.sin(v*rad),cos=v=>Math.cos(v*rad)
const x=new Vector3(1,0,0),z=new Vector3(0,0,1)
// Textures use +Y north, +Z Greenwich and +X east. In IAU body coordinates
// these three directions are +Z, +X and +Y respectively.
const globeToBody=new Quaternion(.5,.5,.5,.5)
const equatorialToWorld=new Quaternion().setFromAxisAngle(x,-(23.439291111+90)*rad)
const turn=new Quaternion()

export function planetRotation(index,ms=Date.now()){
 const utc=(ms-epoch)/86400000
 // Approximate TDB by TT. UTC trails TT by 37 + 32.184 s since 2017.
 const d=utc+69.184/86400,t=d/36525
 const [a,da,b,db,w,dw]=elements[index]
 let ra=a+da*t,dec=b+db*t,angle=w+dw*d
 if(index===0){
  const m=174.7910857+4.092335*d
  angle+=.01067257*sin(m)-.00112309*sin(2*m)-.00011040*sin(3*m)-.00002539*sin(4*m)-.00000571*sin(5*m)
 }else if(index===2){
  // Earth rotation angle in the non-rotating equatorial frame, using UTC
  // for UT1. Remove the node angle applied by the pole rotation below.
  // https://github.com/liberfa/erfa/blob/master/src/era00.c
  angle=360*(.779057273264+utc%1+.00273781191135448*utc)-ra-90
 }else if(index===3){
  ra+=.000068*sin(198.991226+19139.4819985*t)+.000238*sin(226.292679+38280.8511281*t)
     +.000052*sin(249.663391+57420.7251593*t)+.000009*sin(266.183510+76560.636795*t)+.419057*sin(79.398797+.5042615*t)
  dec+=.000051*cos(122.433576+19139.9407476*t)+.000141*cos(43.058401+38280.8753272*t)
      +.000031*cos(57.663379+57420.7517205*t)+.000005*cos(79.476401+76560.6495004*t)+1.591274*cos(166.325722+.5042615*t)
  angle+=.000145*sin(129.071773+19140.0328244*t)+.000157*sin(36.352167+38281.0473591*t)
       +.000040*sin(56.668646+57420.929536*t)+.000001*sin(67.364003+76560.2552215*t)
       +.000001*sin(104.792680+95700.4387578*t)+.584542*sin(95.391654+.5042615*t)
 }else if(index===4){
  const ja=99.360714+4850.4046*t,jb=175.895369+1191.9605*t,jc=300.323162+262.5475*t
  const jd=114.012305+6070.2476*t,je=49.511251+64.3*t
  ra+=.000117*sin(ja)+.000938*sin(jb)+.001432*sin(jc)+.000030*sin(jd)+.002150*sin(je)
  dec+=.000050*cos(ja)+.000404*cos(jb)+.000617*cos(jc)-.000013*cos(jd)+.000926*cos(je)
 }else if(index===7){
  const n=357.85+52.316*t
  ra+=.7*sin(n)
  dec-=.51*cos(n)
  angle-=.48*sin(n)
 }
 return equatorialToWorld.clone()
  .multiply(turn.setFromAxisAngle(z,(ra+90)*rad))
  .multiply(turn.setFromAxisAngle(x,(90-dec)*rad))
  .multiply(turn.setFromAxisAngle(z,(angle%360)*rad))
  .multiply(globeToBody)
}
