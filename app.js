(()=>{var Mt={version:"5.37",time:1797133316579};var Jd=0,gu=1,tp=2;var xu=1,Vl=2,vi=3,Oi=0,$e=1,Oe=2,Wi=0,Ps=1,Os=2,yu=3,vu=4,ep=5,as=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,ml=204,gl=205,hp=206,up=207,fp=208,dp=209,pp=210,mp=211,gp=212,xp=213,yp=214,Gl=0,Hl=1,Wl=2,Is=3,ql=4,Xl=5,Yl=6,Zl=7,_u=0,vp=1,_p=2,qi=0,Mp=1,bp=2,wp=3,$l=4,Sp=5,Tp=6,Ap=7,au="attached",Ep="detached",Mu=300,Vs=301,Gs=302,jl=303,Ql=304,eo=306,nn=1e3,rs=1001,xl=1002,Cn=1003,Cp=1004;var no=1005;var qe=1006,Kl=1007;var _i=1008;var oi=1009,bu=1010,wu=1011,Jr=1012,Jl=1013,ps=1014,Kn=1015,ms=1016,tc=1017,ec=1018,ta=1020,Su=35902,Tu=35899,Au=1021,Eu=1022,Tn=1023,Or=1026,ea=1027,Mi=1028,nc=1029,Hs=1030,ic=1031;var sc=1033,io=33776,so=33777,ro=33778,ao=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,yc=37814,vc=37815,_c=37816,Mc=37817,bc=37818,wc=37819,Sc=37820,Tc=37821,Ac=36492,Ec=36494,Cc=36495,Rc=36283,Pc=36284,Ic=36285,Lc=36286;var za=2300,yl=2301,dl=2302,ou=2400,lu=2401,cu=2402;var Rp=3200,Pp=3201;var Cu=0,Ip=1,Xi="",We="srgb",Vi="srgb-linear",Na="linear",Ce="srgb";var Rs=7680;var hu=519,Lp=512,Dp=513,Fp=514,Ru=515,Up=516,kp=517,zp=518,Np=519,vl=35044,Pu=35048;var oo="300 es",ai=2e3,Ba=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,Ua=Math.PI/180,Vr=180/Math.PI;function gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function Iu(n,t){return(n%t+t)%t}function xg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function yg(n,t,e){return n!==t?(e-n)/(t-n):0}function ka(n,t,e){return(1-e)*n+e*t}function vg(n,t,e,i){return ka(n,t,1-Math.exp(-e*i))}function _g(n,t=1){return t-Math.abs(Iu(n,t*2)-t)}function Mg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sg(n,t){return n+Math.random()*(t-n)}function Tg(n){return n*(.5-Math.random())}function Ag(n){n!==void 0&&(yd=n);let t=yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eg(n){return n*Ua}function Cg(n){return n*Vr}function Rg(n){return(n&n-1)===0&&n!==0}function Pg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ig(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:Ua,RAD2DEG:Vr,generateUUID:gi,clamp:he,euclideanModulo:Iu,mapLinear:xg,inverseLerp:yg,lerp:ka,damp:vg,pingpong:_g,smoothstep:Mg,smootherstep:bg,randInt:wg,randFloat:Sg,randFloatSpread:Tg,seededRandom:Ag,degToRad:Eg,radToDeg:Cg,isPowerOfTwo:Rg,ceilPowerOfTwo:Pg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Lg,normalize:Ee,denormalize:ri},$t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==p){let x=1-o,m=c*d+l*f+h*p+u*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),b=Math.atan2(E,m*_);x=Math.sin(x*b)/E,o=Math.sin(o*b)/E}let M=o*_;if(c=c*x+d*M,l=l*x+f*M,h=h*x+p*M,u=u*x+g*M,x===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new V,vd=new ae,ie=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],v=s[4],M=s[7],E=s[2],b=s[5],y=s[8];return r[0]=a*g+o*_+c*E,r[3]=a*x+o*v+c*b,r[6]=a*m+o*M+c*y,r[1]=l*g+h*_+u*E,r[4]=l*x+h*v+u*b,r[7]=l*m+h*M+u*y,r[2]=d*g+f*_+p*E,r[5]=d*x+f*v+p*b,r[8]=d*m+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new ie;function Lu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=Gr("canvas");return n.style.display="block",n}var _d={};function Hr(n){n in _d||(_d[n]=!0,console.warn(n))}function Op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Md=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:t,whitePoint:i,transfer:Na,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Md,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),n}var be=Dg();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Gr("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fg=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ug=0,Fh=new V,mn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=qe,a=_i,o=Tn,c=oi,l=n.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=gi(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Mu;mn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],g=c[2],x=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(f+1)/2,E=(m+1)/2,b=(h+d)/4,y=(u+g)/4,A=(p+x)/4;return v>M&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=y/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new mn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oa=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ta),Go.subVectors(this.max,Ta),br.subVectors(t.a,Ta),wr.subVectors(t.b,Ta),Sr.subVectors(t.c,Ta),Ji.subVectors(wr,br),ts.subVectors(Sr,wr),Ts.subVectors(br,Sr);let e=[0,-Ji.z,Ji.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Ji.z,0,-Ji.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Ji.y,Ji.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Uh(e,br,wr,Sr,Go)||(e=[1,0,0,0,1,0,0,0,1],!Uh(e,br,wr,Sr,Go))?!1:(Ho.crossVectors(Ji,ts),e=[Ho.x,Ho.y,Ho.z],Uh(e,br,wr,Sr,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Vo=new Un,br=new V,wr=new V,Sr=new V,Ji=new V,ts=new V,Ts=new V,Ta=new V,Go=new V,Ho=new V,As=new V;function Uh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){As.fromArray(n,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=t.dot(As),l=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var kg=new Un,Aa=new V,kh=new V,kn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(kh)),this.expandByPoint(Aa.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fi=new V,zh=new V,Wo=new V,es=new V,Nh=new V,qo=new V,Bh=new V,Ls=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zh.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),es.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=es.dot(this.direction),c=-es.dot(Wo),l=es.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zh).addScaledVector(Wo,d),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,r){Nh.subVectors(e,t),qo.subVectors(i,t),Bh.crossVectors(Nh,qo);let a=this.direction.dot(Bh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,t);let c=o*this.direction.dot(qo.crossVectors(es,qo));if(c<0)return null;let l=o*this.direction.dot(Nh.cross(es));if(l<0||c+l>a)return null;let h=-o*es.dot(Bh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),a=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,g=l*u;e[0]=d+g*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Ng)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ns.crossVectors(i,Dn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ns.crossVectors(i,Dn)),ns.normalize(),Xo.crossVectors(Dn,ns),s[0]=ns.x,s[4]=Xo.x,s[8]=Dn.x,s[1]=ns.y,s[5]=Xo.y,s[9]=Dn.y,s[2]=ns.z,s[6]=Xo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],v=i[7],M=i[11],E=i[15],b=s[0],y=s[4],A=s[8],T=s[12],S=s[1],w=s[5],C=s[9],D=s[13],I=s[2],k=s[6],L=s[10],R=s[14],F=s[3],O=s[7],N=s[11],j=s[15];return r[0]=a*b+o*S+c*I+l*F,r[4]=a*y+o*w+c*k+l*O,r[8]=a*A+o*C+c*L+l*N,r[12]=a*T+o*D+c*R+l*j,r[1]=h*b+u*S+d*I+f*F,r[5]=h*y+u*w+d*k+f*O,r[9]=h*A+u*C+d*L+f*N,r[13]=h*T+u*D+d*R+f*j,r[2]=p*b+g*S+x*I+m*F,r[6]=p*y+g*w+x*k+m*O,r[10]=p*A+g*C+x*L+m*N,r[14]=p*T+g*D+x*R+m*j,r[3]=_*b+v*S+M*I+E*F,r[7]=_*y+v*w+M*k+E*O,r[11]=_*A+v*C+M*L+E*N,r[15]=_*T+v*D+M*R+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+g*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+x*(+e*l*u-e*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+m*(-s*o*h-e*c*u+e*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=u*x*l-g*d*l+g*c*f-o*x*f-u*c*m+o*d*m,v=p*d*l-h*x*l-p*c*f+a*x*f+h*c*m-a*d*m,M=h*g*l-p*u*l+p*o*f-a*g*f-h*o*m+a*u*m,E=p*u*c-h*g*c-p*o*d+a*g*d+h*o*x-a*u*x,b=e*_+i*v+s*M+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/b;return t[0]=_*y,t[1]=(g*d*r-u*x*r-g*s*f+i*x*f+u*s*m-i*d*m)*y,t[2]=(o*x*r-g*c*r+g*s*l-i*x*l-o*s*m+i*c*m)*y,t[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*y,t[4]=v*y,t[5]=(h*x*r-p*d*r+p*s*f-e*x*f-h*s*m+e*d*m)*y,t[6]=(p*c*r-a*x*r-p*s*l+e*x*l+a*s*m-e*c*m)*y,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*y,t[8]=M*y,t[9]=(p*u*r-h*g*r-p*i*f+e*g*f+h*i*m-e*u*m)*y,t[10]=(a*g*r-p*o*r+p*i*l-e*g*l-a*i*m+e*o*m)*y,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*f-e*o*f)*y,t[12]=E*y,t[13]=(h*g*s-p*u*s+p*i*d-e*g*d-h*i*x+e*u*x)*y,t[14]=(p*o*s-a*g*s-p*i*c+e*g*c+a*i*x-e*o*x)*y,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*d+e*o*d)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,g=a*h,x=a*u,m=o*u,_=c*l,v=c*h,M=c*u,E=i.x,b=i.y,y=i.z;return s[0]=(1-(g+m))*E,s[1]=(f+M)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(p+v)*y,s[9]=(x-_)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),o=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let l=1/r,h=1/a,u=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ba)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(o===ai)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ba)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tr=new V,ii=new Yt,zg=new V(0,0,0),Ng=new V(1,1,1),ns=new V,Xo=new V,Dn=new V,wd=new Yt,Sd=new ae,ue=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ue.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bg=0,Td=new V,Ar=new ae,Ui=new Yt,Yo=new V,Ea=new V,Og=new V,Vg=new ae,Ad=new V(1,0,0),Ed=new V(0,1,0),Cd=new V(0,0,1),Rd={type:"added"},Gg={type:"removed"},Er={type:"childadded",child:null},Oh={type:"childremoved",child:null},Ze=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new ue,i=new ae,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ie}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ea,Yo,this.up):Ui.lookAt(Yo,Ea,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new V(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new V,ki=new V,Vh=new V,zi=new V,Cr=new V,Rr=new V,Pd=new V,Gh=new V,Hh=new V,Wh=new V,qh=new me,Xh=new me,Yh=new me,Ni=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),ki.subVectors(i,e),Vh.subVectors(t,e);let a=si.dot(si),o=si.dot(ki),c=si.dot(Vh),l=ki.dot(ki),h=ki.dot(Vh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return qh.setScalar(0),Xh.setScalar(0),Yh.setScalar(0),qh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qh,r.x),a.addScaledVector(Xh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),ki.subVectors(t,e),si.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),si.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,i),Rr.subVectors(r,i),Gh.subVectors(t,i);let c=Cr.dot(Gh),l=Rr.dot(Gh);if(c<=0&&l<=0)return e.copy(i);Hh.subVectors(t,s);let h=Cr.dot(Hh),u=Rr.dot(Hh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Cr,a);Wh.subVectors(t,r);let f=Cr.dot(Wh),p=Rr.dot(Wh);if(p>=0&&f<=p)return e.copy(r);let g=f*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Rr,o);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return Pd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Pd,o);let m=1/(x+g+d);return a=g*m,o=d*m,e.copy(i).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Zh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=Iu(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zh(a,r,t+1/3),this.g=Zh(a,r,t),this.b=Zh(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=Vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return be.workingToColorSpace(dn.copy(this),t),Math.round(he(dn.r*255,0,255))*65536+Math.round(he(dn.g*255,0,255))*256+Math.round(he(dn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=We){be.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Zo);let i=ka(is.h,Zo.h,e),s=ka(is.s,Zo.s,e),r=ka(is.l,Zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Wt;Wt.NAMES=Vp;var Hg=0,xi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Ps,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==gl&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cn=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ue,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new V,$o=new $t,Wg=0,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var Ds=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Va=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},qg=0,$n=new Yt,$h=new Ze,Pr=new V,Fn=new Un,Ca=new Un,on=new V,Ae=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?Va:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return $h.lookAt(t),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Fn.min,Ca.min),Fn.expandByPoint(on),on.addVectors(Fn.max,Ca.max),Fn.expandByPoint(on)):(Fn.expandByPoint(Ca.min),Fn.expandByPoint(Ca.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)on.fromBufferAttribute(o,l),c&&(Pr.fromBufferAttribute(t,l),on.add(Pr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new V,c[A]=new V;let l=new V,h=new V,u=new V,d=new $t,f=new $t,p=new $t,g=new V,x=new V;function m(A,T,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(w),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(w),o[A].add(g),o[T].add(g),o[S].add(g),c[A].add(x),c[T].add(x),c[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let S=_[A],w=S.start,C=S.count;for(let D=w,I=w+C;D<I;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new V,M=new V,E=new V,b=new V;function y(A){E.fromBufferAttribute(s,A),b.copy(E);let T=o[A];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),M.crossVectors(b,T);let w=M.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,w)}for(let A=0,T=_.length;A<T;++A){let S=_[A],w=S.start,C=S.count;for(let D=w,I=w+C;D<I;D+=3)y(t.getX(D+0)),y(t.getX(D+1)),y(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new Yt,Es=new Ls,jo=new kn,Ld=new V,Qo=new V,Ko=new V,Jo=new V,jh=new V,tl=new V,Dd=new V,el=new V,se=class extends Ze{constructor(t=new Ae,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){tl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(jh.fromBufferAttribute(u,t),a?tl.addScaledVector(jh,h):tl.addScaledVector(jh.sub(e),h))}e.add(tl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(jo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(jo,Ld)===null||Es.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Id.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Id),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,E=v;M<E;M+=3){let b=o.getX(M),y=o.getX(M+1),A=o.getX(M+2);s=nl(this,m,t,i,l,h,u,b,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=nl(this,a,t,i,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,E=v;M<E;M+=3){let b=M,y=M+1,A=M+2;s=nl(this,m,t,i,l,h,u,b,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let _=x,v=x+1,M=x+2;s=nl(this,a,t,i,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Xg(n,t,e,i,s,r,a,o){let c;if(t.side===$e?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;el.copy(o),el.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(el);return l<e.near||l>e.far?null:{distance:l,point:el.clone(),object:n}}function nl(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Qo),n.getVertexPosition(c,Ko),n.getVertexPosition(l,Jo);let h=Xg(n,t,e,i,Qo,Ko,Jo,Dd);if(h){let u=new V;Ni.getBarycoord(Dd,Qo,Ko,Jo,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,c,l,u,new $t)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};Ni.getNormal(Qo,Ko,Jo,d.normal),h.face=d,h.barycoord=u}return h}var gn=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function p(g,x,m,_,v,M,E,b,y,A,T){let S=M/y,w=E/A,C=M/2,D=E/2,I=b/2,k=y+1,L=A+1,R=0,F=0,O=new V;for(let N=0;N<L;N++){let j=N*w-D;for(let ft=0;ft<k;ft++){let St=ft*S-C;O[g]=St*_,O[x]=j*v,O[m]=I,l.push(O.x,O.y,O.z),O[g]=0,O[x]=0,O[m]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(ft/y),u.push(1-N/A),R+=1}}for(let N=0;N<A;N++)for(let j=0;j<y;j++){let ft=d+j+k*N,St=d+j+k*(N+1),zt=d+(j+1)+k*(N+1),ot=d+(j+1)+k*N;c.push(ft,St,ot),c.push(St,zt,ot),F+=6}o.addGroup(f,F,T),f+=F,d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Yg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Gp={clone:Ws,merge:_n},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ga=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new V,Fd=new $t,Ud=new $t,ln=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Ud),e.subVectors(Ud,Fd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Lr=1,wl=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new ln(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new ln(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let c=new ln(Ir,Lr,t,e);c.layers=this.layers,this.add(c);let l=new ln(Ir,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ha=class extends mn{constructor(t=[],e=Vs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sl=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Wi});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=qe),new wl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},pn=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},jg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),m=this._getHandJoint(l,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Hi=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ue,this.environmentIntensity=1,this.environmentRotation=new ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new V,os=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Ra=new V,Fr=new V,Ur=new V,kr=new $t,Pa=new $t,Hp=new Yt,il=new V,Ia=new V,sl=new V,kd=new $t,Qh=new $t,zd=new $t,Wa=class extends Ze{constructor(t=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fs(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new os(i,3,0,!1)),Dr.setAttribute("uv",new os(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new $t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),Hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;rl(il.set(-.5,-.5,0),Ur,a,Fr,s,r),rl(Ia.set(.5,-.5,0),Ur,a,Fr,s,r),rl(sl.set(.5,.5,0),Ur,a,Fr,s,r),kd.set(0,0),Qh.set(1,0),zd.set(1,1);let o=t.ray.intersectTriangle(il,Ia,sl,!1,Ra);if(o===null&&(rl(Ia.set(-.5,.5,0),Ur,a,Fr,s,r),Qh.set(0,1),o=t.ray.intersectTriangle(il,sl,Ia,!1,Ra),o===null))return;let c=t.ray.origin.distanceTo(Ra);c<t.near||c>t.far||e.push({distance:c,point:Ra.clone(),uv:Ni.getInterpolation(Ra,il,Ia,sl,kd,Qh,zd,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function rl(n,t,e,i,s,r){kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pa.x=r*kr.x-s*kr.y,Pa.y=s*kr.x+r*kr.y):Pa.copy(kr),n.copy(t),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(Hp)}var Nd=new V,Bd=new me,Od=new me,Qg=new V,Vd=new Yt,al=new V,Kh=new kn,Gd=new Yt,Jh=new Ls,qa=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=au,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,al),this.boundingSphere.expandByPoint(al)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kh.copy(this.boundingSphere),Kh.applyMatrix4(s),t.ray.intersectsSphere(Kh)!==!1&&(Gd.copy(s).invert(),Jh.copy(t.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,t),Od.fromBufferAttribute(s.attributes.skinWeight,t),Nd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Od.getComponent(r);if(a!==0){let o=Bd.getComponent(r);Vd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Qg.copy(Nd).applyMatrix4(Vd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Cn,h=Cn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new Yt,Kg=new Yt,Xa=class n{constructor(t=[],e=[]){this.uuid=gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Kg;Hd.multiplyMatrices(o,e[r]),Hd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new xn(e,t,t,Tn,Kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zr),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},$r=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Yt,Wd=new Yt,ol=[],qd=new Un,Jg=new Yt,La=new se,Da=new kn,Us=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),qd.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Da.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Wd.multiplyMatrices(i,zr),La.matrixWorld=Wd,La.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let c=ol[a];c.instanceId=r,c.object=this,e.push(c)}ol.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,Mi,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tu=new V,tx=new V,ex=new ie,mi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tu.subVectors(i,e).cross(tx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(tu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ex.getNormalMatrix(t),s=this.coplanarPoint(tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new kn,nx=new $t(.5,.5),ll=new V,jr=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],_=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,m-p,E-_).normalize(),s[1].setComponents(l+a,f+h,m+p,E+_).normalize(),s[2].setComponents(l+o,f+u,m+g,E+v).normalize(),s[3].setComponents(l-o,f-u,m-g,E-v).normalize(),i)s[4].setComponents(c,d,x,M).normalize(),s[5].setComponents(l-c,f-d,m-x,E-M).normalize();else if(s[4].setComponents(l-c,f-d,m-x,E-M).normalize(),e===ai)s[5].setComponents(l+c,f+d,m+x,E+M).normalize();else if(e===Ba)s[5].setComponents(c,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=nx.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tl=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xd=new Yt,uu=new Ls,cl=new kn,hl=new V,ls=class extends Ze{constructor(t=new Ae,e=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Xd.copy(s).invert(),uu.copy(t.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,g=f;p<g;p++){let x=l.getX(p);hl.fromBufferAttribute(u,x),Yd(hl,x,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,g=f;p<g;p++)hl.fromBufferAttribute(u,p),Yd(hl,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yd(n,t,e,i,s,r,a){let o=uu.distanceSqToPoint(n);if(o<e){let c=new V;uu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qn=class extends mn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ya=class extends mn{constructor(t,e,i=ps,s,r,a,o=Cn,c=Cn,l,h=Or,u=1){if(h!==Or&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Za=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var cs=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],x=i/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(){let M=new V,E=new V,b=0,y=(e-t)/i;for(let A=0;A<=r;A++){let T=[],S=A/r,w=S*(e-t)+t;for(let C=0;C<=s;C++){let D=C/s,I=D*c+o,k=Math.sin(I),L=Math.cos(I);E.x=w*k,E.y=-S*i+x,E.z=w*L,u.push(E.x,E.y,E.z),M.set(k,y,L).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-S),T.push(p++)}g.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let S=g[T][A],w=g[T+1][A],C=g[T+1][A+1],D=g[T][A+1];(t>0||T!==0)&&(h.push(S,w,D),b+=3),(e>0||T!==r-1)&&(h.push(w,C,D),b+=3)}l.addGroup(m,b,0),m+=b}function v(M){let E=p,b=new $t,y=new V,A=0,T=M===!0?t:e,S=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),p++;let w=p;for(let C=0;C<=s;C++){let I=C/s*c+o,k=Math.cos(I),L=Math.sin(I);y.x=T*L,y.y=x*S,y.z=T*k,u.push(y.x,y.y,y.z),d.push(0,S,0),b.x=k*.5+.5,b.y=L*.5*S+.5,f.push(b.x,b.y),p++}for(let C=0;C<s;C++){let D=E+C,I=w+C;M===!0?h.push(I,I+1,D):h.push(I+1,I,D),A+=3}l.addGroup(m,A,M===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Al=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new V,M=new V,E=new V;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],M),f(e[b+2],E),c(v,M,E,_)}function c(_,v,M,E){let b=E+1,y=[];for(let A=0;A<=b;A++){y[A]=[];let T=_.clone().lerp(M,A/b),S=v.clone().lerp(M,A/b),w=b-A;for(let C=0;C<=w;C++)C===0&&A===b?y[A][C]=T:y[A][C]=T.clone().lerp(S,C/w)}for(let A=0;A<b;A++)for(let T=0;T<2*(b-A)-1;T++){let S=Math.floor(T/2);T%2===0?(d(y[A][S+1]),d(y[A+1][S]),d(y[A][S])):(d(y[A][S+1]),d(y[A+1][S+1]),d(y[A+1][S]))}}function l(_){let v=new V;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new V;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=x(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(M,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],E=a[_+4],b=Math.max(v,M,E),y=Math.min(v,M,E);b>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let _=new V,v=new V,M=new V,E=new V,b=new $t,y=new $t,A=new $t;for(let T=0,S=0;T<r.length;T+=9,S+=6){_.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),E.copy(_).add(v).add(M).divideScalar(3);let w=x(E);g(b,S+0,_,w),g(y,S+2,v,w),g(A,S+4,M,w)}}function g(_,v,M,E){E<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},$a=class n extends Al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var El=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new $t:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,c=new Yt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Fu(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ul=new V,eu=new Fu,nu=new Fu,iu=new Fu,ks=class extends El{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ul.subVectors(s[0],s[1]).add(s[0]),l=ul);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),eu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,g,x),nu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,g,x),iu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,g,x)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),iu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(eu.calc(c),nu.calc(c),iu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var yn=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let _=m*d-a;for(let v=0;v<l;v++){let M=v*u-r;p.push(M,-_,0),g.push(0,0,1),x.push(v/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,M=_+l*(m+1),E=_+1+l*(m+1),b=_+1+l*m;f.push(v,M,b),f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class n extends Ae{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new V,p=new $t;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let m=r+x/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let x=g*(i+1);for(let m=0;m<i;m++){let _=m+x,v=_,M=_+i+1,E=_+i+2,b=_+1;o.push(v,M,b),o.push(M,E,b)}}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new V,d=new V,f=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let _=[],v=m/i,M=0;m===0&&a===0?M=.5/e:m===i&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let b=E/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(b+M,1-v),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],E=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(v,M,b),(m!==i-1||c<Math.PI)&&f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new V,u=new V,d=new V;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let g=p/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let g=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;a.push(g,x,_),a.push(x,m,_)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hn=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zs=class extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Cl=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=t,o=2*e-i;break;case cu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:a=t,c=2*i-e;break;case cu:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),g=p*p,x=g*p,m=-d*x+2*d*g-d*p,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-f)*x+(1.5+f)*g+.5*p,M=f*x-f*g;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[l+E]+v*a[c+E]+M*a[u+E];return r}},Il=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ll=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fl(e,this.TimeBufferType),this.values=fl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fl(t.times,Array),values:fl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ix(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=yl;var hs=class extends zn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=za;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="color";var Fl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Ul=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ae.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ka=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends zn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=za;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="vector";var pl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},zl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new zl,Qr=class{constructor(t){this.manager=t!==void 0?t:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Nl=class extends Qr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=pl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Nr.get(a);u===void 0&&(u=[],Nr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Gr("img");function c(){h(),e&&e(this);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),pl.remove(`image:${t}`);let d=Nr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var yi=class extends Qr{constructor(t){super(t)}load(t,e,i,s){let r=new mn,a=new Nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Kr=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bs=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},su=new Yt,Zd=new V,$d=new V,Bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jd=new Yt,Fa=new V,ru=new V,fu=class extends Bl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $t(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fa),ru.copy(i.position),ru.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ru),i.updateMatrixWorld(),s.makeTranslation(-Fa.x,-Fa.y,-Fa.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd,i.coordinateSystem,i.reversedDepth)}},fs=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ja=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},du=class extends Bl{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ol=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Uu="\\[\\]\\.:\\/",sx=new RegExp("["+Uu+"]","g"),ku="[^"+Uu+"]",rx="[^"+Uu.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",ku),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],pu=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=pu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var Qd=new Yt,to=class{constructor(t,e,i=0,s=1/0){this.ray=new Ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return mu(t,this,i,e),i.sort(Kd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mu(t[s],this,i,e);return i.sort(Kd),i}};function Kd(n,t){return n.distance-t.distance}function mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)mu(r[a],t,e,!0)}}function zu(n,t,e,i){let s=fx(i);switch(e){case Au:return n*t;case Mi:return n*t/s.components*s.byteLength;case nc:return n*t/s.components*s.byteLength;case Hs:return n*t*2/s.components*s.byteLength;case ic:return n*t*2/s.components*s.byteLength;case Eu:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case sc:return n*t*4/s.components*s.byteLength;case io:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(t,8)/4;case rc:case oc:return Math.max(n,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Ec:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rc:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fx(n){switch(n){case oi:case bu:return{byteLength:1,components:1};case Jr:case wu:case ms:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case ps:case Jl:case Kn:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xx(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,my=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ey=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ov=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:yx,alphahash_pars_fragment:vx,alphamap_fragment:_x,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:wx,aomap_fragment:Sx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:kx,color_fragment:zx,color_pars_fragment:Nx,color_pars_vertex:Bx,color_vertex:Ox,common:Vx,cube_uv_reflection_fragment:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:qx,emissivemap_fragment:Xx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:Kx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:hy,envmap_vertex:ty,fog_vertex:ey,fog_pars_vertex:ny,fog_fragment:iy,fog_pars_fragment:sy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:ay,lights_lambert_fragment:oy,lights_lambert_pars_fragment:ly,lights_pars_begin:cy,lights_toon_fragment:uy,lights_toon_pars_fragment:fy,lights_phong_fragment:dy,lights_phong_pars_fragment:py,lights_physical_fragment:my,lights_physical_pars_fragment:gy,lights_fragment_begin:xy,lights_fragment_maps:yy,lights_fragment_end:vy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:wy,map_fragment:Sy,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Ey,metalnessmap_fragment:Cy,metalnessmap_pars_fragment:Ry,morphinstance_vertex:Py,morphcolor_vertex:Iy,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Fy,normal_fragment_begin:Uy,normal_fragment_maps:ky,normal_pars_fragment:zy,normal_pars_vertex:Ny,normal_vertex:By,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:Vy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Wy,opaque_fragment:qy,packing:Xy,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:$y,dithering_pars_fragment:jy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:yv,backgroundCube_vert:vv,backgroundCube_frag:_v,cube_vert:Mv,cube_frag:bv,depth_vert:wv,depth_frag:Sv,distanceRGBA_vert:Tv,distanceRGBA_frag:Av,equirect_vert:Ev,equirect_frag:Cv,linedashed_vert:Rv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Fv,meshmatcap_vert:Uv,meshmatcap_frag:kv,meshnormal_vert:zv,meshnormal_frag:Nv,meshphong_vert:Bv,meshphong_frag:Ov,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Hv,meshtoon_frag:Wv,points_vert:qv,points_frag:Xv,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:$v,sprite_frag:jv},Et={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bi={basic:{uniforms:_n([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:_n([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:_n([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:_n([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:_n([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:_n([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:_n([Et.points,Et.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:_n([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:_n([Et.common,Et.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:_n([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:_n([Et.sprite,Et.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:_n([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:_n([Et.lights,Et.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};bi.physical={uniforms:_n([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Dc={r:0,b:0,g:0},qs=new ue,Qv=new Yt;function Kv(n,t,e,i,s,r,a){let o=new Wt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function g(v){let M=!1,E=p(v);E===null?m(o,c):E&&E.isColor&&(m(E,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){let E=p(M);E&&(E.isCubeTexture||E.mapping===eo)?(h===void 0&&(h=new se(new gn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ws(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(M.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(qs)),h.material.toneMapped=be.getTransfer(E.colorSpace)!==Ce,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new se(new yn(2,2),new Re({name:"BackgroundMaterial",uniforms:Ws(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=be.getTransfer(E.colorSpace)!==Ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Dc,Du(n)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,M,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:g,addToRenderList:x,dispose:_}}function Jv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,w,C,D,I){let k=!1,L=u(D,C,w);r!==L&&(r=L,l(r.object)),k=f(S,D,C,I),k&&p(S,D,C,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(S,w,C,D),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,w,C){let D=C.wireframe===!0,I=i[S.id];I===void 0&&(I={},i[S.id]=I);let k=I[w.id];k===void 0&&(k={},I[w.id]=k);let L=k[D];return L===void 0&&(L=d(c()),k[D]=L),L}function d(S){let w=[],C=[],D=[];for(let I=0;I<e;I++)w[I]=0,C[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,w,C,D){let I=r.attributes,k=w.attributes,L=0,R=C.getAttributes();for(let F in R)if(R[F].location>=0){let N=I[F],j=k[F];if(j===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),N===void 0||N.attribute!==j||j&&N.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function p(S,w,C,D){let I={},k=w.attributes,L=0,R=C.getAttributes();for(let F in R)if(R[F].location>=0){let N=k[F];N===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(N=S.instanceColor));let j={};j.attribute=N,N&&N.data&&(j.data=N.data),I[F]=j,L++}r.attributes=I,r.attributesNum=L,r.index=D}function g(){let S=r.newAttributes;for(let w=0,C=S.length;w<C;w++)S[w]=0}function x(S){m(S,0)}function m(S,w){let C=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;C[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),I[S]!==w&&(n.vertexAttribDivisor(S,w),I[S]=w)}function _(){let S=r.newAttributes,w=r.enabledAttributes;for(let C=0,D=w.length;C<D;C++)w[C]!==S[C]&&(n.disableVertexAttribArray(C),w[C]=0)}function v(S,w,C,D,I,k,L){L===!0?n.vertexAttribIPointer(S,w,C,I,k):n.vertexAttribPointer(S,w,C,D,I,k)}function M(S,w,C,D){g();let I=D.attributes,k=C.getAttributes(),L=w.defaultAttributeValues;for(let R in k){let F=k[R];if(F.location>=0){let O=I[R];if(O===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let N=O.normalized,j=O.itemSize,ft=t.get(O);if(ft===void 0)continue;let St=ft.buffer,zt=ft.type,ot=ft.bytesPerElement,q=zt===n.INT||zt===n.UNSIGNED_INT||O.gpuType===Jl;if(O.isInterleavedBufferAttribute){let K=O.data,it=K.stride,lt=O.offset;if(K.isInstancedInterleavedBuffer){for(let rt=0;rt<F.locationSize;rt++)m(F.location+rt,K.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<F.locationSize;rt++)x(F.location+rt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let rt=0;rt<F.locationSize;rt++)v(F.location+rt,j/F.locationSize,zt,N,it*ot,(lt+j/F.locationSize*rt)*ot,q)}else{if(O.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)m(F.location+K,O.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let K=0;K<F.locationSize;K++)x(F.location+K);n.bindBuffer(n.ARRAY_BUFFER,St);for(let K=0;K<F.locationSize;K++)v(F.location+K,j/F.locationSize,zt,N,j*ot,j/F.locationSize*K*ot,q)}}else if(L!==void 0){let N=L[R];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(F.location,N);break;case 3:n.vertexAttrib3fv(F.location,N);break;case 4:n.vertexAttrib4fv(F.location,N);break;default:n.vertexAttrib1fv(F.location,N)}}}}_()}function E(){A();for(let S in i){let w=i[S];for(let C in w){let D=w[C];for(let I in D)h(D[I].object),delete D[I];delete w[C]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;let w=i[S.id];for(let C in w){let D=w[C];for(let I in D)h(D[I].object),delete D[I];delete w[C]}delete i[S.id]}function y(S){for(let w in i){let C=i[w];if(C[S.id]===void 0)continue;let D=C[S.id];for(let I in D)h(D[I].object),delete D[I];delete C[S.id]}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function t2(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*d[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function e2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Tn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==oi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Kn&&!A)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:E,maxSamples:b}}function n2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mi,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let _=r?0:i,v=_*4,M=m.clippingState||null;c.value=M,M=h(p,d,v,f);for(let E=0;E!==v;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,p!==!0||x===null){let m=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,M=f;v!==g;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function i2(n){let t=new WeakMap;function e(a,o){return o===jl?a.mapping=Vs:o===Ql&&(a.mapping=Gs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===jl||o===Ql)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Sl(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ia=4,qp=[.125,.215,.35,.446,.526,.582],Zs=20,Nu=new Ja,Xp=new Wt,Bu=null,Ou=0,Vu=0,Gu=!1,Ys=(1+Math.sqrt(5))/2,na=1/Ys,Yp=[new V(-Ys,na,0),new V(Ys,na,0),new V(-na,0,Ys),new V(na,0,Ys),new V(0,Ys,-na),new V(0,Ys,na),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],s2=new V,ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=s2}=r;Bu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bu,Ou,Vu),this._renderer.xr.enabled=Gu,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:ms,format:Tn,colorSpace:Vi,depthBuffer:!1},s=Zp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(r)),this._blurMaterial=a2(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Nu)}_sceneToCubeUV(t,e,i,s,r){let c=new ln(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xp),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new cn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),x=new se(new gn,g),m=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,m=!0):(g.color.copy(Xp),m=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):M===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Fc(s,M*E,v>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Vs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Fc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Nu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yp[(s-r-1)%Yp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):Zs;x>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Zs}`);let m=[],_=0;for(let y=0;y<Zs;++y){let A=y/g,T=Math.exp(-A*A/2);m.push(T),y===0?_+=T:y<x&&(_+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let M=this._sizeLods[s],E=3*M*(s>v-ia?s-v+ia:0),b=4*(this._cubeSize-M);Fc(e,E,b,3*M,2*M),c.setRenderTarget(e),c.render(u,Nu)}};function r2(n){let t=[],e=[],i=[],s=n,r=n-ia+1+qp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-ia?c=qp[a-n+ia-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*f),v=new Float32Array(x*p*f),M=new Float32Array(m*p*f);for(let b=0;b<f;b++){let y=b%3*2/3-1,A=b>2?0:-1,T=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];_.set(T,g*p*b),v.set(d,x*p*b);let S=[b,b,b,b,b,b];M.set(S,m*p*b)}let E=new Ae;E.setAttribute("position",new Ue(_,g)),E.setAttribute("uv",new Ue(v,x)),E.setAttribute("faceIndex",new Ue(M,m)),t.push(E),s>ia&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zp(n,t,e){let i=new jn(n,t,e);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a2(n,t,e){let i=new Float32Array(Zs),s=new V(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function $p(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function jp(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Ku(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o2(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===jl||c===Ql,h=c===Vs||c===Gs;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ra(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ra(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function l2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function c2(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,p=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,M=_.length;v<M;v+=3){let E=_[v+0],b=_[v+1],y=_[v+2];d.push(E,b,b,y,y,E)}}else if(p!==void 0){let _=p.array;g=p.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let E=v+0,b=v+1,y=v+2;d.push(E,b,b,y,y,E)}}else return;let x=new(Lu(d)?Va:Ds)(d,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function h2(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,i,1)}function u(d,f,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)l(d[m]/a,f[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*g[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function f2(n,t,e){let i=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*u),y=new Oa(b,M,E,u);y.type=Kn,y.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let w=x[S],C=m[S],D=_[S],I=M*E*4*S;for(let k=0;k<w.count;k++){let L=k*A;f===!0&&(s.fromBufferAttribute(w,k),b[I+L+0]=s.x,b[I+L+1]=s.y,b[I+L+2]=s.z,b[I+L+3]=0),p===!0&&(s.fromBufferAttribute(C,k),b[I+L+4]=s.x,b[I+L+5]=s.y,b[I+L+6]=s.z,b[I+L+7]=0),g===!0&&(s.fromBufferAttribute(D,k),b[I+L+8]=s.x,b[I+L+9]=s.y,b[I+L+10]=s.z,b[I+L+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new $t(M,E)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function d2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var mm=new mn,Qp=new Ya(1,1),gm=new Oa,xm=new bl,ym=new Ha,Kp=[],Jp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function aa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zc(n,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function y2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;nm.set(i),n.uniformMatrix2fv(this.addr,!1,nm),rn(e,i)}}function v2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;em.set(i),n.uniformMatrix3fv(this.addr,!1,em),rn(e,i)}}function _2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;tm.set(i),n.uniformMatrix4fv(this.addr,!1,tm),rn(e,i)}}function M2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function S2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function T2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function C2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function R2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Ru,r=Qp):r=mm,e.setTexture2D(t||r,s)}function P2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xm,s)}function I2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ym,s)}function L2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gm,s)}function D2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return x2;case 35674:return y2;case 35675:return v2;case 35676:return _2;case 5124:case 35670:return M2;case 35667:case 35671:return b2;case 35668:case 35672:return w2;case 35669:case 35673:return S2;case 5125:return T2;case 36294:return A2;case 36295:return E2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return L2}}function F2(n,t){n.uniform1fv(this.addr,t)}function U2(n,t){let e=aa(t,this.size,2);n.uniform2fv(this.addr,e)}function k2(n,t){let e=aa(t,this.size,3);n.uniform3fv(this.addr,e)}function z2(n,t){let e=aa(t,this.size,4);n.uniform4fv(this.addr,e)}function N2(n,t){let e=aa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B2(n,t){let e=aa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O2(n,t){let e=aa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V2(n,t){n.uniform1iv(this.addr,t)}function G2(n,t){n.uniform2iv(this.addr,t)}function H2(n,t){n.uniform3iv(this.addr,t)}function W2(n,t){n.uniform4iv(this.addr,t)}function q2(n,t){n.uniform1uiv(this.addr,t)}function X2(n,t){n.uniform2uiv(this.addr,t)}function Y2(n,t){n.uniform3uiv(this.addr,t)}function Z2(n,t){n.uniform4uiv(this.addr,t)}function $2(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mm,r[a])}function j2(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xm,r[a])}function Q2(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ym,r[a])}function K2(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gm,r[a])}function J2(n){switch(n){case 5126:return F2;case 35664:return U2;case 35665:return k2;case 35666:return z2;case 35674:return N2;case 35675:return B2;case 35676:return O2;case 5124:case 35670:return V2;case 35667:case 35671:return G2;case 35668:case 35672:return H2;case 35669:case 35673:return W2;case 5125:return q2;case 36294:return X2;case 36295:return Y2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return K2}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D2(e.type)}},qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J2(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function im(n,t){n.seq.push(t),n.map[t.id]=t}function t_(n,t,e){let i=n.name,s=i.length;for(Hu.lastIndex=0;;){let r=Hu.exec(i),a=Hu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){im(e,l===void 0?new Wu(o,n,t):new qu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Xu(o),im(e,u)),e=u}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);t_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e_=37297,n_=0;function i_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rm=new ie;function s_(n){be._getMatrix(rm,be.workingColorSpace,n);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function am(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+i_(n.getShaderSource(t),o)}else return r}function r_(n,t){let e=s_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,t){let e;switch(t){case Mp:e="Linear";break;case bp:e="Reinhard";break;case wp:e="Cineon";break;case $l:e="ACESFilmic";break;case Tp:e="AgX";break;case Ap:e="Neutral";break;case Sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new V;function o_(){be.getLuminanceCoefficients(Uc);let n=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function c_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function lo(n){return n!==""}function om(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(u_,d_)}var f_=new Map;function d_(n,t){let e=ce[t];if(e===void 0){let i=f_.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yu(e)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(n){return n.replace(p_,m_)}function m_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function x_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Gs:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function v_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function __(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=g_(e),l=x_(e),h=y_(e),u=v_(e),d=__(e),f=l_(e),p=c_(r),g=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(x=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?ce.tonemapping_pars_fragment:"",e.toneMapping!==qi?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),a=Yu(a),a=om(a,e),a=lm(a,e),o=Yu(o),o=om(o,e),o=lm(o,e),a=cm(a),o=cm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+a,M=_+m+o,E=sm(s,s.VERTEX_SHADER,v),b=sm(s,s.FRAGMENT_SHADER,M);s.attachShader(g,E),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(b)||"",k=C.trim(),L=D.trim(),R=I.trim(),F=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,b);else{let N=am(s,E,"vertex"),j=am(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+N+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||R==="")&&(O=!1);O&&(w.diagnostics={runnable:F,programLog:k,vertexShader:{log:L,prefix:x},fragmentShader:{log:R,prefix:m}})}s.deleteShader(E),s.deleteShader(b),A=new sa(s,g),T=h_(s,g)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,e_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=b,this}var b_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $u(t),e.set(t,i)),i}},$u=class{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}};function w_(n,t,e,i,s,r,a){let o=new qr,c=new Zu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,S,w,C,D){let I=C.fog,k=D.geometry,L=T.isMeshStandardMaterial?C.environment:null,R=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),F=R&&R.mapping===eo?R.image.height:null,O=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let N=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=N!==void 0?N.length:0,ft=0;k.morphAttributes.position!==void 0&&(ft=1),k.morphAttributes.normal!==void 0&&(ft=2),k.morphAttributes.color!==void 0&&(ft=3);let St,zt,ot,q;if(O){let we=bi[O];St=we.vertexShader,zt=we.fragmentShader}else St=T.vertexShader,zt=T.fragmentShader,c.update(T),ot=c.getVertexShaderID(T),q=c.getFragmentShaderID(T);let K=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),lt=D.isInstancedMesh===!0,rt=D.isBatchedMesh===!0,_t=!!T.map,yt=!!T.matcap,B=!!R,Ot=!!T.aoMap,Lt=!!T.lightMap,Gt=!!T.bumpMap,Ct=!!T.normalMap,Z=!!T.displacementMap,ut=!!T.emissiveMap,dt=!!T.metalnessMap,qt=!!T.roughnessMap,Vt=T.anisotropy>0,z=T.clearcoat>0,P=T.dispersion>0,H=T.iridescence>0,Q=T.sheen>0,at=T.transmission>0,et=Vt&&!!T.anisotropyMap,Ht=z&&!!T.clearcoatMap,vt=z&&!!T.clearcoatNormalMap,Ut=z&&!!T.clearcoatRoughnessMap,Nt=H&&!!T.iridescenceMap,mt=H&&!!T.iridescenceThicknessMap,At=Q&&!!T.sheenColorMap,Jt=Q&&!!T.sheenRoughnessMap,$=!!T.specularMap,nt=!!T.specularColorMap,Rt=!!T.specularIntensityMap,G=at&&!!T.transmissionMap,ct=at&&!!T.thicknessMap,gt=!!T.gradientMap,Tt=!!T.alphaMap,pt=T.alphaTest>0,st=!!T.alphaHash,bt=!!T.extensions,Qt=qi;T.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let _e={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:St,fragmentShader:zt,defines:T.defines,customVertexShaderID:ot,customFragmentShaderID:q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:rt,batchingColor:rt&&D._colorsTexture!==null,instancing:lt,instancingColor:lt&&D.instanceColor!==null,instancingMorph:lt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vi,alphaToCoverage:!!T.alphaToCoverage,map:_t,matcap:yt,envMap:B,envMapMode:B&&R.mapping,envMapCubeUVHeight:F,aoMap:Ot,lightMap:Lt,bumpMap:Gt,normalMap:Ct,displacementMap:d&&Z,emissiveMap:ut,normalMapObjectSpace:Ct&&T.normalMapType===Ip,normalMapTangentSpace:Ct&&T.normalMapType===Cu,metalnessMap:dt,roughnessMap:qt,anisotropy:Vt,anisotropyMap:et,clearcoat:z,clearcoatMap:Ht,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ut,dispersion:P,iridescence:H,iridescenceMap:Nt,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:$,specularColorMap:nt,specularIntensityMap:Rt,transmission:at,transmissionMap:G,thicknessMap:ct,gradientMap:gt,opaque:T.transparent===!1&&T.blending===Ps&&T.alphaToCoverage===!1,alphaMap:Tt,alphaTest:pt,alphaHash:st,combine:T.combine,mapUv:_t&&g(T.map.channel),aoMapUv:Ot&&g(T.aoMap.channel),lightMapUv:Lt&&g(T.lightMap.channel),bumpMapUv:Gt&&g(T.bumpMap.channel),normalMapUv:Ct&&g(T.normalMap.channel),displacementMapUv:Z&&g(T.displacementMap.channel),emissiveMapUv:ut&&g(T.emissiveMap.channel),metalnessMapUv:dt&&g(T.metalnessMap.channel),roughnessMapUv:qt&&g(T.roughnessMap.channel),anisotropyMapUv:et&&g(T.anisotropyMap.channel),clearcoatMapUv:Ht&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&g(T.sheenRoughnessMap.channel),specularMapUv:$&&g(T.specularMap.channel),specularColorMapUv:nt&&g(T.specularColorMap.channel),specularIntensityMapUv:Rt&&g(T.specularIntensityMap.channel),transmissionMapUv:G&&g(T.transmissionMap.channel),thicknessMapUv:ct&&g(T.thicknessMap.channel),alphaMapUv:Tt&&g(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||Vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(_t||Tt),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:_t&&T.map.isVideoTexture===!0&&be.getTransfer(T.map.colorSpace)===Ce,decodeVideoTextureEmissive:ut&&T.emissiveMap.isVideoTexture===!0&&be.getTransfer(T.emissiveMap.colorSpace)===Ce,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Oe,flipSided:T.side===$e,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:bt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&T.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let w in T.defines)S.push(w),S.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(_(S,T),v(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function _(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let S=p[T.type],w;if(S){let C=bi[S];w=Gp.clone(C.uniforms)}else w=T.uniforms;return w}function E(T,S){let w;for(let C=0,D=h.length;C<D;C++){let I=h[C];if(I.cacheKey===S){w=I,++w.usedTimes;break}}return w===void 0&&(w=new M_(n,S,T,r),h.push(w)),w}function b(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function y(T){c.remove(T)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:y,programs:h,dispose:A}}function S_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function T_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function um(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,p,g,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,d,f,p,g,x){let m=a(u,d,f,p,g,x);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,p,g,x){let m=a(u,d,f,p,g,x);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||T_),i.length>1&&i.sort(d||um),s.length>1&&s.sort(d||um)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function A_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new fm,n.set(i,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function E_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Wt};break;case"SpotLight":e={position:new V,direction:new V,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function C_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var R_=0;function P_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I_(n){let t=new E_,e=C_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new Yt,a=new Yt;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,p=0,g=0,x=0,m=0,_=0,v=0,M=0,E=0,b=0,y=0;l.sort(P_);for(let T=0,S=l.length;T<S;T++){let w=l[T],C=w.color,D=w.intensity,I=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=C.r*D,u+=C.g*D,d+=C.b*D;else if(w.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(w.sh.coefficients[L],D);y++}else if(w.isDirectionalLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let R=w.shadow,F=e.get(w);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=w.shadow.matrix,_++}i.directional[f]=L,f++}else if(w.isSpotLight){let L=t.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(C).multiplyScalar(D),L.distance=I,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,i.spot[g]=L;let R=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,R.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[g]=R.matrix,w.castShadow){let F=e.get(w);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=k,M++}g++}else if(w.isRectAreaLight){let L=t.get(w);L.color.copy(C).multiplyScalar(D),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),i.rectArea[x]=L,x++}else if(w.isPointLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let R=w.shadow,F=e.get(w);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,F.shadowCameraNear=R.camera.near,F.shadowCameraFar=R.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=w.shadow.matrix,v++}i.point[p]=L,p++}else if(w.isHemisphereLight){let L=t.get(w);L.skyColor.copy(w.color).multiplyScalar(D),L.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[m]=L,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==M||A.numSpotMaps!==E||A.numLightProbes!==y)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=y,A.directionalLength=f,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=M,A.numSpotMaps=E,A.numLightProbes=y,i.version=R_++)}function c(l,h){let u=0,d=0,f=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(v.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:i}}function dm(n){let t=new I_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function L_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dm(n),t.set(s,[o])):r>=a.length?(o=new dm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U_(n,t,e){let i=new jr,s=new $t,r=new $t,a=new me,o=new Cl({depthPacking:Pp}),c=new Rl,l={},h=e.maxTextureSize,u={[Oi]:$e,[$e]:Oi,[Oe]:Oe},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:D_,fragmentShader:F_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new se(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let m=this.type;this.render=function(b,y,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Wi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=m!==vi&&this.type===vi,I=m===vi&&this.type!==vi;for(let k=0,L=b.length;k<L;k++){let R=b[k],F=R.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();if(s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||D===!0||I===!0){let j=this.type!==vi?{minFilter:Cn,magFilter:Cn}:{};F.map!==null&&F.map.dispose(),F.map=new jn(s.x,s.y,j),F.map.texture.name=R.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let N=F.getViewportCount();for(let j=0;j<N;j++){let ft=F.getViewport(j);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),C.viewport(a),F.updateMatrices(R,j),i=F.getFrustum(),M(y,A,F.camera,R,this.type)}F.isPointLightShadow!==!0&&this.type===vi&&_(F,A),F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(T,S,w)};function _(b,y){let A=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(y,null,A,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(y,null,A,f,g,null)}function v(b,y,A,T){let S=null,w=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)S=w;else if(S=A.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=S.uuid,D=y.uuid,I=l[C];I===void 0&&(I={},l[C]=I);let k=I[D];k===void 0&&(k=S.clone(),I[D]=k,y.addEventListener("dispose",E)),S=k}if(S.visible=y.visible,S.wireframe=y.wireframe,T===vi?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:u[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=A}return S}function M(b,y,A,T,S){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===vi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let D=t.update(b),I=b.material;if(Array.isArray(I)){let k=D.groups;for(let L=0,R=k.length;L<R;L++){let F=k[L],O=I[F.materialIndex];if(O&&O.visible){let N=v(b,O,T,S);b.onBeforeShadow(n,b,y,A,D,N,F),n.renderBufferDirect(A,null,D,N,b,F),b.onAfterShadow(n,b,y,A,D,N,F)}}}else if(I.visible){let k=v(b,I,T,S);b.onBeforeShadow(n,b,y,A,D,k,null),n.renderBufferDirect(A,null,D,k,b,null),b.onAfterShadow(n,b,y,A,D,k,null)}}let C=b.children;for(let D=0,I=C.length;D<I;D++)M(C[D],y,A,T,S)}function E(b){b.target.removeEventListener("dispose",E);for(let A in l){let T=l[A],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var k_={[Gl]:Hl,[Wl]:Yl,[ql]:Zl,[Is]:Xl,[Hl]:Gl,[Yl]:Wl,[Zl]:ql,[Xl]:Is};function z_(n,t){function e(){let G=!1,ct=new me,gt=null,Tt=new me(0,0,0,0);return{setMask:function(pt){gt!==pt&&!G&&(n.colorMask(pt,pt,pt,pt),gt=pt)},setLocked:function(pt){G=pt},setClear:function(pt,st,bt,Qt,_e){_e===!0&&(pt*=Qt,st*=Qt,bt*=Qt),ct.set(pt,st,bt,Qt),Tt.equals(ct)===!1&&(n.clearColor(pt,st,bt,Qt),Tt.copy(ct))},reset:function(){G=!1,gt=null,Tt.set(-1,0,0,0)}}}function i(){let G=!1,ct=!1,gt=null,Tt=null,pt=null;return{setReversed:function(st){if(ct!==st){let bt=t.get("EXT_clip_control");st?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ct=st;let Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return ct},setTest:function(st){st?K(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(st){gt!==st&&!G&&(n.depthMask(st),gt=st)},setFunc:function(st){if(ct&&(st=k_[st]),Tt!==st){switch(st){case Gl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case ql:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=st}},setLocked:function(st){G=st},setClear:function(st){pt!==st&&(ct&&(st=1-st),n.clearDepth(st),pt=st)},reset:function(){G=!1,gt=null,Tt=null,pt=null,ct=!1}}}function s(){let G=!1,ct=null,gt=null,Tt=null,pt=null,st=null,bt=null,Qt=null,_e=null;return{setTest:function(we){G||(we?K(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(we){ct!==we&&!G&&(n.stencilMask(we),ct=we)},setFunc:function(we,Wn,Pn){(gt!==we||Tt!==Wn||pt!==Pn)&&(n.stencilFunc(we,Wn,Pn),gt=we,Tt=Wn,pt=Pn)},setOp:function(we,Wn,Pn){(st!==we||bt!==Wn||Qt!==Pn)&&(n.stencilOp(we,Wn,Pn),st=we,bt=Wn,Qt=Pn)},setLocked:function(we){G=we},setClear:function(we){_e!==we&&(n.clearStencil(we),_e=we)},reset:function(){G=!1,ct=null,gt=null,Tt=null,pt=null,st=null,bt=null,Qt=null,_e=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,v=null,M=null,E=null,b=null,y=new Wt(0,0,0),A=0,T=!1,S=null,w=null,C=null,D=null,I=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,R=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=R>=1):F.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=R>=2);let O=null,N={},j=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),St=new me().fromArray(j),zt=new me().fromArray(ft);function ot(G,ct,gt,Tt){let pt=new Uint8Array(4),st=n.createTexture();n.bindTexture(G,st),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<gt;bt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ct+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return st}let q={};q[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Is),Gt(!1),Ct(gu),K(n.CULL_FACE),Ot(Wi);function K(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function it(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function lt(G,ct){return u[G]!==ct?(n.bindFramebuffer(G,ct),u[G]=ct,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function rt(G,ct){let gt=f,Tt=!1;if(G){gt=d.get(ct),gt===void 0&&(gt=[],d.set(ct,gt));let pt=G.textures;if(gt.length!==pt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,bt=pt.length;st<bt;st++)gt[st]=n.COLOR_ATTACHMENT0+st;gt.length=pt.length,Tt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(gt)}function _t(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let yt={[as]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};yt[sp]=n.MIN,yt[rp]=n.MAX;let B={[ap]:n.ZERO,[op]:n.ONE,[lp]:n.SRC_COLOR,[ml]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[gl]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[xp]:n.CONSTANT_ALPHA,[yp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ot(G,ct,gt,Tt,pt,st,bt,Qt,_e,we){if(G===Wi){g===!0&&(it(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),G!==ep){if(G!==x||we!==T){if((m!==as||M!==as)&&(n.blendEquation(n.FUNC_ADD),m=as,M=as),we)switch(G){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,v=null,E=null,b=null,y.set(0,0,0),A=0,x=G,T=we}return}pt=pt||ct,st=st||gt,bt=bt||Tt,(ct!==m||pt!==M)&&(n.blendEquationSeparate(yt[ct],yt[pt]),m=ct,M=pt),(gt!==_||Tt!==v||st!==E||bt!==b)&&(n.blendFuncSeparate(B[gt],B[Tt],B[st],B[bt]),_=gt,v=Tt,E=st,b=bt),(Qt.equals(y)===!1||_e!==A)&&(n.blendColor(Qt.r,Qt.g,Qt.b,_e),y.copy(Qt),A=_e),x=G,T=!1}function Lt(G,ct){G.side===Oe?it(n.CULL_FACE):K(n.CULL_FACE);let gt=G.side===$e;ct&&(gt=!gt),Gt(gt),G.blending===Ps&&G.transparent===!1?Ot(Wi):Ot(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Tt=G.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(G){S!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),S=G)}function Ct(G){G!==Jd?(K(n.CULL_FACE),G!==w&&(G===gu?n.cullFace(n.BACK):G===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),w=G}function Z(G){G!==C&&(L&&n.lineWidth(G),C=G)}function ut(G,ct,gt){G?(K(n.POLYGON_OFFSET_FILL),(D!==ct||I!==gt)&&(n.polygonOffset(ct,gt),D=ct,I=gt)):it(n.POLYGON_OFFSET_FILL)}function dt(G){G?K(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function qt(G){G===void 0&&(G=n.TEXTURE0+k-1),O!==G&&(n.activeTexture(G),O=G)}function Vt(G,ct,gt){gt===void 0&&(O===null?gt=n.TEXTURE0+k-1:gt=O);let Tt=N[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},N[gt]=Tt),(Tt.type!==G||Tt.texture!==ct)&&(O!==gt&&(n.activeTexture(gt),O=gt),n.bindTexture(G,ct||q[G]),Tt.type=G,Tt.texture=ct)}function z(){let G=N[O];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(G){St.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),St.copy(G))}function Jt(G){zt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),zt.copy(G))}function $(G,ct){let gt=l.get(ct);gt===void 0&&(gt=new WeakMap,l.set(ct,gt));let Tt=gt.get(G);Tt===void 0&&(Tt=n.getUniformBlockIndex(ct,G.name),gt.set(G,Tt))}function nt(G,ct){let Tt=l.get(ct).get(G);c.get(ct)!==Tt&&(n.uniformBlockBinding(ct,Tt,G.__bindingPointIndex),c.set(ct,Tt))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,N={},u={},d=new WeakMap,f=[],p=null,g=!1,x=null,m=null,_=null,v=null,M=null,E=null,b=null,y=new Wt(0,0,0),A=0,T=!1,S=null,w=null,C=null,D=null,I=null,St.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:it,bindFramebuffer:lt,drawBuffers:rt,useProgram:_t,setBlending:Ot,setMaterial:Lt,setFlipSided:Gt,setCullFace:Ct,setLineWidth:Z,setPolygonOffset:ut,setScissorTest:dt,activeTexture:qt,bindTexture:Vt,unbindTexture:z,compressedTexImage2D:P,compressedTexImage3D:H,texImage2D:Nt,texImage3D:mt,updateUBOMapping:$,uniformBlockBinding:nt,texStorage2D:vt,texStorage3D:Ut,texSubImage2D:Q,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:Ht,scissor:At,viewport:Jt,reset:Rt}}function N_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,P){return f?new OffscreenCanvas(z,P):Gr("canvas")}function g(z,P,H){let Q=1,at=Vt(z);if((at.width>H||at.height>H)&&(Q=H/Math.max(at.width,at.height)),Q<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let et=Math.floor(Q*at.width),Ht=Math.floor(Q*at.height);u===void 0&&(u=p(et,Ht));let vt=P?p(et,Ht):u;return vt.width=et,vt.height=Ht,vt.getContext("2d").drawImage(z,0,0,et,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+Ht+")."),vt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),z;return z}function x(z){return z.generateMipmaps}function m(z){n.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(z,P,H,Q,at=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let et=P;if(P===n.RED&&(H===n.FLOAT&&(et=n.R32F),H===n.HALF_FLOAT&&(et=n.R16F),H===n.UNSIGNED_BYTE&&(et=n.R8)),P===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.R8UI),H===n.UNSIGNED_SHORT&&(et=n.R16UI),H===n.UNSIGNED_INT&&(et=n.R32UI),H===n.BYTE&&(et=n.R8I),H===n.SHORT&&(et=n.R16I),H===n.INT&&(et=n.R32I)),P===n.RG&&(H===n.FLOAT&&(et=n.RG32F),H===n.HALF_FLOAT&&(et=n.RG16F),H===n.UNSIGNED_BYTE&&(et=n.RG8)),P===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RG8UI),H===n.UNSIGNED_SHORT&&(et=n.RG16UI),H===n.UNSIGNED_INT&&(et=n.RG32UI),H===n.BYTE&&(et=n.RG8I),H===n.SHORT&&(et=n.RG16I),H===n.INT&&(et=n.RG32I)),P===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RGB8UI),H===n.UNSIGNED_SHORT&&(et=n.RGB16UI),H===n.UNSIGNED_INT&&(et=n.RGB32UI),H===n.BYTE&&(et=n.RGB8I),H===n.SHORT&&(et=n.RGB16I),H===n.INT&&(et=n.RGB32I)),P===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),H===n.UNSIGNED_INT&&(et=n.RGBA32UI),H===n.BYTE&&(et=n.RGBA8I),H===n.SHORT&&(et=n.RGBA16I),H===n.INT&&(et=n.RGBA32I)),P===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),P===n.RGBA){let Ht=at?Na:be.getTransfer(Q);H===n.FLOAT&&(et=n.RGBA32F),H===n.HALF_FLOAT&&(et=n.RGBA16F),H===n.UNSIGNED_BYTE&&(et=Ht===Ce?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(z,P){let H;return z?P===null||P===ps||P===ta?H=n.DEPTH24_STENCIL8:P===Kn?H=n.DEPTH32F_STENCIL8:P===Jr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ps||P===ta?H=n.DEPTH_COMPONENT24:P===Kn?H=n.DEPTH_COMPONENT32F:P===Jr&&(H=n.DEPTH_COMPONENT16),H}function E(z,P){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==Cn&&z.minFilter!==qe?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function b(z){let P=z.target;P.removeEventListener("dispose",b),A(P),P.isVideoTexture&&h.delete(P)}function y(z){let P=z.target;P.removeEventListener("dispose",y),S(P)}function A(z){let P=i.get(z);if(P.__webglInit===void 0)return;let H=z.source,Q=d.get(H);if(Q){let at=Q[P.__cacheKey];at.usedTimes--,at.usedTimes===0&&T(z),Object.keys(Q).length===0&&d.delete(H)}i.remove(z)}function T(z){let P=i.get(z);n.deleteTexture(P.__webglTexture);let H=z.source,Q=d.get(H);delete Q[P.__cacheKey],a.memory.textures--}function S(z){let P=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(P.__webglFramebuffer[Q]))for(let at=0;at<P.__webglFramebuffer[Q].length;at++)n.deleteFramebuffer(P.__webglFramebuffer[Q][at]);else n.deleteFramebuffer(P.__webglFramebuffer[Q]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Q])}else{if(Array.isArray(P.__webglFramebuffer))for(let Q=0;Q<P.__webglFramebuffer.length;Q++)n.deleteFramebuffer(P.__webglFramebuffer[Q]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Q=0;Q<P.__webglColorRenderbuffer.length;Q++)P.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Q]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let H=z.textures;for(let Q=0,at=H.length;Q<at;Q++){let et=i.get(H[Q]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(H[Q])}i.remove(z)}let w=0;function C(){w=0}function D(){let z=w;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),w+=1,z}function I(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function k(z,P){let H=i.get(z);if(z.isVideoTexture&&dt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&H.__version!==z.version){let Q=z.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,z,P);return}}else z.isExternalTexture&&(H.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+P)}function L(z,P){let H=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&H.__version!==z.version){q(H,z,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+P)}function R(z,P){let H=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&H.__version!==z.version){q(H,z,P);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+P)}function F(z,P){let H=i.get(z);if(z.version>0&&H.__version!==z.version){K(H,z,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+P)}let O={[nn]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[xl]:n.MIRRORED_REPEAT},N={[Cn]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[qe]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},j={[Lp]:n.NEVER,[Np]:n.ALWAYS,[Dp]:n.LESS,[Ru]:n.LEQUAL,[Fp]:n.EQUAL,[zp]:n.GEQUAL,[Up]:n.GREATER,[kp]:n.NOTEQUAL};function ft(z,P){if(P.type===Kn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===qe||P.magFilter===Kl||P.magFilter===no||P.magFilter===_i||P.minFilter===qe||P.minFilter===Kl||P.minFilter===no||P.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,O[P.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,O[P.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,O[P.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,N[P.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,N[P.minFilter]),P.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,j[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Cn||P.minFilter!==no&&P.minFilter!==_i||P.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function St(z,P){let H=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",b));let Q=P.source,at=d.get(Q);at===void 0&&(at={},d.set(Q,at));let et=I(P);if(et!==z.__cacheKey){at[et]===void 0&&(at[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[et].usedTimes++;let Ht=at[z.__cacheKey];Ht!==void 0&&(at[z.__cacheKey].usedTimes--,Ht.usedTimes===0&&T(P)),z.__cacheKey=et,z.__webglTexture=at[et].texture}return H}function zt(z,P,H){return Math.floor(Math.floor(z/H)/P)}function ot(z,P,H,Q){let et=z.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,H,Q,P.data);else{et.sort((mt,At)=>mt.start-At.start);let Ht=0;for(let mt=1;mt<et.length;mt++){let At=et[Ht],Jt=et[mt],$=At.start+At.count,nt=zt(Jt.start,P.width,4),Rt=zt(At.start,P.width,4);Jt.start<=$+1&&nt===Rt&&zt(Jt.start+Jt.count-1,P.width,4)===nt?At.count=Math.max(At.count,Jt.start+Jt.count-At.start):(++Ht,et[Ht]=Jt)}et.length=Ht+1;let vt=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let mt=0,At=et.length;mt<At;mt++){let Jt=et[mt],$=Math.floor(Jt.start/4),nt=Math.ceil(Jt.count/4),Rt=$%P.width,G=Math.floor($/P.width),ct=nt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Rt,G,ct,gt,H,Q,P.data)}z.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function q(z,P,H){let Q=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Q=n.TEXTURE_3D);let at=St(z,P),et=P.source;e.bindTexture(Q,z.__webglTexture,n.TEXTURE0+H);let Ht=i.get(et);if(et.version!==Ht.__version||at===!0){e.activeTexture(n.TEXTURE0+H);let vt=be.getPrimaries(be.workingColorSpace),Ut=P.colorSpace===Xi?null:be.getPrimaries(P.colorSpace),Nt=P.colorSpace===Xi||vt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let mt=g(P.image,!1,s.maxTextureSize);mt=qt(P,mt);let At=r.convert(P.format,P.colorSpace),Jt=r.convert(P.type),$=v(P.internalFormat,At,Jt,P.colorSpace,P.isVideoTexture);ft(Q,P);let nt,Rt=P.mipmaps,G=P.isVideoTexture!==!0,ct=Ht.__version===void 0||at===!0,gt=et.dataReady,Tt=E(P,mt);if(P.isDepthTexture)$=M(P.format===ea,P.type),ct&&(G?e.texStorage2D(n.TEXTURE_2D,1,$,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,$,mt.width,mt.height,0,At,Jt,null));else if(P.isDataTexture)if(Rt.length>0){G&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,$,Rt[0].width,Rt[0].height);for(let pt=0,st=Rt.length;pt<st;pt++)nt=Rt[pt],G?gt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,At,Jt,nt.data):e.texImage2D(n.TEXTURE_2D,pt,$,nt.width,nt.height,0,At,Jt,nt.data);P.generateMipmaps=!1}else G?(ct&&e.texStorage2D(n.TEXTURE_2D,Tt,$,mt.width,mt.height),gt&&ot(P,mt,At,Jt)):e.texImage2D(n.TEXTURE_2D,0,$,mt.width,mt.height,0,At,Jt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){G&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,$,Rt[0].width,Rt[0].height,mt.depth);for(let pt=0,st=Rt.length;pt<st;pt++)if(nt=Rt[pt],P.format!==Tn)if(At!==null)if(G){if(gt)if(P.layerUpdates.size>0){let bt=zu(nt.width,nt.height,P.format,P.type);for(let Qt of P.layerUpdates){let _e=nt.data.subarray(Qt*bt/nt.data.BYTES_PER_ELEMENT,(Qt+1)*bt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Qt,nt.width,nt.height,1,At,_e)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,mt.depth,At,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,$,nt.width,nt.height,mt.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,mt.depth,At,Jt,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,$,nt.width,nt.height,mt.depth,0,At,Jt,nt.data)}else{G&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,$,Rt[0].width,Rt[0].height);for(let pt=0,st=Rt.length;pt<st;pt++)nt=Rt[pt],P.format!==Tn?At!==null?G?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,At,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,$,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?gt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,nt.width,nt.height,At,Jt,nt.data):e.texImage2D(n.TEXTURE_2D,pt,$,nt.width,nt.height,0,At,Jt,nt.data)}else if(P.isDataArrayTexture)if(G){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,$,mt.width,mt.height,mt.depth),gt)if(P.layerUpdates.size>0){let pt=zu(mt.width,mt.height,P.format,P.type);for(let st of P.layerUpdates){let bt=mt.data.subarray(st*pt/mt.data.BYTES_PER_ELEMENT,(st+1)*pt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,mt.width,mt.height,1,At,Jt,bt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Jt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$,mt.width,mt.height,mt.depth,0,At,Jt,mt.data);else if(P.isData3DTexture)G?(ct&&e.texStorage3D(n.TEXTURE_3D,Tt,$,mt.width,mt.height,mt.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Jt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,$,mt.width,mt.height,mt.depth,0,At,Jt,mt.data);else if(P.isFramebufferTexture){if(ct)if(G)e.texStorage2D(n.TEXTURE_2D,Tt,$,mt.width,mt.height);else{let pt=mt.width,st=mt.height;for(let bt=0;bt<Tt;bt++)e.texImage2D(n.TEXTURE_2D,bt,$,pt,st,0,At,Jt,null),pt>>=1,st>>=1}}else if(Rt.length>0){if(G&&ct){let pt=Vt(Rt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,$,pt.width,pt.height)}for(let pt=0,st=Rt.length;pt<st;pt++)nt=Rt[pt],G?gt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,At,Jt,nt):e.texImage2D(n.TEXTURE_2D,pt,$,At,Jt,nt);P.generateMipmaps=!1}else if(G){if(ct){let pt=Vt(mt);e.texStorage2D(n.TEXTURE_2D,Tt,$,pt.width,pt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Jt,mt)}else e.texImage2D(n.TEXTURE_2D,0,$,At,Jt,mt);x(P)&&m(Q),Ht.__version=et.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function K(z,P,H){if(P.image.length!==6)return;let Q=St(z,P),at=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+H);let et=i.get(at);if(at.version!==et.__version||Q===!0){e.activeTexture(n.TEXTURE0+H);let Ht=be.getPrimaries(be.workingColorSpace),vt=P.colorSpace===Xi?null:be.getPrimaries(P.colorSpace),Ut=P.colorSpace===Xi||Ht===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Nt=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,At=[];for(let st=0;st<6;st++)!Nt&&!mt?At[st]=g(P.image[st],!0,s.maxCubemapSize):At[st]=mt?P.image[st].image:P.image[st],At[st]=qt(P,At[st]);let Jt=At[0],$=r.convert(P.format,P.colorSpace),nt=r.convert(P.type),Rt=v(P.internalFormat,$,nt,P.colorSpace),G=P.isVideoTexture!==!0,ct=et.__version===void 0||Q===!0,gt=at.dataReady,Tt=E(P,Jt);ft(n.TEXTURE_CUBE_MAP,P);let pt;if(Nt){G&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Rt,Jt.width,Jt.height);for(let st=0;st<6;st++){pt=At[st].mipmaps;for(let bt=0;bt<pt.length;bt++){let Qt=pt[bt];P.format!==Tn?$!==null?G?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,Qt.width,Qt.height,$,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Rt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,Qt.width,Qt.height,$,nt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Rt,Qt.width,Qt.height,0,$,nt,Qt.data)}}}else{if(pt=P.mipmaps,G&&ct){pt.length>0&&Tt++;let st=Vt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Rt,st.width,st.height)}for(let st=0;st<6;st++)if(mt){G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,At[st].width,At[st].height,$,nt,At[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Rt,At[st].width,At[st].height,0,$,nt,At[st].data);for(let bt=0;bt<pt.length;bt++){let _e=pt[bt].image[st].image;G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,_e.width,_e.height,$,nt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Rt,_e.width,_e.height,0,$,nt,_e.data)}}else{G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,$,nt,At[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Rt,$,nt,At[st]);for(let bt=0;bt<pt.length;bt++){let Qt=pt[bt];G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,$,nt,Qt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Rt,$,nt,Qt.image[st])}}}x(P)&&m(n.TEXTURE_CUBE_MAP),et.__version=at.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function it(z,P,H,Q,at,et){let Ht=r.convert(H.format,H.colorSpace),vt=r.convert(H.type),Ut=v(H.internalFormat,Ht,vt,H.colorSpace),Nt=i.get(P),mt=i.get(H);if(mt.__renderTarget=P,!Nt.__hasExternalTextures){let At=Math.max(1,P.width>>et),Jt=Math.max(1,P.height>>et);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,et,Ut,At,Jt,P.depth,0,Ht,vt,null):e.texImage2D(at,et,Ut,At,Jt,0,Ht,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),ut(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,at,mt.__webglTexture,0,Z(P)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,at,mt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(z,P,H){if(n.bindRenderbuffer(n.RENDERBUFFER,z),P.depthBuffer){let Q=P.depthTexture,at=Q&&Q.isDepthTexture?Q.type:null,et=M(P.stencilBuffer,at),Ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=Z(P);ut(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,et,P.width,P.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,et,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,et,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,z)}else{let Q=P.textures;for(let at=0;at<Q.length;at++){let et=Q[at],Ht=r.convert(et.format,et.colorSpace),vt=r.convert(et.type),Ut=v(et.internalFormat,Ht,vt,et.colorSpace),Nt=Z(P);H&&ut(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Ut,P.width,P.height):ut(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(z,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(P.depthTexture);Q.__renderTarget=P,(!Q.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),k(P.depthTexture,0);let at=Q.__webglTexture,et=Z(P);if(P.depthTexture.format===Or)ut(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(P.depthTexture.format===ea)ut(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function _t(z){let P=i.get(z),H=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let Q=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Q){let at=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Q.removeEventListener("dispose",at)};Q.addEventListener("dispose",at),P.__depthDisposeCallback=at}P.__boundDepthTexture=Q}if(z.depthTexture&&!P.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Q=z.texture.mipmaps;Q&&Q.length>0?rt(P.__webglFramebuffer[0],z):rt(P.__webglFramebuffer,z)}else if(H){P.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Q]),P.__webglDepthbuffer[Q]===void 0)P.__webglDepthbuffer[Q]=n.createRenderbuffer(),lt(P.__webglDepthbuffer[Q],z,!1);else{let at=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=P.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}else{let Q=z.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),lt(P.__webglDepthbuffer,z,!1);else{let at=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(z,P,H){let Q=i.get(z);P!==void 0&&it(Q.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&_t(z)}function B(z){let P=z.texture,H=i.get(z),Q=i.get(P);z.addEventListener("dispose",y);let at=z.textures,et=z.isWebGLCubeRenderTarget===!0,Ht=at.length>1;if(Ht||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=P.version,a.memory.textures++),et){H.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(P.mipmaps&&P.mipmaps.length>0){H.__webglFramebuffer[vt]=[];for(let Ut=0;Ut<P.mipmaps.length;Ut++)H.__webglFramebuffer[vt][Ut]=n.createFramebuffer()}else H.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){H.__webglFramebuffer=[];for(let vt=0;vt<P.mipmaps.length;vt++)H.__webglFramebuffer[vt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let vt=0,Ut=at.length;vt<Ut;vt++){let Nt=i.get(at[vt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(z.samples>0&&ut(z)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){let Ut=at[vt];H.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[vt]);let Nt=r.convert(Ut.format,Ut.colorSpace),mt=r.convert(Ut.type),At=v(Ut.internalFormat,Nt,mt,Ut.colorSpace,z.isXRRenderTarget===!0),Jt=Z(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,At,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,H.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ft(n.TEXTURE_CUBE_MAP,P);for(let vt=0;vt<6;vt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)it(H.__webglFramebuffer[vt][Ut],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut);else it(H.__webglFramebuffer[vt],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);x(P)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let vt=0,Ut=at.length;vt<Ut;vt++){let Nt=at[vt],mt=i.get(Nt),At=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(At=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,mt.__webglTexture),ft(At,Nt),it(H.__webglFramebuffer,z,Nt,n.COLOR_ATTACHMENT0+vt,At,0),x(Nt)&&m(At)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(vt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),ft(vt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)it(H.__webglFramebuffer[Ut],z,P,n.COLOR_ATTACHMENT0,vt,Ut);else it(H.__webglFramebuffer,z,P,n.COLOR_ATTACHMENT0,vt,0);x(P)&&m(vt),e.unbindTexture()}z.depthBuffer&&_t(z)}function Ot(z){let P=z.textures;for(let H=0,Q=P.length;H<Q;H++){let at=P[H];if(x(at)){let et=_(z),Ht=i.get(at).__webglTexture;e.bindTexture(et,Ht),m(et),e.unbindTexture()}}}let Lt=[],Gt=[];function Ct(z){if(z.samples>0){if(ut(z)===!1){let P=z.textures,H=z.width,Q=z.height,at=n.COLOR_BUFFER_BIT,et=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(z),vt=P.length>1;if(vt)for(let Nt=0;Nt<P.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Ut=z.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Nt=0;Nt<P.length;Nt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Nt]);let mt=i.get(P[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,at,n.NEAREST),c===!0&&(Lt.length=0,Gt.length=0,Lt.push(n.COLOR_ATTACHMENT0+Nt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Lt.push(et),Gt.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let Nt=0;Nt<P.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Nt]);let mt=i.get(P[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let P=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Z(z){return Math.min(s.maxSamples,z.samples)}function ut(z){let P=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function dt(z){let P=a.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function qt(z,P){let H=z.colorSpace,Q=z.format,at=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||H!==Vi&&H!==Xi&&(be.getTransfer(H)===Ce?(Q!==Tn||at!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),P}function Vt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=L,this.setTexture3D=R,this.setTextureCube=F,this.rebindTextures=yt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ut}function B_(n,t){function e(i,s=Xi){let r,a=be.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bu)return n.BYTE;if(i===wu)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Jl)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Eu)return n.RGB;if(i===Tn)return n.RGBA;if(i===Or)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===Mi)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===io||i===so||i===ro||i===ao)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===ac||i===oc||i===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===yc||i===vc||i===_c||i===Mc||i===bc||i===wc||i===Sc||i===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Ec||i===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:O_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",x=new ju,m={},_=e.getContextAttributes(),v=null,M=null,E=[],b=[],y=new $t,A=null,T=new ln;T.viewport=new me;let S=new ln;S.viewport=new me;let w=[T,S],C=new Ol,D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=E[q];return K===void 0&&(K=new Xr,E[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=E[q];return K===void 0&&(K=new Xr,E[q]=K),K.getGripSpace()},this.getHand=function(q){let K=E[q];return K===void 0&&(K=new Xr,E[q]=K),K.getHandSpace()};function k(q){let K=b.indexOf(q.inputSource);if(K===-1)return;let it=E[K];it!==void 0&&(it.update(q.inputSource,q.frame,l||a),it.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let q=0;q<E.length;q++){let K=b[q];K!==null&&(b[q]=null,E[q].disconnect(K))}D=null,I=null,x.reset();for(let q in m)delete m[q];t.setRenderTarget(v),f=null,d=null,u=null,s=null,M=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,lt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?ea:Or,lt=_.stencil?ta:ps);let _t={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new jn(d.textureWidth,d.textureHeight,{format:Tn,type:oi,depthTexture:new Ya(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(q){for(let K=0;K<q.removed.length;K++){let it=q.removed[K],lt=b.indexOf(it);lt>=0&&(b[lt]=null,E[lt].disconnect(it))}for(let K=0;K<q.added.length;K++){let it=q.added[K],lt=b.indexOf(it);if(lt===-1){for(let _t=0;_t<E.length;_t++)if(_t>=b.length){b.push(it),lt=_t;break}else if(b[_t]===null){b[_t]=it,lt=_t;break}if(lt===-1)break}let rt=E[lt];rt&&rt.connect(it)}}let F=new V,O=new V;function N(q,K,it){F.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(it.matrixWorld);let lt=F.distanceTo(O),rt=K.projectionMatrix.elements,_t=it.projectionMatrix.elements,yt=rt[14]/(rt[10]-1),B=rt[14]/(rt[10]+1),Ot=(rt[9]+1)/rt[5],Lt=(rt[9]-1)/rt[5],Gt=(rt[8]-1)/rt[0],Ct=(_t[8]+1)/_t[0],Z=yt*Gt,ut=yt*Ct,dt=lt/(-Gt+Ct),qt=dt*-Gt;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),rt[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Vt=yt+dt,z=B+dt,P=Z-qt,H=ut+(lt-qt),Q=Ot*B/z*Vt,at=Lt*B/z*Vt;q.projectionMatrix.makePerspective(P,H,Q,at,Vt,z),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,it=q.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(it=x.depthFar)),C.near=S.near=T.near=K,C.far=S.far=T.far=it,(D!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,I=C.far),C.layers.mask=q.layers.mask|6,T.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let lt=q.parent,rt=C.cameras;j(C,lt);for(let _t=0;_t<rt.length;_t++)j(rt[_t],lt);rt.length===2?N(C,T,S):C.projectionMatrix.copy(T.projectionMatrix),ft(q,C,lt)};function ft(q,K,it){it===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let St=null;function zt(q,K){if(h=K.getViewerPose(l||a),p=K,h!==null){let it=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;it.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let B=0;B<it.length;B++){let Ot=it[B],Lt=null;if(f!==null)Lt=f.getViewport(Ot);else{let Ct=u.getViewSubImage(d,Ot);Lt=Ct.viewport,B===0&&(t.setRenderTargetTextures(M,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(M))}let Gt=w[B];Gt===void 0&&(Gt=new ln,Gt.layers.enable(B),Gt.viewport=new me,w[B]=Gt),Gt.matrix.fromArray(Ot.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ot.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),B===0&&(C.matrix.copy(Gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(Gt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let B=u.getDepthInformation(it[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(rt&&rt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let B=0;B<it.length;B++){let Ot=it[B].camera;if(Ot){let Lt=m[Ot];Lt||(Lt=new Za,m[Ot]=Lt);let Gt=u.getCameraImage(Ot);Lt.sourceTexture=Gt}}}}for(let it=0;it<E.length;it++){let lt=b[it],rt=E[it];lt!==null&&rt!==void 0&&rt.update(lt,K,l||a)}St&&St(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),p=null}let ot=new pm;ot.setAnimationLoop(zt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}},Xs=new ue,G_=new Yt;function H_(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Du(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,_,v):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===$e&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===$e&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(x.envMap.value=v,Xs.copy(M),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),x.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Xs)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,_,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let M=v.program;i.uniformBlockBinding(_,M)}function l(_,v){let M=s[_.id];M===void 0&&(p(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",x));let E=v.program;i.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){let v=u();_.__bindingPointIndex=v;let M=n.createBuffer(),E=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let A=Array.isArray(M[b])?M[b]:[M[b]];for(let T=0,S=A.length;T<S;T++){let w=A[T];if(f(w,b,T,E)===!0){let C=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],I=0;for(let k=0;k<D.length;k++){let L=D[k],R=g(L);typeof L=="number"||typeof L=="boolean"?(w.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,C+I,w.__data)):L.isMatrix3?(w.__data[0]=L.elements[0],w.__data[1]=L.elements[1],w.__data[2]=L.elements[2],w.__data[3]=0,w.__data[4]=L.elements[3],w.__data[5]=L.elements[4],w.__data[6]=L.elements[5],w.__data[7]=0,w.__data[8]=L.elements[6],w.__data[9]=L.elements[7],w.__data[10]=L.elements[8],w.__data[11]=0):(L.toArray(w.__data,I),I+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,M,E){let b=_.value,y=v+"_"+M;if(E[y]===void 0)return typeof b=="number"||typeof b=="boolean"?E[y]=b:E[y]=b.clone(),!0;{let A=E[y];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[y]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(_){let v=_.uniforms,M=0,E=16;for(let y=0,A=v.length;y<A;y++){let T=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,w=T.length;S<w;S++){let C=T[S],D=Array.isArray(C.value)?C.value:[C.value];for(let I=0,k=D.length;I<k;I++){let L=D[I],R=g(L),F=M%E,O=F%R.boundary,N=F+O;M+=O,N!==0&&E-N<R.storage&&(M+=E-N),C.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=R.storage}}}let b=M%E;return b>0&&(M+=E-b),_.__size=M,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var kc=class{constructor(t={}){let{canvas:e=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=We;let b=0,y=0,A=null,T=-1,S=null,w=new me,C=new me,D=null,I=new Wt(0),k=0,L=e.width,R=e.height,F=1,O=null,N=null,j=new me(0,0,L,R),ft=new me(0,0,L,R),St=!1,zt=new jr,ot=!1,q=!1,K=new Yt,it=new V,lt=new me,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function yt(){return A===null?F:1}let B=i;function Ot(U,X){return e.getContext(U,X)}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let X="webgl2";if(B=Ot(X,U),B===null)throw Ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Lt,Gt,Ct,Z,ut,dt,qt,Vt,z,P,H,Q,at,et,Ht,vt,Ut,Nt,mt,At,Jt,$,nt,Rt;function G(){Lt=new l2(B),Lt.init(),$=new B_(B,Lt),Gt=new e2(B,Lt,t,$),Ct=new z_(B,Lt),Gt.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),Z=new u2(B),ut=new S_,dt=new N_(B,Lt,Ct,ut,Gt,$,Z),qt=new i2(M),Vt=new o2(M),z=new xx(B),nt=new Jv(B,z),P=new c2(B,z,Z,nt),H=new d2(B,P,z,Z),mt=new f2(B,Gt,dt),vt=new n2(ut),Q=new w_(M,qt,Vt,Lt,Gt,nt,vt),at=new H_(M,ut),et=new A_,Ht=new L_(Lt),Nt=new Kv(M,qt,Vt,Ct,H,f,c),Ut=new U_(M,H,Gt),Rt=new W_(B,Z,Gt,Ct),At=new t2(B,Lt,Z),Jt=new h2(B,Lt,Z),Z.programs=Q.programs,M.capabilities=Gt,M.extensions=Lt,M.properties=ut,M.renderLists=et,M.shadowMap=Ut,M.state=Ct,M.info=Z}G();let ct=new Qu(M,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=Lt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Lt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(U){U!==void 0&&(F=U,this.setSize(L,R,!1))},this.getSize=function(U){return U.set(L,R)},this.setSize=function(U,X,J=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=U,R=X,e.width=Math.floor(U*F),e.height=Math.floor(X*F),J===!0&&(e.style.width=U+"px",e.style.height=X+"px"),this.setViewport(0,0,U,X)},this.getDrawingBufferSize=function(U){return U.set(L*F,R*F).floor()},this.setDrawingBufferSize=function(U,X,J){L=U,R=X,F=J,e.width=Math.floor(U*J),e.height=Math.floor(X*J),this.setViewport(0,0,U,X)},this.getCurrentViewport=function(U){return U.copy(w)},this.getViewport=function(U){return U.copy(j)},this.setViewport=function(U,X,J,tt){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,X,J,tt),Ct.viewport(w.copy(j).multiplyScalar(F).round())},this.getScissor=function(U){return U.copy(ft)},this.setScissor=function(U,X,J,tt){U.isVector4?ft.set(U.x,U.y,U.z,U.w):ft.set(U,X,J,tt),Ct.scissor(C.copy(ft).multiplyScalar(F).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(U){Ct.setScissorTest(St=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){N=U},this.getClearColor=function(U){return U.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(U=!0,X=!0,J=!0){let tt=0;if(U){let Y=!1;if(A!==null){let xt=A.texture.format;Y=xt===sc||xt===ic||xt===nc}if(Y){let xt=A.texture.type,Pt=xt===oi||xt===ps||xt===Jr||xt===ta||xt===tc||xt===ec,Xt=Nt.getClearColor(),kt=Nt.getClearAlpha(),ee=Xt.r,ne=Xt.g,Kt=Xt.b;Pt?(p[0]=ee,p[1]=ne,p[2]=Kt,p[3]=kt,B.clearBufferuiv(B.COLOR,0,p)):(g[0]=ee,g[1]=ne,g[2]=Kt,g[3]=kt,B.clearBufferiv(B.COLOR,0,g))}else tt|=B.COLOR_BUFFER_BIT}X&&(tt|=B.DEPTH_BUFFER_BIT),J&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt.dispose(),et.dispose(),Ht.dispose(),ut.dispose(),qt.dispose(),Vt.dispose(),H.dispose(),nt.dispose(),Rt.dispose(),Q.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Pn),ct.removeEventListener("sessionend",vr),pi.stop()};function gt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=Z.autoReset,X=Ut.enabled,J=Ut.autoUpdate,tt=Ut.needsUpdate,Y=Ut.type;G(),Z.autoReset=U,Ut.enabled=X,Ut.autoUpdate=J,Ut.needsUpdate=tt,Ut.type=Y}function pt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function st(U){let X=U.target;X.removeEventListener("dispose",st),bt(X)}function bt(U){Qt(U),ut.remove(U)}function Qt(U){let X=ut.get(U).programs;X!==void 0&&(X.forEach(function(J){Q.releaseProgram(J)}),U.isShaderMaterial&&Q.releaseShaderCache(U))}this.renderBufferDirect=function(U,X,J,tt,Y,xt){X===null&&(X=rt);let Pt=Y.isMesh&&Y.matrixWorld.determinant()<0,Xt=Xn(U,X,J,tt,Y);Ct.setMaterial(tt,Pt);let kt=J.index,ee=1;if(tt.wireframe===!0){if(kt=P.getWireframeAttribute(J),kt===void 0)return;ee=2}let ne=J.drawRange,Kt=J.attributes.position,pe=ne.start*ee,Ie=(ne.start+ne.count)*ee;xt!==null&&(pe=Math.max(pe,xt.start*ee),Ie=Math.min(Ie,(xt.start+xt.count)*ee)),kt!==null?(pe=Math.max(pe,0),Ie=Math.min(Ie,kt.count)):Kt!=null&&(pe=Math.max(pe,0),Ie=Math.min(Ie,Kt.count));let He=Ie-pe;if(He<0||He===1/0)return;nt.setup(Y,tt,Xt,J,kt);let Ne,Le=At;if(kt!==null&&(Ne=z.get(kt),Le=Jt,Le.setIndex(Ne)),Y.isMesh)tt.wireframe===!0?(Ct.setLineWidth(tt.wireframeLinewidth*yt()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(Y.isLine){let te=tt.linewidth;te===void 0&&(te=1),Ct.setLineWidth(te*yt()),Y.isLineSegments?Le.setMode(B.LINES):Y.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else Y.isPoints?Le.setMode(B.POINTS):Y.isSprite&&Le.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Le.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let te=Y._multiDrawStarts,Ve=Y._multiDrawCounts,Te=Y._multiDrawCount,In=kt?z.get(kt).bytesPerElement:1,_r=ut.get(tt).currentProgram.getUniforms();for(let Ln=0;Ln<Te;Ln++)_r.setValue(B,"_gl_DrawID",Ln),Le.render(te[Ln]/In,Ve[Ln])}else if(Y.isInstancedMesh)Le.renderInstances(pe,He,Y.count);else if(J.isInstancedBufferGeometry){let te=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ve=Math.min(J.instanceCount,te);Le.renderInstances(pe,He,Ve)}else Le.render(pe,He)};function _e(U,X,J){U.transparent===!0&&U.side===Oe&&U.forceSinglePass===!1?(U.side=$e,U.needsUpdate=!0,Fe(U,X,J),U.side=Oi,U.needsUpdate=!0,Fe(U,X,J),U.side=Oe):Fe(U,X,J)}this.compile=function(U,X,J=null){J===null&&(J=U),m=Ht.get(J),m.init(X),v.push(m),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),U!==J&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let tt=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let Xt=xt[Pt];_e(Xt,J,Y),tt.add(Xt)}else _e(xt,J,Y),tt.add(xt)}),m=v.pop(),tt},this.compileAsync=function(U,X,J=null){let tt=this.compile(U,X,J);return new Promise(Y=>{function xt(){if(tt.forEach(function(Pt){ut.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){Y(U);return}setTimeout(xt,10)}Lt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let we=null;function Wn(U){we&&we(U)}function Pn(){pi.stop()}function vr(){pi.start()}let pi=new pm;pi.setAnimationLoop(Wn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(U){we=U,ct.setAnimationLoop(U),U===null?pi.stop():pi.start()},ct.addEventListener("sessionstart",Pn),ct.addEventListener("sessionend",vr),this.render=function(U,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,X,A),m=Ht.get(U,v.length),m.init(X),v.push(m),K.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),zt.setFromProjectionMatrix(K,ai,X.reversedDepth),q=this.localClippingEnabled,ot=vt.init(this.clippingPlanes,q),x=et.get(U,_.length),x.init(),_.push(x),ct.enabled===!0&&ct.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&_a(xt,X,-1/0,M.sortObjects)}_a(U,X,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(O,N),_t=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,_t&&Nt.addToRenderList(x,U),this.info.render.frame++,ot===!0&&vt.beginShadows();let J=m.state.shadowsArray;Ut.render(J,U,X),ot===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=x.opaque,Y=x.transmissive;if(m.setupLights(),X.isArrayCamera){let xt=X.cameras;if(Y.length>0)for(let Pt=0,Xt=xt.length;Pt<Xt;Pt++){let kt=xt[Pt];Me(tt,Y,U,kt)}_t&&Nt.render(U);for(let Pt=0,Xt=xt.length;Pt<Xt;Pt++){let kt=xt[Pt];Ma(x,U,kt,kt.viewport)}}else Y.length>0&&Me(tt,Y,U,X),_t&&Nt.render(U),Ma(x,U,X);A!==null&&y===0&&(dt.updateMultisampleRenderTarget(A),dt.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(M,U,X),nt.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],ot===!0&&vt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function _a(U,X,J,tt){if(U.visible===!1)return;if(U.layers.test(X.layers)){if(U.isGroup)J=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(X);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||zt.intersectsSprite(U)){tt&&lt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(K);let Pt=H.update(U),Xt=U.material;Xt.visible&&x.push(U,Pt,Xt,J,lt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||zt.intersectsObject(U))){let Pt=H.update(U),Xt=U.material;if(tt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),lt.copy(U.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),lt.copy(Pt.boundingSphere.center)),lt.applyMatrix4(U.matrixWorld).applyMatrix4(K)),Array.isArray(Xt)){let kt=Pt.groups;for(let ee=0,ne=kt.length;ee<ne;ee++){let Kt=kt[ee],pe=Xt[Kt.materialIndex];pe&&pe.visible&&x.push(U,Pt,pe,J,lt.z,Kt)}}else Xt.visible&&x.push(U,Pt,Xt,J,lt.z,null)}}let xt=U.children;for(let Pt=0,Xt=xt.length;Pt<Xt;Pt++)_a(xt[Pt],X,J,tt)}function Ma(U,X,J,tt){let Y=U.opaque,xt=U.transmissive,Pt=U.transparent;m.setupLightsView(J),ot===!0&&vt.setGlobalState(M.clippingPlanes,J),tt&&Ct.viewport(w.copy(tt)),Y.length>0&&Se(Y,X,J),xt.length>0&&Se(xt,X,J),Pt.length>0&&Se(Pt,X,J),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Me(U,X,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new jn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?ms:oi,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let xt=m.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||w;xt.setSize(Pt.z*M.transmissionResolutionScale,Pt.w*M.transmissionResolutionScale);let Xt=M.getRenderTarget(),kt=M.getActiveCubeFace(),ee=M.getActiveMipmapLevel();M.setRenderTarget(xt),M.getClearColor(I),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),_t&&Nt.render(J);let ne=M.toneMapping;M.toneMapping=qi;let Kt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),ot===!0&&vt.setGlobalState(M.clippingPlanes,tt),Se(U,J,tt),dt.updateMultisampleRenderTarget(xt),dt.updateRenderTargetMipmap(xt),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ie=0,He=X.length;Ie<He;Ie++){let Ne=X[Ie],Le=Ne.object,te=Ne.geometry,Ve=Ne.material,Te=Ne.group;if(Ve.side===Oe&&Le.layers.test(tt.layers)){let In=Ve.side;Ve.side=$e,Ve.needsUpdate=!0,qn(Le,J,tt,te,Ve,Te),Ve.side=In,Ve.needsUpdate=!0,pe=!0}}pe===!0&&(dt.updateMultisampleRenderTarget(xt),dt.updateRenderTargetMipmap(xt))}M.setRenderTarget(Xt,kt,ee),M.setClearColor(I,k),Kt!==void 0&&(tt.viewport=Kt),M.toneMapping=ne}function Se(U,X,J){let tt=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,xt=U.length;Y<xt;Y++){let Pt=U[Y],Xt=Pt.object,kt=Pt.geometry,ee=Pt.group,ne=Pt.material;ne.allowOverride===!0&&tt!==null&&(ne=tt),Xt.layers.test(J.layers)&&qn(Xt,X,J,kt,ne,ee)}}function qn(U,X,J,tt,Y,xt){U.onBeforeRender(M,X,J,tt,Y,xt),U.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(M,X,J,tt,U,xt),Y.transparent===!0&&Y.side===Oe&&Y.forceSinglePass===!1?(Y.side=$e,Y.needsUpdate=!0,M.renderBufferDirect(J,X,tt,Y,U,xt),Y.side=Oi,Y.needsUpdate=!0,M.renderBufferDirect(J,X,tt,Y,U,xt),Y.side=Oe):M.renderBufferDirect(J,X,tt,Y,U,xt),U.onAfterRender(M,X,J,tt,Y,xt)}function Fe(U,X,J){X.isScene!==!0&&(X=rt);let tt=ut.get(U),Y=m.state.lights,xt=m.state.shadowsArray,Pt=Y.state.version,Xt=Q.getParameters(U,Y.state,xt,X,J),kt=Q.getProgramCacheKey(Xt),ee=tt.programs;tt.environment=U.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(U.isMeshStandardMaterial?Vt:qt).get(U.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&U.envMap===null?X.environmentRotation:U.envMapRotation,ee===void 0&&(U.addEventListener("dispose",st),ee=new Map,tt.programs=ee);let ne=ee.get(kt);if(ne!==void 0){if(tt.currentProgram===ne&&tt.lightsStateVersion===Pt)return un(U,Xt),ne}else Xt.uniforms=Q.getUniforms(U),U.onBeforeCompile(Xt,M),ne=Q.acquireProgram(Xt,kt),ee.set(kt,ne),tt.uniforms=Xt.uniforms;let Kt=tt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Kt.clippingPlanes=vt.uniform),un(U,Xt),tt.needsLights=wa(U),tt.lightsStateVersion=Pt,tt.needsLights&&(Kt.ambientLightColor.value=Y.state.ambient,Kt.lightProbe.value=Y.state.probe,Kt.directionalLights.value=Y.state.directional,Kt.directionalLightShadows.value=Y.state.directionalShadow,Kt.spotLights.value=Y.state.spot,Kt.spotLightShadows.value=Y.state.spotShadow,Kt.rectAreaLights.value=Y.state.rectArea,Kt.ltc_1.value=Y.state.rectAreaLTC1,Kt.ltc_2.value=Y.state.rectAreaLTC2,Kt.pointLights.value=Y.state.point,Kt.pointLightShadows.value=Y.state.pointShadow,Kt.hemisphereLights.value=Y.state.hemi,Kt.directionalShadowMap.value=Y.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Kt.spotShadowMap.value=Y.state.spotShadowMap,Kt.spotLightMatrix.value=Y.state.spotLightMatrix,Kt.spotLightMap.value=Y.state.spotLightMap,Kt.pointShadowMap.value=Y.state.pointShadowMap,Kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=ne,tt.uniformsList=null,ne}function bn(U){if(U.uniformsList===null){let X=U.currentProgram.getUniforms();U.uniformsList=sa.seqWithValue(X.seq,U.uniforms)}return U.uniformsList}function un(U,X){let J=ut.get(U);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Xn(U,X,J,tt,Y){X.isScene!==!0&&(X=rt),dt.resetTextureUnits();let xt=X.fog,Pt=tt.isMeshStandardMaterial?X.environment:null,Xt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vi,kt=(tt.isMeshStandardMaterial?Vt:qt).get(tt.envMap||Pt),ee=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ne=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Kt=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,Ie=!!J.morphAttributes.color,He=qi;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(He=M.toneMapping);let Ne=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Le=Ne!==void 0?Ne.length:0,te=ut.get(tt),Ve=m.state.lights;if(ot===!0&&(q===!0||U!==S)){let wn=U===S&&tt.id===T;vt.setState(tt,U,wn)}let Te=!1;tt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ve.state.version||te.outputColorSpace!==Xt||Y.isBatchedMesh&&te.batching===!1||!Y.isBatchedMesh&&te.batching===!0||Y.isBatchedMesh&&te.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&te.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&te.instancing===!1||!Y.isInstancedMesh&&te.instancing===!0||Y.isSkinnedMesh&&te.skinning===!1||!Y.isSkinnedMesh&&te.skinning===!0||Y.isInstancedMesh&&te.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&te.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&te.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&te.instancingMorph===!1&&Y.morphTexture!==null||te.envMap!==kt||tt.fog===!0&&te.fog!==xt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==vt.numPlanes||te.numIntersection!==vt.numIntersection)||te.vertexAlphas!==ee||te.vertexTangents!==ne||te.morphTargets!==Kt||te.morphNormals!==pe||te.morphColors!==Ie||te.toneMapping!==He||te.morphTargetsCount!==Le)&&(Te=!0):(Te=!0,te.__version=tt.version);let In=te.currentProgram;Te===!0&&(In=Fe(tt,X,Y));let _r=!1,Ln=!1,Sa=!1,Ge=In.getUniforms(),Yn=te.uniforms;if(Ct.useProgram(In.program)&&(_r=!0,Ln=!0,Sa=!0),tt.id!==T&&(T=tt.id,Ln=!0),_r||S!==U){Ct.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ge.setValue(B,"projectionMatrix",U.projectionMatrix),Ge.setValue(B,"viewMatrix",U.matrixWorldInverse);let En=Ge.map.cameraPosition;En!==void 0&&En.setValue(B,it.setFromMatrixPosition(U.matrixWorld)),Gt.logarithmicDepthBuffer&&Ge.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ge.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),S!==U&&(S=U,Ln=!0,Sa=!0)}if(Y.isSkinnedMesh){Ge.setOptional(B,Y,"bindMatrix"),Ge.setOptional(B,Y,"bindMatrixInverse");let wn=Y.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ge.setValue(B,"boneTexture",wn.boneTexture,dt))}Y.isBatchedMesh&&(Ge.setOptional(B,Y,"batchingTexture"),Ge.setValue(B,"batchingTexture",Y._matricesTexture,dt),Ge.setOptional(B,Y,"batchingIdTexture"),Ge.setValue(B,"batchingIdTexture",Y._indirectTexture,dt),Ge.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ge.setValue(B,"batchingColorTexture",Y._colorsTexture,dt));let Zn=J.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&mt.update(Y,J,In),(Ln||te.receiveShadow!==Y.receiveShadow)&&(te.receiveShadow=Y.receiveShadow,Ge.setValue(B,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Yn.envMap.value=kt,Yn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(Yn.envMapIntensity.value=X.environmentIntensity),Ln&&(Ge.setValue(B,"toneMappingExposure",M.toneMappingExposure),te.needsLights&&ba(Yn,Sa),xt&&tt.fog===!0&&at.refreshFogUniforms(Yn,xt),at.refreshMaterialUniforms(Yn,tt,F,R,m.state.transmissionRenderTarget[U.id]),sa.upload(B,bn(te),Yn,dt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(sa.upload(B,bn(te),Yn,dt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ge.setValue(B,"center",Y.center),Ge.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(B,"normalMatrix",Y.normalMatrix),Ge.setValue(B,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let wn=tt.uniformsGroups;for(let En=0,Ph=wn.length;En<Ph;En++){let Ss=wn[En];Rt.update(Ss,In),Rt.bind(Ss,In)}}return In}function ba(U,X){U.ambientLightColor.needsUpdate=X,U.lightProbe.needsUpdate=X,U.directionalLights.needsUpdate=X,U.directionalLightShadows.needsUpdate=X,U.pointLights.needsUpdate=X,U.pointLightShadows.needsUpdate=X,U.spotLights.needsUpdate=X,U.spotLightShadows.needsUpdate=X,U.rectAreaLights.needsUpdate=X,U.hemisphereLights.needsUpdate=X}function wa(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,X,J){let tt=ut.get(U);tt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ut.get(U.texture).__webglTexture=X,ut.get(U.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:J,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,X){let J=ut.get(U);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};let dg=B.createFramebuffer();this.setRenderTarget=function(U,X=0,J=0){A=U,b=X,y=J;let tt=!0,Y=null,xt=!1,Pt=!1;if(U){let kt=ut.get(U);if(kt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(B.FRAMEBUFFER,null),tt=!1;else if(kt.__webglFramebuffer===void 0)dt.setupRenderTarget(U);else if(kt.__hasExternalTextures)dt.rebindTextures(U,ut.get(U.texture).__webglTexture,ut.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Kt=U.depthTexture;if(kt.__boundDepthTexture!==Kt){if(Kt!==null&&ut.has(Kt)&&(U.width!==Kt.image.width||U.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(U)}}let ee=U.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);let ne=ut.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?Y=ne[X][J]:Y=ne[X],xt=!0):U.samples>0&&dt.useMultisampledRTT(U)===!1?Y=ut.get(U).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[J]:Y=ne,w.copy(U.viewport),C.copy(U.scissor),D=U.scissorTest}else w.copy(j).multiplyScalar(F).floor(),C.copy(ft).multiplyScalar(F).floor(),D=St;if(J!==0&&(Y=dg),Ct.bindFramebuffer(B.FRAMEBUFFER,Y)&&tt&&Ct.drawBuffers(U,Y),Ct.viewport(w),Ct.scissor(C),Ct.setScissorTest(D),xt){let kt=ut.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,kt.__webglTexture,J)}else if(Pt){let kt=X;for(let ee=0;ee<U.textures.length;ee++){let ne=ut.get(U.textures[ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ee,ne.__webglTexture,J,kt)}}else if(U!==null&&J!==0){let kt=ut.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kt.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(U,X,J,tt,Y,xt,Pt,Xt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ut.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){Ct.bindFramebuffer(B.FRAMEBUFFER,kt);try{let ee=U.textures[Xt],ne=ee.format,Kt=ee.type;if(!Gt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=U.width-tt&&J>=0&&J<=U.height-Y&&(U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xt),B.readPixels(X,J,tt,Y,$.convert(ne),$.convert(Kt),xt))}finally{let ee=A!==null?ut.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(U,X,J,tt,Y,xt,Pt,Xt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ut.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt)if(X>=0&&X<=U.width-tt&&J>=0&&J<=U.height-Y){Ct.bindFramebuffer(B.FRAMEBUFFER,kt);let ee=U.textures[Xt],ne=ee.format,Kt=ee.type;if(!Gt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xt),B.readPixels(X,J,tt,Y,$.convert(ne),$.convert(Kt),0);let Ie=A!==null?ut.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,Ie);let He=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Op(B,He,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.deleteBuffer(pe),B.deleteSync(He),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,X=null,J=0){let tt=Math.pow(2,-J),Y=Math.floor(U.image.width*tt),xt=Math.floor(U.image.height*tt),Pt=X!==null?X.x:0,Xt=X!==null?X.y:0;dt.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Pt,Xt,Y,xt),Ct.unbindTexture()};let pg=B.createFramebuffer(),mg=B.createFramebuffer();this.copyTextureToTexture=function(U,X,J=null,tt=null,Y=0,xt=null){xt===null&&(Y!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Y,Y=0):xt=0);let Pt,Xt,kt,ee,ne,Kt,pe,Ie,He,Ne=U.isCompressedTexture?U.mipmaps[xt]:U.image;if(J!==null)Pt=J.max.x-J.min.x,Xt=J.max.y-J.min.y,kt=J.isBox3?J.max.z-J.min.z:1,ee=J.min.x,ne=J.min.y,Kt=J.isBox3?J.min.z:0;else{let Zn=Math.pow(2,-Y);Pt=Math.floor(Ne.width*Zn),Xt=Math.floor(Ne.height*Zn),U.isDataArrayTexture?kt=Ne.depth:U.isData3DTexture?kt=Math.floor(Ne.depth*Zn):kt=1,ee=0,ne=0,Kt=0}tt!==null?(pe=tt.x,Ie=tt.y,He=tt.z):(pe=0,Ie=0,He=0);let Le=$.convert(X.format),te=$.convert(X.type),Ve;X.isData3DTexture?(dt.setTexture3D(X,0),Ve=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(dt.setTexture2DArray(X,0),Ve=B.TEXTURE_2D_ARRAY):(dt.setTexture2D(X,0),Ve=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);let Te=B.getParameter(B.UNPACK_ROW_LENGTH),In=B.getParameter(B.UNPACK_IMAGE_HEIGHT),_r=B.getParameter(B.UNPACK_SKIP_PIXELS),Ln=B.getParameter(B.UNPACK_SKIP_ROWS),Sa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ne.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ee),B.pixelStorei(B.UNPACK_SKIP_ROWS,ne),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let Ge=U.isDataArrayTexture||U.isData3DTexture,Yn=X.isDataArrayTexture||X.isData3DTexture;if(U.isDepthTexture){let Zn=ut.get(U),wn=ut.get(X),En=ut.get(Zn.__renderTarget),Ph=ut.get(wn.__renderTarget);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,En.__webglFramebuffer),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let Ss=0;Ss<kt;Ss++)Ge&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(U).__webglTexture,Y,Kt+Ss),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(X).__webglTexture,xt,He+Ss)),B.blitFramebuffer(ee,ne,Pt,Xt,pe,Ie,Pt,Xt,B.DEPTH_BUFFER_BIT,B.NEAREST);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||ut.has(U)){let Zn=ut.get(U),wn=ut.get(X);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,pg),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,mg);for(let En=0;En<kt;En++)Ge?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zn.__webglTexture,Y,Kt+En):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zn.__webglTexture,Y),Yn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,xt,He+En):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,xt),Y!==0?B.blitFramebuffer(ee,ne,Pt,Xt,pe,Ie,Pt,Xt,B.COLOR_BUFFER_BIT,B.NEAREST):Yn?B.copyTexSubImage3D(Ve,xt,pe,Ie,He+En,ee,ne,Pt,Xt):B.copyTexSubImage2D(Ve,xt,pe,Ie,ee,ne,Pt,Xt);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yn?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Ve,xt,pe,Ie,He,Pt,Xt,kt,Le,te,Ne.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Ve,xt,pe,Ie,He,Pt,Xt,kt,Le,Ne.data):B.texSubImage3D(Ve,xt,pe,Ie,He,Pt,Xt,kt,Le,te,Ne):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,pe,Ie,Pt,Xt,Le,te,Ne.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,pe,Ie,Ne.width,Ne.height,Le,Ne.data):B.texSubImage2D(B.TEXTURE_2D,xt,pe,Ie,Pt,Xt,Le,te,Ne);B.pixelStorei(B.UNPACK_ROW_LENGTH,Te),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,In),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_r),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ln),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Sa),xt===0&&X.generateMipmaps&&B.generateMipmap(Ve),Ct.unbindTexture()},this.initRenderTarget=function(U){ut.get(U).__webglFramebuffer===void 0&&dt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?dt.setTextureCube(U,0):U.isData3DTexture?dt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?dt.setTexture2DArray(U,0):dt.setTexture2D(U,0),Ct.unbindTexture()},this.resetState=function(){b=0,y=0,A=null,Ct.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Xe=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,Nc;function Bc(){return Nc||(Nc=new yi().load(Xe("stars.webp")),Nc.wrapS=nn),Nc}var ge={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},a={};for(let h in r)s[h]!==void 0&&(a[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:a});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},q_={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function Ju(n){let t=q_[n];if(!t)throw new Error("Unknown texture format "+n);return t}function vm(n){let t=Ju(n).sample;return t==="unfilterable-float"&&ge.hasFloat32Filterable?"float":t}var X_=0,$s=class{constructor(t={}){this.id=X_++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return vm(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=ge.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;ge.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:a=null,x:o=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=Ju(this.format).bytes,h=r||Math.max(1,this.width>>e),u=a||Math.max(1,this.height>>e),d=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),f=t instanceof ArrayBuffer?t:t.buffer,p=t instanceof ArrayBuffer?0:t.byteOffset;ge.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:o,y:c,z:i}},f,{offset:p,bytesPerRow:h*l,rowsPerImage:u},{width:h,height:u,depthOrArrayLayers:d})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var _m={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function Y_(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!_m[t[1]])throw new Error("Unsupported uniform type "+n);let e=_m[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function Mm(n,t,e,i,s,r){let{base:a}=s,o=a.int?e:a.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){o[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(a.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){o[i]=r.r,o[i+1]=r.g,o[i+2]=r.b,a.n===4&&(o[i+3]=1);return}if(r.isVector2){o[i]=r.x,o[i+1]=r.y;return}if(r.isVector3){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z,o[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,a.n);c++)o[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var Z_=0,gs=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=Z_++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let o in e){let c=e[o],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,u=Y_(l),d=u.base.align;r=Math.max(r,d),s=Math.ceil(s/d)*d;let f=u.count?Math.ceil(u.base.size/16)*16:u.base.size,p=u.count?f*u.count:u.base.size;this.layout[o]={offset:s,type:u,typeStr:l,stride:f,size:p},this.order.push(o),this.fields[o]={value:h!==void 0?h:$_(u)},s+=p}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(o,c)=>a.fields[c]&&a.fields[c].value,set:(o,c,l)=>(a.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let a=0;a<r.length;a++){let{name:o,o:c,type:l,stride:h,count:u,n:d}=r[a],f=s[o].value;if(typeof f=="number"){(l.base.int?i:l.base.uint?e:t)[c]=f;continue}if(u){if(!f)continue;if(typeof f[0]=="number"){let p=l.base.int?i:l.base.uint?e:t,g=Math.min(u,f.length/d);for(let x=0;x<g;x++){let m=c+x*h,_=x*d,v=Math.min(d,f.length-_);for(let M=0;M<v;M++)p[m+M]=f[_+M]}}else{let p=Math.min(u,f.length);for(let g=0;g<p;g++)Mm(t,e,i,c+g*h,l,f[g])}}else Mm(t,e,i,c,l,f)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=ge.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let a=0;a<i.length;a++)if(i[a]!==s[a]){r=!0;break}return r&&(s.set(i),ge.queue.writeBuffer(e,0,this.data)),e}};function $_(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var Cm=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],j_=0,Oc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:a=null}){this.id=j_++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[a||Q_(r.structName)]={uniform:r}),this.isShaderModule=!0}};function Q_(n){return n[0].toLowerCase()+n.slice(1)}function K_(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function bm(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,a=o=>{o=o.trim();let c;if(c=/^!\s*(\w+)$/.exec(o))return!wm(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(o)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(o)?o.split("||").some(l=>a(l)):/&&/.test(o)?o.split("&&").every(l=>a(l)):wm(t[o])};for(let o of e){let c=o.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),u;l[1]==="ifdef"?u=t[l[2].trim()]!==void 0:l[1]==="ifndef"?u=t[l[2].trim()]===void 0:u=a(l[2]),s.push({active:h&&u,taken:u,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],u=!h.taken&&a(l[1]);h.active=h.parent&&u,h.taken=h.taken||u;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(o)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function wm(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function li(n){return typeof n=="function"?n():n}function J_(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=li(t.storage),a=t.access||"read",o=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:a==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:a==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${a==="read"?"read":"read_write"}> ${n}: ${o};`}}if(t.storageTexture){let r=li(t.storageTexture),a=t.access||"write",o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:a==="write"?"write-only":a==="read"?"read-only":"read-write",format:r.format,viewDimension:o}},decl:`var ${n}: texture_storage_${o.replace("-","_")}<${r.format}, ${a}>;`}}if(t.texture){let r=li(t.texture),a=t.viewDimension||t.view?.dimension||r.defaultViewDimension,o=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(a);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${a.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:o,viewDimension:a,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function tM(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:li(n.uniformBuffer)};if(n.storage){let t=li(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return li(n.storageTexture).view(n.view||{dimension:n.viewDimension||li(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=li(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?ge.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var Rm=0,Pm=1,Im=2,Lm=3,eM=4;function nM(n){return n.uniform?Rm:n.uniformBuffer?Pm:n.storage?Im:n.storageTexture||n.texture?Lm:eM}var iM=4,Sm=new Map;function sM(n,t){let e=JSON.stringify(n),i=Sm.get(e);return i||(i=ge.device.createBindGroupLayout({label:t,entries:n}),Sm.set(e,i)),i}var co=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(o=>J_(o,t[o],e)),s)for(let o=0;o<this.names.length;o++){let c=this.described[o].layout,l=s[this.names[o]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let o=0;o<this.names.length;o++){let c=this.described[o];r.has(this.names[o])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=sM(this.described.map((o,c)=>({binding:c,...o.layout})),i),this.group=null;let a=this.names.length;this._specs=this.names.map(o=>t[o]),this._kinds=this._specs.map(nM),this._blocks=this._specs.filter(o=>o.uniform).map(o=>o.uniform),this._objs=new Array(a).fill(null),this._vers=new Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,a=e.length;for(let h=0;h<a;h++){let u=e[h],d=null,f=0;switch(i[h]){case Rm:d=u.uniform;break;case Pm:d=li(u.uniformBuffer);break;case Im:d=li(u.storage),d.getGPU&&(d.getGPU(),f=d.version);break;case Lm:d=li(u.storageTexture||u.texture),d&&d.getGPU&&(d.getGPU(),f=d.version);break;default:d=u.sampler}s[h]=d,r[h]=f}let o=this._blocks;for(let h=0;h<o.length;h++)o[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let u=c[h];if(!(u===this._entry||!this._matches(u)))return this._entry=u,this.group=u.group,this.group}let l=new Array(a);for(let h=0;h<a;h++)l[h]={binding:h,resource:tM(e[h])};return this.group=ge.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>iM&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let a=0;a<e.length;a++)if(e[a]!==s[a]||i[a]!==r[a])return!1;return!0}},tf=null,oa=null;function Dm(n){tf=n,oa=null}function Fm(n){if(oa||(oa={}),!oa[n]){let t={frame:{uniform:tf}};for(let[e,i,s]of Cm)t[e]={sampler:i,samplerType:s};oa[n]=new co(t,n,"group0-"+n)}return oa[n]}var Tm=new WeakMap;function Um(n,t="render"){if(n===tf)return Fm(t);let e=Tm.get(n);if(e||Tm.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,a]of Cm)i[s]={sampler:r,samplerType:a};e[t]=new co(i,t,"group0-"+n.label)}return e[t]}function km({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:a=""}){let o=K_(n),c={};for(let g of o)for(let x in g.bindings){if(c[x]&&c[x]!==g.bindings[x]&&!rM(c[x],g.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${g.name})`);c[x]=g.bindings[x]}for(let g in t)c[g]=t[g];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let g="";for(let y of o)g+=y.code+`
`;let x=bm(g+e,i),m=Am(x,"vs"),_=/@fragment\s+fn\s+fs\b/.test(x)?Am(x,"fs"):null;l={};for(let y in c)!m.has(y)&&(!_||_.has(y))?l[y]="fragment":_&&!_.has(y)&&m.has(y)&&(l[y]="vertex");h=new Set;let v=ge.limits||{},M=(v.maxUniformBuffersPerShaderStage||12)-2,E={vertex:v.maxStorageBuffersInVertexStage??4,fragment:v.maxStorageBuffersInFragmentStage??v.maxStorageBuffersPerShaderStage??8},b=(y,A)=>!l[y]||l[y]===A;for(let y of["fragment","vertex"]){let A=Object.keys(c).filter(w=>c[w].uniform&&b(w,y)&&!h.has(w)),T=Object.keys(c).filter(w=>(c[w].storage||h.has(w))&&b(w,y)).length;A.sort((w,C)=>(l[w]===y?0:1)-(l[C]===y?0:1));let S=A.length;for(let w of A){if(S<=M||T>=E[y])break;h.add(w),T++,S--}}}let u=new co(c,s,r+".g1",l,h),d=Fm(s),f=[...new Set([...d.structs(),...u.structs()])],p="";ge.features.has("shader-f16")&&i.F16&&(p+=`enable f16;
`),i.CLIP_DISTANCES&&(p+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(a)||(p+=`diagnostic( off, derivative_uniformity );
`),p+=a,p+=f.map(g=>g.wgsl).join(`
`)+`
`,p+=d.declarations(0)+`
`,p+=u.declarations(1)+`
`;for(let g of o)p+=`// ---- ${g.name}
${g.code}
`;return p+=e,{code:bm(p,i),bindings:u,group0:d,modules:o}}function Am(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let d=n[h];if(d==="{")l++;else if(d==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,a=[t],o=new Set;for(;a.length;){let c=a.pop();if(!(o.has(c)||!e.has(c))){o.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!o.has(l)&&a.push(l)}}return r}function rM(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var Em=new Map;function zm(n,t){let e=Em.get(n);return e||(e=ge.device.createShaderModule({label:t,code:n}),Em.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(a=>a.type==="error");if(!s.length)return;let r=n.split(`
`);for(let a of s){let o=Math.max(0,a.lineNum-4),c=Math.min(r.length,a.lineNum+2),l=r.slice(o,c).map((h,u)=>`${o+u+1}${o+u+1===a.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${a.lineNum}:${a.linePos}): ${a.message}
${l}`)}}),e)}var hT=Math.PI/180,uT=180/Math.PI,aM=[];for(let n=0;n<256;n++)aM[n]=(n<16?"0":"")+n.toString(16);var Jn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jn.prototype.isVector2=!0;var wi=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=oM}static slerpFlat(t,e,i,s,r,a,o){let c=new n().fromArray(i,s),l=new n().fromArray(r,a);c.slerp(l,o).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),u=Math.sin(s/2),d=Math.sin(r/2);switch(a){case"XYZ":this._x=h*c*l+o*u*d,this._y=o*u*l-h*c*d,this._z=o*c*d+h*u*l,this._w=o*c*l-h*u*d;break;case"YXZ":this._x=h*c*l+o*u*d,this._y=o*u*l-h*c*d,this._z=o*c*d-h*u*l,this._w=o*c*l+h*u*d;break;case"ZXY":this._x=h*c*l-o*u*d,this._y=o*u*l+h*c*d,this._z=o*c*d+h*u*l,this._w=o*c*l-h*u*d;break;case"ZYX":this._x=h*c*l-o*u*d,this._y=o*u*l+h*c*d,this._z=o*c*d-h*u*l,this._w=o*c*l+h*u*d;break;case"YZX":this._x=h*c*l+o*u*d,this._y=o*u*l+h*c*d,this._z=o*c*d-h*u*l,this._w=o*c*l-h*u*d;break;case"XZY":this._x=h*c*l-o*u*d,this._y=o*u*l-h*c*d,this._z=o*c*d+h*u*l,this._w=o*c*l+h*u*d;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+a)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,u=t._w;if(o<0&&(c=-c,l=-l,h=-h,u=-u,o=-o),o>=1)return this;let d=1-o*o;if(d<=Number.EPSILON){let m=1-e;return this._w=m*a+e*u,this._x=m*i+e*c,this._y=m*s+e*l,this._z=m*r+e*h,this.normalize()}let f=Math.sqrt(d),p=Math.atan2(f,o),g=Math.sin((1-e)*p)/f,x=Math.sin(e*p)/f;return this._w=a*g+u*x,this._x=i*g+c*x,this._y=s*g+l*x,this._z=r*g+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function oM(){}wi.prototype.isQuaternion=!0;var Nm=new wi,oe=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion(Nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oe.prototype.isVector3=!0;var js=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};js.prototype.isVector4=!0;var Qs=2001,ef=new oe,xs=new oe,Vc=new oe,Nn=new oe,lM=new wi,Bm=new oe(1,1,1),Om=new oe,ci=class n{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/ef.setFromMatrixColumn(t,0).length(),r=1/ef.setFromMatrixColumn(t,1).length(),a=1/ef.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(Om,lM.setFromEuler(t,!1),Bm)}makeRotationFromQuaternion(t){return this.compose(Om,t,Bm)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),xs.crossVectors(i,Nn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),xs.crossVectors(i,Nn)),xs.normalize(),Vc.crossVectors(Nn,xs),s[0]=xs.x,s[4]=Vc.x,s[8]=Nn.x,s[1]=xs.y,s[5]=Vc.y,s[9]=Nn.y,s[2]=xs.z,s[6]=Vc.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],v=i[7],M=i[11],E=i[15],b=s[0],y=s[4],A=s[8],T=s[12],S=s[1],w=s[5],C=s[9],D=s[13],I=s[2],k=s[6],L=s[10],R=s[14],F=s[3],O=s[7],N=s[11],j=s[15];return r[0]=a*b+o*S+c*I+l*F,r[4]=a*y+o*w+c*k+l*O,r[8]=a*A+o*C+c*L+l*N,r[12]=a*T+o*D+c*R+l*j,r[1]=h*b+u*S+d*I+f*F,r[5]=h*y+u*w+d*k+f*O,r[9]=h*A+u*C+d*L+f*N,r[13]=h*T+u*D+d*R+f*j,r[2]=p*b+g*S+x*I+m*F,r[6]=p*y+g*w+x*k+m*O,r[10]=p*A+g*C+x*L+m*N,r[14]=p*T+g*D+x*R+m*j,r[3]=_*b+v*S+M*I+E*F,r[7]=_*y+v*w+M*k+E*O,r[11]=_*A+v*C+M*L+E*N,r[15]=_*T+v*D+M*R+E*j,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],m=t[15],_=d*m-f*x,v=u*m-f*g,M=u*x-d*g,E=h*m-f*p,b=h*x-d*p,y=h*g-u*p;return e*(o*_-c*v+l*M)-i*(a*_-c*E+l*b)+s*(a*v-o*E+l*y)-r*(a*M-o*b+c*y)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=e*o-i*a,v=e*c-s*a,M=e*l-r*a,E=i*c-s*o,b=i*l-r*o,y=s*l-r*c,A=h*g-u*p,T=h*x-d*p,S=h*m-f*p,w=u*x-d*g,C=u*m-f*g,D=d*m-f*x,I=_*D-v*C+M*w+E*S-b*T+y*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(o*D-c*C+l*w)*k,t[1]=(s*C-i*D-r*w)*k,t[2]=(g*y-x*b+m*E)*k,t[3]=(d*b-u*y-f*E)*k,t[4]=(c*S-a*D-l*T)*k,t[5]=(e*D-s*S+r*T)*k,t[6]=(x*M-p*y-m*v)*k,t[7]=(h*y-d*M+f*v)*k,t[8]=(a*C-o*S+l*A)*k,t[9]=(i*S-e*C-r*A)*k,t[10]=(p*b-g*M+m*_)*k,t[11]=(u*M-h*b-f*_)*k,t[12]=(o*T-a*w-c*A)*k,t[13]=(e*w-i*T+s*A)*k,t[14]=(g*v-p*E-x*_)*k,t[15]=(h*E-u*v+d*_)*k,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,g=a*h,x=a*u,m=o*u,_=c*l,v=c*h,M=c*u,E=i.x,b=i.y,y=i.z;return s[0]=(1-(g+m))*E,s[1]=(f+M)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(p+v)*y,s[9]=(x-_)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),a=Math.hypot(s[4],s[5],s[6]),o=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=cM.copy(this),l=c.elements,h=1/r,u=1/a,d=1/o;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=u,l[5]*=u,l[6]*=u,l[8]*=d,l[9]*=d,l[10]*=d,e.setFromRotationMatrix(c),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Qs,c=!0){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,g,x=a===1/0;if(c){if(o!==Qs)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");p=x?0:r/(a-r),g=x?r:a*r/(a-r)}else o===Qs?(p=x?-1:-a/(a-r),g=x?-r:-a*r/(a-r)):(p=x?-1:-(a+r)/(a-r),g=x?-2*r:-2*a*r/(a-r));return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qs,c=!0){let l=this.elements,h=1/(e-t),u=1/(i-s),d=1/(a-r),f=(e+t)*h,p=(i+s)*u,g,x;return c?(g=a*d,x=d):o===Qs?(g=-r*d,x=-d):(g=-(a+r)*d,x=-2*d),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};ci.prototype.isMatrix4=!0;var cM=new ci;var Vm=new ci,Gm=new wi,la=n=>Math.max(-1,Math.min(1,n)),ho=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=hM}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10],p=.9999999;switch(e){case"XYZ":this._y=Math.asin(la(o)),Math.abs(o)<p?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-la(h)),Math.abs(h)<p?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(la(d)),Math.abs(d)<p?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-la(u)),Math.abs(u)<p?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(la(c)),Math.abs(c)<p?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-la(a)),Math.abs(a)<p?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function hM(){}ho.DEFAULT_ORDER="XYZ";ho.prototype.isEuler=!0;var Ks=class n{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],v=s[4],M=s[7],E=s[2],b=s[5],y=s[8];return r[0]=a*g+o*_+c*E,r[3]=a*x+o*v+c*b,r[6]=a*m+o*M+c*y,r[1]=l*g+h*_+u*E,r[4]=l*x+h*v+u*b,r[7]=l*m+h*M+u*y,r[2]=d*g+f*_+p*E,r[5]=d*x+f*v+p*b,r[8]=d*m+f*M+p*y,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1)}scale(t,e){return this.premultiply(nf.makeScale(t,e))}rotate(t){return this.premultiply(nf.makeRotation(-t))}translate(t,e){return this.premultiply(nf.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};Ks.prototype.isMatrix3=!0;var nf=new Ks;var Si="srgb",fo="srgb-linear",Js=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Bn=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,uo=n=>Math.max(0,Math.min(1,n)),uM=(n,t)=>(n%t+t)%t;function sf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gc={h:0,s:0,l:0},Ti=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=fo){return s===Si&&(t=Js(t),e=Js(e),i=Js(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=fo){if(t=uM(t,1),e=uo(e),i=uo(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;return this.setRGB(sf(a,r,t+1/3),sf(a,r,t),sf(a,r,t-1/3),s)}setStyle(t,e=Si){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(rf[t.toLowerCase()]!==void 0)return this.setHex(rf[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=Si){let e=this.r,i=this.g,s=this.b;return t===Si&&(e=Bn(e),i=Bn(i),s=Bn(s)),Math.round(uo(e)*255)*65536+Math.round(uo(i)*255)*256+Math.round(uo(s)*255)}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fo){let i=this.r,s=this.g,r=this.b;e===Si&&(i=Bn(i),s=Bn(s),r=Bn(r));let a=Math.max(i,s,r),o=Math.min(i,s,r),c=0,l=0,h=(o+a)/2;if(o!==a){let u=a-o;l=h<=.5?u/(a+o):u/(2-a-o),a===i?c=(s-r)/u+(s<r?6:0):a===s?c=(r-i)/u+2:c=(i-s)/u+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fo){return t.r=this.r,t.g=this.g,t.b=this.b,e===Si&&(t.r=Bn(t.r),t.g=Bn(t.g),t.b=Bn(t.b)),t}getStyle(t=Si){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(Gc),this.setHSL(Gc.h+t,Gc.s+e,Gc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};Ti.prototype.isColor=!0;var rf={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};Ti.NAMES=rf;var Ai=new oe,Yi=Array.from({length:8},()=>new oe),tr=class n{constructor(t=new oe(1/0,1/0,1/0),e=new oe(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return Ai.copy(e).multiplyScalar(.5),this.min.copy(t).sub(Ai),this.max.copy(t).add(Ai),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(Ai.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),Hm.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(Hm)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return Yi[0].set(e.x,e.y,e.z).applyMatrix4(t),Yi[1].set(e.x,e.y,i.z).applyMatrix4(t),Yi[2].set(e.x,i.y,e.z).applyMatrix4(t),Yi[3].set(e.x,i.y,i.z).applyMatrix4(t),Yi[4].set(i.x,e.y,e.z).applyMatrix4(t),Yi[5].set(i.x,e.y,i.z).applyMatrix4(t),Yi[6].set(i.x,i.y,e.z).applyMatrix4(t),Yi[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(Yi)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};tr.prototype.isBox3=!0;var Hm=new tr;var fM=new tr,af=new oe,po=class n{constructor(t=new oe,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):fM.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;af.subVectors(t,this.center);let e=af.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(af,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};po.prototype.isSphere=!0;var Wm=new oe,dM=new oe,pM=new Ks,mo=class n{constructor(t=new oe(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=Wm.subVectors(i,e).cross(dM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||pM.getNormalMatrix(t),s=this.coplanarPoint(Wm).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};mo.prototype.isPlane=!0;var Hc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let a=this.getPoint(r/t);s+=a.distanceTo(i),e.push(s),i=a}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],a=0,o=s-1;for(;a<=o;){let u=Math.floor(a+(o-a)/2),d=i[u]-r;if(d<0)a=u+1;else if(d>0)o=u-1;else{o=u;break}}let c=o;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new oe){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),a=this.getPoint(s),o=this.getPoint(r);return e.copy(o).sub(a).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new oe,s=[],r=[],a=[],o=new oe,c=new ci;for(let f=0;f<=t;f++)s[f]=this.getTangentAt(f/t,new oe);r[0]=new oe,a[0]=new oe;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Math.max(-1,Math.min(1,s[f-1].dot(s[f]))));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}};function qm(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function of(n,t,e,i,s,r){qm(n,e,i,r*(i-t),r*(s-e))}function lf(n,t,e,i,s,r,a,o){let c=(e-t)/r-(i-t)/(r+a)+(i-e)/a,l=(i-e)/a-(s-e)/(a+o)+(s-i)/o;c*=a,l*=a,qm(n,e,i,c,l)}var cf=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),hf=[0,0,0,0],uf=[0,0,0,0],ff=[0,0,0,0],gM=new oe,xM=new oe,Wc=class n extends Hc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new oe){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:c=gM.subVectors(i[0],i[1]).add(i[0]);let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:l=xM.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(l),d);p<1e-4&&(p=1),f<1e-4&&(f=p),g<1e-4&&(g=p),lf(hf,c.x,h.x,u.x,l.x,f,p,g),lf(uf,c.y,h.y,u.y,l.y,f,p,g),lf(ff,c.z,h.z,u.z,l.z,f,p,g)}else of(hf,c.x,h.x,u.x,l.x,this.tension),of(uf,c.y,h.y,u.y,l.y,this.tension),of(ff,c.z,h.z,u.z,l.z,this.tension);return e.set(cf(hf,o),cf(uf,o),cf(ff,o))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};Wc.prototype.isCatmullRomCurve3=!0;var yM=new Float32Array(1),uA=new Uint32Array(yM.buffer);var vM={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new oe],near:["f32",.1],prevCameraPos:["vec3f",new oe],far:["f32",6e4],resolution:["vec2f",new Jn(1,1)],invResolution:["vec2f",new Jn(1,1)],outputResolution:["vec2f",new Jn(1,1)],jitter:["vec2f",new Jn],prevJitter:["vec2f",new Jn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new oe(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new Ti(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new Ti(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new Ti(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new oe(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new oe(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Jn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new js]};var go=new gs("Frame",vM,{label:"frame"});Dm(go);var Mn=go.fields,XA={time:Mn.time,dt:Mn.dt,seaLevel:Mn.seaLevel,sunDir:Mn.sunDir,sunColor:Mn.sunColor,skyIrradiance:Mn.skyIrradiance,horizonColor:Mn.horizonColor,waterAbsorption:Mn.waterAbsorption,waterScattering:Mn.waterScattering,cameraUnderwater:Mn.cameraUnderwater,cameraWaterHeight:Mn.cameraWaterHeight,exposure:Mn.exposure,windDir:Mn.windDir,windSpeed:Mn.windSpeed,night:Mn.night,envIntensity:Mn.envIntensity};var YA=new ci;var Xm=new Oc({name:"common",code:`
const PI: f32 = 3.141592653589793;
const TWO_PI: f32 = 6.283185307179586;
const INV_PI: f32 = 0.3183098861837907;
const EPS: f32 = 1e-5;

fn sat( x: f32 ) -> f32 { return clamp( x, 0.0, 1.0 ); }
fn sat3( x: vec3f ) -> vec3f { return clamp( x, vec3f( 0.0 ), vec3f( 1.0 ) ); }
fn pow2( x: f32 ) -> f32 { return x * x; }
fn pow4( x: f32 ) -> f32 { let y = x * x; return y * y; }
fn pow5( x: f32 ) -> f32 { let y = x * x; return y * y * x; }
fn luminance( c: vec3f ) -> f32 { return dot( c, vec3f( 0.2126, 0.7152, 0.0722 ) ); }
fn remap( x: f32, a: f32, b: f32, c: f32, d: f32 ) -> f32 { return c + ( x - a ) * ( d - c ) / ( b - a ); }
fn remapClamp( x: f32, a: f32, b: f32, c: f32, d: f32 ) -> f32 { return mix( c, d, sat( ( x - a ) / ( b - a ) ) ); }
fn rotate2( v: vec2f, a: f32 ) -> vec2f { let c = cos( a ); let s = sin( a ); return vec2f( c * v.x - s * v.y, s * v.x + c * v.y ); }

// ---- depth (reversed-Z: 1 at the near plane, 0 at far / infinity)

// positive view-space distance along the view axis from a depth-buffer value
fn viewDepth( d: f32 ) -> f32 {
	let v = frame.invProj * vec4f( 0.0, 0.0, d, 1.0 );
	return - v.z / v.w;
}

// uv (0..1, y down) + depth -> world / view position
fn ndcFromUv( uv: vec2f, d: f32 ) -> vec4f { return vec4f( uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, d, 1.0 ); }
fn worldFromDepth( uv: vec2f, d: f32 ) -> vec3f {
	let p = frame.invViewProj * ndcFromUv( uv, d );
	return p.xyz / p.w;
}
fn viewFromDepth( uv: vec2f, d: f32 ) -> vec3f {
	let p = frame.invProj * ndcFromUv( uv, d );
	return p.xyz / p.w;
}
// world direction of the camera ray through uv
fn viewRay( uv: vec2f ) -> vec3f {
	let p = frame.invViewProj * ndcFromUv( uv, 0.5 );
	return normalize( p.xyz / p.w - frame.cameraPos );
}
// world position -> uv (y down) and depth
fn projectToUv( P: vec3f ) -> vec3f {
	let c = frame.viewProjNoJitter * vec4f( P, 1.0 );
	let n = c.xyz / c.w;
	return vec3f( n.x * 0.5 + 0.5, 0.5 - n.y * 0.5, n.z );
}
fn isSky( d: f32 ) -> bool { return d <= 0.0; }

// ---- hashes

fn pcg( v: u32 ) -> u32 {
	let state = v * 747796405u + 2891336453u;
	let word = ( ( state >> ( ( state >> 28u ) + 4u ) ) ^ state ) * 277803737u;
	return ( word >> 22u ) ^ word;
}
fn pcg3( v0: vec3u ) -> vec3u {
	var v = v0 * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> vec3u( 16u );
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return v;
}
fn u32ToUnit( h: u32 ) -> f32 { return f32( h >> 8u ) * ( 1.0 / 16777216.0 ) + ( 0.5 / 16777216.0 ); }
// float hash in [0, 1) of a float seed (TSL hash())
fn hash11( p: f32 ) -> f32 { return u32ToUnit( pcg( bitcast<u32>( p ) ^ 0x9e3779b9u ) ); }
fn hash21( p: vec2f ) -> f32 { return u32ToUnit( pcg( bitcast<u32>( p.x ) ^ pcg( bitcast<u32>( p.y ) ) ) ); }
fn hash31( p: vec3f ) -> f32 { return u32ToUnit( pcg3( bitcast<vec3u>( p ) ).x ); }
fn hash22( p: vec2f ) -> vec2f {
	let h = pcg3( vec3u( bitcast<vec2u>( p ), 0x51ed270bu ) );
	return vec2f( u32ToUnit( h.x ), u32ToUnit( h.y ) );
}
fn hash33( p: vec3f ) -> vec3f {
	let h = pcg3( bitcast<vec3u>( p ) );
	return vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) );
}
fn hashU( a: u32, b: u32 ) -> f32 { return u32ToUnit( pcg( a ^ pcg( b ) ) ); }
fn ihash3( p: vec3i ) -> vec3u { return pcg3( bitcast<vec3u>( p ) ); }

// Jimenez interleaved gradient noise at a pixel (0..1)
fn interleavedGradientNoise( px: vec2f ) -> f32 { return fract( 52.9829189 * fract( dot( px, vec2f( 0.06711056, 0.00583715 ) ) ) ); }

// i-th of n points of a Vogel disc (unit radius), rotated by phi
fn vogelDiskSample( i: i32, n: i32, phi: f32 ) -> vec2f {
	let r = sqrt( ( f32( i ) + 0.5 ) / f32( n ) );
	let theta = f32( i ) * 2.399963229728653 + phi;
	return vec2f( cos( theta ), sin( theta ) ) * r;
}

// ---- gradient noise: MaterialX (three's MaterialXNoise.js) bit for bit \u2014 the same Jenkins
// lookup3 hash, gradients, quintic fade and gradient scales (0.6616 in 2D, 0.982 in 3D), so the
// procedural patterns land where they did in the three.js version.

fn _mxRotl( x: u32, k: u32 ) -> u32 { return ( x << k ) | ( x >> ( 32u - k ) ); }
fn _mxFinal( a0: u32, b0: u32, c0: u32 ) -> u32 {
	var a = a0; var b = b0; var c = c0;
	c ^= b; c -= _mxRotl( b, 14u );
	a ^= c; a -= _mxRotl( c, 11u );
	b ^= a; b -= _mxRotl( a, 25u );
	c ^= b; c -= _mxRotl( b, 16u );
	a ^= c; a -= _mxRotl( c, 4u );
	b ^= a; b -= _mxRotl( a, 14u );
	c ^= b; c -= _mxRotl( b, 24u );
	return c;
}
fn mxHash2( x: i32, y: i32 ) -> u32 { let s = 0xdeadbeefu + ( 2u << 2u ) + 13u; return _mxFinal( s + u32( x ), s + u32( y ), s ); }
fn mxHash3( x: i32, y: i32, z: i32 ) -> u32 { let s = 0xdeadbeefu + ( 3u << 2u ) + 13u; return _mxFinal( s + u32( x ), s + u32( y ), s + u32( z ) ); }
fn _mxGrad2( hash: u32, x: f32, y: f32 ) -> f32 {
	let h = hash & 7u;
	let u = select( y, x, h < 4u );
	let v = 2.0 * select( x, y, h < 4u );
	return select( u, - u, ( h & 1u ) != 0u ) + select( v, - v, ( h & 2u ) != 0u );
}
fn _gradDot3( h: u32, p: vec3f ) -> f32 {
	let hh = h & 15u;
	let u = select( p.y, p.x, hh < 8u );
	let v = select( select( p.z, p.x, hh == 12u || hh == 14u ), p.y, hh < 4u );
	return select( u, - u, ( hh & 1u ) != 0u ) + select( v, - v, ( hh & 2u ) != 0u );
}
fn _fade3( t: vec3f ) -> vec3f { return t * t * t * ( t * ( t * 6.0 - 15.0 ) + 10.0 ); }
fn _h3( i: vec3i ) -> u32 { return mxHash3( i.x, i.y, i.z ); }

fn perlin3( p: vec3f ) -> f32 {
	let fl = floor( p );
	let i = vec3i( fl );
	let f = p - fl;
	let u = _fade3( f );
	let n000 = _gradDot3( _h3( i ), f );
	let n100 = _gradDot3( _h3( i + vec3i( 1, 0, 0 ) ), f - vec3f( 1.0, 0.0, 0.0 ) );
	let n010 = _gradDot3( _h3( i + vec3i( 0, 1, 0 ) ), f - vec3f( 0.0, 1.0, 0.0 ) );
	let n110 = _gradDot3( _h3( i + vec3i( 1, 1, 0 ) ), f - vec3f( 1.0, 1.0, 0.0 ) );
	let n001 = _gradDot3( _h3( i + vec3i( 0, 0, 1 ) ), f - vec3f( 0.0, 0.0, 1.0 ) );
	let n101 = _gradDot3( _h3( i + vec3i( 1, 0, 1 ) ), f - vec3f( 1.0, 0.0, 1.0 ) );
	let n011 = _gradDot3( _h3( i + vec3i( 0, 1, 1 ) ), f - vec3f( 0.0, 1.0, 1.0 ) );
	let n111 = _gradDot3( _h3( i + vec3i( 1, 1, 1 ) ), f - vec3f( 1.0, 1.0, 1.0 ) );
	let x0 = mix( mix( n000, n100, u.x ), mix( n010, n110, u.x ), u.y );
	let x1 = mix( mix( n001, n101, u.x ), mix( n011, n111, u.x ), u.y );
	return mix( x0, x1, u.z ) * 0.982;
}
fn perlin2( p: vec2f ) -> f32 {
	let fl = floor( p );
	let X = i32( fl.x ); let Y = i32( fl.y );
	let fx = p.x - fl.x; let fy = p.y - fl.y;
	let u = _fade3( vec3f( fx, fy, 0.0 ) );
	let v0 = _mxGrad2( mxHash2( X, Y ), fx, fy );
	let v1 = _mxGrad2( mxHash2( X + 1, Y ), fx - 1.0, fy );
	let v2 = _mxGrad2( mxHash2( X, Y + 1 ), fx, fy - 1.0 );
	let v3 = _mxGrad2( mxHash2( X + 1, Y + 1 ), fx - 1.0, fy - 1.0 );
	let s1 = 1.0 - u.x;
	return ( ( 1.0 - u.y ) * ( v0 * s1 + v1 * u.x ) + u.y * ( v2 * s1 + v3 * u.x ) ) * 0.6616;
}
fn mx_noise_float3( p: vec3f ) -> f32 { return perlin3( p ); }
fn mx_noise_float2( p: vec2f ) -> f32 { return perlin2( p ); }
// MaterialX vec3 noise: one hash per corner, its three low bytes pick the gradients
fn _mxGrad3v( h: u32, p: vec3f ) -> vec3f { return vec3f( _gradDot3( h & 0xffu, p ), _gradDot3( ( h >> 8u ) & 0xffu, p ), _gradDot3( ( h >> 16u ) & 0xffu, p ) ); }
fn mx_noise_vec3( p: vec3f ) -> vec3f {
	let fl = floor( p );
	let i = vec3i( fl );
	let f = p - fl;
	let u = _fade3( f );
	let n000 = _mxGrad3v( _h3( i ), f );
	let n100 = _mxGrad3v( _h3( i + vec3i( 1, 0, 0 ) ), f - vec3f( 1.0, 0.0, 0.0 ) );
	let n010 = _mxGrad3v( _h3( i + vec3i( 0, 1, 0 ) ), f - vec3f( 0.0, 1.0, 0.0 ) );
	let n110 = _mxGrad3v( _h3( i + vec3i( 1, 1, 0 ) ), f - vec3f( 1.0, 1.0, 0.0 ) );
	let n001 = _mxGrad3v( _h3( i + vec3i( 0, 0, 1 ) ), f - vec3f( 0.0, 0.0, 1.0 ) );
	let n101 = _mxGrad3v( _h3( i + vec3i( 1, 0, 1 ) ), f - vec3f( 1.0, 0.0, 1.0 ) );
	let n011 = _mxGrad3v( _h3( i + vec3i( 0, 1, 1 ) ), f - vec3f( 0.0, 1.0, 1.0 ) );
	let n111 = _mxGrad3v( _h3( i + vec3i( 1, 1, 1 ) ), f - vec3f( 1.0, 1.0, 1.0 ) );
	let x0 = mix( mix( n000, n100, u.x ), mix( n010, n110, u.x ), u.y );
	let x1 = mix( mix( n001, n101, u.x ), mix( n011, n111, u.x ), u.y );
	return mix( x0, x1, u.z ) * 0.982;
}
fn mx_fractal_noise_float3( p: vec3f, octaves: i32, lacunarity: f32, diminish: f32 ) -> f32 {
	var r = 0.0; var amp = 1.0; var q = p;
	for ( var i = 0; i < octaves; i++ ) { r += amp * perlin3( q ); amp *= diminish; q *= lacunarity; }
	return r;
}
fn mx_cell_noise_float3( p: vec3f ) -> f32 { let i = vec3i( floor( p ) ); return f32( mxHash3( i.x, i.y, i.z ) ) / f32( 0xffffffffu ); }
fn mx_cell_noise_float2( p: vec2f ) -> f32 { let i = vec2i( floor( p ) ); return f32( mxHash2( i.x, i.y ) ) / f32( 0xffffffffu ); }
// distances to the nearest two feature points (F1, F2), jitter 0..1
fn mx_worley_noise_vec2_3( p: vec3f, jitter: f32 ) -> vec2f {
	let i = vec3i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9; var d2 = 1e9;
	for ( var z = -1; z <= 1; z++ ) { for ( var y = -1; y <= 1; y++ ) { for ( var x = -1; x <= 1; x++ ) {
		let c = vec3i( x, y, z );
		let h = ihash3( i + c );
		let o = vec3f( f32( c.x ), f32( c.y ), f32( c.z ) ) + ( vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) ) - 0.5 ) * jitter + 0.5 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; } else if ( d < d2 ) { d2 = d; }
	} } }
	return sqrt( vec2f( d1, d2 ) );
}
fn mx_worley_noise_vec2_2( p: vec2f, jitter: f32 ) -> vec2f {
	let i = vec2i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9; var d2 = 1e9;
	for ( var y = -1; y <= 1; y++ ) { for ( var x = -1; x <= 1; x++ ) {
		let c = vec2i( x, y );
		let h = ihash3( vec3i( i + c, 0 ) );
		let o = vec2f( f32( c.x ), f32( c.y ) ) + ( vec2f( u32ToUnit( h.x ), u32ToUnit( h.y ) ) - 0.5 ) * jitter + 0.5 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; } else if ( d < d2 ) { d2 = d; }
	} }
	return sqrt( vec2f( d1, d2 ) );
}

// ---- normals

// orthonormal basis around n (Frisvad / Duff et al.)
fn basis( n: vec3f ) -> mat3x3f {
	let s = select( -1.0, 1.0, n.z >= 0.0 );
	let a = -1.0 / ( s + n.z );
	let b = n.x * n.y * a;
	let t = vec3f( 1.0 + s * n.x * n.x * a, s * b, -s * n.x );
	let bt = vec3f( b, s + n.y * n.y * a, -n.y );
	return mat3x3f( t, bt, n );
}

// Perturb a world-space normal by a height field sampled with screen-space derivatives
// (Mikkelsen, "Bump Mapping Unparametrized Surfaces"; TSL perturbNormal equivalent).
// dhdx / dhdy: dpdx / dpdy of the height (in metres) at this pixel.
fn perturbNormalByHeight( P: vec3f, N: vec3f, dhdx: f32, dhdy: f32, strength: f32 ) -> vec3f {
	let dPdx = dpdx( P );
	let dPdy = dpdy( P );
	let r1 = cross( dPdy, N );
	let r2 = cross( N, dPdx );
	let det = dot( dPdx, r1 );
	let grad = sign( det ) * ( dhdx * r1 + dhdy * r2 ) * strength;
	return normalize( abs( det ) * N - grad );
}

// tangent-space normal map sample (xy in -1..1) applied with a derivative-based TBN
fn perturbNormalByMap( P: vec3f, N: vec3f, uv: vec2f, mapN: vec3f ) -> vec3f {
	let dp1 = dpdx( P ); let dp2 = dpdy( P );
	let duv1 = dpdx( uv ); let duv2 = dpdy( uv );
	let dp2perp = cross( dp2, N ); let dp1perp = cross( N, dp1 );
	let T = dp2perp * duv1.x + dp1perp * duv2.x;
	let B = dp2perp * duv1.y + dp1perp * duv2.y;
	let invmax = inverseSqrt( max( max( dot( T, T ), dot( B, B ) ), 1e-20 ) );
	return normalize( mat3x3f( T * invmax, B * invmax, N ) * mapN );
}

// ---- color

fn srgbToLinear( c: vec3f ) -> vec3f {
	return select( pow( ( c + 0.055 ) / 1.055, vec3f( 2.4 ) ), c / 12.92, c <= vec3f( 0.04045 ) );
}
fn linearToSrgb( c: vec3f ) -> vec3f {
	return select( 1.055 * pow( c, vec3f( 1.0 / 2.4 ) ) - 0.055, c * 12.92, c <= vec3f( 0.0031308 ) );
}
`});function Ym(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var _M=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,er=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:a="none",defines:o={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:u=0,writeMasks:d=null,blends:f=null}){this.label=t,this.colorFormats=r;let p=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,g=km({modules:[Xm,...e],bindings:i,code:_M.replace("FS_DEPTH",u.toFixed(6))+p,defines:o,stage:"render",label:t});this.source=g.code,this.bindings=g.bindings;let x=zm(g.code,t),m={label:t,layout:ge.device.createPipelineLayout({bindGroupLayouts:[g.group0.layout,g.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((_,v)=>({format:_,blend:Ym(f?f[v]:v===0?a:"none"),writeMask:d?d[v]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(m.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=ge.renderPipeline(m),this.timestampWrites=null}get pipeline(){return ge.ready(this.handle)}draw(t,e=go){t.setPipeline(ge.ready(this.handle)),t.setBindGroup(0,Um(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=go,depthView:r=null,encoder:a=ge.getEncoder()}={}){let o=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:o.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=a.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var Zm=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
 return dust*.6+star*star*.96+pow(y,6.)*.33;
}
fn field(v: vec2f)->f32{return textureSampleLevel(grain,smpLinearRepeat,v/512.,0.).r;}
//BLACKBODY
// Page-Thorne flux normalised so the brightest ring is 1; zero inside the ISCO.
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
// Colour is a blackbody at the observed temperature g*T, intensity scales with flux*g^4,
// opacity comes from an optical depth carried round by the local orbit.
fn diskLight(hit: vec2f,b: f32)->vec4f{
 let r=length(hit); let a=hole.spin;
 let omega=1./(pow(r,1.5)+a);
 let angle=atan2(hit.y,hit.x)-hole.t*omega*.65;
 let p=vec2f(cos(angle),sin(angle));
 let dr=log(r);
 let swirl=dr+.009*field(p*4.+dr*17.)+.002*field(p*17.+dr*60.);
 let w=sin(angle-2.*dr);
 let n=(field(vec2f(swirl*53.,w*1.7))-.5)*1.3+(field(vec2f(swirl*186.,w*4.4))-.5)*1.36+(field(vec2f(swirl*578.,w*12.))-.5)*1.28+(field(vec2f(swirl*1136.,w*25.))-.5)*.8;
 let env=smoothstep(hole.inner,hole.inner*1.25,r)*(1.-smoothstep(.55*22.,22.,r));
 let dens=mix(.1,1.,smoothstep(-.5,.55,n*1.2))*env;
 let g=sqrt(max(1.-3./r+2.*a/pow(r,1.5),.008))/(1.+a/pow(r,1.5))/max(.12,1.+omega*b);
 let flux=diskFlux(r);
 let temp=9000.*pow(max(flux,0.),.25);
 let g2=g*g;
 let emission=blackbody(g*temp)*(hole.brightness*flux*g2*g2);
 let opacity=1.-exp(-dens*3.);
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
 var twist=0.;var travel=0.;var col=vec3f(0.);var transmit=1.;
 var acc=bend(x,j,k,aa,q);var crossings=0;
 for(var i=0;i<196;i++){
   let old=x;
   v+=acc*(.5*h);x+=v*h;
   acc=bend(x,j,k,aa,q);v+=acc*(.5*h);
   let u=.5*(old.x+x.x);
   let drag=h*a*u*(2.-a*b*u)/max(1.-2.*u+aa*u*u,.006);
   if(old.z*x.z<=0.){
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
   twist+=drag;travel+=hole.delta;
   if(x.x>=cap){break;}
   if(x.x<=0.){
    let n=normalize(mix(old.yzw,x.yzw,old.x/(old.x-x.x)));
    let rotated=twistVec(n.xz,twist);
    col+=distant(vec3f(rotated.x,n.y,rotated.y))*transmit;break;
   }
 }
 return vec4f(min(col,vec3f(16.)),1.);
}
`;var bM=22;var ca=1e3,pf=4e4,Ei=48,nr=(n,t,e,i)=>{let s=(n-t)/(n<t?e:i);return Math.exp(-.5*s*s)};function mf(n){let t=0,e=0,i=0;for(let a=360;a<=830;a++){let o=1/(a**5*(Math.exp(14388e3/(a*n))-1));t+=o*(1.056*nr(a,599.8,37.9,31)+.362*nr(a,442,16,26.7)-.065*nr(a,501.1,20.4,26.2)),e+=o*(.821*nr(a,568.8,46.9,40.5)+.286*nr(a,530.9,16.3,31.1)),i+=o*(1.217*nr(a,437,11.8,36)+.681*nr(a,459,26,13.8))}let s=[3.2404542*t-1.5371385*e-.4985314*i,-.969266*t+1.8760108*e+.041556*i,.0556434*t-.2040259*e+1.0572252*i].map(a=>Math.max(a,0)),r=Math.max(...s)||1;return s.map(a=>a/r)}var wM=Array.from({length:Ei},(n,t)=>mf(ca*(pf/ca)**(t/(Ei-1)))),$m=n=>wM.map(t=>n+"("+t.map(e=>e.toFixed(5)).join(",")+")").join(","),jm=`var<private> BB: array<vec3f,${Ei}> = array<vec3f,${Ei}>(${$m("vec3f")});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${ca.toFixed(1)})/${Math.log(pf/ca).toFixed(6)},0.,1.)*${(Ei-1).toFixed(1)};
 let i=u32(min(floor(x),${(Ei-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`,Qm=`const vec3 BB[${Ei}]=vec3[${Ei}](${$m("vec3")});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${ca.toFixed(1)})/${Math.log(pf/ca).toFixed(6)},0.,1.)*${(Ei-1).toFixed(1)};
 int i=int(min(floor(x),${(Ei-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`;function SM(n){let t=Math.acos(n);return[2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]}function TM(n,t,e=je(t)){if(n<e)return 0;let i=Math.sqrt(n),s=Math.sqrt(e),[r,a,o]=SM(t),c=(h,u,d)=>Math.abs(h)<1e-6?0:3*(h-t)**2/(h*(h-u)*(h-d))*Math.log((i-h)/(s-h)),l=i-s-1.5*t*Math.log(i/s)-c(r,a,o)-c(a,r,o)-c(o,r,a);return 1.5*Math.max(l,0)/(i**4*(i**3-3*i+2*t))}var df=new Map;function qc(n){let t=n.toFixed(4);if(!df.has(t)){let e=je(n),i=0;for(let s=0;s<2e3;s++)i=Math.max(i,TM(e+(bM-e)*s/1999,n,e));df.set(t,i>0?1/i:1)}return df.get(t)}var AM=Zm.replace("//BLACKBODY",jm),xo=[0,0,0,1],EM=9,CM=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`,Km=async n=>{let t=await createImageBitmap(await(await fetch(Xe(n))).blob()),{width:e,height:i}=t,s=new $s({width:e,height:i,usage:["sample","copyDst","render"]});return ge.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function Jm(n=!1){let t=document.createElement("canvas");t.id="starfield",await ge.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(ge.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new $s({format:ge.format,usage:["render","copySrc"]}));let[a,o]=await Promise.all([Km("milkyway.jpg"),Km("stars.webp")]),c=new $s({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new gs("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32",norm:"f32",brightness:"f32"}),h=new er({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:a},points:{texture:o},grain:{texture:c}},code:AM}),u=()=>new $s({format:"rgba16float",usage:["sample","render"]}),d=u(),f=u(),p=u(),g=Array.from({length:6},u),x=new er({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:d},prev:{texture:()=>f}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),m=g.map((A,T)=>new er({label:"Bloom "+T,bindings:{src:{texture:()=>T?g[T-1]:p}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),_={hole:{uniform:l},hdr:{texture:()=>p},grain:{texture:c}};g.forEach((A,T)=>_["mip"+T]={texture:A});let v=new er({label:"Filmic response",bindings:_,colorFormats:[ge.format],code:`
 fn fragment(input: FSIn)->vec4f{
  let p=input.uv;
  var x=textureSampleLevel(hdr,smpLinearClamp,p,0.).rgb;
  let m=textureSampleLevel(mip0,smpLinearClamp,p,0.).rgb;
  let haze=.09*m+.08*textureSampleLevel(mip1,smpLinearClamp,p,0.).rgb+
   .1*textureSampleLevel(mip2,smpLinearClamp,p,0.).rgb+.12*textureSampleLevel(mip3,smpLinearClamp,p,0.).rgb+
   .14*textureSampleLevel(mip4,smpLinearClamp,p,0.).rgb+.17*textureSampleLevel(mip5,smpLinearClamp,p,0.).rgb;
  x=max(x+.2*(x-m),vec3f(0.))+haze*.35;
  x=srgb(aces(x*hole.exposure)*(1.-.3*dot(p-.5,p-.5)));
  let noise=textureSampleLevel(grain,smpLinearRepeat,input.pos.xy/512.,0.).r-.5;
  return vec4f(x+vec3f(noise*.008),1.);
 }`+CM});if(await ge.pipelinesReady(),[h,x,...m,v].some(A=>!A.pipeline))throw new Error("starfield pipeline unavailable");let M="",E=0,b=!1;ge.device.lost.then(()=>b=!0),ge.device.addEventListener("uncapturederror",()=>b=!0);let y=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let A of[d,f,p,...g])A.destroy();M="",E=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(A,T,S,w,C,D,I,k,L,R,F,O){if(b)throw new Error("WebGPU device lost");if(e)return;(A!==t.width||T!==t.height)&&(t.width=A,t.height=T);let N=Math.max(2,Math.round(A*F)),j=Math.max(2,Math.round(T*F)),ft=O+[...S.elements,A,T,N,C,D,I].map(ot=>ot.toFixed(5)).join(",");E=M===ft?E+1:0,M=ft,d.resize(N,j),p.resize(A,T),f.resize(A,T);let[St,zt]=y[E%8];Object.assign(l.values,{camera:S,span:[w.x,-w.y],jitter:[St/N,zt/j],spin:D,radius:C,latitude:I,inner:k,delta:O==="ultra"?.057:O==="economy"?.16:E>2?.069:F<.88?.146:.102,t:L,history:Math.min(.84,E/(E+1)),exposure:R,norm:qc(D),brightness:EM}),ge.beginFrame(),h.render({colorViews:[d],clear:xo}),x.render({colorViews:[p],clear:xo});for(let ot=0;ot<g.length;ot++){let q=g[ot];q.resize(Math.max(A>>ot+1,2),Math.max(T>>ot+1,2)),m[ot].render({colorViews:[q],clear:xo})}if(n){s.resize(A,T)&&(i?.destroy(),i=null);let ot=Math.ceil(A/64)*256;i??=ge.device.createBuffer({size:ot*T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),v.render({colorViews:[s],clear:xo}),ge.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:ot},[A,T])}else v.render({colorViews:[ge.context.getCurrentTexture().createView()],clear:xo});ge.submit(),[f,p]=[p,f],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let ot=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(ot,ot.length/(T*4),T),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{b=!0})):t.dataset.ready||(t.dataset.ready="pending",ge.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{b=!0}))}}}var t0=`in vec2 uv0;
out vec4 color;
uniform sampler2D wide,field;
uniform mat3 basis,home;
uniform vec2 size;
uniform float r0,a,elev,exposure;
void main(){
 vec3 d=normalize(basis*vec3((uv0-.5)*size,-1.));
 vec3 n=home*d;
 vec2 p=n.xy/max(.01,-n.z);
 vec2 center=vec2(0.,.114);
 float k=clamp(r0/26.,.03,8.);
 vec2 q=(p-center)*k+center;
 q.y+=clamp(elev-.09,-.3,.3)*.16;
 q.x+=(a-.94)*.08;
 vec2 uv=q/vec2(2.04,1.02)+.5;
 float m=max(abs(uv.x-.5),abs(uv.y-.5));
 float seam=smoothstep(.42,.5,m);
 vec3 c=texture(wide,uv).rgb;
 vec2 st=vec2(atan(d.x,-d.z)*.15915494,.5+asin(d.y)*.31831);
 vec3 stars=texture(field,st).rgb;
 c=mix(c,vec3(.014,.02,.036)+stars*.64,seam);
 color=vec4(exposure<0.?vec3(.009,.013,.024)+stars*.8:c*sqrt(max(exposure,0.)),1.);
}
`;var e0=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
// Integrate the angular motion as a vector to avoid singularities at the poles.
precision highp float;
in vec2 uv0;
uniform mat3 basis;
uniform vec2 size;
uniform float r0,a,elev,inner,stepAngle;
layout(location=0) out vec4 disk;
layout(location=1) out vec4 sky;
vec4 accel(vec4 x,float J,float K,float aa,float Q){
  float u=x.x, m=x.z;
  return vec4(u*(aa-J+u*(3.*K-2.*aa*Q*u)), -(J+2.*aa*m*m)*x.yzw+vec3(0.,aa*m,0.));
}
vec2 rotate2(vec2 v,float w){
  float c=cos(w),s=sin(w);
  return vec2(c*v.x+s*v.y,c*v.y-s*v.x);
}
void main(){
  vec3 d=normalize(basis*vec3((uv0-.5)*size,-1.));
  float c=cos(elev),s=sin(elev);
  float aa=a*a,rr=r0*r0,D=rr-2.*r0+aa,S=rr+aa*s*s,A=(rr+aa)*(rr+aa)-aa*D*c*c;
  // Orthonormal frame of a locally non-rotating observer
  float L=d.x*c*sqrt(A/S), E=sqrt(D*S/A)+2.*a*r0*L/A;
  float b=L/E, pt=sqrt(S)*d.y/E;
  float Q=pt*pt+s*s*(b*b/(c*c)-aa),J=Q+b*b,K=Q+(b-a)*(b-a);
  vec4 x=vec4(1./r0,0.,s,c);
  vec4 v=vec4(-d.z*sqrt(D*S)/(rr*E),b/c,pt*c,-pt*s);
  float cap=1./(1.+sqrt(1.-aa));
  float h=stepAngle*inversesqrt(max(J+aa,0.8));
  float twist=0.,travel=0.;
  disk=vec4(0.); sky=vec4(0.);
  vec4 acc=accel(x,J,K,aa,Q);
  for(int i=0;i<196;i++){
    vec4 old=x;
    v+=acc*(.5*h);
    x+=h*v;
    acc=accel(x,J,K,aa,Q);
    v+=acc*(.5*h);
    float u=.5*(old.x+x.x);
    float drag=h*a*u*(2.-a*b*u)/max(1.-2.*u+aa*u*u,.006);
    if(old.z*x.z<=0.){
      float f=old.z/(old.z-x.z);
      float inv=mix(old.x,x.x,f);
      if(inv>.018 && inv<1./inner){
        vec2 polar=normalize(mix(old.yw,x.yw,f));
        vec2 hit=rotate2(polar,twist+drag*f)/inv;
        if(dot(disk.xy,disk.xy)==0.) disk.xy=hit;
        else if(dot(disk.zw,disk.zw)==0.) disk.zw=hit;
        if(inv>.13) break;
      }
    }
    twist+=drag;travel+=stepAngle;
    if(x.x>=cap)break;
    if(x.x<=0.){
      vec3 n=normalize(mix(old.yzw,x.yzw,old.x/(old.x-x.x)));
      n.xz=rotate2(n.xz,twist);
      sky.xyz=n;
      break;
    }
  }
  sky.w=travel;
}
`;var n0=`precision highp float;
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
//BLACKBODY
uniform float norm,brightness;
float fluxTerm(float x,float x0,float xi,float xj,float xk){
  if(abs(xi)<1e-6) return 0.;
  return 3.*(xi-a)*(xi-a)/(xi*(xi-xj)*(xi-xk))*log((x-xi)/(x0-xi));
}
// Page-Thorne flux normalised so the brightest ring is 1; zero inside the ISCO.
float diskFlux(float r){
  if(r<inner) return 0.;
  float t=acos(clamp(a,-1.,1.));
  float x1=2.*cos((t-3.14159265)/3.),x2=2.*cos((t+3.14159265)/3.),x3=-2.*cos(t/3.);
  float x=sqrt(r),x0=sqrt(inner);
  float bracket=x-x0-1.5*a*log(x/x0)-fluxTerm(x,x0,x1,x2,x3)-fluxTerm(x,x0,x2,x1,x3)-fluxTerm(x,x0,x3,x1,x2);
  float xx=x*x;
  return 1.5*max(bracket,0.)/(xx*xx*(xx*x-3.*x+2.*a))*norm;
}
// Blackbody at the observed temperature g*T, intensity flux*g^4, opacity from optical depth.
vec4 emitDisk(vec2 hit,float b){
  float r=length(hit);
  if(r<inner-.015||r>53.) return vec4(0.);
  float omega=1./(pow(r,1.5)+a);
  float angle=atan(hit.y,hit.x)-time*omega*.65;
  vec2 p=vec2(cos(angle),sin(angle));
  float dr=log(r);
  float swirl=dr+.009*noise2(p*4.+dr*17.)+.002*noise2(p*17.+dr*60.);
  float w=sin(angle-2.*dr);
  float n=(noise2(vec2(swirl*53.,w*1.7))-.5)*1.3+(noise2(vec2(swirl*186.,w*4.4))-.5)*1.36+(noise2(vec2(swirl*578.,w*12.))-.5)*1.28+(noise2(vec2(swirl*1136.,w*25.))-.5)*.8;
  float env=smoothstep(inner,inner*1.25,r)*(1.-smoothstep(.55*22.,22.,r));
  float dens=mix(.1,1.,smoothstep(-.5,.55,n*1.2))*env;
  float g=sqrt(max(1.-3./r+2.*a/pow(r,1.5),.008))/(1.+a/pow(r,1.5))/max(.12,1.+omega*b);
  float flux=diskFlux(r);
  float g2=g*g;
  vec3 emission=blackbody(g*9000.*pow(max(flux,0.),.25))*(brightness*flux*g2*g2);
  float opacity=1.-exp(-dens*3.);
  return vec4(emission*opacity,opacity);
}
void main(){
  vec4 sk=texture(skies,uv0);
  vec4 hit=texture(disks,uv0);
  vec3 col=vec3(0.);
  vec3 d=normalize(basis*vec3((uv0-.5)*size,-1.));
  float b=d.x*r0*cos(elev)*inversesqrt(max(.05,1.-2./r0+a*a/r0/r0));
  if(dot(sk.xyz,sk.xyz)>.36) col+=heavens(sk.xyz);
  if(dot(hit.zw,hit.zw)>1.){
    vec4 disk=emitDisk(hit.zw,b);
    col=col*(1.-disk.a)+disk.rgb;
  }
  if(dot(hit.xy,hit.xy)>1.){
    vec4 disk=emitDisk(hit.xy,b);
    col=col*(1.-disk.a)+disk.rgb;
  }
  color=vec4(min(col,vec3(16.)),1.);
}
`;var LM=`
 varying vec3 n;
 uniform sampler2D stars,galaxy;
 uniform vec3 L,tint;
 uniform float power,disk;
 void main(){
  vec3 R=normalize(n);
  vec3 d=R;
  d.xy=mat2(.737,.676,-.676,.737)*d.xy;
  d.yz=mat2(.96,-.28,.28,.96)*d.yz;
  vec2 uv=vec2(atan(d.x,-d.z)*.15915494+.56,.5+asin(clamp(d.y,-1.,1.))*.31830988);
  vec3 bg=texture2D(galaxy,uv,2.).rgb,pt=texture2D(stars,uv,1.).rgb;
  float y=dot(bg,vec3(.3,.5,.2));
  vec3 sky=pow(y,2.1)*vec3(.40,.42,.47)*.6+pt*pt*.96*.5;
  // The glow lobe is wide because the lensed disk arcs over and under the hole, so it lights faces turned away too.
  float lobe=exp((dot(R,L)-1.)/.5);
  float az=.5+.5*dot(normalize(R.xz+1e-4),normalize(L.xz+1e-4));
  float dy=R.y-L.y;
  float band=exp(-dy*dy/.084)*az*az*az;
  gl_FragColor=vec4(sky*.55+tint*power*(.5*lobe+.1*band)*disk,1.);
 }`;function i0(n,t,e,i){let s=new ra(n),r={stars:{value:e},galaxy:{value:i},L:{value:new V(0,0,1)},tint:{value:new Wt},power:{value:1},disk:{value:1}},a=new Hi;a.add(new se(new vn(10,32,16),new Re({uniforms:r,side:$e,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:LM})));let o=null,c=null;return{clear(){o&&(o.dispose(),o=null),c=null,t.environment=null},update(l,h,u,d,f){if(!e.image?.width||!i.image?.width||c&&c.key===f&&c.size===d)return;r.tint.value.copy(l),r.power.value=h,r.disk.value=u;let p=o;o=s.fromScene(a,0,.1,100,{size:d}),p&&p.dispose(),t.environment=o.texture,c={size:d,key:f}},dispose(){this.clear(),s.dispose()}}}var DM=n0.replace("//BLACKBODY",Qm),W=(...n)=>new V(...n),ht=Dt.clamp,ke=n=>1+Math.sqrt(1-n*n);function je(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var FM="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function s0(n){let t=new kc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),a=null,o=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(o=!0,Jm(!!s).then(lt=>{a=lt,n.before(lt.canvas)}).catch(lt=>console.warn("Using WebGL 2",lt)).finally(()=>o=!1)),c==="webgl"&&(s=!1);let l=new Hi,h=new ln(54,1,.025,1e5),u=new yi,d=u.load(Xe("orbit.webp")),f=Bc(),p=null,g=u.load(Xe("milkyway.jpg"));g.wrapS=nn;let x=i0(t,l,f,g),m=new xn(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,Mi);m.wrapS=m.wrapT=nn,m.magFilter=m.minFilter=qe,m.needsUpdate=!0;let _=(lt=1)=>new jn(1,1,{count:lt,type:ms,depthBuffer:!1}),v=_(2),M=_(),E=Array.from({length:6},()=>[_(),_()]),b={basis:{value:new ie},size:{value:new $t},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function y(lt,rt){let _t={...b};for(let Ot in rt)_t[Ot]={value:rt[Ot]};let yt=new Re({glslVersion:oo,vertexShader:FM,fragmentShader:lt,uniforms:_t,depthWrite:!1,depthTest:!1}),B=new se(new yn(2,2),yt);return B.frustumCulled=!1,B}let A=y(e0),T=y(DM,{disks:v.textures[0],skies:v.textures[1],galaxy:p,stars:f,grit:m,norm:1,brightness:9}),S=new ie().setFromMatrix4(new Yt().makeRotationFromEuler(new ue(-.114,.072,-.145,"ZXY"))).transpose(),w=y(t0,{home:S,wide:d,field:f,exposure:1}),C=y(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new $t}),D=y(`in vec2 uv0;out vec4 color;
 uniform sampler2D src,b0,b1,b2,b3,b4,b5,grit;
 uniform float exposure;
 void main(){
  vec3 x=texture(src,uv0).rgb;
  vec3 sharp=x-texture(b0,uv0).rgb;
  vec3 haze=texture(b0,uv0).rgb*.09+texture(b1,uv0).rgb*.08+texture(b2,uv0).rgb*.1+texture(b3,uv0).rgb*.12+texture(b4,uv0).rgb*.14+texture(b5,uv0).rgb*.17;
  x=max(x+.15*sharp,0.)+haze*.35;
  // ACES filmic fit, then the sRGB transfer curve
  x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*(x*exposure/.6);
  x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);
  x=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);
  x*=1.-.3*dot(uv0-.5,uv0-.5);
  x=mix(1.055*pow(x,vec3(1./2.4))-.055,x*12.92,vec3(lessThanEqual(x,vec3(.0031308))));
  color=vec4(x+(texture(grit,gl_FragCoord.xy/512.).r-.5)*.008,1.);
 }`,{src:M.texture,grit:m,exposure:1.04,...Object.fromEntries(E.map((lt,rt)=>["b"+rt,lt[1].texture]))}),I="adaptive",k="Initializing",L,R,F="",O=0,N=s?.34:.95;function j(){let lt=I==="ultra",rt=I==="economy",_t=lt?s?235e4:6e6:rt?11e5:s?145e4:34e5,yt=lt?1.42:rt?.74:1,B=lt?2.75:rt?1.1:s?1.35:2,Ot=Math.min(devicePixelRatio*yt,B,Math.sqrt(_t/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));L=Math.round(innerWidth*Ot),R=Math.round(innerHeight*Ot),t.setSize(L,R,!1),h.aspect=L/R,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Lt=2*Math.tan(h.fov*Math.PI/360);b.size.value.set(Lt*h.aspect,Lt),F=""}t.autoClear=!1,j(),window.addEventListener("resize",j);function ft(lt=1){let rt=t.toneMapping,_t=t.toneMappingExposure;t.toneMapping=$l,t.toneMappingExposure=1.04*lt,t.render(l,h),t.toneMapping=rt,t.toneMappingExposure=_t}function St(lt,rt){t.setRenderTarget(rt),t.render(lt,h)}let zt=0;function ot(lt,rt,_t,yt,B,Ot=1,Lt=!1,Gt=!1){let Ct=b.basis.value;Ct.setFromMatrix4(new Yt().makeRotationFromQuaternion(B)),b.r0.value=rt,b.elev.value=yt,b.a.value=_t;let Z=I==="ultra",ut=I==="economy",dt=Z?1:ut?.48:s?.66:N;if(Gt){k="WebGL 2 \xB7 Solar System",w.material.uniforms.exposure.value=-1,St(w,null),t.clearDepth(),ft(),F="";return}if(a)try{if(a.render(L,R,Ct,b.size.value,rt,_t,yt,je(_t),lt,Ot,dt,I),a.canvas.dataset.ready==="yes"){k="starfield \xB7 WebGPU",t.setRenderTarget(null),t.clear(),ft(Ot);return}}catch(H){a.canvas.remove(),a=null,console.warn("WebGL 2 fallback",H)}if(!r||o||a||s&&!Lt&&!Z&&Math.abs(_t-.94)<.001){k=o?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",w.material.uniforms.exposure.value=Ot,St(w,null),t.clearDepth(),ft(a?1:Ot),F="";return}k="WebGL 2 \xB7 Kerr tracer",p||(p=u.load(Xe("milkyway.jpg")),p.wrapS=nn,T.material.uniforms.galaxy.value=p);let qt=[...Ct.elements,rt,_t,yt,L,R].map(H=>H.toFixed(5)).join(","),Vt=qt!==F;zt=Vt?0:zt+1;let z=zt===2&&!ut&&!Z;T.material.uniforms.norm.value=qc(_t);let P=b;if(P.a.value=_t,P.inner.value=je(_t),P.r0.value=rt,P.time.value=lt,P.elev.value=yt,Vt||z||Lt){let H=z||Lt?Math.min(1,(s?900:2300)/L):Z?1:s?Math.min(.4,N):dt,Q=Math.round(L*H),at=Math.round(R*H);v.setSize(Q,at),M.setSize(Q,at),P.stepAngle.value=z||Lt||Z?.052:s||ut||N<.89?.154:.102,St(A,v),F=qt}if(Vt||z||Lt||!s||lt-O>.5){St(T,M),O=lt;let H=M,Q=C.material.uniforms;E.forEach(([at,et],Ht)=>{let vt=Math.max(2,M.width>>Ht+1),Ut=Math.max(2,M.height>>Ht+1);at.setSize(vt,Ut),et.setSize(vt,Ut),Q.src.value=H.texture,Q.shift.value.set(.82/vt,0),St(C,at),Q.src.value=at.texture,Q.shift.value.set(0,.82/Ut),St(C,et),H=et})}D.material.uniforms.exposure.value=Ot,St(D,null),t.clearDepth(),ft()}function q(lt){let rt=!lt||I==="ultra"?1:I==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(N*10)/10)),_t=Math.round(L*rt),yt=Math.round(R*rt);(n.width!==_t||n.height!==yt)&&t.setSize(_t,yt,!1)}function K(){for(let lt of[v,M,...E.flat()])lt.dispose();a?.suspend(),p&&(p.dispose(),T.material.uniforms.galaxy.value=null,p=null),x.clear(),f.dispose(),d.dispose(),m.dispose(),t.renderLists.dispose(),F="",zt=0,k="Local atmosphere \xB7 WebGL 2"}function it(){a?.canvas.remove(),a=null,F="",j()}return{renderer:t,camera:h,scene:l,render:ot,ships:ft,environment:x,hdr:r,suspend:K,surfaceSize:q,slow:s,restore:it,profile:lt=>{I=lt,j()},ultra:()=>I==="ultra",backend:()=>k+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>d.image?.width,quality:lt=>N=lt}}var hi={z:5.56,radius:.65,rim:.775,outerY:-1.062},gf=.86,xf=.483,ha=[-gf,1.304,xf-.032],yf=[0,1.438,-26.19],r0=3.194,ys=8.205;function vf(n){return n?-.82:-.988}var a0=18.5/178.39099;var _f=(n,t=!1)=>(t?.017:.005)*n;var ir=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*.24+e.seconds*18e-5,.12);function yo(n,t,e,i,s=!1,r=null,a=null,o=100){let c=n.clone(),l=[],h=0,u=null,d=r?.clone()||n.clone().setScalar(0);function f(L,R,F={}){l.push({start:c,end:c,length:0,time:h,seconds:L,rate0:0,rate1:0,label:R,...F}),h+=L}d.length()*i>.001&&(f(2,"Arresting drift",{brake:!0}),l[0].rate0=d.length()*i,c=c.clone().addScaledVector(d,1/4.4));let p=c.clone().sub(t).multiplyScalar(i),g=p.dot(e),x=p.clone().addScaledVector(e,-g);function m(L,R,F,O){let N=L.distanceTo(c)*i;if(N<1e-5)return;let j=2*N/(R+F),ft=L.clone().sub(c).normalize().multiplyScalar((F-R)/j);l.push({start:c,end:L,length:N,time:h,seconds:j,rate0:R,rate1:F,label:O,accel:ft}),h+=j,c=L}function _(L,R,F){let O=Math.min(R,Math.sqrt(L.distanceTo(c)*i*.022)),N=c.clone();m(N.clone().lerp(L,.15),0,O,F),m(N.clone().lerp(L,.85),O,O,F),m(L,O,0,F)}let v=L=>t.clone().addScaledVector(e,L/i),M=c.distanceTo(t)*i,E=s?86:Math.max(15,Math.min(105,M)),b=v(E),y=b.clone().sub(c).multiplyScalar(i),A=p.clone().addScaledVector(y,Math.max(0,Math.min(1,-p.dot(y)/Math.max(y.lengthSq(),1e-10)))),T=(g<0||g<46&&x.length()>3)&&A.length()<45;if(T){let L=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),R=55;if(M<65)_(v(g).addScaledVector(L,55/i),1.5,"Ring clearance");else for(;R<400;R+=5){let F=y.clone().addScaledVector(L,R);if(p.clone().addScaledVector(F,Math.max(0,Math.min(1,-p.dot(F)/F.lengthSq()))).length()>45)break}b.addScaledVector(L,R/i)}let S=c.distanceTo(b)*i,w=Math.max(0,o-ir({legs:l})-1.6),C=_f(i,!0),D=Math.min(.12*i,Math.sqrt(S*C),w/(2*.24));if(S>=36&&M>105&&D>.5){let ot=function(q,K,it,lt,rt){m(q,K,it,rt),Object.assign(l.at(-1),{drive:lt,boost:!0})},L=D/C,R=c.clone(),F=b.clone().sub(R).normalize(),O=.5*D*L,N=q=>R.clone().addScaledVector(F,q/i),j=h,ft=a?F.clone().set(0,0,-1).applyQuaternion(a):null,St=ft?a.clone().setFromUnitVectors(ft,F).multiply(a):null,zt=ft?Math.max(1.5,.9+ft.angleTo(F)*6):21;f(zt,"Aligning for burn"),ot(N(O),0,D,1,"Main burn"),S-2*O>1e-5&&ot(N(S-O),D,D,0,"Rendezvous"),ot(b,D,0,-1,"Braking"),f(2.6,"Settling",{drive:0,boost:!0}),u={dir:F,turnStart:j,turnSeconds:zt,pointing:St,finish:h,peak:D}}else S>1e-5&&_(b,2.4,"Rendezvous");let I=u?.finish||0;h-I<21&&f(21-(h-I),"Turning aft"),T&&_(v(E),2.4,"Port alignment");let k=h;if(!s){let L=E-15,R=.074,F=.115,O=L-.75;if(O>F*F/(2*R)){let N=Math.sqrt(R*O+.5*F*F),j=30-((2*N-F)/R+.75/F);j>0&&f(j,"Holding clear"),m(v(E-.5*N*N/R),0,N,"Closing"),m(v(15+.75),N,F,"Braking for contact"),m(v(15),F,F,"Soft capture")}else f(30,"Holding clear"),_(v(15),F,"Soft capture")}return{legs:l,cruise:u,entryVelocity:d,spinStart:k,contact:h,duration:s?h:h+12}}function o0(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function Mf(n,t=!1){let e=[],i=new Ae,s=[];for(let o=0;o<88;o++){let c=o*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new fe(s,3));for(let o of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=W(l?o*.37:o,l,.07*c).normalize(),u=c>0?W(o*30,l<0?4:14,-98):W(o*20,l<0?5:16,-198);t&&u.set(o*29,l*3.3,c*3.65);let d={strength:{value:0},phase:{value:0}},f=new Re({transparent:!0,depthWrite:!1,blending:Os,uniforms:d,vertexShader:`
    uniform float phase,strength;
    varying float alpha;
    void main(){
     float d=fract(position.z+phase);
     vec3 p=vec3(position.xy*(.55+d*6.),d*(13.+14.*strength));
     vec4 mv=modelViewMatrix*vec4(p,1.);
     alpha=strength*(1.-d)*(.36+.24*d);
     gl_PointSize=clamp((1.1+d*3.1)*190./-mv.z,1.,27.);
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float alpha;
    void main(){
     vec2 q=gl_PointCoord*2.-1.;
     gl_FragColor=vec4(.64,.81,.94,alpha*exp(-3.2*dot(q,q)));
    }`}),p=new ls(i,f);p.name=t?"Endurance RCS":"Ranger RCS",t&&p.scale.setScalar(.23),p.position.copy(u),p.quaternion.setFromUnitVectors(W(0,0,1),h),p.frustumCulled=!1,p.visible=!1,n.add(p),e.push({puff:p,side:o,aft:c,vertical:l,uniforms:d})}let r=W(),a=0;return(o,c,l,h=0,u=!1)=>{let d=Math.max(.001,o-a),f=c?c.clone().sub(r).divideScalar(d):W();c?r.copy(c):r.set(0,0,0),t&&f.set(-f.x,f.y,-f.z).applyAxisAngle(W(0,0,1),-h),a=o;for(let{puff:p,side:g,aft:x,vertical:m,uniforms:_}of e){let v=m?m*(x*f.x-g*f.z):-x*g*f.y,M=l?m?-m*l.y:-g*l.x:0,E=l&&!m&&(u||x<0)?Math.max(0,-x*l.z):0,b=Math.max(v>55e-6?Math.sqrt(v*65):0,Math.sqrt(Math.max(0,M+E)*3)),y=o*1.63%1<Math.min(1,.24+b*.58)||b>=1,A=b>.005&&y?Math.min(1,.41+b*.62):0;if(!t&&!m){let T=W(g,0,x*(E>1e-4?1.5:.07)).normalize();p.quaternion.setFromUnitVectors(W(0,0,1),T)}_.strength.value=c?Math.max(A,_.strength.value*Math.exp(-d*7)):0,_.phase.value=o%100*4.8,p.visible=_.strength.value>.04}}}function c0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ae,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=l0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let p=l0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function l0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ue(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let g=h.getComponent(d,p);o.setComponent(d+u,p,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var vo=new V;function ti(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;vo.copy(t),vo[i]=0,vo.normalize();let l=.5*a/(a+o),h=1-vo.angleTo(n)/c;return Math.sign(vo[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Xc=class n extends gn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new V,x=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[_+0]=ti(g,l,"z","y",r,i),f[_+1]=1-ti(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[_+0]=1-ti(g,l,"z","y",r,i),f[_+1]=1-ti(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[_+0]=1-ti(g,l,"x","z",r,t),f[_+1]=ti(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[_+0]=1-ti(g,l,"x","z",r,t),f[_+1]=1-ti(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[_+0]=1-ti(g,l,"x","y",r,t),f[_+1]=1-ti(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[_+0]=ti(g,l,"x","y",r,t),f[_+1]=1-ti(g,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var h0=new Set;function u0(n){for(let t of h0)t.clearcoat>0!==n&&(t.clearcoat=n?.15:0,t.needsUpdate=!0)}function Yc(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let a=0;a<i.length;a+=2)i[a]=t()*255,i[a+1]=t()*105;for(let a=0;a<700;a++){let o=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let u=Math.floor(o+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*u+1]=174+t()*80}}let s=new xn(i,e,e,Hs);s.magFilter=qe,s.minFilter=_i,s.generateMipmaps=!0,s.wrapS=s.wrapT=nn,s.needsUpdate=!0;let r=new zs({vertexColors:!0,side:Oe,roughness:.55,metalness:.15,specularIntensity:.7,clearcoat:.15,clearcoatRoughness:.4});return h0.add(r),r.onBeforeCompile=a=>{a.uniforms.finishGrain={value:s},a.vertexShader=`varying vec3 panelPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPosition = position;`),a.fragmentShader=`varying vec3 panelPosition;
uniform sampler2D finishGrain;
`+a.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 surfaceUv=vec2(panelPosition.x+.756*panelPosition.z,panelPosition.y+.347*panelPosition.z);
   vec2 imperfection=texture2D(finishGrain,surfaceUv*1.41).rg;
   float mottling=texture2D(finishGrain,surfaceUv*.041).r;
   float wear=texture2D(finishGrain,surfaceUv.yx*.578).g;
   float scratch=smoothstep(.59,.87,imperfection.g)+smoothstep(.62,.95,wear)*.6;
   diffuseColor.rgb*=.86+.18*imperfection.r+.1*mottling;
   diffuseColor.rgb+=vec3(.03,.028,.026)*scratch;
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*(.9+.3*imperfection.r+.1*mottling)-.2*min(scratch,1.),.2,.95);
  `).replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   metalnessFactor=clamp(metalnessFactor+.35*min(scratch,1.),0.,1.);
  `).replace("#include <normal_fragment_maps>",`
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
  `)},r}var re=1777705,Bt=5726059,On=15131094,Qe=15767866,It=461586,UM=[Yc(),new cn({vertexColors:!0,side:Oe,toneMapped:!1})];function de(n,t=0,e=0,i=0){let s=new pn;return n.add(s),s.position.set(t,e,i),s}function ye(n){let t=[[],[]];function e(l,h,u,d,f,p=0,g=0,x=0,m=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(p),l.rotateY(g),l.rotateZ(x),l.translate(u,d,f),n.userData.solid?.(l);let _=new Wt(h),v=l.attributes.position.count,M=new Float32Array(3*v);for(let E=0;E<v;E++)_.toArray(M,E*3);l.setAttribute("color",new Ue(M,3)),t[+m].push(l)}function i(l,h,u,d,f,p,g,x=0,m=0,_=0,v=0,M=0){e(v?new Xc(f,p,g,1,v):new gn(f,p,g),l,h,u,d,x,m,_,M)}function s(l,h,u,d,f,p,g=Math.PI/2,x=0,m=0,_=16,v=f,M=0){e(new cs(f,v,p,_),l,h,u,d,g,x,m,M)}function r(l,h,u,d,f,p,g=0,x=0,m=0,_=64,v=0){e(new Qa(f,p,6,_),l,h,u,d,g,x,m,v)}function a(l,h,u,d=.04,f=6){let p=W(...h),g=W(...u),x=p.clone().lerp(g,.5),m=new cs(d,d,p.distanceTo(g),f);m.applyQuaternion(new ae().setFromUnitVectors(W(0,1,0),g.sub(p).normalize())),e(m,l,...x.toArray())}function o(l,h,u,d,f){let p=new Ae;p.setAttribute("position",new fe([...h,...u,...d,...d,...f,...h],3)),p.computeVertexNormals(),e(p,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let u=new se(c0(l),UM[h]);u.geometry.userData.pieces=l.map(d=>d.attributes.position.count),u.castShadow=u.receiveShadow=!h,n.add(u)}}),t=[[],[]],n}return{box:i,cyl:s,rod:a,patch:o,tor:r,finish:c,add:e,par:n}}var bf;function ui(n,t,e,i,s,r,a,o=1){if(!bf){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,0,64,64,64);for(let[d,f]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])u.addColorStop(d,"rgba(255,255,255,"+f+")");h.fillStyle=u,h.fillRect(0,0,128,128),bf=new Qn(l)}let c=new Wa(new Yr({toneMapped:!1,map:bf,color:a,opacity:o,depthWrite:!1,blending:Os,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function f0(n){let t=de(n),e=de(t),i=a0,s=!1,r=[],a={value:W(-.54,.88,.53).normalize()},o={dir:W(-.57,.96,.46).normalize(),keyLight:{value:W(1,.79,.58)},starlight:{value:1},diskWrap:{value:0}},c=fetch(Xe("ship.bin")).then(I=>I.arrayBuffer()).then(I=>{let k=new Float32Array(I);if(k.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let L=new Ae,R=new Fs(k,8);for(let[N,j,ft]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])L.setAttribute(N,new os(R,j,ft));let F=new Re({side:Oe,uniforms:{sun:a,...o},vertexShader:`
    varying vec3 p,N,eye;
    varying float shade,pane;
    attribute float occlusion,glass;
    void main(){
      p=position;N=normal;shade=occlusion;pane=glass;
      vec4 v=modelViewMatrix*vec4(position,1.);
      eye=normalize(-v.xyz)*normalMatrix;
      gl_Position=projectionMatrix*v;
    }
  `,fragmentShader:`
   varying vec3 p,N,eye;
   varying float shade,pane;
   uniform vec3 sun,keyLight;
   uniform float starlight,diskWrap;
   float random(vec2 v){return fract(sin(dot(v,vec2(23.41,47.78)))*5678.5);}
   void main(){
    vec3 n=normalize(N);
    float x=abs(p.x),y=p.y,h=p.z;
    // Cut through the printed aft bulkheads for the walk-through. The outer
    // aft skin keeps its plating and opens only at the round hatch.
    bool skin=y<48.&&n.y<-.6;
    if(y<95.&&x<8.15&&h>1.63&&h<19.76&&(!skin||length(vec2(x,h-9.71))<6.5))discard;
    vec2 uv=abs(n.z)>.44?p.xy:(abs(n.y)>.68?p.xz:p.yz);
    bool vent=y<54.&&x>10.&&x<26.&&h>4.5&&h<14.5;
    bool collar=(y>175.4&&x<20.5)||(x>18.8&&y>194.)||(x>36.&&y<162.)||(y>151.&&x>19.5+(175.-y)*.38);
    bool bottom=n.z<-.31||h<3.7||y>216.3;
    bool frame=vent||bottom||collar||y<47.7||(y>55.6&&y<57.3);
    // Sparse access joints follow the canopy shoulders. No tiled grid
    // across the nose. Fade sub-pixel engraving instead of widening it.
    float shoulder=abs(x-18.2-max(0.,y-146.)*.17);
    float joint=min(shoulder,min(abs(y-76.),min(abs(y-111.5),abs(y-151.))));
    float px=max(.01,fwidth(joint));
    float seam=(1.-smoothstep(.012,.036+px*.5,joint))*min(1.,.11/px);
    float variation=.018*random(floor(vec2(x*.046,y*.028)));
    vec3 base=frame?vec3(.034,.04,.05):vec3(.77,.755,.696);
    if(!frame&&n.z>.35&&x>27.5)base*=mix(.85,.37,smoothstep(27.5,31.,x));
    if(y<76.&&h>21.5&&x<28.)base=vec3(.036,.054,.072);
    if(y<75.&&y>55.&&h>20.)base=mix(vec3(.07,.084,.093),vec3(.56,.57,.53),smoothstep(20.8,21.52,h));
    if(y>=173.&&y<176.)base*=.29;
    if(x>27.&&x<34.&&y>93.&&y<108.&&h<14.)base*=.17;
    if(y>199.&&x>17.&&h<16.)base*=.18;
    if(y<52.&&x>9.&&n.y<-.6)base*=.37;
    float micro=random(floor(uv*8.))*.036*(1.-smoothstep(.09,.5,length(fwidth(uv))));
    base*=1.-seam*(frame?.18:.31)-variation-micro;
    float diff=max(dot(n,sun),0.);
    float edge=pow(1.-abs(dot(normalize(eye),n)),3.);
    // The disk and its lensed arc fill a wide patch of sky, so light wraps past the terminator.
    float wrap=max(dot(n,sun)+.6,0.)/1.6;
    vec3 c=base*(vec3(.23,.27,.325)*(.77+n.z*.23)*starlight+keyLight*(diff*1.14+wrap*.42*diskWrap));
    float spec=pow(max(0.,dot(normalize(sun+normalize(eye)),n)),34.);
    // Broad glossy lobe of the light source plus a thin rim lit from its side.
    vec3 refl=reflect(-normalize(eye),n);
    float lobe=pow(max(0.,dot(refl,sun)),7.)*(frame?.03:.075);
    c+=keyLight*(spec*(frame?.13:.24)+lobe)+edge*(vec3(.061,.074,.09)*starlight+keyLight*.05*(.35+.65*max(dot(n,sun),0.)));
    c*=mix(.12,1.,shade*shade);
    if(pane>.5)c=vec3(.003,.008,.012)+vec3(.052,.087,.11)*edge+spec*spec*vec3(.52,.67,.95);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});L.userData.shell=!0;let O=new se(L,F);O.scale.setScalar(i),O.rotation.x=-Math.PI/2,O.position.set(0,-10*i,8.212+39.69*i),e.add(O),kM(O,k),s=!0}),l=de(e),{box:h,cyl:u,tor:d,finish:f}=ye(l),p=de(l),g=ye(p),x=Mf(l);l.scale.setScalar(i),l.position.set(0,-10*i,8.212+39.69*i);for(let I of[-1,1]){let k=17.87*I;h(It,k,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let F=0;F<5;F++){let O=k+(F-2)*2.56;h(Bt,O,9.3,-46.2,2.27,5.63,.93),h(730163,O,9.3,-45.67,2.04,5.18,.44);for(let N=0;N<3;N++)g.box(12185087,O,7.92+1.39*N,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(ui(l,k,9.2,-44.97,27,15,4896767,.88)),r.push(ui(l,k,9.2,-44.84,16,6.4,14154495,.86));let L=ui(l,k,9.2,-42.85,22,12,7786239,.2);L.userData.jet=!0,r.push(L);let R=I<0?16733748:7208908;h(R,I*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),ui(l,I*45.78,3,-113,6.8,6.8,R,.94);for(let F of[6.8,12.41])h(16764294,I*9.36,F,-40.63,.38,.42,.3,0,0,0,0,1)}g.finish();let m=p.children[0].material=p.children[0].material.clone();h(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let I of[-1,1])h(2369584,I*8.46,4.2,-71.8,.89,7.42,64.7),h(Bt,I*7.57,.26,-72,.32,.13,62);h(re,0,3,-102,17.56,5.61,7),h(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let I=0;I<4;I++){h(1514016,0,.29,-48-I*15,14.95,.11,.17);for(let k of[-1,1])u(Bt,k*2.35,-.52,-113-I*2,.156,.125,0,0,0,8)}Sf(e,!1);let _=ye(e);_.cyl(2369584,0,-.94,hi.z,hi.rim,.236,0,0,0,64),_.finish();let v=de(e,0,-.87,ys),M=de(v,0,.87,-8.205),E=de(M);E.scale.setScalar(i),E.position.copy(l.position);let b=ye(E);b.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),b.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let I=0;I<12;I++){let k=I*Math.PI/6;b.box(Bt,7.6*Math.cos(k),9.71+7.6*Math.sin(k),-39.8,1.8,1.38,.54,0,0,k)}b.cyl(It,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[I,k]of[[7.52,Bt],[6.88,10063484],[4.82,Bt],[4.14,re]])b.tor(k,0,9.71,-39.69,I,.32,0,0,0,32);for(let I=0;I<12;I++){let k=I*Math.PI/6;b.box(Bt,5.78*Math.cos(k),9.71+5.78*Math.sin(k),-39.7,.76,1.43,.41,0,0,k)}b.finish();let y=de(M,0,0,9.21-1),A=ye(y),T=10265767,S=13289145;A.cyl(re,0,0,.085,.855,.155,Math.PI/2,0,0,64),A.cyl(Bt,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),A.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let I=0;I<6;I++)A.tor(I%2?re:Bt,0,0,.357+I*.051,.619,.023);A.cyl(T,0,0,.83,.917,.124,Math.PI/2,0,0,64),A.cyl(It,0,0,.905,.832,.042,Math.PI/2,0,0,64),A.cyl(Bt,0,0,.918,.635,.019,Math.PI/2,0,0,64),A.cyl(re,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[I,k,L,R]of[[.153,.82,.039,S],[.77,.873,.023,Bt],[.892,.878,.023,S],[.942,.753,.018,T],[.956,.69,.044,It],[.939,.598,.021,S],[.949,.186,.018,Bt]])A.tor(R,0,0,I,k,L);for(let I=0;I<48;I++){let k=I*Math.PI/24,L=Math.cos(k),R=Math.sin(k);if(A.cyl(I%2?re:S,.812*L,.812*R,.927,.019,.016,Math.PI/2,0,0,6),I%4===0&&(A.box(Bt,.369*L,.369*R,.945,.345,.013,.01,0,0,k),A.box(T,.708*L,.708*R,.272,.059,.13,.265,0,0,k,.013)),I%8===0){A.box(4540756,.89*L,.89*R,.82,.073,.314,.087,0,0,k,.015);for(let F of[-1,1])A.box(Qe,.91*L-F*.181*R,.91*R+F*.181*L,.828,.036,.034,.101,0,0,k,.005)}}A.finish();let w=de(v),C=ye(w);C.box(re,0,.88,-.124,1.62,1.78,.086);for(let I=0;I<13;I++)C.box(Bt,0,.078+I*.133,-.172,1.43,.088,.024);for(let I of[-1,1]){C.box(12433838,I*.786,.89,-.18,.064,1.77,.093);for(let k=0;k<5;k++)C.box(Qe,I*.734,.126+k*.36,-.201,.037,.162,.024,0,0,0,0,1)}C.finish();let D=[];for(let I of[-1,1])for(let k of[78,136]){let L=I*(k===78?24:18),R=de(l,L,-1.6,-k);for(let F=0;F<10;F++){let O=ui(R,0,-1-F*6.4,0,12+F*1.75,16+F*2.15,F?9030125:14285567,0);O.userData.strength=1.42*Math.exp(-F*.255),O.renderOrder=3}D.push(R),u(2633528,L,2.1,-k,5.92,6.41,0,0,0,32,5.54),u(It,L,-1.18,-k,5.47,.46,0,0,0,32);for(let F=0;F<3;F++)d(F?re:Bt,L,-1.52,-k,5.41-F*1.16,.27,Math.PI/2,0,0,24)}return f(),{ship:t,body:e,loaded:c,lighting:o,ready:()=>s,update(I,k,L,R,F,O,N,j=1/0,ft=0,St=!1){let zt=Math.sqrt(ft);for(let rt of D)if(rt.visible=zt>.001,rt.visible){rt.scale.y=.57+.49*zt;for(let _t of rt.children)_t.material.opacity=_t.userData.strength*zt*(.96+.04*Math.sin(I*21))}let ot=k>.001;m.color.setScalar(k*k*1.35),p.visible=ot;let q=F?.id===2?.48:.42+(F?.gearHeight||0),K=Dt.smootherstep(F?.hatch||0,0,1);y.scale.z=(1-.79*Dt.smoothstep(j,5,45))*(1-Dt.smoothstep(K,0,.08)),y.visible=y.scale.z>.001,v.rotation.x=K*(Math.PI/2+Math.atan2(q,3.53)),w.position.z=.121*K,M.position.z=-8.205+.121*K,w.scale.y=1+K*(Math.hypot(3.53,q)/1.77-1),e.scale.z=R;let it=o.dir.clone();F&&(it.applyQuaternion(F.local.basis.clone().invert()),it.lerp(W(-.43,.34,-.88).normalize(),1-Dt.smoothstep(F.h,370,1800)).normalize()),it.applyQuaternion(t.quaternion.clone().invert()),a.value.set(it.x,-it.z,it.y);let lt=Math.abs(k);for(let rt of r)rt.visible=ot,rt.userData.jet?(rt.position.z=-42.85+lt*7.8,rt.scale.y=11+lt*14,rt.material.opacity=lt*.86):rt.material.opacity=lt*(.98+Math.sin(42*I)*.045);x(I,L,N,0,St)}}}function Zc(n){let t=de(n),{box:e,cyl:i,tor:s,rod:r,finish:a}=ye(t),o=[],c=Mf(t,!0),l=3290426,h=14078663,u=8750471;for(let f=0;f<12;f++){let p=f*Math.PI/6,g=Math.cos(p),x=Math.sin(p),m=(w,C,D)=>[w*g-C*x,w*x+C*g,D],_=(w,C,D,I,k,L,R,F=0,O=0)=>e(w,...m(C,D,I),k,L,R,0,0,p,F,O),v=[1,5,7,11].includes(f),M=f%3===0,E=f===0||f===6,b=v?11.74:E?11.68:6.78,y=v?5.95:E?3.84:4.83,A=Math.sqrt(32**2-(b*.5)**2)-y;if(_(l,24,0,0,3.8,7.36,6.31,.45),_(h,A,0,0,y*2,b,6.74,.34),v||E)for(let w of[-1,1]){for(let C=0;C<4;C++){let D=A-y+(.5+C)*y*.5;_(C%2?u:h,D,w*4.54,3.39,y*.48,2.25,.16,.031),_(l,D,w*4.54,-3.39,y*.48,2.21,.16);for(let I=0;I<4;I++)_(7829884,D,w*(3.74+.51*I),-3.51,y*.39,.36,.15)}for(let C=0;C<10;C++)_(C%3?h:u,A-y+y*(C+.5)/5,w*b*.5,0,y*.188,.18,6.21);i(l,...m(A,w*4.66,3.56),.75,.53),s(9864567,...m(A,w*4.66,3.89),.59,.094,0,0,0,24)}for(let w of[-1,1]){_(u,A-y+1.4,0,w*3.35,.27,6.31,.19),_(15460057,A-y+2.25,0,w*3.39,1.12,6.36,.16),_(l,A-y+2.18,w*2.35,w*3.5,.57,.58,.13),_(M||v?re:12105649,A+(E?0:1.1),0,w*3.398,E?6.7:7.34,6.22,.13);for(let C=-1;C<2;C++)if(_(M||v?4742514:On,A+(E?0:1.09),C*2.036,w*3.499,E?6.44:7.07,1.83,.12),M||v)for(let D=0;D<8;D++)_(8492193,A-(E?3.12:1.96)+D*.87,C*2.036,w*3.584,.04,1.72,.035);for(let C=0;C<4;C++)_(C===2&&f%2?10979936:12764352,A+y*(C-1.5)*.49,w*3.403,0,2.2,.15,5.75),_(l,A+y*(C-1.5)*.49,w*3.51,1.86,.52,.18,.72);for(let C=0;C<4;C++)_(16768942,A-y+.18,(C-1.5)*1.13,w*2.98,.32,.5,.31,0,1)}if(v){_(l,A+2,0,-3.97,3.54,6.43,1.32,.16);for(let w of[-1,0,1]){i(10380867,...m(A+2,w*2.08,-4.89),.81,1.44,Math.PI/2,0,p,24,1),i(It,...m(A+2,w*2.08,-5.62),.93,.11);for(let C=0;C<3;C++)s(C?9588268:12747860,...m(A+2,w*2.08,-5.69),.93-C*.18,.042,0,0,0,24);o.push(ui(t,...m(A+2,w*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let w of[-1,1]){for(let C=0;C<8;C++)_(C%3?u:l,A-y+(.5+C)*y*.25,w*3.47,0,1.14,.14,3.32),_(l,A-y+(.5+C)*y*.25,w*3.55,-.49,.18,.04,1.1);for(let C=0;C<7;C++)_(C%3?h:11645354,A+y+.04,w*(.26+.44*C),0,.1,.414,5.87);_(7960693,A-y+.23,w*1.65,-3.55,1.65,2.95,.32,.05);for(let C=0;C<6;C++)_(l,A-y-.4+.23*C,w*1.65,-3.73,.11,2.39,.085)}let T=p+Math.PI/12,S=(w,C,D)=>[w*Math.cos(T)-C*Math.sin(T),w*Math.sin(T)+C*Math.cos(T),D];r(Bt,S(23.6,-4.3,0),S(23.6,4.3,0),1.33,12);for(let w of[-1,1])r(h,S(23.6,w*1.15,0),S(23.6,w*2.57,0),1.52,12),r(l,S(23.6,w*1.83,0),S(23.6,w*2.14,0),1.65,12),r(Bt,S(22.65,-4,w*.9),S(22.65,4,w*.9),.121);i(h,...S(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(l,...S(23.6,0,2.25),1.58,.22),s(u,...S(23.6,0,2.46),1.12,.17),i(l,...S(23.6,0,-2.16),1.56,.36),i(u,...S(23.6,0,-2.37),1.34,.12),s(h,...S(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let w=0;w<6;w++)e(l,...S(23.6-.61+w*.237,0,-2.46),.13,1.12,.09,0,0,T);f%3===0&&r(h,S(23.6,0,0),S(27.5,0,0),1.17,12)}r(u,[3,0,0],[22.5,0,0],1.53,12);for(let f=0;f<5;f++)r(f===1?l:h,[3.2+f*3.78,0,0],[6.76+f*3.78,0,0],1.78,16),r(l,[4+f*3.78,0,0],[4.32+f*3.78,0,0],1.81,16);for(let f of[-1,1]){e(l,0,f*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(h,0,f*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let p=0;p<6;p++)e(u,-2.62+p*1.04,f*4.3,1.98,.88,3.77,.3);r(Bt,[3,f*1.51,1],[21,f*1.51,1],.17)}for(let f=0;f<10;f++)i([On,re,On,Bt,re,h,Bt,h,l,It][f],0,0,f-4,4.63-f*.296,1.05,Math.PI/2,0,0,16);for(let[f,p,g,x]of[[1.94,5.1,u,.087],[1.68,5.49,Bt,.095],[1.55,5.56,h,.057],[1.32,5.53,l,.095],[1.16,5.55,u,.096],[.91,5.59,h,.06],[.69,5.72,It,.07]])s(g,0,0,p,f,x,0,0,0,56);i(l,0,0,5.6,.88,.18),i(It,0,0,5.71,.66,.054);let d=[];for(let f=0;f<36;f++){let p=f*Math.PI/18,g=Math.cos(p),x=Math.sin(p);if(i(Bt,g*1.43,x*1.43,5.56,.056,.15,Math.PI/2,0,0,8),f%3===0&&(e(f%6?u:h,g*1.85,x*1.85,5.37,.51,.5,.32,0,0,p,.04),e(f%6?16760411:12774652,g*1.85,x*1.85,5.54,.063,.24,.048,0,0,p,0,1)),f%6!==0)continue;let m=de(t,1.14*g,1.14*x,5.57);m.rotation.z=p;let _=de(m),v=ye(_);e(l,1.18*g,1.18*x,5.58,.47,.42,.2,0,0,p,.026),v.cyl(u,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let M of[-1,1])v.box(12237231,0,M*.126,.321,.146,.094,.706,0,0,0,.022),v.box(5067608,-.157,M*.126,.684,.426,.11,.162,0,.14,0,.025),v.cyl(l,.002,M*.182,.653,.062,.025,0,0,0,10);v.box(Qe,-.293,0,.689,.14,.369,.171,0,0,0,.02),v.box(It,-.31,0,.562,.127,.31,.084),v.finish(),d.push(_)}t.userData.actuate=f=>{let p=f.docked||f.carrier?12:f.seal;for(let g=0;g<6;g++){let x=d[g],m=Dt.smoothstep(p,.5*g,.5*g+.62);x.rotation.y=1.1*(1-m),x.position.z=-.07*Dt.smoothstep(p,3.4,6.6)}for(let g of o)g.material.opacity=f.carrier?Math.abs(f.thrust)*.99:0;c(f.t,f.carrier&&!f.fall?f.omega:null,null,f.roll)};for(let f of[-1,1]){e(u,f*4.1,0,4.5,3.6,2.6,1.2,0,0,0,.22),e(l,f*5.35,0,7.5,2.9,3.6,5.4,0,0,0,.6),e(2764340,f*5.6,0,10.3,2.2,3,.6,0,f*.3,0,.2),e(h,f*6.82,0,7.8,.12,2.4,3.6,0,0,0,.04),e(11645354,f*5.35,0,10.2,2,2.2,.12,0,0,0,.03),e(It,f*3.86,0,8.1,.12,2.4,2.6,0,0,0,.03);for(let p of[-1,1])e(3817286,f*5.35,p*1.82,7.5,2.5,.14,4.6,0,0,0,.05),e(p>0?10285250:16747100,f*6.84,p*.9,9.5,.05,.12,.12,0,0,0,0,1)}return e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),a()}function kM(n,t){let e=new Map,i=[],s=[];for(let a=0;a<t.length;a+=24)if(!(t[a+7]<.5||t[a+15]<.5||t[a+23]<.5))for(let o=0;o<3;o++){let c=W().fromArray(t,a+8*o),l=W().fromArray(t,a+8*((o+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,W().fromArray(t,a+3)])}for(let[a,o,c]of e.values()){let l=o.clone().sub(a).normalize(),h=c.clone().cross(l).normalize(),u=l.clone().cross(h),d=i.length/3;for(let f=0;f<6;f++){let p=Math.PI*f/3,g=h.clone().multiplyScalar(.195*Math.cos(p)).addScaledVector(u,.085+.15*Math.sin(p));for(let _ of[a,o])i.push(_.x+g.x,_.y+g.y,_.z+g.z);let x=d+2*f,m=d+2*((f+1)%6);s.push(x,m,x+1,m,m+1,x+1)}}let r=new Ae;r.setAttribute("position",new fe(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new se(r,new hn({color:3751491,metalness:.7,roughness:.42,side:Oe})))}function _o(n,t,e=!1){let i=de(n),s=ye(i),{tor:r,box:a,rod:o,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,u=hi.radius,d=(f,p,g,x,m,_,v=16)=>c(f,p,g,x,m,_,Math.PI/2,0,0,v);d(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(It,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),d(2106155,0,0,.006,u,.012,64);for(let f=0;f<12;f++){let p=f*Math.PI/6,g=Math.cos(p),x=Math.sin(p),m=(M,E,b)=>[M*Math.cos(E),M*Math.sin(E),b],_=p+.013,v=p+Math.PI/6-.013;s.patch(f%3?l:h,m(.195,_,.014),m(.639,_,.014),m(.639,v,.014),m(.195,v,.014)),o(h,m(.196,p,.013),m(.639,p,.013),.009);for(let M of[.246,.575,.719])d(M===.719?It:h,M*g,M*x,.018,.012,.008,6);f%2===0&&(a(It,.701*g,.701*x,.019,.082,.141,.019,0,0,p,.006),a(h,.699*g,.699*x,.029,.053,.115,.008,0,0,p),a(Qe,.695*g,.695*x,.035,.038,.033,.005,0,0,p))}d(It,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),d(858146,0,0,.028,.132,.007,48);for(let f=0;f<20;f++)d(Bt,.165*Math.sin(f*Math.PI/10),.165*Math.cos(f*Math.PI/10),.031,.007,.008,6);if(t){let f=e?.115:.034;d(It,.34,-.24,.018,.116,.01,32),d(h,.34,-.24,.023,.091,.012,32),r(Bt,.34,-.24,f,.084,.013),o(re,[.18,-.045,.032],[.34,-.24,f],.019),d(Qe,.34,-.24,f,.026,.014,8)}return s.finish(),i}function Sf(n,t){let e=_o(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:hi.outerY,hi.z),e}function vs(n,t,e,i,s){let r=new Zr;return r.name=t,r.position.set(e,i,s),n.add(r),r}function d0(n,t,e,i,s,r,a){let o=[],c=[],l=[],h=[],u=[],p=r?.309:.408;for(let m=0;m<=56;m++){let _=m/56,v=_*s,M=Dt.smoothstep(v,p-.094,p+.083),E=Dt.smoothstep(_,.87,1),b=r?.088+.021*Math.cos(_*2.7):.112+.01*Math.cos(_*3.3);for(let y=0;y<28;y++){let A=y*Math.PI*2/28,T=Math.sin(v*125+2*Math.cos(A*2)+Math.sin(A+12*v)),S=.044*Math.cos(54*v+2.3*Math.sin(A)*Math.sin(17*v))+.047*T,w=y===7||y===21,C=b*(1+S-(w?.034:0))*(1-.09*Math.exp(-((v-p)**2)/.003));o.push(e+C*Math.cos(A),i-v,C*(r?1.03:1.13)*Math.sin(A)),l.push(0,1,2,0),h.push(1-M,M-E,E,0);let D=(w?.49:.9)+S*1.65;if(u.push(D,D*.979,D*.92),m===0)continue;let I=m*28+y,k=m*28+(y+1)%28;c.push(I-28,k-28,I,I,k-28,k)}}let g=new Ae;g.setAttribute("position",new fe(o,3)),g.setAttribute("skinIndex",new Ds(l,4)),g.setAttribute("skinWeight",new fe(h,4)),g.setAttribute("color",new fe(u,3)),g.setIndex(c),g.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new qa(g,a);return n.add(x),x.bind(new Xa(t)),x.frustumCulled=!1,x}function $c(n){let r=de(n),a=vs(r,"pelvis",0,.905,0),o=vs(a,"spine",0,.015,0),c=ye(o),l=new hn({color:14802903,roughness:.91,vertexColors:!0,side:Oe});function h(f,p,g,x,m,_,v,M){let E=new vn(1,24,24);if(p===14078663&&x<.49){let b=E.attributes.position;for(let y=0;y<b.count;y++){let A=b.getX(y),T=b.getY(y),S=b.getZ(y),w=1+.046*Math.sin(24*T+A*5+2*S)+.025*Math.cos(12*T-7*S);b.setXYZ(y,A*w,T,S*w)}E.computeVertexNormals()}f.add(E.scale(_,v,M),p,g,x,m)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let f=0;f<6;f++)c.tor(f%2?14078663:9934994,0,.087+f*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let f=0;f<9;f++)c.box(12368303,0,.184+f*.011,.281,.317,.005,.009);for(let f of[-1,1]){c.rod(6315866,[0,.36,.289],[f*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[f*.158,.493,.311],.034,8),c.cyl(5856348,f*.117,.459,.339,.014,.019),c.cyl(4738126,f*.061,.389,.339,.01,.014),c.box(14998986,f*.164,.362,-.156,.128,.213,.053,0,0,-f*.2,.016);for(let p=0;p<9;p++){let g=-1.24+p*.33;c.box(p%3?11118754:1909286,f*.176,.441+.103*Math.cos(g),.177*Math.sin(g),.092,.039,.061,-g,0,0,.007),c.box(3422267,f*.176,.459+.103*Math.cos(g),.178*Math.sin(g),.027,.023,.063,-g)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Bt,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let f=0;f<3;f++)for(let p of[-1,1])c.cyl(It,.021*p,.197+.026*f,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let f=0;f<5;f++)c.box(f===2?10897960:1909286,(f-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let f=0;f<5;f++)c.tor(f%2?3422267:1909286,0,.517+.013*f,0,.155,.01,Math.PI/2);c.box(It,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let f of[-.023,.023])c.rod(2238251,[f,.456,.194],[f,.848,.133],.015,10);for(let f=0;f<6;f++)c.box(Bt,0,.594+.033*f,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(It,0,.689,0,.171,.091,0,0,0,36);let u=new se(new vn(1,32,20),new zs({color:1518386,roughness:.1,metalness:0,specularIntensity:1,clearcoat:.6,clearcoatRoughness:.05}));u.scale.set(.164,.129,.15),u.position.set(0,.708,-.071),o.add(u);let d=[];for(let f of[-1,1]){let p=f*.128;c.rod(9934994,[p*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[p*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[f*.051,.57,.135],[f*.041,.858,.117],.011),c.rod(9934994,[f*.055,.191,.28],[f*.055,.313,.281],.01),c.box(8797219,p,.124,.297,.056,.018,.021,0,0,f*.16),c.box(9934994,p,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,f*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,f*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let g=vs(o,"shoulder"+f,f*.248,.435,0),x=vs(g,"elbow"+f,0,-.309,0),m=vs(x,"wrist"+f,0,-.26,0),_=vs(a,"hip"+f,p,0,0),v=vs(_,"knee"+f,0,-.408,0),M=vs(v,"ankle"+f,0,-.399,0);d0(r,[g,x,m],f*.248,1.355,.569,!0,l),d0(r,[_,v,M],p,.905,.807,!1,l);let E=ye(g),b=ye(x),y=ye(_),A=ye(v);h(E,14078663,0,0,0,.109,.106,.112),E.box(9934994,f*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let S=0;S<5;S++)E.box(S%2?14078663:10503222,f*.112,-.09-S*.013,0,.006,.012,.086);b.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),b.cyl(1909286,0,-.261,0,.084,.084,0),h(b,3422267,0,-.338,0,.065,.098,.08),h(b,It,-f*.044,-.326,-.062,.032,.069,.032),y.box(14078663,f*.107,-.217,.006,.034,.174,.165,0,0,0,.021),A.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let S=0;S<7;S++)y.tor(S%2?14078663:11907239,0,-.303-S*.017,0,.094,.019,Math.PI/2+.065*Math.sin(S),0,0,20),A.tor(14078663,0,-.093-S*.022,0,.101,.016,Math.PI/2+.11*Math.cos(S),0,0,20),E.tor(14078663,0,-.202-S*.014,0,.077,.012,Math.PI/2,0,0,16);let T=ye(M);T.cyl(3422267,0,.038,0,.102,.127,0),T.tor(9934994,0,.087,0,.097,.012,Math.PI/2),T.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),T.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let S=0;S<9;S++)T.box(It,0,-.093,-.194+S*.035,.183,.017,.024);for(let S=0;S<3;S++)T.box(9934994,0,.02+S*.029,.111,.139,.013,.012);for(let S of[E,b,y,A,T])S.finish();d.push({arm:g,elbow:x,leg:_,knee:v,ankle:M,side:f})}return c.finish(),{root:r,pose(f,p,g,x){if(r.visible=f.out&&p.view!==1,!r.visible)return;let m=p.yaw+(f.walkAngle||0),_=Math.sin(m),v=Math.cos(m),M=ht(f.jumpHeight*4,0,1),E=f.gait||0,b=(f.effort||0)*(1-M),y=ht((f.move-2)/1.7,0,1);r.position.set(f.x,g+f.jumpHeight,f.z),r.rotation.y=m,a.position.y=.905-.105*f.landFlex-b*(.044+.022*Math.cos(E*4*Math.PI)),a.position.x=.027*b*Math.sin(E*Math.PI*2),o.rotation.y=.097*Math.sin(E*2*Math.PI)*b,o.rotation.x=-.044*f.move,o.position.y=.015+.003*Math.sin(f.t*2);for(let{arm:A,elbow:T,leg:S,knee:w,ankle:C,side:D}of d){let I=(E+(D===1?.5:0))%1,k=.59-y*.18,L=ht((I-k)/(1-k),0,1),R=f.stepLength||1.42,O=(f.reverse?-1:1)*b*R*(I<k?I-k*.5:k*(.5-Dt.smoothstep(L,0,1))),N=(D>0?.148:.088)*M+Math.sin(L*Math.PI)*b*(.128+y*.12),j=D*.128,ft=q=>x(f.x+j*v+q*_,f.z+q*v-j*_),St=ft(O)-g,zt=a.position.y-.101-St-N,ot=ht(Math.hypot(O,zt),.22,.8068);S.rotation.x=Math.atan2(-O,zt)+Math.acos(ht((ot*ot+.408**2-.399**2)/(.816*ot),-1,1)),w.rotation.x=-Math.acos(ht((ot*ot-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=ht(Math.atan2(ft(O-.1)-ft(O+.1),.2),-.47,.47)-S.rotation.x-w.rotation.x-.28*N,A.rotation.z=D*(.14+.034*b+.36*M),A.rotation.x=1.05*O+.04,T.rotation.x=.18+.28*b+.54*y}}}}function p0(n,t,e,i,s,r,a){let o=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],u=W(),d=W();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let m=i.get(x)?.original||x.geometry;if(!m.userData.pieces&&!m.userData.shell)return;let _=o.clone().multiply(x.matrixWorld),v=m.attributes.position,M=i.get(x)?.missing;function E(b,y){let A=y.distanceTo(c);A<3.6+t.strength*2.7&&h.push({obj:x,mesh:m,mat:_,ids:b,p:y,distance:A})}if(m.userData.shell){let b=new Map;for(let y=0;y<v.count;y+=3){if(M?.has(y))continue;u.set(0,0,0);for(let T=y;T<y+3;T++)u.add(d.fromBufferAttribute(v,T));if(u.divideScalar(3).applyMatrix4(_),u.distanceToSquared(c)>25)continue;let A=[u.x,u.y,u.z].map(T=>Math.floor(T/.72)).join();b.has(A)||b.set(A,{ids:[],p:u.clone()}),b.get(A).ids.push(y,y+1,y+2)}for(let{ids:y,p:A}of b.values())E(y,A)}else{let b=0;for(let y of m.userData.pieces){if(!M?.has(b)){u.set(0,0,0);for(let A=b;A<b+y;A+=3)u.add(d.fromBufferAttribute(v,A));u.multiplyScalar(3/y).applyMatrix4(_),u.distanceToSquared(c)<42&&E([b],u.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===b&&(h.at(-1).count=y)}b+=y}}}),h.sort((x,m)=>x.distance-m.distance);let f=new Set,p=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),g=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:m,mesh:_,p:v,mat:M,count:E}=x,b=E?Array.from({length:E},(I,k)=>k+x.ids[0]):x.ids;i.has(m)||i.set(m,{original:_,missing:new Set});let y=i.get(m);for(let I of b)y.missing.add(I);if(f.add(m),a>22)continue;let A=new Ae;for(let[I,k]of Object.entries(_.attributes)){let L=new Float32Array(b.length*k.itemSize),R=0;for(let F of b)for(let O=0;O<k.itemSize;O++)L[R++]=k.getComponent(F,O);A.setAttribute(I,new Ue(L,k.itemSize))}let T=new se(A,m.material),S=new pn;S.add(T),r.add(S),T.matrixAutoUpdate=!1,T.matrix.makeTranslation(-v.x,-v.y,-v.z).multiply(M);let w=v.clone().sub(c).applyQuaternion(l).add(t.origin),C=W(g()-.5,g()-.5,g()-.5).normalize(),D=W(g()-.5,g()-.5,g()-.5).normalize().addScaledVector(t.n,.55);D.multiplyScalar((2+g()*18)*(.3+t.strength)),e==="station"&&D.add(t.velocity),s.push({event:t,pivot:S,geom:A,pos:w,speed:D,axis:C,rotation:l,rate:1+g()*7})}for(let x of f){let{original:m,missing:_}=i.get(x),v=[];for(let M=0;M<m.attributes.position.count;M++)_.has(M)||v.push(M);x.geometry===m?x.geometry=m.clone():x.geometry.dispose(),x.geometry.setIndex(v)}}function m0(n){let t=new Map,e=[],i=null,s=0,r=null,a,o=new pn;n.add(o);let c=new pn;n.add(c);let l=new fs(16752466,0,32);c.add(l);let h=new Map;function u(p,g,x){for(let[m,_]of Object.entries(p.sections)){let v=_.area>0&&_.pressure>.8,M=h.get(m);if(!M&&!v)continue;if(!M){M=new pn,n.add(M),h.set(m,M);for(let y=0;y<12;y++)ui(M,0,0,0,1,1,12640764,0)}let E=m[0]==="R"?x:g;if(M.visible=v&&E.visible,!M.visible)continue;M.position.copy(_.arm).applyQuaternion(E.quaternion).add(E.position),M.quaternion.setFromUnitVectors(W(0,0,1),_.normal.clone().applyQuaternion(E.quaternion));let b=Math.min(1,Math.sqrt(_.area/.028))*_.pressure/101.325;M.children.forEach((y,A)=>{let T=(p.t*2.7+A/12)%1;y.position.set(.56*T*Math.sin(A*31),.48*T*Math.cos(A*17),.12+T*6.5),y.scale.setScalar(.68+T*3.1),y.material.opacity=b*.55*(1-T)**1.4})}}let d=[];for(let p=0;p<14;p++){let g=ui(c,0,0,0,1,1,p%3?16745004:16774594,1),x=W(Math.cos(p*2.4),Math.sin(p*2.4),Math.sin(p*5.7)).multiplyScalar(p?.45+p%4*.26:0);d.push({dir:x,p:g})}function f(){for(let[p,{original:g}]of t)p.geometry.dispose(),p.geometry=g;for(let p of e)p.geom.dispose();for(let p of h.values()){n.remove(p);for(let g of p.children)g.material.dispose()}h.clear(),e=[],s=0,t.clear(),o.clear()}return(p,g,x,m,_)=>{if((p.damage!==i||x!==r)&&(f(),i=p.damage,r=x),c.visible=!1,a&&(a.root.visible=!1),!i.length)return;if(u(p,x,g),_&&s<i.length)for(x.updateMatrixWorld(!0),g.updateMatrixWorld(!0);s<i.length;s++){let S=i[s];p0(x,S,"station",t,e,o,p.t-S.t),p0(g,S,"ship",t,e,o,p.t-S.t)}for(let S=e.length-1;S>=0;S--){let w=e[S],C=p.t-w.event.t;if(C>22){o.remove(w.pivot),w.geom.dispose(),e.splice(S,1);continue}w.pivot.position.copy(w.pos).addScaledVector(w.speed,C),w.pivot.quaternion.setFromAxisAngle(w.axis,C*w.rate).multiply(w.rotation)}let v=i.at(-1),M=p.t-v.t;if(M<1.46){c.visible=!0,c.position.copy(v.origin);let S=(.16+v.strength)*Math.exp(-M*3.9);l.intensity=3200*S;for(let{p:w,dir:C}of d)w.position.copy(C).multiplyScalar(M*11),w.scale.setScalar((9+M*28)*(1.26-.44*C.length())*(.32+v.strength)),w.material.opacity=Math.min(1,S*2.7)}if(!p.eva)return;a??=$c(n);let{pos:E,orientation:b}=p.eva;if(a.pose({out:!0,move:0,t:p.t,x:0,z:0,jumpHeight:.2,landFlex:0},p,0,()=>0),a.root.quaternion.copy(b).multiply(new ae().setFromEuler(new ue(.25*Math.sin(M*.8),0,.38*Math.cos(M*.46)))),a.root.position.copy(E).addScaledVector(W(0,1,0).applyQuaternion(b),-1),a.root.visible=p.view!==1,p.view===3)return;if(p.view===1){m.position.copy(E).addScaledVector(W(0,1,0).applyQuaternion(b),.62),m.quaternion.copy(b),m.updateMatrixWorld();return}let y=Dt.smoothstep(M,1,5),A=v.origin.clone().add(W(14,7,21).applyQuaternion(v.shipQ)),T=E.clone().add(W(1.3,1.3,5.1).applyQuaternion(b));m.position.copy(A.lerp(T,y)),m.up.set(0,1,0).applyQuaternion(b),m.lookAt(v.origin.clone().lerp(E,y)),m.up.set(0,1,0),m.updateMatrixWorld()}}function g0(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,a=new Map,o=new Set,c=0,l=0,h=null,u="",d=!1,f=!1,p=matchMedia("(any-pointer:coarse),(max-width:600px)");function g(y){for(let A of a.values())if(A.keys.includes(y))return!0;return o.has(y)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function m(y){y===h&&x();let A=a.get(y);if(A){a.delete(y);for(let T of A.keys)g(T)||i.querySelector('[data-hold="'+T+'"]')?.classList.remove("held");g(A.button.dataset.hold)||A.button.classList.remove("held")}}function _(){o.clear();for(let y of a.keys())m(y);x(),i.querySelectorAll(".held").forEach(y=>y.classList.remove("held"))}function v(y){if(h!==y.pointerId)return;let A=s.getBoundingClientRect(),T=y.clientX-A.left-A.width/2,S=y.clientY-A.top-A.height/2,w=A.width*.33,C=Math.hypot(T,S),D=Math.max(0,Math.min(1,(C/w-.14)/.86));c=T/(C||1)*D,l=-S/(C||1)*D,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*w+"px,"+-l*w+"px)"}s.onpointerdown=y=>{h==null&&(y.preventDefault(),h=y.pointerId,s.setPointerCapture(h),s.classList.add("held"),v(y))},s.onpointermove=v,i.oncontextmenu=y=>y.preventDefault();for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,A=>m(A.pointerId));function M(y,A,T,S=T){let w=document.createElement("button");return w.type="button",w.dataset.hold=A,w.textContent=T,w.setAttribute("aria-label",S),y.append(w),["gear","fine","rcs"].includes(A)?(w.onclick=()=>{A==="gear"&&e(),A==="fine"&&(d=!d),A==="rcs"&&(f=!f),E()},w):(w.onpointerdown=C=>{if(C.preventDefault(),A==="Space"&&u==="air"&&t()){o.delete(A);return}w.setPointerCapture(C.pointerId),a.set(C.pointerId,{keys:[A],button:w}),A==="Space"&&u==="foot"&&o.add(A),w.classList.add("held")},(A==="KeyW"||A==="Space")&&(w.onpointermove=C=>{let D=a.get(C.pointerId);if(!D||u!=="air")return;let I=A==="KeyW"?"Space":"KeyW",k=i.querySelector('[data-hold="'+I+'"]'),L=k.getBoundingClientRect();C.clientX>=L.left&&C.clientX<=L.right&&C.clientY>=L.top&&C.clientY<=L.bottom?(D.keys.length===1&&D.keys.push(I),k.classList.add("held")):D.keys.length>1&&(D.keys.pop(),g(I)||k.classList.remove("held"))}),w)}function E(){if(!p.matches)return;let y=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",A=i.children[1],T=i.children[2];if(u!==y){let w=D=>D==="dock"||D==="space"||D==="air",C=w(y)&&w(u);if(C){for(let[D,I]of a)["KeyW","KeyS","KeyA","KeyD"].includes(I.keys[0])?I.keys.length=1:m(D);for(let D of[...A.children,...T.children])["KeyW","KeyS","KeyA","KeyD"].includes(D.dataset.hold)?D.classList.toggle("held",g(D.dataset.hold)):D.remove()}else _();u=y,f=d=!1,i.dataset.mode=u,C||(A.replaceChildren(),T.replaceChildren()),y==="foot"||y==="camera"?(n.surface?.out&&M(T,"Space","Jump"),M(T,"ShiftLeft",y==="foot"?"Run":"Fast")):y!=="linked"&&(C||(M(A,"KeyA","\u21B6","Roll left"),M(A,"KeyD","\u21B7","Roll right")),u==="air"?(M(A,"gear","Gear","Toggle landing gear"),M(A,"KeyZ","Drag","Air brake")):u==="dock"&&(M(A,"fine","Fine","Precision thrust"),M(A,"rcs","RCS","Translate with joystick")),C||M(T,"KeyW","Main","Main thrust"),u==="air"?M(T,"Space","Lift","Lift or double tap to hold altitude"):M(T,"ShiftLeft","Boost"),C||M(T,"KeyS","Retro","Reverse thrust"),M(T,u==="air"?"KeyB":"Space","Brake"))}i.hidden=y==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let S=f?"Move":u==="foot"?"Walk":u==="camera"?"Move":"Steer";s.lastChild.textContent!==S&&(s.lastChild.textContent=S,s.setAttribute("aria-label",S));for(let[w,C]of[["fine",d],["rcs",f],["gear",n.gear],["Space",u==="air"&&(n.surface||n.entry)?.hold!=null]]){let D=i.querySelector('[data-hold="'+w+'"]');D&&D.getAttribute("aria-pressed")!==String(C)&&D.setAttribute("aria-pressed",String(C))}}function b(){if(!p.matches)return null;let y=u==="foot"||u==="camera";return{x:y||f?0:l,y:y||f?0:-c,drive:y?l:0,side:y?c:0,strafe:f?c:0,lift:f?l:0,precision:d}}return p.onchange=()=>{_(),u="",E()},E(),{enabled:p,down:g,reset:_,axes:b,sync:E,consume:()=>o.clear()}}function Tf(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function x0(n){let t=n.surface;if(!t&&n.integrity<=.01){n.message("Ranger disabled \xB7 Engines lost");return}if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2)}function y0(n,t){n.engine==="start"?(n.spool=ht(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=ht(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function jc(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*ht((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function sr(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",a=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:a}}var Qc=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var v0=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],ua=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Kc(n,t){let e=0,i=1;for(let[s,r,a]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let o=t[s]-n[s];if(Math.abs(o)<1e-8){if(n[s]<r||n[s]>a)return!0;continue}let c=(r-n[s])/o,l=(a-n[s])/o;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function Af(n,t){if(Kc(n,t))return[t];let e=1/0,i=[];for(let s of v0)for(let r of v0){if(!Kc(n,s)||!Kc(s,r)||!Kc(r,t))continue;let a=ua(n,s)+ua(s,r)+ua(r,t);a<e&&(e=a,i=s===r?[s,t]:[s,r,t])}return i}function Jc(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var _0=[0,11.8],zM=[1.055,2.72],M0=[0,2.72],b0=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function w0(n,t,e,i){let[s,r]=i,[a,o]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[M0,_0],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(o<11.75&&o>1.5&&Math.abs(a)<1.18?[]:Af(e,_0)).concat([M0,zM]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let g=b0[n.jobIndex++%b0.length];c.push(...Af(e,g)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(ua(e,i)>(n.order==="call"?3.2:7)){let g=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(g[0]=Math.sign(s||1)*5.75),c.push(...Af(e,g))}n.nextJob=n.t+1.6}c.length===1&&ua(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=ua(e,l),f=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(a)<1.55&&o<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+ht(Math.min(f,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let p=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return p===1&&(c.shift(),c.length||(n.leaving=!1)),[a+(l[0]-a)*p,o+(l[1]-o)*p]}var an=[0,0,12.748645,7.84532,9.80665];var Mo=ys,th=11.74;function _s(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return W(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function An(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var Ef=n=>_s(n,0,10).distanceTo(W(n.x,0,n.z))<4.8,NM=n=>n.id===2?-.34:0,S0=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,A0=(n,t,e,i)=>{let[s,r]=An(n,t,e);return r<.31||r>=th||Math.abs(s)>(r>Mo?.94:1.65)?i:S0(n)+(NM(n)-S0(n))*ht((r-Mo)/(th-Mo),0,1)};function bo(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=An(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function E0(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=An(t,t.x,t.z);if(!bo(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(_s(t,1.055,2.72)),Jc(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=_s(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=W(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&C0(n,0)}}function C0(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=Dt.smoothstep(e.seatTime-s,0,1.42),a=i?r:1-r,[o,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),u=s?Dt.smoothstep(h,0,Math.min(.33,s)):0,d=_s(e,-.86+(o*(1-u)+.86)*Dt.smoothstep(a,0,.68),.451+(c-h*1.56-.451)*Dt.smoothstep(a,.55,1));e.x=d.x,e.z=d.z,e.depth=An(e,e.x,e.z)[1],e.eye=ha[1]+.324*a,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*a,n.pitch=-.052-.08*a,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function T0(n,t,e){let[i,s]=An(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function BM(n,t){let e=An(n,n.bot.x,n.bot.z),i=w0(n,t,e,An(n,n.x,n.z)),s=_s(n,...i).sub(n.bot);n.bot.add(s);let[r,a]=An(n,n.bot.x,n.bot.z);if(n.crewInside=a<7.3&&a>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=ht((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let o=Math.atan2(s.x,s.z)-n.heading;n.heading+=ht(Math.atan2(Math.sin(o),Math.cos(o)),-t*4,t*4)}}function R0(n,t,e,i){if(t.seatMotion)C0(n,e);else if(t.out){let{drive:a=0,side:o=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=ht(n.pitch+c*e*1.25,-1.25,1.25);let d=t.depth<th&&t.depth>0&&Math.abs(An(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),f=W(o,0,-a).applyAxisAngle(W(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(d),[p,g]=An(t,t.x,t.z);if(a&&!o&&g>0&&g<10.7&&Math.abs(p)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let y=W(Math.cos(t.yaw),0,-Math.sin(t.yaw));f.addScaledVector(y,-f.dot(y)-p*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*an[t.id]*e*e,t.jumpSpeed-=an[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=W(),t.strideVel.add(f.sub(t.strideVel).clampLength(0,x));let m=t.strideVel.clone().multiplyScalar(e),_=t.x,v=t.z;T0(t,_+m.x,v)&&(t.x=ht(_+m.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),T0(t,t.x,v+m.z)&&(t.z=ht(v+m.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[M,E]=An(t,t.x,t.z);t.depth=E,t.inPassage=Math.abs(M)<1.1&&E>.5&&E<th,t.reverse=a<0;let b=o||a?Math.atan2(o*(t.reverse?1:-1),Math.abs(a)):0;t.walkAngle=(t.walkAngle||0)+(b-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-_,t.z-v)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*ht((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&BM(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=ht(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=W(),t.move=0)}var Rf=1.04,P0=3.24;function I0(n,t=1){let e=Math.abs(n)/(t*(n<0?P0:Rf));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var da=460,eh=1130,OM=(8.376238-3.663366)/5,Ms=OM*Math.sqrt(an[2]*da),nh=250,Zi=Ms*nh,wo=da*Rf*Math.sqrt(Math.log(eh/.86)),Cf=1650,L0=2950;function Pf(n){let t=Math.min(1,Math.max(0,(n-Cf)/(L0-Cf)));return(1-t*t*(3-2*t))**2}var D0=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${Zi.toFixed(5)}*floor(q/${Zi.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(P0*da).toFixed(4)}:${(Rf*da).toFixed(4)});
  float h=${eh.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${Cf}.0,${L0}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(Zi*.29).toFixed(1)},${(Zi*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var ar=n=>n.waveFront;function If(n,t,e=0){let i=(s,r,a)=>((s-t+a)%r+r)%r-a;return n===2?i(120+e/Ms,nh,0):1/0}function Lf(n,t){let e=If(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=Ms*((n.t-120)%nh)-wo;t.waveFront=i+Zi*Math.round((t.shipZ-i)/Zi)}e>t.left+60&&(t.warning=0),t.left=e}var F0=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(an[2]*s*Math.tanh(s*.46)),e,i*2.39]}),U0=F0.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function rr(n,t,e){let i=n.weatherTime??n.t,s=ar(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-Zi*Math.round((e-s)/Zi),o=(eh+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*I0(r,da)*Pf(e-r);for(let[c,l,h,u,d]of F0)o+=u*Math.sin(c*t+l*e-i*h+d);return o}function k0(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,a=Math.sin(r),o=Math.cos(r),c=rr(t,i-7*a,s-7*o),l=rr(t,i+7*a,s+7*o),h=rr(t,i-4*o,s+4*a),u=rr(t,i+4*o,s-4*a),d=rr(t,i,s),f=(c+l+h+u+d*2)/6;t.swell=f;let p=ht(f/85,0,1);if(t.phase!=="landed"&&d>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=d),t.phase!=="landed")return;f>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let g=(l-c)/14,x=(u-h)/8,m=o*x+a*g,_=o*g-a*x,v=1+m*m+_*_,M=ht((f-850)/350,0,1),E=Ms*p*(.31+1.02*M*M*(3-2*M)),b=t.sliding&&_<0,y=Math.hypot(t.vx,t.vz-E),A=b?.009+26e-5*y:.036+.009*y,T=(1-p)*.92+p*A;t.vx+=e*(-an[2]*m/v*p-t.vx*T),t.vz+=e*(-an[2]*_/v*p+(E-t.vz)*T),f>650&&t.vz>Ms&&_<0&&(t.sliding=!0);let S=Math.atan2(-t.vx,-t.vz),w=Math.atan2(Math.sin(S-t.yaw),Math.cos(S-t.yaw)),C=p*ht((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(ht(w*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let D=(f-(t.lastLevel??f))/e;t.lastLevel=f,t.heaveRate+=e*(64*(f-t.heave)+12*(D-t.heaveRate)),t.heave=Math.max(d-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(g)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,g))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,f),t.surfing=(t.sliding||_>0)&&t.crest>f+1,t.surfSpeed=Math.hypot(t.vx,t.vz,D),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),f<.42&&(t.sliding||ar(t)>t.shipZ||Pf(ar(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function Df(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function z0(n,t,e){if(!(!e||e!==Df(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function So(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=An(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=Mo?i<3?"Ranger cabin":"Airlock":"Outside"}function N0(n){let t=n.surface||n.entry,e=n.surface,i=So(n),s=e?.flood==="riding",r=s?0:t?If(t.id,n.t,e?.shipZ||0):1/0,a=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",o=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=sr(n);return{crew:i,hatch:a,state:o,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}function ih(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?So(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","fuel","empty","stress","fall","warn"].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function or(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,a=t*.008,o=0,c=1;for(let l=0;l<7;l++){o+=c*Math.abs(Math.sin(r+Math.sin(a*.83))*Math.cos(a-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-a*1.22,a=a*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*ht((i-36)/11,0,1)+Math.min(s*.296,149)*o**(e===3?1.8:1.42)}function $i(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new ue().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function B0(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),$i(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function Ff(n,t,e,i,s,r,a){return r&&(n.hold=null),r?s:n.hold!=null?ht(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):a?ht(e-i+n.sink*2.35,0,s):0}function Uf(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function O0(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:a=!1,x:o=0,y:c=0,side:l=0,boost:h=!1}=i,u=an[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,d=Math.exp(-t.h/4200),f=an[t.id]+17,p=n.fuel>0&&n.engine==="ready",g=(N,j,ft)=>N+ht(j-N,-ft*e,ft*e);t.pitchRate=g(t.pitchRate,ht(o,-1,1)*.27,.35),t.yawRate=g(t.yawRate,ht(c,-1,1)*.41,.49),t.pitch=ht(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(ht(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),m=Math.cos(t.yaw),_=-x*t.vx-m*t.vz,v=m*t.vx-x*t.vz,M=Math.hypot(t.vx,t.vz);n.thrust=p?g(n.thrust,a?0:s,3.8):0;let E=(h?25:16)*n.thrust;t.transition=Math.sqrt(u/(.0046*d));let b=Math.max(0,_)**2*.0046*d,y=ht(Math.max(0,n.thrust)*2,0,1),A=ht(b/u,0,1)*y,T=A*ht(u+1.32*t.sink,-3,u*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),S=T+E*Math.sin(t.pitch)+51e-5*d*t.sink*Math.abs(t.sink),w=p?Ff(t,t.h,u,S,f,r,a):0,C=p&&t.hold!=null&&!s&&!l?Uf(M,f,w):0;n.liftPower=Math.hypot(w,C)/f,t.hover=!!a||t.hold!=null,t.airspeed=Math.max(0,_),t.support=A,t.sink+=e*(u-S-w),t.h+=e*-t.sink;let D=E*Math.cos(t.pitch),I=l*9-v*(.22+.025*M)-T*Math.sin(t.bank),k=t.pitch+Math.atan2(t.sink,Math.max(1,_)),L=C/Math.max(.001,M)+d*M*(57e-5+.0034*Math.sin(k)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(a?1.27:0);t.vx+=e*(-x*D+m*I-L*t.vx),t.vz+=e*(-m*D-x*I-L*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",p||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let R=or(t.shipX,t.shipZ,t.id),F=t.h-R;t.clearance=F;let O=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&F<O+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),F<=0&&(t.h=R,t.sink>(n.gearTravel>.96?5:2.4)||M>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=R,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var V0=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],G0=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],H0=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?G0:V0)[n.view-4]?.[0];function sh(n,t,e){let[,i,s]=(t.carrier?G0:V0)[t.view-4],r=W(...i),a=W(...s),o=W(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new Yt().lookAt(r,a,o)).premultiply(e.quaternion)}function W0(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),a=s?e:i,o=s?W(2.28,.53,6.42):W(-3.74,1.42,12.12),c=s?W(.46,.13,5.91+Math.min(3,r*.46)):W(0,0,8.52);n.position.copy(o).applyQuaternion(a.quaternion).add(a.position),n.quaternion.setFromRotationMatrix(new Yt().lookAt(o,c,W(0,1,0))).premultiply(a.quaternion)}function q0(n,t){let e=W(1.34,-4.59,7.88),i=W(0,hi.outerY,hi.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new Yt().lookAt(e,i,W(0,0,-1))).premultiply(t.quaternion)}function X0(){let n=new xn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,Mi);n.wrapS=n.wrapT=nn,n.magFilter=n.minFilter=qe,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new Wt},opacity:{value:0}},e=new se(new vn(31,32,20),new Re({transparent:!0,depthWrite:!1,side:$e,uniforms:t,vertexShader:`varying vec3 dir;
  void main(){dir=mat3(viewMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform float t,h,opacity;uniform vec3 shade;uniform sampler2D noiseMap;
   float field(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec2 uv=i.xy+f.xy+i.z*vec2(37.,113.)+.5;
    return mix(texture2D(noiseMap,uv/256.).x,texture2D(noiseMap,(uv+vec2(37.,113.))/256.).x,f.z);
   }
   void main(){
    vec3 d=normalize(dir),p=vec3(t*.038,h*.0038,t*.048);
    float cover=0.,light=0.;
    for(int i=0;i<5;i++){
     vec3 q=p+d*(1.3+float(i)*.83);
     float n=field(q)*.59+field(q*2.36)*.28+field(q*5.7)*.13;
     float a=smoothstep(.22,.74,n)*.65;
     light+=(1.-cover)*a*(.36+1.4*field(q+vec3(-.2,.33,-.1)));
     cover+=(1.-cover)*a;
    }
    vec3 c=shade*(.31+.64*light+.19*d.y);
    gl_FragColor=vec4(c,clamp(opacity*(.35+.88*cover)+smoothstep(.88,1.,opacity),0.,1.));
    #include <colorspace_fragment>
   }`}));return e.renderOrder=-1,(i,s,r)=>{let a=r.surface,o=r.entry,c=a?a.h:o?.alt??1e6,l=a?Dt.smoothstep(c,a.id===3?900:370,1720):1-Dt.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][a?.id??o.id]))}}var Y0="periapsis.transfer.v1";function VM(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=W().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function GM(n,t){let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function HM(n,t){return!t||typeof t!="object"?t:t.v3?W().fromArray(t.v3):t.quat?new ae().fromArray(t.quat):t.v2?new $t().fromArray(t.v2):t.v4?new me().fromArray(t.v4):t.euler?new ue().fromArray(t.euler):Array.isArray(t.path)?new ks(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function Z0(n,t={}){let e=0,i=!1;function s(r=!1){let a=Date.now();if(!(!r&&a-e<1e3)){e=a;try{let o={version:2,at:a,flight:n,prefs:t.read?.()};localStorage.setItem(Y0,JSON.stringify(o,GM))}catch(o){i||console.warn("Flight save unavailable",o),i=!0}}}try{let r=JSON.parse(localStorage.getItem(Y0)||"null",HM);if(r?.version===2){let a=r.flight;if(!a.pos?.isVector3||!a.q?.isQuaternion||!Number.isFinite(a.t)||!a.vel?.isVector3)throw Error("Invalid flight");for(let[o,c]of Object.entries(a))!(o in Object.getPrototypeOf(n))&&o!=="say"&&(n[o]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(o=>!o.hits)&&(n.damage=n.damage.filter(o=>o.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let o=(Date.now()-r.at)/1e3;o>5&&n.sleep(o)}}else r&&VM(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var rh=[{h:945,x:16},{h:405,x:-15}],$0=14,ah=24;function kf(n){if(n.id===3){if(n.phase==="down")return rh.find(t=>n.h>=t.h-ah-10);if(n.phase==="up")return rh.findLast(t=>n.h<=t.h+ah+10)}}function oh(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return $0-e-Math.abs(n.shipX-t.x)}function zf(n){let t=kf(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&oh(n,t)<2.5,s=ht(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function j0(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of rh)Math.abs(n.h-e.h)<=ah+8&&oh(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function Q0(){let n=new pn,t=new hn({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of rh)for(let s of[-1,1]){let r=new gn(1,1,1,28,10,64),a=r.attributes.position,o=[];for(let c=0;c<a.count;c++){let l=a.getX(c)*s+.5,h=a.getY(c),d=a.getZ(c)*620,f=Math.max(0,Math.abs(d)-38),p=Math.sin(d*.095+l*26)*.55+Math.sin(d*.021-l*14)*.3+Math.cos(l*52+d*.37)*.15,g=ht(f/56+l*9,0,1),x=$0+Math.min(1,f/45)*(10+p*13)+Math.abs(h)*1.2,m=e+h*(ah*2+g*p*31)+p*g*13+Math.sin(d*.1)*g*3;a.setXYZ(c,i+s*(x+l**1.7*375),m,d);let _=ht(.24+(h+.5)*.49+.12*p+.105*Math.cos(h*71+d*.018)+.09*Math.sin(d*.43),.06,1);o.push(.052+.79*_*_,.14+.72*_,.225+.73*_)}r.setAttribute("color",new fe(o,3)),r.computeVertexNormals(),n.add(new se(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var WM=2/139.6,Nf;function qM(){return Nf||(Nf=fetch(Xe("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let o=0;o<i;o++,e+=2)s[o]=t.getInt16(e,!0)*WM/400;let r=new Ae;r.setAttribute("position",new Ue(s,3)),r.computeVertexNormals();let a=new Float32Array(i);for(let o=0;o<i;o+=9){let c=Math.abs(s[o+1]),h=Math.abs(s[o+2])<.121&&Math.abs(s[o])<.121?.145:c>.97?.27:.36;for(let u=o;u<o+9;u+=3)a[u]=h,a[u+1]=h*.99,a[u+2]=h*.94}return r.setAttribute("color",new Ue(a,3)),r})})),Nf}var K0=Yc();K0.shininess=48;function lh(n){let t=de(n),e=[],i=[],s=new hn({color:1053721,roughness:.34,metalness:.25}),r=-1;for(let o=0;o<4;o++){let c=de(t,(o-1.5)*.251,1,0);e.push(c);let l=ye(c);for(let h of[-1,1]){for(let u of[-.745,-.497,0,.497,.745])o>0&&o<3&&u<0||l.box(It,0,u,h*.1229,.244,.004,.002);for(let u of[-.103,.103])for(let d of[-.972,-.475,.475,.972])l.cyl(2631973,u,d,h*.124,.004,.003,1.57,0,0,8)}if(o===1||o===2){for(let p of[-.627,.627])l.box(10197911,0,p,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=de(c,0,.405,.124),u=document.createElement("canvas");u.width=u.height=256;let d=new Qn(u);d.colorSpace=We;let f=new se(new yn(.219,.255),new cn({map:d,toneMapped:!1}));if(f.position.z=.01,h.add(f),i.push({panel:h,map:d,c:u.getContext("2d"),i:o}),o===1){let p=document.createElement("canvas");p.width=256,p.height=384;let g=p.getContext("2d");g.fillStyle="#cc562c",g.save(),g.translate(103,354),g.rotate(-Math.PI/2),g.font="bold 114px sans-serif",g.fillText("TARS",0,0),g.restore();for(let _=0;_<12;_++)g.beginPath(),g.arc(143+37*(_%3),51+42*Math.floor(_/3),_%3===0?12:9,0,Math.PI*2),g.fill();let x=new Qn(p);x.colorSpace=We;let m=new se(new yn(.233,.33),new cn({map:x,transparent:!0,depthWrite:!1,toneMapped:!1}));m.position.set(0,.063,.13),c.add(m)}}l.finish()}qM().then(o=>{o.forEach((c,l)=>{let h=new se(c,l<4?K0:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function a(o,c){if(t.scale.setScalar(o.propScale?.76:1),!(o.t>=r&&o.t-r<.12)){r=o.t;for(let{map:l,c:h,i:u}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=u===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let d=o.surface;h.fillText(u===1?"TARS":d?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let f=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);u===1?f.slice(0,5).forEach((p,g)=>h.fillText(p,14,91+g*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(d&&d.id!==2?String(d.readings||0):d?Math.max(0,Math.ceil(d.left))+" S":o.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(d?.id===3?"ICE READINGS":d?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let p=0;p<21;p++)h.fillRect(13+p*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(p*.7+o.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:a,pose(o,c,l,h=!1,u=0,d=0){let f=Math.sin(o),p=Math.cos(o),g=Math.pow(Math.abs(p),6),x=.066*c*f;for(let m=0;m<4;m++){let _=e[m],v=m===0?-1:m===3?1:0;if(h){let S=(m<2?-1:1)*.224*p;_.rotation.set(S,0,.024*f),_.position.set((m-1.5)*.251,Math.cos(S)+.126*Math.abs(Math.sin(S))+.118*Math.max(0,f*(m<2?-1:1)),-.92*Math.sin(S));continue}let M=v*f,E=c*Math.max(0,M),b=c*(v?.335*v*p:-.044*p);_.rotation.x=b,_.rotation.z=x+(v?.13*v*E:0);let y=Math.cos(_.rotation.z),A=Math.cos(b)*y+.123*(Math.abs(Math.sin(b))+Math.abs(Math.sin(_.rotation.z))),T=v?.204*E+.047*c*g:.127*c*(1-g);if(_.position.y=A+T,_.position.x=(m-1.5)*.251+.095*v*E,_.position.z=-.84*Math.sin(b)+.006*l,u>0){let S=d+m*Math.PI/4;_.rotation.x+=u*Math.atan2(Math.sin(S-b),Math.cos(S-b)),_.rotation.z*=1-u,_.position.y+=(1.012-_.position.y)*u,_.position.z*=1-u}}}}}var ve=128,ji=.25,ch=1/40,XM=.46,YM=an[2]*XM,ZM=YM*ch*ch/(ji*ji),J0=ve*ji;function t1(){let n=new Float32Array(ve*ve),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(ve*ve*4),r=0,a=0,o=0,c=0,l=0,h=-1;for(let p=0;p<ve;p++)for(let g=0;g<ve;g++){let x=Math.min(g,p,ve-1-g,ve-1-p);i[p*ve+g]=.984-.49*Math.max(0,1-x/12)**2}function u(p,g,x){if(p=Math.round(p/ji)-r,g=Math.round(g/ji)-a,!(p<3||g<3||p>=ve-3||g>=ve-3))for(let m=-2;m<=2;m++)for(let _=-2;_<=2;_++){let v=_*_+m*m;t[(g+m)*ve+p+_]+=x*(v===0?1:v<=2?.31:-.2175)}}function d(){for(let g=1;g<ve-1;g++)for(let x=g*ve+1;x<(g+1)*ve-1;x++){let m=n[x],_=n[x-1]+n[x+1]+n[x-ve]+n[x+ve]-4*m;e[x]=(m+(m-t[x])*i[x]+ZM*_)*(.999-.04*(1-i[x]))}let p=t;t=n,n=e,e=p}function f(p,g){let x=Math.floor((p.out?p.x:p.shipX)/ji)-ve/2,m=Math.floor((p.out?p.z:p.shipZ)/ji)-ve/2;if(Math.abs(x-r)>8||Math.abs(m-a)>8){for(let _ of[n,t]){e.fill(0);for(let v=1;v<ve-1;v++){let M=v+m-a,E=Math.max(1,1+r-x),b=Math.min(ve-1,ve-1+r-x);M>0&&M<ve-1&&b>E&&e.set(_.subarray(M*ve+E+x-r,M*ve+b+x-r),v*ve+E)}_.set(e)}r=x,a=m}if(p.touch>=0&&p.touch!==h){h=p.touch;for(let _=0;_<36;_++)u(p.shipX+3.9*Math.sin(_*.17453),p.shipZ+7.6*Math.cos(_*.17453),.046)}if(p.out&&!p.inPassage&&!p.jumpHeight){let _=Math.floor(p.pace/.52),v=Math.floor(p.stride/.61);(_!==c||p.landFlex>.94)&&u(p.x+(_%2?.13:-.13),p.z,p.landFlex>.94?.096:.04),v!==l&&u(p.bot.x,p.bot.z,.067),c=_,l=v}for(o+=Math.min(.25,g);o>=ch;)d(),o-=ch;for(let _=ve;_<ve*ve-ve;_++)s[4*_]=128.5+Math.max(-127,Math.min(127,n[_]*680)),s[4*_+1]=128.5+Math.max(-127,Math.min(127,(n[_+1]-n[_-1])*740)),s[4*_+2]=128.5+Math.max(-127,Math.min(127,(n[_+ve]-n[_-ve])*740)),s[4*_+3]=Math.min(255,Math.abs(n[_]-t[_])*12e3);return[r*ji,a*ji]}return s.fill(128),{pixels:s,update:f,N:ve}}var e1=`
uniform float t,storm,front,world,touch,alt,stepRate,hullYaw,planing;
uniform vec3 sun,air,deep,lightColor;
uniform vec2 boots,robot,craft;
uniform sampler2D randomField;
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);
 return texture2D(randomField,(a+f*f*(3.-2.*f)+.5)/256.).r;
}
float fb(vec2 p){
 float y=0.,amp=.54;
 for(int i=0;i<5;i++){
  y+=noise(p)*amp; p=mat2(1.63,1.19,-1.19,1.63)*p+15.;amp*=.49;
 }
 return y;
}
vec3 sky(vec3 d){
 float vertical=max(.0,d.y);
 vec2 p=d.xz/(vertical+.095);
 float clouds=fb(p*1.35+vec2(t*.012,0.))+.18*fb(p*5.-vec2(0.,t*.026));
 float shine=max(dot(d,sun),0.);
 float holes=smoothstep(.35,.68,clouds);
 vec3 c=mix(air*.94,deep,smoothstep(.0,.68,vertical));
 c=mix(c,mix(air*1.13,deep*.76,holes),smoothstep(.0,.25,vertical)*.95);
 c+=lightColor*(.5*pow(shine,14.)+pow(shine,105.)+.81*pow(shine,4900.))*(1.-holes*.82);
 c=mix(c,air,.38*(1.-smoothstep(.0,.11,vertical)));
 return mix(c,deep*.76,storm*.52);
}
`,n1=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${J0.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,$M=n1+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${D0}
  vec2 p=P.xz;
  float height=swell*h;
  ${U0}
  P.y=height+localWave(p).x*.375;
  // Overturning lip and wind-driven crest chop, confined to the breaking region.
  float peak=smoothstep(.72,1.,swell);
  P.z+=peak*(3.6+1.5*sin(x*.36+t*1.34)+.49*sin(x*1.12-t*3.));
  P.y+=peak*(1.12*sin(x*.56+q*.37+t*2.)+.65*sin(x*1.12-t*3.1));
  // Displace breaking water around the solid hull on the crest. The plane
  // follows the buoyancy probes, keeping the deck above the contact line.
  vec2 rel=P.xz-craft;
  float proximity=1.-smoothstep(4.,12.,length(rel*vec2(1.,.51)));
  float waterline=hullPlane.z+dot(hullPlane.xy,rel);
  P.y=mix(P.y,min(P.y,waterline),hullPlane.w*proximity);
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`,jM=n1+e1+`
uniform float detail;
varying vec3 P,N;
varying float swell;
uniform vec4 hullPlane;
void main(){
 vec3 toEye=cameraPosition-P;
 float dist=length(toEye);
 vec3 v=normalize(toEye);
 vec2 p=P.xz;
 vec3 n=normalize(N),color;
 if(world<2.5){
  vec2 rel=p-craft;
  vec2 local=mat2(cos(hullYaw),sin(hullYaw),-sin(hullYaw),cos(hullYaw))*rel;
  if(alt<.6&&abs(local.x)<.84&&local.y> -2.&&local.y<8.23&&swell<.009)discard;
  vec2 slopeUV=vec2(p.x,p.y+P.y*.36);
  float a=fb(slopeUV*vec2(.65,3.)+t*vec2(.25,.65));
  a+=.26*(fb(slopeUV*vec2(4.,8.)-t*vec2(.31,1.3))-.5)*exp(-dist*.026);
  float b=fb(slopeUV*vec2(1.62,4.7)-t*vec2(.22,.79));
  vec3 geometric=normalize(cross(dFdx(P),dFdy(P)));
  if(geometric.y<0.&&swell<.02)geometric=-geometric;
  vec4 wakeData=localWave(p);
  vec2 slope=vec2(a-.5,b-.5)*.47-.95*wakeData.yz;
  if(detail>.5){
   vec2 capillary=vec2(fb(p*vec2(13.,6.)+vec2(t*1.6,t*.8)),fb(p*vec2(8.,20.)-vec2(t*.3,t*2.7)));
   slope+=(capillary-.5)*.24*exp(-dist*.045);
  }
  n=normalize(geometric+vec3(slope.x,0.,slope.y));
  float f=.04+.96*pow(1.-clamp(dot(n,v),.0,1.),4.);
  vec3 refl=reflect(-v,n);
  color=mix(vec3(.032,.052,.056),mix(air,deep,clamp(refl.y*2.,0.,1.))*(1.-storm*.42),.2+.76*f);
  color+=lightColor*(pow(max(dot(refl,sun),0.),64.)*.6+pow(max(dot(refl,sun),0.),2400.)*1.55);
  if(detail>.5){
   float reflection=fb(refl.xz/max(.09,abs(refl.y))*.81+vec2(.02*t,0.));
   color*=1.+.69*(reflection-.5)*f;
   color+=vec3(.58,.65,.68)*pow(max(0.,dot(refl,sun)),720.)*.4;
  }
  color*=1.-swell*.54;
  // Follow the moving front in its own frame. Foam accumulates on compressed
  // slopes and breaks up into streaks advected down the face.
  vec2 flow=vec2(P.x,P.z-front-P.y*.75);
  float ridge=fb(flow*.043+vec2(-.14*t,.3*t));
  float spindrift=fb(flow*vec2(.21,.105)+vec2(2.4*ridge-t*.31,t*.76));
  float crossSea=fb(flow*.77+vec2(-t*1.56,spindrift*4.+t*.88));
  float facing=smoothstep(.09,.47,swell);
  vec3 wall=mix(vec3(.012,.036,.043),vec3(.072,.169,.175),ridge*ridge+spindrift*.37);
  color=mix(color,wall*(.4+.62*spindrift)+.075*f*air,facing);
  float tip=smoothstep(.855,1.045,swell+.28*(ridge-.46)+.085*(crossSea-.43));
  float roil=fb(flow*vec2(.36,.055)+ridge*1.6+vec2(-.18*t,t*.7));
  float streak=spindrift*.22+crossSea*.13+ridge*.21+roil*.44;
  float froth=tip*(.4+.84*crossSea)+smoothstep(.53,.8,streak)*facing*(.18+tip*.61);
  froth+=wakeData.w*(.25+.75*a);
  // A pair of aerated wakes peel away from the hull as it planes.
  float astern=local.y*sqrt(1.+hullPlane.y*hullPlane.y);
  float span=abs(local.x)-3.4-.31*astern;
  float turbulence=fb(vec2(local.x,astern-t*42.)*.21);
  float wakeFan=(1.-smoothstep(.0,1.8+max(0.,astern)*.21,abs(span+2.7*turbulence-1.3)));
  froth+=planing*wakeFan*smoothstep(-3.,4.,astern)*(1.-smoothstep(7.,58.,astern))*(.36+1.36*turbulence);
  froth+=smoothstep(.48,.83,streak)*smoothstep(.016,.16,swell)*(1.-facing)*.49;
  float l=length((p-craft)*vec2(1.,.51));
  float ring=abs(l-3.-max(0.,touch)*3.);
  froth+=exp(-ring*ring*.18)*max(0.,1.-touch/7.)*step(0.,touch)*b;
  froth+=smoothstep(.71,.91,a*.58+b*.54)*.64;
  float churn=stepRate*exp(-length(p-boots)*1.7);
  froth+=churn*crossSea;
  froth+=exp(-abs(length(p-boots)-.32)*5.)*a*.61;
  froth+=.76*exp(-abs(l-4.)*1.8)*b*exp(-alt*.21);
  froth+=exp(-abs(length(p-robot)-.57)*5.)*.46*b;
  froth+=.66*exp(-abs(l-4.-mod(t*3.,6.))*1.13)*b*exp(-alt*.21)*step(.01,alt);
  // Break up the suit reflection with the same ripples as the sky.
  vec2 ghost=p-boots;
  ghost+=vec2(.32*(a-.5),.44*(b-.5));
  float reflection=exp(-ghost.x*ghost.x*14.-ghost.y*ghost.y*.44);
  color*=1.-reflection*(.6+.24*b);
  color=mix(color,air*1.37,clamp(froth,0.,.94)*(.61+.55*b));
 }else{
  float a=fb(p*.47+P.y*.4),b=fb(p*4.85);
  float strata=sin(P.y*2.7+3.*a)*.04;
  vec3 soil=world<3.5?vec3(.11,.205,.28):vec3(.26,.084,.043);
  vec3 cap=world<3.5?vec3(.86,.95,1.):vec3(.704,.344,.145);
  float layer=smoothstep(.61,.96,n.y+(a-.51)*.65+strata);
  n=normalize(n+vec3(a-.53,0.,b-.45)*.34);
  color=mix(soil,cap,layer)*(.42+a*.49+b*.46+strata)*(.35+max(dot(n,sun),0.)*1.18);
  color+=lightColor*pow(max(dot(reflect(-v,n),sun),0.),35.)*.32;
 }
 float shadow=exp(-dot((p-craft)*vec2(.19,.109),(p-craft)*vec2(.19,.109))*1.91);
 color*=1.-.88*shadow*exp(-alt*.24);
 vec2 footprint=(p-boots)*vec2(1.7,2.4);
 color*=1.-.84*exp(-dot(footprint,footprint)*2.1);
 color*=1.-.43*exp(-dot(p-boots,p-boots)*1.8);
 color*=1.-.74*exp(-dot(p-robot,p-robot)*3.);
 color*=1.-.65*exp(-dot(p-vec2(13.,-22.),p-vec2(13.,-22.))*2.);
 float fog=1.-exp(-dist*(world<2.5?.000038:.00158)*(1.+storm*2.15+(world>2.5?pow(storm,5.)*145.:0.)));
 color=mix(color,air*(1.-storm*.4),fog);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`;function QM(n,t){let e=n===2,i=new yn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=o=>o*94+o**3*1950+o**15*12500;for(let o=0;o<s.count;o++){let c=s.getX(o)*2,l=-s.getY(o)*2,h=r(c),u=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(o,h,or(h,u,n),u)}i.computeVertexNormals();let a=new se(i,new Re({uniforms:t,vertexShader:$M,fragmentShader:jM,side:Oe}));return a.frustumCulled=!1,a}function i1(n,t,e,i){let{renderer:s,camera:r,scene:a}=n,o=new Hi,c=lh(o),l=$c(o),h=new se(new vn(18e3,40,28),new Re({side:$e,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e1+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,o.add(h);let u=new xn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,Mi);u.wrapS=u.wrapT=nn,u.magFilter=u.minFilter=qe,u.needsUpdate=!0;let d={};for(let[R,F]of Object.entries({detail:0,randomField:u,hullPlane:new me,wake:u,wakeOrigin:new $t,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new $t,craft:new $t,boots:new $t,sun:W(),air:new Wt,lightColor:new Wt,deep:new Wt}))d[R]={value:F};h.material.uniforms=d;let f=new ds(16772825,2.4);o.add(f,new Bs(14872063,9007717,1.65));let p=de(o,13,0,-22),g=ye(p);g.cyl(Bt,0,.7,0,.11,1.7,0),g.box(It,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let R of[-1,1])g.rod(Bt,[0,1.18,0],[R*.54,.05,0],.057);g.cyl(Qe,0,1.886,0,.126,.31,0,0,0,12,.126,1),g.finish();let x=ui(p,0,1.98,0,3.8,3.8,16750132,1),m=de(o),_=ye(m);for(let R of[-1,1])for(let F of[-1,1]){let O=R*2.35,N=F*4;_.rod(Bt,[R*1.66,.14,N-.64],[O,-1.42,N],.145),_.rod(10921893,[O,-1.42,N],[R*2.05,-.36,N+.78],.073),_.cyl(It,O,-1.36,N,.147,.46,0,0,Math.PI/2),_.box(It,O,-1.48,N,.69,.19,2.1,0,0,0,.075),_.box(Bt,O,-1.38,N-1.11,.69,.13,.49,.43,0,0,.034);for(let j=0;j<7;j++)_.box(Bt,O,-1.375,N-.81+j*.28,.51,.027,.05)}_.finish();let v=1400,M=new Float32Array(v*3),E=new Ae;for(let R=0;R<M.length;R++)M[R]=Math.random();E.setAttribute("position",new Ue(M,3));let b=new ls(E,new Re({transparent:!0,depthWrite:!1,uniforms:d,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));b.frustumCulled=!1,o.add(b);let y=new ls(E,new Re({transparent:!0,depthWrite:!1,uniforms:{...d,vent:{value:0},lift:{value:0},origin:{value:W()},pose:{value:new ie}},vertexShader:`
 uniform mat3 pose;uniform vec3 origin;uniform float t,vent,lift,planing;
 varying float a;
 void main(){
  float age=fract(position.x+t*1.12),side=position.z<.5?-1.:1.;
  float ang=position.y*6.283;
  vec3 p;
  if(vent>0.){
   p=vec3(1.86*side+sin(ang)*age*2.,cos(ang)*age*1.4+age*(1.-age)*2.-age*age*1.4,8.+age*(4.+position.z*5.)*vent);
   a=vent;
  }else if(planing>0.){
   p=vec3(side*(3.25+age*(5.+2.*sin(ang))),-.7+age*(1.-age)*(5.+15.*position.z),-3.+age*(11.+21.*position.z));
   a=planing*.8;
  }else{
   p=vec3(sin(ang)*(3.+age*7.),-.74+position.z*age*(1.-age)*8.,cos(ang)*(5.+age*7.));
   a=lift;
  }
  vec4 v=viewMatrix*vec4(origin+pose*p,1.);
  a*=.39*(1.-age);gl_Position=projectionMatrix*v;gl_PointSize=clamp(470.*(.26+age)/max(1.,-v.z),1.,57.);
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));y.frustumCulled=!1,o.add(y);let A,T,S,w,C,D;function I(){A&&(w&&(o.remove(w),w.userData.release(),w=null),D&&(D.dispose(),C=D=null,d.wake.value=u),o.remove(A,T),A.geometry.dispose(),A.material.dispose(),T.dispose(),T.geometry.dispose(),T.material.dispose(),A=T=S=null)}function k(R){I(),R===2&&(C=t1(),D=new xn(C.pixels,C.N,C.N,Tn),D.magFilter=D.minFilter=qe,D.needsUpdate=!0,d.wake.value=D),S=R,A=QM(S,d),o.add(A);let F=S===3;F&&(w=Q0(),o.add(w)),d.air.value.set([0,0,12632249,11914714,15119238][S]),d.deep.value.set([0,0,4410712,3164518,4728885][S]),d.lightColor.value.set(F?13430271:16770758),d.sun.value.set(-.43,F?.34:.24,-.88).normalize(),f.position.copy(d.sun.value),T=new Us(new $a(1,0),new hn({color:F?8562875:8802619,roughness:.86,flatShading:!0}),S===2?0:1e3);let O=new Ze;for(let N=0;N<T.count;N++){let j=14+Math.random()**2*102,ft=Math.random()*6.28,St=j*Math.sin(ft),zt=j*Math.cos(ft),ot=.05+Math.random()**3*j*.055;j<50&&(ot*=.29),O.position.set(St,or(St,zt,S)-ot*.51,zt),O.rotation.set(.34,ft,.21),O.scale.set(ot,ot*(F?1.66:.73),ot*1.14),O.updateMatrix(),T.setMatrixAt(N,O.matrix)}o.add(T)}function L(R,F,O){d.detail.value=+n.ultra();let N=R.surface;N.id!==S&&k(N.id);let j=S===2,ft=N.h,St=N.t,zt=N.impact;if(j&&ft<30&&(d.wakeOrigin.value.set(...C.update(N,O)),D.needsUpdate=!0),d.planing.value=N.flood==="riding"?Dt.smoothstep(Math.hypot(N.vx,N.vz),26,100):0,d.hullYaw.value=N.yaw,d.stepRate.value=Math.min(1,N.move),d.t.value=N.weatherTime??St,d.storm.value=N.wind,d.front.value=j?ar(N):0,d.world.value=S,d.alt.value=ft,d.craft.value.set(N.shipX,N.shipZ),j){let yt=W(0,1,0).applyQuaternion(N.attitude);d.hullPlane.value.set(-yt.x/yt.y,-yt.z/yt.y,N.heave+.03,N.flood==="riding"?1:0)}d.touch.value=N.touch<0?-1:St-N.touch,d.robot.value.set(N.out?N.bot.x:400,N.out?N.bot.z:400),d.boots.value.set(N.out?N.x:400,N.out?N.z:400);let ot=t.ship;o.add(ot,e.room),ot.visible=R.view!==1||N.out&&(!N.inPassage||N.depth>6.8);let q=Dt.smoothstep(ft,410,1800);ot.position.set(N.shipX,ft+(j?.96:1.24+.32*R.gearTravel)+N.heave+zt*2,N.shipZ),ot.quaternion.copy(N.attitude),t.body.rotation.set(-.023*q,0,-.057*q),t.update(R.t,Math.max(jc(R),N.spark||0),0,1,N,R.pos,null,1/0,R.liftPower);let K=y.material.uniforms;K.origin.value.copy(ot.position),K.pose.value.setFromMatrix4(new Yt().makeRotationFromQuaternion(ot.quaternion)),K.vent.value=N.vent||(N.flood==="draining"?.31:0),K.lift.value=Math.min(1,R.liftPower*2)*Math.exp(-ft*.2)+Math.exp(-Math.abs(St-N.touch))+.5*Math.min(1,N.heave/20),y.visible=j&&(K.vent.value>0||K.lift.value>.02),m.visible=ot.visible&&R.gearTravel>.001,m.scale.y=R.gearTravel,m.position.copy(ot.position),m.quaternion.copy(ot.quaternion),e.update(R,F,O),e.room.visible=!ot.visible||N.out||N.hatch>0,e.room.position.copy(ot.position).add(W(0,-.82,0).applyQuaternion(ot.quaternion)),e.room.quaternion.copy(ot.quaternion);let it=(yt,B)=>A0(N,yt,B,or(yt,B,S)-(j?.34:0)),lt=it(N.x,N.z);l.pose(N,R,lt,it),c.bot.visible=N.out||N.hatch>0,c.bot.position.copy(N.bot),c.bot.position.y=it(N.bot.x,N.bot.z),c.bot.scale.setScalar(N.inPassage?.87:1),c.bot.rotation.y=N.heading;let rt=/Sampling|Testing/.test(N.botActivity||"");if(c.bot.rotation.x=rt?-.16*Math.sin(Math.PI*ht((N.nextJob-N.t)/10,0,1)):0,N.out&&c.pose(N.stride*3.13,Math.min(1,N.robotSpeed*.48),F.level,!1,N.roll,N.stride),N.out&&c.refresh(R,F),c.bot.visible&&!R.propScale&&c.bot.scale.setScalar(.9+.1*Dt.smoothstep(An(N,N.bot.x,N.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(St*6),p.visible=!N.sample,N.out){if(r.position.set(N.x,lt+(N.jumpHeight||0)-.071*(N.landFlex||0)+(N.eye||1.628)+Math.sin(N.pace*4)*.027,N.z),r.rotation.set(R.pitch,R.yaw,.017*Math.sin(N.pace*2),"YXZ"),R.view!==1){let yt=l.root.position.clone().add(W(0,1.13,0)),B=R.view===2?W(.46,.79,3.54).applyEuler(new ue(ht(R.pitch,-.88,.17),R.yaw,0,"YXZ")):W(0,0,5).applyEuler(new ue(-N.orbitPitch,N.orbitYaw,0,"YXZ"));for(let Ot=1;Ot<=16;Ot++){let Lt=yt.clone().addScaledVector(B,Ot/16).sub(ot.position).applyQuaternion(ot.quaternion.clone().invert());if(!(Math.abs(Lt.x)<.65&&Lt.z>.25&&Lt.z<9.5&&Lt.y<.97)&&Math.abs(Lt.x)<4.96&&Math.abs(Lt.y)<1.55&&Lt.z>-10.35&&Lt.z<8.65){B.multiplyScalar((Ot-1)/16);break}}r.position.copy(yt).add(B),r.position.y=Math.max(r.position.y,.6+or(r.position.x,r.position.z,S)),r.lookAt(yt),B.length()<.66&&(l.root.visible=!1,r.position.copy(yt).add(W(0,.488,0)),r.rotation.set(R.pitch,R.yaw,0,"YXZ"))}}else if(R.view>=4)sh(r,R,ot);else if(R.view===1)e.eye(r.position,R).applyQuaternion(ot.quaternion).add(e.room.position),r.rotation.set(R.walk?R.pitch:R.pitch-.052-.15*(1-q)*Math.min(1,ft/150),R.yaw,0,"YXZ"),r.quaternion.premultiply(ot.quaternion);else{let yt=W(5,6.6-3.6*R.liftPower*Dt.smoothstep(ft,1,7),29).applyAxisAngle(W(0,1,0),N.yaw);if(R.view===3&&(yt=W(0,0,26).applyEuler(new ue(-N.orbitPitch,N.orbitYaw,0,"YXZ"))),j&&ft<1250){if(R.view===2&&N.phase==="landed"){let Gt=Dt.smoothstep(ar(N)-N.shipZ,-wo-460,-wo+115)*(1-Dt.smoothstep(ar(N)-N.shipZ,2850,4500));yt.applyAxisAngle(W(0,1,0),Gt*(1.53-N.yaw)),yt.multiplyScalar(1+Gt*.27),yt.y+=Gt*Math.min(6,N.heave*.15)}let B=ot.position.y+1.8,Ot=yt.y+Math.min(3,N.heave*.21);for(let Gt=2;Gt<=16;Gt++){let Ct=Gt/16,Z=rr(N,N.shipX+yt.x*Ct,N.shipZ+yt.z*Ct);Ot=Math.max(Ot,1.8+(Z-B+Ct*7)/Ct)}let Lt=N.cameraLift??Ot;yt.y=N.cameraLift=Math.max(Ot,Lt+(Ot-Lt)*(1-Math.exp(-O*3.1)))}if(r.position.copy(ot.position).add(yt),r.lookAt(ot.position.clone().add(W(0,1.8,-1))),R.view===3&&q>0){let B=yt.clone().applyQuaternion(ot.quaternion),Ot=new ae().setFromRotationMatrix(new Yt().lookAt(B,W(),W(0,1,0).applyQuaternion(ot.quaternion)));r.position.lerp(ot.position.clone().add(B),q),r.quaternion.slerp(Ot,q)}if(R.view===2&&q>0){let B=W(0,(5.57-3.1*R.liftPower+Math.sin(R.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(ot.quaternion);r.position.lerp(ot.position.clone().add(B),q),r.quaternion.slerp(ot.quaternion,q)}}if(R.view===2&&N.phase==="down"&&S===3&&!N.out&&!N.free){let yt=Dt.smoothstep(ft,150,355)*(1-Dt.smoothstep(ft,1210,1770)),B=W(0,31,11).applyAxisAngle(W(0,1,0),N.yaw),Ot=new ae().setFromRotationMatrix(new Yt().lookAt(B,W(),W(0,1,0)));r.position.lerp(B.add(ot.position),yt),r.quaternion.slerp(Ot,yt)}if(N.out&&c.bot.visible){let yt=r.position,B=W(N.x,lt+1.23,N.z).sub(yt),Ot=c.bot.position.clone().add(W(0,1.12,0)).sub(yt),Lt=ht(Ot.dot(B)/Math.max(B.lengthSq(),.001),0,1);Ot.addScaledVector(B,-Lt).length()<.83&&(c.bot.visible=!1)}let _t=.001*N.wind+91e-6*Math.abs(N.heaveRate)+.028*Math.exp(-Math.abs(St-N.touch)*2)+.087*zt;r.rotateZ(Math.sin(St*19)*_t+zt*.42),r.rotateX(Math.sin(St*41)*_t),r.updateMatrixWorld(),h.position.copy(r.position),i(o,r,R),s.setRenderTarget(null),s.clear(),s.render(o,r),a.add(ot,e.room)}return L.prepare=R=>{S!==R&&k(R)},L.release=I,L}var lr=(...n)=>new V(...n),hh=lr(0,0,1),KM=.4,Bf=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;Bf.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}Bf.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var JM=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function s1(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,a,o,c]of JM){let l=lr(r,a,o).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,u,d,f,p]of Bf){if(Math.abs(l.z)>p+c)continue;let g=Math.cos(h),x=Math.sin(h),m=l.x*g+l.y*x-u,_=-l.x*x+l.y*g;if(Math.abs(m)>d+c||Math.abs(_)>f+c)continue;let v=lr(m,_,l.z);v.sub(v.clone().clamp(lr(-d,-f,-p),lr(d,f,p)));let M=c-v.length();if(M<=0||M<=s?.pen)continue;v.lengthSq()||v.set(0,0,l.z>=0?1:-1),v.normalize().applyAxisAngle(hh,h),s={point:l.clone().addScaledVector(v,-c).applyQuaternion(n.stationQ),pen:M,normal:v.applyQuaternion(n.stationQ)}}}return s}function Of(n,t,e,i){let s=i.normal,r=i.point,a=n.dockAxis.clone().cross(r).multiplyScalar(e),o=n.vel.clone().multiplyScalar(t).sub(a),c=Math.max(0,-o.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<KM||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*o.length()),h=Math.min(1,l/18),u=n.body[1].clone().multiplyScalar(t).add(r),d={t:n.t,n:s,velocity:a,origin:u,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:u.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};nb(n,d,l,o,t,e),n.damage.push(d),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector(lr(.17,.3,-.25),h);let f=n.sections.R0;if(f&&f.integrity<=0){Vf(n,t,s);return}if(n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.message("Ranger disabled \xB7 Engines lost \xB7 Cabin "+(f?.area?"breached":"intact"),7)}function Vf(n,t,e=null){n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let i=lr(0,1,0).applyQuaternion(n.q),s=n.pos.clone().multiplyScalar(t).addScaledVector(i,2.5),r=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(i,e?2.2:.6);e&&(s.addScaledVector(e,2),r.addScaledVector(e,1.1)),n.eva={pos:s,drift:r,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message(e?"Cabin destroyed \xB7 Thrown clear \xB7 Suit on emergency oxygen":"Hatch open \xB7 Clear of the Ranger \xB7 Suit on emergency oxygen",5)}function r1(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new ae().setFromEuler(new ue((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new ae().setFromEuler(new ue(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var a1=12e5,To=25e3,uh=a1*24**2,tb=uh*.56,eb=101.325;function o1(n,t,e,i){let s=e.clone().divideScalar(a1);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/uh}function nb(n,t,e,i,s,r){let a=t.station,o=t.ship,c=Math.hypot(a.x,a.y)>17?(Math.round(Math.atan2(a.y,a.x)*6/Math.PI)+12)%12:a.x>5?13:12,l=o.z>4.5?Math.abs(o.x)>1.55?o.x>0?3:2:1:Math.abs(o.x)>3.6?o.x>0?5:4:0,h="E"+c,u="R"+l;t.hits=[h,u],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(uh*r));for(let x of t.hits){let m=x[0]==="R",_=n.sections[x]??={integrity:100,pressure:m&&l>1?null:eb,area:0,volume:m?l===0?78:13:c===12?65:c===13?100:350},v=_.integrity;_.integrity=Math.max(0,v-(m?100:83)*Math.min(1,e/18)**1.35),_.integrity<=82&&_.pressure!==null&&(_.area+=6e-4+.18*((100-_.integrity)/100)**3,_.arm=(m?o:a).clone(),_.normal=t.n.clone().multiplyScalar(m?-1:1).applyQuaternion((m?t.shipQ:t.stationQ).clone().invert()))}let d=a.clone().applyQuaternion(t.stationQ),p=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(p,-1/s);let g=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(p).multiplyScalar(To);if(n.sections[h].area>0){let x=To*.9*t.strength;g.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/To/s)}o1(n,d,g,s)}function Gf(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let a=r.pressure;r.pressure=a*Math.exp(-t*196*r.area/r.volume);let o=(a-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-o*318),u=r.arm.clone().applyQuaternion(l);c||n.linked?o1(n,u,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(To*e)),n.omega.addScaledVector(u.cross(h).applyQuaternion(n.q.clone().invert()),1/(To*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),a=n.momentum.length()/tb,o=new ae().setFromAxisAngle(r,a*t);n.mount.premultiply(o).multiply(new ae().setFromAxisAngle(hh,-a*t)).normalize();let c=hh.clone().applyQuaternion(n.mount),l=new ae().setFromUnitVectors(c,r);n.mount.premultiply(new ae().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot(hh.clone().applyQuaternion(n.mount))/uh}n.spinBias+=t*(n.stationSpin-i)}}var Wf=.08,l1=n=>W(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),c1=n=>n.carrier?W(.063,.063,.092):W(.22,.22,n.range<125?.5:.32);function Hf(n,t,e,i){let s=t-n,r=e*i;return Math.abs(s)<=r?t:n+Math.sign(s)*r}function cr(n,t,e){let i=n.q.clone().invert().multiply(e),s=W(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),a=s.setLength((i.w<0?-r:r)/t).multiplyScalar(t),o=n.aimMemory&&n.aimMemory.owner===n.auto?n.aimMemory:null,c=o?.feed?.clone()||W();if(o&&t>=.004){let d=o.q.clone().invert().multiply(e),f=W(d.x,d.y,d.z),p=2*Math.atan2(f.length(),Math.abs(d.w));c=f.setLength((d.w<0?-p:p)/t).applyQuaternion(n.q.clone().invert().multiply(e))}(!o||t>=.004)&&(n.aimMemory={q:e.clone(),feed:c.clone(),owner:n.auto});let l=c1(n),h=l1(n),u=W();for(let d of["x","y","z"]){let f=a[d],p=Math.sqrt(1.6*l[d]*Math.abs(f))+Math.abs(c[d]);u[d]=ht(f/t,-p,p)}return u.divide(h),{x:u.x,y:u.y,z:u.z}}function h1(n,t,e,i,s){if(e.drive!=null||e.brake)return{...cr(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||W(),a=e.velocity||W(),o=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(o).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=a.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(Wf).clampLength(0,1);return{...cr(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function Ao(n,t,e,i){let{x:s=0,y:r=0,z:a=0,brake:o=!1,precision:c=!1}=e,l=W(ht(s,-1,1),ht(r,-1,1),ht(a,-1,1)).multiply(l1(n)),h=c1(n);n.omega.set(Hf(n.omega.x,l.x,h.x,t),Hf(n.omega.y,l.y,h.y,t),Hf(n.omega.z,l.z,h.z,t)),n.q.multiply(new ae().setFromEuler(new ue(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let u=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!o,d=n.sections?.R2?.integrity??100,f=n.sections?.R3?.integrity??100,p=n.carrier?1:(d+f)/200,g=u?ht(e.drive||0,-1,1)*p:0;d!==f&&!n.carrier&&(n.omega.y+=t*g*(f-d)*8e-4),n.previousDrive=n.thrust,n.commandDrive=g,n.precision=!!c,n.thrust=c?0:n.thrust+(g-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(u&&e.strafe||0,u&&e.lift||0,c?-g:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function qf(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:a=!1}=e,o=n.translation.clone().multiplyScalar(Wf),c=0;if(!s){let h=_f(i,r),u=n.previousDrive-n.commandDrive,d=-Math.expm1(-6*t)/6;o.z=-h*(n.commandDrive+u*d/t),c=-h*u*((t-d)/6-.5*t*d)}o.applyQuaternion(n.q),a&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,o.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(o).applyQuaternion(n.q.clone().invert()).divideScalar(Wf).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(W(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(o,.5*t*t/i),n.vel.addScaledVector(o,t/i).clampLength(0,.12),a&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(o.length()*.24+18e-5))}var Xf=n=>Math.hypot(n.x-13,n.z+22),u1=n=>n.id===2?"Wave":"";function hr(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:W(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},Lf(n,n.surface),n.omega.set(0,0,0)}function fh(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):($i(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),z0(n,e,t);return}if(t==="exit"||t==="board")E0(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&Xf(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function f1(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,Lf(n,i),i.phase==="landed"&&(R0(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,fh(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:a=0,side:o=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let u=i.phase!=="landed";if(u&&(s||h||r||a||o||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&$i(n),u&&i.free)O0(n,i,t,e);else if(i.phase==="down"){let _=an[i.id];(s||r||a||o||l)&&(i.guided=!1);let v=i.id===3&&i.guided?zf(i):null,M=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),E=s<-.05,b=l||v?.hold?0:E?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,M*(1+Math.max(0,s)*.36)),y=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),A=_/(1+i.h/(i.local.radius*i.local.scale))**2,T=ht(A-y+(i.sink-b)*3.2,0,_+17);i.sink+=t*(A-y-T),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||v?.hold;let S=ht(i.h/8,0,1);i.yawRate+=(a*.37*S-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let w=Math.sin(i.yaw),C=Math.cos(i.yaw),D=ht(-1.6*i.shipZ-1.6*i.vz,-14,14),I=ht(v?(v.lateral*C-D*w)/7:o-a,-1,1)*S*7,k=ht(v?(v.lateral*w+D*C)/8:r,-1,1)*S*8;i.vx+=t*(I*C+k*w-i.vx*1.1),i.vz+=t*(k*C-I*w-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let L=i.shipX-13,R=i.shipZ+22,F=Math.hypot(L,R);if(F<14&&i.h<24&&(i.shipX=13+14*L/Math.max(.001,F),i.shipZ=-22+14*R/Math.max(.001,F)),i.waveOrigin=i.shipZ,i.id!==2){let N=Math.hypot(i.shipX,i.shipZ),j=31+Math.min(90,i.h*.22);N>j&&(i.shipX*=j/N,i.shipZ*=j/N)}i.bank+=(ht(-I*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let O=Dt.smoothstep(i.h,65,1800);i.pitch+=(-1.32*O-.095*S+k*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=T/(_+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let _=zf(i);i.vx+=t*(_.lateral-i.vx*1.1),i.shipX+=i.vx*t,_.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*Dt.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&k0(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let _=i.id===2&&i.out?i.left+(i.z-i.shipZ)/Ms:i.left;_<48&&!i.warning&&(i.warning=1,n.say("wave")),_<22&&i.warning===1&&(i.warning=2,So(n)==="Outside"&&n.say("backnow")),_<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(So(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}u&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,$i(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=ht((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,j0(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:ht(1-i.left/78,0,1)*ht((i.left+34)/22,0,1);let{basis:d,normal:f,radius:p,scale:g,attitude:x}=i.local;i.attitude.setFromEuler(new ue(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,Dt.smoothstep(i.h,1110,1800)),n.q.copy(d).multiply(i.attitude);let m=W(i.shipX,p*g,i.shipZ).applyQuaternion(d).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(m,p+(i.h+i.heave)/g),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let _=m.clone().multiplyScalar(-i.sink);i.manualLift&&_.add(W(i.vx,0,i.vz).applyQuaternion(d).projectOnPlane(m)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:_,departing:!i.manualLift,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(g),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var pa=[0,0,12e3,13500,14700],Eo=1800;function ur(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*pa[t]}function dh(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=W(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(W(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),a=new ae().setFromRotationMatrix(new Yt().makeBasis(s,i,r)),o=a.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:a,attitude:o,scale:pa[t]/e}}function d1(n,t){let e=ht((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function ab(n,t,e,i,s){let r=Math.asin(ht(i,-1,1))*180/Math.PI,a=90-d1(e,t.alt)*180/Math.PI,o=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<o?"lowentry":r>a+10?"steep":r<a-10?"shallow":"";t.band={pitch:r,desired:a,min:o,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function p1(n,t,e,i){let s=ur(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),a=W(0,0,-1).applyQuaternion(n.q),c=W(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=d1(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),u=new ae().setFromUnitVectors(a,h),d=n.q.clone().rotateTowards(u.multiply(n.q),i*.21);return{...cr(n,i,d),drive:ht(a.dot(r)*1.6,0,1)}}function m1(n,t,e,i,s,r,a,o,c=!1,l=!1){let h=n.body[t],u=pa[t]/e,d=n.pos.clone().sub(h).normalize(),f=d.clone().negate(),p=ur(n,t,e),g=n.entry;if(!g){if(p>Eo&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&p>Eo&&!n.manualEntry&&!(r>0&&s.dot(f)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;g=n.entry={id:t,alt:p,velocity:n.vel.clone().multiplyScalar(n.range<130?840:u).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(g.band=null,c&&(g.manualLift=!0),g.departing)if(o||r)g.departing=!1,n.thrust=0;else{let w=2.26*pa[t]-p,C=Math.min(340,Math.sqrt(Math.max(0,w)*16)),D=-g.sink+ht(C+.3+g.sink,-10*i,7*i),I=g.velocity.clone().projectOnPlane(d).multiplyScalar(Math.exp(-i*.38));if(g.velocity.copy(d).multiplyScalar(D).add(I),n.pos.addScaledVector(g.velocity,i/u),n.vel.copy(g.velocity).divideScalar(u),g.alt=ur(n,t,e),g.sink=-D,n.thrust=.86,g.alt<=Eo&&D<0){let k=dh(n,t,e),L=g.velocity.clone().applyQuaternion(k.basis.clone().invert());hr(n,{...k,height:g.alt,sink:-D,lateral:L.x,longitudinal:L.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=k.attitude.clone()}else w<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"));return!0}(o||r)&&(n.guided=!1);let x=g.velocity,m=an[t]/(1+p/pa[t])**2,_=x.dot(f),v=Math.exp(-Math.max(0,p)/4200),M=Math.sqrt(Math.max(0,p-Eo)*16+86**2),E=n.guided&&n.fuel>0?ht((_-M)*2,0,45):0,b=c&&n.fuel>0&&n.engine==="ready",y=(a?19.61:9.80665)*n.thrust,A=Math.min(.48,v*(l?.0018:16e-5)*x.length()),T=an[t]+17,S=n.fuel>0?Ff(g,p,m,y*s.dot(d)-A*_,T,b,!1):0;if(g.hold!=null&&!r&&n.fuel>0){let w=x.clone().projectOnPlane(d),C=Uf(w.length(),T,S);x.addScaledVector(w.normalize(),-C*i),n.liftPower=Math.hypot(S,C)/T}else n.liftPower=Math.min(1,(S+E)/T);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(g.hold=null),o)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(f,i*(m-E)),x.addScaledVector(s,i*y),x.addScaledVector(d,i*S),x.multiplyScalar(Math.exp(-i*A)),n.guided||p<9e3){let w=x.clone().addScaledVector(f,-x.dot(f));x.addScaledVector(w,-Math.min(1,i*(n.guided?.025+.25*v:.14*v)))}if(g.heat=ht(v*x.lengthSq()/39e3,0,1),g.sink=x.dot(f),g.braking=E>0,n.pos.addScaledVector(x,i/u),n.vel.copy(x).divideScalar(u),g.alt=ur(n,t,e),g.sink>0&&!b&&(g.manualLift=!1),g.alt<11e3&&g.sink>=0&&!g.manualLift&&!b&&g.hold==null&&ab(n,g,t,s.dot(f),M),g.alt<=Eo){let w=dh(n,t,e),C=x.clone().applyQuaternion(w.basis.clone().invert());hr(n,{...w,guided:n.guided,height:g.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=g.hold,b?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=w.attitude.clone()):t===3&&n.say("icepath")}else g.alt>4.4*pa[t]&&g.sink<0&&(n.liftAxis=c?d.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var bs=n=>9.80665*(n?2:1),Vn=299792458,fr=bs(!0),ob=14766e7;function Rn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function ph(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,Dt.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let a=new ks(i),o=a.getLength()*ob,c=2*Vn/fr*Math.acosh(1+o*fr/(2*Vn*Vn));return{curve:a,duration:c,meters:o}}function Yf(n){if(n.first){let u=n.elapsed<n.first.duration,d=u?n.first:n.last;d.elapsed=u?n.elapsed:n.elapsed-n.first.duration;let f=Yf(d);return n.kps=d.kps,n.braking=d.braking,n.passed=!u,n.remaining=d.remaining+(u?n.last.meters/1e3:0),f}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),a=r?Math.max(0,t-e):e,o=(r?n.endRapidity:n.startRapidity)||0,c=o+a*fr/Vn,l=2*Vn*Vn*(Math.sinh(c*.5)**2-Math.sinh(o*.5)**2)/fr/Math.max(1,s),h=r?1-l:l;return n.kps=Vn*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(Dt.clamp(h,0,1))}var lb=185e6,Co=(n,t,e=!0)=>(100+n)*-Math.expm1(-bs(e)*t/lb);function g1(n,t,e){let i=Math.atanh(t/Vn),s=Math.atanh(e/Vn),r=Math.acosh((n.meters*fr/(Vn*Vn)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Vn/fr,duration:(2*r-i-s)*Vn/fr}}function x1(n,t,e,i,s,r){let a=i[r],o=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,u=2*Math.asin(1/(1+l*h**2/c)),d=e.clone().cross(a).setLength([0,0,42800,29100,21100][r]),f=d.clone().normalize(),p=t.clone().sub(a).normalize(),g=p.clone().addScaledVector(f,-p.dot(f)).normalize(),x=Math.acos(Dt.clamp(f.dot(p),-1,1)),m=Math.min(Math.PI-u,x),_=C=>d.clone().addScaledVector(f,h*Math.cos(C)).addScaledVector(g,h*Math.sin(C)),v=_(m+u),M=_(m),E=v.length(),b=M.length();if(b<=E||n.distanceTo(a)<o*2.7)return null;let y=a.clone().addScaledVector(e,o*1.46),A=g1(ph(n,y,e),0,E),T=g1(ph(y,t,e),b,0),S=A.duration+T.duration,w=A.meters+T.meters;return{via:r,turn:u,gain:b-E,vi:E,vo:b,first:A,last:T,curve:A.curve,meters:w,duration:S}}var cb=n=>1+Math.sqrt(Math.max(1-n*n,0)),M1=(n,t="in")=>({spin:n,rHorizon:cb(n),chart:t}),Gn=M1(.94,"in"),y1=new Map;function b1(n){let t=y1.get(n);return t||y1.set(n,t=M1(n,"in")),t}function hb(n){return[n[0],-n[2],n[1]]}var Zf=n=>[n,0,0,0],dr=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2],n[3]+t[3]],v1=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2],n[3]-t[3]],Ci=(n,t)=>[n[0]*t[0],n[1]*t[0]+t[1]*n[0],n[2]*t[0]+t[2]*n[0],n[3]*t[0]+t[3]*n[0]],Qi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t,n[3]*t];function $f(n,t){let e=1/t[0],i=n[0]*e;return[i,(n[1]-t[1]*i)*e,(n[2]-t[2]*i)*e,(n[3]-t[3]*i)*e]}function _1(n){let t=Math.sqrt(Math.max(n[0],1e-300)),e=.5/t;return[t,n[1]*e,n[2]*e,n[3]*e]}function ga(n,t=Gn){let e=t.spin,i=n[0]*n[0]+n[1]*n[1]+n[2]*n[2]-e*e;return Math.sqrt(Math.max(.5*(i+Math.sqrt(i*i+4*e*e*n[2]*n[2])),1e-300))}function jf(n,t){let e=t.spin,i=[n[0],1,0,0],s=[n[1],0,1,0],r=[n[2],0,0,1],a=Ci(r,r),o=v1(dr(dr(Ci(i,i),Ci(s,s)),a),Zf(e*e)),c=Qi(dr(o,_1(dr(Ci(o,o),Qi(a,4*e*e)))),.5),l=_1(c),h=$f(Qi(Ci(c,l),2),dr(Ci(c,c),Qi(a,e*e))),u=$f(Zf(1),dr(c,Zf(e*e))),d=t.chart==="in"?1:-1,f=d*e;return{r:l,f:h,lx:Qi(Ci(dr(Ci(l,i),Qi(s,f)),u),d),ly:Qi(Ci(v1(Ci(l,s),Qi(i,f)),u),d),lz:Qi($f(r,l),d)}}function gh(n,t=Gn){return jf(n,t).f[0]}function xa(n,t=Gn){let e=jf(n,t);return[e.lx[0],e.ly[0],e.lz[0]]}function Ro(n,t=Gn){let e=gh(n,t),i=[1,...xa(n,t)],s=[-1,1,1,1];return i.map((r,a)=>i.map((o,c)=>(a===c?s[a]:0)+e*r*o))}function w1(n,t=Gn){let e=gh(n,t),i=[-1,...xa(n,t)],s=[-1,1,1,1];return i.map((r,a)=>i.map((o,c)=>(a===c?s[a]:0)-e*r*o))}function xh(n,t,e,i=Gn){let s=jf(n,i),r=[s.lx[0],s.ly[0],s.lz[0]],a=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2],o=s.f[0],c=[0,1,2].map(h=>t[h]-o*a*r[h]),l=[1,2,3].map(h=>{let u=t[0]*s.lx[h]+t[1]*s.ly[h]+t[2]*s.lz[h];return .5*(a*a*s.f[h]+2*o*a*u)});return{dP:c,dp:l}}var ma=(n,t,e)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]];function ub(n,t,e,i,s=Gn,r=null){let a=(p,g)=>{let x=xh(p,g,e,s);return r&&(x.dp=x.dp.map((m,_)=>m+r[_])),x},o=a(n,t),c=a(ma(n,.5*i,o.dP),ma(t,.5*i,o.dp)),l=a(ma(n,.5*i,c.dP),ma(t,.5*i,c.dp)),h=a(ma(n,i,l.dP),ma(t,i,l.dp)),u=(p,g,x,m)=>[0,1,2].map(_=>(p[_]+2*g[_]+2*x[_]+m[_])*i/6),d=u(o.dP,c.dP,l.dP,h.dP),f=u(o.dp,c.dp,l.dp,h.dp);return{P:[n[0]+d[0],n[1]+d[1],n[2]+d[2]],p:[t[0]+f[0],t[1]+f[1],t[2]+f[2]]}}function mh(n,t,e,i=Gn){let s=gh(n,i),r=xa(n,i),a=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2];return-e+s*a}function fb(n,t,e=Gn){let i=gh(n,e),s=xa(n,e),r=t[0]*s[0]+t[1]*s[1]+t[2]*s[2],a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=i*i*r*r+(1+i)*(a-i*r*r+1);return(i*r-Math.sqrt(Math.max(o,0)))/(1+i)}function S1(n,t,e,i=Gn){let s=mh(n.P,n.p,n.pt,i),r=ub(n.P,n.p,n.pt,e,i,hb(t||[0,0,0]));n.P=r.P,n.p=r.p,n.pt=fb(n.P,n.p,i);let a=mh(n.P,n.p,n.pt,i);return n.t+=.5*e*(s+a),n.tau+=e,n}function Po(n,t,e){let i=0;for(let s=0;s<4;s++)for(let r=0;r<4;r++)i+=n[s][r]*t[s]*e[r];return i}function T1(n,t,e,i=Gn){let s=w1(n,i),r=[e,t[0],t[1],t[2]];return s.map(a=>a[0]*r[0]+a[1]*r[1]+a[2]*r[2]+a[3]*r[3])}function Qf(n,t,e=Gn){let i=Ro(n,e),s=Math.sqrt(-Po(i,t,t)),r=t.map(o=>o/s),a=i.map(o=>o[0]*r[0]+o[1]*r[1]+o[2]*r[2]+o[3]*r[3]);return{P:[...n],p:[a[1],a[2],a[3]],pt:a[0],tau:0,t:0}}var Io=492.55;var db=299792458,C1=Io/db,A1=new V(0,1,0),pb=(n,t)=>1/(n**1.5+t);function vh(n){if(!n.ks||n.ks.spin!==n.spin){let t=new ae().setFromUnitVectors((n.up||A1).clone().normalize(),A1);n.ks={q:t,inv:t.clone().invert(),par:b1(n.spin),spin:n.spin}}return n.ks}var Kf=(n,t)=>{let e=t.clone().applyQuaternion(n);return[e.x,-e.z,e.y]},Jf=(n,t)=>new V(t[0],t[2],-t[1]).applyQuaternion(n);function E1(n,t){let e=Math.hypot(n[0],n[1],n[2]),i=Math.hypot(n[0],n[1]);if(e<1e-300)return[0,0,0];let s=Math.hypot(e,t)*i/e,r=Math.atan2(n[1],n[0])+Math.atan2(t,e);return[s*Math.cos(r),s*Math.sin(r),n[2]]}function td(n,t){let e=t.spin,i=ga(n,t),r=Math.hypot(n[0],n[1])/Math.hypot(i,e),a=Math.atan2(n[1],n[0])-Math.atan2(e,i);return[i*r*Math.cos(a),i*r*Math.sin(a),n[2]]}function R1(n,t,e,i){let s=Math.hypot(e[0],e[1],e[2]);if(s<1e-300)return[0,0,0];let r=1e-5*Math.max(1,i),a=e.map(l=>l/s),o=n(t.map((l,h)=>l+r*a[h])),c=n(t.map((l,h)=>l-r*a[h]));return o.map((l,h)=>(l-c[h])/(2*r)*s)}var P1=(n,t)=>new V().crossVectors(n.axis,t).multiplyScalar(n.omega);function ed(n,t,e){let{q:i,par:s}=vh(e),r=s.spin,a=Kf(i,n),o=t.clone().add(P1(e,n)),c=Kf(i,o).map(f=>f*Io),l=E1(a,r),h=R1(f=>E1(f,r),a,c,Math.hypot(...a)),u=Ro(l,s),d=[1,...h];if(!(Po(u,d,d)<-.02)){let f=xa(l,s);d=[1,-.85*f[0],-.85*f[1],-.85*f[2]]}return Qf(l,d,s)}function mb(n,t,e,i,s=0){let{inv:r,par:a}=vh(t),o=a.spin,c=xh(n.P,n.p,n.pt,a).dP,l=mh(n.P,n.p,n.pt,a),h=c.map(f=>f/l),u=td(n.P,a),d=R1(f=>td(f,a),n.P,h,Math.hypot(...n.P));return e.copy(Jf(r,u)),i.copy(Jf(r,d)).divideScalar(Io),s&&(e.applyAxisAngle(t.axis,s),i.applyAxisAngle(t.axis,s)),i.sub(P1(t,e)),n}function gb(n,t,e,i){let s=Ro(n.P,i),r=T1(n.P,n.p,n.pt,i),a=[0,e[0],e[1],e[2]],o=Po(s,r,a),c=a.map((u,d)=>u+o*r[d]),l=Math.sqrt(Po(s,c,c));if(!(l>1e-9))return;let h=Qf(n.P,r.map((u,d)=>u+t*c[d]/l),i);!h.p.every(Number.isFinite)||!Number.isFinite(h.pt)||(n.p=h.p,n.pt=h.pt)}var yh=n=>n.P.every(Number.isFinite)&&n.p.every(Number.isFinite)&&Number.isFinite(n.pt);function I1(n,t,e,i=0,s=null){let r=ga(n.P,e),a=Math.min(400,Math.max(1,Math.ceil(t/(.03*(r**1.5+e.spin)))));for(let o=0;o<a;o++)S1(n,null,t/a,e),i&&s&&gb(n,i*t/a,s,e);return n}function L1(n,t,e,i,s=null){let{q:r,par:a}=vh(e),o=i/Io;if(!(o>0))return null;let c=ed(n,t,e);if(!yh(c)||(I1(c,o,a,s?.accel||0,s?.accel?Kf(r,s.dir):null),!yh(c)))return null;let l=-e.omega*c.t*Io,h=new V,u=new V;return mb(c,e,h,u,l),[h.x,h.y,h.z,u.x,u.y,u.z].every(Number.isFinite)?(n.copy(h),t.copy(u),{r:ga(c.P,a),energy:-c.pt}):null}function D1(n,t,e){let i=ed(n,t,e);return yh(i)?-i.pt:NaN}function F1(n,t,e,i,s=180){let{inv:r,par:a}=vh(e),o=ed(n,t,e),c=[],l=()=>Jf(r,td(o.P,a));c.push(l());for(let h=0;h<s;h++){let u=ga(o.P,a),d=Math.hypot(...xh(o.P,o.p,o.pt,a).dP),f=Math.min(.018/pb(u,a.spin),.027*(u**1.5+a.spin),.06*u/Math.max(d,1e-6));if(I1(o,f,a),!yh(o))break;let p=l();if(p.length()<i.low||p.length()>i.high)break;c.push(p)}return c}var nd=1/492.55,xb=(n,t)=>nd/(n**1.5+t);function Lo(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:xb(n.length(),e),spin:e,up:t}}function U1(n,t,e){let i=W().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/nd),r=t.clone().divideScalar(Math.hypot(nd,t.length())),a=r.dot(i.normalize()),o=Math.max(0,r.lengthSq()-a*a);return 299792.458*Math.sqrt((s+a)**2+o*(1-s*s))/(1+s*a)}function _h(n,t,e,i,s=null){return L1(n,t,e,i,s)}function k1(n,t,e){return F1(n,t,e,{low:ke(e.spin),high:94})}var ei=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],z1=Array.from({length:12},(n,t)=>W(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),Ri=z1.concat([W()]),yb=[...z1.map((n,t)=>[t,(t+1)%12]),[12,0]],N1=yb.map(([n,t])=>{let e=Ri[t].clone().sub(Ri[n]),i=e.length(),s=Ri[n],r=Ri[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function B1(n){let t=Ri.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var ya=Math.PI*2,di=()=>new ae,Ke=(n,t,e,i="YXZ")=>di().setFromEuler(new ue(n,t,e,i)),mr=(n,t=W(0,1,0))=>di().setFromRotationMatrix(new Yt().lookAt(W(),n,t)),pr=Ke(0,Math.PI,0),H1=Ke(-.125,.072,-.145,"ZXY"),bh=Ke(-.09,0,0).multiply(H1),fi=W(0,1,0).applyQuaternion(bh.clone().invert()),rd=W(0,0,29).applyQuaternion(H1.clone().invert()),jt=840,Mh=ya*5.6/60,od=W(466,-44,-810).divideScalar(jt),W1=mr(od),_b=W(0,0,1).applyQuaternion(W1),Th=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],Je=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],gr=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),Fo=(n,t,e)=>W(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(bh.clone().invert()),Hn=[0,26/jt,.34,.82,1.14,1e3/jt];function Mb(n,t){return[W(),rd.clone().add(od),Fo(10.3,-1.11,.34),Fo(20,1.45,-.08),Fo(40,-.85,.13),Fo(61,1.78,-.04)]}var ld=.052,V1=3,cd=3.9,bb=.42,id=1e7,G1=.15,wb=30;function q1(n,t){let e=Math.sqrt(n),i=64,s=0;for(let r=0;r<=i;r++){let a=e*r/i,o=r===0||r===i?1:r%2?4:2;s+=o*2*a*a/Math.sqrt(Math.max(2-t*a*a,1e-9))}return s*e/i/3}function Sb(n,t,e){let i=0,s=e;for(let r=0;r<48;r++){let a=.5*(i+s);q1(a,t)<n?i=a:s=a}return .5*(i+s)}function Tb(n,t,e){let i=Math.min(n,ke(e)),s=1-t*t;return{E:t,drift:s,r:i,rmax:i,rem:q1(i,s),lam:1,vlam:0,broken:!1,spag:0}}function Ab(n,t){let e=n.rem,i=n.r;n.rem=e*Math.exp(-t/bb);let s=Math.max(1e-5,Sb(n.rem,n.drift,n.rmax)),r=e-n.rem,a=Math.ceil(r*Math.sqrt(2/Math.min(s,i)**3)/.08);a=Math.min(2e3,Math.max(1,a));let o=r/a;for(let c=1;c<=a;c++){let l=e-o*(c-.5),h=i*Math.pow(Math.max(l,1e-300)/e,2/3),u=Math.max(1e-5,Math.min(i,h)),d=2/u**3;n.broken?(n.vlam+=o*d*n.lam,n.lam=Math.min(1e6,n.lam+o*n.vlam)):(n.lam=id/(id-Math.min(d,.99*id)),n.vlam=0,n.lam-1>G1&&(n.broken=!0,n.lam=1+G1,n.vlam=Math.sqrt(d)*n.lam))}return n.r=s,n.spag=Math.max(n.spag,Dt.smoothstep(n.lam,1,wb)),n.r}var wh=7*365.25*24,Eb=3e6,sd=Fo(10.3,-1.11,.34).length(),Cb=24;function Rb(n,t){let e=Math.max(je(t),n);return(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5))}function ad(n,t){let e=ke(t);if(n<=sd)return Math.min(Eb,wh*(sd-e)/Math.max(.002,n-e));let i=Dt.smoothstep(n,sd,Cb);return Math.exp((1-i)*Math.log(wh)+i*Math.log(Rb(n,t)))}function ws(n,t){return{speed:299792.458*n/(n**1.5+t),period:ya*492.55*(n**1.5+t),rate:ad(n,t)}}var Sh=class{constructor(t=()=>{}){this.say=t,this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:Mh,stationVelocity:W(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:W(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:rd.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:di(),vel:W(),omega:W(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,spag:0,lam:1,plunge:null,lostAt:null,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:W1.clone(),dockAxis:_b.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:W(0,8,35),freeQ:di(),view:2,walk:!1,walkPos:W(...ha),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.q.copy(mr(this.pos.clone().negate(),fi)).multiply(Ke(ld,0,0)),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto&&this.auto.type!=="dive"||this.docked||this.vel.lengthSq()===0&&this.r>je(this.spin))&&(this.frame=Lo(this.pos,fi,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*jt/1e3:U1(this.pos,this.vel,this.frame),this.body=Mb(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(pr),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*Mh+this.spinBias,this.stationQ=this.mount.clone().multiply(Ke(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<Hn[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*jt<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?ur(this,this.arrival,Hn[this.arrival]):null,this.rate=this.sol?1:ad(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=Dt.lerp(wh,this.rate,Dt.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*jt,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*jt,this.closing=-t.normalize().dot(this.vel)*jt,this.alignment=W(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(ht(W(0,1,0).applyQuaternion(this.q).dot(W(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(bh).normalize(),s=Math.asin(ht(i.y,-.998,.998)),r=Ke(s,0,0).multiply(Ke(0,-Math.atan2(i.x,i.z),0)).multiply(bh).multiply(t);return[Math.max(ke(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...ha)}viewAs(t){if(!(this.fall&&(this.carrier||t>2))){if(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&this.eva){let e=this.eva;this.freePos.copy(e.pos).add(W(3,2,8).applyQuaternion(e.orientation)),this.freeQ.setFromRotationMatrix(new Yt().lookAt(this.freePos,e.pos,W(0,1,0).applyQuaternion(e.orientation))),this.fromCam=!1,this.freeMoved=!1;return}t===3&&(this.freePos.copy((this.carrier?W(32,26,82):W(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,jt),this.freeQ.copy(this.q).multiply(this.carrier?Ke(-.28,.37,0):Ke(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1)}}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(pr),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(Ri[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...yf))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/jt),this.q.copy(this.stationQ).multiply(pr))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canBail(){return!this.eva&&!this.surface&&!this.linked&&!this.fall&&!this.dead&&(this.integrity<=.01||!!this.sections.R0?.area)}bail(){this.canBail&&Vf(this,jt)}freeFly(t,{x:e=0,y:i=0,z:s=0,drive:r=0,boost:a=!1,side:o=0}){this.freeQ.multiply(Ke(e*t,i*t,s*t));let c=W(o,0,-r).applyQuaternion(this.freeQ);!a&&!r&&!o&&this.freeGear>1&&this.t-(this.freeIdle??this.t)>1.5&&(this.freeGear=1),(r||o)&&(this.freeIdle=this.t),this.freePos.addScaledVector(c,t*(a?270*10**((this.freeGear||1)-1):12)),(r||o||a)&&(this.freeMoved=!0)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked?Dt.smoothstep(this.t-this.securedAt,.12,1.81):0}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,a=o=>o<2.34?.28:o<2.84?.53:o<7.56?.451:.32;i.x=ht(i.x+t.x*e*1.56,-a(i.z),a(i.z)),Math.abs(i.x)<=a(s)&&(i.z=ht(s,.88,r?9.5:this.innerDoor>=.6?ys-.36:2.79)),i.z>=9.21&&this.crossPort()}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?W(...ha):W(...yf),s=e?W(0,1.575,1.47):W(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=Dt.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=Dt.lerp(e.chair.x,e.aisle.x,Dt.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=B1(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?rd:s.clone().addScaledVector(i.clone().sub(s).normalize(),Hn[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let a=e?x1(i,r,fi,this.body,Hn,e):ph(i,r,fi);if(!a)return null;let o=this.carrier||this.docked?null:yo(this.pos,this.body[1],this.dockAxis,jt,!1,this.vel,this.q,this.fuel);return a.rangerCost=o?ir(o):0,a.dockingTime=o?.duration||0,a.cost=Co(this.endFuel,a.duration),a.allowed=this.endFuel>=a.cost&&this.fuel>=a.rangerCost,a}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/ya))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return dh(this,this.arrival,Hn[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(W(0,.15,1).normalize(),Hn[t]*3.26),this.anchor=this.pos.clone().add(od),this.q.copy(mr(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||hr(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",a=r?this.plan(t,i):null;if(r&&!a){this.message("No transfer needed or flyby unavailable");return}if(a&&!a.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||a)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let o=a;if(!o&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=o?.duration??(e==="tour"?ws(Math.max(this.r,je(this.spin)),this.spin).period:e==="dive"?600:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!o&&(Object.assign(l,yo(this.pos,this.body[1],this.dockAxis,jt,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=ir(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(o){Object.assign(l,o),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=ya,l.center=W(),h>=2&&h<=4){let u=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=ya*Math.sqrt(u**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=Lo(l.fromV,fi,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+Je[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/jt),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/jt),this.updateEnvironment(),t||this.message("Ranger released")}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*jt,r=i.normalize().multiplyScalar(e.through?-1:1),a=W(0,0,-1).applyQuaternion(this.q),o=di().setFromUnitVectors(a,r).multiply(this.q),c=a.dot(r)>.998,l=this.vel.length()*jt,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let u=!c&&l>.18||e.through&&s>3100,d=!c||u||e.through?0:l<96?1:0;e.stage=u?"Braking":c?e.through?"Clearing throat":d?"Accelerating":"Coasting":"Aligning",Ao(this,t,{...cr(this,t,o),drive:d,boost:!0,brake:u},!1),this.vel.addScaledVector(a,t*this.thrust*bs(!0)/jt),u&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-Co(h,t*(Math.abs(this.thrust)+Number(u)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(u))*1.38),e.through&&u&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=Hn[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),a=s.dot(r),o=r.lengthSq();if(a>=0||!o||s.lengthSq()<i*i-1e-8)return;let c=a*a-o*(s.lengthSq()-i*i);if(c<=0)return;let l=(-a-Math.sqrt(c))/o;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*jt),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=W(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:a,fromQ:o}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=ht(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),u=this.body[s],d=di();if(e.curve)this.pos.copy(Yf(e)),this.endFuel=Math.max(0,e.startFuel-Co(e.startFuel,e.elapsed)),d=s===1?this.mount.clone():s===0?di():mr(u.clone().sub(this.pos),fi).multiply(Ke(-.09,-.06,0));else if(i==="tour"){let g=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(g).add(e.center),d=mr(g.clone().negate(),e.axis).multiply(Ke(-.13,.08,-.14*Math.sin(ya*c))),!e.world)for(let[x,m]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(m)}else if(i==="dive")this.diveStep(t),d=mr(this.pos.clone().negate(),fi);else if(s===1){if(e.goal=o0(e),this.momentum&&e.center){let g=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=Dt.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(di().slerp(g,x)).add(this.body[1]),e.velocity.applyQuaternion(di().slerp(g,x))}if(d.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let g=ht((e.elapsed-e.spinStart)/24,0,1),m=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,_=24*this.stationSpin*g**3*(1-.5*g)+Math.atan2(Math.sin(m),Math.cos(m))*g**3*(10+g*(-15+6*g));d.multiply(Ke(0,0,g===1?this.roll:_)),g<1&&(e.stage="Matching spin")}d.multiply(pr)}let f=ht(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,o.angleTo(d)*38):6),0,1),p=di().slerpQuaternions(o,d,f*f*(3-2*f));if(e.legs){let g=e.cruise;if(g&&e.elapsed<=e.spinStart){let m=g.pointing||mr(g.dir,Math.abs(g.dir.dot(fi))>.97?W(1,0,0):fi),_=o;e.elapsed<=g.finish?p.slerpQuaternions(_,m,Dt.smoothstep(e.elapsed-g.turnStart,0,g.turnSeconds-.25)):p.slerpQuaternions(m,d,Dt.smoothstep(e.elapsed-g.finish,0,Math.min(21,e.spinStart-g.finish)))}let x=h1(this,t,e,p,jt);if(Ao(this,t,x,!0),qf(this,t,x,jt),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else{let g=i==="dive"&&e.elapsed<V1;t<=.4?Ao(this,t,{...cr(this,t,p),drive:e.curve||g?1:0,boost:!!e.curve},!1):(this.q.copy(p),this.omega.set(0,0,0),this.thrust=e.curve||g?1:0),i!=="dive"&&this.vel.subVectors(this.pos,h).multiplyScalar(1/t)}c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message(Je[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}diveStep(t){let e=this.auto;if(!e.inertial){let h=Lo(this.pos,fi,this.spin);this.vel.add(W().crossVectors(h.axis,this.pos).multiplyScalar(h.omega)),this.frame=Object.assign(h,{omega:0}),e.inertial=!0}let i=this.frame,s=W();if(e.elapsed<V1){let h=this.vel.clone().add(s),u=this.pos.clone().normalize(),d=u.multiplyScalar(h.dot(u)).sub(s);this.vel.lerp(d,1-Math.exp(-t/.7)),_h(this.pos,this.vel,i,t);return}let r=this.pos.length(),a=Math.max(.04,Math.sqrt(Math.max(0,2/r-.05))),o=.45*r,c=Dt.clamp(o*492.55/a,1,4e4),l=Math.min(t*c,500);_h(this.pos,this.vel,i,l),this.t+=l-t,this.local+=l-t,this.far+=(l-t)*this.rate}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/jt),this.q.copy(this.stationQ).multiply(pr),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5)}captureHorizon(t){if(this.sol||this.fall)return!1;let e=ke(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),a=t.lengthSq()-e*e;if(a>0){let c=r*r-s*a;if(s===0||c<0||r>=0)return!1;let l=a/(-r+Math.sqrt(c));if(l>1)return!1;this.pos.copy(t).addScaledVector(i,l)}else this.pos.copy(t);this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001);let o=this.frame?D1(t,this.vel,this.frame):NaN;return this.plunge=Tb(this.pos.length(),Number.isFinite(o)?ht(o,.2,4):1,this.spin),this.spag=0,this.lam=1,this.lostAt=null,this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=this.view===1&&!this.walk&&!this.carrier?1:2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=W(0,0,-1).applyQuaternion(this.q),r=di().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:a=0,boost:o=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=ht(this.pitch+i*t*1.5,-1.28,1.28);let c=W(a,0,-r).applyQuaternion(Ke(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,o&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=ht(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",this.view===3&&(this.freeFly(t,e),e={}),Gf(this,t,jt,Mh),r1(this,t,e,jt),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let p=Math.ceil(t*60);for(let g=0;g<p;g++)this.step(t/p,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let p=Math.ceil(t/.125);for(let g=0;g<p;g++)this.step(t/p,e);return}let i=this.auto;if(i?.legs&&!this.seal){let p=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),g=p?p.time+p.seconds-i.elapsed:1/0;if(t>g+1e-8){this.step(g,e),this.step(t-g,e);return}}let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=ht(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=ht(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?wh:ad(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",Gf(this,t,jt,Mh),y0(this,t),this.surface){f1(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/jt),this.q.copy(this.stationQ).multiply(pr),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let p=this.auto?.next;this.stopAuto(!0),this.lock(),p&&this.go(p.id,p.type,p.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(Ab(this.plunge,t)),this.lam=this.plunge.lam,this.spag=this.plunge.spag,this.faceInward(t,3.8),this.updateEnvironment(),this.lam>1.15&&this.warn("stress"),this.spag>=1&&this.lostAt===null&&(this.lostAt=this.fall),this.lostAt!==null&&this.fall-this.lostAt>=cd&&(this.dead=!0);return}let a=this.pos.clone();if(!this.sol&&this.r<=ke(this.spin)){this.captureHorizon(a);return}let{x:o=0,y:c=0,z:l=0,drive:h=0,boost:u=!1,brake:d=!1,side:f=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=Lo(this.pos,fi,this.spin),this.entry=null,this.guided=!1),this.view===3?(this.freeFly(t,{x:o,y:c,z:l,drive:h,boost:u,side:f}),!this.sol&&this.freePos.length()<jt*ke(this.spin)+.5&&this.freePos.setLength(jt*ke(this.spin)+.5)):this.auto&&(o||c||l||h||d||e.lift||e.strafe)&&this.interrupt(),this.interrupted){let p=this.interrupted;p.released=o||c||l||h||d||e.lift||e.strafe?0:p.released+t,p.released>.45&&(p.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(pr),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/jt);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let p=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,d=!1),p||(o=c=l=h=0,d=!1),p&&(o||c||l||h||d||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&p&&!d&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*bs(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let g=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:o,y:c,z:l,drive:h,boost:u,brake:d,precision:g&&e.precision,strafe:p?e.strafe:0,lift:p?e.lift:0},m=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;m&&this.guided&&Object.assign(x,p1(this,this.arrival,Hn[this.arrival],t)),Ao(this,t,x,g),this.carrier?this.endFuel=Math.max(0,this.endFuel-Co(this.endFuel,t*Math.abs(this.thrust),u)):(!g||m)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(m?u?.16:.065:u?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let _=W(0,0,-1).applyQuaternion(this.q);if(m&&m1(this,this.arrival,Hn[this.arrival],t,_,h,u,d,p&&e.vtol,p&&e.precision)){if(this.surface)return;this.updateEnvironment()}else if((this.gateZone||this.sol)&&!g)this.vel.addScaledVector(_,t*this.thrust*bs(u)/jt),d&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t);else if(g)qf(this,t,x,jt);else{if(d&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.sol||g)this.vel.addScaledVector(_,t*this.thrust*bs(u)/14766e7),this.vel.clampLength(0,g?.12:.0019),this.pos.addScaledVector(this.vel,t);else{let v=this.thrust*bs(u)*C1;this.r>je(this.spin)&&this.vel.clampLength(0,.0019),(this.vel.lengthSq()>0||this.r<je(this.spin)||v)&&_h(this.pos,this.vel,this.frame,t,v?{accel:v,dir:_}:null)}d&&this.vel.length()<(g?12e-5:1e-12)&&this.vel.set(0,0,0)}if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let v=s1(this,jt);if(v){Of(this,jt,this.stationSpin,v);return}if(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin")),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0);else{let M=this.pos.clone().sub(this.body[1]).normalize();Of(this,jt,this.stationSpin,{point:M.clone().multiplyScalar(5.79),normal:M,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let v=this.arrival,M=this.pos.clone().sub(this.body[v]);ur(this,v,Hn[v])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[v]).add(M.setLength(Hn[v]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(a),!this.captureHorizon(a)){if(this.r=this.pos.length(),!this.sol&&this.r<je(this.spin)&&!this.auto&&!this.docked){let p=ht((je(this.spin)-this.r)/(je(this.spin)-ke(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*p)}this.carrier&&this.updateEnvironment(),this.r<ke(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var Pb={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},De=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+Pb[n]+"</svg>";function ud(n){let t=+n.slice(1);return n[0]==="E"?ei[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var wt=n=>document.getElementById(n),ze=n=>"<kbd>"+n+"</kbd>",xe=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",X1=(n,t,e)=>xe(n,De(t,20),e,"tool"),hd=(n,t)=>De(n,15)+"<span>"+t+"</span>",Uo=(n,t)=>"<span>"+n.split(" ").map(ze).join("")+"<em>"+t+"</em></span>",ko=(n,t,e,i="")=>xe(n,De(t,18)+"<span>"+e+"</span>"+(i?ze(i):De("arrow",15)),e,"quick");function j1(){wt("hud").innerHTML=`
 <header>
 <div class="brand">${De("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>xe("view"+(t+1),De(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${xe("mounts",De("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${De("menu",18)}<span>Flight menu</span>${De("down",15)}</button>
  ${X1("full","full","Enter fullscreen")}${X1("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${ko("settings","settings","Flight settings")}${ko("help","keys","Controls","?")}
   ${ko("sound","sound","Sound","M")}${ko("hideHud","eye","Hide HUD","H")}
   ${ko("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${De("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${hd("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${hd("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${hd("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${De("time",17)}<span id="timeValue">1\xD7</span>${De("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>xe("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${De("cockpit",18)} Leave seat ${ze("F")}</button>
 <button id="seatPrompt" hidden data-do="stand" aria-keyshortcuts="F">${ze("F")} Sit in pilot seat</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button data-do="land">TARS landing ${ze("X")}</button>
   <button data-do="manualEntry">Fly manually</button>
   <button data-do="stayOrbit">Stay in orbit</button>
  </div>
 </aside>
 <aside id="coursePrompt" hidden>
  <div role="status"><b id="courseName"></b><span id="courseEstimate"></span></div>
  <button data-do="resumeCourse">Resume course</button>
  <button data-do="dropCourse">Cancel course</button>
  <button data-do="foldCourse" title="Minimize" aria-label="Minimize course prompt">\u2212</button>
  <button data-do="unfoldCourse" title="Show paused course">TARS \xB7 Course paused</button>
 </aside>
 <div id="subtitle"></div>
 <footer>
 ${xe("copilot",'<span class="vox">'+De("wave",23)+"</span><span>TARS</span><i></i>"+ze("E"),"Talk to TARS (E)","copilot")}
 <div class="legend">${Uo("W S","Thrust")+Uo("A D","Roll")+Uo("\u2190 \u2191 \u2193 \u2192","Steer")+Uo("Shift","Boost")+Uo("Space","Brake")}</div>
 ${xe("map",De("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+ze("G"),"Open system map (G)","map")}
 </footer>
`}function Zt(n,t){let e=wt(n);e.textContent!=t&&(e.textContent=t)}function Ib(n){let t=wt("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(u,d,f,p,g=1){t.beginPath(),t.arc(0,0,u,d,f),t.strokeStyle=p,t.lineWidth=g,t.stroke()}function i(u,d,f,p,g,x=1){t.beginPath(),t.moveTo(u,d),t.lineTo(f,p),t.strokeStyle=g,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:a}=new ue().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),o="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(a);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let u=-4;u<=4;u++){let d=h+u*10;i(-44,d,44,d,u===0?"#edf0efba":"#ddeeff2e",.7),u&&i(-8,d,8,d,"#e1eaff94",1)}for(let u=-3;u<=3;u++){let d=Math.sin(u*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(d*56,-26,d*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let u=0;u<60;u++)t.save(),t.rotate(u*Math.PI/30),i(0,-47,0,u%5?-49:-53,u%5?l:c,u%5?.84:1.3),t.restore();for(let u of[-1,1]){i(u*56,0,u*78,0,c),i(u*22,0,u*8,0,o,1.8),i(u*8,0,u*5,4,o,1.8);for(let d of[-2,-1,1,2])i(u*58,d*7,u*(d%2?61:64),d*7,l)}e(2,0,Math.PI*2,o,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=o,t.fill()}var Y1="",Z1,$1=0;function Lb(n){let t=n.interrupted,e=wt("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===Z1&&n.t<$1))return;Z1=t,$1=n.t+3;let i=t.type==="tour"?"scenic orbit":Je[t.id][0];Zt("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Zt("courseEstimate",s?Rn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function fd(n,t,e){let{speed:i,period:s}=ws(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((I,k)=>{if(I.classList.toggle("active",k===3?n.view>=4:n.view===k+1),k===3){I.hidden=!!n.surface?.out;let L=I.querySelector("span"),R=H0(n)||"Mounts";L.textContent!==R&&(L.textContent=R)}if(k<2){let L=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[k],R=I.querySelector("span");R.textContent!==L&&(R.textContent=L,I.title=L,I.setAttribute("aria-label",L))}});let a=wt("damageAlert");if(a.hidden=!n.damage.length,!a.hidden){let I=Object.entries(n.sections).filter(([,R])=>R.area>0).sort((R,F)=>R[1].pressure-F[1].pressure)[0],L=(I?ud(I[0])+" \xB7 "+I[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";a.textContent!==L&&(a.textContent=L)}let o=Qc(n);Zt("speedLabel",n.fall?"Infall":o?"Relative":"Velocity"),Zt("speedUnit",o&&!n.fall?"m/s":"km/s"),Zt("speed",n.fall?"299,792":o?(n.docked?0:n.vel.length()*jt).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Zt("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:u}=sr(n),d=n.auto?.legs&&l<5e-4&&n.vel.length()*jt>.02,f=n.liftAxis&&n.liftPower&&!l?"Lift":d?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Zt("propulsionLabel",f),Zt("thrust",f==="Lift"?"100%":u),wt("burn").style.width=(f==="Lift"?n.liftPower:l)*100+"%",Zt("shiptime",gr(n.local)),Zt("earth",gr(n.far)),Zt("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),wt("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Zt("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Zt("name",n.carrier?"Endurance":n.sol?"Saturn":Je[n.docked||n.auto?.legs?1:r][0]);let p=(n.r-ke(n.spin))*147.66;Zt("class",n.carrier?n.walk?ei[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?Je[r][1]:n.fall?"Inside the event horizon":(p>1e3?(p/1e3).toFixed(2)+"B":Math.max(0,p).toFixed(1)+"M")+" km to horizon");let g=n.body[1].clone().multiplyScalar(jt).project(t);wt("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||g.z<0||g.z>1||Math.abs(g.x)>.91||Math.abs(g.y)>.68||n.range>3700,wt("marker").style.left=(g.x+1)*50+"%",wt("marker").style.top=(1-g.y)*50+"%",Zt("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x=n.lostAt===null?"Horizon crossed    /    Hull failing":"Horizon crossed    /    Signal loss in "+Math.max(0,cd-(n.fall-n.lostAt)).toFixed(1)+" s"),n.view===8&&Zt("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Zt("class","Airlock \xB7 Floor port sealed"),Zt("notice",x),wt("notice").className=n.alarm||n.fall?"warning":"",wt("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let m=Math.max(0,n.range-15),_=m<5?Math.round(m*100)+" cm":m.toFixed(1)+" m",v=bo(n);wt("seatPrompt").hidden=!v;let M=n.view===1&&(n.assisting||n.seal)&&n.canStand;wt("leaveSeat").hidden=!M;let E=()=>xe("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+ze("T"),n.assisting?"Take manual control":"Engage TARS"),b="";if(n.auto?b=E():n.canBail?b=xe("bail","Bail out"):n.walk&&!n.linked?b="":n.docked&&n.inRanger&&!n.aboardWalk?b=xe("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?b=xe("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+Je[r][0]+" "+ze(r===5?"X":"Q")):r===5?b=xe("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+ze("X")):n.view===1&&!n.linked&&!n.entry&&!M&&(b=xe("stand","Leave seat "+ze("F"))),n.linked&&(!n.auto&&!b.includes('data-do="undock"')&&(b+=xe("undock","Undock Ranger")),n.view===1&&(Zt("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Zt("name",n.inRanger?"Ranger":"Endurance"),Zt("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?ei[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!M&&(b+=xe("stand","Leave seat "+ze("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(b='<div class="guidance">Port '+_+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?b:xe("dock","Auto dock "+ze("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let I=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(b+=xe("entryOptions","Enter "+Je[r][0]+" "+ze("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||I||n.manualEntry||n.guided)){Zt("status",I?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Zt("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Zt("speedLabel","Local speed"),Zt("speedUnit","m/s"),Zt("speed",(I?.velocity.length()||0).toFixed(1));let L=I?Math.abs(I.sink).toFixed(1)+" m/s "+(I.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",R=I?I.departing?"Ascent to orbit":I.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":I.braking?"Entry braking":I.alt<11e3?"Atmospheric entry":"Orbital approach":Je[r][0],F="";if(I?.band){let{rate:O,min:N,max:j,pitch:ft,desired:St,warning:zt}=I.band,ot={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[zt]||"On profile",q=(K,it,lt,rt)=>'<div class="band"><i style="left:'+100*it/rt+"%;width:"+100*(lt-it)/rt+'%"></i><b style="left:'+ht(K/rt*100,1,99)+'%"></b></div>';F=q(O,N,j,j*1.25)+"Nose down "+ft.toFixed(0)+"\xB0 \xB7 Aim "+St.toFixed(0)+"\xB0"+q(ft,St-10,St+10,90)+'<strong class="'+(zt?"caution":"nominal")+'">TARS \xB7 '+ot+"</strong>"}b='<div class="guidance">'+R+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+L+F+"</div>"+E()+(!I&&n.range>=125?b:"")}}if(n.auto?.legs){let I=n.auto,k=I.drive===0&&I.stage==="Rendezvous"&&I.peakThrust>0,L=I.spinLocked||I.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":k?"<br>Peak "+Math.round(100*I.peakThrust)+"% \xB7 Brake in "+Rn(I.legs.find(R=>R.drive===-1).time-I.elapsed):"";b='<div class="guidance">TARS \xB7 '+(I.stage||"Rendezvous")+" \xB7 "+(c?u+" RCS":l<5e-4?d?"Coasting":"Idle":h==="Reverse"?u+" reverse":u+(I.boost?" boost":" thrust"))+"<br>"+_+" to port \xB7 "+(m<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*jt).toFixed(2)+" m/s")+L+"<br>"+Rn(I.duration-I.elapsed)+" remaining</div>"+E()}if(n.auto?.curve){let I=n.auto;b='<div class="guidance">'+(I.via?(I.passed?"Flyby complete":"Flyby \xB7 "+Je[I.via][0])+"<br>":"")+"Endurance \xB7 "+(I.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Rn(I.duration-I.elapsed)+" to arrival</div>"+xe("sleep","Crew sleep")+E()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(b='<div class="guidance">'+Tf(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),wt("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,wt("warp").hidden)wt("timeChoices").hidden||(wt("timeChoices").hidden=!0,wt("timeToggle").setAttribute("aria-expanded","false"));else{Zt("timeValue",n.warp+"\xD7");for(let I of wt("timeChoices").children){let k=I.dataset.do==="warp"+n.warp;k!==I.classList.contains("chosen")&&(I.classList.toggle("chosen",k),I.setAttribute("aria-pressed",String(k)))}}n.auto?.next&&(b='<div class="guidance">Next \xB7 '+Je[n.auto.next.id][0]+"</div>"+b),n.auto?.type==="tour"&&(b='<div class="guidance">Scenic orbit \xB7 '+Rn(n.auto.duration-n.auto.elapsed)+"</div>"+E()),Lb(n),wt("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let y=n.surface,A=wt("engineControl"),T=n.engine==="off",S=y?y.phase==="landed"&&!y.launchQueued&&!y.out&&!y.hatch&&!y.impact&&(!y.flood||y.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(A.hidden=!S||!(T||n.engine==="ready"),!A.hidden){A.classList.toggle("offline",T);let I=T?"Start engines":"Shut down engines";A.children[1].textContent!==I&&(A.children[1].textContent=I)}if(document.body.classList.toggle("atmo",!!n.entry||!!y&&!y.out&&y.phase!=="landed"),document.body.classList.toggle("surface",!!y),document.body.classList.toggle("outside",!!y?.out),document.body.classList.toggle("recovery",!!y?.flood&&y.flood!=="ready"&&y.phase==="landed"),document.body.classList.toggle("descending",y?.phase==="down"),wt("impact").style.opacity=y?.impact?Math.min(1,y.impact*.91):0,wt("waypoint").hidden=!y?.out,y){let I=y.phase==="down",k=y.phase==="up",L=y.left<30;if(Zt("status",I?y.h>680?"Cloud deck":y.hover?"Hover":y.h<10?"Touchdown assist":"Final approach":k?"Climbing":y.out?"EVA":y.id===2?"Water landing":"Landed"),Zt("name",Je[y.id][0]),Zt("class",I||k?Math.round(y.h)+" m \xB7 "+Math.abs(y.sink).toFixed(1)+" m/s "+(y.sink<0?"\u2191":"\u2193"):y.out?"TARS \xB7 "+(y.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),wt("marker").hidden=!0,b="",wt("expedition").className=L?"danger":"",Zt("expedition",I?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":k&&y.h>60?"POWERED ASCENT":y.id===3?"MANN  /  0.80 g":y.id===4?"EDMUNDS  /  1.00 g":u1(y)+" arrival   "+Rn(y.left)),y.id===2&&y.left<=0&&!I&&Zt("expedition",y.phase==="up"?"Powered ascent":"Swell passing"),(I||k)&&!y.impact){let R=kf(y);if(R){let F=R.x-y.shipX,O=oh(y,R)>1,N=F*Math.cos(y.yaw)>0?"Right \u2192":"\u2190 Left",j=O?"Gap aligned":(y.guided?"Correcting":N)+" \xB7 "+Math.ceil(Math.abs(F))+" m";b='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(y.h-R.h)-24))+" m<br>"+j+"</div>",wt("expedition").classList.toggle("danger",!O&&Math.abs(y.h-R.h)<245)}b+=E(),k&&Zt("expedition",y.manualLift?n.thrust>.01?y.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(y.phase==="landed"&&!y.impact)if(y.out&&y.inPassage){wt("waypoint").hidden=!0;let R=y.hatch<1;Zt("status",y.depth<3?"Ranger cabin":y.depth<8.21?"Airlock":"Ramp"),Zt("class",y.seatMotion?"Harness":y.closing?"Sealing":R?"Opening hatch":"Hatch open"),!y.seatMotion&&(!v||!y.crossed&&Math.cos(n.yaw-y.yaw)<0)&&(b='<div class="guidance">'+(R?"Opening ramp":y.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(y.out){let R=y.sample||L||y.manualHome,F=Ef(y),O=Xf(y);R&&F&&(wt("waypoint").hidden=!0);let N=R?_s(y,0,10).setY(1.6):W(13,2.38,-22),j=N.distanceTo(t.position),ft=N.clone().project(t),St=N.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),zt=wt("waypoint"),ot=St.z>=0;zt.style.left=(ot?St.x>0?82:18:ht(50+ft.x*50,18,82))+"%",zt.style.top=(ot?52:ht(50-ft.y*50,34,64))+"%",Zt("waypoint",(ot&&St.x<0?"\u25C0 ":"")+(R?"Hatch":"Sensor")+" \xB7 "+Math.round(j)+" m"+(ot&&St.x>0?" \u25B6":"")),!y.sample&&O<3&&(b=xe("collect","Recover sample "+ze("X"))),F&&(b+='<div class="guidance">Walk up the ramp</div>'),!F&&!b&&!y.sample&&!L&&(b=xe("guideHome",R?"Locate sensor":"Locate Ranger"))}else if(y.flood&&y.flood!=="ready"){let R=Math.ceil(100*y.water)+"%",F=y.flood==="riding",O=Math.round(y.charge*100)+"%",N={riding:(y.surfing?"Sliding":Math.abs(y.heaveRate)<4&&y.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(y.heave)+" m  /  "+Math.round(y.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+R,purge:"Water "+R+"  /  Pressure "+O,ignite:"Dry  /  Pressure "+O,starting:"Ignition \xB7 "+Math.round(y.spool*100)+"%"};Zt("status",F?"Wave contact":"Engine recovery"),Zt("class",F?y.surfing?Math.round(y.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Zt("expedition",N[y.flood]);let j={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[Df(n)],ft=n.aboardWalk?"Return to the Ranger pilot seat":y.flood==="ignite"?j?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":y.flood==="purge"?n.fuel<.75?"Insufficient propellant":y.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";b=(ft?'<div class="guidance">'+ft+"</div>":"")+(j?xe(y.flood,j+" "+ze("X"),j):"")}else Zt("class",y.hatch?y.crewInside?"Sealing airlock":"Waiting for TARS":Tf(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!y.hatch&&!y.launchQueued?n.aboardWalk?(Zt("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(b=xe("exit","Open hatch "+ze("X")))):b=xe("exit","Leave seat "+ze("F"))+E():y.launchQueued&&(b=E())}let w=y||n.entry,C=wt("flightData");if(C.hidden=!w||y?.out||y?.impact||y?.flood&&y.flood!=="ready",!C.hidden){let I=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",k=y?Math.hypot(y.vx,y.vz):w.velocity.length(),L=w.hold!=null?"HOLD  "+w.hold.toFixed(1)+" m":n.assisting?"TARS":y?.phase==="landed"?"ON SURFACE":y?.support>.97?"FORWARD FLIGHT":y?.support>.03?"TRANSITION":"MANUAL",R=y?.unsafe?"PULL UP \xB7 BRAKE":L;C.classList.toggle("unsafe",!!y?.unsafe),Zt("flightData",R+`
`+Math.round(k)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+I),y?.free&&!y.impact&&y.phase!=="landed"&&(Zt("status",w.hold!=null?"Altitude hold":y.sink<0?"Climbing":"Descending"),Zt("expedition",y.unsafe?"SINK RATE HIGH":w.hold!=null?"HOLD   /   "+w.hold.toFixed(1)+" m":y.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(b='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(b+=xe("deck","Deck plan "+ze("B")));let D=wt("arrivalPrompt");if(D.hidden=!n.offerEntry,!D.hidden){let I=n.inRanger&&!n.aboardWalk;Zt("arrivalPlace","In orbit \xB7 "+Je[r][0]),Zt("entryQuestion",I?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),D.classList.toggle("away",!I)}if(n.aboardWalk&&n.view===1&&!y&&!n.entry&&(Zt("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Zt("name",n.inRanger?"Ranger":"Endurance"),Zt("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":ei[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let I=n.pos.distanceTo(n.body[5])*jt-1e3;Zt("name",n.sol?"Saturn":"Wormhole"),Zt("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let k=I>1e3?(I/1e3).toFixed(2)+" km":Math.max(0,Math.round(I))+" m";b='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+k+" to surface")+"<br>"+(n.auto?k+" \xB7 ":"")+(n.vel.length()*jt).toFixed(1)+" m/s</div>"+(n.auto?E():xe("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+ze("X"))),n.sol&&!n.auto?b+=xe("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(b+=xe("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+ze("Q"))),n.carrier&&!n.auto&&(b+=xe("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(b+=xe("stand","Leave seat "+ze("F"))),n.scope>=0&&(Zt("name",Th[n.scope]),Zt("class","Telescope \xB7 Drag to rotate"),b=xe("solMap","Choose planet")+xe("scopeOff","Exit telescope"))}if(n.eva){Zt("status","Hull breach"),Zt("name","Emergency EVA"),Zt("class","Free drift \xB7 Arrows to look"),Zt("speedLabel","Drift"),Zt("speedUnit","m/s"),Zt("speed",n.eva.drift.length().toFixed(2)),Zt("propulsionLabel","Suit O\u2082"),Zt("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),wt("burn").style.width=n.eva.oxygen/1.8+"%",b='<div class="guidance oxygen">Emergency oxygen<br><b>'+gr(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let I of["marker","dockCam","seatPrompt","leaveSeat"])wt(I).hidden=!0}if(wt("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(b=""),document.body.classList.toggle("walking",n.walk),b!==Y1){let I=wt("actions"),k=document.createElement("template");k.innerHTML=b;let L=k.content.children;if(I.children.length===L.length&&[...L].every((R,F)=>R.tagName===I.children[F].tagName&&R.dataset.do===I.children[F].dataset.do))for(let R=0;R<L.length;R++){let F=I.children[R];F.className=L[R].className,F.innerHTML!==L[R].innerHTML&&(F.innerHTML=L[R].innerHTML)}else I.replaceChildren(k.content);Y1=b}document.body.classList.toggle("interior",n.view===1),wt("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",wt("hud").classList.toggle("talking",!!e.caption),Ib(n)}var Q1=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function Db(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&Q1(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function K1(){let n=new Map,t=(r,a)=>r+a*256;function e(r){r.updateMatrix();let a=r.matrix.elements;r.userData.solid=o=>{o.computeBoundingBox();let{min:c,max:l}=o.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=o.attributes.position.array,u=[];function d(x,m){u.push({x:a[0]*x+a[8]*m+a[12],z:a[2]*x+a[10]*m+a[14]})}for(let x=0;x<h.length;x+=3){let m=h[x+1],_=x%9===6?x-6:x+3,v=h[_+1];if(m>=.145&&m<=1.79&&d(h[x],h[x+2]),m!==v)for(let M of[.145,1.79]){let E=(M-m)/(v-m);E>0&&E<1&&d(h[x]+E*(h[_]-h[x]),h[x+2]+E*(h[_+2]-h[x+2]))}}let f=Db(u);if(f.length<3)return;let p=f.map(x=>x.x),g=f.map(x=>x.z);for(let x=Math.floor(Math.min(...p)-.235);x<=Math.max(...p)+.235;x++)for(let m=Math.floor(Math.min(...g)-.235);m<=Math.max(...g)+.235;m++){let _=t(x,m);n.has(_)||n.set(_,[]),n.get(_).push(f)}}}function i(r,a){let o=!0,c=1/0,l,h;for(let d=0;d<a.length;d++){let f=a[d],p=a[(d+1)%a.length];Q1(f,p,r)<0&&(o=!1);let g=p.x-f.x,x=p.z-f.z,m=Math.min(1,Math.max(0,((r.x-f.x)*g+(r.z-f.z)*x)/(g*g+x*x))),_=r.x-f.x-m*g,v=r.z-f.z-m*x,M=_*_+v*v;M<c&&(c=M,l=_,h=v)}if(!o&&c>=.235*.235-1e-10||c<1e-16)return!1;let u=(o?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*u,r.z+=h*u,!0}function s(r,a,o){let c=Math.ceil(Math.hypot(a,o)/.065);for(let l=0;l<c;l++){r.x+=a/c,r.z+=o/c;for(let h=0;h<4;h++){let u=n.get(t(Math.floor(r.x),Math.floor(r.z))),d=!1;if(u)for(let f of u)i(r,f)&&(d=!0);if(!d)break}}}return{attach:e,move:s}}var Fb=2106155,zo=8093569,Ub=14276808,kb=4277322,Ah=16755777,Pi=n=>Math.min(1,Math.max(0,n||0)),J1=n=>824e-8*25/Math.max(n,.001)**3/9.81,dd=(n,t)=>2*t/(n**3+t*t*n+2*t*t),Eh=new Map;function Ch(n,t,e){let i=Eh.get(n);i||Eh.set(n,i={dial:[],lamp:[],lever:[],knob:[]}),i[t].push(e)}var zb=new Wt(8843980),Nb=new Wt(Ah),pd=new Wt(2304301),tg=[n=>n.engine==="off"?0:n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0?1:.5,n=>(n.carrier?n.endFuel:n.fuel)>0?1:0,n=>n.auto?1:0,n=>n.gearTravel>=1?1:n.gearTravel>0?.5:0,n=>n.docked||n.linked?1:n.seal?.5:0,n=>n.dead?0:n.integrity<100?.5:1,n=>n.alarm?.5:1,n=>n.dead?0:1];function eg(){let n=Array.from({length:9},()=>{let y=document.createElement("canvas");y.width=448,y.height=332;let A=new Qn(y);return A.colorSpace=We,A.anisotropy=4,{mat:new cn({map:A,toneMapped:!1}),t:A,c:y.getContext("2d")}}),t=-1,e=-1,i=n.map(()=>[]),s=new Yt,r=new ae,a=new ue,o=new V,c=new V,l=new gn(.066,1,.004).translate(0,.5,0),h=new gn(1,1,1),u=new cs(.006,.006,.032,6).translate(0,.016,0),d=new gn(.004,.035,.005),f=new hn({color:Ah,roughness:.5,metalness:.35}),p=new hn({color:Ub,roughness:.58,metalness:.05}),g=new cn({toneMapped:!1});function x(y,A){A.ready=!0;for(let[T,S,w]of[["dial",l,f],["lamp",h,g],["lever",u,p],["knob",d,p]]){if(!A[T].length)continue;let C=new Us(S,w,A[T].length);if(C.instanceMatrix.setUsage(Pu),T==="lamp")for(let D=0;D<A[T].length;D++)C.setColorAt(D,pd);y.add(C),A[T].mesh=C}}function m(y){for(;y.parent;)y=y.parent;return y.isScene}function _(y){let A=(y.carrier?y.endFuel:y.fuel)/100,T=y.sol||y.surface||y.entry,S=y.spin,w=y.r,C=ke(S);return[A,y.thrust,T?0:Pi((Math.log10(J1(w))+12)/14),Pi(Math.log10(y.rate||1)/2),T?1:Pi(Math.log(w/je(S))/Math.log(40)),T?0:Pi(dd(w,S)/dd(C,S)),Pi((y.speed||0)/299792.458),y.docked?1:Pi(1-(y.range-15)/400)]}function v(y){return[y.thrust,y.liftPower,y.spin/.998,Pi(Math.log10(y.warp||1)/3),y.precision?1:0,Pi(.5+y.omega.z)]}function M(y){let A=_(y),T=v(y);for(let[S,w]of Eh){if(!m(S)){w.ready&&Eh.delete(S);continue}w.ready||x(S,w),w.dial.forEach((C,D)=>{C.now+=(-2.22+4.44*A[D%A.length]-C.now)*.18,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,-C.now)),c.set(C.r,C.r*.58,1)),w.dial.mesh.setMatrixAt(D,s)}),w.lamp.forEach((C,D)=>{let I=tg[(C.n%8+8)%8](y);w.lamp.mesh.setColorAt(D,I<0?pd:I>=1?zb:I>0?Nb:pd),s.compose(o.set(C.x,C.y,C.z),r.identity(),c.set(.028,.012,.006)),w.lamp.mesh.setMatrixAt(D,s)}),w.lever.forEach((C,D)=>{let I=tg[(C.n%8+8)%8](y)>0?.92:2.27;C.now+=(I-C.now)*.25,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(C.now,0,0)),c.set(1,1,1)),w.lever.mesh.setMatrixAt(D,s)}),w.knob.forEach((C,D)=>{let I=-2+4*Pi(T[C.n%T.length]);C.now+=(I-C.now)*.2,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,C.now)),c.set(1,1,1)),w.knob.mesh.setMatrixAt(D,s)});for(let C of["dial","lamp","lever","knob"]){let D=w[C].mesh;D&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0))}}}function E(y){if(M(y),y.t>t&&y.t-t<.12)return;t=y.t;let A=ws(y.r,y.spin),T=y.sol?9.69:y.speed??A.speed,S=y.spin,w=y.sol||y.surface||y.entry,C=J1(y.r),D=y.rate||1,I=dd(y.r,S)/492.55*57.2958*3600,k=[["PROPULSION",(y.carrier?y.endFuel:y.fuel).toFixed(1)+" %","FUEL","THR",Math.round(y.thrust*100)+" %"],["VELOCITY",Math.round(T).toLocaleString("en-US"),"KM / S","ORBIT",(A.period/3600).toFixed(2)+" H"],["CHRONO",gr(y.local),"SHIP","EARTH",gr(y.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(y.r-ke(y.spin)))+" M KM"],["ATTITUDE","","","ROLL",(y.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",y.auto?"AUTO":"MANUAL","NAV","SPIN",y.spin.toFixed(3)],["TIDAL STRETCH",w?"0":C.toExponential(1).toUpperCase(),"G","RADIUS",w?"---":y.r.toFixed(2)+" GM/C\xB2"],["TIME DILATION",D<100?D.toFixed(3):Math.round(D).toLocaleString("en-US"),"\xD7 EARTH","ISCO",w?"---":Math.round(147.66*(y.r-je(S)))+" M KM"],["FRAME DRAG",w?"0":I<1?I.toFixed(3):I.toFixed(1),"DEG / H","SPIN A",S.toFixed(3)]];if(y.t-e>=1||y.t<e){e=y.t;let R=[y.thrust,T,Math.log10(D),0,0,y.r,w?0:Math.log10(C)+12,Math.log10(D),w?0:I];i.forEach((F,O)=>{F.push(R[O]),F.length>12&&F.shift()})}let L=Qc(y);if(L){let{label:R,percent:F}=sr(y);k[0][3]=R==="Reverse"?"REV":R==="RCS"?"RCS":"THR",k[0][4]=F,k[1]=["RELATIVE",y.vel.length()?(y.vel.length()*jt).toFixed(2):"0.00","M/S","PORT",Math.max(0,y.range-15).toFixed(2)+" M"],k[3]=["AFT GUIDANCE","","","OFFSET",y.offset.toFixed(2)+" M"],k[5]=["ROLL ERROR",y.phase.toFixed(1),"DEG","SPIN ERR",y.spinError.toFixed(2)+" DEG/S"]}if(y.entry||y.surface){let R=y.entry||y.surface,F=y.entry?R.alt:R.h;k[0]=["THRUST",Math.round(y.thrust*100)+" %","MAIN","LIFT",Math.round(y.liftPower*100)+" %"],k[1]=["VERTICAL SPEED",Math.abs(R.sink).toFixed(1),"M/S",R.sink<0?"UP":"DOWN",Math.ceil(F)+" M"],R.flood&&R.flood!=="ready"&&(k[0]=["INTAKE",Math.ceil(R.water*100)+" %","WATER","PRESS",Math.round(R.charge*100)+" %"],k[1]=["SEA STATE",Math.round(R.heave)+" M","SWELL","PITCH",Math.round(R.pitch*57.3)+" DEG"]),k[5]=R.flood&&R.flood!=="ready"?["ENGINE",R.flood.toUpperCase(),"","RPM",Math.round(R.spool*100)+" %"]:["APPROACH",y.gearTravel>.99?"LOCKED":y.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(F)+" M"]}n.forEach(({c:R,t:F},O)=>{let[N,j,ft,St,zt]=k[O],ot=O===0||O===2?"#a2edbf":"#8de1fc";R.fillStyle="#061116",R.fillRect(0,0,448,332),R.strokeStyle="#1b3947",R.lineWidth=1;for(let it=0;it<20;it++)R.beginPath(),R.moveTo(24*it,0),R.lineTo(24*it,332),R.moveTo(0,24*it),R.lineTo(448,24*it),R.stroke();function q(it,lt,rt,_t,yt=ot){R.font="bold "+_t+"px monospace",R.fillStyle=yt,R.fillText(it,lt,rt)}function K(it,lt,rt,_t,yt=2,B=ot){R.strokeStyle=B,R.lineWidth=yt,R.beginPath(),R.moveTo(it,lt),R.lineTo(rt,_t),R.stroke()}if(q(N,16,34,25),q("0"+(O+1),394,34,23),K(14,48,432,48,3),K(14,272,432,272,2),q(St,16,313,26),q(zt,199,313,28,"#e1faff"),O===3&&L){let it=y.body[1].clone().sub(y.pos).multiplyScalar(jt).applyQuaternion(y.q.clone().invert()),lt=76/Math.max(3,Math.hypot(it.x,it.y));R.save(),R.translate(224,160),K(-140,0,140,0),K(0,-95,0,95),R.translate(-it.x*lt,-it.y*lt);let rt=new V(0,1,0).applyQuaternion(y.stationQ).applyQuaternion(y.q.clone().invert());R.rotate(Math.atan2(-rt.x,rt.y)),R.strokeStyle=y.phase<3&&y.offset<1?"#87f6c0":"#ffb964",R.lineWidth=6,R.beginPath(),R.arc(0,0,39,0,6.29),R.stroke(),K(0,-39,0,-62,9,R.strokeStyle),R.restore()}else if(O===3){let it=ke(y.spin),lt=_t=>22+150*Pi(Math.log(_t/it)/Math.log(60/it));R.save(),R.translate(226,156),R.rotate(-.29);for(let[_t,yt]of[[je(y.spin),"#ffcd79"],[10,ot],[30,ot],[y.r,"#e1faff"]])R.strokeStyle=yt,R.lineWidth=_t===y.r?1:2,R.beginPath(),R.ellipse(0,0,lt(_t),lt(_t)*.36,0,0,Math.PI*2),R.stroke();R.fillStyle="#ffbc74",R.beginPath(),R.arc(0,0,lt(it),0,6.29),R.fill();let rt=Math.atan2(y.pos.z,y.pos.x);y.sol||(R.fillStyle="white",R.fillRect(lt(y.r)*Math.cos(rt)-6,lt(y.r)*.36*Math.sin(rt)-6,12,12)),R.restore()}else if(O===4){R.save(),R.translate(224,160),R.rotate(new ue().setFromQuaternion(y.q,"YXZ").z);for(let it=-3;it<=3;it++)K(-40-it%2*20,it*21,40+it%2*20,it*21,2.4);K(-173,0,-15,0,3.8),K(15,0,173,0,3.8),R.beginPath(),R.arc(0,0,97,0,6.29),R.stroke(),R.restore(),K(158,160,287,160,5,"#ffb964"),K(223,145,223,174,4,"#ffb964")}else{q(j,14,115,53,"#dbfaff"),q(ft,311,111,25);let it=i[O],lt=Math.min(...it),rt=Math.max(...it);for(let _t=0;_t<it.length;_t++){let yt=.12+.82*(rt>lt?(it[_t]-lt)/(rt-lt):.5);K(184+_t*21,244,184+_t*21,244-111*yt,12,_t===it.length-1?"#ffca79":ot)}q(y.surface?.water?"IGN  LOCK":"RCS  "+(sr(y).rcs?"FIRE":" OK"),16,172,23),q("PWR  "+(y.engine==="off"?"OFF":" ON"),16,205,23),q("SYS  "+(y.alarm?"WRN":"NOM"),16,238,23)}for(let it=0;it<332;it+=4)R.fillStyle="#04080f44",R.fillRect(0,it,448,1);F.needsUpdate=!0})}function b(y,A,T,S,w,C=.26,D=.195,I=0){let k=de(y,A,T,S);k.rotation.x=I;let{box:L,cyl:R,finish:F}=ye(k);L(1185049,0,0,-.045,C+.084,D+.078,.078,0,0,0,.013),L(3553596,0,0,-.014,C+.023,D+.026,.024);for(let N of[-1,1]){for(let j=0;j<6;j++)L(1448476,(j-2.5)*C/6,N*(D/2+.022),0,C*.135,.018,.021),L(j===3?Ah:11187374,(j-2.5)*C/6,N*(D/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let j=0;j<5;j++)L(j===1?zo:kb,N*(C/2+.025),(j-2)*D/5,.002,.023,D*.152,.017);for(let j of[-1,1])R(zo,N*(C/2+.024),j*(D/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}F();let O=new se(new yn(C,D),n[w].mat);return k.add(O),k}return{update:E,array:b}}function Ii(n,t,e,i,s,r=0){let{box:a,cyl:o}=n;a(Fb,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let c=0;c<s;c++){let l=t+(c-(s-1)/2)*.056;Ch(n.par,"lamp",{x:l,y:e+.036,z:i+.022,n:c+r}),o(zo,l,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),o(It,l,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),Ch(n.par,"lever",{x:l,y:e-.009,z:i+.044,n:c+r,now:.92}),a(12433319,l,e-.042,i+.022,.023,.004,.002)}}function No(n,t,e,i,s,r,a){let{box:o,cyl:c,tor:l}=t;c(zo,e,i,s,r,.038,Math.PI/2,0,0,24),c(It,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let h=-12;h<=12;h++){let u=h*.185;o(h<-9?Ah:16182993,e+Math.sin(u)*r*.711,i+Math.cos(u)*r*.711,s+.028,r*.032,h%3===0?r*.17:r*.071,.003,0,0,-u,0,1)}Ch(t.par,"dial",{x:e,y:i,z:s+.033,r,now:a}),c(Bt,e,i,s+.034,r*.124,.01)}function Bo(n,t,e,i){let{box:s,cyl:r,rod:a}=n;for(let o of[-1,1]){s(1645601,t+o*.271,e+1.141,i+.197,.106,.461,.195,.112,-o*.17,-o*.067,.043),a(7828328,[t+o*.284,e+.954,i+.09],[t+o*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+o*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);a(6316382,[t+o*.226,e+.25,i+.325],[t+o*.096,e+.579,i+.393],.026),r(9013375,t+o*.226,e+.25,i+.359,.047,.03),r(It,t+o*.226,e+.25,i+.379,.023,.013),s(2763046,t+o*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+o*.138,e+.957,i+.124,.078,.933,.025,.096,0,-o*.134,.009),s(10394770,t+o*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-o*.134,.012),s(It,t+o*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-o*.134),s(3487289,t+o*.144,e+.517,i-.021,.29,.037,.087,0,-o*.41),s(10720386,t+o*.083,e+.543,i-.061,.036,.027,.083),a(9738133,[t+o*.248,e+.07,i+.21],[t+o*.248,e+.452,i-.15],.043),s(It,t+o*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+o*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+o*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+o*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+o*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+o*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(It,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let o=0;o<7;o++)s(1645860,t,e+.62+o*.094,i+.368+(o-3)*.009,.448,.081,.064,.094,0,0,.022);s(It,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let o=0;o<5;o++)s(11315358,t-.051+o*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let o=0;o<22;o++)s(9868428,t-.164+.0155*o,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*o,e+1.389,i+.436,.008,.005,.006);for(let o of[-1,1])s(zo,t+o*.146,e+.32,i+.33,.046,.183,.043)}function va(n,t,e,i,s){for(let r=0;r<s;r++){let a=t+(r-(s-1)/2)*.074;n.cyl(9078658,a,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(It,a,e,i+.019,.025,.048,Math.PI/2,0,0,12),Ch(n.par,"knob",{x:a,y:e,z:i+.045,n:r,now:0})}}var Li=12368299,Ob=15921639,Ki=7698812,md=15131091,ig=3159360,Oo=16768161,Rh=9168093,ng=n=>n===12?"HUB":String(n+1).padStart(2,"0");function xr(n,t,e,i,s,r,a,o="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=o,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let u=new Qn(l);u.colorSpace=We,u.anisotropy=4;let d=new se(new yn(r,a),new cn({map:u,toneMapped:!1}));d.userData.sign=!0,n.add(d),d.position.set(e,i,s),d.rotation.y=c}function Vb(n,t,e,i){let s=Ri[t],r=de(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let a=ye(r),{box:o,cyl:c,rod:l,tor:h,finish:u}=a,d=(p,g,x,m,_,v,M)=>o(p,g,x,m,_,v,M,0,0,0,0,1),f=ei[t];for(let p of[0,1]){c(p?Bt:Ki,0,p?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let m=x*1.14,_=2*Math.sqrt(12.1-m*m);if(o(p?Li:ig,m,p?3.06:.004,0,1.08,.04,_),p)d(16773078,m,3.031,0,.148,.02,_*.84);else for(let v=0;v<8;v++)o(re,m,.028,(v-3.5)*_/8,1.018,.012,_/8-.047)}}for(let p=0;p<24;p++){let g=p*Math.PI/12,x=t!==12&&(Math.abs(p-7)<2||Math.abs(p-17)<2)||t===0&&Math.abs(p-12)<2||t===12&&(p<2||p>22||Math.abs(p-12)<2),m=t===0&&(p<=3||p>=21)||[3,9,1,11].includes(t)&&(p<2||p>=23),_=(v,M)=>[Math.sin(g)*v,M,-Math.cos(g)*v];if(!x){if(m)o(re,..._(3.56,.38),1.04,.76,.27,0,-g),o(re,..._(3.56,2.822),1.06,.5,.26,0,-g);else{let M=ei[t].includes("Habitat");o(M?2377551:md,..._(3.69,1.53),1.01,3.19,.15,0,-g);for(let E=0;E<3;E++)o(M?(p+E)%4===0?15000280:3104618:(p+E)%4===0?Li:Ob,..._(3.56,.54+E*.98),.893,.878,.122,0,-g,0,.041);for(let E=0;E<2;E++)o(Ki,..._(3.489,.78+E*.98),.21,.073,.043,0,-g)}let v=[3.56*Math.sin(g+.131),0,-3.56*Math.cos(g+.131)];l(m?re:Ki,v,[v[0],3.08,v[2]],m?.035:.045),o(It,..._(3.44,2.975),1.01,.22,.33,0,-g),o(16770756,..._(3.26,2.93),.76,.062,.032,0,-g,0,0,1)}}if(t!==12)for(let p of[-1,1]){let g=-p*7*Math.PI/12;xr(r,ng((t+p+12)%12)+" / "+ei[(t+p+12)%12],p*3.1,2.73,.832,2.25,.285,"#94ebd3",g)}if(t===12){xr(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),xr(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),xr(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){o(Ki,x*1.131,1.47,3.35,.96,3.18,.5),o(Li,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),o(Bt,x*.737,1,5.08,.196,2.02,3.52);for(let m=0;m<4;m++)d(m===2?8060867:Oo,x*1.29,1.08+m*.102,2.997,.113,.039,.03)}let p=de(r),g=ye(p);g.box(Li,0,2.437,3.32,1.57,1.62,.55),g.box(re,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let m=x*Math.PI/12,_=Math.sin(m),v=Math.cos(m);g.box(x%3?md:Li,_*.639,.988+v*.639,4.963,.177,.083,3.79,0,0,-m),g.box(Bt,_*.922,.988+v*.922,3.102,.263,.69,.113,0,0,-m),g.cyl(re,_*.819,.988+v*.819,3.029,.029,.048),x%6===3&&g.box(x===3||x===21?16773071:16759383,_*.591,.988+v*.591,4.971,.045,.02,3.511,0,0,-m,0,1)}for(let[x,m,_]of[[.913,.048,Bt],[.781,.052,It],[.69,.062,On]])g.tor(_,0,.988,3.012,x,m);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])g.tor(x===5.79?Qe:Bt,0,.988,x,.599,.031),g.tor(It,0,.988,x+.05,.596,.018);for(let x of[-1,1])g.rod(Qe,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);g.finish();for(let x of[-1,1]){for(let m=0;m<3;m++)o(Li,x*2.08,.476+m*.792,-1.34,.775,.742,1.14,0,0,0,.095),o(re,x*2.08,.53+m*.792,-.755,.34,.1,.047),o(Qe,x*2.32,.65+m*.792,-.758,.098,.2,.04);o(Bt,x*2.97,1.38,0,.63,2.76,1.18),o(It,x*2.632,1.35,0,.07,2.1,1);for(let m=0;m<8;m++)d(m%2?Rh:Oo,x*2.575,.61+m*.17,.08,.04,.031,.75)}}else if(t===0){xr(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),xr(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),o(re,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),o(It,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),Bo(a,0,.105,-.18);for(let p of[-1,1]){Bo(a,p*1.48,.105,-.417),o(re,p*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let g=0;g<3;g++)e.array(r,p*.79,1.027+g*.271,-1.394,[2,7,5][g],.207,.167);for(let g=0;g<2;g++)Ii(a,p*.79,1.753+g*.132,-1.427,5,g),No(r,a,p*(.725+g*.128),2.042,-1.43,.059,p*(g+.45));o(Bt,p*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let g=0;g<4;g++)l(It,[p*(.68+g*.066),.81,-.733],[p*(.68+g*.066),1.064,-.856],.016),c(g===3?Qe:re,p*(.68+g*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,p*1.476,.928,-1.776,p>0?0:3,.482,.328,-.14),Ii(a,p*1.48,.648,-1.813,9),o(re,p*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,p*.211,2.141,-1.55,p>0?6:8,.272,.18,.269),Ii(a,p*.551,2.163,-1.566,5)}o(It,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let p=-1;p<2;p++)e.array(r,p*.413,.943,-1.552,[1,4,3][p+1],.314,.229,-.199),Ii(a,p*.413,.702,-1.589,6,p),va(a,p*.413,.591,-1.582,5);for(let p=0;p<18;p++){let g=-.568+p*.067;o(5330266,g,1.091,-1.825,.06,.05,.22),d(p%4?Rh:Oo,g,1.092,-1.707,.039,.011,.01)}}else{xr(r,ng(t)+"  /  "+f,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let p of[-1,1]){if(f.includes("Main")){c(Bt,p*1.59,1.37,-2.4,.74,2.68,0);for(let g=0;g<7;g++)c(g%2?re:Ki,p*1.59,.37+g*.34,-2.4,.82,.22,0),c(10479103,p*1.59,.5+g*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let g=0;g<3;g++)l(Qe,[p*(.22+g*.14),.12,-2.67],[p*(.22+g*.14),2.97,-2.67],.044)}else if(t===6){let g=p*1.22,x=-1.574,m=15329505,_=14868696,v=1849410,M=11843771;o(m,g,.07,x,1.52,.14,2.78,0,0,0,.02);for(let y=1;y<11;y++)o(13224128,g,.142,x-1.39+y*.253,1.5,.004,.012);o(v,g,.33,x,1.05,.38,2.3,0,0,0,.06);for(let y=0;y<3;y++)for(let A of[-1,1])o(1189164,g+A*.527,.22+y*.1,x,.012,.018,2.2);o(It,g,.53,x,1.1,.035,2.34,0,0,0,.015),o(_,g,.68,x+.2,1.13,.26,1.94,0,0,0,.05),o(_,g,.68,x-.98,.66,.26,.5,0,0,0,.04);for(let y of[-1,1])o(_,g+y*.4,.68,x-.82,.4,.26,.4,0,Math.PI/4,0,.04),o(re,g+y*.24,.72,x-1.12,.16,.05,.11,-.5,0,0,.01),o(It,g+y*.569,.65,x+.6,.012,.06,.3);for(let y of[-.6,.15,.72])c(M,g,.818,x+y,.085,.024,0,0,0,20),h(9277844,g,.83,x+y,.068,.011,Math.PI/2,0,0,20),o(8225413,g,.834,x+y,.07,.012,.022);o(M,g+.27,.82,x+.36,.26,.03,.13,0,0,0,.01),d(6544358,g+.27,.836,x+.36,.17,.004,.075);for(let y=0;y<9;y++)d(y%3?Rh:Oo,g-.301+y*.076,.44,x+1.16,.044,.024,.016);let E=p*1.68,b=1.42;for(let y=0;y<11;y++)for(let A=0;A<9;A++){let T=p*(.13+y*.256),S=.14+A*.256;Math.abs(Math.abs(T)-1.68)<.66&&Math.abs(S-b)<1.04||o(m,T,S,-2.962,.246,.246,.06,0,0,0,.012)}o(It,E,b,-2.93,1.26,2.02,.12,0,0,0,.2),o(2049616,E,b,-2.87,1.02,1.78,.02,0,0,0,.009),o(14672865,E+p*.08,b+.18,-2.855,.36,.7,.03,0,0,0,.01);for(let y=0;y<4;y++)d(y===1?16738890:9236680,E+p*.08-.1+y*.065,b+.44,-2.838,.03,.03,.008);o(5988710,E-p*.27,b-.08,-2.85,.16,.98,.05,0,0,0,.01),o(M,E+p*.08,b-.42,-2.85,.44,.2,.06,0,0,0,.01),o(14725154,p*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02),o(It,p*.5,1.32,-2.84,.13,.08,.01),e.array(r,p*.5,1.93,-2.875,2,.34,.23)}else if(f.includes("Cargo"))for(let g=0;g<2;g++)for(let x=0;x<3;x++)o(g===1?Ki:Li,p*(.51+g),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),o(re,p*(.51+g),.58+x*.83,-1.792,.29,.097,.047),o(Qe,p*(.81+g),.46+x*.83,-1.782,.065,.75,.052);else if(f.includes("Habitat")){let g=p*Math.PI/3,x=(m,_)=>[Math.sin(g)*m,_,-Math.cos(g)*m];for(let m=0;m<3;m++){let _=.66+m*.74;o(15197660,...x(3.47,_),.6,.6,.05,0,-g,0,.12),o(1913144,...x(3.44,_),.44,.44,.02,0,-g,0,.08),o(4163248,...x(3.43,_),.04,.4,.008,0,-g,p*.785)}c(13225162,...x(3.46,2.7),.07,.04,Math.PI/2,-g,0);for(let m=0;m<2;m++)o(re,p*1.63,.32+m*1.07,-2.12,1.62,.25,.89),o(On,p*1.63,.547+m*1.07,-2.1,1.59,.24,.87,0,0,0,.078),o(Li,p*2.12,.748+m*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Bt,[p*.827,.75+m*1.07,-1.63],[p*2.42,.75+m*1.07,-1.63],.033)}else{o(On,p*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let g=0;g<4;g++)o(re,p*1.8,.47+g*.514,-1.86,.812,.37,.09)}o(Bt,p*1.39,.71,2.47,1.11,1.35,.76),o(It,p*1.39,1.54,2.425,1.15,.68,.412);for(let g=0;g<6;g++)d(g%2?Rh:Oo,p*1.39,1.45+g*.057,2.206,.241+.064*g,.018,.042)}}u()}function Gb(n,t,e){let i=de(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:a}=ye(i),o=t.l-6.46,c=Math.round(o/1.26);s(Bt,0,-.061,0,2.95,.162,o),s(Ki,0,2.88,0,2.94,.18,o);for(let l of[-1,1]){s(Li,l*1.46,1.44,0,.16,2.83,o),r(re,[l*1.16,.933,-o/2],[l*1.16,.933,o/2],.062),r(Bt,[l*1.11,2.52,-o/2],[l*1.11,2.52,o/2],.118);for(let h=0;h<c;h++){let u=o*((h+.5)/c-.5),d=o/c;s(h%3?md:Li,l*1.33,1.4,u,.15,2.17,d-.047,0,0,0,.065),s(Ki,l*1.238,1.62,u,.035,.817,d*.73),s(On,l*1.208,1.62,u,.036,.721,d*.64),s(re,l*1.179,1.68,u,.033,.062,d*.251),s(ig,l*.53,.027,u,.986,.036,d-.042);for(let f=0;f<5;f++)s(It,l*.53,.05,u+(f-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,u,.076,.073,d*.92,0,0,0,0,1),s(re,l*.76,2.781,u,.405,.071,d-.08),s(16774877,l*.76,2.735,u,.204,.04,d-.177,0,0,0,0,1),h%3===0&&(s(Ki,l*1.173,1.431,u,.09,2.78,.111),s(re,l*.61,2.659,u,1.14,.093,.132),s(Qe,l*1.098,1.877,u,.049,.35,.095))}}a()}function sg(n,t){let e=de(n),i=!1,s;function r(a){e.visible=a.linked&&a.view===1,e.visible&&(i||(s=K1(),Ri.forEach((o,c)=>Vb(e,c,t,s)),N1.forEach(o=>Gb(e,o,s)),a.deckMove=s.move,i=!0),e.position.copy(a.body[1]).multiplyScalar(jt),e.quaternion.copy(a.stationQ),e.position.add(W(0,-.988,0).applyQuaternion(a.stationQ)))}return r.release=a=>{i&&(e.traverse(o=>{o.geometry?.dispose(),o.userData.sign&&(o.material.map.dispose(),o.material.dispose())}),e.clear(),s=null,i=!1,a.deckMove=null)},r}function rg(n,t){let e=de(n),i=ye(e),{box:s,rod:r,tor:a,cyl:o,finish:c}=i,l=[];function h(w,C){let D=de(e,w,.34,C),I=ye(D);Bo(I,0,-.34,0),I.finish(),l.push(D),s(It,w,.082,C,.645,.11,.563,0,0,0,.033),o(Bt,w,.173,C,.23,.118,0,0,0,24);for(let k of[-1,1])o(10921893,w+.281*k,.268,C,.084,.093,0,0,Math.PI/2)}let u=(w,C,D,I,k,L)=>s(16772566,w,C,D,I,k,L,0,0,0,0,1),d=11118751,f=3290688;s(re,0,-.08,.32,4,.16,6.1),s(f,0,2.26,1.947,4,.15,2.86);for(let w of[-1,1])s(re,w*1.43,1.11,3.3,1.27,2.38,.2);s(re,0,2.11,3.3,1.61,.26,.23),s(It,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let w=0;w<4;w++)t.array(e,0,.975+w*.273,-.724,[0,3,2,5][w],.267,.186);Ii(i,0,1.995,-.749,8),va(i,0,.777,-.732,6),s(re,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let w=0;w<7;w++){s(It,0,.793,-.61+w*.139,.4,.023,.12);for(let C=0;C<5;C++){let D=(C-2)*.07,I=-.607+w*.139;o(C%2?Bt:f,D,.825,I,.022,.04,0,0,0,10),s((C+w)%3?On:Qe,D,.848,I,.006,.003,.022,0,.3*w,0,0,1)}}for(let w of[-1,1]){let C=w*gf;for(let[L,R]of[[-2.35,-.06],[1.36,3.27]])s(It,w*1.94,1.04,(L+R)/2,.225,2.44,R-L);for(let L of[.812,1.482,2.152])s(10262670,w*1.826,L,.65,.23,.123,1.42,0,0,0,.027);for(let L of[1.147,1.817]){for(let[R,F,O]of[[.135,.045,1381911],[.112,.022,14144453]]){let N=[];for(let j=0;j<4;j++)for(let ft=0;ft<=5;ft++){let St=(j+ft/5)*Math.PI/2;N.push([w*(1.81+F),L+(j<2?.166:-.166)+R*Math.sin(St),.65+(j===0||j===3?.53:-.53)+R*Math.cos(St)])}for(let j=0;j<N.length;j++)r(O,N[j],N[(j+1)%N.length],F)}for(let R of[-1,1]){s(12237231,w*1.843,L,.65+R*.684,.228,.61,.112,0,0,0,.027);for(let F=-1;F<=1;F++)o(Bt,w*1.719,L+.21*F,.65+R*.685,.011,.022,0,0,Math.PI/2)}}s(Bt,w*1.83,.41,.26,.23,.82,5.42);for(let L=0;L<8;L++){let R=-1.52+L*.62;L>4&&(s(12303026,w*1.766,1.503,R,.14,1.21,.606,0,0,0,.041),s(6711395,w*1.692,1.567,R,.034,.782,.457,0,0,0,.012),s(2369330,w*1.665,1.567,R,.028,.659,.398),s(Bt,w*1.633,1.726,R,.058,.055,.23),r(On,[w*1.575,1.067,R-.229],[w*1.575,1.067,R+.229],.019)),s(8489107,w*.968,.011,R,.994,.021,.587),s(It,w*.968,.024,R,.86,.021,.481,0,0,0,.01),L>2&&u(C,2.17,R,.18,.051,.47)}for(let L of[-1,1]){let R=C+L*.543;r(It,[R,.67,-1.494],[R,2.16,-.945],.052),r(7566193,[R,.748,-1.441],[R,2.16,-.912],.017),r(re,[R,2.133,-1.12],[R,2.133,2.67],.071);for(let F=0;F<7;F++)o(Bt,R,.982+F*.146,-1.309+.055*F,.009,.031);if(L===1)for(let F of[-1.12,-.586,-.056,.474])s(It,C,2.148,F,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,F,1.015,.031,.11),u(C,2.063,F,.741,.01,.026);if(L===1)for(let F=0;F<4;F++)No(e,i,w*.211,1.008+F*.259,-.758,.036,F-1)}for(let L=0;L<3;L++){let R=-.94+L*.56;s(Bt,w*1.633,1.78,R,.102,.946,.095,0,0,w*.389,.024),r(6645605,[w*1.443,2.023,R],[w*1.443,2.023,R+.436],.026)}s(re,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let L of[-1,1]){let R=C+L*.493;r(5592147,[R,1.025,-1.207],[R,1.098,-1.111],.012),r(6052696,[R,1.098,-1.111],[R-L*.143,1.098,-1.111],.012),r(5592147,[R-L*.143,1.098,-1.111],[R-L*.143,1.025,-1.207],.012)}for(let L=-4;L<=4;L++){s(It,C+L*.075,.968,-1.124,.069,.021,.203);for(let R=0;R<6;R++)s(5066835,C+L*.075,.98,-1.206+R*.032,.064,.007,.012)}s(It,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let L=0;L<3;L++)t.array(e,C+(L-1)*.349,.841,-.66,[1,4,3,2,7,6][L+(w>0?3:0)],.256,.19,-.148);for(let L=0;L<3;L++)Ii(i,C+(L-1)*.345,.628,-.693,5,L),va(i,C+(L-1)*.345,.503,-.685,4);s(f,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let L=-6;L<=6;L++){let R=C+L*.077;s(It,R,1.011,-.787,.068,.046,.017),s(L%5?13292490:Qe,R,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(re,w*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let L=0;L<2;L++)for(let R=0;R<2;R++)No(e,i,w*(1.558+L*.156),1.112+R*.176,-.565,.074,L*2.7-R*1.63);t.array(e,w*1.633,1.562,-.554,w>0?8:2,.26,.182);for(let L=0;L<3;L++)Ii(i,w*1.63,.66+L*.127,-.58,5,L);t.array(e,C+w*.388,1.92,-.872,5,.181,.122,.29),h(C,xf),h(C,1.76);for(let L=0;L<7;L++){let R=-.57+.352*L;s(It,w*.169,2.04,R,.292,.05,.314,0,0,0,.013);for(let F=0;F<4;F++){let O=R+(F-1.5)*.069;o(Bt,w*.118,2.003,O,.023,.042,0,0,0,8),r(On,[w*.118,1.985,O],[w*.14,1.954,O+.01],.008),s(F===1?Qe:F===2?10955298:10144441,w*.248,2.01,O,.052,.016,.028,0,0,0,0,1)}}for(let L=0;L<12;L++){let R=.176+L*.235;s(It,w*.184,.017,R,.333,.028,.213);for(let F=0;F<5;F++)s(6447197,w*.184,.038,R+(F-2)*.038,.311,.014,.017)}for(let L=0;L<4;L++)for(let R=0;R<7;R++){let F=w*(.892+L*.235),O=.22+.272*R;s((L+R)%3?9339249:10260609,F,O,3.051,.235,.268,.086,0,0,0,.041),o(6971736,F,O,3.004,.012,.007)}if(w<0){let L=de(e,-1.23,1.38,2.968);L.rotation.y=Math.PI,t.array(L,0,0,0,2,.427,.309);let R=ye(L);Ii(R,0,-.266,0,8),va(R,0,-.412,0,6),R.finish()}for(let L=0;L<5;L++){let R=1.029+L*.212;s(2434858,w*1.548,R,3.006,.061,.16,.053),u(w*1.548,R,2.974,.025,.052,.01)}let D=de(e,w*1.384,.914,-.542);D.rotation.set(-.21,-w*.32,0,"YXZ");let I=ye(D);I.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),I.box(It,0,0,.026,.153,.277,.01);for(let L=-1;L<=1;L++)for(let R=-2;R<=2;R++){let F=L*.046,O=R*.049;I.box(3946804,F,O,.041,.041,.043,.017,0,0,0,.004),I.box(R===2||R===-2&&L===1?Qe:15330258,F,O,.05,.028,.017,.002,0,0,0,0,1);for(let N=0;N<2;N++)I.box(It,F-.006+N*.011,O,.052,.003,.009,.001,0,0,(R+L)*.3)}I.finish();let k=C+.285;r(Bt,[k,.39,-.144],[k,.786,-.197],.032);for(let L=0;L<5;L++)o(It,k,.573+.026*L,-.168,.069-.007*L,.03,0);s(It,k,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,k,.902,-.187,.04,.027,.039),o(Bt,k,.849,-.106,.02,.031),s(3751235,w*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let L=0;L<8;L++)s(It,w*1.17,1.8-L*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let w of[-1,1]){s(9934220,w*.884,.952,5.67,.132,1.91,5),r(Bt,[w*.718,.913,3.33],[w*.718,.913,8.11],.026);for(let C=0;C<8;C++){let D=3.41+C*.635;s(4474434,w*.794,.953,D,.08,1.91,.083),s(12828592,w*.808,1.359,D+.302,.035,.507,.505,0,0,0,.017),s(It,w*.799,.442,D+.302,.052,.377,.505,0,0,0,.026);for(let I=0;I<5;I++)s(Bt,w*.769,.306+I*.067,D+.302,.022,.028,.433);s(12434353,w*.667,1.792,D+.32,.37,.09,.59,0,0,-w*.75),u(w*.434,1.883,D+.32,.08,.066,.5);for(let I=0;I<5;I++)Math.abs(D+I*.125-.041-hi.z)>.815&&s(Bt,w*.378,.007,D+I*.125-.041,.706,.021,.081);s(Qe,w*.682,.027,D+.14,.042,.021,.222,0,0,0,0,1)}s(re,w*.845,.935,8.17,.119,1.989,.193),s(On,w*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)o(Bt,w*.831,.113+.2*C,8.297,.018,.024)}s(re,0,1.906,8.17,1.73,.107,.166),u(0,1.84,8.117,.612,.048,.095),c();let p=Sf(e,!0),g=de(e),x=ye(g);x.box(re,0,1.02,r0,1.665,2.051,.111,0,0,0,.042),x.tor(It,0,1.032,3.126,.815,.066),x.tor(Bt,0,1.032,3.08,.788,.032),x.finish();let m=_o(g,!0,!0);m.rotation.y=Math.PI,m.position.set(0,1.032,3.071),_o(g,!0,!0).position.set(0,1.032,3.265);let v=de(e,0,0,ys),M=ye(v);M.box(3356733,0,.937,0,1.655,1.95,.083);for(let w of[-1,1]){M.box(6711138,w*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)M.box(16760417,w*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}M.finish();let E=_o(v,!0,!0);E.rotation.y=Math.PI,E.position.set(0,.82,-.091);let b=lh(e),y=b.bot;y.position.set(1.055,0,2.754),y.rotation.y=Math.PI;let A=0;function T(w,C,D){if(g.position.x=1.86*Dt.smootherstep(Math.max(w.surface?.hatch||0,w.openPort,w.innerDoor||0),0,.61),v.visible=w.openPort<.01&&!(w.surface?.hatch>0),y.visible=!w.surface?.out&&!w.surface?.hatch,e.visible=w.view===1||!!w.surface?.out,!!e.visible){e.position.copy(w.pos).multiplyScalar(840),e.quaternion.copy(w.q),w.linked&&(e.position.copy(w.body[1]).multiplyScalar(840).addScaledVector(w.dockAxis,15),e.quaternion.copy(w.stationQ),e.rotateY(Math.PI)),e.position.add(W(0,-.82,0).applyQuaternion(e.quaternion));{let I=ht(-w.omega.x*.35-(w.surface?.pitch||0)*.18+w.thrust*.041,-.16,.22),k=ht(-w.omega.z*.29-(w.surface?.bank||0)*.44,-.15,.15);for(let N of l){let j=1-Math.exp(-D*3.2);N.rotation.z+=(k-N.rotation.z)*j,N.rotation.x+=(I-N.rotation.x)*j}let L=y.position,R=w.called?W(.02,0,1.29):W(1.055,0,2.754);(w.called&&L.x>.055||!w.called&&L.z<2.71)&&(R=W(.02,0,2.754)),L.distanceTo(R)>.015&&R.distanceTo(W(w.walkPos.x,0,w.walkPos.z))>.45&&(L.addScaledVector(R.clone().sub(L).normalize(),Math.min(.5*D,L.distanceTo(R))),A+=D*1.795,b.pose(A,1,C.level,!0),A>Math.PI*2&&(A-=Math.PI*2,C.clunk(.32)));let O=(L.distanceTo(R)>.015?Math.atan2(R.x-L.x,R.z-L.z):Math.PI)-y.rotation.y;y.rotation.y+=ht(Math.atan2(Math.sin(O),Math.cos(O)),-D*2,D*2),L.distanceTo(R)<=.016&&b.pose(0,0,C.level)}b.refresh(w,C)}}function S(w,C){if(w.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let D=l[0];w.sub(D.position).applyQuaternion(D.quaternion).add(D.position)}return w}return{room:e,update:T,bot:y,floor:p,iris:g,rear:v,seats:l,eye:S}}var Hb=`
varying vec3 n;
uniform float time;
uniform float kind,scope;
uniform sampler2D albedo,cloudMap,cityMap,ringMap;
uniform float angle;
uniform sampler2D noiseMap;
float N(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 coord=i.xy+f.xy+i.z*vec2(37.,113.);
 vec2 r=texture2D(noiseMap,(coord+.5)/256.).rg;
 return mix(r.x,r.y,f.z);
}
float fbm(vec3 p){
 float r=0.,a=.5;
 for(int i=0;i<7;i++){r+=a*N(p);p=p.yzx*2.08+17.6;a*=.5;}
 return r;
}
void main(){
 vec3 loc=normalize(n),p=loc*4.;
 vec3 view=normalize(cameraPosition-(modelMatrix*vec4(loc,1.)).xyz);
 vec3 light=normalize(vec3(-.84,.53,.2)),normal=normalize(mat3(modelMatrix)*loc);
 float limb=1.-max(0.,dot(normal,view)),sun=dot(normal,light);
 float land=fbm(p+fbm(p*1.52)*1.3);
 vec3 c,air;
 float clouds=fbm(p*2.8+3.*land+time*.014);
 if(kind<2.5){
   float tide=pow(max(0.,sin(6.*p.y+6.*land+2.*clouds+time*.2)),9.);
   c=mix(vec3(.008,.04,.11),vec3(.024,.27,.39),land);
   c+=vec3(.27,.47,.56)*tide*clouds;
   c+=pow(max(0.,dot(view,reflect(-light,normal))),65.)*vec3(.83,.78,.62);
   air=vec3(.13,.5,1.3);
   c=mix(c,vec3(.84,.9,1.),smoothstep(.535,.72,clouds));
 }else if(kind<3.5){
   c=mix(vec3(.015,.083,.15),vec3(.75,.92,1.),smoothstep(.24,.74,land));
   c+=vec3(.35,.47,.49)*smoothstep(.51,.68,clouds);
   c*=.53+.47*smoothstep(.0,.04,abs(land-.417));
   air=vec3(.36,.8,1.);
 }else if(kind<4.5){
   c=mix(vec3(.043,.026,.016),vec3(.62,.27,.106),smoothstep(.14,.66,land));
   c*=.66+.78*clouds;
   c=mix(c,vec3(.92,.67,.48),smoothstep(.5,.8,land)*smoothstep(.4,.69,clouds));
   air=vec3(.78,.32,.11);
 }else{
   vec2 uv=vec2(.5+atan(loc.x,loc.z)/6.283185+angle,.5+asin(clamp(loc.y,-1.,1.))/3.141593);
   vec3 base=texture2D(albedo,uv).rgb;
   vec3 haze=vec3(.11,.125,.18);
   vec3 lights=vec3(0.);
   if(scope==0.)haze=vec3(.018);
   if(scope==1.){
    float cloud=texture2D(cloudMap,uv+vec2(time*.00004,0.)).r;
    base=mix(base,vec3(1.,.79,.52)*(.5+cloud*.67),.965);
    haze=vec3(.46,.29,.12);
   }
   if(scope==2.){
    float cloud=texture2D(cloudMap,uv+vec2(.00012*time,0.)).r;
    float sea=smoothstep(.03,.13,base.b-base.r);
    lights=texture2D(cityMap,uv).rgb*(1.-smoothstep(-.2,.08,sun))*(1.-cloud)*.85;
    base=mix(base,vec3(.98),smoothstep(.01,.84,cloud));
    base+=pow(max(0.,dot(view,reflect(-light,normal))),80.)*.65*sea*(1.-cloud);
    haze=vec3(.06,.32,.88);
   }
   if(scope==3.)haze=vec3(.25,.125,.06);
   if(scope==5.){
    vec3 incoming=normalize(light*mat3(modelMatrix));
    float reach=-loc.y/incoming.y;
    float radius=length((loc+reach*incoming).xz);
    if(reach>0.&&radius>1.11&&radius<2.32)sun*=1.-.86*texture2D(ringMap,vec2((radius-1.11)/1.21,.5)).a;
    haze=vec3(.18,.145,.096);
   }
   c=base*(.009+1.55*pow(max(0.,sun),.75))+lights+haze*pow(limb,3.8)*smoothstep(-.32,.56,sun);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   return;
 }
 float relief=clamp(1.+15.*(dFdx(land)+dFdy(land)),.45,1.44);
 if(kind<4.5)c*=mix(1.,relief,.25);
 c=c*(.004+1.23*pow(max(0.,sun),.82))+air*pow(limb,4.2)*smoothstep(-.4,.74,sun);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`,Wb=`
varying vec3 n;
uniform sampler2D stars,galaxy;uniform float reverseSide;
uniform float time;
void main(){
 vec3 normal=normalize(mat3(modelMatrix)*normalize(n));
 vec3 dir=normalize(cameraPosition-modelMatrix[3].xyz),r=reflect(-dir,normal);
 float f=max(0.,dot(normal,dir)),a=atan(r.x,r.z);
 vec2 uv=vec2(.5+a/6.283+time*.008,.5+asin(r.y)/3.14159);
 vec3 c=texture2D(stars,uv).rgb*.8+vec3(.027,.043,.09);
 float ring=pow(max(0.,1.-abs(f-.84)),170.);
 c+=vec3(.42,.85,1.)*(ring+pow(1.-f,4.));
 vec2 p=vec2(dot(normal,normalize(cross(vec3(0.,1.,0.),dir))),normal.y)*2.65;
 p=mat2(.96,-.28,.28,.96)*p;
 float d=length(p),b=length(p*vec2(1.,5.));
 if(d<.89)c=mix(vec3(.027,.015,.006),vec3(1.,.8,.56),.48-.48*p.x+.053*sin(p.y*83.));
 if((d>.89||p.y<.0)&&b<1.99&&b>1.17)c+=vec3(.86,.74,.57)*(.58+.23*cos(b*86.));
 vec3 lens=normalize(mix(dir,r,.78)+.28*normal);
 vec2 field=vec2(atan(lens.x,lens.z)*.15915494+.5,asin(clamp(lens.y,-1.,1.))*.31831+.5);
 vec3 dust=texture2D(galaxy,field).rgb;
 if(reverseSide>.5)c=.016+dust*.74+texture2D(stars,field).rgb;
 else c+=.23*dust;
 c+=vec3(.67,.68,.71)*pow(1.-f,9.)+vec3(.23,.19,.14)*ring;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;function ag(n){let t=new Uint8Array(131072);for(let f=0;f<65536;f++)t[2*f]=Math.random()*256;for(let f=0;f<65536;f++)t[f*2+1]=t[2*((f+37+256*113)%65536)];let e=new xn(t,256,256,Hs);e.wrapS=e.wrapT=nn,e.magFilter=e.minFilter=qe,e.needsUpdate=!0;let i=[],s={value:0},r=Bc(),a=null,o=new vn(1,96,64);for(let f=2;f<=6;f++){let p=new Re({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:f!==5?"uniform mat4 modelMatrix;"+Hb:"uniform mat4 modelMatrix;"+Wb,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:f},noiseMap:{value:e},time:s,stars:{value:r}}}),g=new se(o,p);i[f]=g,n.add(g),g.scale.setScalar((Hn[f]||.85)*jt)}let c=new Map,l=new yi;function h(f){if(!c.has(f)){let p=l.load(Xe(f));p.wrapS=nn,p.colorSpace=We,p.anisotropy=4,c.set(f,p)}return c.get(f)}let u=new se(new ja(1.11,2.32,256,1),new Re({uniforms:{band:{value:r},light:{value:W()}},side:Oe,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(u),u.rotation.x=Math.PI/2;let d=-1;return(f,p)=>{s.value=f.t;let g=f.sol?f.scope>=0?f.scope:5:-1;if(g!==d){let x=i[6].material.uniforms,m=new Set,_=v=>(m.add(v),h(v));x.albedo.value=g>=0?_("planet"+g+".jpg"):r,x.cityMap.value=g===2?_("nights.jpg"):r,x.cloudMap.value=g===2?_("clouds.jpg"):g===1?_("venus-clouds.jpg"):r,x.ringMap.value=u.material.uniforms.band.value=g===5?_("rings.png"):r;for(let[v,M]of c)m.has(v)||(M.dispose(),c.delete(v));d=g}for(let x=2;x<=6;x++){let m=i[x];if(m.visible=!f.fall&&(f.sol?x===6||x===5&&f.scope<0:x!==6),x===5&&(f.arrival===5||f.sol?(a||(a=new yi().load(Xe("milkyway.jpg"))),m.material.uniforms.galaxy.value=a):a&&(a.dispose(),a=null,m.material.uniforms.galaxy.value=r),m.material.uniforms.reverseSide.value=+f.sol),x!==6)m.position.copy(f.body[x]).multiplyScalar(jt),m.rotation.y=f.t*.008;else if(f.sol){let _=f.scope>=0,v=_?f.scope:5;u.visible=v===5,m.material.uniforms.scope.value=v;let M=_?p.getWorldDirection(W()):f.solarAxis||W(0,0,-1);m.position.copy(p.position).addScaledVector(M,47e3),m.scale.setScalar(47e3*(_?.316*Math.min(1,p.aspect/(v===5?1.55:.8)):58232/18e4)),m.quaternion.copy(_?p.quaternion:new ae().setFromRotationMatrix(new Yt().lookAt(W(),M,f.solarUp||W(0,1,0)))),m.rotateZ(v===5?.27:.14),v===5&&m.rotateX(.275),(v===5||v===4)&&(m.scale.y*=v===5?.902:.935),m.material.uniforms.angle.value=(_&&f.scopeTurn||0)+f.t*25e-5%1,u.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(m.quaternion.clone().multiply(u.quaternion).invert())}}}}var gd=typeof Mt<"u"?Mt:{version:"dev",time:Date.now()};function og(){let n=(gd.time-Date.now())/1e3,t=new Intl.RelativeTimeFormat("en",{numeric:"auto"}),e=[["year",31536e3],["month",2592e3],["day",86400],["hour",3600],["minute",60],["second",1]],[i,s]=e.find(([,o])=>Math.abs(n)>=o)||e.at(-1),r=Math.round(n/s),a=new Date(gd.time).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return'<p class="build"><span>Version '+gd.version+"</span> \xB7 <span>Updated "+a+"</span> \xB7 <span>"+t.format(r,i)+"</span></p>"}var lg=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],cg={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Ft=(n,t,e=!1)=>xe(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Pe=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",le=(...n)=>'<div class="row">'+n.join("")+"</div>",yr=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function hg(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=wt("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function a(){let v=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=v?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(v))}let o=navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;r.hidden=o,document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a),a();let c=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function l(v=!1){let M=!1;for(let[E,b]of c)wt(b).hidden||(wt(b).hidden=!0,wt(E).setAttribute("aria-expanded","false"),M=!0,v&&wt(E).focus({preventScroll:!0}));return M}for(let[v,M]of c)wt(v).onclick=()=>{let E=wt(M).hidden;l(),E&&(wt(M).hidden=!1,wt(v).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()}),document.addEventListener("focusin",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()});function h(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function u(v){if(n.dead&&v!=="end")return;i.panel=v;let M=v==="location";v==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=M?"lab":"";let E="",b="",y=!1;if(v==="damage"){E="Impact report";let A=n.stationSpin*60/(2*Math.PI);b="<small>Endurance \xB7 Motion</small>"+Pe("Rotation",A.toFixed(4)+" rpm")+Pe("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let T of["E","R"]){b+="<hr><small>"+(T==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[S,w]of Object.entries(n.sections))S[0]===T&&(b+=Pe(ud(S),Math.round(w.integrity)+"% integrity")+Pe(w.area?"Breach \xB7 Isolated":w.pressure===null?"Exterior":"Sealed",w.pressure===null?"Unpressurized":w.pressure.toFixed(2)+" kPa"))}b+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+le(Ft("close","Back to flight",!0))}else if(v==="map"&&n.sol)E="Solar System",b='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+Th.map((A,T)=>Ft("scope"+T,A,n.scope===T)).join("")+"</div><hr>"+le(Ft("scopeOff","Flight view"),n.auto?Ft("autopilot","Autopilot off"):Ft("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(b+=le(Ft("go1","Dock to Endurance")));else if(v==="map"&&n.surface)E="Surface operations",b="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+le(Ft("close","Continue",!0),Ft("help","Controls"));else if(v==="itinerary"){let A=i.id,T=n.options(A),S=T[0];E="TARS \xB7 Flight plan";let w=S?.dockingTime>0;if(b="<small>"+Je[A][0]+" / Endurance</small>",!S)b+="<p>Already at the requested orbit.</p>";else{b+="<p>"+(w?"I\u2019ll dock the Ranger first. Allow "+Rn(S.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",b+=Pe("Ranger \xB7 docking",S.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),b+=Pe("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let C of T){let D=C.via||0,I=D?"Scenic flyby \xB7 "+Je[D][0]:"Direct",k=C.cost+.04*C.rangerCost;b+='<div class="routeOpt"><b>'+(D?I:"Direct \xB7 fastest")+"</b><strong>"+k.toFixed(2)+" t total</strong><span>"+Rn(C.dockingTime+C.duration)+"</span><span>Endurance "+C.cost.toFixed(2)+"%</span>",D&&(b+="<div>Flyby \xB7 +"+(C.gain/1e3).toFixed(2)+" km/s \xB7 "+(C.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),b+=C.allowed?Ft("depart"+D,(w?"Dock & depart":"Depart")+" \xB7 "+I,!D):"<div>Insufficient propellant</div>",b+="</div>"}b+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}b+=le(Ft("map","Back to map"))}else if(v==="sleep")E="Crew sleep",b="<p>TARS will hold the 2g course. Skip the remaining "+Rn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+le(Ft("rest","Sleep to arrival",!0),Ft("close","Stay awake"));else if(v==="landing")E=Je[n.arrival][0],b="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(b+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),b+=le(Ft("land","TARS \xB7 Guide landing",!0),Ft("manualEntry","Fly manually"))+le(Ft("close",n.entry?"Continue flight":"Stay in orbit"));else if(v==="end"&&n.eva)E="Oxygen depleted",b="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+le(Ft("confirm","Restart flight",!0));else if(v==="end"&&n.surface)E=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],b="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+le(Ft("retrySurface","Retry approach",!0),Ft("confirm","Restart flight"));else if(v==="deck"&&n.linked)E="Endurance",b="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":ei[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+ei.slice(0,12).map((T,S)=>'<div class="choice '+(!n.inRanger&&S===n.deck?"selected":"")+'">'+String(S+1).padStart(2,"0")+"  "+T+"</div>").join("")+"</div>"+le(Ft("close","Back",!0));else if(v==="pause")E="Flight paused",b="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+le(Ft("close",De("play")+"Resume flight",!0))+le(Ft("map","System map"),Ft("help","Flight controls"))+le(Ft("settings","Settings"),Ft("reset","Restart flight")),b+=og();else if(v==="map"){E="System map",y=!0;let A=i.id,T=Je[A],S=A>1&&A<5,w=S&&n.arrival===A&&!n.auto&&!n.sol,C=n.plan(A),D=A===1&&!C&&!n.carrier&&!n.docked?yo(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,k=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([F,O],N)=>'<button class="pin '+(A===N?"selected":"")+'" data-do="select'+N+'" style="left:'+F+"%;top:"+O+"%;--tone:"+lg[N]+'">'+Je[N][0]+"</button>").join(""),L=[19,30,39,45].map(F=>'<ellipse cx="50" cy="50" rx="'+F+'" ry="'+F*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),R=Je.map((F,O)=>xe("select"+O,'<div class="spot" style="--tone:'+lg[O]+'"></div>'+F[0]+(n.scans.includes(O)?" \u2713":""),F[0],"choice "+(A===O?"selected":""))).join("");b=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${L}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${k}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(ws(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${R}</div>
   <h3>${T[0]}</h3><small>${T[1]}</small><p>${T[2]}</p>
   ${D?'<div class="trip">Docking \xB7 '+Rn(D.duration)+" \xB7 "+ir(D).toFixed(2)+"% fuel</div>":""}
   ${C&&!w&&!(n.carrier&&A===1)?'<div class="trip">2g transfer \xB7 '+Rn(C.duration+C.dockingTime)+" \xB7 "+(C.cost+.04*C.rangerCost).toFixed(2)+" t direct</div>":""}
   ${A===5&&n.arrival===5&&!n.auto?le(Ft("transit","TARS \xB7 Cross wormhole",!0)):le(w?Ft("landing","Plan descent to "+T[0],!0):Ft("go"+A,(A===1?n.linked?"View deck plan":"Auto dock":A===0?"Return to orbit":"Plan flight to "+T[0])+" "+De("arrow",17),!0))}

   ${A===1&&!n.carrier&&!n.docked?le(Ft("approach","Start manual approach")):""}
   ${A===0?le(Ft("location","Spin controls"),Ft("dive","Cross horizon")):""}
   ${le(Ft("tour",De("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(v==="location")E="Gargantua",b="<small>Rotating Kerr black hole</small>"+Pe("Mass","100M M\u2609")+Pe("Altitude",Math.max(0,(n.r-ke(n.spin))*147.66).toFixed(1)+"M km")+Pe("Orbital period",(ws(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+yr("Black hole spin","spin",n.spin,.998,.001)+Pe("Horizon radius",'<span id="event">'+ke(n.spin).toFixed(3)+"</span> GM/c\xB2")+Pe("Innermost orbit",'<span id="isco">'+je(n.spin).toFixed(3)+"</span> GM/c\xB2")+le(Ft("tour","Scenic tour",!0),Ft("dive","Cross horizon"))+le(Ft("close","Back to flight"));else if(v==="settings")E="Flight settings",b=Pe("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+le(...["Economy","Adaptive","Ultra"].map(A=>Ft("profile-"+A.toLowerCase(),A,e.profile===A.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+cg[e.profile]+"</p>"+yr("Master volume","volume",Math.round(t.volume*100))+yr("Music","music",Math.round(t.music*100))+yr("Steering sensitivity","sense",e.sense,150)+yr("Black hole spin","spin",n.spin,.998,.001)+Pe("TARS height",le(Ft("tall","2.00 m",!n.propScale),Ft("prop","1.52 m",!!n.propScale)))+le(Ft("location","Black hole data"),o?"":Ft("full",De("full")+"Fullscreen"))+le(Ft("hideHud","Hide HUD \xB7 H"),Ft("credits","Credits"),Ft("reset","Restart flight"))+le(Ft("close","Back to flight",!0)),b+=og();else if(v==="credits"){E="Credits";let A=!!globalThis.gargantuaFiles,T=document.documentElement.hasAttribute("data-local");b='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>starfield WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",b+='<a class="source" href="'+(A?Xe("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',b='<div class="downloads">'+(A?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+De("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+De("download",16)+" Save offline game</a>")+(!A&&!T?'<a download href="Gargantua.zip">'+De("download",16)+" Download source</a>":"")+"</div>"+b,b+=le(Ft("settings","Settings"))}else if(v==="help")E="Flight controls",b="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 Copilot"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([A,T])=>Pe(T,A.split(" ").map(ze).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+le(Ft("map","System map",!0),Ft("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(b="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+b);else if(v==="copilot"){if(E="TARS",b='<small id="link">Copilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+De("arrow")+"</button></form>"+le(Ft("talk","Talk"),Ft("hint","Mission brief"),Ft("tour","Scenic tour"))+le(Ft("map","Set course"),n.linked?Ft("deck","Deck plan"):Ft("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?le(Ft("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+yr("Humor %","humor",i.humor)+yr("Honesty %","honesty",i.honesty)+le(Ft("close","Back to flight",!0)),n.surface?.out){let S=n.surface;b="<small>Surface team \xB7 "+(S.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+S.readings+"</p>",b+=S.returning||S.leaving||!S.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":le(Ft("bot-survey","Survey area",S.order==="survey"),Ft("bot-hold","Hold position",S.order==="hold"))+le(Ft("bot-follow","Follow me",S.order==="follow"),Ft("bot-call","Call TARS")),b+=le(Ft("talk","Talk"),Ft("close","Back"))}let A=N0(n),T=Pe("Crew",A.crew)+Pe("Vessel",A.state)+Pe("Aft hatch",A.hatch)+(n.inRanger?Pe("Floor port","Sealed"):"")+Pe("Control",A.controls)+Pe("Engine",A.engine)+Pe("Main / lift",Math.round(A.main*100)+"% / "+Math.round(A.lift*100)+"%")+Pe("Translation jets",Math.round(A.rcs*100)+"%")+Pe("Propellant",A.fuel.toFixed(2)+"%")+Pe("Gear",A.gear)+(A.altitude==null?"":Pe("Altitude",Math.round(A.altitude)+" m")+Pe("Sink rate",A.sink.toFixed(1)+" m/s"))+(Number.isFinite(A.hazard)?Pe("Wave front",A.hazard<=0?"Passing":Rn(A.hazard)):"");if(A.pressure!=null&&(T+=Pe("Water remaining",Math.ceil(A.water*100)+"%")+Pe("Purge pressure",Math.round(A.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let S=n.surface?.phase==="landed";b=A.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?le(Ft("autopilot","Autopilot off \xB7 Manual control",!0)):le(Ft("launch","Fly to orbit"),S?"":Ft(n.surface?"icePilot":"land","Guide landing")),b+=le(Ft("close","Back"))}b+="<hr><small>Sensor readings</small>"+T}else v==="end"?(E="Signal lost",b="<small>Ship time frozen \xB7 "+f(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+le(Ft("confirm","Return to orbit "+ze("Space"),!0))):(v==="reset"||v==="dive")&&(E=v==="reset"?"Restart flight?":"Cross the horizon?",b="<p>"+(v==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+le(Ft("close","Cancel"),v==="reset"?Ft("confirm","Restart",!0):Ft("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+E+'" class="window '+(y?"wide":"")+'"><div class="head"><h2>'+E+"</h2>"+(v==="end"?"":xe("close",De("close",21),"Close"))+"</div>"+b+"</section>",v==="settings")for(let A of s.querySelectorAll('[data-do^="profile-"]'))A.setAttribute("aria-pressed",String(A.classList.contains("primary")));v==="map"&&!n.surface&&!n.sol&&d(),v==="copilot"&&wt("command")&&(wt("command").onsubmit=A=>{A.preventDefault(),g(A.target.querySelector("input").value),A.target.reset()})}function d(){let v=[];for(let M of k1(n.pos,n.vel,n.frame)){let E=ht(5.5*Math.sqrt(M.length()),3,49),b=Math.atan2(M.x,M.z)-2.34,y=Math.cos(b)*E,A=Math.sin(b)*E*.76,T=50+y*.891+A*.454,S=50-y*.454+A*.891;v.length||(wt("vessel").setAttribute("cx",T),wt("vessel").setAttribute("cy",S)),v.push((v.length?"L":"M")+T.toFixed(2)+" "+S.toFixed(2))}wt("forecast").setAttribute("d",v.join(" "))}let f=v=>[Math.floor(v/3600),Math.floor(v/60)%60,Math.floor(v)%60].map(M=>("0"+M).slice(-2)).join(":");function p(v){t.say(v),wt("reply")&&(wt("reply").textContent=t.caption)}function g(v){let M=v.toLowerCase(),E=Je.findIndex(b=>M.includes(b[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(M)&&(E=2),/mann|frozen|ice planet/.test(M)&&(E=3),/edmund/.test(M)&&(E=4),/dock|station|our ship|mother ship|big ship/.test(M)&&(E=1),E<0&&/home|black hole/.test(M)&&(E=0),/land|touch down/.test(M)&&n.arrival>=2&&n.arrival<=4&&(E<0||E===n.arrival)&&!n.auto)x("land");else if(/tour/.test(M))x("tour");else if(E>=0)x("go"+E);else if(/humou?r|honest/.test(M)){let b=/honest/.test(M)?"honesty":"humor",y=parseInt(M.match(/\d+/)?.[0]);isNaN(y)?p(i.honesty<45?"lie":"truth"):(i[b]=ht(y,0,100),p(b),u("copilot"))}else/help|mission/.test(M)?p("help"):/come|here/.test(M)&&n.view===1?x("call"):/hello|hi\b/.test(M)?p("hello"):/stop|cancel/.test(M)?x("cancel"):p("no")}function x(v){if(!(!v||n.dead&&v!=="confirm"&&v!=="retrySurface")&&!(n.eva&&!/^view[123]$/.test(v)&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))&&!((n.fall||n.seal&&v!=="stand"&&!v.startsWith("view")&&v!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))){if(v!=="sound"&&l(),v.startsWith("bot-")&&n.surface?.out){Jc(n.surface,v.slice(4)),h();return}if(v.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+v.slice(4))&&(n.warp=+v.slice(4));return}if(v==="foldCourse"||v==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=v==="foldCourse");return}if(v==="resumeCourse"){h(),n.resume();return}if(v==="dropCourse"){n.interrupted=null,h(),n.message("Course cancelled");return}if(v.startsWith("depart")){h(),n.go(i.id,"fly",+v.slice(6));return}if(v==="hideHud"){h(),e.toggleHud();return}if(v==="stayOrbit"){n.entryOffer=0;return}if(v==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(v==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(v==="autopilot"||v==="cancel"){if(n.walk&&!n.assisting)return;if(h(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),$i(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(v==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?u("copilot"):n.surface||n.entry&&n.resumeClimb?x(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():u("map");return}if(v==="engine"){x0(n);return}if(v==="location"&&n.sol&&(v="map"),(v.startsWith("view")||v==="mounts")&&(n.scope=-1),v==="mounts"&&(v="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((v==="view7"||v==="view8")&&n.surface)&&!(n.surface?.out&&v.startsWith("view")&&+v.slice(-1)>3))if(v==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(v==="manualEntry")h(),n.startDescent(!1);else if(v==="manualFlight")$i(n),n.message("Manual flight");else if(v==="launch"&&n.entry)h(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(v==="icePilot"&&n.surface){h();let M=n.surface;M.guided&&M.phase==="down"||M.phase==="up"&&!M.manualLift?$i(n):(M.hold=null,M.free=M.manualLift=!1,M.phase="down",M.guided=!0,M.run=0,M.abortAttitude=M.attitude.clone(),M.local.attitude.copy(M.attitude))}else if(v==="rest")h(),n.sleep();else if(v==="retrySurface"){h(),n.dead=!1;let M=n.surface.entry;n.surface=null,n.updateEnvironment(),hr(n,M)}else if(v==="land")h(),n.startDescent();else if(v==="flyManual")h(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(v==="bail")h(),n.bail();else if(v==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){h(),fh(n,n.surface.out?"board":"exit");return}if(n.walk&&!bo(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}h(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(v))h(),fh(n,v);else if(n.surface&&(v.startsWith("view")||["tour","dock","deck","station","location"].includes(v)||v.startsWith("go")))h(),v.startsWith("view")?n.surface.out?n.view=+v.slice(-1):n.viewAs(+v.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(v==="close")h();else if(v==="confirm")n.reset(),h();else if(v.startsWith("view"))n.viewAs(+v.slice(-1)),h();else if(v==="prop"||v==="tall")n.propScale=v==="prop",e.refresh=!0,u("settings");else if(v==="sound")t.muted=!t.muted,m();else if(v.startsWith("profile-")){e.profile=v.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let M of s.querySelectorAll('[data-do^="profile-"]'))M.className=M.dataset.do===v?"primary":"action",M.setAttribute("aria-pressed",String(M.dataset.do===v));s.querySelector(".profileNote").textContent=cg[e.profile]}else if(v==="station")i.id=1,u("map");else if(v.startsWith("select"))i.id=+v.slice(-1),u("map");else if(v.startsWith("go")){let M=+v.slice(-1);M!==1?(i.id=M,u("itinerary")):(h(),n.linked?u("deck"):n.go(1))}else if(v==="deck"&&!n.linked)i.id=1,u("map");else if(v==="tour"||v==="fall"||v==="dock"||v==="approach")h(),n.go(v==="dock"||v==="approach"?1:0,v==="fall"?"dive":v);else if(v==="undock"&&n.linked&&!n.auto&&!n.fall){let M=n.walk?1:n.view;n.carrier?n.ranger():(!n.inRanger||n.aboardWalk||n.walk)&&n.resumeSeat(),n.undock(),n.viewAs(M)}else if(v==="transit")h(),n.transit();else if(v.startsWith("scope")&&n.sol)h(),n.scope=v==="scopeOff"?-1:Number(v.slice(5)),n.scope>=0&&n.viewAs(2);else if(v==="solMap")u("map");else if(v==="scan")n.scan||(n.scan=.01);else if(v==="copilot")u("copilot");else if(v==="talk")p(i.honesty<30?"lie":i.humor<33?"calm":"poke"+i.pokes++%25);else if(v==="hint")p("help");else if(v==="call"&&t.ready)n.called=!n.called,p(n.called?"walk":"back"),h();else if(v==="retry")t.retry();else if(v==="full"){let M=document.documentElement,E=!!(document.fullscreenElement||document.webkitFullscreenElement),b=E?document.exitFullscreen||document.webkitExitFullscreen:M.requestFullscreen||M.webkitRequestFullscreen,y=/iPhone|iPod/.test(navigator.userAgent),A=()=>{h(),n.message(y?"Full screen on iPhone \xB7 Share, Add to Home Screen, then open Gargantua from there":"This browser blocks fullscreen \xB7 Open the game in its own tab",y?9:5)};b?Promise.resolve(b.call(E?document:M,E?void 0:{navigationUI:"hide"})).catch(A):A()}else v!=="stand"&&v!=="call"&&u(v)}}let m=()=>{let v=document.querySelector("[data-do=sound]"),M=t.muted;v.getAttribute("aria-pressed")!==String(!M)&&(v.setAttribute("aria-pressed",String(!M)),v.innerHTML=De(M?"mute":"sound",18)+"<span>Sound \xB7 "+(M?"Off":"On")+"</span>"+ze("M"))};s.addEventListener("input",v=>{let M=v.target.dataset.slide;if(!M)return;let E=+v.target.value;wt(M+"-val").textContent=E,(M==="volume"||M==="music")&&(t[M]=E/100,t.muted=!1,m()),M==="spin"&&(n.spin=E,e.refresh=!0,wt("event")&&(wt("event").textContent=ke(E).toFixed(3),wt("isco").textContent=je(E).toFixed(3))),M==="sense"&&(e.sense=E),(M==="humor"||M==="honesty")&&(i[M]=E)}),s.addEventListener("change",v=>{["humor","honesty"].includes(v.target.dataset.slide)&&p(v.target.dataset.slide)}),document.addEventListener("click",v=>{let M=v.target.closest("button[data-do]");M&&x(M.dataset.do),v.target===s&&i.panel!=="end"&&h()});function _(){wt("engine")&&wt("engine").textContent!==e.backend()&&(wt("engine").textContent=e.backend()),wt("link")&&(wt("link").textContent=t.failed?"Audio unavailable":t.ready?"Copilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&wt("link").insertAdjacentHTML("afterend",Ft("retry","Retry")))}return{state:i,show:u,close:h,act:x,poll:_,syncSound:m,collapse:l}}var xd={hello:["Ranger flight computer online. Tars reporting.",[.25,2.9731],[.25,2.9731]],ready:["Tars here. What do you need?",[3.4731,1.5813],[3.4731,1.5813]],start:["All systems nominal. We have a stable orbit.",[5.3044,2.7357],[5.3044,2.7357]],tour:["Taking the scenic route. I'll keep the disk in view.",[8.2902,2.9497],[8.2902,2.9497]],cancel:["You have the controls.",[11.4898,1.5977],[11.4898,1.5977]],auto:["Course plotted. I'll handle the approach.",[13.3375,2.3415],[13.3375,2.3415]],station:["I have the Ranger. Approaching Endurance. Matching spin for docking.",[15.929,3.8056],[15.929,3.8056]],dock:["Contact. Hard seal confirmed. Refueling now.",[19.9847,3.0292],[19.9847,3.0292]],undock:["Clamps released. Moving clear.",[23.2638,1.9784],[23.2638,1.9784]],fast:["Closing too fast. Reverse thrust.",[25.4922,2.4206],[25.4922,2.4206]],align:["Correct your alignment before moving in.",[28.1628,2.3862],[28.1628,2.3862]],spin:["Match your roll to the station.",[30.7991,2.1087],[30.7991,2.1087]],fail:["Contact outside tolerance. Backing off for another attempt.",[33.1578,3.6712],[33.1578,3.6712]],water:["Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",[37.079,3.0381],[37.079,3.0381]],ice:["Mann\u2019s planet. Ice crystals suspended above the cloud deck.",[40.3671,3.5396],[40.3671,3.5396]],rock:["Terra Nova. Interesting mineral signatures on the sunlit side.",[44.1567,3.7596],[44.1567,3.7596]],gate:["The passage is stable. Saturn is visible on the other side.",[48.1663,3.6518],[48.1663,3.6518]],home:["Returning to our initial orbit.",[52.0681,1.979],[52.0681,1.979]],endtour:["Circuit complete. Holding position.",[54.2971,2.1852],[54.2971,2.1852]],first:["Light from the far side of the disk bends over both poles.",[56.7323,3.2775],[56.7323,3.2775]],second:["That bright edge is made of photons that nearly stayed in orbit.",[60.2599,3.5348],[60.2599,3.5348]],third:["The blue side of the disk is rotating toward us.",[64.0447,2.7967],[64.0447,2.7967]],fourth:["Our clock is falling behind the one we left at home.",[67.0915,2.9021],[67.0915,2.9021]],fifth:["Change the spin and watch the inner edge of the disk move.",[70.2435,3.1928],[70.2435,3.1928]],warn:["We're approaching the event horizon. I recommend turning back.",[73.6863,3.4073],[73.6863,3.4073]],fall:["Horizon crossed. No outward trajectory remains.",[77.3436,3.336],[77.3436,3.336]],stress:["Tidal forces beyond design limits.",[80.9296,2.5083],[80.9296,2.5083]],fuel:["Fuel reserves low. We can refuel at Endurance.",[83.6879,3.1516],[83.6879,3.1516]],empty:["Propellant depleted. Reserve power is available for automatic flight.",[87.0895,4.1621],[87.0895,4.1621]],observe:["Spectral scan complete. Data stored.",[91.5016,2.5862],[91.5016,2.5862]],done:["All surveys complete. Return to Endurance to deliver the data.",[94.3378,4.0165],[94.3378,4.0165]],win:["Data transferred. Mission accomplished. Excellent flying, Commander.",[98.6043,4.0423],[98.6043,4.0423]],arrive:["Course complete. You have the ship.",[102.8965,2.0209],[102.8965,2.0209]],honesty:["Honesty setting updated.",[105.1674,1.9941],[105.1674,1.9941]],humor:["Humor setting updated.",[107.4115,1.7841],[107.4115,1.7841]],walk:["On my way.",[109.4456,.9675],[109.4456,.9675]],back:["Returning to my post.",[110.6632,1.5775],[110.6632,1.5775]],ok:["Understood.",[112.4907,1.0046],[112.4907,1.0046]],no:["I can take us to any marked destination. Choose one on the chart.",[113.7452,3.7514],[113.7452,3.7514]],truth:["Survival is likely. I'd prefer to keep it that way.",[117.7466,3.2627],[117.7466,3.2627]],lie:["Your piloting is impeccable. You did lower my honesty setting.",[121.2593,3.816],[121.2593,3.816]],calm:["Telemetry steady. I'm monitoring the flight path.",[125.3252,2.845],[125.3252,2.845]],help:["Visit the four survey sites, scan each one, then dock at Endurance.",[128.4202,4.0217],[128.4202,4.0217]],pilot:["Use the chart to select a course. Any flight input returns control to you.",[132.692,4.6298],[132.692,4.6298]],guide:["To dock, keep the port centered. Approach slowly and match the station's spin.",[137.5718,4.3788],[137.5718,4.3788]],pass:["Transit complete. Welcome to the outer Solar System.",[142.2007,3.3445],[142.2007,3.3445]],return:["We're back in the black hole system.",[145.7952,2.0976],[145.7952,2.0976]],board:["Welcome aboard Endurance. Command is straight ahead.",[148.1428,3.0001],[148.1428,3.0001]],helm:["Endurance flight controls are yours. The Ranger is secured.",[151.3929,3.6028],[151.3929,3.6028]],boardback:["Ranger systems online. Ready to separate.",[155.2457,2.6815],[155.2457,2.6815]],stop:["Holding relative velocity at zero.",[158.1772,2.5062],[158.1772,2.5062]],poke0:["Yes, I'm still here.",[160.9334,1.5405],[160.9334,1.5405]],poke1:["We have a whole universe to explore. And you picked me.",[162.7238,2.9947],[162.7238,2.9947]],poke2:["My warranty does cover repeated interruptions.",[165.9685,2.8708],[165.9685,2.8708]],poke3:["That's my good side. They're all my good side.",[169.0893,2.469],[169.0893,2.469]],poke4:["Please don't mistake silence for a malfunction.",[171.8082,2.6449],[171.8082,2.6449]],poke5:["I'm running a diagnostic on your attention span.",[174.7032,3.0187],[174.7032,3.0187]],poke6:["I can feel that. Technically.",[177.9719,1.9986],[177.9719,1.9986]],poke7:["Still traveling faster than your average commuter.",[180.2205,2.8962],[180.2205,2.8962]],poke8:["I'm busy counting stars. Now I have to start over.",[183.3667,3.0938],[183.3667,3.0938]],poke9:["My sensors indicate a high probability of another question.",[186.7105,3.7239],[186.7105,3.7239]],poke10:["Gravity is doing most of the work. We should thank it.",[190.6843,2.949],[190.6843,2.949]],poke11:["There's coffee in the galley. Theoretically.",[193.8834,2.432],[193.8834,2.432]],poke12:["Is this a systems check, or are we bonding?",[196.5654,2.8431],[196.5654,2.8431]],poke13:["I voted for a window seat.",[199.6585,1.9977],[199.6585,1.9977]],poke14:["The universe is expanding. Our fuel tank isn't.",[201.9062,2.8694],[201.9062,2.8694]],poke15:["That button seems to be working.",[205.0255,2.0276],[205.0255,2.0276]],poke16:["For the record, I suggested a quieter orbit.",[207.3031,2.6558],[207.3031,2.6558]],poke17:["I'm not asleep. I'm conserving wit.",[210.2089,2.1674],[210.2089,2.1674]],poke18:["There are no traffic reports. That's probably good.",[212.6263,2.7666],[212.6263,2.7666]],poke19:["I could tell you a time dilation joke. It takes years.",[215.6429,3.0551],[215.6429,3.0551]],poke20:["Mission control will get back to you. Eventually.",[218.948,2.8957],[218.948,2.8957]],poke21:["No new messages. Space is like that.",[222.0937,2.3163],[222.0937,2.3163]],poke22:["I have an excellent view of the back of your chair.",[224.6601,2.5917],[224.6601,2.5917]],poke23:["Your pulse is up. So is my workload.",[227.5018,2.3838],[227.5018,2.3838]],poke24:["I think we're getting to know each other.",[230.1356,2.0561],[230.1356,2.0561]],down:["Approach locked. Landing gear down. Stay with me.",[232.4417,2.9442],[232.4417,2.9442]],wet:["We have water contact. Keep an eye on that horizon.",[235.6359,3.2942],[235.6359,3.2942]],ground:["Touchdown confirmed. Suit seals are green.",[239.1802,2.7593],[239.1802,2.7593]],exit:["I have your back. The amber signal marks the sensor. Stay close.",[242.1895,3.6838],[242.1895,3.6838]],sample:["Data recovered. Let\u2019s get back to the Ranger.",[246.1232,2.7014],[246.1232,2.7014]],wave:["That ridge is moving. We have an incoming wave.",[249.0746,2.6961],[249.0746,2.6961]],backnow:["Get back to the ship. Now!",[252.0207,2.1669],[252.0207,2.1669]],launch:["Launching. Hold on.",[254.4376,1.506],[254.4376,1.506]],seal:["Hatch sealed. Ready for engine start.",[256.1936,2.2003],[256.1936,2.2003]],missed:["Brace for impact!",[258.6439,1.2407],[258.6439,1.2407]],transfer:["Transfer burn started. I will wake you on approach.",[260.1345,2.9953],[260.1345,2.9953]],icewarn:["Whiteout approaching. Get inside before the temperature drops.",[263.3799,3.5125],[263.3799,3.5125]],dustwarn:["Dust front inbound. Shelter in the ship.",[267.1424,2.4889],[267.1424,2.4889]],stay:["Stay close to the aft hatch.",[269.8813,1.9256],[269.8813,1.9256]],hotentry:["Descent rate high. Brake now.",[272.0569,2.0682],[272.0569,2.0682]],lowentry:["Below approach speed. Ease off the brakes.",[274.3751,2.4743],[274.3751,2.4743]],steep:["Nose too low. Pitch up toward the entry band.",[277.0994,2.6884],[277.0994,2.6884]],shallow:["Too shallow. Lower the nose toward the entry band.",[280.0378,3.1498],[280.0378,3.1498]],icepath:["Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",[283.4377,3.2088],[283.4377,3.2088]],vtol:["I have the climb. Taking us to orbit.",[286.8964,2.3461],[286.8964,2.3461]]};var Xb={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function ug(n,t=Xb){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let a=n.createDynamicsCompressor();a.threshold.value=t.comp.threshold,a.knee.value=t.comp.knee,a.ratio.value=t.comp.ratio,a.attack.value=t.comp.attack,a.release.value=t.comp.release;let o=n.createGain();return o.gain.value=t.makeup,r.connect(a),a.connect(o),{input:e,output:o}}function fg(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,a,o,c,l,h=0,u=!1,d=0,f,p,g,x,m,_,v,M,E=0,b=0,y,A,T,S=0,w=new Uint8Array(256);async function C(){n.failed=!1;for(let Z of["webm","m4a"])try{let ut=await fetch(Xe("tars."+Z));if(!ut.ok)continue;a=await t.decodeAudioData(await ut.arrayBuffer()),n.ready=!0,f&&performance.now()<h&&n.say(f,F);return}catch{}n.failed=!0}function D(Z=0,ut=e){let dt=t.createGain();return dt.gain.value=Z,dt.connect(ut),dt}function I(Z,ut,dt="sine"){let qt=t.createOscillator();return qt.frequency.value=Z,qt.type=dt,qt.connect(ut),qt.start(),qt}function k(Z,ut,dt,qt){let Vt=t.createBiquadFilter();return Vt.type=dt,Vt.frequency.value=Z,Vt.Q.value=ut,Vt.connect(qt),Vt}function L(Z,ut,dt,qt){let Vt=t.createBuffer(1,t.sampleRate*3,t.sampleRate),z=Vt.getChannelData(0);for(let H=0;H<z.length;H++)z[H]=Math.random()*2-1;let P=t.createBufferSource();P.buffer=Vt,P.loop=!0,P.connect(k(ut,dt,Z,qt)),P.start()}function R(){let Z=window.AudioContext||window.webkitAudioContext;if(!Z||u)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new Z,u=!0,e=D(n.muted?0:n.volume,t.destination),i=D(.036),s=D(.001),r=D(n.music),I(47,i),I(48.4,i),I(83.2,D(.008)),L("lowpass",150,.7,s),I(35,D(.22,s)),p=D(0),g=D(0),x=D(0),m=D(0),_=D(0),v=D(0),L("bandpass",485,.8,p),L("lowpass",118,.7,x),L("bandpass",2170,.52,g),L("bandpass",1030,1.9,_),I(48,v),I(49.2,v),I(69,m),I(61,m),M=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let ut=M.getChannelData(0);for(let qt=0;qt<ut.length;qt++)ut[qt]=Math.random()*2-1;c=t.createAnalyser(),c.fftSize=256,l=t.createStereoPanner(),c.connect(l);let dt=ug(t);l.connect(dt.input),dt.output.connect(e),C(),Lt()}n.unlock=()=>{R(),t&&t.state!=="running"&&t.resume().catch(()=>{}),q&&!K&&q.el.paused&&q.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.ready||C()},n.pause=Z=>{t&&(K=!!Z,Z?(t.suspend(),q?.el.pause()):(t.resume(),q?.el.play().catch(()=>{})))};let F=!1;n.say=(Z,ut=!1)=>{if(F=ut,!xd[Z])return;let dt=xd[Z],qt=dt[1+d++%2];h=performance.now()+Math.max(2400,(qt[1]+.5)*1e3),n.caption=dt[0],f=Z,n.ready&&(o&&o.stop(),o=t.createBufferSource(),o.buffer=a,o.connect(c),o.start(0,qt[0],qt[1]),(Z==="dock"||Z==="win")&&n.clunk())},n.clunk=(Z=0)=>{if(!t)return;let ut=t.createStereoPanner();ut.pan.value=Z,ut.connect(e);let dt=D(.22,ut),qt=t.currentTime;for(let Vt of[73,129,310,978]){let z=I(Vt,dt,Vt===73?"triangle":"sine");z.frequency.exponentialRampToValueAtTime(Vt*.43,qt+.22),z.stop(qt+.31)}dt.gain.exponentialRampToValueAtTime(1e-4,qt+.28)};function O(Z,ut,dt,qt=0){let Vt=t.currentTime,z=t.createStereoPanner();z.pan.value=qt,z.connect(e);let P=D(1e-4,z),H=t.createBufferSource();H.buffer=M;let Q=k(Z,.85,"lowpass",P);Q.frequency.exponentialRampToValueAtTime(Z*.18,Vt+dt),H.connect(Q),H.start(Vt,Math.random()*.32),H.stop(Vt+dt),P.gain.exponentialRampToValueAtTime(ut,Vt+.021),P.gain.exponentialRampToValueAtTime(1e-4,Vt+dt)}let N,j,ft;function St(Z,ut){y!==Z&&(y=Z,T=A=!1,E=b=0);let dt=Z?.out,qt=Z?.id===2,Vt=Z?Z.wind:0,z=Z?.impact||0,P=Z?(dt?1:.45)*Math.exp(-z*1.35):0,H=.79+.08*Math.sin(ut*.53)+.13*Math.sin(ut*1.92);function Q(at,et){at.gain.setTargetAtTime(et,ut,.092)}if(Q(p,P*(.073+.45*Vt)*H),Q(x,P*(.29+1.24*Vt**2+Math.min(Z?.h||0,110)*.003)),Q(g,P*(qt?.044+.037*Math.sin(ut*1.3)+Vt*.22:.007+Vt*.065)),Q(v,P*(.008+.063*Vt**2)),Q(_,dt?.046*Math.pow(.5+.5*Math.sin(ut*(2+Vt*2)),2):0),!(!Z||z>=3)){if(Z.pulses&&Z.lastPulse!==Z.pulses){Z.lastPulse=Z.pulses;for(let at of[-.6,.6])O(5360,.55,.18+.57*Z.vent,at);O(230,.67,.22)}if(Z.attempts&&Z.lastIgnition!==Z.attempts&&(Z.lastIgnition=Z.attempts,O(1800,.6,.16),O(177,.49,.42)),ft!==Z.flood&&(ft=Z.flood,Z.flood==="riding"&&(O(139,.91,2.4),O(2480,.36,1.7)),Z.flood==="draining"&&(O(218,.86,.27),O(720,.55,2)),Z.flood==="starting"&&(O(164,1,1.86),O(690,.64,1))),Z.touch>=0&&!A&&(A=!0,O(157,.98,1.3),O(qt?2400:860,.44,1.53)),Z.landEvent&&dt&&(Z.landEvent=0,O(qt?2400:440,.62,.36),O(165,.72,.24)),Z.pace>E&&dt&&!Z.jumpHeight&&Z.move>.1&&(E=Z.pace+.91,O(Z.inPassage?1090:qt?3540:Z.id===3?2150:1380,.29,Z.inPassage?.16:qt?.52:.29,Math.sin(Z.pace*3)*.4),O(216,.69,.32)),Z.left>0&&Z.left<40&&ut>b&&!z&&Z.h<58){b=ut+.4+Math.max(0,Z.left)*.012;for(let at of[ut,ut+.124])m.gain.setValueAtTime(.001,at),m.gain.linearRampToValueAtTime(.089,at+.025),m.gain.exponentialRampToValueAtTime(1e-4,at+.12);if(Z.left<16){let at=D(1e-4),et=I(874,at);at.gain.linearRampToValueAtTime(.043,ut+.009),at.gain.exponentialRampToValueAtTime(1e-4,ut+.145),et.stop(ut+.16)}}z&&!T&&(T=!0,O(3500,.8,.82),O(290,2.1,1.59))}}let zt=[],ot=[],q,K=!1,it=0,lt=0,rt=2;function _t(){return ot.length||(ot=zt.map((Z,ut)=>ut).sort(()=>Math.random()-.5)),zt[ot.pop()]}function yt(Z,ut,dt){Z.gain.cancelScheduledValues(dt),Z.gain.setValueAtTime(Z.gain.value,dt),Z.gain.linearRampToValueAtTime(ut,dt+rt)}function B(){if(!zt.length||!t)return;let Z=new Audio,ut=Z.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";Z.preload="auto",Z.src=Xe("music/"+_t().file+"."+ut);let dt=D(0,r),qt=t.createMediaElementSource(Z),Vt=q,z=t.currentTime;qt.connect(dt),q={el:Z,g:dt,src:qt},Z.onplaying=()=>{it=0};let P=q;Z.onerror=()=>{Ot(P),++it<=zt.length*2&&setTimeout(B,600)},Z.onended=()=>Ot(P),K||Z.play().catch(()=>{}),yt(dt,1,z),Vt&&(yt(Vt.g,0,z),setTimeout(()=>Ot(Vt),rt*1e3+200)),lt=0}function Ot(Z){if(!(!Z||Z.dead)){Z.dead=!0,Z.el.pause(),Z.el.removeAttribute("src"),Z.el.load();try{Z.src.disconnect(),Z.g.disconnect()}catch{}}}async function Lt(){try{let Z=await fetch(Xe("music/tracks.json"));if(!Z.ok)return;let ut=await Z.json();zt=ut.tracks||[],n.musicCredit=ut.credit||"",B()}catch{}}function Gt(){if(!q||K||q.dead)return;let Z=q.el;Z.paused&&!Z.ended&&Z.readyState>0&&Z.play().catch(()=>{}),Z.duration>rt*3&&Z.currentTime>Z.duration-rt&&!lt&&(lt=1,B())}let Ct=null;return n.update=(Z,ut=0)=>{if(F&&f&&!ih(Z,f)&&(f=null,h=0,n.caption="",o&&(o.stop(),o=null)),performance.now()>h&&(n.caption=""),!t)return;let dt=t.currentTime,qt=Z.damage?.at(-1);qt&&qt!==Ct&&Z.t-qt.t<1&&(Ct=qt,O(122,1.6,.65),O(806,.48,.19),Z.eva&&O(2040,.7,1.4)),St(Z.surface,dt),N!==Z.engine&&(N=Z.engine,N==="start"&&(O(580,.19,1.56),O(98,.49,2.8)),N==="stop"&&(O(176,.22,1.38),O(1400,.071,1.1)));let Vt=Z.surface?.hatch,z=Vt>0&&Vt<1?1:Vt===1?2:0;if(z!==j&&Z.surface?.out&&(O(z===1?580:142,.29,z===1?1.84:.44),n.clunk(.23)),j=z,Z.entry){let H=Z.entry.heat;p.gain.setTargetAtTime(H*.43,dt,.15),x.gain.setTargetAtTime(H*.66,dt,.13),v.gain.setTargetAtTime(H*.044,dt,.1)}let P=Z.seal?1+Math.min(6,Math.floor(Z.seal*2))+(Z.seal>=6?1:0)+(Z.seal>=8?1:0):0;P!==S&&P&&(P===9?O(2350,.12,1.5):(O(P===8?125:480,.34,.3),n.clunk(P%2?.42:-.42))),S=P,e.gain.setTargetAtTime(n.muted?0:n.volume,dt,.04),s.gain.setTargetAtTime(Z.view===1||Z.surface?Z.spool*.011+Math.max(Math.abs(Z.thrust),Z.liftPower)*.64:0,dt,.15),r.gain.setTargetAtTime((Z.surface?.impact?0:Z.surface?.32:1)*n.music*(n.caption?.45:1),dt,.19),l.pan.setTargetAtTime(ht(ut,-1,1)*.68,dt,.06),c.getByteTimeDomainData(w),n.level=w.reduce((H,Q)=>H+Math.abs(Q-128),0)/2304,Gt()},n}function Yb(){wt("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",wt("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+Xe("orbit.webp")+") center/cover"}function Zb(){let n=wt("space"),t;try{t=s0(n)}catch($){return console.error($),Yb()}let{scene:e,camera:i}=t,s=fg(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},a=new Sh($=>{ih(a,$)&&s.say($,!0)});j1();let o=hg(a,s,r),c=new ds(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=Vl;let l=mf(4500),h=new Wt().setRGB(l[0],l[1],l[2],Vi),u=new Wt(16768945),d=new fs(10479100,0,2.1,2),f=new fs(16770758,0,4.1,2);e.add(d,f);let p=new ds(12177385,.82);p.position.set(1,2,5),e.add(p);let g=new Bs(13162480,5327684,1.34),x=new Wt(13162480),m=new Wt(5327684),_=new Wt(9739179),v=new Wt(2303019);e.add(g),o.syncSound();let M=m0(e),E=eg(),b=f0(e),y=Zc(e),A=ag(e),T=rg(e,E),S=sg(e,E);new URLSearchParams(location.search).has("debug")&&(globalThis.__game={g:a,camera:i,model:b,station:y,sound:s,view:t}),b.loaded.catch($=>{console.error($);let nt=wt("boot");nt&&(nt.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let w=new se(new vn(1,96,64),new cn({color:0,side:Oe}));w.renderOrder=-100,w.material.colorWrite=!1,e.add(w);let C=!1,D=new ae,I=W(0,0,1),k=matchMedia("(pointer:coarse)").matches,L=new ae,R=new Wt(0),F=!1,O=null,N=0,j=W(-4.3,5.6,-8.1),ft=[W(),W()],St=W();function zt(){if(a.entry||a.surface||a.fall||a.crossing||a.eva||!b.ready())return .025;if(!N){let nt=new Un().setFromObject(b.ship).getBoundingSphere(new kn);N=nt.radius+nt.center.distanceTo(b.ship.position)}let $=i.position.distanceTo(b.ship.position)-N;if(y.visible){let nt=i.position.clone().sub(y.position).applyQuaternion(y.quaternion.clone().invert());$=Math.min($,Math.hypot(Math.max(Math.hypot(nt.x,nt.y)-36,0),Math.max(Math.abs(nt.z)-8,0)))}return ht($*.5,.025,2)}let ot=new Set,q=new Map,K=0,it=0,lt=0,rt=!1,_t=g0(a,Gt,()=>Ct("KeyL")),yt=$=>Number(ot.has($)||_t.down($));function B(){_t.reset(),Ot=-1/0,ot.clear(),q.clear(),K=it=lt=0,document.querySelectorAll(".held").forEach($=>$.classList.remove("held"))}let Ot=-1/0,Lt=!1;function Gt(){if(!a.surface&&!a.entry)return!1;let $=performance.now();return $-Ot<=390?(Ot=-1/0,Lt?((a.surface||a.entry).hold=null,a.message("Altitude hold off",1.6)):B0(a),!0):(Lt=(a.surface||a.entry).hold!=null,Ot=$,!1)}function Ct($){if(a.dead){$==="Space"&&o.act("confirm");return}if($==="Escape"){if(o.collapse(!0))return;o.state.panel?o.close():rt?Z():o.show("pause");return}if($==="KeyM"){o.act("sound");return}if(o.state.panel){({KeyG:"map",KeyE:"copilot",KeyP:"pause",Slash:"help"})[$]===o.state.panel&&o.close();return}if($==="Space"&&!a.aboardWalk&&(a.entry||a.surface&&!a.surface.out)&&Gt())return!0;if($==="KeyH"&&Z(),$==="KeyV"&&Vt(),$==="KeyI"&&o.act("engine"),$==="KeyT"&&o.act("autopilot"),$==="KeyL"&&o.act("gear"),$==="KeyX"&&(a.entry||a.assisting||a.surface&&a.surface.phase!=="landed")){o.act("autopilot");return}if($==="KeyB"&&(a.entry||a.surface))return;if($==="KeyX"&&a.offerEntry&&a.inRanger&&!a.aboardWalk){o.act("land");return}if($==="KeyX"&&a.carrier&&!wt("seatPrompt").hidden){o.act("stand");return}$==="KeyX"&&Array.from(wt("actions").querySelectorAll("button")).find(Rt=>Rt.querySelector("kbd")?.textContent==="X")?.click(),$==="KeyQ"&&wt("actions").querySelector('[data-do="scan"]')?.click(),$==="KeyC"&&o.act("view"+(a.view%(a.surface?.out||a.eva?3:a.surface?6:8)+1));let nt={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"copilot",KeyB:"deck",KeyG:"map",Slash:"help"}[$];nt&&o.act(nt)}function Z(){o.collapse(),rt=!rt,wt("hud").hidden=rt,wt("showHud").hidden=!rt,rt&&_t.reset()}wt("showHud").onclick=Z,r.toggleHud=Z,addEventListener("keydown",$=>{if(!($.target.matches("input")&&$.code!=="Escape")&&!($.altKey||$.ctrlKey||$.metaKey)&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes($.code)&&$.preventDefault(),s.unlock(),o.syncSound(),!$.repeat)){if($.code.startsWith("Shift")&&a.view===3){let nt=performance.now();a.freeGear=nt-(a.shiftAt||0)<350?Math.min((a.freeGear||1)+1,4):a.freeGear||1,a.shiftAt=nt,a.freeGear>1&&a.message("Free cam boost \xD7 "+10**(a.freeGear-1),1.5)}Ct($.code)||o.state.panel||ot.add($.code)}}),addEventListener("keyup",$=>ot.delete($.code)),addEventListener("blur",B),addEventListener("orientationchange",B),document.addEventListener("visibilitychange",()=>{B(),document.hidden?s.pause(!0):s.pause(!1)});for(let $ of["pointerdown","pointerup","touchend","click"])addEventListener($,()=>{s.unlock(),s.initialized||(o.syncSound(),s.initialized=!0)},{capture:!0});function ut(){let[$,nt]=q.values();return Math.hypot($.x-nt.x,$.y-nt.y)}n.oncontextmenu=$=>$.preventDefault();let dt=null,qt=Z0(a,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:rt,panel:o.state.panel,id:o.state.id,humor:o.state.humor,honesty:o.state.honesty}),write:$=>{["economy","adaptive","ultra"].includes($.profile)&&(r.profile=$.profile,t.profile($.profile)),$.sense!=null&&(r.sense=$.sense);for(let nt of["volume","music","muted"])$[nt]!=null&&(s[nt]=$[nt]);for(let nt of["id","humor","honesty"])$[nt]!=null&&(o.state[nt]=$[nt]);o.syncSound(),$.hide&&Z(),$.panel&&["damage","settings","credits","pause","map","help","copilot","mounts","deck","end"].includes($.panel)&&o.show($.panel)}});function Vt(){a.view===1&&!a.walk&&(dt={yaw:0,pitch:0})}n.ondblclick=Vt,wt("centerHead").onclick=Vt,n.onpointerdown=$=>{if(o.state.panel){o.close();return}n.setPointerCapture($.pointerId),q.set($.pointerId,{x:$.clientX,y:$.clientY,origin:[$.clientX,$.clientY],look:$.button===2,t:performance.now()}),q.size===2&&(lt=ut())},n.onpointermove=$=>{let nt=q.get($.pointerId);if(!nt)return;let Rt=$.clientX-nt.x,G=$.clientY-nt.y;if(nt.x=$.clientX,nt.y=$.clientY,a.sol&&a.scope>=0){a.scopeTurn=(a.scopeTurn||0)-Rt/850;return}if(q.size===1)if(a.view===1&&!a.walk){let ct=.0046*r.sense/100;dt??={yaw:a.yaw,pitch:a.pitch},dt.yaw=ht(dt.yaw-Rt*ct,-2.14,2.14),dt.pitch=ht(dt.pitch-G*ct,-1.23,1.31)}else K+=Rt,it+=G},n.onpointerup=$=>{let nt=q.get($.pointerId);if(!nt||!a.inRanger||a.view!==1||!a.walk||performance.now()-nt.t>290)return;let Rt=new to;Rt.setFromCamera(new $t(nt.x/innerWidth*2-1,-nt.y/innerHeight*2+1),i),Rt.intersectObject(T.bot,!0).length&&o.act("copilot")},n.onlostpointercapture=$=>{q.delete($.pointerId),q.size<2&&(lt=0)};function z($){let nt=_t.axes(),Rt=yt("KeyW")-yt("KeyS"),G=yt("KeyD")-yt("KeyA");q.size===2&&!_t.enabled.matches&&(Rt=ht((ut()-lt)/64,-1,1));let ct=a.walk||a.view===3?1.6:1,gt=yt("ArrowUp")-yt("ArrowDown"),Tt=yt("ArrowLeft")-yt("ArrowRight");nt&&(Rt=ht(Rt+nt.drive,-1,1),G=ht(G+nt.side,-1,1),gt+=nt.x,Tt+=nt.y);let pt=a.view===1&&!a.walk;if(!pt)dt=null;else if(dt){let bt=1-Math.exp(-13*$);a.yaw+=(dt.yaw-a.yaw)*bt,a.pitch+=(dt.pitch-a.pitch)*bt,Math.hypot(a.yaw-dt.yaw,a.pitch-dt.pitch)<15e-5&&(a.yaw=dt.yaw,a.pitch=dt.pitch,dt=null)}if(q.size===1&&!a.walk&&a.view!==3&&!pt){let bt=q.values().next().value,Qt=r.sense*.01;bt.origin||(bt.origin=[bt.x,bt.y]),gt-=ht((bt.y-bt.origin[1])*Qt/72,-1,1),Tt-=ht((bt.x-bt.origin[0])*Qt/72,-1,1)}if((pt||a.walk||a.view===3)&&(K||it)){let bt=.0038*r.sense/100;if((a.surface||a.entry)&&a.view===3){let Qt=a.surface||a;Qt.orbitYaw-=K*bt,Qt.orbitPitch=ht(Qt.orbitPitch+it*bt,-1.25,1.35)}else a.walk?(a.yaw-=K*bt,a.pitch=ht(a.pitch-it*bt,-1.23,1.23)):a.freeQ.multiply(Ke(-it*bt,-K*bt,0))}K=it=0;let st=(a.surface&&!a.surface.out||a.entry||a.liftAxis)&&!a.walk&&!a.aboardWalk;return{vtol:!!st&&!!yt("Space"),precision:yt("KeyZ")||nt?.precision,strafe:ht(yt("KeyK")-yt("KeyJ")+(nt?.strafe||0),-1,1),lift:ht(yt("KeyU")-yt("KeyN")+(nt?.lift||0),-1,1),x:ht(gt,-1,1)*ct,y:ht(Tt,-1,1)*ct,z:a.view===3?0:-G,drive:Rt,boost:yt("ShiftLeft")||yt("ShiftRight"),brake:yt(st?"KeyB":"Space"),side:G}}let P=X0(),H=-.058,Q,at=!1,et=new Yt;function Ht($){Q??=i1(t,b,T,P),Q.prepare($)}function vt($){if(a.surface){b.ready()&&wt("boot")&&wt("boot").remove(),t.surfaceSize(!0),at||(Ht(a.surface.id),at=!0,t.suspend(),S.release(a),e.remove(y),y.traverse(Me=>{Me.geometry?.dispose(),Me.isSprite&&Me.material.dispose()}),y=null),!y&&a.surface.phase==="up"&&a.surface.h>600&&(y=Zc(e)),(a.view===1||a.surface.out)&&E.update(a),Q(a,s,$),fd(a,i,s);return}at&&(at=!1,t.surfaceSize(!1),Q.release()),y||(y=Zc(e)),a.entry&&!a.entry.departing&&a.entry.alt<5100?Ht(a.entry.id):Q&&(!a.entry||a.entry.alt>6800)&&Q.release(),y.userData.actuate(a),b.ship.position.copy(a.pos).multiplyScalar(jt),b.ship.quaternion.copy(a.q),b.ship.visible=a.view!==1,y.visible=(a.sol===a.stationSol||a.carrier)&&!(a.view===1&&a.linked),y.position.copy(a.body[1]).multiplyScalar(jt),y.quaternion.copy(a.stationQ),(a.carrier||a.docked)&&(a.carrier&&y.position.copy(a.pos).multiplyScalar(jt),b.ship.position.copy(y.position).add(W(0,0,15).applyQuaternion(a.mount)),b.ship.quaternion.copy(a.stationQ).multiply(Ke(0,Math.PI,0))),T.update(a,s,$);let nt=a.view===3;nt&&!a.fromCam&&O&&!a.surface&&!a.entry&&a.freePos.add(b.ship.position).sub(O),O=(O||W()).copy(b.ship.position),nt&&a.fromCam&&(!a.surface&&!a.entry?(a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)):a.freeMoved=!0,a.fromCam=!1),i.quaternion.copy(a.q);let Rt=Math.max(1,.74/i.aspect);if((!a.carrier||a.view!==2)&&(F=!1),a.view===8)q0(i,b.ship);else if(a.view===7)W0(i,a,y,b.ship);else if(a.view>=4)sh(i,a,a.carrier?y:b.ship);else if(a.view===2){let Me=(_t.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(a.t*.5)*.077-3.1*a.liftPower;if(a.carrier){F||(L.copy(a.q),F=!0);let Se=W(0,0,-1).applyQuaternion(L),qn=W(0,0,-1).applyQuaternion(a.q);L.premultiply(new ae().setFromUnitVectors(Se,qn)).normalize(),i.quaternion.copy(L).multiply(Ke(-.08*a.fall,.081*a.fall,0)),i.position.copy(W(0,10*Rt,(106+a.fall*6)*Rt).applyQuaternion(i.quaternion)).add(y.position)}else if(a.fall)i.quaternion.multiply(Ke(-.11-.032*a.fall,.14+.102*a.fall,0)),i.position.copy(W(0,0,(34+a.fall*8)*Rt).applyQuaternion(i.quaternion)).add(b.ship.position);else{let Se=W(0,0,-1).applyQuaternion(a.q).dot(a.dockAxis),Fe=(!a.entry&&!a.manualEntry&&a.sol===a.stationSol?a.auto?.legs?Dt.smoothstep(190-a.range,0,70):Dt.smoothstep(125-a.range,0,52):0)*(a.auto?.legs||a.docked?1:Dt.smoothstep(Se,-.6,.7)),bn=Dt.smoothstep(54-a.range,0,37)*Fe;if(i.quaternion.slerp(a.mount,Fe),i.position.copy(W(0,Me*Rt,31.2).applyQuaternion(i.quaternion)).add(b.ship.position),bn){let un=Dt.smoothstep(18-a.range,0,2.4)*(a.docked?1-Dt.smoothstep(a.t-a.securedAt,1,7):1);i.quaternion.multiply(Ke(-.18*bn,(-1.03-.36*un)*bn,0)),i.position.copy(W(0,Me*Rt*(1-bn),(31.2-26.2*un)*Rt).applyQuaternion(i.quaternion)).add(b.ship.position).addScaledVector(a.dockAxis,-(6+2.98*un)*bn)}}}else if(nt&&a.entry){let Me=W(0,0,26).applyEuler(new ue(-a.orbitPitch,a.orbitYaw,0,"YXZ")).applyQuaternion(a.q);i.position.copy(b.ship.position).add(Me),i.quaternion.setFromRotationMatrix(new Yt().lookAt(Me,W(),W(0,1,0).applyQuaternion(a.q))),a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)}else if(nt){i.position.copy(a.freePos),i.quaternion.copy(a.freeQ);let Me=i.position.clone().sub(b.ship.position);a.freeMoved===!1||Me.length()<9.2&&i.position.copy(b.ship.position).add(Me.setLength(9.2));let Se=i.position.clone().sub(y.position).applyQuaternion(y.quaternion.clone().invert());y.visible&&Math.abs(Se.z)<7&&Math.hypot(Se.x,Se.y)<35&&(Se.z=Math.sign(Se.z||1)*7,i.position.copy(y.position).add(Se.applyQuaternion(y.quaternion)))}else{let Me=a.inRanger?b.ship:y;if(i.quaternion.copy(Me.quaternion),T.eye(i.position,a),i.position.y+=vf(a.inRanger),a.linked&&a.walk){let Se=a.inRanger?15-a.walkPos.z:a.walkPos.z,qn=Dt.smoothstep(Se,1.81,3.07)*(1-Dt.smoothstep(Se,6.81,8.19));i.position.y=Dt.lerp(i.position.y,0,qn)}i.position.applyQuaternion(Me.quaternion).add(Me.position),i.quaternion.multiply(Ke(a.walk?a.pitch:a.pitch-ld,a.yaw,0))}let G=a.view===1;u0(!t.slow&&r.profile!=="economy"&&!k),c.castShadow=r.profile==="ultra"||G&&!t.slow&&r.profile!=="economy";let ct=G?3.86:a.carrier?40:12;Nt<.0185?C=!0:Nt>.026&&(C=!1);let gt=r.profile==="ultra"||G&&C?2048:1024;t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==gt&&(c.shadow.mapSize.set(gt,gt),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==ct&&(Object.assign(c.shadow.camera,{left:-ct,right:ct,top:ct,bottom:-ct,far:ct*5+10}),c.shadow.camera.updateProjectionMatrix());let Tt=a.sol,pt=a.carrier?y.position:b.ship.position,st=pt.length()/jt;Tt?St.copy(j).normalize():(St.copy(pt).negate().normalize(),St.y*=.75,St.normalize()),ft[0].set(0,1,0).cross(St),ft[0].lengthSq()<1e-6&&ft[0].set(1,0,0),ft[0].normalize(),ft[1].copy(St).cross(ft[0]);let bt=(G?i.position:a.carrier?y.position:b.ship.position).clone(),Qt=2*ct/gt;for(let Me of ft){let Se=bt.dot(Me);bt.addScaledVector(Me,Math.round(Se/Qt)*Qt-Se)}c.target.position.copy(bt),c.shadow.normalBias=Dt.clamp(Qt*.7,.003,.03),c.position.copy(bt).addScaledVector(St,10.9*(G?1:ct*.2)),c.intensity=(Tt?4.7:.7786*Math.min(4400/Math.max(st*st,4),60))*(G?.668:1),c.color.copy(Tt?u:h);let _e=!Tt&&a.view!==1&&a.view!==8,we=Tt?4.7:.7786*Math.min(4400/Math.max(st*st,4),60);b.lighting.dir.copy(St),b.lighting.keyLight.value.set(c.color.r,c.color.g,c.color.b).multiplyScalar(we/4.7),b.lighting.starlight.value=_e?.9:1,b.lighting.diskWrap.value=_e?1:0,g.color.copy(_e?_:x),g.groundColor.copy(_e?v:m),g.intensity=_e?.8:1.34,p.intensity=_e?.3:.82;{let Me=r.profile==="ultra"?256:r.profile==="economy"?64:128;t.slow||!t.hdr?t.environment.clear():(t.environment.update(Tt?u:h,2.2,1,Me,(Tt?"sun":"disk")+Math.round(a.spin*200)),D.setFromUnitVectors(St,I),e.environmentRotation.setFromQuaternion(D),e.environmentIntensity=a.view===1||a.view===8?.12:1)}if(d.intensity=G?.084:0,f.intensity=G?.78:a.view===8?3.7:0,a.view===8&&f.position.copy(i.position).add(W(-1.6,2,-1.7).applyQuaternion(b.ship.quaternion)),G&&(d.position.copy(W(a.inRanger?-.86:0,1.083+vf(a.inRanger),a.inRanger?-.326:-27.38).applyQuaternion(a.inRanger?b.ship.quaternion:y.quaternion)).add(a.inRanger?b.ship.position:y.position),f.position.copy(i.position).add(W(.29,.674,.25).applyQuaternion(a.q))),a.entry){let Me=a.entry.heat;i.rotateX(.007*Math.sin(a.t*18)*Me),i.rotateZ(.012*Math.cos(a.t*15)*Me)}let Wn=zt();Math.abs(i.near-Wn)>1e-4&&(i.near=Wn,i.updateProjectionMatrix()),i.updateMatrixWorld(),H+=(-.057+a.omega.y*.44-H)*(1-Math.exp(-$*3.1));let Pn=a.docked||a.carrier?0:Dt.smoothstep(a.range,50,100);a.view>=4?b.body.rotation.set(0,0,0):b.body.rotation.set(Pn*(-.023+a.omega.x*.22),0,Pn*H),b.update(a.t,jc(a),a.carrier||a.docked||a.seal||a.fall||a.eva?null:a.omega,1,null,null,a.translation,a.carrier||a.docked||a.seal?0:a.range-15,a.liftPower,a.precision),G&&E.update(a),S(a),M(a,b.ship,y,i,b.ready());{let Me=a.fall>0&&a.lam>1.0005;if(Me){let Se=Math.min(a.lam,60),qn=1/Math.sqrt(Se),Fe=a.pos.clone().normalize(),bn=a.view===1?i.position:a.carrier?y.position:b.ship.position,un=Se-qn,Xn=[[qn+un*Fe.x*Fe.x,un*Fe.x*Fe.y,un*Fe.x*Fe.z],[un*Fe.y*Fe.x,qn+un*Fe.y*Fe.y,un*Fe.y*Fe.z],[un*Fe.z*Fe.x,un*Fe.z*Fe.y,qn+un*Fe.z*Fe.z]],ba=Xn.map(wa=>wa[0]*bn.x+wa[1]*bn.y+wa[2]*bn.z);et.set(Xn[0][0],Xn[0][1],Xn[0][2],bn.x-ba[0],Xn[1][0],Xn[1][1],Xn[1][2],bn.y-ba[1],Xn[2][0],Xn[2][1],Xn[2][2],bn.z-ba[2],0,0,0,1)}for(let Se of[y,b.ship,T.room])Me?(Se.matrixAutoUpdate=!1,Se.updateMatrix(),Se.matrix.premultiply(et),Se.matrixWorldNeedsUpdate=!0):Se.matrixAutoUpdate||(Se.matrixAutoUpdate=!0,Se.matrixWorldNeedsUpdate=!0)}let[vr,pi,_a,Ma]=a.sky(i.quaternion,nt?a.freePos.clone().divideScalar(jt):a.pos);A(a,i),P(e,i,a),a.sol&&(vr=110,Ma.copy(i.quaternion),a.scope>=0&&(b.ship.visible=!1,y.visible=!1)),w.visible=!a.sol&&!a.fall,w.material.colorWrite=a.r<ke(a.spin)+.36,w.scale.setScalar(jt*ke(a.spin)),a.fall?(y.visible=a.carrier,c.intensity*=Math.exp(-a.fall*.25),e.background=R,t.renderer.setRenderTarget(null),t.renderer.clear(),t.ships(),e.background=null):t.render(a.t,vr,pi,_a,Ma,a.sol?1:Dt.smoothstep(vr-ke(pi),0,1.5),!1,a.sol),n.style.opacity=String(1-Dt.smoothstep(a.spag,.97,1));for(let Me of n.parentNode.querySelectorAll("canvas[data-ready]"))Me!==n&&(Me.style.visibility=a.fall?"hidden":"");fd(a,i,s),b.ready()&&t.ready()&&wt("boot")&&wt("boot").remove()}let Ut=0,Nt=.017,mt=0,At=.95;function Jt($){let nt=Ut?($-Ut)/1e3:0,Rt=Math.min(.4,nt);Ut=$,_t.sync();let G=!!wt("boot")||o.state.panel&&o.state.panel!=="location";if(G)B(),o.poll(),wt("boot")&&(Ut=0);else{let ct=z(Rt),gt=(ct.x||ct.y||ct.z||ct.drive||ct.brake||ct.lift||ct.strafe)&&!a.walk&&!a.aboardWalk&&a.view!==3;if(a.auto&&!gt){let st=a.auto.type==="dive"?1:a.warp;(a.auto.curve||a.auto.legs||a.auto.type==="tour")&&nt>Rt&&a.sleep((nt-Rt)*st),ct.crewRate=1/st,Rt*=st}let Tt=Math.ceil(Rt*60),pt=a.walk;for(let st=0;st<Tt;st++)a.step(Rt/Tt,ct),pt&&!a.walk&&(pt=!1,B(),ct={crewRate:ct.crewRate});Tt&&_t.consume(),a.dead&&o.state.panel!=="end"&&o.show("end")}Rt=Math.min(.4,nt),qt(),s.update(a,a.walk?Math.sin(a.yaw)*.4:0),(!G||r.refresh||wt("boot"))&&(vt(Rt),r.refresh=!1),!G&&!t.slow&&(Nt+=.06*(Rt-Nt),$-mt>1600&&(mt=$,At=ht(At+(Nt>.025?-.09:Nt<.018?.06:0),.48,1),t.quality(At))),requestAnimationFrame(Jt)}document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",$=>{$.preventDefault(),o.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(Jt)}Zb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
