import {CatmullRomCurve3,Line3,Quaternion,Vector3} from 'three'
import {U} from './flight'
import {burnCost,flightPower,transferDuration} from './transfers'

// JPL, approximate positions, Table 1 (1800 to 2050).
// https://ssd.jpl.nasa.gov/planets/approx_pos.html
// Each pair gives a, e, i, mean longitude, longitude of perihelion and
// ascending node at J2000, then rates per Julian century. Earth uses the
// Earth-Moon barycenter. The chart uses UTC as an approximation to TDB.
const elements=[
 [[.38709927,.20563593,7.00497902,252.25032350,77.45779628,48.33076593],
  [.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081]],
 [[.72333566,.00677672,3.39467605,181.97909950,131.60246718,76.67984255],
  [.00000390,-.00004107,-.00078890,58517.81538729,.00268329,-.27769418]],
 [[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0],
  [.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0]],
 [[1.52371034,.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891],
  [.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343]],
 [[5.20288700,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],
  [-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106]],
 [[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],
  [-.00125060,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]],
 [[19.18916464,.04725744,.77263783,313.23810451,170.95427630,74.01692503],
  [-.00196176,-.00004397,-.00242939,428.48202785,.40805281,.04240589]],
 [[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],
  [.00026291,.00005105,.00035372,218.45945325,-.32241464,-.00508664]]
]
const rad=Math.PI/180,epoch=Date.UTC(2000,0,1,12)
const au=149597870700,chartAU=12000
export function heliocentric(index,ms=Date.now()){
 const t=(ms-epoch)/(36525*86400000)
 const [base,rate]=elements[index]
 const [a,e,i,l,p,n]=base.map((v,j)=>v+rate[j]*t)
 const m=((l-p)%360)*rad
 let E=m
 for(let j=0;j<6;j++)E-=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E))
 const x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E)
 const w=(p-n)*rad,node=n*rad,tilt=i*rad
 const u=x*Math.cos(w)-y*Math.sin(w),v=x*Math.sin(w)+y*Math.cos(w)
 // Ecliptic (x,y,z) becomes (x,z,-y) in the game's Y-up frame.
 return new Vector3(u*Math.cos(node)-v*Math.cos(tilt)*Math.sin(node),v*Math.sin(tilt),
  -u*Math.sin(node)-v*Math.cos(tilt)*Math.cos(node))
}

// The mouth is on the sunward side of Saturn, above its ring plane.
// Transform the whole ecliptic together, keeping the real relative angles
// of the terminator, poles and other planets independent of ship attitude.
export function passageFrame(axis,ms=Date.now()){
 const approach=heliocentric(5,ms).normalize()
 approach.applyAxisAngle(new Vector3(0,1,0),.48)
 approach.y-=.32
 return new Quaternion().setFromUnitVectors(approach.normalize(),axis)
}

// Equatorial radii in km, https://ssd.jpl.nasa.gov/planets/phys_par.html
// Compress size differences for visibility, independently of chart distances.
const radii=[2440.53,6051.8,6378.1366,3396.19,71492,60268,25559,24764]
export const solarRadius=i=>i===10?500:i===9?26:i===8?1000:1800*Math.sqrt(radii[i]/radii[5])
export function solarPosition(g,index,ms=Date.now()){
 if(index===8)return g.body[5].clone()
 if(index===9)return g.body[1].clone()
 const axis=g.solarAxis?.lengthSq()?g.solarAxis.clone().normalize():new Vector3(0,0,-1)
 const saturn=g.body[5].clone().addScaledVector(axis,10000/U)
 if(index===5)return saturn
 const r=index===10?new Vector3():heliocentric(index,ms)
 r.sub(heliocentric(5,ms))
 if(g.solarFrame)r.applyQuaternion(g.solarFrame)
 return saturn.addScaledVector(r,chartAU/U)
}

// Fit a path around the displayed globes, Saturn's outer ring and the throat.
// Check short chords along the actual spline after each detour. A single long
// straight leg can pass right through the Sun between two sample points.
function clearPath(start,end,obstacles){
 const points=[start,end],line=new Line3(),nearest=new Vector3()
 for(let pass=0;pass<16;pass++){
  const curve=new CatmullRomCurve3(points)
  let hit=null
  for(const {center,radius} of obstacles){
   const safe=Math.min(radius,.99*start.distanceTo(center),.99*end.distanceTo(center))
   const steps=points.length===2?1:12
   line.start.copy(start)
   for(let j=1;j<=steps*(points.length-1);j++){
    curve.getPoint(j/(steps*(points.length-1)),line.end)
    line.closestPointToPoint(center,true,nearest)
    const gap=nearest.distanceTo(center)
    if(gap<safe&&(!hit||gap/safe<hit.ratio)){
     const normal=nearest.clone().sub(center)
     if(gap<1e-6){
      const axis=line.delta(new Vector3()).normalize()
      normal.set(0,1,0)
      if(Math.abs(axis.y)>.9)normal.set(1,0,0)
      normal.addScaledVector(axis,-normal.dot(axis))
     }
     hit={ratio:gap/safe,index:Math.ceil(j/steps),point:normal.setLength(radius*1.35).add(center)}
    }
    line.start.copy(line.end)
   }
  }
  if(!hit)return curve
  points.splice(hit.index,0,hit.point)
 }
 return null
}

export function solarPlan(g,index,ms=Date.now()){
 if(!Number.isInteger(index)||index<0||index>9||g.solarBody===index)return null
 const boost=!!(g.carrier||g.docked)
 if(index===9&&(boost||!g.stationSol))return null
 const start=(g.docked?g.body[1]:g.pos).clone()
 const center=solarPosition(g,index,ms)
 const approach=index===9?g.dockAxis.clone():start.clone().sub(center)
 const r=index<8?solarRadius(index):0
 const distance=index===9?1200:index===8?3260:Math.max(r*3.2,r+1400)
 if(!approach.lengthSq())approach.set(0,1,0)
 const end=center.clone().add(approach.setLength(distance/U))
 if(start.distanceTo(end)*U<1)return null
 const obstacles=[0,1,2,3,4,5,6,7,10].map(i=>({
  center:solarPosition(g,i,ms),radius:solarRadius(i)*(i===5?2.45:1.2)/U
 }))
 obstacles.push({center:g.body[5],radius:1250/U})
 if(!boost&&g.stationSol)obstacles.push({center:g.body[1],radius:150/U})
 const curve=clearPath(start,end,obstacles)
 if(!curve)return null
 const meters=curve.getLength()*U*au/chartAU
 const acceleration=flightPower(boost),duration=transferDuration(meters,acceleration)
 const fuel=boost?g.endFuel:g.fuel,cost=burnCost(fuel,duration,boost)
 return {curve,duration,meters,elapsed:0,kps:0,remaining:meters/1000,solar:true,destination:index,
  center,acceleration,boost,allowed:!g.realisticFuel||fuel>=cost,cost}
}
