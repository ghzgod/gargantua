precision highp float;
in vec2 uv0;
uniform sampler2D disks,skies,galaxy,stars,grit;
uniform mat3 basis;
uniform vec2 size;
uniform float r0,a,elev,inner,time;
out vec4 color;
float noise2(vec2 p){return textureLod(grit,p/512.,0.).r;}
vec3 heavens(vec3 dir){
  vec3 n=normalize(dir);
  n.xy=mat2(.737,.676,-.676,.737)*n.xy;
  n.yz=mat2(.96,-.28,.28,.96)*n.yz;
  vec2 tex=vec2(atan(n.x,-n.z)*.15915494+.56, .5+asin(clamp(n.y,-1.,1.))*.31830988);
  vec3 bg=textureLod(galaxy,tex,.28).rgb;
  float y=dot(bg,vec3(.3,.5,.2));
  vec3 dust=pow(y,2.1)*vec3(.36,.44,.60)+pow(bg,vec3(3.))*vec3(.5,.4,.32);
  vec3 star=textureLod(stars,tex,.32).rgb;
  return dust*.6+star*star*.96+pow(y,6.)*.33;
}
vec4 emitDisk(vec2 hit,float b,float gain){
  float r=length(hit);
  if(r<inner-.015||r>53.) return vec4(0.);
  float omega=1./(pow(r,1.5)+a);
  float phase=atan(hit.y,hit.x);
  float angle=phase-time*omega*.65;
  vec2 p=vec2(cos(angle),sin(angle));
  float dr=log(r);
  float swirl=dr+.009*noise2(p*4.+dr*17.)+.002*noise2(p*17.+dr*60.);
  float w=sin(angle-2.*dr);
  float bands=noise2(vec2(swirl*53.,w*1.7));
  float fine=noise2(vec2(swirl*186.,w*4.4));
  float grit2=noise2(vec2(swirl*578.,w*12.));
  float plasma=noise2(vec2(swirl*1136.,w*25.));
  float var1=(bands-.5)*1.3+(fine-.5)*1.36+(grit2-.5)*1.28+(plasma-.5)*.8;
  float fade=smoothstep(inner,inner+1.4,r)*(1.-smoothstep(13.,29.,r));
  float ring=exp(-abs(r-6.4)*.91);
  float brightness=(.014+2.8*ring+.71*exp(-abs(r-8.)*.38)+.2*exp(-abs(r-13.)*1.35))*smoothstep(3.2,5.2,r);
  float g=sqrt(max(1.-3./r+2.*a/pow(r,1.5),.008))/(1.+a/pow(r,1.5))/max(.12,1.+omega*b);
  float temp=9000.*pow(3.2/r,.73)*pow(max(1.-sqrt(inner/r),.001),.25)*pow(g,.48);
  float t=clamp(temp/5200.,.04,1.2);
  vec3 bb=vec3(1.,.09+.63*t,.028+.34*t*t);
  bb=mix(bb,vec3(.81,.9,1.),smoothstep(.97,1.3,t)*.45);
  float k=brightness*exp(var1*.91)*fade*pow(g,1.04);
  float alpha=fade*(1.-smoothstep(7.85,13.,r));
  return vec4(bb*(k*gain),alpha);
}
void main(){
  vec4 sk=texture(skies,uv0);
  vec4 hit=texture(disks,uv0);
  vec3 col=vec3(0.);
  vec3 d=normalize(basis*vec3((uv0-.5)*size,-1.));
  float b=d.x*r0*cos(elev)*inversesqrt(max(.05,1.-2./r0+a*a/r0/r0));
  if(dot(sk.xyz,sk.xyz)>.36) col+=heavens(sk.xyz);
  if(dot(hit.zw,hit.zw)>1.){
    vec4 disk=emitDisk(hit.zw,b,1.35);
    col=col*(1.-disk.a)+disk.rgb;
  }
  if(dot(hit.xy,hit.xy)>1.){
    vec4 disk=emitDisk(hit.xy,b,mix(1.3,.14,smoothstep(.08,.155,-d.y)));
    if(hit.y>0. && d.y<-.01) disk.rgb*=smoothstep(.0,.36,abs(d.x))*.86+.14;
    col=col*(1.-disk.a)+disk.rgb;
  }
  col+=smoothstep(4.65,8.5,sk.w)*vec3(.11,.045,.02);
  color=vec4(min(col,vec3(16.)),1.);
}
