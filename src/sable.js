import * as T from 'three'
import {group,batch,black} from './model'
import {asset} from './assets'
import {robotSize} from './airframe'
import {paintedMetal} from './surface'
// Local coordinates of the four supplied columns and four display inserts.
// The print spans 139.6 mm. Work about each column's center in local
// half-lengths, then register the whole rig, including screens, in meters.
const scale=robotSize.height/139.6,half=robotSize.height/2
const spacing=.251,foot=(robotSize.width-3*spacing)/2
let geometry
function parts(){
 if(!geometry)geometry=fetch(asset('columns.bin')).then(r=>r.arrayBuffer()).then(buf=>{
  const data=new DataView(buf);let offset=0
  return Array.from({length:8},()=>{
   let n=data.getUint32(offset,true)*9;offset+=4
   let a=new Float32Array(n)
   for(let i=0;i<n;i++,offset+=2)a[i]=data.getInt16(offset,true)*scale/400
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.BufferAttribute(a,3));geo.computeVertexNormals()
   const colors=new Float32Array(n)
   for(let i=0;i<n;i+=9){
    const y=Math.abs(a[i+1]),inset=Math.abs(a[i+2])<.121&&Math.abs(a[i])<.121
    const light=inset?.145:y>.97?.27:.36
    for(let j=i;j<i+9;j+=3){colors[j]=light;colors[j+1]=light*.99;colors[j+2]=light*.94}
   }
   geo.setAttribute('color',new T.BufferAttribute(colors,3));return geo
  })
 })
 return geometry
}
const metal=paintedMetal()
metal.shininess=48
export function walker(parent){
 const bot=group(parent),cols=[],displays=[]
 bot.name='Surface and cabin robot'
 const bezel=new T.MeshStandardMaterial({color:0x101419,roughness:.34,metalness:.25})
 let last=-1
 for(let i=0;i<4;i++){
  const col=group(bot,(i-1.5)*spacing,half,0)
  cols.push(col)
  let r=batch(col)
  for(let k of [-1,1]){
   for(let n of [-.745,-.497,0,.497,.745]){
    if(i>0&&i<3&&n<0)continue
    r.box(black,0,n,k*.1229,.244,.004,.002)
   }
   for(let x of [-.103,.103])for(let n of [-.972,-.475,.475,.972])r.cyl(0x282925,x,n,k*.124,.004,.003,1.57,0,0,8)
  }
  if(i===1||i===2){
   // Blank the second set of print recesses. Keep the supplied screen
   // inserts on the two middle columns and add the lower service hatch.
   for(const y of [-.627,.627])r.box(0x9b9b97,0,y,.122,.243,.243,.004)
   r.box(0x171a1d,0,-.303,.124,.244,.348,.005)
   r.box(0x080d12,0,.405,.126,.245,.31,.009)
   const panel=group(col,0,.405,.124)
   const canvas=document.createElement('canvas');canvas.width=canvas.height=256
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
   const screen=new T.Mesh(new T.PlaneGeometry(.219,.255),new T.MeshBasicMaterial({map,toneMapped:false}))
   screen.position.z=.01;panel.add(screen)
   displays.push({panel,map,c:canvas.getContext('2d'),i})
   if(i===1){
    const tag=document.createElement('canvas');tag.width=256;tag.height=384
    const c=tag.getContext('2d');c.fillStyle='#cc562c'
    c.save();c.translate(103,354);c.rotate(-Math.PI/2);c.font='bold 114px sans-serif';c.fillText('TARS',0,0);c.restore()
    for(let n=0;n<12;n++){c.beginPath();c.arc(143+37*(n%3),51+42*Math.floor(n/3),n%3===0?12:9,0,Math.PI*2);c.fill()}
    const t=new T.CanvasTexture(tag);t.colorSpace=T.SRGBColorSpace
    const decal=new T.Mesh(new T.PlaneGeometry(.233,.33),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}))
    decal.position.set(0,.063,.13);col.add(decal)
   }
  }
  r.finish()
 }
 parts().then(geos=>{
  geos.forEach((g,i)=>{
   let m=new T.Mesh(g,i<4?metal:bezel)
   m.castShadow=m.receiveShadow=true
   if(i<4)cols[i].add(m);else if(i<6)displays[i-4].panel.add(m)
  })
 })
 function refresh(g,sound){
  if(g.t>=last&&g.t-last<.12)return
  last=g.t
  for(let {map,c,i} of displays){
   c.fillStyle='#061015';c.fillRect(0,0,256,256)
   c.fillStyle=i===1?'#83ef8a':'#63d6ff';c.font='bold 34px monospace'
   let s=g.surface
   c.fillText(i===1?'TARS':s?'SURVEY':'NAV',12,42)
   c.fillRect(12,56,228,3)
   c.font='21px monospace';c.fillStyle='#70dd99'
   let lines=(sound.caption||'SYSTEMS ONLINE   LINK STABLE').match(/.{1,17}/g)
   if(i===1)lines.slice(0,5).forEach((l,j)=>c.fillText(l,14,91+j*23))
   else{
    c.fillStyle='#4eceff';c.font='bold 39px monospace'
    c.fillText(s&&s.id!==2?String(s.readings||0):s?Math.max(0,Math.ceil(s.left))+' S':g.realisticFuel?g.fuel.toFixed(1)+' %':'∞',16,115)
    c.font='22px monospace';c.fillText(s?.id===3?'ICE READINGS':s?'RETURN WINDOW':'PROPELLANT',16,149)
   }
   c.fillStyle='#65d9ce'
   for(let j=0;j<21;j++)c.fillRect(13+j*11,238,7,-8-(.16+sound.level)*22*(1+Math.sin(j*.7+g.t*6)))
   map.needsUpdate=true
  }
 }
 // Seat the lowest supporting edge on the rendered terrain or ramp.
 // All four columns share the correction, including when rolling.
 function plant(level){
  const yaw=bot.rotation.y,tilt=bot.rotation.x
  const sn=Math.sin(yaw),cs=Math.cos(yaw),st=Math.sin(tilt),ct=Math.cos(tilt)
  let base=-Infinity
  for(const limb of cols){
   const a=limb.rotation.x+tilt,c=Math.cos(a),s=Math.sin(a)
   const {x,y,z}=limb.position
   // During a roll either end can be uphill enough to touch first.
   for(let end=-1;end<=1;end+=2){
    if(end*c>.35)continue
    const depth=z*ct+y*st+end*half*s
    const height=y*ct-z*st+end*half*c
    for(let i=-1;i<=1;i+=2)for(let k=-1;k<=1;k+=2){
     const u=x+i*foot,v=depth+k*foot*c
     const floor=level(bot.position.x+u*cs+v*sn,bot.position.z+v*cs-u*sn)
     base=Math.max(base,floor-height+k*foot*s)
    }
   }
  }
  bot.position.y=base
 }
 return {bot,refresh,plant,pose(phase,amount,voice,paired=0,roll=0,distance=0){
  // Upper pivots carry the side columns in alternation. On transfer the
  // center pair slides down to take the load, then rises between the legs.
  const shift=Math.sin(phase),stride=Math.cos(phase)
  const support=Math.pow(Math.abs(stride),6)
  for(let i=0;i<4;i++){
   const limb=cols[i],side=i===0?-1:i===3?1:0
   const pair=i<2?-1:1
   const swing=side?Math.max(0,side*shift):0
   // Lower the stride under the cabin ceiling, keeping the columns rigid.
   const angle=amount*stride*T.MathUtils.lerp(side?.335*side:-.044,.12*pair,paired)
   limb.rotation.x=angle
   const base=half*Math.cos(angle)+foot*Math.abs(Math.sin(angle))
   const lift=side?.204*swing+.047*Math.max(0,2*support-1):.127*Math.max(0,1-2*support)
   limb.position.y=base+amount*T.MathUtils.lerp(lift,.012*Math.max(0,shift*pair),paired)
   limb.position.z=-.84*Math.sin(angle)+.006*voice*(1-paired)
   if(roll>0){
    // Each bar is a rigid spoke between two opposite ends.
    const a=distance+i*Math.PI/4
    limb.rotation.x+=roll*Math.atan2(Math.sin(a-angle),Math.cos(a-angle))
    limb.position.y+=(half-limb.position.y)*roll
    limb.position.z*=1-roll
   }
  }
 }}
}
