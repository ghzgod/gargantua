// ZAMO launch conditions, separable photon equations (Mino parameter).
// Inverse radius plus a unit vector on the sky keep axial rays regular.
fn bend(x: vec4f,j: f32,k: f32,aa: f32,q: f32) -> vec4f {
 let u=x.x; let m=x.z;
 return vec4f(u*(aa-j+u*(3.0*k-2.0*aa*q*u)), -(j+2.0*aa*m*m)*x.yzw+vec3f(0,aa*m,0));
}
fn twistVec(v: vec2f,w: f32) -> vec2f {
 let c=cos(w); let s=sin(w);
 return vec2f(c*v.x+s*v.y,c*v.y-s*v.x);
}
fn distant(n0: vec3f)->vec3f{
 let xy=twistVec(n0.xy,-.742);
 let yz=twistVec(vec2f(xy.y,n0.z),.284);
 let tex=vec2f(atan2(xy.x,-yz.y)*.15915494+.56,.5+asin(clamp(yz.x,-1.,1.))*.31830988);
 let bg=textureSampleLevel(milky,smpLinearRepeat,tex,0.).rgb;
 let y=dot(bg,vec3f(.3,.5,.2));
 let dust=pow(y,2.1)*vec3f(.36,.44,.60)+bg*bg*bg*vec3f(.5,.4,.32);
 let star=textureSampleLevel(points,smpLinearRepeat,tex,0.).rgb;
 let offset=normalize(n0)-hole.transient.xyz;
 let peak=hole.transient.w*exp(-dot(offset,offset)*135000.);
 return dust*.6+star*star*.96+pow(y,6.)*.33+peak*vec3f(2.4,2.25,2.1);
}
fn field(v: vec2f)->f32{return textureSampleLevel(grain,smpLinearRepeat,v/512.,0.).r;}
//BLACKBODY
// Normalized Page-Thorne flux peaks at 1 and drops to zero inside the ISCO.
fn fluxTerm(x: f32,x0: f32,xi: f32,xj: f32,xk: f32,a: f32)->f32{
 if(abs(xi)<1e-6){return 0.;}
 return 3.*(xi-a)*(xi-a)/(xi*(xi-xj)*(xi-xk))*log((x-xi)/(x0-xi));
}
fn diskFlux(r: f32)->f32{
 let a=hole.spin;
 if(r<hole.inner){return 0.;}
 let t=acos(clamp(a,-1.,1.));
 let x1=2.*cos((t-3.14159265)/3.);let x2=2.*cos((t+3.14159265)/3.);let x3=-2.*cos(t/3.);
 let x=sqrt(r);let x0=sqrt(hole.inner);
 let bracket=x-x0-1.5*a*log(x/x0)-fluxTerm(x,x0,x1,x2,x3,a)-fluxTerm(x,x0,x2,x1,x3,a)-fluxTerm(x,x0,x3,x1,x2,a);
 let xx=x*x;
 return 1.5*max(bracket,0.)/(xx*xx*(xx*x-3.*x+2.*a))*hole.norm;
}
// Emission and opacity where a ray crosses the disk plane.
// Color is a blackbody at the observed temperature g*T, intensity scales with flux*g^4,
// opacity comes from an optical depth carried round by the local orbit.
fn diskLight(hit: vec2f,b: f32)->vec4f{
 let r=length(hit); let a=hole.spin;
 let omega=1./(pow(r,1.5)+a);
 let angle=atan2(hit.y,hit.x)-hole.t*omega*.65;
 let p=vec2f(cos(angle),sin(angle));
 let dr=log(r);
 let swirl=dr+.009*field(p*4.+dr*17.)+.002*field(p*17.+dr*60.);
 let w=sin(angle-2.*dr);
 let detail=1.-smoothstep(7.,23.,hole.radius);
 var n=(field(vec2f(swirl*53.,w*1.7))-.5)*1.3+(field(vec2f(swirl*186.,w*4.4))-.5)*1.36;
 n+=detail*((field(vec2f(swirl*578.,w*12.))-.5)*1.28+(field(vec2f(swirl*1136.,w*25.))-.5)*.8);
 let env=smoothstep(hole.inner,hole.inner*1.25,r)*(1.-smoothstep(.55*22.,22.,r));
 let dens=mix(.26,.94,smoothstep(-.64,.72,n))*env;
 let g=sqrt(max(1.-3./r+2.*a/pow(r,1.5),.008))/(1.+a/pow(r,1.5))/max(.12,1.+omega*b);
 let flux=diskFlux(r);
 let temp=9000.*pow(max(flux,0.),.25);
 let g2=g*g;
 let streak=.77+.31*smoothstep(-.45,.65,n);
 let intensity=hole.brightness*flux*g2*g2*streak;
 let emission=mix(blackbody(g*temp),vec3f(1.,.68,.46),.42)*(intensity/(1.+.13*intensity));
 let opacity=1.-exp(-dens*2.35);
 return vec4f(emission*opacity,opacity);
}
fn fragment(input: FSIn)->vec4f{
 let uv=input.uv+hole.jitter;
 let d=normalize(hole.camera*vec3f((uv-.5)*hole.span,-1.));
 let a=hole.spin; let r=hole.radius;
 let c=cos(hole.latitude);let s=sin(hole.latitude);
 let aa=a*a;let rr=r*r;let D=rr-2.*r+aa;let S=rr+aa*s*s;let A=(rr+aa)*(rr+aa)-aa*D*c*c;
 let L=d.x*c*sqrt(A/S);let E=sqrt(D*S/A)+2.*a*r*L/A;
 let b=L/E;let pt=sqrt(S)*d.y/E;
 let q=pt*pt+s*s*(b*b/(c*c)-aa);
 let j=q+b*b;let k=q+(b-a)*(b-a);
 var x=vec4f(1./r,0.,s,c);
 var v=vec4f(-d.z*sqrt(D*S)/(rr*E),b/c,pt*c,-pt*s);
 let cap=1./(1.+sqrt(1.-aa));
 let h=hole.delta*inverseSqrt(max(j+aa,.8));
 var twist=0.;var col=vec3f(0.);var transmit=1.;
 var acc=bend(x,j,k,aa,q);var crossings=0;
 for(var i=0;i<320;i++){
   let old=x;
   v+=acc*(.5*h);x+=v*h;
   acc=bend(x,j,k,aa,q);v+=acc*(.5*h);
   let u=.5*(old.x+x.x);
   let drag=h*a*u*(2.-a*b*u)/max(1.-2.*u+aa*u*u,.006);
   if(old.z*x.z<=0. && old.z!=x.z){
    let f=old.z/(old.z-x.z);
    let inv=mix(old.x,x.x,f);
    if(inv>.018 && inv<1./hole.inner){
     let hit=twistVec(normalize(mix(old.yw,x.yw,f)),twist+drag*f)/inv;
     let disk=diskLight(hit,b);
     col+=disk.rgb*transmit;transmit*=1.-disk.a;
     crossings++;
     if(transmit<.001||crossings>=3){break;}
    }
   }
   if(x.x>=cap){break;}
   if(x.x<=0.){
    let f=old.x/(old.x-x.x);
    let n=normalize(mix(old.yzw,x.yzw,f));
    let rotated=twistVec(n.xz,twist+drag*f);
    col+=distant(vec3f(rotated.x,n.y,rotated.y))*transmit;break;
   }
   twist+=drag;
 }
 return vec4f(min(col,vec3f(16.)),1.);
}
