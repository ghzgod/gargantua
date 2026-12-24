import {ShapeUtils,Vector2,Vector3,MathUtils} from 'three'
import {transom,bayHalf,bayTop,deckY} from './airframe'

// Ship coordinates in meters. The docking face is 14 cm behind the transom.
// Loft the two halves through the section lines in the plan and elevation.
// z, crown, fall to the shoulder, half span, tip elevation, keel elevation.
const nose=transom+.14-18.5,join=4.6375,shoulder=2.47
// The ceiling liner and the skin above it follow the pressure door.
export const spineTop=bayTop+.106
const stations=[
 [nose, .046,.012,2.17,.063,-.304],
 [-10.02,.103,.015,2.42,.118,-.354],
 [-9.72,.136,.022,2.65,.209,-.403],
 [-8.95,.155,.026,2.89,.303,-.449],
 [-7.55,.181,.036,3.29,.35,-.502],
 [-6.03,.21,.046,3.72,.29,-.536],
 [-5.59,.22,.051,3.84,.251,-.548],
 [-5.52,.245,.052,3.86,.241,-.557],
 [-5.49,.28,.053,3.87,.233,-.561],
 [-5.27,.292,.062,3.93,.21,-.585],
 [-4.15,.33,.083,4.23,.08,-.689],
 [-3.49,.374,.108,4.41,.001,-.754],
 [-3.20,.412,.132,4.49,-.052,-.786],
 [-2.92,.46,.165,4.57,-.103,-.821],
 [-2.62,.539,.199,4.65,-.163,-.867],
 [-2.23,.642,.244,4.76,-.241,-.932],
 [-1.83,.748,.29,4.87,-.324,-.989],
 [-1.45,.849,.336,4.97,-.402,-1.019],
 [-1.05,.955,.392,5.08,-.489,-1.035],
 [-.61,1.072,.458,5.20,-.584,-1.041],
 [-.12,1.201,.519,5.33,-.69,-1.041],
 [.46,1.324,.599,5.49,-.817,-1.034],
 [.89,1.365,.609,5.6,-.908,-1.026],
 [1.37,1.397,.61,5.39,-.754,-1.019],
 [1.96,1.414,.603,5.13,-.555,-1.016],
 [2.67,1.406,.578,4.81,-.322,-1.012],
 [3.25,1.398,.556,4.55,-.135,-1.007],
 [3.82,1.364,.485,4.296,.06,-1.003],
 [4.27,spineTop+.019,.338,4.09,.218,-1.001],
 [4.49,spineTop+.014,.19,3.987,.302,-1],
 [join,spineTop+.010,.127,3.906,.415,-1]
]
function section(z,k){
 let i=1
 while(i<stations.length-1&&stations[i][0]<z)i++
 const a=stations[i-1],b=stations[i]
 return MathUtils.lerp(a[k],b[k],(z-a[0])/(b[0]-a[0]))
}

// Near-flat center plates break into two distinct, more steeply canted
// shoulder planes. Pane edges and their internal reveals share this skin.
export function roof(x,z){
 const u=Math.abs(x),s=section(z,2)
 return section(z,1)-s*(.027*u+.32*Math.max(0,u-1.49)+1.059*Math.max(0,u-1.887))
}

// Seven flush, inset crown panes per side. The forward pane is a low
// trapezoid with a separate quarter light under the central mullion.
// Each outline includes the gasket. Coordinates are in the hull plane.
const apertures=[
 [.11,[.307,-3.057],[1.575,-2.927],[1.361,-1.938],[.505,-1.954]],
 [.038,[.112,-2.515],[.224,-2.503],[.335,-1.884],[.109,-1.887]],
 [.053,[.477,-1.736],[1.278,-1.842],[1.348,-1.281],[1.038,-1.264]],
 [.064,[.155,-1.617],[.335,-1.619],[1.147,-1.115],[1.136,-.637],[.175,-.824]],
 [.076,[.322,-.465],[1.064,-.467],[1.228,.039],[.842,.661],[.258,.66]],
 [.086,[.236,1.56],[.714,1.56],[1.179,2.265],[1.185,3.126],[.518,2.984]],
 [.064,[.625,3.535],[.931,3.524],[1.008,4.291],[.457,4.18]],
 [.053,[1.899,-2.671],[2.242,-2.53],[2.263,-2.021],[1.864,-2.012]],
 [.063,[1.784,-1.855],[2.253,-1.817],[2.319,-1.407],[1.752,-1.241]],
 [.062,[1.906,-.476],[2.151,-.503],[2.255,.162],[1.847,.311]],
 [.054,[1.587,.741],[2.24,.816],[2.136,1.815],[1.632,1.184]]
]

function rounded([radius,...points],inset=0){
 // Offset each straight edge first. Shrinking a finished arc along its
 // vertex normals would fold the gasket over itself in the tight corners.
 const raw=points.map(p=>new Vector2(...p)),outline=[]
 const normals=raw.map((p,i)=>{
  const d=raw[(i+1)%raw.length].clone().sub(p).normalize()
  return new Vector2(-d.y,d.x)
 })
 const plane=raw.map((p,i)=>{
  const a=normals[(i+raw.length-1)%raw.length],b=normals[i]
  return p.addScaledVector(a.clone().add(b),inset/(1+a.dot(b)))
 })
 const corner=Math.max(.011,radius-inset)
 for(let i=0;i<plane.length;i++){
  const p=plane[i],to=k=>p.clone().lerp(plane[k],Math.min(.44,corner/p.distanceTo(plane[k])))
  const a=to((i+plane.length-1)%plane.length),b=to((i+1)%plane.length)
  for(let j=0;j<=5;j++){
   const f=j/5
   outline.push(a.clone().lerp(p,f).lerp(p.clone().lerp(b,f),f))
  }
 }
 return outline
}
const lights=apertures.map(a=>rounded(a))
const breaks=[['x',1.49],['x',1.887],...stations.filter(([z])=>z> -3.49&&z<join).map(([z])=>['y',z])]
// Each profile follows the same edge subdivisions as the pressure shell.
function contours(id){
 const inset=id===1?.017:.036
 const layers=[lights[id],...[.002,inset,inset+.009,inset+.02,.007].map(w=>rounded(apertures[id],w))]
 const result=layers.map(()=>[])
 for(let j=0;j<layers[0].length;j++){
  const k=(j+1)%layers[0].length,a=layers[0][j],b=layers[0][k],ts=[0]
  for(const [axis,value] of breaks){
   if((a[axis]-value)*(b[axis]-value)<0)ts.push((value-a[axis])/(b[axis]-a[axis]))
  }
  for(const t of ts.sort((a,b)=>a-b))layers.forEach((row,i)=>result[i].push(row[j].clone().lerp(row[k],t)))
 }
 return result
}
// The cabin lining starts at the lower edge between the two front arcs.
export function pilotWindow(side){
 return [lights[0][5],lights[0][6]].map(({x,y:z})=>[side*x,roof(x,z)-.048,z])
}

// Cut a planar triangle at the section lines before lifting it onto the roof.
// Intersections are shared by the shell, seal and glass, including at a chine.
function split(polys,key,level){
 const pieces=[]
 for(const poly of polys){
  if(poly.every(p=>p[key]>=level)||poly.every(p=>p[key]<=level)){pieces.push(poly);continue}
  const lo=[],hi=[]
  for(let j=0;j<poly.length;j++){
   const p=poly[j],q=poly[(j+1)%poly.length],a=p[key]-level,b=q[key]-level
   if(a<=0)lo.push(p)
   if(a>=0)hi.push(p)
   if(a*b<0){
    const hit=p.clone().lerp(q,a/(a-b))
    lo.push(hit);hi.push(hit)
   }
  }
  pieces.push(lo,hi)
 }
 return pieces
}

// Each shoulder rolls down to a foil-lined channel and a turned outer
// blade. Keep the center plates continuous at the start of the canopy.
function sectionRing([z,high,,width,tip,low]){
 const deck=Math.min(shoulder,width-.105),h=roof(deck,z),span=width-deck
 const root=deck+.38*span,gutter=deck+.716*span,stripe=span*.166
 const flare=MathUtils.smoothstep(z,-9.92,-8.65)*(1-MathUtils.smoothstep(z,3.62,join))
 const aft=MathUtils.smoothstep(z,3.25,join)
 const curved=f=>MathUtils.lerp(h,tip,f*(1.32-.32*f))
 const rim=MathUtils.lerp(curved(.38),.956,aft)
 const channel=MathUtils.lerp(curved(.716)-.047*flare,.851,aft)
 const ridge=tip+.066+.078*flare
 const xy=(x,y)=>new Vector3(x,y,z)
 return [xy(0,high),xy(1.49,roof(1.49,z)),xy(1.887,roof(1.887,z)),xy(deck,h),
  xy(root,rim),xy(gutter,channel),xy(width-stripe,ridge),xy(width,tip),
  xy(width-.027,tip-.083),xy(width-stripe,tip-.14),
  xy(root,MathUtils.lerp(low,tip-.094,.56)),xy(deck-.075,low+.114),
  xy(Math.min(2.2,deck-.16),low),xy(0,low)]
}

// Height on the actual wing panels. Both the jet inserts and their vapor
// origins use these coordinates, including the slope of the underside.
function panelY(x,z,upper=true){
 if(upper&&x<=shoulder)return roof(x,z)
 const row=sectionRing([z,section(z,1),0,section(z,3),section(z,4),section(z,5)])
 for(let i=upper?3:9;i<row.length-1;i++){
  const a=row[i],b=row[i+1]
  if(upper?x<=b.x:x>=b.x)return MathUtils.lerp(a.y,b.y,(x-a.x)/(b.x-a.x))
 }
 return row[7].y
}
export function jetPort(side,aft,vertical){
 const z=aft>0?1.882:-8.238
 if(!vertical){
  const origin=new Vector3(side*section(z,3),section(z,4)-.045,z)
  return {origin,axis:new Vector3(side,0,0),radius:.036}
 }
 const x=vertical>0?(aft>0?2.972:2.626):(aft>0?2.811:1.975)
 const y=(dx,dz)=>panelY(x+dx,z+dz,vertical>0)
 const axis=new Vector3(side*(y(-.02,0)-y(.02,0)),.04,y(0,-.02)-y(0,.02)).normalize().multiplyScalar(vertical)
 const origin=new Vector3(side*x,y(0,0),z).addScaledVector(axis,.033)
 return {origin,axis,radius:aft>0?.098:.064}
}

// Material numbers on the interleaved shell. Metal rings use the last two
// fields as distances along and across the gasket for the fastener pattern.
const glass=1,skin=0,seal=-2,ceramic=-3,foil=-4,carbon=-5,edge=-6,grille=-7
export function rangerHull(aft){
 const vertices=[],ab=new Vector3(),ac=new Vector3()
 function triangle(a,b,c,finish,smooth=false){
  const n=ab.subVectors(b,a).cross(ac.subVectors(c,a))
  if(n.lengthSq()<1e-18)return
  n.normalize()
  for(const side of [1,-1])for(const p of side===1?[a,b,c]:[a,c,b]){
   const normal=smooth?p.normal:n
   vertices.push(p.x*side,p.y,p.z,normal.x*side,normal.y,normal.z,p.u??1,p.code??finish)
  }
 }
 function quad(a,b,c,d,finish){
  triangle(a,b,c,finish)
  triangle(a,c,d,finish)
 }
 function top(p,drop=0){
  const x=p.x,z=p.y,v=new Vector3(x,roof(x,z)-drop,z)
  v.normal=new Vector3(roof(x-.014,z)-roof(x+.014,z),.028,roof(x,z-.014)-roof(x,z+.014)).normalize()
  return v
 }
 const deck=[new Vector2(0,-3.49),new Vector2(shoulder,-3.49),new Vector2(shoulder,join),new Vector2(0,join)]
 const faces=ShapeUtils.triangulateShape(deck,lights),points=[...deck,...lights.flat()]
 let polys=faces.map(face=>face.map(i=>points[i]))
 for(const [axis,value] of breaks)polys=split(polys,axis,value)
 for(const poly of polys){
  const ring=poly.map(p=>top(p))
  for(let i=2;i<ring.length;i++)triangle(ring[0],ring[i],ring[i-1],skin,true)
 }
 for(const [id,path] of lights.entries()){
  const center=path.reduce((p,q)=>p.add(q),new Vector2()).divideScalar(path.length)
  const drops=[0,-.006,-.006,.034,.041,id===0?.051:.086]
  const [rim,flange,inner,bottom,lens,lining]=contours(id).map((row,i)=>row.map(p=>top(p,drops[i])))
  const mid=top(center,.041),count=rim.length
  let length=0
  for(let j=0;j<count;j++){
   const k=(j+1)%count,d=rim[j].distanceTo(rim[k])
   quad(rim[j],flange[j],flange[k],rim[k],seal)
   const strip=(p,u,code)=>Object.assign(p.clone(),{u,code})
   quad(strip(flange[j],length,-1),strip(inner[j],length,-1.5),
    strip(inner[k],length+d,-1.5),strip(flange[k],length+d,-1),seal)
   quad(inner[j],bottom[j],bottom[k],inner[k],seal)
   quad(bottom[j],lens[j],lens[k],bottom[k],seal)
   quad(lens[j],lining[j],lining[k],lens[k],seal)
   triangle(mid,lens[k],lens[j],glass,true)
   length+=d
  }
 }

 // The nose has a blunt carbon lip, a stepped center plate, and long, thin
 // chines that sweep down to the two widest points before folding upward.
 const rings=stations.map(sectionRing)
 const finish=[ceramic,ceramic,ceramic,skin,foil,edge,foil,carbon,carbon,carbon,edge,carbon,carbon]
 for(let j=1;j<rings.length;j++){
  const prev=rings[j-1],cur=rings[j]
  for(let i=stations[j][0]>-3.49?3:0;i<finish.length;i++)
   quad(prev[i],cur[i],cur[i+1],prev[i+1],finish[i])
 }
 // The paired service strips sit on the sloping flanks below the aft lights.
 const plate=(x1,x2,z1,z2,lift,finish)=>{
  const corner=(x,z)=>new Vector3(x,panelY(x,z)+lift,z)
  quad(corner(x1,z1),corner(x1,z2),corner(x2,z2),corner(x2,z1),finish)
 }
 for(const [a,b] of [[1.61,1.96],[1.96,2.67],[2.67,3.25]])plate(2.594,3.348,a,b,.012,edge)
 for(const z of [2.263,2.815])for(let i=0;i<5;i++){
  const f=z+i*.047
  plate(2.692,3.232,f,f+.026,.027,foil)
 }
 // The forward heat shield bears two narrow raised seams.
 for(const [a,b] of [[-9.72,-8.95],[-8.95,-7.55],[-7.55,-6.03],[-6.03,-5.59]]){
  plate(1.934,1.96,a,b,.012,foil)
 }
 // Each jet has a metal lip set around a dark, recessed throat.
 for(const end of [-1,1])for(const vertical of [-1,0,1]){
  const {origin,axis,radius}=jetPort(1,end,vertical)
  const u=new Vector3(0,0,1).cross(axis).normalize(),v=axis.clone().cross(u)
  const point=(i,r,h)=>{
   const t=i*Math.PI/8
   return origin.clone().addScaledVector(u,radius*r*Math.cos(t)).addScaledVector(v,radius*r*Math.sin(t)).addScaledVector(axis,h)
  }
  for(let i=0;i<16;i++){
   const k=i+1
   quad(point(i,1.15,-.043),point(k,1.15,-.043),point(k,1,0),point(i,1,0),edge)
   quad(point(i,1,0),point(k,1,0),point(k,.79,0),point(i,.79,0),foil)
   quad(point(i,.79,0),point(k,.79,0),point(k,.54,-.014),point(i,.54,-.014),seal)
   triangle(point(i,.54,-.014),point(k,.54,-.014),point(0,0,-.014),seal)
  }
 }
 const first=rings[0]
 for(const [i,j,k] of ShapeUtils.triangulateShape(first.map(p=>new Vector2(p.x,p.y)),[]))
  triangle(first[i],first[k],first[j],carbon)
 // Machine a real through passage in the retained aft housing. Its old
 // roof came down across the center of the ramp. Keep the two outboard
 // engine casings and close their cut edges against a new raised spine.
 const jamb=bayHalf+.068,tail=transom-.023
 const cap=[[join,section(join,1),1.13],[5.72,spineTop+.008,1.176],[6.51,spineTop+.005,.94],
  [7.54,spineTop+.002,.797],[tail,spineTop,.734]]
 const spine=([z,h,shoulderY])=>[new Vector3(0,h,z),new Vector3(jamb,h-.004,z),
  new Vector3(jamb+.124,h-.052,z),new Vector3(jamb+.24,shoulderY,z)]
 for(let i=1;i<cap.length;i++){
  const a=spine(cap[i-1]),b=spine(cap[i])
  for(let k=0;k<3;k++)quad(a[k],b[k],b[k+1],a[k+1],k===0?grille:skin)
 }
 const [center,corner]=spine(cap.at(-1))
 quad(center,new Vector3(0,bayTop,tail),new Vector3(jamb,bayTop,tail),corner,edge)
 const firstAft=vertices.length
 const last=rings.at(-1),axis=new Vector3(0,0,join+.032)
 for(let i=0;i<last.length-1;i++)triangle(last[i],axis,last[i+1],grille)
 for(let i=0;i<aft.length;i+=24){
  for(let k=0;k<24;k+=8){
   const a=i+k,b=i+(k+8)%24
   if(Math.abs(aft[a+2]-join)>.00001||Math.abs(aft[b+2]-join)>.00001)continue
   const p=new Vector3().fromArray(aft,a),q=new Vector3().fromArray(aft,b)
   const n=ab.subVectors(p,axis).cross(ac.subVectors(q,axis)).normalize()
   for(const v of [axis,p,q])vertices.push(v.x,v.y,v.z,n.x,n.y,n.z,1,grille)
  }
 }
 const shell=vertices.splice(firstAft)
 function trim(data){
  for(let i=0;i<data.length;i+=24){
   const face=[0,8,16].map(k=>new Vector3().fromArray(data,i+k))
   if(face.every(p=>p.x<=-jamb)||face.every(p=>p.x>=jamb)||face.every(p=>p.y<=deckY)){
    for(let k=0;k<24;k++)vertices.push(data[i+k])
    continue
   }
   const parts=split(split(split([face],'x',-jamb),'x',jamb),'y',deckY)
   for(const poly of parts){
    if(poly.every(p=>Math.abs(p.x)<jamb+1e-6&&p.y>deckY-1e-6))continue
    for(let k=2;k<poly.length;k++)for(const p of [poly[0],poly[k-1],poly[k]])
     vertices.push(p.x,p.y,p.z,data[i+3],data[i+4],data[i+5],data[i+6],data[i+7])
   }
  }
 }
 trim(shell);trim(aft)
 return new Float32Array(vertices)
}
