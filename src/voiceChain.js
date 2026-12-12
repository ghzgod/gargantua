// TARS voice colour: a nearly dry voice with a light speaker and cabin colour.
// A high pass, three peaking bands, a high shelf, two very short room taps, a gentle compressor and makeup gain.
export const TARS_FX={
 hp:144.2,
 bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],
 shelf:{f:3010,g:-8.9},
 room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],
 comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},
 makeup:1.167
}
// input -> filters -> (dry + room taps) -> compressor -> output
export function voiceChain(ac,fx=TARS_FX){
 let hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=fx.hp;hp.Q.value=-3.0103
 let last=hp
 for(let b of fx.bands){
  let n=ac.createBiquadFilter();n.type='peaking';n.frequency.value=b.f;n.Q.value=b.q;n.gain.value=b.g
  last.connect(n);last=n
 }
 let shelf=ac.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=fx.shelf.f;shelf.gain.value=fx.shelf.g
 last.connect(shelf)
 let mix=ac.createGain();shelf.connect(mix)
 for(let t of fx.room){
  let d=ac.createDelay(.05);d.delayTime.value=t.ms/1000
  let g=ac.createGain();g.gain.value=t.mix
  shelf.connect(d);d.connect(g);g.connect(mix)
 }
 let comp=ac.createDynamicsCompressor()
 comp.threshold.value=fx.comp.threshold;comp.knee.value=fx.comp.knee;comp.ratio.value=fx.comp.ratio
 comp.attack.value=fx.comp.attack;comp.release.value=fx.comp.release
 let output=ac.createGain();output.gain.value=fx.makeup
 mix.connect(comp);comp.connect(output)
 return {input:hp,output}
}
