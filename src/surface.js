import * as T from 'three'
// Panel-local grain. Every batch shares one mipmapped tile, so it remains
// attached to the metal as the camera moves. The two channels have different
// spatial frequencies to separate painted grain from long brushed scratches.
// Every hull batch shares these, so quality tiers can retune them together.
export const hulls=new Set()
export function hullTier(clearcoat){
 for(const m of hulls)if((m.clearcoat>0)!==clearcoat){m.clearcoat=clearcoat?.15:0;m.needsUpdate=true}
}
export function paintedMetal(){
 let seed=127,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const n=512,grit=new Uint8Array(n*n*2)
 for(let i=0;i<grit.length;i+=2){grit[i]=random()*255;grit[i+1]=random()*105}
 for(let i=0;i<700;i++){
  const x=random()*n,y=random()*n,d=random()*.48-.24
  for(let j=0;j<12+random()*95;j++){
   let k=Math.floor(x+j)%n+n*((Math.floor(y+d*j)+n)%n)
   grit[2*k+1]=174+random()*80
  }
 }
 const tex=new T.DataTexture(grit,n,n,T.RGFormat)
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 // Metal and roughness workflow. Panels are painted metal with a thin clearcoat; the grain tile
 // drives roughness (grit rougher, scratches smoother and more metallic) and a slight bump.
 const mat=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55,metalness:.15,specularIntensity:.7,clearcoat:.15,clearcoatRoughness:.4})
 hulls.add(mat)
 mat.onBeforeCompile=shader=>{
  shader.uniforms.finishGrain={value:tex}
  shader.vertexShader='varying vec3 panelPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n panelPosition = position;')
  shader.fragmentShader='varying vec3 panelPosition;\nuniform sampler2D finishGrain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 surfaceUv=vec2(panelPosition.x+.756*panelPosition.z,panelPosition.y+.347*panelPosition.z);
   vec2 imperfection=texture2D(finishGrain,surfaceUv*1.41).rg;
   float mottling=texture2D(finishGrain,surfaceUv*.041).r;
   float wear=texture2D(finishGrain,surfaceUv.yx*.578).g;
   float scratch=smoothstep(.59,.87,imperfection.g)+smoothstep(.62,.95,wear)*.6;
   diffuseColor.rgb*=.86+.18*imperfection.r+.1*mottling;
   diffuseColor.rgb+=vec3(.03,.028,.026)*scratch;
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*(.9+.3*imperfection.r+.1*mottling)-.2*min(scratch,1.),.2,.95);
  `).replace('#include <metalnessmap_fragment>',`
   #include <metalnessmap_fragment>
   metalnessFactor=clamp(metalnessFactor+.35*min(scratch,1.),0.,1.);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   {
    // Mikkelsen bump from the grain height. The tile is attached to the panel, so it never crawls.
    float height=imperfection.r*.55+imperfection.g*.45;
    vec2 slope=vec2(dFdx(height),dFdy(height))*.0004;
    vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
    vec3 r1=cross(sy,normal),r2=cross(normal,sx);
    float det=dot(sx,r1);
    normal=normalize(abs(det)*normal-sign(det)*(slope.x*r1+slope.y*r2));
   }
  `)
 }
 return mat
}
