import {Group,InstancedMesh,Object3D} from 'three'
import {batch,group,metal,black} from './model'
import {skidX,skidZ,skidStroke} from './terrain'

const pivot=-.98,ankle=-1.106,arm=.315,half=Math.PI/2
const bronze=0x9d8a6c,steel=0xc4c3b9,graphite=0x272a2c
const stations=[]
for(const side of [-1,1])for(const end of [-1,1])stations.push([side*skidX,end*skidZ])

// Follow each wing's changing depth. The rail flares out beneath the
// pressure skin, leaving a channel around the full width of the runner.
function fairing(ceiling,base,x,z){
 for(const axis of [-1,1]){
  const rail=x+axis*.39
  base.box(graphite,rail,-1.035,z,.067,.21,2.13,0,0,0,.022)
  base.box(metal,rail,-1.122,z,.06,.042,2.07,0,0,0,.012)
  for(const end of [-1,1]){
   base.box(bronze,rail,-1.078,z+end*.91,.071,.06,.065)
   for(let j=0;j<4;j++)base.box(black,rail+axis*.033,-1.023,z+end*(.29+j*.135),.007,.085,.081,.22)
  }
 }
 base.box(graphite,x,-.92,z,.841,.04,2.1,0,0,0,.018)
 // Close the nacelle with a chamfer at each end. Sample adjacent hull
 // cells as well so the panels never cut across a step in the aft shell.
 let last
 for(let j=0;j<=42;j++){
  const at=z-1.05+j*.05,span=Math.min(.382,.285+.05*Math.min(j,42-j))
  const row=[-1,1].map(side=>{
   const a=x+side*span
   let y=0
   for(const dx of [-.03,0,.03])for(const dz of [-.05,0,.05])y=Math.min(y,ceiling.under(a+dx,at+dz))
   return [[a,-.91,at],[a,y-.014,at]]
  })
  if(last)for(let k=0;k<2;k++)base.patch(0x444547,...last[k],row[k][1],row[k][0])
  if(!j||j===42)base.patch(metal,...row[0],row[1][1],row[1][0])
  last=row
 }
}

// Each fork has its own pair of bearings. Offset the lower blades inward
// so they nest between the upper ones when the knee closes.
function linkage(root,upper){
 const b=batch(new Group()),sign=upper?-1:1
 for(const side of [-1,1]){
  const x=side*(upper?.173:.108)
  b.box(upper?bronze:metal,x,sign*arm/2,0,.052,arm,.066,0,0,0,.012)
  b.box(upper?steel:bronze,x,sign*arm/2,0,.056,arm*.58,.033)
  b.cyl(graphite,x,0,0,.046,.069,0,0,half)
  b.cyl(steel,x,sign*arm,0,.043,.063,0,0,half)
 }
 if(upper){
  b.cyl(graphite,0,-arm,0,.029,.442,0,0,half)
  for(const side of [-1,1])b.cyl(bronze,side*.219,-arm,0,.02,.012,0,0,half,6)
 }
 const mesh=b.finish().children[0]
 const links=new InstancedMesh(mesh.geometry,mesh.material,8)
 links.castShadow=links.receiveShadow=true
 links.name=upper?'Upper forks':'Lower forks'
 root.add(links)
 return links
}

export function landingGear(model){
 const root=group(model.body),pads=group(root),rack=batch(pads)
 root.name='Landing gear';pads.name='Ranger skids'
 function fit(){
  const base=batch(root)
  for(const [x,z] of stations){
   fairing(model.ceiling,base,x,z)
   for(const end of [-1,1]){
    base.box(graphite,x,pivot+.037,z+end*.44,.47,.08,.135,0,0,0,.016)
    base.cyl(steel,x,pivot,z+end*.44,.032,.52,0,0,half)
   }
  }
  base.finish()
 }
 if(model.ceiling)fit()
 else model.loaded=model.loaded.then(fit)
 for(const [x,z] of stations){
  rack.box(black,x,-1.202,z,.69,.068,2.1,0,0,0,.029)
  rack.box(metal,x,-1.159,z,.59,.023,1.94,0,0,0,.01)
  for(const end of [-1,1]){
   rack.box(metal,x,-1.153,z+end*.99,.655,.038,.174,-end*.26,0,0,.014)
   rack.box(graphite,x,ankle-.03,z+end*.44,.34,.071,.205,0,0,0,.02)
   rack.cyl(bronze,x,ankle,z+end*.44,.03,.35,0,0,half)
   rack.box(graphite,x+end*.28,-1.238,z,.054,.004,1.98)
   for(let j=0;j<4;j++)rack.box(graphite,x,-1.238,z+end*(.12+j*.23),.5,.004,.03)
  }
 }
 rack.finish()
 const upper=linkage(root,true),lower=linkage(root,false),pose=new Object3D()
 let previous
 function setTravel(t){
  if(t===previous)return
  previous=t
  const drop=skidStroke(t),angle=Math.acos((pivot-ankle+drop)/(2*arm))
  pads.position.y=-drop
  let i=0
  for(const [x,z] of stations)for(const end of [-1,1]){
   // Rotate equal-length links in opposite directions to keep the knee
   // pin coincident and the sole parallel to the belly throughout travel.
   pose.position.set(x,pivot,z+end*.44)
   pose.rotation.x=end*angle
   pose.updateMatrix();upper.setMatrixAt(i,pose.matrix)
   pose.position.y=ankle-drop
   pose.rotation.x=-end*angle
   pose.updateMatrix();lower.setMatrixAt(i++,pose.matrix)
  }
  for(const mesh of [upper,lower]){
   mesh.instanceMatrix.needsUpdate=true
   mesh.boundingSphere=null
  }
 }
 setTravel(0)
 return setTravel
}
