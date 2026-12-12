import * as T from 'three'
// Panel-local grain. Every batch shares one mipmapped tile, so it remains
// attached to the metal as the camera moves. The two channels have different
// spatial frequencies to separate painted grain from long brushed scratches.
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
 const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:27,specular:0x363434})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.finishGrain={value:tex}
  shader.vertexShader='varying vec3 panelPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n panelPosition = position;')
  shader.fragmentShader='varying vec3 panelPosition;\nuniform sampler2D finishGrain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 surfaceUv=vec2(panelPosition.x+.756*panelPosition.z,panelPosition.y+.347*panelPosition.z);
   vec2 imperfection=texture2D(finishGrain,surfaceUv*1.41).rg;
   float mottling=texture2D(finishGrain,surfaceUv*.041).r;
   float wear=texture2D(finishGrain,surfaceUv.yx*.578).g;
   diffuseColor.rgb*=.79+.30*imperfection.r+.12*mottling;
   diffuseColor.rgb+=vec3(.039,.036,.034)*(smoothstep(.59,.87,imperfection.g)+smoothstep(.62,.95,wear)*.6);
  `).replace('#include <specularmap_fragment>',`
   #include <specularmap_fragment>
   specularStrength*=.56+.55*imperfection.r;
  `)
 }
 return mat
}
