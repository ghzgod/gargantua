// Keep the low voice fundamentals and a narrow midrange speaker response.
// One dry path avoids the comb filtering of delayed cabin reflections.
export const TARS_FX={
 rate:.94,
 hp:82,
 bands:[{f:175,q:1,g:2.8},{f:410,q:1.13,g:-1.7},{f:1361,q:.96,g:-3.2},{f:2850,q:1.7,g:1.8}],
 shelf:{f:3800,g:-5.6},
 comp:{threshold:-30,knee:5,ratio:2,attack:.008,release:.08},
 makeup:1.167
}
export function voiceChain(ac,fx=TARS_FX){
 let hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=fx.hp;hp.Q.value=-3.0103
 let last=hp
 for(let b of fx.bands){
  let n=ac.createBiquadFilter();n.type='peaking';n.frequency.value=b.f;n.Q.value=b.q;n.gain.value=b.g
  last.connect(n);last=n
 }
 let shelf=ac.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=fx.shelf.f;shelf.gain.value=fx.shelf.g
 last.connect(shelf)
 let comp=ac.createDynamicsCompressor()
 comp.threshold.value=fx.comp.threshold;comp.knee.value=fx.comp.knee;comp.ratio.value=fx.comp.ratio
 comp.attack.value=fx.comp.attack;comp.release.value=fx.comp.release
 let output=ac.createGain();output.gain.value=fx.makeup
 shelf.connect(comp);comp.connect(output)
 return {input:hp,output}
}
