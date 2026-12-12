// Synolakis H/d=.3, dimensionless t=15. Separate fits to the measured
// upstream and downstream slopes. See measurements.js for the fit and test.
import {gravity} from './gravity'
export const nose=1.04,tail=3.24
export function envelope(q,scale=1){
 const u=Math.abs(q)/(scale*(q<0?tail:nose))
 return Math.exp(-u*(q<0?Math.sqrt(u):u))
}
// Length and height are art-directed independently for the fictional tide.
// depthScale is a similarity length, not the water depth around the boots.
export const depthScale=460
export const nominalHeight=1130
export const celerity=(8.376238-3.663366)/5
export const speed=celerity*Math.sqrt(gravity[2]*depthScale)
export const period=250,spacing=speed*period,lead=depthScale*nose*Math.sqrt(Math.log(nominalHeight/.86))
// Breaking over the shallow shelf spreads the surge into white water.
// Both the rendered sea and hull probes sample the same world coordinates.
export const shelf=1650,shoal=2950
export function spill(crest){
 const u=Math.min(1,Math.max(0,(crest-shelf)/(shoal-shelf)))
 return (1-u*u*(3-2*u))**2
}
export const waveShader=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${spacing.toFixed(5)}*floor(q/${spacing.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(tail*depthScale).toFixed(4)}:${(nose*depthScale).toFixed(4)});
  float h=${nominalHeight.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${shelf}.0,${shoal}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(spacing*.29).toFixed(1)},${(spacing*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`
