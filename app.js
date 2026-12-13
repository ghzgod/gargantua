(()=>{var qd=0,ou=1,Xd=2;var lu=1,Rl=2,ci=3,Ii=0,je=1,ke=2,Fi=0,Ms=1,Ls=2,cu=3,hu=4,Yd=5,ji=100,Zd=101,$d=102,jd=103,Qd=104,Jd=200,Kd=201,tp=202,ep=203,il=204,sl=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,Pl=0,Il=1,Ll=2,bs=3,Dl=4,Fl=5,Ul=6,kl=7,zl=0,up=1,fp=2,Ui=0,dp=1,pp=2,mp=3,gp=4,xp=5,yp=6,vp=7,Qh="attached",_p="detached",uu=300,Ds=301,Fs=302,Nl=303,Bl=304,Va=306,nn=1e3,$i=1001,rl=1002,_n=1003,Mp=1004;var Ga=1005;var Ve=1006,Ol=1007;var hi=1008;var Jn=1009,fu=1010,du=1011,Wr=1012,Vl=1013,ss=1014,Gn=1015,rs=1016,Gl=1017,Hl=1018,qr=1020,pu=35902,mu=35899,gu=1021,xu=1022,xn=1023,Ir=1026,Xr=1027,ui=1028,Wl=1029,Us=1030,ql=1031;var Xl=1033,Ha=33776,Wa=33777,qa=33778,Xa=33779,Yl=35840,Zl=35841,$l=35842,jl=35843,Ql=36196,Jl=37492,Kl=37496,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,yc=36284,vc=36285,_c=36286;var Sa=2300,al=2301,el=2302,Jh=2400,Kh=2401,tu=2402;var bp=3200,Sp=3201;var Mc=0,wp=1,ki="",Oe="srgb",Ss="srgb-linear",wa="linear",we="srgb";var _s=7680;var eu=519,Tp=512,Ap=513,Ep=514,yu=515,Cp=516,Rp=517,Pp=518,Ip=519,ol=35044,vu=35048;var Ya="300 es",jn=2e3,Ta=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,Ma=Math.PI/180,Lr=180/Math.PI;function oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function _u(n,t){return(n%t+t)%t}function lg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function cg(n,t,e){return n!==t?(e-n)/(t-n):0}function ba(n,t,e){return(1-e)*n+e*t}function hg(n,t,e,i){return ba(n,t,1-Math.exp(-e*i))}function ug(n,t=1){return t-Math.abs(_u(n,t*2)-t)}function fg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function dg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function pg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function mg(n,t){return n+Math.random()*(t-n)}function gg(n){return n*(.5-Math.random())}function xg(n){n!==void 0&&(hd=n);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yg(n){return n*Ma}function vg(n){return n*Lr}function _g(n){return(n&n-1)===0&&n!==0}function Mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),p=a((t-i)/2),u=r((i-t)/2),d=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*d,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*d,o*l);break;case"ZYZ":n.set(c*d,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Ma,RAD2DEG:Lr,generateUUID:oi,clamp:he,euclideanModulo:_u,mapLinear:lg,inverseLerp:cg,lerp:ba,damp:hg,pingpong:ug,smoothstep:fg,smootherstep:dg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:xg,degToRad:yg,radToDeg:vg,isPowerOfTwo:_g,ceilPowerOfTwo:Mg,floorPowerOfTwo:bg,setQuaternionFromProperEuler:Sg,normalize:Se,denormalize:$n},Xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=d,t[e+3]=m;return}if(f!==m||c!==p||l!==u||h!==d){let x=1-o,g=c*p+l*u+h*d+f*m,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let E=Math.sqrt(v),T=Math.atan2(E,g*_);x=Math.sin(x*T)/E,o=Math.sin(o*T)/E}let M=o*_;if(c=c*x+p*M,l=l*x+u*M,h=h*x+d*M,f=f*x+m*M,x===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+c*u-l*p,t[e+1]=c*d+h*p+l*f-o*u,t[e+2]=l*d+h*u+o*p-c*f,t[e+3]=h*d-o*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),p=c(i/2),u=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"YZX":this._x=p*h*f+l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f-p*u*d;break;case"XZY":this._x=p*h*f-l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f+p*u*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new V,ud=new ae,ee=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],_=s[1],v=s[4],M=s[7],E=s[2],T=s[5],y=s[8];return r[0]=a*m+o*_+c*E,r[3]=a*x+o*v+c*T,r[6]=a*g+o*M+c*y,r[1]=l*m+h*_+f*E,r[4]=l*x+h*v+f*T,r[7]=l*g+h*M+f*y,r[2]=p*m+u*_+d*E,r[5]=p*x+u*v+d*T,r[8]=p*g+u*M+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new ee;function Mu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lp(){let n=Dr("canvas");return n.style.display="block",n}var fd={};function Fr(n){n in fd||(fd[n]=!0,console.warn(n))}function Dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:we,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var ve=wg();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Dr("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tg=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ag=0,Th=new V,cn=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=Ve,a=hi,o=xn,c=Jn,l=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=oi(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=uu;cn.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],d=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(u+1)/2,E=(g+1)/2,T=(h+p)/4,y=(f+m)/4,A=(d+x)/4;return v>M&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=y/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-d)*(x-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(x-d)/_,this.y=(f-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new cn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Aa=class extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),Po.subVectors(this.max,ua),dr.subVectors(t.a,ua),pr.subVectors(t.b,ua),mr.subVectors(t.c,ua),Hi.subVectors(pr,dr),Wi.subVectors(mr,pr),gs.subVectors(dr,mr);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-gs.z,gs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,gs.z,0,-gs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-gs.y,gs.x,0];return!Ah(e,dr,pr,mr,Po)||(e=[1,0,0,0,1,0,0,0,1],!Ah(e,dr,pr,mr,Po))?!1:(Io.crossVectors(Hi,Wi),e=[Io.x,Io.y,Io.z],Ah(e,dr,pr,mr,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new V,new V,new V,new V,new V,new V,new V,new V],Xn=new V,Ro=new Cn,dr=new V,pr=new V,mr=new V,Hi=new V,Wi=new V,gs=new V,ua=new V,Po=new V,Io=new V,xs=new V;function Ah(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Eg=new Cn,fa=new V,Eh=new V,Rn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Eg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(Eh)),this.expandByPoint(fa.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ti=new V,Ch=new V,Lo=new V,qi=new V,Rh=new V,Do=new V,Ph=new V,ws=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ch.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lo),o=qi.dot(this.direction),c=-qi.dot(Lo),l=qi.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*c-o,p=a*o-c,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=d?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(Lo,p),u}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){Rh.subVectors(e,t),Do.subVectors(i,t),Ph.crossVectors(Rh,Do);let a=this.direction.dot(Ph),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,t);let c=o*this.direction.dot(Do.crossVectors(qi,Do));if(c<0)return null;let l=o*this.direction.dot(Rh.cross(qi));if(l<0||c+l>a)return null;let h=-o*qi.dot(Ph);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+d*l,e[5]=p-m*l,e[9]=-o*c,e[2]=m-p*l,e[6]=d+u*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p+m*o,e[4]=d*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=m+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p-m*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=d*l-u,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=u*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cg,t,Rg)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(i,An),Xi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(i,An)),Xi.normalize(),Fo.crossVectors(An,Xi),s[0]=Xi.x,s[4]=Fo.x,s[8]=An.x,s[1]=Xi.y,s[5]=Fo.y,s[9]=An.y,s[2]=Xi.z,s[6]=Fo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],_=i[3],v=i[7],M=i[11],E=i[15],T=s[0],y=s[4],A=s[8],w=s[12],S=s[1],b=s[5],C=s[9],I=s[13],D=s[2],N=s[6],F=s[10],P=s[14],k=s[3],O=s[7],z=s[11],j=s[15];return r[0]=a*T+o*S+c*D+l*k,r[4]=a*y+o*b+c*N+l*O,r[8]=a*A+o*C+c*F+l*z,r[12]=a*w+o*I+c*P+l*j,r[1]=h*T+f*S+p*D+u*k,r[5]=h*y+f*b+p*N+u*O,r[9]=h*A+f*C+p*F+u*z,r[13]=h*w+f*I+p*P+u*j,r[2]=d*T+m*S+x*D+g*k,r[6]=d*y+m*b+x*N+g*O,r[10]=d*A+m*C+x*F+g*z,r[14]=d*w+m*I+x*P+g*j,r[3]=_*T+v*S+M*D+E*k,r[7]=_*y+v*b+M*N+E*O,r[11]=_*A+v*C+M*F+E*z,r[15]=_*w+v*I+M*P+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15];return d*(+r*c*f-s*l*f-r*o*p+i*l*p+s*o*u-i*c*u)+m*(+e*c*u-e*l*p+r*a*p-s*a*u+s*l*h-r*c*h)+x*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+g*(-s*o*h-e*c*f+e*o*p+s*a*f-i*a*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],_=f*x*l-m*p*l+m*c*u-o*x*u-f*c*g+o*p*g,v=d*p*l-h*x*l-d*c*u+a*x*u+h*c*g-a*p*g,M=h*m*l-d*f*l+d*o*u-a*m*u-h*o*g+a*f*g,E=d*f*c-h*m*c-d*o*p+a*m*p+h*o*x-a*f*x,T=e*_+i*v+s*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/T;return t[0]=_*y,t[1]=(m*p*r-f*x*r-m*s*u+i*x*u+f*s*g-i*p*g)*y,t[2]=(o*x*r-m*c*r+m*s*l-i*x*l-o*s*g+i*c*g)*y,t[3]=(f*c*r-o*p*r-f*s*l+i*p*l+o*s*u-i*c*u)*y,t[4]=v*y,t[5]=(h*x*r-d*p*r+d*s*u-e*x*u-h*s*g+e*p*g)*y,t[6]=(d*c*r-a*x*r-d*s*l+e*x*l+a*s*g-e*c*g)*y,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*u+e*c*u)*y,t[8]=M*y,t[9]=(d*f*r-h*m*r-d*i*u+e*m*u+h*i*g-e*f*g)*y,t[10]=(a*m*r-d*o*r+d*i*l-e*m*l-a*i*g+e*o*g)*y,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*y,t[12]=E*y,t[13]=(h*m*s-d*f*s+d*i*p-e*m*p-h*i*x+e*f*x)*y,t[14]=(d*o*s-a*m*s-d*i*c+e*m*c+a*i*x-e*o*x)*y,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*p+e*o*p)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,_=c*l,v=c*h,M=c*f,E=i.x,T=i.y,y=i.z;return s[0]=(1-(m+g))*E,s[1]=(u+M)*E,s[2]=(d-v)*E,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(p+g))*T,s[6]=(x+_)*T,s[7]=0,s[8]=(d+v)*y,s[9]=(x-_)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),o=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let l=1/r,h=1/a,f=1/o;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===jn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ta)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===jn)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===Ta)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new V,Yn=new qt,Cg=new V(0,0,0),Rg=new V(1,1,1),Xi=new V,Fo=new V,An=new V,md=new qt,gd=new ae,le=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};le.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pg=0,xd=new V,xr=new ae,Ai=new qt,Uo=new V,da=new V,Ig=new V,Lg=new ae,yd=new V(1,0,0),vd=new V(0,1,0),_d=new V(0,0,1),Md={type:"added"},Dg={type:"removed"},yr={type:"childadded",child:null},Ih={type:"childremoved",child:null},He=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new le,i=new ae,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new ee}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(da,Uo,this.up):Ai.lookAt(Uo,da,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ai),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,Ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};He.DEFAULT_UP=new V(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new V,Ei=new V,Lh=new V,Ci=new V,vr=new V,_r=new V,bd=new V,Dh=new V,Fh=new V,Uh=new V,kh=new pe,zh=new pe,Nh=new pe,Ri=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Ei.subVectors(i,e),Lh.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ei),c=Zn.dot(Lh),l=Ei.dot(Ei),h=Ei.dot(Lh),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*c-o*h)*p,d=(a*h-o*c)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return kh.setScalar(0),zh.setScalar(0),Nh.setScalar(0),kh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,i),Nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kh,r.x),a.addScaledVector(zh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Ei.subVectors(t,e),Zn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,i),_r.subVectors(r,i),Dh.subVectors(t,i);let c=vr.dot(Dh),l=_r.dot(Dh);if(c<=0&&l<=0)return e.copy(i);Fh.subVectors(t,s);let h=vr.dot(Fh),f=_r.dot(Fh);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(vr,a);Uh.subVectors(t,r);let u=vr.dot(Uh),d=_r.dot(Uh);if(d>=0&&u<=d)return e.copy(r);let m=u*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(_r,o);let x=h*d-u*f;if(x<=0&&f-h>=0&&u-d>=0)return bd.subVectors(r,s),o=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(bd,o);let g=1/(x+m+p);return a=m*g,o=p*g,e.copy(i).addScaledVector(vr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=_u(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bh(a,r,t+1/3),this.g=Bh(a,r,t),this.b=Bh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ve.workingToColorSpace(on.copy(this),t),Math.round(he(on.r*255,0,255))*65536+Math.round(he(on.g*255,0,255))*256+Math.round(he(on.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Oe){ve.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ko);let i=ba(Yi.h,ko.h,e),s=ba(Yi.s,ko.s,e),r=ba(Yi.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Zt;Zt.NAMES=Fp;var Fg=0,Qn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ms,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new V,zo=new Xt,Ug=0,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}};var Ts=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ea=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},kg=0,Bn=new qt,Oh=new He,Mr=new V,En=new Cn,pa=new Cn,en=new V,Me=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?Ea:Ts)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(En.min,pa.min),En.expandByPoint(en),en.addVectors(En.max,pa.max),En.expandByPoint(en)):(En.expandByPoint(pa.min),En.expandByPoint(pa.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(t,l),en.add(Mr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new V,c[A]=new V;let l=new V,h=new V,f=new V,p=new Xt,u=new Xt,d=new Xt,m=new V,x=new V;function g(A,w,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,A),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(p),d.sub(p);let b=1/(u.x*d.y-d.x*u.y);isFinite(b)&&(m.copy(h).multiplyScalar(d.y).addScaledVector(f,-u.y).multiplyScalar(b),x.copy(f).multiplyScalar(u.x).addScaledVector(h,-d.x).multiplyScalar(b),o[A].add(m),o[w].add(m),o[S].add(m),c[A].add(x),c[w].add(x),c[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,w=_.length;A<w;++A){let S=_[A],b=S.start,C=S.count;for(let I=b,D=b+C;I<D;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new V,M=new V,E=new V,T=new V;function y(A){E.fromBufferAttribute(s,A),T.copy(E);let w=o[A];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),M.crossVectors(T,w);let b=M.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,b)}for(let A=0,w=_.length;A<w;++A){let S=_[A],b=S.start,C=S.count;for(let I=b,D=b+C;I<D;I+=3)y(t.getX(I+0)),y(t.getX(I+1)),y(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,d),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,p=new l.constructor(c.length*h),u=0,d=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*h;for(let g=0;g<h;g++)p[d++]=l[u++]}return new Ie(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sd=new qt,ys=new ws,No=new Rn,wd=new V,Bo=new V,Oo=new V,Vo=new V,Vh=new V,Go=new V,Td=new V,Ho=new V,ne=class extends He{constructor(t=new Me,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Vh.fromBufferAttribute(f,t),a?Go.addScaledVector(Vh,h):Go.addScaledVector(Vh.sub(e),h))}e.add(Go)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(No.containsPoint(ys.origin)===!1&&(ys.intersectSphere(No,wd)===null||ys.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(Sd.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Sd),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,E=v;M<E;M+=3){let T=o.getX(M),y=o.getX(M+1),A=o.getX(M+2);s=Wo(this,g,t,i,l,h,f,T,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=Wo(this,a,t,i,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,E=v;M<E;M+=3){let T=M,y=M+1,A=M+2;s=Wo(this,g,t,i,l,h,f,T,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=x,v=x+1,M=x+2;s=Wo(this,a,t,i,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function zg(n,t,e,i,s,r,a,o){let c;if(t.side===je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ii,o),c===null)return null;Ho.copy(o),Ho.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:n}}function Wo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Bo),n.getVertexPosition(c,Oo),n.getVertexPosition(l,Vo);let h=zg(n,t,e,i,Bo,Oo,Vo,Td);if(h){let f=new V;Ri.getBarycoord(Td,Bo,Oo,Vo,f),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,c,l,f,new Xt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,c,l,f,new Xt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,c,l,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new V,materialIndex:0};Ri.getNormal(Bo,Oo,Vo,p.normal),h.face=p,h.barycoord=f}return h}var hn=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function d(m,x,g,_,v,M,E,T,y,A,w){let S=M/y,b=E/A,C=M/2,I=E/2,D=T/2,N=y+1,F=A+1,P=0,k=0,O=new V;for(let z=0;z<F;z++){let j=z*b-I;for(let ft=0;ft<N;ft++){let Dt=ft*S-C;O[m]=Dt*_,O[x]=j*v,O[g]=D,l.push(O.x,O.y,O.z),O[m]=0,O[x]=0,O[g]=T>0?1:-1,h.push(O.x,O.y,O.z),f.push(ft/y),f.push(1-z/A),P+=1}}for(let z=0;z<A;z++)for(let j=0;j<y;j++){let ft=p+j+N*z,Dt=p+j+N*(z+1),Vt=p+(j+1)+N*(z+1),it=p+(j+1)+N*z;c.push(ft,Dt,it),c.push(Dt,Vt,it),k+=6}o.addGroup(u,k,w),u+=k,p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=ks(n[e]);for(let s in i)t[s]=i[s]}return t}function Ng(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Up={clone:ks,merge:dn},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ca=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new V,Ad=new Xt,Ed=new Xt,sn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Ed),e.subVectors(Ed,Ad)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Sr=1,ul=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new sn(br,Sr,t,e);r.layers=this.layers,this.add(r);let a=new sn(br,Sr,t,e);a.layers=this.layers,this.add(a);let o=new sn(br,Sr,t,e);o.layers=this.layers,this.add(o);let c=new sn(br,Sr,t,e);c.layers=this.layers,this.add(c);let l=new sn(br,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ra=class extends cn{constructor(t=[],e=Ds,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Fi});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=Ve),new ul(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ln=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;l.inputState.pinching&&p>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var As=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new le,this.environmentIntensity=1,this.environmentRotation=new le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Es=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new V,Qi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nr=class extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,ma=new V,Tr=new V,Ar=new V,Er=new Xt,ga=new Xt,kp=new qt,qo=new V,xa=new V,Xo=new V,Cd=new Xt,Gh=new Xt,Rd=new Xt,Pa=class extends He{constructor(t=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Es(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Qi(i,3,0,!1)),wr.setAttribute("uv",new Qi(i,2,3,!1))}this.geometry=wr,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Yo(qo.set(-.5,-.5,0),Ar,a,Tr,s,r),Yo(xa.set(.5,-.5,0),Ar,a,Tr,s,r),Yo(Xo.set(.5,.5,0),Ar,a,Tr,s,r),Cd.set(0,0),Gh.set(1,0),Rd.set(1,1);let o=t.ray.intersectTriangle(qo,xa,Xo,!1,ma);if(o===null&&(Yo(xa.set(-.5,.5,0),Ar,a,Tr,s,r),Gh.set(0,1),o=t.ray.intersectTriangle(qo,Xo,xa,!1,ma),o===null))return;let c=t.ray.origin.distanceTo(ma);c<t.near||c>t.far||e.push({distance:c,point:ma.clone(),uv:Ri.getInterpolation(ma,qo,xa,Xo,Cd,Gh,Rd,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yo(n,t,e,i,s,r){Er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ga.x=r*Er.x-s*Er.y,ga.y=s*Er.x+r*Er.y):ga.copy(Er),n.copy(t),n.x+=ga.x,n.y+=ga.y,n.applyMatrix4(kp)}var Pd=new V,Id=new pe,Ld=new pe,Gg=new V,Dd=new qt,Zo=new V,Hh=new Rn,Fd=new qt,Wh=new ws,Ia=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Zo),this.boundingSphere.expandByPoint(Zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),t.ray.intersectsSphere(Hh)!==!1&&(Fd.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(Fd),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Id.fromBufferAttribute(s.attributes.skinIndex,t),Ld.fromBufferAttribute(s.attributes.skinWeight,t),Pd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ld.getComponent(r);if(a!==0){let o=Id.getComponent(r);Dd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Gg.copy(Pd).applyMatrix4(Dd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Br=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},un=class extends cn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=_n,h=_n,f,p){super(null,a,o,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ud=new qt,Hg=new qt,La=class n{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hg;Ud.multiplyMatrices(o,e[r]),Ud.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new un(e,t,t,xn,Gn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Br),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Or=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new qt,kd=new qt,$o=[],zd=new Cn,Wg=new qt,ya=new ne,va=new Rn,Cs=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),zd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(zd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),va.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),kd.multiplyMatrices(i,Cr),ya.matrixWorld=kd,ya.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let c=$o[a];c.instanceId=r,c.object=this,e.push(c)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(s*this.count),s,this.count,ui,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qh=new V,qg=new V,Xg=new ee,ai=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=qh.subVectors(i,e).cross(qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(qh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xg.getNormalMatrix(t),s=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Rn,Yg=new Xt(.5,.5),jo=new V,Vr=class{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],_=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,u-h,g-d,E-_).normalize(),s[1].setComponents(l+a,u+h,g+d,E+_).normalize(),s[2].setComponents(l+o,u+f,g+m,E+v).normalize(),s[3].setComponents(l-o,u-f,g-m,E-v).normalize(),i)s[4].setComponents(c,p,x,M).normalize(),s[5].setComponents(l-c,u-p,g-x,E-M).normalize();else if(s[4].setComponents(l-c,u-p,g-x,E-M).normalize(),e===jn)s[5].setComponents(l+c,u+p,g+x,E+M).normalize();else if(e===Ta)s[5].setComponents(c,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Yg.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dl=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new qt,nu=new ws,Qo=new Rn,Jo=new V,Ji=class extends He{constructor(t=new Me,e=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Nd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(Nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let d=p,m=u;d<m;d++){let x=l.getX(d);Jo.fromBufferAttribute(f,x),Bd(Jo,x,c,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,m=u;d<m;d++)Jo.fromBufferAttribute(f,d),Bd(Jo,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bd(n,t,e,i,s,r,a){let o=nu.distanceSqToPoint(n);if(o<e){let c=new V;nu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vn=class extends cn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Da=class extends cn{constructor(t,e,i=ss,s,r,a,o=_n,c=_n,l,h=Ir,f=1){if(h!==Ir&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fa=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ki=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],x=i/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(u,2));function _(){let M=new V,E=new V,T=0,y=(e-t)/i;for(let A=0;A<=r;A++){let w=[],S=A/r,b=S*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,D=I*c+o,N=Math.sin(D),F=Math.cos(D);E.x=b*N,E.y=-S*i+x,E.z=b*F,f.push(E.x,E.y,E.z),M.set(N,y,F).normalize(),p.push(M.x,M.y,M.z),u.push(I,1-S),w.push(d++)}m.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let S=m[w][A],b=m[w+1][A],C=m[w+1][A+1],I=m[w][A+1];(t>0||w!==0)&&(h.push(S,b,I),T+=3),(e>0||w!==r-1)&&(h.push(b,C,I),T+=3)}l.addGroup(g,T,0),g+=T}function v(M){let E=d,T=new Xt,y=new V,A=0,w=M===!0?t:e,S=M===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,x*S,0),p.push(0,S,0),u.push(.5,.5),d++;let b=d;for(let C=0;C<=s;C++){let D=C/s*c+o,N=Math.cos(D),F=Math.sin(D);y.x=w*F,y.y=x*S,y.z=w*N,f.push(y.x,y.y,y.z),p.push(0,S,0),T.x=N*.5+.5,T.y=F*.5*S+.5,u.push(T.x,T.y),d++}for(let C=0;C<s;C++){let I=E+C,D=b+C;M===!0?h.push(D,D+1,I):h.push(D+1,D,I),A+=3}l.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new V,M=new V,E=new V;for(let T=0;T<e.length;T+=3)u(e[T+0],v),u(e[T+1],M),u(e[T+2],E),c(v,M,E,_)}function c(_,v,M,E){let T=E+1,y=[];for(let A=0;A<=T;A++){y[A]=[];let w=_.clone().lerp(M,A/T),S=v.clone().lerp(M,A/T),b=T-A;for(let C=0;C<=b;C++)C===0&&A===T?y[A][C]=w:y[A][C]=w.clone().lerp(S,C/b)}for(let A=0;A<T;A++)for(let w=0;w<2*(T-A)-1;w++){let S=Math.floor(w/2);w%2===0?(p(y[A][S+1]),p(y[A+1][S]),p(y[A][S])):(p(y[A][S+1]),p(y[A+1][S+1]),p(y[A+1][S]))}}function l(_){let v=new V;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new V;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=x(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(M,1-E)}d(),f()}function f(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],E=a[_+4],T=Math.max(v,M,E),y=Math.min(v,M,E);T>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function d(){let _=new V,v=new V,M=new V,E=new V,T=new Xt,y=new Xt,A=new Xt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),T.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),E.copy(_).add(v).add(M).divideScalar(3);let b=x(E);m(T,S+0,_,b),m(y,S+2,v,b),m(A,S+4,M,b)}}function m(_,v,M,E){E<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ua=class n extends pl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ml=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Xt:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,c=new qt;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(he(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Su(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ko=new V,Xh=new Su,Yh=new Su,Zh=new Su,Rs=class extends ml{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ko.subVectors(s[0],s[1]).add(s[0]),l=Ko);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),x<1e-4&&(x=m),Xh.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,d,m,x),Yh.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,d,m,x),Zh.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,d,m,x)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Yh.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Zh.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Xh.calc(c),Yh.calc(c),Zh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var fn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,p=e/c,u=[],d=[],m=[],x=[];for(let g=0;g<h;g++){let _=g*p-a;for(let v=0;v<l;v++){let M=v*f-r;d.push(M,-_,0),m.push(0,0,1),x.push(v/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let v=_+l*g,M=_+l*(g+1),E=_+1+l*(g+1),T=_+1+l*g;u.push(v,M,T),u.push(M,E,T)}this.setIndex(u),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ka=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,p=(e-t)/s,u=new V,d=new Xt;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let g=r+x/i*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let m=0;m<s;m++){let x=m*(i+1);for(let g=0;g<i;g++){let _=g+x,v=_,M=_+i+1,E=_+i+2,T=_+1;o.push(v,M,T),o.push(M,E,T)}}this.setIndex(o),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new V,p=new V,u=[],d=[],m=[],x=[];for(let g=0;g<=i;g++){let _=[],v=g/i,M=0;g===0&&a===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let T=E/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),x.push(T+M,1-v),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let v=h[g][_+1],M=h[g][_],E=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&u.push(v,M,T),(g!==i-1||c<Math.PI)&&u.push(M,E,T)}this.setIndex(u),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var za=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new V,f=new V,p=new V;for(let u=0;u<=i;u++)for(let d=0;d<=s;d++){let m=d/s*r,x=u/i*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(m),f.y=(t+e*Math.cos(x))*Math.sin(m),f.z=e*Math.sin(x),o.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(d/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let d=1;d<=s;d++){let m=(s+1)*u+d-1,x=(s+1)*(u-1)+d-1,g=(s+1)*(u-1)+d,_=(s+1)*u+d;a.push(m,x,_),a.push(x,g,_)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bn=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends Qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Zt(16777215),this.specular=new Zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gl=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,o=2*e-i;break;case tu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,c=2*i-e;break;case tu:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),m=d*d,x=m*d,g=-p*x+2*p*m-p*d,_=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*d+1,v=(-1-u)*x+(1.5+u)*m+.5*d,M=u*x-u*m;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[l+E]+v*a[c+E]+M*a[f+E];return r}},vl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[c+p]*h;return r}},_l=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tl(e,this.TimeBufferType),this.values=tl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:tl(t.times,Array),values:tl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Zg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=al;var ts=class extends Pn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Sa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="color";var bl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";var Sl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ae.slerpFlat(r,0,a,l-o,a,l,c);return r}},Na=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Pn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Sa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="vector";var nl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Tl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],d=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zp=new Tl,Gr=class{constructor(t){this.manager=t!==void 0?t:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Al=class extends Gr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=nl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Rr.get(a);f===void 0&&(f=[],Rr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Dr("img");function c(){h(),e&&e(this);let f=Rr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),nl.remove(`image:${t}`);let p=Rr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var li=class extends Gr{constructor(t){super(t)}load(t,e,i,s){let r=new cn,a=new Al(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Hr=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Is=class extends Hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$h=new qt,Od=new V,Vd=new V,El=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gd=new qt,_a=new V,jh=new V,iu=class extends El{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_a.setFromMatrixPosition(t.matrixWorld),i.position.copy(_a),jh.copy(i.position),jh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(jh),i.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd,i.coordinateSystem,i.reversedDepth)}},ns=class extends Hr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ba=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends El{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wu="\\[\\]\\.:\\/",$g=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",jg="[^"+wu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Jg=/(WCOD+)?/.source.replace("WCOD",jg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),ex=new RegExp("^"+Qg+Jg+Kg+tx+"$"),nx=["material","materials","bones","map"],ru=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($g,"")}static parseTrackName(t){let e=ex.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=ru;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var Hd=new qt,Oa=class{constructor(t,e,i=0,s=1/0){this.ray=new ws(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(t,e=!0,i=[]){return au(t,this,i,e),i.sort(Wd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,i,e);return i.sort(Wd),i}};function Wd(n,t){return n.distance-t.distance}function au(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)au(r[a],t,e,!0)}}function Au(n,t,e,i){let s=ix(i);switch(e){case gu:return n*t;case ui:return n*t/s.components*s.byteLength;case Wl:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case xu:return n*t*3/s.components*s.byteLength;case xn:return n*t*4/s.components*s.byteLength;case Xl:return n*t*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:case jl:return Math.max(n,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(n){switch(n){case Jn:case fu:return{byteLength:1,components:1};case Wr:case du:case rs:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case ss:case Vl:case Gn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function om(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function lx(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],m=f[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let m=f[u];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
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
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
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
#endif`,oy=`struct PhysicalMaterial {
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
}`,ly=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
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
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yy=`float getShadowMask() {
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Fv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:yx,begin_vertex:vx,beginnormal_vertex:_x,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Ex,color_fragment:Cx,color_pars_fragment:Rx,color_pars_vertex:Px,color_vertex:Ix,common:Lx,cube_uv_reflection_fragment:Dx,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ux,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Nx,colorspace_fragment:Bx,colorspace_pars_fragment:Ox,envmap_fragment:Vx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Hx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:ey,envmap_vertex:qx,fog_vertex:Xx,fog_pars_vertex:Yx,fog_fragment:Zx,fog_pars_fragment:$x,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:Kx,lights_pars_begin:ty,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:oy,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:vy,metalnessmap_pars_fragment:_y,morphinstance_vertex:My,morphcolor_vertex:by,morphnormal_vertex:Sy,morphtarget_pars_vertex:wy,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ey,normal_pars_fragment:Cy,normal_pars_vertex:Ry,normal_vertex:Py,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:Uy,opaque_fragment:ky,packing:zy,premultiplied_alpha_fragment:Ny,project_vertex:By,dithering_fragment:Oy,dithering_pars_fragment:Vy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:qy,shadowmap_vertex:Xy,shadowmask_pars_fragment:Yy,skinbase_vertex:Zy,skinning_pars_vertex:$y,skinning_vertex:jy,skinnormal_vertex:Qy,specularmap_fragment:Jy,specularmap_pars_fragment:Ky,tonemapping_fragment:tv,tonemapping_pars_fragment:ev,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:av,worldpos_vertex:ov,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distanceRGBA_vert:gv,distanceRGBA_frag:xv,equirect_vert:yv,equirect_frag:vv,linedashed_vert:_v,linedashed_frag:Mv,meshbasic_vert:bv,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Ev,meshnormal_vert:Cv,meshnormal_frag:Rv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Fv,meshtoon_frag:Uv,points_vert:kv,points_frag:zv,shadow_vert:Nv,shadow_frag:Bv,sprite_vert:Ov,sprite_frag:Vv},Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},fi={basic:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:dn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:dn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:dn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:dn([Mt.points,Mt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:dn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:dn([Mt.common,Mt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:dn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:dn([Mt.sprite,Mt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:dn([Mt.common,Mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:dn([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};fi.physical={uniforms:dn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var bc={r:0,b:0,g:0},zs=new le,Gv=new qt;function Hv(n,t,e,i,s,r,a){let o=new Zt(0),c=r===!0?0:1,l,h,f=null,p=0,u=null;function d(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function m(v){let M=!1,E=d(v);E===null?g(o,c):E&&E.isColor&&(g(E,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){let E=d(M);E&&(E.isCubeTexture||E.mapping===Va)?(h===void 0&&(h=new ne(new hn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ks(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zs.copy(M.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(zs)),h.material.toneMapped=ve.getTransfer(E.colorSpace)!==we,(f!==E||p!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ne(new fn(2,2),new Ce({name:"BackgroundMaterial",uniforms:ks(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(E.colorSpace)!==we,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||p!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(bc,bu(n)),i.buffers.color.setClear(bc.r,bc.g,bc.b,M,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(o,c)},render:m,addToRenderList:x,dispose:_}}function Wv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(S,b,C,I,D){let N=!1,F=f(I,C,b);r!==F&&(r=F,l(r.object)),N=u(S,I,C,D),N&&d(S,I,C,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(S,b,C,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,b,C){let I=C.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let N=D[b.id];N===void 0&&(N={},D[b.id]=N);let F=N[I];return F===void 0&&(F=p(c()),N[I]=F),F}function p(S){let b=[],C=[],I=[];for(let D=0;D<e;D++)b[D]=0,C[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:I,object:S,attributes:{},index:null}}function u(S,b,C,I){let D=r.attributes,N=b.attributes,F=0,P=C.getAttributes();for(let k in P)if(P[k].location>=0){let z=D[k],j=N[k];if(j===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),z===void 0||z.attribute!==j||j&&z.data!==j.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function d(S,b,C,I){let D={},N=b.attributes,F=0,P=C.getAttributes();for(let k in P)if(P[k].location>=0){let z=N[k];z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));let j={};j.attribute=z,z&&z.data&&(j.data=z.data),D[k]=j,F++}r.attributes=D,r.attributesNum=F,r.index=I}function m(){let S=r.newAttributes;for(let b=0,C=S.length;b<C;b++)S[b]=0}function x(S){g(S,0)}function g(S,b){let C=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;C[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),D[S]!==b&&(n.vertexAttribDivisor(S,b),D[S]=b)}function _(){let S=r.newAttributes,b=r.enabledAttributes;for(let C=0,I=b.length;C<I;C++)b[C]!==S[C]&&(n.disableVertexAttribArray(C),b[C]=0)}function v(S,b,C,I,D,N,F){F===!0?n.vertexAttribIPointer(S,b,C,D,N):n.vertexAttribPointer(S,b,C,I,D,N)}function M(S,b,C,I){m();let D=I.attributes,N=C.getAttributes(),F=b.defaultAttributeValues;for(let P in N){let k=N[P];if(k.location>=0){let O=D[P];if(O===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let z=O.normalized,j=O.itemSize,ft=t.get(O);if(ft===void 0)continue;let Dt=ft.buffer,Vt=ft.type,it=ft.bytesPerElement,W=Vt===n.INT||Vt===n.UNSIGNED_INT||O.gpuType===Vl;if(O.isInterleavedBufferAttribute){let Z=O.data,nt=Z.stride,lt=O.offset;if(Z.isInstancedInterleavedBuffer){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,Z.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let dt=0;dt<k.locationSize;dt++)x(k.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let dt=0;dt<k.locationSize;dt++)v(k.location+dt,j/k.locationSize,Vt,z,nt*it,(lt+j/k.locationSize*dt)*it,W)}else{if(O.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)g(k.location+Z,O.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Z=0;Z<k.locationSize;Z++)x(k.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Z=0;Z<k.locationSize;Z++)v(k.location+Z,j/k.locationSize,Vt,z,j*it,j/k.locationSize*Z*it,W)}}else if(F!==void 0){let z=F[P];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(k.location,z);break;case 3:n.vertexAttrib3fv(k.location,z);break;case 4:n.vertexAttrib4fv(k.location,z);break;default:n.vertexAttrib1fv(k.location,z)}}}}_()}function E(){A();for(let S in i){let b=i[S];for(let C in b){let I=b[C];for(let D in I)h(I[D].object),delete I[D];delete b[C]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let b=i[S.id];for(let C in b){let I=b[C];for(let D in I)h(I[D].object),delete I[D];delete b[C]}delete i[S.id]}function y(S){for(let b in i){let C=i[b];if(C[S.id]===void 0)continue;let I=C[S.id];for(let D in I)h(I[D].object),delete I[D];delete C[S.id]}}function A(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function qv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<l.length;d++)a(l[d],h[d],p[d]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m]*p[m];e.update(d,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Xv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==xn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Jn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Gn&&!A)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=d>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:E,maxSamples:T}}function Yv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ai,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!s||d===null||d.length===0||r&&!x)r?h(null):l();else{let _=r?0:i,v=_*4,M=g.clippingState||null;c.value=M,M=h(d,p,v,u);for(let E=0;E!==v;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=c.value,d!==!0||x===null){let g=u+m*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let v=0,M=u;v!==m;++v,M+=4)a.copy(f[v]).applyMatrix4(_,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function Zv(n){let t=new WeakMap;function e(a,o){return o===Nl?a.mapping=Ds:o===Bl&&(a.mapping=Fs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Nl||o===Bl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new fl(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zr=4,Np=[.125,.215,.35,.446,.526,.582],Os=20,Eu=new Ba,Bp=new Zt,Cu=null,Ru=0,Pu=0,Iu=!1,Bs=(1+Math.sqrt(5))/2,Yr=1/Bs,Op=[new V(-Bs,Yr,0),new V(Bs,Yr,0),new V(-Yr,0,Bs),new V(Yr,0,Bs),new V(0,Bs,-Yr),new V(0,Bs,Yr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],$v=new V,Tc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=$v}=r;Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cu,Ru,Pu),this._renderer.xr.enabled=Iu,t.scissorTest=!1,Sc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:rs,format:xn,colorSpace:Ss,depthBuffer:!1},s=Vp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jv(r)),this._blurMaterial=Qv(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,Eu)}_sceneToCubeUV(t,e,i,s,r){let c=new sn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(Bp),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new rn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),x=new ne(new hn,m),g=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,g=!0):(m.color.copy(Bp),g=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):M===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Sc(s,M*E,v>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(x,c),f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Sc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Eu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Op[(s-r-1)%Op.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ne(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Os-1),m=r/d,x=isFinite(r)?1+Math.floor(h*m):Os;x>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Os}`);let g=[],_=0;for(let y=0;y<Os;++y){let A=y/m,w=Math.exp(-A*A/2);g.push(w),y===0?_+=w:y<x&&(_+=2*w)}for(let y=0;y<g.length;y++)g[y]=g[y]/_;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=d,p.mipInt.value=v-i;let M=this._sizeLods[s],E=3*M*(s>v-Zr?s-v+Zr:0),T=4*(this._cubeSize-M);Sc(e,E,T,3*M,2*M),c.setRenderTarget(e),c.render(f,Eu)}};function jv(n){let t=[],e=[],i=[],s=n,r=n-Zr+1+Np.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Zr?c=Np[a-n+Zr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,d=6,m=3,x=2,g=1,_=new Float32Array(m*d*u),v=new Float32Array(x*d*u),M=new Float32Array(g*d*u);for(let T=0;T<u;T++){let y=T%3*2/3-1,A=T>2?0:-1,w=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];_.set(w,m*d*T),v.set(p,x*d*T);let S=[T,T,T,T,T,T];M.set(S,g*d*T)}let E=new Me;E.setAttribute("position",new Ie(_,m)),E.setAttribute("uv",new Ie(v,x)),E.setAttribute("faceIndex",new Ie(M,g)),t.push(E),s>Zr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vp(n,t,e){let i=new On(n,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qv(n,t,e){let i=new Float32Array(Os),s=new V(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Gp(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Hp(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function Jv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Nl||c===Bl,h=c===Ds||c===Fs;if(l||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Tc(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Tc(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Kv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t_(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){let p=[],u=f.index,d=f.attributes.position,m=0;if(u!==null){let _=u.array;m=u.version;for(let v=0,M=_.length;v<M;v+=3){let E=_[v+0],T=_[v+1],y=_[v+2];p.push(E,T,T,y,y,E)}}else if(d!==void 0){let _=d.array;m=d.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let E=v+0,T=v+1,y=v+2;p.push(E,T,T,y,y,E)}}else return;let x=new(Mu(p)?Ea:Ts)(p,1);x.version=m;let g=r.get(f);g&&t.remove(g),r.set(f,x)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function e_(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){n.drawElements(i,u,r,p*a),e.update(u,i,1)}function l(p,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,p*a,d),e.update(u,i,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,i,1)}function f(p,u,d,m){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)l(p[g]/a,u[g],m[g]);else{x.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,m,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*m[_];e.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function n_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function i_(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let w=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;u===!0&&(v=1),d===!0&&(v=2),m===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),y=new Aa(T,M,E,f);y.type=Gn,y.needsUpdate=!0;let A=v*4;for(let S=0;S<f;S++){let b=x[S],C=g[S],I=_[S],D=M*E*4*S;for(let N=0;N<b.count;N++){let F=N*A;u===!0&&(s.fromBufferAttribute(b,N),T[D+F+0]=s.x,T[D+F+1]=s.y,T[D+F+2]=s.z,T[D+F+3]=0),d===!0&&(s.fromBufferAttribute(C,N),T[D+F+4]=s.x,T[D+F+5]=s.y,T[D+F+6]=s.z,T[D+F+7]=0),m===!0&&(s.fromBufferAttribute(I,N),T[D+F+8]=s.x,T[D+F+9]=s.y,T[D+F+10]=s.z,T[D+F+11]=I.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Xt(M,E)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let d=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function s_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var lm=new cn,Wp=new Da(1,1),cm=new Aa,hm=new hl,um=new Ra,qp=[],Xp=[],Yp=new Float32Array(16),Zp=new Float32Array(9),$p=new Float32Array(4);function jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ec(n,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Qe(e,i))return;$p.set(i),n.uniformMatrix2fv(this.addr,!1,$p),Je(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Qe(e,i))return;Zp.set(i),n.uniformMatrix3fv(this.addr,!1,Zp),Je(e,i)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Qe(e,i))return;Yp.set(i),n.uniformMatrix4fv(this.addr,!1,Yp),Je(e,i)}}function f_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function g_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wp.compareFunction=yu,r=Wp):r=lm,e.setTexture2D(t||r,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hm,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||um,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cm,s)}function w_(n){switch(n){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return y_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(n,t){n.uniform1fv(this.addr,t)}function A_(n,t){let e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function E_(n,t){let e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function C_(n,t){let e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function R_(n,t){let e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P_(n,t){let e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function I_(n,t){let e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L_(n,t){n.uniform1iv(this.addr,t)}function D_(n,t){n.uniform2iv(this.addr,t)}function F_(n,t){n.uniform3iv(this.addr,t)}function U_(n,t){n.uniform4iv(this.addr,t)}function k_(n,t){n.uniform1uiv(this.addr,t)}function z_(n,t){n.uniform2uiv(this.addr,t)}function N_(n,t){n.uniform3uiv(this.addr,t)}function B_(n,t){n.uniform4uiv(this.addr,t)}function O_(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lm,r[a])}function V_(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hm,r[a])}function G_(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||um,r[a])}function H_(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cm,r[a])}function W_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return C_;case 35674:return R_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return F_;case 35669:case 35673:return U_;case 5125:return k_;case 36294:return z_;case 36295:return N_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var Du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},Uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function q_(n,t,e){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),a=Lu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jp(e,l===void 0?new Du(o,n,t):new Fu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Uu(o),jp(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);q_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var X_=37297,Y_=0;function Z_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Jp=new ee;function $_(n){ve._getMatrix(Jp,ve.workingColorSpace,n);let t=`mat3( ${Jp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z_(n.getShaderSource(t),o)}else return r}function j_(n,t){let e=$_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q_(n,t){let e;switch(t){case dp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case gp:e="ACESFilmic";break;case yp:e="AgX";break;case vp:e="Neutral";break;case xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new V;function J_(){ve.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function t2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Za(n){return n!==""}function tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function em(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(n2,s2)}var i2=new Map;function s2(n,t){let e=ce[t];if(e===void 0){let i=i2.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ku(e)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(n){return n.replace(r2,a2)}function a2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function o2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function l2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Fs:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(t="ENVMAP_MODE_REFRACTION"),t}function h2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function u2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function f2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=o2(e),l=l2(e),h=c2(e),f=h2(e),p=u2(e),u=K_(e),d=t2(r),m=s.createProgram(),x,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),g.length>0&&(g+=`
`)):(x=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),g=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=ku(a),a=tm(a,e),a=em(a,e),o=ku(o),o=tm(o,e),o=em(o,e),a=nm(a),o=nm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+x+a,M=_+g+o,E=Qp(s,s.VERTEX_SHADER,v),T=Qp(s,s.FRAGMENT_SHADER,M);s.attachShader(m,E),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(b){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(T)||"",N=C.trim(),F=I.trim(),P=D.trim(),k=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,T);else{let z=Kp(s,E,"vertex"),j=Kp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+z+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||P==="")&&(O=!1);O&&(b.diagnostics={runnable:k,programLog:N,vertexShader:{log:F,prefix:x},fragmentShader:{log:P,prefix:g}})}s.deleteShader(E),s.deleteShader(T),A=new $r(s,m),w=e2(s,m)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,X_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var d2=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nu(t),e.set(t,i)),i}},Nu=class{constructor(t){this.id=d2++,this.code=t,this.usedTimes=0}};function p2(n,t,e,i,s,r,a){let o=new kr,c=new zu,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,S,b,C,I){let D=C.fog,N=I.geometry,F=w.isMeshStandardMaterial?C.environment:null,P=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),k=P&&P.mapping===Va?P.image.height:null,O=d[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=z!==void 0?z.length:0,ft=0;N.morphAttributes.position!==void 0&&(ft=1),N.morphAttributes.normal!==void 0&&(ft=2),N.morphAttributes.color!==void 0&&(ft=3);let Dt,Vt,it,W;if(O){let be=fi[O];Dt=be.vertexShader,Vt=be.fragmentShader}else Dt=w.vertexShader,Vt=w.fragmentShader,c.update(w),it=c.getVertexShaderID(w),W=c.getFragmentShaderID(w);let Z=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),lt=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,Ct=!!w.map,Et=!!w.matcap,B=!!P,Yt=!!w.aoMap,Ut=!!w.lightMap,Nt=!!w.bumpMap,St=!!w.normalMap,$=!!w.displacementMap,rt=!!w.emissiveMap,pt=!!w.metalnessMap,kt=!!w.roughnessMap,Ft=w.anisotropy>0,L=w.clearcoat>0,R=w.dispersion>0,G=w.iridescence>0,Q=w.sheen>0,K=w.transmission>0,J=Ft&&!!w.anisotropyMap,Rt=L&&!!w.clearcoatMap,mt=L&&!!w.clearcoatNormalMap,Tt=L&&!!w.clearcoatRoughnessMap,vt=G&&!!w.iridescenceMap,ut=G&&!!w.iridescenceThicknessMap,bt=Q&&!!w.sheenColorMap,Jt=Q&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,ct=!!w.specularColorMap,Pt=!!w.specularIntensityMap,H=K&&!!w.transmissionMap,ot=K&&!!w.thicknessMap,gt=!!w.gradientMap,_t=!!w.alphaMap,ht=w.alphaTest>0,at=!!w.alphaHash,Bt=!!w.extensions,se=Ui;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(se=n.toneMapping);let Pe={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:Dt,fragmentShader:Vt,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ss,alphaToCoverage:!!w.alphaToCoverage,map:Ct,matcap:Et,envMap:B,envMapMode:B&&P.mapping,envMapCubeUVHeight:k,aoMap:Yt,lightMap:Ut,bumpMap:Nt,normalMap:St,displacementMap:p&&$,emissiveMap:rt,normalMapObjectSpace:St&&w.normalMapType===wp,normalMapTangentSpace:St&&w.normalMapType===Mc,metalnessMap:pt,roughnessMap:kt,anisotropy:Ft,anisotropyMap:J,clearcoat:L,clearcoatMap:Rt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Tt,dispersion:R,iridescence:G,iridescenceMap:vt,iridescenceThicknessMap:ut,sheen:Q,sheenColorMap:bt,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:ct,specularIntensityMap:Pt,transmission:K,transmissionMap:H,thicknessMap:ot,gradientMap:gt,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:ht,alphaHash:at,combine:w.combine,mapUv:Ct&&m(w.map.channel),aoMapUv:Yt&&m(w.aoMap.channel),lightMapUv:Ut&&m(w.lightMap.channel),bumpMapUv:Nt&&m(w.bumpMap.channel),normalMapUv:St&&m(w.normalMap.channel),displacementMapUv:$&&m(w.displacementMap.channel),emissiveMapUv:rt&&m(w.emissiveMap.channel),metalnessMapUv:pt&&m(w.metalnessMap.channel),roughnessMapUv:kt&&m(w.roughnessMap.channel),anisotropyMapUv:J&&m(w.anisotropyMap.channel),clearcoatMapUv:Rt&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&m(w.sheenRoughnessMap.channel),specularMapUv:Wt&&m(w.specularMap.channel),specularColorMapUv:ct&&m(w.specularColorMap.channel),specularIntensityMapUv:Pt&&m(w.specularIntensityMap.channel),transmissionMapUv:H&&m(w.transmissionMap.channel),thicknessMapUv:ot&&m(w.thicknessMap.channel),alphaMapUv:_t&&m(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||Ft),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ct||_t),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ct&&w.map.isVideoTexture===!0&&ve.getTransfer(w.map.colorSpace)===we,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&ve.getTransfer(w.emissiveMap.colorSpace)===we,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ke,flipSided:w.side===je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let b in w.defines)S.push(b),S.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(_(S,w),v(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let S=d[w.type],b;if(S){let C=fi[S];b=Up.clone(C.uniforms)}else b=w.uniforms;return b}function E(w,S){let b;for(let C=0,I=h.length;C<I;C++){let D=h[C];if(D.cacheKey===S){b=D,++b.usedTimes;break}}return b===void 0&&(b=new f2(n,S,w,r),h.push(b)),b}function T(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function y(w){c.remove(w)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:y,programs:h,dispose:A}}function m2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function g2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,u,d,m,x){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:u,groupOrder:d,renderOrder:f.renderOrder,z:m,group:x},n[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=u,g.groupOrder=d,g.renderOrder=f.renderOrder,g.z=m,g.group=x),t++,g}function o(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):e.push(g)}function c(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,p){e.length>1&&e.sort(f||g2),i.length>1&&i.sort(p||sm),s.length>1&&s.sort(p||sm)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function x2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new rm,n.set(i,[a])):s>=r.length?(a=new rm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function y2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Zt};break;case"SpotLight":e={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function v2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _2=0;function M2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function b2(n){let t=new y2,e=v2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new qt,a=new qt;function o(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,d=0,m=0,x=0,g=0,_=0,v=0,M=0,E=0,T=0,y=0;l.sort(M2);for(let w=0,S=l.length;w<S;w++){let b=l[w],C=b.color,I=b.intensity,D=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=C.r*I,f+=C.g*I,p+=C.b*I;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],I);y++}else if(b.isDirectionalLight){let F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let P=b.shadow,k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=N,i.directionalShadowMatrix[u]=b.shadow.matrix,_++}i.directional[u]=F,u++}else if(b.isSpotLight){let F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(C).multiplyScalar(I),F.distance=D,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[m]=F;let P=b.shadow;if(b.map&&(i.spotLightMap[E]=b.map,E++,P.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[m]=P.matrix,b.castShadow){let k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=N,M++}m++}else if(b.isRectAreaLight){let F=t.get(b);F.color.copy(C).multiplyScalar(I),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=F,x++}else if(b.isPointLight){let F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){let P=b.shadow,k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,k.shadowCameraNear=P.camera.near,k.shadowCameraFar=P.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=N,i.pointShadowMatrix[d]=b.shadow.matrix,v++}i.point[d]=F,d++}else if(b.isHemisphereLight){let F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(I),F.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[g]=F,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==u||A.pointLength!==d||A.spotLength!==m||A.rectAreaLength!==x||A.hemiLength!==g||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==M||A.numSpotMaps!==E||A.numLightProbes!==y)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=y,A.directionalLength=u,A.pointLength=d,A.spotLength=m,A.rectAreaLength=x,A.hemiLength=g,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=M,A.numSpotMaps=E,A.numLightProbes=y,i.version=_2++)}function c(l,h){let f=0,p=0,u=0,d=0,m=0,x=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){let v=l[g];if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(v.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(v.isRectAreaLight){let M=i.rectArea[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:i}}function am(n){let t=new b2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function S2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new am(n),t.set(s,[o])):r>=a.length?(o=new am(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`;function A2(n,t,e){let i=new Vr,s=new Xt,r=new Xt,a=new pe,o=new gl({depthPacking:Sp}),c=new xl,l={},h=e.maxTextureSize,f={[Ii]:je,[je]:Ii,[ke]:ke},p=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:w2,fragmentShader:T2}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Me;d.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ne(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let g=this.type;this.render=function(T,y,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Fi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=g!==ci&&this.type===ci,D=g===ci&&this.type!==ci;for(let N=0,F=T.length;N<F;N++){let P=T[N],k=P.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||I===!0||D===!0){let j=this.type!==ci?{minFilter:_n,magFilter:_n}:{};k.map!==null&&k.map.dispose(),k.map=new On(s.x,s.y,j),k.map.texture.name=P.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let z=k.getViewportCount();for(let j=0;j<z;j++){let ft=k.getViewport(j);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),C.viewport(a),k.updateMatrices(P,j),i=k.getFrustum(),M(y,A,k.camera,P,this.type)}k.isPointLightShadow!==!0&&this.type===ci&&_(k,A),k.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(w,S,b)};function _(T,y){let A=t.update(m);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new On(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,A,p,m,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,A,u,m,null)}function v(T,y,A,w){let S=null,b=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)S=b;else if(S=A.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=S.uuid,I=y.uuid,D=l[C];D===void 0&&(D={},l[C]=D);let N=D[I];N===void 0&&(N=S.clone(),D[I]=N,y.addEventListener("dispose",E)),S=N}if(S.visible=y.visible,S.wireframe=y.wireframe,w===ci?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:f[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=A}return S}function M(T,y,A,w,S){if(T.visible===!1)return;if(T.layers.test(y.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ci)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let I=t.update(T),D=T.material;if(Array.isArray(D)){let N=I.groups;for(let F=0,P=N.length;F<P;F++){let k=N[F],O=D[k.materialIndex];if(O&&O.visible){let z=v(T,O,w,S);T.onBeforeShadow(n,T,y,A,I,z,k),n.renderBufferDirect(A,null,I,z,T,k),T.onAfterShadow(n,T,y,A,I,z,k)}}}else if(D.visible){let N=v(T,D,w,S);T.onBeforeShadow(n,T,y,A,I,N,null),n.renderBufferDirect(A,null,I,N,T,null),T.onAfterShadow(n,T,y,A,I,N,null)}}let C=T.children;for(let I=0,D=C.length;I<D;I++)M(C[I],y,A,w,S)}function E(T){T.target.removeEventListener("dispose",E);for(let A in l){let w=l[A],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var E2={[Pl]:Il,[Ll]:Ul,[Dl]:kl,[bs]:Fl,[Il]:Pl,[Ul]:Ll,[kl]:Dl,[Fl]:bs};function C2(n,t){function e(){let H=!1,ot=new pe,gt=null,_t=new pe(0,0,0,0);return{setMask:function(ht){gt!==ht&&!H&&(n.colorMask(ht,ht,ht,ht),gt=ht)},setLocked:function(ht){H=ht},setClear:function(ht,at,Bt,se,Pe){Pe===!0&&(ht*=se,at*=se,Bt*=se),ot.set(ht,at,Bt,se),_t.equals(ot)===!1&&(n.clearColor(ht,at,Bt,se),_t.copy(ot))},reset:function(){H=!1,gt=null,_t.set(-1,0,0,0)}}}function i(){let H=!1,ot=!1,gt=null,_t=null,ht=null;return{setReversed:function(at){if(ot!==at){let Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ot=at;let se=ht;ht=null,this.setClear(se)}},getReversed:function(){return ot},setTest:function(at){at?Z(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(at){gt!==at&&!H&&(n.depthMask(at),gt=at)},setFunc:function(at){if(ot&&(at=E2[at]),_t!==at){switch(at){case Pl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=at}},setLocked:function(at){H=at},setClear:function(at){ht!==at&&(ot&&(at=1-at),n.clearDepth(at),ht=at)},reset:function(){H=!1,gt=null,_t=null,ht=null,ot=!1}}}function s(){let H=!1,ot=null,gt=null,_t=null,ht=null,at=null,Bt=null,se=null,Pe=null;return{setTest:function(be){H||(be?Z(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(be){ot!==be&&!H&&(n.stencilMask(be),ot=be)},setFunc:function(be,Si,ri){(gt!==be||_t!==Si||ht!==ri)&&(n.stencilFunc(be,Si,ri),gt=be,_t=Si,ht=ri)},setOp:function(be,Si,ri){(at!==be||Bt!==Si||se!==ri)&&(n.stencilOp(be,Si,ri),at=be,Bt=Si,se=ri)},setLocked:function(be){H=be},setClear:function(be){Pe!==be&&(n.clearStencil(be),Pe=be)},reset:function(){H=!1,ot=null,gt=null,_t=null,ht=null,at=null,Bt=null,se=null,Pe=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,_=null,v=null,M=null,E=null,T=null,y=new Zt(0,0,0),A=0,w=!1,S=null,b=null,C=null,I=null,D=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,P=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=P>=1):k.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=P>=2);let O=null,z={},j=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),Dt=new pe().fromArray(j),Vt=new pe().fromArray(ft);function it(H,ot,gt,_t){let ht=new Uint8Array(4),at=n.createTexture();n.bindTexture(H,at),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<gt;Bt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(ot+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return at}let W={};W[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(bs),Nt(!1),St(ou),Z(n.CULL_FACE),Yt(Fi);function Z(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function nt(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function lt(H,ot){return f[H]!==ot?(n.bindFramebuffer(H,ot),f[H]=ot,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ot),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function dt(H,ot){let gt=u,_t=!1;if(H){gt=p.get(ot),gt===void 0&&(gt=[],p.set(ot,gt));let ht=H.textures;if(gt.length!==ht.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Bt=ht.length;at<Bt;at++)gt[at]=n.COLOR_ATTACHMENT0+at;gt.length=ht.length,_t=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(gt)}function Ct(H){return d!==H?(n.useProgram(H),d=H,!0):!1}let Et={[ji]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[$d]:n.FUNC_REVERSE_SUBTRACT};Et[jd]=n.MIN,Et[Qd]=n.MAX;let B={[Jd]:n.ZERO,[Kd]:n.ONE,[tp]:n.SRC_COLOR,[il]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[sp]:n.DST_COLOR,[np]:n.DST_ALPHA,[ep]:n.ONE_MINUS_SRC_COLOR,[sl]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[ip]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[lp]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[hp]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(H,ot,gt,_t,ht,at,Bt,se,Pe,be){if(H===Fi){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),H!==Yd){if(H!==x||be!==w){if((g!==ji||M!==ji)&&(n.blendEquation(n.FUNC_ADD),g=ji,M=ji),be)switch(H){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,v=null,E=null,T=null,y.set(0,0,0),A=0,x=H,w=be}return}ht=ht||ot,at=at||gt,Bt=Bt||_t,(ot!==g||ht!==M)&&(n.blendEquationSeparate(Et[ot],Et[ht]),g=ot,M=ht),(gt!==_||_t!==v||at!==E||Bt!==T)&&(n.blendFuncSeparate(B[gt],B[_t],B[at],B[Bt]),_=gt,v=_t,E=at,T=Bt),(se.equals(y)===!1||Pe!==A)&&(n.blendColor(se.r,se.g,se.b,Pe),y.copy(se),A=Pe),x=H,w=!1}function Ut(H,ot){H.side===ke?nt(n.CULL_FACE):Z(n.CULL_FACE);let gt=H.side===je;ot&&(gt=!gt),Nt(gt),H.blending===Ms&&H.transparent===!1?Yt(Fi):Yt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let _t=H.stencilWrite;o.setTest(_t),_t&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),rt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function St(H){H!==qd?(Z(n.CULL_FACE),H!==b&&(H===ou?n.cullFace(n.BACK):H===Xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),b=H}function $(H){H!==C&&(F&&n.lineWidth(H),C=H)}function rt(H,ot,gt){H?(Z(n.POLYGON_OFFSET_FILL),(I!==ot||D!==gt)&&(n.polygonOffset(ot,gt),I=ot,D=gt)):nt(n.POLYGON_OFFSET_FILL)}function pt(H){H?Z(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function kt(H){H===void 0&&(H=n.TEXTURE0+N-1),O!==H&&(n.activeTexture(H),O=H)}function Ft(H,ot,gt){gt===void 0&&(O===null?gt=n.TEXTURE0+N-1:gt=O);let _t=z[gt];_t===void 0&&(_t={type:void 0,texture:void 0},z[gt]=_t),(_t.type!==H||_t.texture!==ot)&&(O!==gt&&(n.activeTexture(gt),O=gt),n.bindTexture(H,ot||W[H]),_t.type=H,_t.texture=ot)}function L(){let H=z[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(H){Dt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Dt.copy(H))}function Jt(H){Vt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Vt.copy(H))}function Wt(H,ot){let gt=l.get(ot);gt===void 0&&(gt=new WeakMap,l.set(ot,gt));let _t=gt.get(H);_t===void 0&&(_t=n.getUniformBlockIndex(ot,H.name),gt.set(H,_t))}function ct(H,ot){let _t=l.get(ot).get(H);c.get(ot)!==_t&&(n.uniformBlockBinding(ot,_t,H.__bindingPointIndex),c.set(ot,_t))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,z={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,_=null,v=null,M=null,E=null,T=null,y=new Zt(0,0,0),A=0,w=!1,S=null,b=null,C=null,I=null,D=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:nt,bindFramebuffer:lt,drawBuffers:dt,useProgram:Ct,setBlending:Yt,setMaterial:Ut,setFlipSided:Nt,setCullFace:St,setLineWidth:$,setPolygonOffset:rt,setScissorTest:pt,activeTexture:kt,bindTexture:Ft,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:vt,texImage3D:ut,updateUBOMapping:Wt,uniformBlockBinding:ct,texStorage2D:mt,texStorage3D:Tt,texSubImage2D:Q,texSubImage3D:K,compressedTexSubImage2D:J,compressedTexSubImage3D:Rt,scissor:bt,viewport:Jt,reset:Pt}}function R2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,R){return u?new OffscreenCanvas(L,R):Dr("canvas")}function m(L,R,G){let Q=1,K=Ft(L);if((K.width>G||K.height>G)&&(Q=G/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(Q*K.width),Rt=Math.floor(Q*K.height);f===void 0&&(f=d(J,Rt));let mt=R?d(J,Rt):f;return mt.width=J,mt.height=Rt,mt.getContext("2d").drawImage(L,0,0,J,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+J+"x"+Rt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function x(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,R,G,Q,K=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=R;if(R===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),R===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),R===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),R===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),R===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),R===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),R===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),R===n.RGBA){let Rt=K?wa:ve.getTransfer(Q);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Rt===we?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(L,R){let G;return L?R===null||R===ss||R===qr?G=n.DEPTH24_STENCIL8:R===Gn?G=n.DEPTH32F_STENCIL8:R===Wr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ss||R===qr?G=n.DEPTH_COMPONENT24:R===Gn?G=n.DEPTH_COMPONENT32F:R===Wr&&(G=n.DEPTH_COMPONENT16),G}function E(L,R){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Ve?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){let R=L.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&h.delete(R)}function y(L){let R=L.target;R.removeEventListener("dispose",y),S(R)}function A(L){let R=i.get(L);if(R.__webglInit===void 0)return;let G=L.source,Q=p.get(G);if(Q){let K=Q[R.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(L),Object.keys(Q).length===0&&p.delete(G)}i.remove(L)}function w(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let G=L.source,Q=p.get(G);delete Q[R.__cacheKey],a.memory.textures--}function S(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let K=0;K<R.__webglFramebuffer[Q].length;K++)n.deleteFramebuffer(R.__webglFramebuffer[Q][K]);else n.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)n.deleteFramebuffer(R.__webglFramebuffer[Q]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=L.textures;for(let Q=0,K=G.length;Q<K;Q++){let J=i.get(G[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(G[Q])}i.remove(L)}let b=0;function C(){b=0}function I(){let L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function D(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function N(L,R){let G=i.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,L,R);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+R)}function F(L,R){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){W(G,L,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+R)}function P(L,R){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){W(G,L,R);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+R)}function k(L,R){let G=i.get(L);if(L.version>0&&G.__version!==L.version){Z(G,L,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+R)}let O={[nn]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},z={[_n]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[Ol]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},j={[Tp]:n.NEVER,[Ip]:n.ALWAYS,[Ap]:n.LESS,[yu]:n.LEQUAL,[Ep]:n.EQUAL,[Pp]:n.GEQUAL,[Cp]:n.GREATER,[Rp]:n.NOTEQUAL};function ft(L,R){if(R.type===Gn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ve||R.magFilter===Ol||R.magFilter===Ga||R.magFilter===hi||R.minFilter===Ve||R.minFilter===Ol||R.minFilter===Ga||R.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,O[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,O[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,O[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,z[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,z[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,j[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===_n||R.minFilter!==Ga&&R.minFilter!==hi||R.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Dt(L,R){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",T));let Q=R.source,K=p.get(Q);K===void 0&&(K={},p.set(Q,K));let J=D(R);if(J!==L.__cacheKey){K[J]===void 0&&(K[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),K[J].usedTimes++;let Rt=K[L.__cacheKey];Rt!==void 0&&(K[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(R)),L.__cacheKey=J,L.__webglTexture=K[J].texture}return G}function Vt(L,R,G){return Math.floor(Math.floor(L/G)/R)}function it(L,R,G,Q){let J=L.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,G,Q,R.data);else{J.sort((ut,bt)=>ut.start-bt.start);let Rt=0;for(let ut=1;ut<J.length;ut++){let bt=J[Rt],Jt=J[ut],Wt=bt.start+bt.count,ct=Vt(Jt.start,R.width,4),Pt=Vt(bt.start,R.width,4);Jt.start<=Wt+1&&ct===Pt&&Vt(Jt.start+Jt.count-1,R.width,4)===ct?bt.count=Math.max(bt.count,Jt.start+Jt.count-bt.start):(++Rt,J[Rt]=Jt)}J.length=Rt+1;let mt=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),vt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let ut=0,bt=J.length;ut<bt;ut++){let Jt=J[ut],Wt=Math.floor(Jt.start/4),ct=Math.ceil(Jt.count/4),Pt=Wt%R.width,H=Math.floor(Wt/R.width),ot=ct,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,Pt,H,ot,gt,G,Q,R.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function W(L,R,G){let Q=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=n.TEXTURE_3D);let K=Dt(L,R),J=R.source;e.bindTexture(Q,L.__webglTexture,n.TEXTURE0+G);let Rt=i.get(J);if(J.version!==Rt.__version||K===!0){e.activeTexture(n.TEXTURE0+G);let mt=ve.getPrimaries(ve.workingColorSpace),Tt=R.colorSpace===ki?null:ve.getPrimaries(R.colorSpace),vt=R.colorSpace===ki||mt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ut=m(R.image,!1,s.maxTextureSize);ut=kt(R,ut);let bt=r.convert(R.format,R.colorSpace),Jt=r.convert(R.type),Wt=v(R.internalFormat,bt,Jt,R.colorSpace,R.isVideoTexture);ft(Q,R);let ct,Pt=R.mipmaps,H=R.isVideoTexture!==!0,ot=Rt.__version===void 0||K===!0,gt=J.dataReady,_t=E(R,ut);if(R.isDepthTexture)Wt=M(R.format===Xr,R.type),ot&&(H?e.texStorage2D(n.TEXTURE_2D,1,Wt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Wt,ut.width,ut.height,0,bt,Jt,null));else if(R.isDataTexture)if(Pt.length>0){H&&ot&&e.texStorage2D(n.TEXTURE_2D,_t,Wt,Pt[0].width,Pt[0].height);for(let ht=0,at=Pt.length;ht<at;ht++)ct=Pt[ht],H?gt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,ct.width,ct.height,bt,Jt,ct.data):e.texImage2D(n.TEXTURE_2D,ht,Wt,ct.width,ct.height,0,bt,Jt,ct.data);R.generateMipmaps=!1}else H?(ot&&e.texStorage2D(n.TEXTURE_2D,_t,Wt,ut.width,ut.height),gt&&it(R,ut,bt,Jt)):e.texImage2D(n.TEXTURE_2D,0,Wt,ut.width,ut.height,0,bt,Jt,ut.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){H&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Wt,Pt[0].width,Pt[0].height,ut.depth);for(let ht=0,at=Pt.length;ht<at;ht++)if(ct=Pt[ht],R.format!==xn)if(bt!==null)if(H){if(gt)if(R.layerUpdates.size>0){let Bt=Au(ct.width,ct.height,R.format,R.type);for(let se of R.layerUpdates){let Pe=ct.data.subarray(se*Bt/ct.data.BYTES_PER_ELEMENT,(se+1)*Bt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,se,ct.width,ct.height,1,bt,Pe)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,ct.width,ct.height,ut.depth,bt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,Wt,ct.width,ct.height,ut.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,ct.width,ct.height,ut.depth,bt,Jt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,Wt,ct.width,ct.height,ut.depth,0,bt,Jt,ct.data)}else{H&&ot&&e.texStorage2D(n.TEXTURE_2D,_t,Wt,Pt[0].width,Pt[0].height);for(let ht=0,at=Pt.length;ht<at;ht++)ct=Pt[ht],R.format!==xn?bt!==null?H?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,ct.width,ct.height,bt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,Wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?gt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,ct.width,ct.height,bt,Jt,ct.data):e.texImage2D(n.TEXTURE_2D,ht,Wt,ct.width,ct.height,0,bt,Jt,ct.data)}else if(R.isDataArrayTexture)if(H){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Wt,ut.width,ut.height,ut.depth),gt)if(R.layerUpdates.size>0){let ht=Au(ut.width,ut.height,R.format,R.type);for(let at of R.layerUpdates){let Bt=ut.data.subarray(at*ht/ut.data.BYTES_PER_ELEMENT,(at+1)*ht/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ut.width,ut.height,1,bt,Jt,Bt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Jt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,ut.width,ut.height,ut.depth,0,bt,Jt,ut.data);else if(R.isData3DTexture)H?(ot&&e.texStorage3D(n.TEXTURE_3D,_t,Wt,ut.width,ut.height,ut.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Jt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,ut.width,ut.height,ut.depth,0,bt,Jt,ut.data);else if(R.isFramebufferTexture){if(ot)if(H)e.texStorage2D(n.TEXTURE_2D,_t,Wt,ut.width,ut.height);else{let ht=ut.width,at=ut.height;for(let Bt=0;Bt<_t;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Wt,ht,at,0,bt,Jt,null),ht>>=1,at>>=1}}else if(Pt.length>0){if(H&&ot){let ht=Ft(Pt[0]);e.texStorage2D(n.TEXTURE_2D,_t,Wt,ht.width,ht.height)}for(let ht=0,at=Pt.length;ht<at;ht++)ct=Pt[ht],H?gt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,bt,Jt,ct):e.texImage2D(n.TEXTURE_2D,ht,Wt,bt,Jt,ct);R.generateMipmaps=!1}else if(H){if(ot){let ht=Ft(ut);e.texStorage2D(n.TEXTURE_2D,_t,Wt,ht.width,ht.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Jt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Wt,bt,Jt,ut);x(R)&&g(Q),Rt.__version=J.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Z(L,R,G){if(R.image.length!==6)return;let Q=Dt(L,R),K=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let J=i.get(K);if(K.version!==J.__version||Q===!0){e.activeTexture(n.TEXTURE0+G);let Rt=ve.getPrimaries(ve.workingColorSpace),mt=R.colorSpace===ki?null:ve.getPrimaries(R.colorSpace),Tt=R.colorSpace===ki||Rt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let vt=R.isCompressedTexture||R.image[0].isCompressedTexture,ut=R.image[0]&&R.image[0].isDataTexture,bt=[];for(let at=0;at<6;at++)!vt&&!ut?bt[at]=m(R.image[at],!0,s.maxCubemapSize):bt[at]=ut?R.image[at].image:R.image[at],bt[at]=kt(R,bt[at]);let Jt=bt[0],Wt=r.convert(R.format,R.colorSpace),ct=r.convert(R.type),Pt=v(R.internalFormat,Wt,ct,R.colorSpace),H=R.isVideoTexture!==!0,ot=J.__version===void 0||Q===!0,gt=K.dataReady,_t=E(R,Jt);ft(n.TEXTURE_CUBE_MAP,R);let ht;if(vt){H&&ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,Jt.width,Jt.height);for(let at=0;at<6;at++){ht=bt[at].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){let se=ht[Bt];R.format!==xn?Wt!==null?H?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,se.width,se.height,Wt,se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,Pt,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,se.width,se.height,Wt,ct,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,Pt,se.width,se.height,0,Wt,ct,se.data)}}}else{if(ht=R.mipmaps,H&&ot){ht.length>0&&_t++;let at=Ft(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,at.width,at.height)}for(let at=0;at<6;at++)if(ut){H?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,bt[at].width,bt[at].height,Wt,ct,bt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Pt,bt[at].width,bt[at].height,0,Wt,ct,bt[at].data);for(let Bt=0;Bt<ht.length;Bt++){let Pe=ht[Bt].image[at].image;H?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,Pe.width,Pe.height,Wt,ct,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,Pt,Pe.width,Pe.height,0,Wt,ct,Pe.data)}}else{H?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Wt,ct,bt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Pt,Wt,ct,bt[at]);for(let Bt=0;Bt<ht.length;Bt++){let se=ht[Bt];H?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,Wt,ct,se.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,Pt,Wt,ct,se.image[at])}}}x(R)&&g(n.TEXTURE_CUBE_MAP),J.__version=K.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function nt(L,R,G,Q,K,J){let Rt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),Tt=v(G.internalFormat,Rt,mt,G.colorSpace),vt=i.get(R),ut=i.get(G);if(ut.__renderTarget=R,!vt.__hasExternalTextures){let bt=Math.max(1,R.width>>J),Jt=Math.max(1,R.height>>J);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,J,Tt,bt,Jt,R.depth,0,Rt,mt,null):e.texImage2D(K,J,Tt,bt,Jt,0,Rt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,K,ut.__webglTexture,0,$(R)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,K,ut.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(L,R,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let Q=R.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,J=M(R.stencilBuffer,K),Rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=$(R);rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,J,R.width,R.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,J,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,J,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,L)}else{let Q=R.textures;for(let K=0;K<Q.length;K++){let J=Q[K],Rt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),Tt=v(J.internalFormat,Rt,mt,J.colorSpace),vt=$(R);G&&rt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Tt,R.width,R.height):rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,Tt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(R.depthTexture);Q.__renderTarget=R,(!Q.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let K=Q.__webglTexture,J=$(R);if(R.depthTexture.format===Ir)rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(R.depthTexture.format===Xr)rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ct(L){let R=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){let K=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),R.__depthDisposeCallback=K}R.__boundDepthTexture=Q}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=L.texture.mipmaps;Q&&Q.length>0?dt(R.__webglFramebuffer[0],L):dt(R.__webglFramebuffer,L)}else if(G){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=n.createRenderbuffer(),lt(R.__webglDepthbuffer[Q],L,!1);else{let K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),lt(R.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(L,R,G){let Q=i.get(L);R!==void 0&&nt(Q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ct(L)}function B(L){let R=L.texture,G=i.get(L),Q=i.get(R);L.addEventListener("dispose",y);let K=L.textures,J=L.isWebGLCubeRenderTarget===!0,Rt=K.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=R.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)G.__webglFramebuffer[mt][Tt]=n.createFramebuffer()}else G.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)G.__webglFramebuffer[mt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let mt=0,Tt=K.length;mt<Tt;mt++){let vt=i.get(K[mt]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&rt(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<K.length;mt++){let Tt=K[mt];G.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let vt=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),bt=v(Tt.internalFormat,vt,ut,Tt.colorSpace,L.isXRRenderTarget===!0),Jt=$(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,bt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ft(n.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)nt(G.__webglFramebuffer[mt][Tt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Tt);else nt(G.__webglFramebuffer[mt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(R)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let mt=0,Tt=K.length;mt<Tt;mt++){let vt=K[mt],ut=i.get(vt),bt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(bt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ut.__webglTexture),ft(bt,vt),nt(G.__webglFramebuffer,L,vt,n.COLOR_ATTACHMENT0+mt,bt,0),x(vt)&&g(bt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),ft(mt,R),R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)nt(G.__webglFramebuffer[Tt],L,R,n.COLOR_ATTACHMENT0,mt,Tt);else nt(G.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,mt,0);x(R)&&g(mt),e.unbindTexture()}L.depthBuffer&&Ct(L)}function Yt(L){let R=L.textures;for(let G=0,Q=R.length;G<Q;G++){let K=R[G];if(x(K)){let J=_(L),Rt=i.get(K).__webglTexture;e.bindTexture(J,Rt),g(J),e.unbindTexture()}}}let Ut=[],Nt=[];function St(L){if(L.samples>0){if(rt(L)===!1){let R=L.textures,G=L.width,Q=L.height,K=n.COLOR_BUFFER_BIT,J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(L),mt=R.length>1;if(mt)for(let vt=0;vt<R.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Tt=L.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let vt=0;vt<R.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let ut=i.get(R[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,K,n.NEAREST),c===!0&&(Ut.length=0,Nt.length=0,Ut.push(n.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ut.push(J),Nt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let vt=0;vt<R.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let ut=i.get(R[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function $(L){return Math.min(s.maxSamples,L.samples)}function rt(L){let R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function pt(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function kt(L,R){let G=L.colorSpace,Q=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Ss&&G!==ki&&(ve.getTransfer(G)===we?(Q!==xn||K!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=P,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=rt}function P2(n,t){function e(i,s=ki){let r,a=ve.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===xu)return n.RGB;if(i===xn)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===ui)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===Ha||i===Wa||i===qa||i===Xa)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Zl||i===$l||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===Jl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===yc||i===vc||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var I2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:I2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding<"u",x=new Bu,g={},_=e.getContextAttributes(),v=null,M=null,E=[],T=[],y=new Xt,A=null,w=new sn;w.viewport=new pe;let S=new sn;S.viewport=new pe;let b=[w,S],C=new Cl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=E[W];return Z===void 0&&(Z=new zr,E[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=E[W];return Z===void 0&&(Z=new zr,E[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=E[W];return Z===void 0&&(Z=new zr,E[W]=Z),Z.getHandSpace()};function N(W){let Z=T.indexOf(W.inputSource);if(Z===-1)return;let nt=E[Z];nt!==void 0&&(nt.update(W.inputSource,W.frame,l||a),nt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",P);for(let W=0;W<E.length;W++){let Z=T[W];Z!==null&&(T[W]=null,E[W].disconnect(Z))}I=null,D=null,x.reset();for(let W in g)delete g[W];t.setRenderTarget(v),u=null,p=null,f=null,s=null,M=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,lt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Xr:Ir,lt=_.stencil?qr:ss);let Ct={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ct),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new On(p.textureWidth,p.textureHeight,{format:xn,type:Jn,depthTexture:new Da(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new On(u.framebufferWidth,u.framebufferHeight,{format:xn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(W){for(let Z=0;Z<W.removed.length;Z++){let nt=W.removed[Z],lt=T.indexOf(nt);lt>=0&&(T[lt]=null,E[lt].disconnect(nt))}for(let Z=0;Z<W.added.length;Z++){let nt=W.added[Z],lt=T.indexOf(nt);if(lt===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=T.length){T.push(nt),lt=Ct;break}else if(T[Ct]===null){T[Ct]=nt,lt=Ct;break}if(lt===-1)break}let dt=E[lt];dt&&dt.connect(nt)}}let k=new V,O=new V;function z(W,Z,nt){k.setFromMatrixPosition(Z.matrixWorld),O.setFromMatrixPosition(nt.matrixWorld);let lt=k.distanceTo(O),dt=Z.projectionMatrix.elements,Ct=nt.projectionMatrix.elements,Et=dt[14]/(dt[10]-1),B=dt[14]/(dt[10]+1),Yt=(dt[9]+1)/dt[5],Ut=(dt[9]-1)/dt[5],Nt=(dt[8]-1)/dt[0],St=(Ct[8]+1)/Ct[0],$=Et*Nt,rt=Et*St,pt=lt/(-Nt+St),kt=pt*-Nt;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(kt),W.translateZ(pt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ft=Et+pt,L=B+pt,R=$-kt,G=rt+(lt-kt),Q=Yt*B/L*Ft,K=Ut*B/L*Ft;W.projectionMatrix.makePerspective(R,G,Q,K,Ft,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,nt=W.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),C.near=S.near=w.near=Z,C.far=S.far=w.far=nt,(I!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,D=C.far),C.layers.mask=W.layers.mask|6,w.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let lt=W.parent,dt=C.cameras;j(C,lt);for(let Ct=0;Ct<dt.length;Ct++)j(dt[Ct],lt);dt.length===2?z(C,w,S):C.projectionMatrix.copy(w.projectionMatrix),ft(W,C,lt)};function ft(W,Z,nt){nt===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(nt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Lr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(W){return g[W]};let Dt=null;function Vt(W,Z){if(h=Z.getViewerPose(l||a),d=Z,h!==null){let nt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let lt=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let B=0;B<nt.length;B++){let Yt=nt[B],Ut=null;if(u!==null)Ut=u.getViewport(Yt);else{let St=f.getViewSubImage(p,Yt);Ut=St.viewport,B===0&&(t.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(M))}let Nt=b[B];Nt===void 0&&(Nt=new sn,Nt.layers.enable(B),Nt.viewport=new pe,b[B]=Nt),Nt.matrix.fromArray(Yt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Yt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),B===0&&(C.matrix.copy(Nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(Nt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let B=f.getDepthInformation(nt[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(dt&&dt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let B=0;B<nt.length;B++){let Yt=nt[B].camera;if(Yt){let Ut=g[Yt];Ut||(Ut=new Fa,g[Yt]=Ut);let Nt=f.getCameraImage(Yt);Ut.sourceTexture=Nt}}}}for(let nt=0;nt<E.length;nt++){let lt=T[nt],dt=E[nt];lt!==null&&dt!==void 0&&dt.update(lt,Z,l||a)}Dt&&Dt(W,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),d=null}let it=new om;it.setAnimationLoop(Vt),this.setAnimationLoop=function(W){Dt=W},this.dispose=function(){}}},Ns=new le,D2=new qt;function F2(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,bu(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&u(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,_,v):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===je&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===je&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(x.envMap.value=v,Ns.copy(M),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),x.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(Ns)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,_,v){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=v*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,_){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U2(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let M=v.program;i.uniformBlockBinding(_,M)}function l(_,v){let M=s[_.id];M===void 0&&(d(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",x));let E=v.program;i.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(p(_),r[_.id]=T)}function h(_){let v=f();_.__bindingPointIndex=v;let M=n.createBuffer(),E=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=s[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,y=M.length;T<y;T++){let A=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,S=A.length;w<S;w++){let b=A[w];if(u(b,T,w,E)===!0){let C=b.__offset,I=Array.isArray(b.value)?b.value:[b.value],D=0;for(let N=0;N<I.length;N++){let F=I[N],P=m(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,C+D,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,D),D+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,v,M,E){let T=_.value,y=v+"_"+M;if(E[y]===void 0)return typeof T=="number"||typeof T=="boolean"?E[y]=T:E[y]=T.clone(),!0;{let A=E[y];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[y]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function d(_){let v=_.uniforms,M=0,E=16;for(let y=0,A=v.length;y<A;y++){let w=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,b=w.length;S<b;S++){let C=w[S],I=Array.isArray(C.value)?C.value:[C.value];for(let D=0,N=I.length;D<N;D++){let F=I[D],P=m(F),k=M%E,O=k%P.boundary,z=k+O;M+=O,z!==0&&E-z<P.storage&&(M+=E-z),C.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=P.storage}}}let T=M%E;return T>0&&(M+=E-T),_.__size=M,_.__cache={},this}function m(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Ac=class{constructor(t={}){let{canvas:e=Lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Oe;let T=0,y=0,A=null,w=-1,S=null,b=new pe,C=new pe,I=null,D=new Zt(0),N=0,F=e.width,P=e.height,k=1,O=null,z=null,j=new pe(0,0,F,P),ft=new pe(0,0,F,P),Dt=!1,Vt=new Vr,it=!1,W=!1,Z=new qt,nt=new V,lt=new pe,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Et(){return A===null?k:1}let B=i;function Yt(U,q){return e.getContext(U,q)}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){let q="webgl2";if(B=Yt(q,U),B===null)throw Yt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Ut,Nt,St,$,rt,pt,kt,Ft,L,R,G,Q,K,J,Rt,mt,Tt,vt,ut,bt,Jt,Wt,ct,Pt;function H(){Ut=new Kv(B),Ut.init(),Wt=new P2(B,Ut),Nt=new Xv(B,Ut,t,Wt),St=new C2(B,Ut),Nt.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),$=new n_(B),rt=new m2,pt=new R2(B,Ut,St,rt,Nt,Wt,$),kt=new Zv(M),Ft=new Jv(M),L=new lx(B),ct=new Wv(B,L),R=new t_(B,L,$,ct),G=new s_(B,R,L,$),ut=new i_(B,Nt,pt),mt=new Yv(rt),Q=new p2(M,kt,Ft,Ut,Nt,ct,mt),K=new F2(M,rt),J=new x2,Rt=new S2(Ut),vt=new Hv(M,kt,Ft,St,G,u,c),Tt=new A2(M,G,Nt),Pt=new U2(B,$,Nt,St),bt=new qv(B,Ut,$),Jt=new e_(B,Ut,$),$.programs=Q.programs,M.capabilities=Nt,M.extensions=Ut,M.properties=rt,M.renderLists=J,M.shadowMap=Tt,M.state=St,M.info=$}H();let ot=new Ou(M,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=Ut.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ut.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(F,P,!1))},this.getSize=function(U){return U.set(F,P)},this.setSize=function(U,q,tt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=U,P=q,e.width=Math.floor(U*k),e.height=Math.floor(q*k),tt===!0&&(e.style.width=U+"px",e.style.height=q+"px"),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(F*k,P*k).floor()},this.setDrawingBufferSize=function(U,q,tt){F=U,P=q,k=tt,e.width=Math.floor(U*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(b)},this.getViewport=function(U){return U.copy(j)},this.setViewport=function(U,q,tt,et){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,q,tt,et),St.viewport(b.copy(j).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(ft)},this.setScissor=function(U,q,tt,et){U.isVector4?ft.set(U.x,U.y,U.z,U.w):ft.set(U,q,tt,et),St.scissor(C.copy(ft).multiplyScalar(k).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(U){St.setScissorTest(Dt=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){z=U},this.getClearColor=function(U){return U.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,tt=!0){let et=0;if(U){let Y=!1;if(A!==null){let xt=A.texture.format;Y=xt===Xl||xt===ql||xt===Wl}if(Y){let xt=A.texture.type,wt=xt===Jn||xt===ss||xt===Wr||xt===qr||xt===Gl||xt===Hl,Gt=vt.getClearColor(),zt=vt.getClearAlpha(),Kt=Gt.r,te=Gt.g,jt=Gt.b;wt?(d[0]=Kt,d[1]=te,d[2]=jt,d[3]=zt,B.clearBufferuiv(B.COLOR,0,d)):(m[0]=Kt,m[1]=te,m[2]=jt,m[3]=zt,B.clearBufferiv(B.COLOR,0,m))}else et|=B.COLOR_BUFFER_BIT}q&&(et|=B.DEPTH_BUFFER_BIT),tt&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),vt.dispose(),J.dispose(),Rt.dispose(),rt.dispose(),kt.dispose(),Ft.dispose(),G.dispose(),ct.dispose(),Pt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ri),ot.removeEventListener("sessionend",sd),ps.stop()};function gt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=$.autoReset,q=Tt.enabled,tt=Tt.autoUpdate,et=Tt.needsUpdate,Y=Tt.type;H(),$.autoReset=U,Tt.enabled=q,Tt.autoUpdate=tt,Tt.needsUpdate=et,Tt.type=Y}function ht(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function at(U){let q=U.target;q.removeEventListener("dispose",at),Bt(q)}function Bt(U){se(U),rt.remove(U)}function se(U){let q=rt.get(U).programs;q!==void 0&&(q.forEach(function(tt){Q.releaseProgram(tt)}),U.isShaderMaterial&&Q.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,tt,et,Y,xt){q===null&&(q=dt);let wt=Y.isMesh&&Y.matrixWorld.determinant()<0,Gt=ng(U,q,tt,et,Y);St.setMaterial(et,wt);let zt=tt.index,Kt=1;if(et.wireframe===!0){if(zt=R.getWireframeAttribute(tt),zt===void 0)return;Kt=2}let te=tt.drawRange,jt=tt.attributes.position,de=te.start*Kt,Ae=(te.start+te.count)*Kt;xt!==null&&(de=Math.max(de,xt.start*Kt),Ae=Math.min(Ae,(xt.start+xt.count)*Kt)),zt!==null?(de=Math.max(de,0),Ae=Math.min(Ae,zt.count)):jt!=null&&(de=Math.max(de,0),Ae=Math.min(Ae,jt.count));let Be=Ae-de;if(Be<0||Be===1/0)return;ct.setup(Y,et,Gt,tt,zt);let Fe,Ee=bt;if(zt!==null&&(Fe=L.get(zt),Ee=Jt,Ee.setIndex(Fe)),Y.isMesh)et.wireframe===!0?(St.setLineWidth(et.wireframeLinewidth*Et()),Ee.setMode(B.LINES)):Ee.setMode(B.TRIANGLES);else if(Y.isLine){let Qt=et.linewidth;Qt===void 0&&(Qt=1),St.setLineWidth(Qt*Et()),Y.isLineSegments?Ee.setMode(B.LINES):Y.isLineLoop?Ee.setMode(B.LINE_LOOP):Ee.setMode(B.LINE_STRIP)}else Y.isPoints?Ee.setMode(B.POINTS):Y.isSprite&&Ee.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Qt=Y._multiDrawStarts,ze=Y._multiDrawCounts,_e=Y._multiDrawCount,wn=zt?L.get(zt).bytesPerElement:1,ur=rt.get(et).currentProgram.getUniforms();for(let Tn=0;Tn<_e;Tn++)ur.setValue(B,"_gl_DrawID",Tn),Ee.render(Qt[Tn]/wn,ze[Tn])}else if(Y.isInstancedMesh)Ee.renderInstances(de,Be,Y.count);else if(tt.isInstancedBufferGeometry){let Qt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ze=Math.min(tt.instanceCount,Qt);Ee.renderInstances(de,Be,ze)}else Ee.render(de,Be)};function Pe(U,q,tt){U.transparent===!0&&U.side===ke&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,Co(U,q,tt),U.side=Ii,U.needsUpdate=!0,Co(U,q,tt),U.side=ke):Co(U,q,tt)}this.compile=function(U,q,tt=null){tt===null&&(tt=U),g=Rt.get(tt),g.init(q),v.push(g),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),U!==tt&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let et=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let Gt=xt[wt];Pe(Gt,tt,Y),et.add(Gt)}else Pe(xt,tt,Y),et.add(xt)}),g=v.pop(),et},this.compileAsync=function(U,q,tt=null){let et=this.compile(U,q,tt);return new Promise(Y=>{function xt(){if(et.forEach(function(wt){rt.get(wt).currentProgram.isReady()&&et.delete(wt)}),et.size===0){Y(U);return}setTimeout(xt,10)}Ut.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let be=null;function Si(U){be&&be(U)}function ri(){ps.stop()}function sd(){ps.start()}let ps=new om;ps.setAnimationLoop(Si),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(U){be=U,ot.setAnimationLoop(U),U===null?ps.stop():ps.start()},ot.addEventListener("sessionstart",ri),ot.addEventListener("sessionend",sd),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(q),q=ot.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,q,A),g=Rt.get(U,v.length),g.init(q),v.push(g),Z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Vt.setFromProjectionMatrix(Z,jn,q.reversedDepth),W=this.localClippingEnabled,it=mt.init(this.clippingPlanes,W),x=J.get(U,_.length),x.init(),_.push(x),ot.enabled===!0&&ot.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&_h(xt,q,-1/0,M.sortObjects)}_h(U,q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(O,z),Ct=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ct&&vt.addToRenderList(x,U),this.info.render.frame++,it===!0&&mt.beginShadows();let tt=g.state.shadowsArray;Tt.render(tt,U,q),it===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,Y=x.transmissive;if(g.setupLights(),q.isArrayCamera){let xt=q.cameras;if(Y.length>0)for(let wt=0,Gt=xt.length;wt<Gt;wt++){let zt=xt[wt];ad(et,Y,U,zt)}Ct&&vt.render(U);for(let wt=0,Gt=xt.length;wt<Gt;wt++){let zt=xt[wt];rd(x,U,zt,zt.viewport)}}else Y.length>0&&ad(et,Y,U,q),Ct&&vt.render(U),rd(x,U,q);A!==null&&y===0&&(pt.updateMultisampleRenderTarget(A),pt.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(M,U,q),ct.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],it===!0&&mt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function _h(U,q,tt,et){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)tt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Vt.intersectsSprite(U)){et&&lt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Z);let wt=G.update(U),Gt=U.material;Gt.visible&&x.push(U,wt,Gt,tt,lt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Vt.intersectsObject(U))){let wt=G.update(U),Gt=U.material;if(et&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),lt.copy(U.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),lt.copy(wt.boundingSphere.center)),lt.applyMatrix4(U.matrixWorld).applyMatrix4(Z)),Array.isArray(Gt)){let zt=wt.groups;for(let Kt=0,te=zt.length;Kt<te;Kt++){let jt=zt[Kt],de=Gt[jt.materialIndex];de&&de.visible&&x.push(U,wt,de,tt,lt.z,jt)}}else Gt.visible&&x.push(U,wt,Gt,tt,lt.z,null)}}let xt=U.children;for(let wt=0,Gt=xt.length;wt<Gt;wt++)_h(xt[wt],q,tt,et)}function rd(U,q,tt,et){let Y=U.opaque,xt=U.transmissive,wt=U.transparent;g.setupLightsView(tt),it===!0&&mt.setGlobalState(M.clippingPlanes,tt),et&&St.viewport(b.copy(et)),Y.length>0&&Eo(Y,q,tt),xt.length>0&&Eo(xt,q,tt),wt.length>0&&Eo(wt,q,tt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function ad(U,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new On(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?rs:Jn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let xt=g.state.transmissionRenderTarget[et.id],wt=et.viewport||b;xt.setSize(wt.z*M.transmissionResolutionScale,wt.w*M.transmissionResolutionScale);let Gt=M.getRenderTarget(),zt=M.getActiveCubeFace(),Kt=M.getActiveMipmapLevel();M.setRenderTarget(xt),M.getClearColor(D),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),Ct&&vt.render(tt);let te=M.toneMapping;M.toneMapping=Ui;let jt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),it===!0&&mt.setGlobalState(M.clippingPlanes,et),Eo(U,tt,et),pt.updateMultisampleRenderTarget(xt),pt.updateRenderTargetMipmap(xt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ae=0,Be=q.length;Ae<Be;Ae++){let Fe=q[Ae],Ee=Fe.object,Qt=Fe.geometry,ze=Fe.material,_e=Fe.group;if(ze.side===ke&&Ee.layers.test(et.layers)){let wn=ze.side;ze.side=je,ze.needsUpdate=!0,od(Ee,tt,et,Qt,ze,_e),ze.side=wn,ze.needsUpdate=!0,de=!0}}de===!0&&(pt.updateMultisampleRenderTarget(xt),pt.updateRenderTargetMipmap(xt))}M.setRenderTarget(Gt,zt,Kt),M.setClearColor(D,N),jt!==void 0&&(et.viewport=jt),M.toneMapping=te}function Eo(U,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,xt=U.length;Y<xt;Y++){let wt=U[Y],Gt=wt.object,zt=wt.geometry,Kt=wt.group,te=wt.material;te.allowOverride===!0&&et!==null&&(te=et),Gt.layers.test(tt.layers)&&od(Gt,q,tt,zt,te,Kt)}}function od(U,q,tt,et,Y,xt){U.onBeforeRender(M,q,tt,et,Y,xt),U.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(M,q,tt,et,U,xt),Y.transparent===!0&&Y.side===ke&&Y.forceSinglePass===!1?(Y.side=je,Y.needsUpdate=!0,M.renderBufferDirect(tt,q,et,Y,U,xt),Y.side=Ii,Y.needsUpdate=!0,M.renderBufferDirect(tt,q,et,Y,U,xt),Y.side=ke):M.renderBufferDirect(tt,q,et,Y,U,xt),U.onAfterRender(M,q,tt,et,Y,xt)}function Co(U,q,tt){q.isScene!==!0&&(q=dt);let et=rt.get(U),Y=g.state.lights,xt=g.state.shadowsArray,wt=Y.state.version,Gt=Q.getParameters(U,Y.state,xt,q,tt),zt=Q.getProgramCacheKey(Gt),Kt=et.programs;et.environment=U.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(U.isMeshStandardMaterial?Ft:kt).get(U.envMap||et.environment),et.envMapRotation=et.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Kt===void 0&&(U.addEventListener("dispose",at),Kt=new Map,et.programs=Kt);let te=Kt.get(zt);if(te!==void 0){if(et.currentProgram===te&&et.lightsStateVersion===wt)return cd(U,Gt),te}else Gt.uniforms=Q.getUniforms(U),U.onBeforeCompile(Gt,M),te=Q.acquireProgram(Gt,zt),Kt.set(zt,te),et.uniforms=Gt.uniforms;let jt=et.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(jt.clippingPlanes=mt.uniform),cd(U,Gt),et.needsLights=sg(U),et.lightsStateVersion=wt,et.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.directionalShadowMap.value=Y.state.directionalShadowMap,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotShadowMap.value=Y.state.spotShadowMap,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMap.value=Y.state.pointShadowMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=te,et.uniformsList=null,te}function ld(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=$r.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function cd(U,q){let tt=rt.get(U);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function ng(U,q,tt,et,Y){q.isScene!==!0&&(q=dt),pt.resetTextureUnits();let xt=q.fog,wt=et.isMeshStandardMaterial?q.environment:null,Gt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ss,zt=(et.isMeshStandardMaterial?Ft:kt).get(et.envMap||wt),Kt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,te=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),jt=!!tt.morphAttributes.position,de=!!tt.morphAttributes.normal,Ae=!!tt.morphAttributes.color,Be=Ui;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Be=M.toneMapping);let Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ee=Fe!==void 0?Fe.length:0,Qt=rt.get(et),ze=g.state.lights;if(it===!0&&(W===!0||U!==S)){let mn=U===S&&et.id===w;mt.setState(et,U,mn)}let _e=!1;et.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ze.state.version||Qt.outputColorSpace!==Gt||Y.isBatchedMesh&&Qt.batching===!1||!Y.isBatchedMesh&&Qt.batching===!0||Y.isBatchedMesh&&Qt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Qt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Qt.instancing===!1||!Y.isInstancedMesh&&Qt.instancing===!0||Y.isSkinnedMesh&&Qt.skinning===!1||!Y.isSkinnedMesh&&Qt.skinning===!0||Y.isInstancedMesh&&Qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Qt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Qt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Qt.instancingMorph===!1&&Y.morphTexture!==null||Qt.envMap!==zt||et.fog===!0&&Qt.fog!==xt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==mt.numPlanes||Qt.numIntersection!==mt.numIntersection)||Qt.vertexAlphas!==Kt||Qt.vertexTangents!==te||Qt.morphTargets!==jt||Qt.morphNormals!==de||Qt.morphColors!==Ae||Qt.toneMapping!==Be||Qt.morphTargetsCount!==Ee)&&(_e=!0):(_e=!0,Qt.__version=et.version);let wn=Qt.currentProgram;_e===!0&&(wn=Co(et,q,Y));let ur=!1,Tn=!1,ha=!1,Ne=wn.getUniforms(),zn=Qt.uniforms;if(St.useProgram(wn.program)&&(ur=!0,Tn=!0,ha=!0),et.id!==w&&(w=et.id,Tn=!0),ur||S!==U){St.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ne.setValue(B,"projectionMatrix",U.projectionMatrix),Ne.setValue(B,"viewMatrix",U.matrixWorldInverse);let vn=Ne.map.cameraPosition;vn!==void 0&&vn.setValue(B,nt.setFromMatrixPosition(U.matrixWorld)),Nt.logarithmicDepthBuffer&&Ne.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ne.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),S!==U&&(S=U,Tn=!0,ha=!0)}if(Y.isSkinnedMesh){Ne.setOptional(B,Y,"bindMatrix"),Ne.setOptional(B,Y,"bindMatrixInverse");let mn=Y.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ne.setValue(B,"boneTexture",mn.boneTexture,pt))}Y.isBatchedMesh&&(Ne.setOptional(B,Y,"batchingTexture"),Ne.setValue(B,"batchingTexture",Y._matricesTexture,pt),Ne.setOptional(B,Y,"batchingIdTexture"),Ne.setValue(B,"batchingIdTexture",Y._indirectTexture,pt),Ne.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ne.setValue(B,"batchingColorTexture",Y._colorsTexture,pt));let Nn=tt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ut.update(Y,tt,wn),(Tn||Qt.receiveShadow!==Y.receiveShadow)&&(Qt.receiveShadow=Y.receiveShadow,Ne.setValue(B,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(zn.envMap.value=zt,zn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(zn.envMapIntensity.value=q.environmentIntensity),Tn&&(Ne.setValue(B,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&ig(zn,ha),xt&&et.fog===!0&&K.refreshFogUniforms(zn,xt),K.refreshMaterialUniforms(zn,et,k,P,g.state.transmissionRenderTarget[U.id]),$r.upload(B,ld(Qt),zn,pt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&($r.upload(B,ld(Qt),zn,pt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ne.setValue(B,"center",Y.center),Ne.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ne.setValue(B,"normalMatrix",Y.normalMatrix),Ne.setValue(B,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let mn=et.uniformsGroups;for(let vn=0,Mh=mn.length;vn<Mh;vn++){let ms=mn[vn];Pt.update(ms,wn),Pt.bind(ms,wn)}}return wn}function ig(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function sg(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,q,tt){let et=rt.get(U);et.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),rt.get(U.texture).__webglTexture=q,rt.get(U.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let tt=rt.get(U);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0};let rg=B.createFramebuffer();this.setRenderTarget=function(U,q=0,tt=0){A=U,T=q,y=tt;let et=!0,Y=null,xt=!1,wt=!1;if(U){let zt=rt.get(U);if(zt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(zt.__webglFramebuffer===void 0)pt.setupRenderTarget(U);else if(zt.__hasExternalTextures)pt.rebindTextures(U,rt.get(U.texture).__webglTexture,rt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let jt=U.depthTexture;if(zt.__boundDepthTexture!==jt){if(jt!==null&&rt.has(jt)&&(U.width!==jt.image.width||U.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(U)}}let Kt=U.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(wt=!0);let te=rt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(te[q])?Y=te[q][tt]:Y=te[q],xt=!0):U.samples>0&&pt.useMultisampledRTT(U)===!1?Y=rt.get(U).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[tt]:Y=te,b.copy(U.viewport),C.copy(U.scissor),I=U.scissorTest}else b.copy(j).multiplyScalar(k).floor(),C.copy(ft).multiplyScalar(k).floor(),I=Dt;if(tt!==0&&(Y=rg),St.bindFramebuffer(B.FRAMEBUFFER,Y)&&et&&St.drawBuffers(U,Y),St.viewport(b),St.scissor(C),St.setScissorTest(I),xt){let zt=rt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,zt.__webglTexture,tt)}else if(wt){let zt=q;for(let Kt=0;Kt<U.textures.length;Kt++){let te=rt.get(U.textures[Kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Kt,te.__webglTexture,tt,zt)}}else if(U!==null&&tt!==0){let zt=rt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,tt)}w=-1},this.readRenderTargetPixels=function(U,q,tt,et,Y,xt,wt,Gt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&wt!==void 0&&(zt=zt[wt]),zt){St.bindFramebuffer(B.FRAMEBUFFER,zt);try{let Kt=U.textures[Gt],te=Kt.format,jt=Kt.type;if(!Nt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-et&&tt>=0&&tt<=U.height-Y&&(U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Gt),B.readPixels(q,tt,et,Y,Wt.convert(te),Wt.convert(jt),xt))}finally{let Kt=A!==null?rt.get(A).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(U,q,tt,et,Y,xt,wt,Gt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&wt!==void 0&&(zt=zt[wt]),zt)if(q>=0&&q<=U.width-et&&tt>=0&&tt<=U.height-Y){St.bindFramebuffer(B.FRAMEBUFFER,zt);let Kt=U.textures[Gt],te=Kt.format,jt=Kt.type;if(!Nt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Gt),B.readPixels(q,tt,et,Y,Wt.convert(te),Wt.convert(jt),0);let Ae=A!==null?rt.get(A).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Ae);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dp(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.deleteBuffer(de),B.deleteSync(Be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,tt=0){let et=Math.pow(2,-tt),Y=Math.floor(U.image.width*et),xt=Math.floor(U.image.height*et),wt=q!==null?q.x:0,Gt=q!==null?q.y:0;pt.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,wt,Gt,Y,xt),St.unbindTexture()};let ag=B.createFramebuffer(),og=B.createFramebuffer();this.copyTextureToTexture=function(U,q,tt=null,et=null,Y=0,xt=null){xt===null&&(Y!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Y,Y=0):xt=0);let wt,Gt,zt,Kt,te,jt,de,Ae,Be,Fe=U.isCompressedTexture?U.mipmaps[xt]:U.image;if(tt!==null)wt=tt.max.x-tt.min.x,Gt=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,Kt=tt.min.x,te=tt.min.y,jt=tt.isBox3?tt.min.z:0;else{let Nn=Math.pow(2,-Y);wt=Math.floor(Fe.width*Nn),Gt=Math.floor(Fe.height*Nn),U.isDataArrayTexture?zt=Fe.depth:U.isData3DTexture?zt=Math.floor(Fe.depth*Nn):zt=1,Kt=0,te=0,jt=0}et!==null?(de=et.x,Ae=et.y,Be=et.z):(de=0,Ae=0,Be=0);let Ee=Wt.convert(q.format),Qt=Wt.convert(q.type),ze;q.isData3DTexture?(pt.setTexture3D(q,0),ze=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(pt.setTexture2DArray(q,0),ze=B.TEXTURE_2D_ARRAY):(pt.setTexture2D(q,0),ze=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let _e=B.getParameter(B.UNPACK_ROW_LENGTH),wn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ur=B.getParameter(B.UNPACK_SKIP_PIXELS),Tn=B.getParameter(B.UNPACK_SKIP_ROWS),ha=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Fe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Fe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Kt),B.pixelStorei(B.UNPACK_SKIP_ROWS,te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let Ne=U.isDataArrayTexture||U.isData3DTexture,zn=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let Nn=rt.get(U),mn=rt.get(q),vn=rt.get(Nn.__renderTarget),Mh=rt.get(mn.__renderTarget);St.bindFramebuffer(B.READ_FRAMEBUFFER,vn.__webglFramebuffer),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mh.__webglFramebuffer);for(let ms=0;ms<zt;ms++)Ne&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.get(U).__webglTexture,Y,jt+ms),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.get(q).__webglTexture,xt,Be+ms)),B.blitFramebuffer(Kt,te,wt,Gt,de,Ae,wt,Gt,B.DEPTH_BUFFER_BIT,B.NEAREST);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||rt.has(U)){let Nn=rt.get(U),mn=rt.get(q);St.bindFramebuffer(B.READ_FRAMEBUFFER,ag),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,og);for(let vn=0;vn<zt;vn++)Ne?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nn.__webglTexture,Y,jt+vn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nn.__webglTexture,Y),zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,xt,Be+vn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,xt),Y!==0?B.blitFramebuffer(Kt,te,wt,Gt,de,Ae,wt,Gt,B.COLOR_BUFFER_BIT,B.NEAREST):zn?B.copyTexSubImage3D(ze,xt,de,Ae,Be+vn,Kt,te,wt,Gt):B.copyTexSubImage2D(ze,xt,de,Ae,Kt,te,wt,Gt);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zn?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(ze,xt,de,Ae,Be,wt,Gt,zt,Ee,Qt,Fe.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,xt,de,Ae,Be,wt,Gt,zt,Ee,Fe.data):B.texSubImage3D(ze,xt,de,Ae,Be,wt,Gt,zt,Ee,Qt,Fe):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,de,Ae,wt,Gt,Ee,Qt,Fe.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,de,Ae,Fe.width,Fe.height,Ee,Fe.data):B.texSubImage2D(B.TEXTURE_2D,xt,de,Ae,wt,Gt,Ee,Qt,Fe);B.pixelStorei(B.UNPACK_ROW_LENGTH,_e),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ur),B.pixelStorei(B.UNPACK_SKIP_ROWS,Tn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ha),xt===0&&q.generateMipmaps&&B.generateMipmap(ze),St.unbindTexture()},this.initRenderTarget=function(U){rt.get(U).__webglFramebuffer===void 0&&pt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?pt.setTextureCube(U,0):U.isData3DTexture?pt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?pt.setTexture2DArray(U,0):pt.setTexture2D(U,0),St.unbindTexture()},this.resetState=function(){T=0,y=0,A=null,St.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var We=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,Cc;function Rc(){return Cc||(Cc=new li().load(We("stars.webp")),Cc.wrapS=nn),Cc}var me={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},a={};for(let h in r)s[h]!==void 0&&(a[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:a});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},k2={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function Gu(n){let t=k2[n];if(!t)throw new Error("Unknown texture format "+n);return t}function fm(n){let t=Gu(n).sample;return t==="unfilterable-float"&&me.hasFloat32Filterable?"float":t}var z2=0,Vs=class{constructor(t={}){this.id=z2++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return fm(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=me.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;me.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:a=null,x:o=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=Gu(this.format).bytes,h=r||Math.max(1,this.width>>e),f=a||Math.max(1,this.height>>e),p=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),u=t instanceof ArrayBuffer?t:t.buffer,d=t instanceof ArrayBuffer?0:t.byteOffset;me.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:o,y:c,z:i}},u,{offset:d,bytesPerRow:h*l,rowsPerImage:f},{width:h,height:f,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var dm={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function N2(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!dm[t[1]])throw new Error("Unsupported uniform type "+n);let e=dm[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function pm(n,t,e,i,s,r){let{base:a}=s,o=a.int?e:a.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){o[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(a.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){o[i]=r.r,o[i+1]=r.g,o[i+2]=r.b,a.n===4&&(o[i+3]=1);return}if(r.isVector2){o[i]=r.x,o[i+1]=r.y;return}if(r.isVector3){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z,o[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,a.n);c++)o[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var B2=0,as=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=B2++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let o in e){let c=e[o],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,f=N2(l),p=f.base.align;r=Math.max(r,p),s=Math.ceil(s/p)*p;let u=f.count?Math.ceil(f.base.size/16)*16:f.base.size,d=f.count?u*f.count:f.base.size;this.layout[o]={offset:s,type:f,typeStr:l,stride:u,size:d},this.order.push(o),this.fields[o]={value:h!==void 0?h:O2(f)},s+=d}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(o,c)=>a.fields[c]&&a.fields[c].value,set:(o,c,l)=>(a.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let a=0;a<r.length;a++){let{name:o,o:c,type:l,stride:h,count:f,n:p}=r[a],u=s[o].value;if(typeof u=="number"){(l.base.int?i:l.base.uint?e:t)[c]=u;continue}if(f){if(!u)continue;if(typeof u[0]=="number"){let d=l.base.int?i:l.base.uint?e:t,m=Math.min(f,u.length/p);for(let x=0;x<m;x++){let g=c+x*h,_=x*p,v=Math.min(p,u.length-_);for(let M=0;M<v;M++)d[g+M]=u[_+M]}}else{let d=Math.min(f,u.length);for(let m=0;m<d;m++)pm(t,e,i,c+m*h,l,u[m])}}else pm(t,e,i,c,l,u)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=me.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let a=0;a<i.length;a++)if(i[a]!==s[a]){r=!0;break}return r&&(s.set(i),me.queue.writeBuffer(e,0,this.data)),e}};function O2(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var Mm=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],V2=0,Pc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:a=null}){this.id=V2++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[a||G2(r.structName)]={uniform:r}),this.isShaderModule=!0}};function G2(n){return n[0].toLowerCase()+n.slice(1)}function H2(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function mm(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,a=o=>{o=o.trim();let c;if(c=/^!\s*(\w+)$/.exec(o))return!gm(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(o)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(o)?o.split("||").some(l=>a(l)):/&&/.test(o)?o.split("&&").every(l=>a(l)):gm(t[o])};for(let o of e){let c=o.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),f;l[1]==="ifdef"?f=t[l[2].trim()]!==void 0:l[1]==="ifndef"?f=t[l[2].trim()]===void 0:f=a(l[2]),s.push({active:h&&f,taken:f,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],f=!h.taken&&a(l[1]);h.active=h.parent&&f,h.taken=h.taken||f;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(o)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function gm(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function Kn(n){return typeof n=="function"?n():n}function W2(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=Kn(t.storage),a=t.access||"read",o=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:a==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:a==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${a==="read"?"read":"read_write"}> ${n}: ${o};`}}if(t.storageTexture){let r=Kn(t.storageTexture),a=t.access||"write",o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:a==="write"?"write-only":a==="read"?"read-only":"read-write",format:r.format,viewDimension:o}},decl:`var ${n}: texture_storage_${o.replace("-","_")}<${r.format}, ${a}>;`}}if(t.texture){let r=Kn(t.texture),a=t.viewDimension||t.view?.dimension||r.defaultViewDimension,o=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(a);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${a.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:o,viewDimension:a,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function q2(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:Kn(n.uniformBuffer)};if(n.storage){let t=Kn(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return Kn(n.storageTexture).view(n.view||{dimension:n.viewDimension||Kn(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=Kn(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?me.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var bm=0,Sm=1,wm=2,Tm=3,X2=4;function Y2(n){return n.uniform?bm:n.uniformBuffer?Sm:n.storage?wm:n.storageTexture||n.texture?Tm:X2}var Z2=4,xm=new Map;function $2(n,t){let e=JSON.stringify(n),i=xm.get(e);return i||(i=me.device.createBindGroupLayout({label:t,entries:n}),xm.set(e,i)),i}var $a=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(o=>W2(o,t[o],e)),s)for(let o=0;o<this.names.length;o++){let c=this.described[o].layout,l=s[this.names[o]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let o=0;o<this.names.length;o++){let c=this.described[o];r.has(this.names[o])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=$2(this.described.map((o,c)=>({binding:c,...o.layout})),i),this.group=null;let a=this.names.length;this._specs=this.names.map(o=>t[o]),this._kinds=this._specs.map(Y2),this._blocks=this._specs.filter(o=>o.uniform).map(o=>o.uniform),this._objs=new Array(a).fill(null),this._vers=new Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,a=e.length;for(let h=0;h<a;h++){let f=e[h],p=null,u=0;switch(i[h]){case bm:p=f.uniform;break;case Sm:p=Kn(f.uniformBuffer);break;case wm:p=Kn(f.storage),p.getGPU&&(p.getGPU(),u=p.version);break;case Tm:p=Kn(f.storageTexture||f.texture),p&&p.getGPU&&(p.getGPU(),u=p.version);break;default:p=f.sampler}s[h]=p,r[h]=u}let o=this._blocks;for(let h=0;h<o.length;h++)o[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let f=c[h];if(!(f===this._entry||!this._matches(f)))return this._entry=f,this.group=f.group,this.group}let l=new Array(a);for(let h=0;h<a;h++)l[h]={binding:h,resource:q2(e[h])};return this.group=me.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>Z2&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let a=0;a<e.length;a++)if(e[a]!==s[a]||i[a]!==r[a])return!1;return!0}},Hu=null,Qr=null;function Am(n){Hu=n,Qr=null}function Em(n){if(Qr||(Qr={}),!Qr[n]){let t={frame:{uniform:Hu}};for(let[e,i,s]of Mm)t[e]={sampler:i,samplerType:s};Qr[n]=new $a(t,n,"group0-"+n)}return Qr[n]}var ym=new WeakMap;function Cm(n,t="render"){if(n===Hu)return Em(t);let e=ym.get(n);if(e||ym.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,a]of Mm)i[s]={sampler:r,samplerType:a};e[t]=new $a(i,t,"group0-"+n.label)}return e[t]}function Rm({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:a=""}){let o=H2(n),c={};for(let m of o)for(let x in m.bindings){if(c[x]&&c[x]!==m.bindings[x]&&!j2(c[x],m.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${m.name})`);c[x]=m.bindings[x]}for(let m in t)c[m]=t[m];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let m="";for(let y of o)m+=y.code+`
`;let x=mm(m+e,i),g=vm(x,"vs"),_=/@fragment\s+fn\s+fs\b/.test(x)?vm(x,"fs"):null;l={};for(let y in c)!g.has(y)&&(!_||_.has(y))?l[y]="fragment":_&&!_.has(y)&&g.has(y)&&(l[y]="vertex");h=new Set;let v=me.limits||{},M=(v.maxUniformBuffersPerShaderStage||12)-2,E={vertex:v.maxStorageBuffersInVertexStage??4,fragment:v.maxStorageBuffersInFragmentStage??v.maxStorageBuffersPerShaderStage??8},T=(y,A)=>!l[y]||l[y]===A;for(let y of["fragment","vertex"]){let A=Object.keys(c).filter(b=>c[b].uniform&&T(b,y)&&!h.has(b)),w=Object.keys(c).filter(b=>(c[b].storage||h.has(b))&&T(b,y)).length;A.sort((b,C)=>(l[b]===y?0:1)-(l[C]===y?0:1));let S=A.length;for(let b of A){if(S<=M||w>=E[y])break;h.add(b),w++,S--}}}let f=new $a(c,s,r+".g1",l,h),p=Em(s),u=[...new Set([...p.structs(),...f.structs()])],d="";me.features.has("shader-f16")&&i.F16&&(d+=`enable f16;
`),i.CLIP_DISTANCES&&(d+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(a)||(d+=`diagnostic( off, derivative_uniformity );
`),d+=a,d+=u.map(m=>m.wgsl).join(`
`)+`
`,d+=p.declarations(0)+`
`,d+=f.declarations(1)+`
`;for(let m of o)d+=`// ---- ${m.name}
${m.code}
`;return d+=e,{code:mm(d,i),bindings:f,group0:p,modules:o}}function vm(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let p=n[h];if(p==="{")l++;else if(p==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,a=[t],o=new Set;for(;a.length;){let c=a.pop();if(!(o.has(c)||!e.has(c))){o.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!o.has(l)&&a.push(l)}}return r}function j2(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var _m=new Map;function Pm(n,t){let e=_m.get(n);return e||(e=me.device.createShaderModule({label:t,code:n}),_m.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(a=>a.type==="error");if(!s.length)return;let r=n.split(`
`);for(let a of s){let o=Math.max(0,a.lineNum-4),c=Math.min(r.length,a.lineNum+2),l=r.slice(o,c).map((h,f)=>`${o+f+1}${o+f+1===a.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${a.lineNum}:${a.linePos}): ${a.message}
${l}`)}}),e)}var Y3=Math.PI/180,Z3=180/Math.PI,Q2=[];for(let n=0;n<256;n++)Q2[n]=(n<16?"0":"")+n.toString(16);var Hn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hn.prototype.isVector2=!0;var di=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=J2}static slerpFlat(t,e,i,s,r,a,o){let c=new n().fromArray(i,s),l=new n().fromArray(r,a);c.slerp(l,o).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),f=Math.sin(s/2),p=Math.sin(r/2);switch(a){case"XYZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"YXZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"ZXY":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"ZYX":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"YZX":this._x=h*c*l+o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l-h*f*p;break;case"XZY":this._x=h*c*l-o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l+h*f*p;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+a)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,f=t._w;if(o<0&&(c=-c,l=-l,h=-h,f=-f,o=-o),o>=1)return this;let p=1-o*o;if(p<=Number.EPSILON){let g=1-e;return this._w=g*a+e*f,this._x=g*i+e*c,this._y=g*s+e*l,this._z=g*r+e*h,this.normalize()}let u=Math.sqrt(p),d=Math.atan2(u,o),m=Math.sin((1-e)*d)/u,x=Math.sin(e*d)/u;return this._w=a*m+f*x,this._x=i*m+c*x,this._y=s*m+l*x,this._z=r*m+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function J2(){}di.prototype.isQuaternion=!0;var Im=new di,re=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};re.prototype.isVector3=!0;var Gs=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gs.prototype.isVector4=!0;var Hs=2001,Wu=new re,os=new re,Ic=new re,In=new re,K2=new di,Lm=new re(1,1,1),Dm=new re,ti=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/Wu.setFromMatrixColumn(t,0).length(),r=1/Wu.setFromMatrixColumn(t,1).length(),a=1/Wu.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(Dm,K2.setFromEuler(t,!1),Lm)}makeRotationFromQuaternion(t){return this.compose(Dm,t,Lm)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),os.crossVectors(i,In),os.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),os.crossVectors(i,In)),os.normalize(),Ic.crossVectors(In,os),s[0]=os.x,s[4]=Ic.x,s[8]=In.x,s[1]=os.y,s[5]=Ic.y,s[9]=In.y,s[2]=os.z,s[6]=Ic.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],_=i[3],v=i[7],M=i[11],E=i[15],T=s[0],y=s[4],A=s[8],w=s[12],S=s[1],b=s[5],C=s[9],I=s[13],D=s[2],N=s[6],F=s[10],P=s[14],k=s[3],O=s[7],z=s[11],j=s[15];return r[0]=a*T+o*S+c*D+l*k,r[4]=a*y+o*b+c*N+l*O,r[8]=a*A+o*C+c*F+l*z,r[12]=a*w+o*I+c*P+l*j,r[1]=h*T+f*S+p*D+u*k,r[5]=h*y+f*b+p*N+u*O,r[9]=h*A+f*C+p*F+u*z,r[13]=h*w+f*I+p*P+u*j,r[2]=d*T+m*S+x*D+g*k,r[6]=d*y+m*b+x*N+g*O,r[10]=d*A+m*C+x*F+g*z,r[14]=d*w+m*I+x*P+g*j,r[3]=_*T+v*S+M*D+E*k,r[7]=_*y+v*b+M*N+E*O,r[11]=_*A+v*C+M*F+E*z,r[15]=_*w+v*I+M*P+E*j,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15],_=p*g-u*x,v=f*g-u*m,M=f*x-p*m,E=h*g-u*d,T=h*x-p*d,y=h*m-f*d;return e*(o*_-c*v+l*M)-i*(a*_-c*E+l*T)+s*(a*v-o*E+l*y)-r*(a*M-o*T+c*y)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],_=e*o-i*a,v=e*c-s*a,M=e*l-r*a,E=i*c-s*o,T=i*l-r*o,y=s*l-r*c,A=h*m-f*d,w=h*x-p*d,S=h*g-u*d,b=f*x-p*m,C=f*g-u*m,I=p*g-u*x,D=_*I-v*C+M*b+E*S-T*w+y*A;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(o*I-c*C+l*b)*N,t[1]=(s*C-i*I-r*b)*N,t[2]=(m*y-x*T+g*E)*N,t[3]=(p*T-f*y-u*E)*N,t[4]=(c*S-a*I-l*w)*N,t[5]=(e*I-s*S+r*w)*N,t[6]=(x*M-d*y-g*v)*N,t[7]=(h*y-p*M+u*v)*N,t[8]=(a*C-o*S+l*A)*N,t[9]=(i*S-e*C-r*A)*N,t[10]=(d*T-m*M+g*_)*N,t[11]=(f*M-h*T-u*_)*N,t[12]=(o*w-a*b-c*A)*N,t[13]=(e*b-i*w+s*A)*N,t[14]=(m*v-d*E-x*_)*N,t[15]=(h*E-f*v+p*_)*N,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,_=c*l,v=c*h,M=c*f,E=i.x,T=i.y,y=i.z;return s[0]=(1-(m+g))*E,s[1]=(u+M)*E,s[2]=(d-v)*E,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(p+g))*T,s[6]=(x+_)*T,s[7]=0,s[8]=(d+v)*y,s[9]=(x-_)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),a=Math.hypot(s[4],s[5],s[6]),o=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=tM.copy(this),l=c.elements,h=1/r,f=1/a,p=1/o;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=f,l[5]*=f,l[6]*=f,l[8]*=p,l[9]*=p,l[10]*=p,e.setFromRotationMatrix(c),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hs,c=!0){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m,x=a===1/0;if(c){if(o!==Hs)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");d=x?0:r/(a-r),m=x?r:a*r/(a-r)}else o===Hs?(d=x?-1:-a/(a-r),m=x?-r:-a*r/(a-r)):(d=x?-1:-(a+r)/(a-r),m=x?-2*r:-2*a*r/(a-r));return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hs,c=!0){let l=this.elements,h=1/(e-t),f=1/(i-s),p=1/(a-r),u=(e+t)*h,d=(i+s)*f,m,x;return c?(m=a*p,x=p):o===Hs?(m=-r*p,x=-p):(m=-(a+r)*p,x=-2*p),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};ti.prototype.isMatrix4=!0;var tM=new ti;var Fm=new ti,Um=new di,Jr=n=>Math.max(-1,Math.min(1,n)),ja=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=eM}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10],d=.9999999;switch(e){case"XYZ":this._y=Math.asin(Jr(o)),Math.abs(o)<d?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jr(h)),Math.abs(h)<d?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jr(p)),Math.abs(p)<d?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jr(f)),Math.abs(f)<d?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jr(c)),Math.abs(c)<d?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Jr(a)),Math.abs(a)<d?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Um.setFromEuler(this),this.setFromQuaternion(Um,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function eM(){}ja.DEFAULT_ORDER="XYZ";ja.prototype.isEuler=!0;var Ws=class n{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],_=s[1],v=s[4],M=s[7],E=s[2],T=s[5],y=s[8];return r[0]=a*m+o*_+c*E,r[3]=a*x+o*v+c*T,r[6]=a*g+o*M+c*y,r[1]=l*m+h*_+f*E,r[4]=l*x+h*v+f*T,r[7]=l*g+h*M+f*y,r[2]=p*m+u*_+d*E,r[5]=p*x+u*v+d*T,r[8]=p*g+u*M+d*y,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1)}scale(t,e){return this.premultiply(qu.makeScale(t,e))}rotate(t){return this.premultiply(qu.makeRotation(-t))}translate(t,e){return this.premultiply(qu.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};Ws.prototype.isMatrix3=!0;var qu=new Ws;var pi="srgb",Ja="srgb-linear",qs=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Ln=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,Qa=n=>Math.max(0,Math.min(1,n)),nM=(n,t)=>(n%t+t)%t;function Xu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Lc={h:0,s:0,l:0},mi=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=Ja){return s===pi&&(t=qs(t),e=qs(e),i=qs(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=Ja){if(t=nM(t,1),e=Qa(e),i=Qa(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;return this.setRGB(Xu(a,r,t+1/3),Xu(a,r,t),Xu(a,r,t-1/3),s)}setStyle(t,e=pi){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(Yu[t.toLowerCase()]!==void 0)return this.setHex(Yu[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=pi){let e=this.r,i=this.g,s=this.b;return t===pi&&(e=Ln(e),i=Ln(i),s=Ln(s)),Math.round(Qa(e)*255)*65536+Math.round(Qa(i)*255)*256+Math.round(Qa(s)*255)}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ja){let i=this.r,s=this.g,r=this.b;e===pi&&(i=Ln(i),s=Ln(s),r=Ln(r));let a=Math.max(i,s,r),o=Math.min(i,s,r),c=0,l=0,h=(o+a)/2;if(o!==a){let f=a-o;l=h<=.5?f/(a+o):f/(2-a-o),a===i?c=(s-r)/f+(s<r?6:0):a===s?c=(r-i)/f+2:c=(i-s)/f+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ja){return t.r=this.r,t.g=this.g,t.b=this.b,e===pi&&(t.r=Ln(t.r),t.g=Ln(t.g),t.b=Ln(t.b)),t}getStyle(t=pi){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(Lc),this.setHSL(Lc.h+t,Lc.s+e,Lc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};mi.prototype.isColor=!0;var Yu={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};mi.NAMES=Yu;var gi=new re,zi=Array.from({length:8},()=>new re),Xs=class n{constructor(t=new re(1/0,1/0,1/0),e=new re(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return gi.copy(e).multiplyScalar(.5),this.min.copy(t).sub(gi),this.max.copy(t).add(gi),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(gi.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),km.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(km)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return zi[0].set(e.x,e.y,e.z).applyMatrix4(t),zi[1].set(e.x,e.y,i.z).applyMatrix4(t),zi[2].set(e.x,i.y,e.z).applyMatrix4(t),zi[3].set(e.x,i.y,i.z).applyMatrix4(t),zi[4].set(i.x,e.y,e.z).applyMatrix4(t),zi[5].set(i.x,e.y,i.z).applyMatrix4(t),zi[6].set(i.x,i.y,e.z).applyMatrix4(t),zi[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(zi)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};Xs.prototype.isBox3=!0;var km=new Xs;var iM=new Xs,Zu=new re,Ka=class n{constructor(t=new re,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):iM.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zu.subVectors(t,this.center);let e=Zu.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zu,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};Ka.prototype.isSphere=!0;var zm=new re,sM=new re,rM=new Ws,to=class n{constructor(t=new re(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=zm.subVectors(i,e).cross(sM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||rM.getNormalMatrix(t),s=this.coplanarPoint(zm).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};to.prototype.isPlane=!0;var Dc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let a=this.getPoint(r/t);s+=a.distanceTo(i),e.push(s),i=a}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],a=0,o=s-1;for(;a<=o;){let f=Math.floor(a+(o-a)/2),p=i[f]-r;if(p<0)a=f+1;else if(p>0)o=f-1;else{o=f;break}}let c=o;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new re){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),a=this.getPoint(s),o=this.getPoint(r);return e.copy(o).sub(a).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new re,s=[],r=[],a=[],o=new re,c=new ti;for(let u=0;u<=t;u++)s[u]=this.getTangentAt(u/t,new re);r[0]=new re,a[0]=new re;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Math.max(-1,Math.min(1,s[u-1].dot(s[u]))));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}};function Nm(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function $u(n,t,e,i,s,r){Nm(n,e,i,r*(i-t),r*(s-e))}function ju(n,t,e,i,s,r,a,o){let c=(e-t)/r-(i-t)/(r+a)+(i-e)/a,l=(i-e)/a-(s-e)/(a+o)+(s-i)/o;c*=a,l*=a,Nm(n,e,i,c,l)}var Qu=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),Ju=[0,0,0,0],Ku=[0,0,0,0],tf=[0,0,0,0],oM=new re,lM=new re,Fc=class n extends Dc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new re){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:c=oM.subVectors(i[0],i[1]).add(i[0]);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:l=lM.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);d<1e-4&&(d=1),u<1e-4&&(u=d),m<1e-4&&(m=d),ju(Ju,c.x,h.x,f.x,l.x,u,d,m),ju(Ku,c.y,h.y,f.y,l.y,u,d,m),ju(tf,c.z,h.z,f.z,l.z,u,d,m)}else $u(Ju,c.x,h.x,f.x,l.x,this.tension),$u(Ku,c.y,h.y,f.y,l.y,this.tension),$u(tf,c.z,h.z,f.z,l.z,this.tension);return e.set(Qu(Ju,o),Qu(Ku,o),Qu(tf,o))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};Fc.prototype.isCatmullRomCurve3=!0;var cM=new Float32Array(1),PT=new Uint32Array(cM.buffer);var hM={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new re],near:["f32",.1],prevCameraPos:["vec3f",new re],far:["f32",6e4],resolution:["vec2f",new Hn(1,1)],invResolution:["vec2f",new Hn(1,1)],outputResolution:["vec2f",new Hn(1,1)],jitter:["vec2f",new Hn],prevJitter:["vec2f",new Hn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new re(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new mi(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new mi(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new mi(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new re(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new re(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Hn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new Gs]};var eo=new as("Frame",hM,{label:"frame"});Am(eo);var pn=eo.fields,cA={time:pn.time,dt:pn.dt,seaLevel:pn.seaLevel,sunDir:pn.sunDir,sunColor:pn.sunColor,skyIrradiance:pn.skyIrradiance,horizonColor:pn.horizonColor,waterAbsorption:pn.waterAbsorption,waterScattering:pn.waterScattering,cameraUnderwater:pn.cameraUnderwater,cameraWaterHeight:pn.cameraWaterHeight,exposure:pn.exposure,windDir:pn.windDir,windSpeed:pn.windSpeed,night:pn.night,envIntensity:pn.envIntensity};var hA=new ti;var Bm=new Pc({name:"common",code:`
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
`});function Om(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var uM=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Ys=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:a="none",defines:o={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:f=0,writeMasks:p=null,blends:u=null}){this.label=t,this.colorFormats=r;let d=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,m=Rm({modules:[Bm,...e],bindings:i,code:uM.replace("FS_DEPTH",f.toFixed(6))+d,defines:o,stage:"render",label:t});this.source=m.code,this.bindings=m.bindings;let x=Pm(m.code,t),g={label:t,layout:me.device.createPipelineLayout({bindGroupLayouts:[m.group0.layout,m.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((_,v)=>({format:_,blend:Om(u?u[v]:v===0?a:"none"),writeMask:p?p[v]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(g.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=me.renderPipeline(g),this.timestampWrites=null}get pipeline(){return me.ready(this.handle)}draw(t,e=eo){t.setPipeline(me.ready(this.handle)),t.setBindGroup(0,Cm(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=eo,depthView:r=null,encoder:a=me.getEncoder()}={}){let o=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:o.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=a.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var Vm=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
`;var dM=22;var Kr=1e3,nf=4e4,xi=48,Zs=(n,t,e,i)=>{let s=(n-t)/(n<t?e:i);return Math.exp(-.5*s*s)};function pM(n){let t=0,e=0,i=0;for(let a=360;a<=830;a++){let o=1/(a**5*(Math.exp(14388e3/(a*n))-1));t+=o*(1.056*Zs(a,599.8,37.9,31)+.362*Zs(a,442,16,26.7)-.065*Zs(a,501.1,20.4,26.2)),e+=o*(.821*Zs(a,568.8,46.9,40.5)+.286*Zs(a,530.9,16.3,31.1)),i+=o*(1.217*Zs(a,437,11.8,36)+.681*Zs(a,459,26,13.8))}let s=[3.2404542*t-1.5371385*e-.4985314*i,-.969266*t+1.8760108*e+.041556*i,.0556434*t-.2040259*e+1.0572252*i].map(a=>Math.max(a,0)),r=Math.max(...s)||1;return s.map(a=>a/r)}var mM=Array.from({length:xi},(n,t)=>pM(Kr*(nf/Kr)**(t/(xi-1)))),Gm=n=>mM.map(t=>n+"("+t.map(e=>e.toFixed(5)).join(",")+")").join(","),Hm=`var<private> BB: array<vec3f,${xi}> = array<vec3f,${xi}>(${Gm("vec3f")});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${Kr.toFixed(1)})/${Math.log(nf/Kr).toFixed(6)},0.,1.)*${(xi-1).toFixed(1)};
 let i=u32(min(floor(x),${(xi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`,Wm=`const vec3 BB[${xi}]=vec3[${xi}](${Gm("vec3")});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${Kr.toFixed(1)})/${Math.log(nf/Kr).toFixed(6)},0.,1.)*${(xi-1).toFixed(1)};
 int i=int(min(floor(x),${(xi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`;function gM(n){let t=Math.acos(n);return[2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]}function xM(n,t,e=qe(t)){if(n<e)return 0;let i=Math.sqrt(n),s=Math.sqrt(e),[r,a,o]=gM(t),c=(h,f,p)=>Math.abs(h)<1e-6?0:3*(h-t)**2/(h*(h-f)*(h-p))*Math.log((i-h)/(s-h)),l=i-s-1.5*t*Math.log(i/s)-c(r,a,o)-c(a,r,o)-c(o,r,a);return 1.5*Math.max(l,0)/(i**4*(i**3-3*i+2*t))}var ef=new Map;function Uc(n){let t=n.toFixed(4);if(!ef.has(t)){let e=qe(n),i=0;for(let s=0;s<2e3;s++)i=Math.max(i,xM(e+(dM-e)*s/1999,n,e));ef.set(t,i>0?1/i:1)}return ef.get(t)}var yM=Vm.replace("//BLACKBODY",Hm),no=[0,0,0,1],vM=9,_M=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`,qm=async n=>{let t=await createImageBitmap(await(await fetch(We(n))).blob()),{width:e,height:i}=t,s=new Vs({width:e,height:i,usage:["sample","copyDst","render"]});return me.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function Xm(n=!1){let t=document.createElement("canvas");t.id="starfield",await me.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(me.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new Vs({format:me.format,usage:["render","copySrc"]}));let[a,o]=await Promise.all([qm("milkyway.jpg"),qm("stars.webp")]),c=new Vs({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new as("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32",norm:"f32",brightness:"f32"}),h=new Ys({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:a},points:{texture:o},grain:{texture:c}},code:yM}),f=()=>new Vs({format:"rgba16float",usage:["sample","render"]}),p=f(),u=f(),d=f(),m=Array.from({length:6},f),x=new Ys({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:p},prev:{texture:()=>u}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),g=m.map((A,w)=>new Ys({label:"Bloom "+w,bindings:{src:{texture:()=>w?m[w-1]:d}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),_={hole:{uniform:l},hdr:{texture:()=>d},grain:{texture:c}};m.forEach((A,w)=>_["mip"+w]={texture:A});let v=new Ys({label:"Filmic response",bindings:_,colorFormats:[me.format],code:`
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
 }`+_M});if(await me.pipelinesReady(),[h,x,...g,v].some(A=>!A.pipeline))throw new Error("starfield pipeline unavailable");let M="",E=0,T=!1;me.device.lost.then(()=>T=!0),me.device.addEventListener("uncapturederror",()=>T=!0);let y=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let A of[p,u,d,...m])A.destroy();M="",E=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(A,w,S,b,C,I,D,N,F,P,k,O){if(T)throw new Error("WebGPU device lost");if(e)return;(A!==t.width||w!==t.height)&&(t.width=A,t.height=w);let z=Math.max(2,Math.round(A*k)),j=Math.max(2,Math.round(w*k)),ft=O+[...S.elements,A,w,z,C,I,D].map(it=>it.toFixed(5)).join(",");E=M===ft?E+1:0,M=ft,p.resize(z,j),d.resize(A,w),u.resize(A,w);let[Dt,Vt]=y[E%8];Object.assign(l.values,{camera:S,span:[b.x,-b.y],jitter:[Dt/z,Vt/j],spin:I,radius:C,latitude:D,inner:N,delta:O==="ultra"?.057:O==="economy"?.16:E>2?.069:k<.88?.146:.102,t:F,history:Math.min(.84,E/(E+1)),exposure:P,norm:Uc(I),brightness:vM}),me.beginFrame(),h.render({colorViews:[p],clear:no}),x.render({colorViews:[d],clear:no});for(let it=0;it<m.length;it++){let W=m[it];W.resize(Math.max(A>>it+1,2),Math.max(w>>it+1,2)),g[it].render({colorViews:[W],clear:no})}if(n){s.resize(A,w)&&(i?.destroy(),i=null);let it=Math.ceil(A/64)*256;i??=me.device.createBuffer({size:it*w,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),v.render({colorViews:[s],clear:no}),me.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:it},[A,w])}else v.render({colorViews:[me.context.getCurrentTexture().createView()],clear:no});me.submit(),[u,d]=[d,u],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let it=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(it,it.length/(w*4),w),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{T=!0})):t.dataset.ready||(t.dataset.ready="pending",me.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{T=!0}))}}}var Ym=`in vec2 uv0;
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
`;var Zm=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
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
`;var $m=`precision highp float;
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
`;var wM=$m.replace("//BLACKBODY",Wm),X=(...n)=>new V(...n),st=It.clamp,Le=n=>1+Math.sqrt(1-n*n);function qe(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var TM="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function jm(n){let t=new Ac({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),a=null,o=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(o=!0,Xm(!!s).then(W=>{a=W,n.before(W.canvas)}).catch(W=>console.warn("Using WebGL 2",W)).finally(()=>o=!1)),c==="webgl"&&(s=!1);let l=new As,h=new sn(54,1,.025,1e5),f=new li,p=f.load(We("orbit.webp")),u=Rc(),d=null,m=new un(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,ui);m.wrapS=m.wrapT=nn,m.magFilter=m.minFilter=Ve,m.needsUpdate=!0;let x=(W=1)=>new On(1,1,{count:W,type:rs,depthBuffer:!1}),g=x(2),_=x(),v=Array.from({length:6},()=>[x(),x()]),M={basis:{value:new ee},size:{value:new Xt},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function E(W,Z){let nt={...M};for(let Ct in Z)nt[Ct]={value:Z[Ct]};let lt=new Ce({glslVersion:Ya,vertexShader:TM,fragmentShader:W,uniforms:nt,depthWrite:!1,depthTest:!1}),dt=new ne(new fn(2,2),lt);return dt.frustumCulled=!1,dt}let T=E(Zm),y=E(wM,{disks:g.textures[0],skies:g.textures[1],galaxy:d,stars:u,grit:m,norm:1,brightness:9}),A=new ee().setFromMatrix4(new qt().makeRotationFromEuler(new le(-.114,.072,-.145,"ZXY"))).transpose(),w=E(Ym,{home:A,wide:p,field:u,exposure:1}),S=E(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new Xt}),b=E(`in vec2 uv0;out vec4 color;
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
 }`,{src:_.texture,grit:m,exposure:1.04,...Object.fromEntries(v.map((W,Z)=>["b"+Z,W[1].texture]))}),C="adaptive",I="Initializing",D,N,F="",P=0,k=s?.34:.95;function O(){let W=C==="ultra",Z=C==="economy",nt=W?s?235e4:6e6:Z?11e5:s?145e4:34e5,lt=W?1.42:Z?.74:1,dt=W?2.75:Z?1.1:s?1.35:2,Ct=Math.min(devicePixelRatio*lt,dt,Math.sqrt(nt/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));D=Math.round(innerWidth*Ct),N=Math.round(innerHeight*Ct),t.setSize(D,N,!1),h.aspect=D/N,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Et=2*Math.tan(h.fov*Math.PI/360);M.size.value.set(Et*h.aspect,Et),F=""}t.autoClear=!1,O(),window.addEventListener("resize",O);function z(W,Z){t.setRenderTarget(Z),t.render(W,h)}let j=0;function ft(W,Z,nt,lt,dt,Ct=1,Et=!1,B=!1){let Yt=M.basis.value;Yt.setFromMatrix4(new qt().makeRotationFromQuaternion(dt)),M.r0.value=Z,M.elev.value=lt,M.a.value=nt;let Ut=C==="ultra",Nt=C==="economy",St=Ut?1:Nt?.48:s?.66:k;if(B){I="WebGL 2 \xB7 Solar System",w.material.uniforms.exposure.value=-1,z(w,null),t.clearDepth(),t.render(l,h),F="";return}if(a)try{if(a.render(D,N,Yt,M.size.value,Z,nt,lt,qe(nt),W,Ct,St,C),a.canvas.dataset.ready==="yes"){I="starfield \xB7 WebGPU",t.setRenderTarget(null),t.clear(),t.render(l,h);return}}catch(Ft){a.canvas.remove(),a=null,console.warn("WebGL 2 fallback",Ft)}if(!r||o||a||s&&!Et&&!Ut&&Math.abs(nt-.94)<.001){I=o?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",w.material.uniforms.exposure.value=Ct,z(w,null),t.clearDepth(),t.render(l,h),F="";return}I="WebGL 2 \xB7 Kerr tracer",d||(d=f.load(We("milkyway.jpg")),d.wrapS=nn,y.material.uniforms.galaxy.value=d);let $=[...Yt.elements,Z,nt,lt,D,N].map(Ft=>Ft.toFixed(5)).join(","),rt=$!==F;j=rt?0:j+1;let pt=j===2&&!Nt&&!Ut;y.material.uniforms.norm.value=Uc(nt);let kt=M;if(kt.a.value=nt,kt.inner.value=qe(nt),kt.r0.value=Z,kt.time.value=W,kt.elev.value=lt,rt||pt||Et){let Ft=pt||Et?Math.min(1,(s?900:2300)/D):Ut?1:s?Math.min(.4,k):St,L=Math.round(D*Ft),R=Math.round(N*Ft);g.setSize(L,R),_.setSize(L,R),kt.stepAngle.value=pt||Et||Ut?.052:s||Nt||k<.89?.154:.102,z(T,g),F=$}if(rt||pt||Et||!s||W-P>.5){z(y,_),P=W;let Ft=_,L=S.material.uniforms;v.forEach(([R,G],Q)=>{let K=Math.max(2,_.width>>Q+1),J=Math.max(2,_.height>>Q+1);R.setSize(K,J),G.setSize(K,J),L.src.value=Ft.texture,L.shift.value.set(.82/K,0),z(S,R),L.src.value=R.texture,L.shift.value.set(0,.82/J),z(S,G),Ft=G})}b.material.uniforms.exposure.value=Ct,z(b,null),t.clearDepth(),t.render(l,h)}function Dt(W){let Z=!W||C==="ultra"?1:C==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(k*10)/10)),nt=Math.round(D*Z),lt=Math.round(N*Z);(n.width!==nt||n.height!==lt)&&t.setSize(nt,lt,!1)}function Vt(){for(let W of[g,_,...v.flat()])W.dispose();a?.suspend(),d&&(d.dispose(),y.material.uniforms.galaxy.value=null,d=null),u.dispose(),p.dispose(),m.dispose(),t.renderLists.dispose(),F="",j=0,I="Local atmosphere \xB7 WebGL 2"}function it(){a?.canvas.remove(),a=null,F="",O()}return{renderer:t,camera:h,scene:l,render:ft,suspend:Vt,surfaceSize:Dt,slow:s,restore:it,profile:W=>{C=W,O()},ultra:()=>C==="ultra",backend:()=>I+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>p.image?.width,quality:W=>k=W}}var ei={z:5.56,radius:.65,rim:.775,outerY:-1.062},sf=.86,rf=.483,ta=[-sf,1.304,rf-.032],af=[0,1.438,-26.19],Qm=3.194,ls=8.205;function of(n){return n?-.82:-.988}var Jm=18.5/178.39099;var lf=(n,t=!1)=>(t?.017:.005)*n;var $s=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*.24+e.seconds*18e-5,.12);function io(n,t,e,i,s=!1,r=null,a=null,o=100){let c=n.clone(),l=[],h=0,f=null,p=r?.clone()||n.clone().setScalar(0);function u(F,P,k={}){l.push({start:c,end:c,length:0,time:h,seconds:F,rate0:0,rate1:0,label:P,...k}),h+=F}p.length()*i>.001&&(u(2,"Arresting drift",{brake:!0}),l[0].rate0=p.length()*i,c=c.clone().addScaledVector(p,1/4.4));let d=c.clone().sub(t).multiplyScalar(i),m=d.dot(e),x=d.clone().addScaledVector(e,-m);function g(F,P,k,O){let z=F.distanceTo(c)*i;if(z<1e-5)return;let j=2*z/(P+k),ft=F.clone().sub(c).normalize().multiplyScalar((k-P)/j);l.push({start:c,end:F,length:z,time:h,seconds:j,rate0:P,rate1:k,label:O,accel:ft}),h+=j,c=F}function _(F,P,k){let O=Math.min(P,Math.sqrt(F.distanceTo(c)*i*.022)),z=c.clone();g(z.clone().lerp(F,.15),0,O,k),g(z.clone().lerp(F,.85),O,O,k),g(F,O,0,k)}let v=F=>t.clone().addScaledVector(e,F/i),M=c.distanceTo(t)*i,E=s?86:Math.max(15,Math.min(105,M)),T=v(E),y=T.clone().sub(c).multiplyScalar(i),A=d.clone().addScaledVector(y,Math.max(0,Math.min(1,-d.dot(y)/Math.max(y.lengthSq(),1e-10)))),w=(m<0||m<46&&x.length()>3)&&A.length()<45;if(w){let F=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),P=55;if(M<65)_(v(m).addScaledVector(F,55/i),1.5,"Ring clearance");else for(;P<400;P+=5){let k=y.clone().addScaledVector(F,P);if(d.clone().addScaledVector(k,Math.max(0,Math.min(1,-d.dot(k)/k.lengthSq()))).length()>45)break}T.addScaledVector(F,P/i)}let S=c.distanceTo(T)*i,b=Math.max(0,o-$s({legs:l})-1.6),C=lf(i,!0),I=Math.min(.12*i,Math.sqrt(S*C),b/(2*.24));if(S>=36&&M>105&&I>.5){let it=function(W,Z,nt,lt,dt){g(W,Z,nt,dt),Object.assign(l.at(-1),{drive:lt,boost:!0})},F=I/C,P=c.clone(),k=T.clone().sub(P).normalize(),O=.5*I*F,z=W=>P.clone().addScaledVector(k,W/i),j=h,ft=a?k.clone().set(0,0,-1).applyQuaternion(a):null,Dt=ft?a.clone().setFromUnitVectors(ft,k).multiply(a):null,Vt=ft?Math.max(1.5,.9+ft.angleTo(k)*6):21;u(Vt,"Aligning for burn"),it(z(O),0,I,1,"Main burn"),S-2*O>1e-5&&it(z(S-O),I,I,0,"Rendezvous"),it(T,I,0,-1,"Braking"),u(2.6,"Settling",{drive:0,boost:!0}),f={dir:k,turnStart:j,turnSeconds:Vt,pointing:Dt,finish:h,peak:I}}else S>1e-5&&_(T,2.4,"Rendezvous");let D=f?.finish||0;h-D<21&&u(21-(h-D),"Turning aft"),w&&_(v(E),2.4,"Port alignment");let N=h;if(!s){let F=E-15,P=.074,k=.115,O=F-.75;if(O>k*k/(2*P)){let z=Math.sqrt(P*O+.5*k*k),j=30-((2*z-k)/P+.75/k);j>0&&u(j,"Holding clear"),g(v(E-.5*z*z/P),0,z,"Closing"),g(v(15+.75),z,k,"Braking for contact"),g(v(15),k,k,"Soft capture")}else u(30,"Holding clear"),_(v(15),k,"Soft capture")}return{legs:l,cruise:f,entryVelocity:p,spinStart:N,contact:h,duration:s?h:h+12}}function Km(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function cf(n,t=!1){let e=[],i=new Me,s=[];for(let o=0;o<88;o++){let c=o*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new ue(s,3));for(let o of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=X(l?o*.37:o,l,.07*c).normalize(),f=c>0?X(o*30,l<0?4:14,-98):X(o*20,l<0?5:16,-198);t&&f.set(o*29,l*3.3,c*3.65);let p={strength:{value:0},phase:{value:0}},u=new Ce({transparent:!0,depthWrite:!1,blending:Ls,uniforms:p,vertexShader:`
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
    }`}),d=new Ji(i,u);d.name=t?"Endurance RCS":"Ranger RCS",t&&d.scale.setScalar(.23),d.position.copy(f),d.quaternion.setFromUnitVectors(X(0,0,1),h),d.frustumCulled=!1,d.visible=!1,n.add(d),e.push({puff:d,side:o,aft:c,vertical:l,uniforms:p})}let r=X(),a=0;return(o,c,l,h=0,f=!1)=>{let p=Math.max(.001,o-a),u=c?c.clone().sub(r).divideScalar(p):X();c?r.copy(c):r.set(0,0,0),t&&u.set(-u.x,u.y,-u.z).applyAxisAngle(X(0,0,1),-h),a=o;for(let{puff:d,side:m,aft:x,vertical:g,uniforms:_}of e){let v=g?g*(x*u.x-m*u.z):-x*m*u.y,M=l?g?-g*l.y:-m*l.x:0,E=l&&!g&&(f||x<0)?Math.max(0,-x*l.z):0,T=Math.max(v>55e-6?Math.sqrt(v*65):0,Math.sqrt(Math.max(0,M+E)*3)),y=o*1.63%1<Math.min(1,.24+T*.58)||T>=1,A=T>.005&&y?Math.min(1,.41+T*.62):0;if(!t&&!g){let w=X(m,0,x*(E>1e-4?1.5:.07)).normalize();d.quaternion.setFromUnitVectors(X(0,0,1),w)}_.strength.value=c?Math.max(A,_.strength.value*Math.exp(-p*7)):0,_.phase.value=o%100*4.8,d.visible=_.strength.value>.04}}}function e0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Me,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=t0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][p]);let d=t0(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}return c}function t0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ie(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);o.setComponent(p+f,d,m)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var so=new V;function Wn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;so.copy(t),so[i]=0,so.normalize();let l=.5*a/(a+o),h=1-so.angleTo(n)/c;return Math.sign(so[e])===1?h*l:o/(a+o)+l+l*(1-h)}var kc=class n extends hn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,m=new V,x=.5/a;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,p[g+0]=l.x,p[g+1]=l.y,p[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[_+0]=Wn(m,l,"z","y",r,i),u[_+1]=1-Wn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[_+0]=1-Wn(m,l,"z","y",r,i),u[_+1]=1-Wn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[_+0]=1-Wn(m,l,"x","z",r,t),u[_+1]=Wn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[_+0]=1-Wn(m,l,"x","z",r,t),u[_+1]=1-Wn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[_+0]=1-Wn(m,l,"x","y",r,t),u[_+1]=1-Wn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[_+0]=Wn(m,l,"x","y",r,t),u[_+1]=1-Wn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function zc(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let a=0;a<i.length;a+=2)i[a]=t()*255,i[a+1]=t()*105;for(let a=0;a<700;a++){let o=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let f=Math.floor(o+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*f+1]=174+t()*80}}let s=new un(i,e,e,Us);s.magFilter=Ve,s.minFilter=hi,s.generateMipmaps=!0,s.wrapS=s.wrapT=nn,s.needsUpdate=!0;let r=new Di({vertexColors:!0,side:ke,shininess:27,specular:3552308});return r.onBeforeCompile=a=>{a.uniforms.finishGrain={value:s},a.vertexShader=`varying vec3 panelPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPosition = position;`),a.fragmentShader=`varying vec3 panelPosition;
uniform sampler2D finishGrain;
`+a.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 surfaceUv=vec2(panelPosition.x+.756*panelPosition.z,panelPosition.y+.347*panelPosition.z);
   vec2 imperfection=texture2D(finishGrain,surfaceUv*1.41).rg;
   float mottling=texture2D(finishGrain,surfaceUv*.041).r;
   float wear=texture2D(finishGrain,surfaceUv.yx*.578).g;
   diffuseColor.rgb*=.79+.30*imperfection.r+.12*mottling;
   diffuseColor.rgb+=vec3(.039,.036,.034)*(smoothstep(.59,.87,imperfection.g)+smoothstep(.62,.95,wear)*.6);
  `).replace("#include <specularmap_fragment>",`
   #include <specularmap_fragment>
   specularStrength*=.56+.55*imperfection.r;
  `)},r}var ie=1777705,Ot=5726059,Dn=15131094,Xe=15767866,At=461586,AM=[zc(),new rn({vertexColors:!0,side:ke})];function fe(n,t=0,e=0,i=0){let s=new ln;return n.add(s),s.position.set(t,e,i),s}function ge(n){let t=[[],[]];function e(l,h,f,p,u,d=0,m=0,x=0,g=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(d),l.rotateY(m),l.rotateZ(x),l.translate(f,p,u),n.userData.solid?.(l);let _=new Zt(h),v=l.attributes.position.count,M=new Float32Array(3*v);for(let E=0;E<v;E++)_.toArray(M,E*3);l.setAttribute("color",new Ie(M,3)),t[+g].push(l)}function i(l,h,f,p,u,d,m,x=0,g=0,_=0,v=0,M=0){e(v?new kc(u,d,m,1,v):new hn(u,d,m),l,h,f,p,x,g,_,M)}function s(l,h,f,p,u,d,m=Math.PI/2,x=0,g=0,_=16,v=u,M=0){e(new Ki(u,v,d,_),l,h,f,p,m,x,g,M)}function r(l,h,f,p,u,d,m=0,x=0,g=0,_=64,v=0){e(new za(u,d,6,_),l,h,f,p,m,x,g,v)}function a(l,h,f,p=.04,u=6){let d=X(...h),m=X(...f),x=d.clone().lerp(m,.5),g=new Ki(p,p,d.distanceTo(m),u);g.applyQuaternion(new ae().setFromUnitVectors(X(0,1,0),m.sub(d).normalize())),e(g,l,...x.toArray())}function o(l,h,f,p,u){let d=new Me;d.setAttribute("position",new ue([...h,...f,...p,...p,...u,...h],3)),d.computeVertexNormals(),e(d,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let f=new ne(e0(l),AM[h]);f.geometry.userData.pieces=l.map(p=>p.attributes.position.count),f.castShadow=f.receiveShadow=!h,n.add(f)}}),t=[[],[]],n}return{box:i,cyl:s,rod:a,patch:o,tor:r,finish:c,add:e,par:n}}var hf;function ni(n,t,e,i,s,r,a,o=1){if(!hf){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),f=h.createRadialGradient(64,64,0,64,64,64);for(let[p,u]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+u+")");h.fillStyle=f,h.fillRect(0,0,128,128),hf=new Vn(l)}let c=new Pa(new Nr({map:hf,color:a,opacity:o,depthWrite:!1,blending:Ls,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function n0(n){let t=fe(n),e=fe(t),i=Jm,s=!1,r=[],a={value:X(-.54,.88,.53).normalize()},o=fetch(We("ship.bin")).then(I=>I.arrayBuffer()).then(I=>{let D=new Float32Array(I);if(D.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let N=new Me,F=new Es(D,8);for(let[O,z,j]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])N.setAttribute(O,new Qi(F,z,j));let P=new Ce({side:ke,uniforms:{sun:a},vertexShader:`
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
   uniform vec3 sun;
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
    vec3 c=base*(vec3(.23,.27,.325)*(.77+n.z*.23)+vec3(1.,.79,.58)*diff*1.14);
    float spec=pow(max(0.,dot(normalize(sun+normalize(eye)),n)),34.);
    c+=spec*(frame?.13:.24)+edge*vec3(.061,.074,.09);
    c*=mix(.12,1.,shade*shade);
    if(pane>.5)c=vec3(.003,.008,.012)+vec3(.052,.087,.11)*edge+spec*spec*vec3(.52,.67,.95);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`});N.userData.shell=!0;let k=new ne(N,P);k.scale.setScalar(i),k.rotation.x=-Math.PI/2,k.position.set(0,-10*i,8.212+39.69*i),e.add(k),EM(k,D),s=!0}),c=fe(e),{box:l,cyl:h,tor:f,finish:p}=ge(c),u=fe(c),d=ge(u),m=cf(c);c.scale.setScalar(i),c.position.set(0,-10*i,8.212+39.69*i);for(let I of[-1,1]){let D=17.87*I;l(At,D,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let P=0;P<5;P++){let k=D+(P-2)*2.56;l(Ot,k,9.3,-46.2,2.27,5.63,.93),l(730163,k,9.3,-45.67,2.04,5.18,.44);for(let O=0;O<3;O++)d.box(12185087,k,7.92+1.39*O,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(ni(c,D,9.2,-44.97,27,15,4896767,.88)),r.push(ni(c,D,9.2,-44.84,16,6.4,14154495,.86));let N=ni(c,D,9.2,-42.85,22,12,7786239,.2);N.userData.jet=!0,r.push(N);let F=I<0?16733748:7208908;l(F,I*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),ni(c,I*45.78,3,-113,6.8,6.8,F,.94);for(let P of[6.8,12.41])l(16764294,I*9.36,P,-40.63,.38,.42,.3,0,0,0,0,1)}d.finish();let x=u.children[0].material=u.children[0].material.clone();l(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let I of[-1,1])l(2369584,I*8.46,4.2,-71.8,.89,7.42,64.7),l(Ot,I*7.57,.26,-72,.32,.13,62);l(ie,0,3,-102,17.56,5.61,7),l(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let I=0;I<4;I++){l(1514016,0,.29,-48-I*15,14.95,.11,.17);for(let D of[-1,1])h(Ot,D*2.35,-.52,-113-I*2,.156,.125,0,0,0,8)}ff(e,!1);let g=ge(e);g.cyl(2369584,0,-.94,ei.z,ei.rim,.236,0,0,0,64),g.finish();let _=fe(e,0,-.87,ls),v=fe(_,0,.87,-8.205),M=fe(v);M.scale.setScalar(i),M.position.copy(c.position);let E=ge(M);E.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),E.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let I=0;I<12;I++){let D=I*Math.PI/6;E.box(Ot,7.6*Math.cos(D),9.71+7.6*Math.sin(D),-39.8,1.8,1.38,.54,0,0,D)}E.cyl(At,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[I,D]of[[7.52,Ot],[6.88,10063484],[4.82,Ot],[4.14,ie]])E.tor(D,0,9.71,-39.69,I,.32,0,0,0,32);for(let I=0;I<12;I++){let D=I*Math.PI/6;E.box(Ot,5.78*Math.cos(D),9.71+5.78*Math.sin(D),-39.7,.76,1.43,.41,0,0,D)}E.finish();let T=fe(v,0,0,9.21-1),y=ge(T),A=10265767,w=13289145;y.cyl(ie,0,0,.085,.855,.155,Math.PI/2,0,0,64),y.cyl(Ot,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),y.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let I=0;I<6;I++)y.tor(I%2?ie:Ot,0,0,.357+I*.051,.619,.023);y.cyl(A,0,0,.83,.917,.124,Math.PI/2,0,0,64),y.cyl(At,0,0,.905,.832,.042,Math.PI/2,0,0,64),y.cyl(Ot,0,0,.918,.635,.019,Math.PI/2,0,0,64),y.cyl(ie,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[I,D,N,F]of[[.153,.82,.039,w],[.77,.873,.023,Ot],[.892,.878,.023,w],[.942,.753,.018,A],[.956,.69,.044,At],[.939,.598,.021,w],[.949,.186,.018,Ot]])y.tor(F,0,0,I,D,N);for(let I=0;I<48;I++){let D=I*Math.PI/24,N=Math.cos(D),F=Math.sin(D);if(y.cyl(I%2?ie:w,.812*N,.812*F,.927,.019,.016,Math.PI/2,0,0,6),I%4===0&&(y.box(Ot,.369*N,.369*F,.945,.345,.013,.01,0,0,D),y.box(A,.708*N,.708*F,.272,.059,.13,.265,0,0,D,.013)),I%8===0){y.box(4540756,.89*N,.89*F,.82,.073,.314,.087,0,0,D,.015);for(let P of[-1,1])y.box(Xe,.91*N-P*.181*F,.91*F+P*.181*N,.828,.036,.034,.101,0,0,D,.005)}}y.finish();let S=fe(_),b=ge(S);b.box(ie,0,.88,-.124,1.62,1.78,.086);for(let I=0;I<13;I++)b.box(Ot,0,.078+I*.133,-.172,1.43,.088,.024);for(let I of[-1,1]){b.box(12433838,I*.786,.89,-.18,.064,1.77,.093);for(let D=0;D<5;D++)b.box(Xe,I*.734,.126+D*.36,-.201,.037,.162,.024,0,0,0,0,1)}b.finish();let C=[];for(let I of[-1,1])for(let D of[78,136]){let N=I*(D===78?24:18),F=fe(c,N,-1.6,-D);for(let P=0;P<10;P++){let k=ni(F,0,-1-P*6.4,0,12+P*1.75,16+P*2.15,P?9030125:14285567,0);k.userData.strength=1.42*Math.exp(-P*.255),k.renderOrder=3}C.push(F),h(2633528,N,2.1,-D,5.92,6.41,0,0,0,32,5.54),h(At,N,-1.18,-D,5.47,.46,0,0,0,32);for(let P=0;P<3;P++)f(P?ie:Ot,N,-1.52,-D,5.41-P*1.16,.27,Math.PI/2,0,0,24)}return p(),{ship:t,body:e,loaded:o,ready:()=>s,update(I,D,N,F,P,k,O,z=1/0,j=0,ft=!1){let Dt=Math.sqrt(j);for(let lt of C)if(lt.visible=Dt>.001,lt.visible){lt.scale.y=.57+.49*Dt;for(let dt of lt.children)dt.material.opacity=dt.userData.strength*Dt*(.96+.04*Math.sin(I*21))}let Vt=D>.001;x.color.setScalar(D*D*1.35),u.visible=Vt;let it=P?.id===2?.48:.42+(P?.gearHeight||0),W=It.smootherstep(P?.hatch||0,0,1);T.scale.z=(1-.79*It.smoothstep(z,5,45))*(1-It.smoothstep(W,0,.08)),T.visible=T.scale.z>.001,_.rotation.x=W*(Math.PI/2+Math.atan2(it,3.53)),S.position.z=.121*W,v.position.z=-8.205+.121*W,S.scale.y=1+W*(Math.hypot(3.53,it)/1.77-1),e.scale.z=F;let Z=(k||t.position).clone().negate().normalize().add(X(-.57,.96,.46)).normalize();P&&(Z.applyQuaternion(P.local.basis.clone().invert()),Z.lerp(X(-.43,.34,-.88).normalize(),1-It.smoothstep(P.h,370,1800)).normalize()),Z.applyQuaternion(t.quaternion.clone().invert()),a.value.set(Z.x,-Z.z,Z.y);let nt=Math.abs(D);for(let lt of r)lt.visible=Vt,lt.userData.jet?(lt.position.z=-42.85+nt*7.8,lt.scale.y=11+nt*14,lt.material.opacity=nt*.86):lt.material.opacity=nt*(.98+Math.sin(42*I)*.045);m(I,N,O,0,ft)}}}function Nc(n){let t=fe(n),{box:e,cyl:i,tor:s,rod:r,finish:a}=ge(t),o=[],c=cf(t,!0),l=3290426,h=14078663,f=8750471;for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(b,C,I)=>[b*m-C*x,b*x+C*m,I],_=(b,C,I,D,N,F,P,k=0,O=0)=>e(b,...g(C,I,D),N,F,P,0,0,d,k,O),v=[1,5,7,11].includes(u),M=u%3===0,E=u===0||u===6,T=v?11.74:E?11.68:6.78,y=v?5.95:E?3.84:4.83,A=Math.sqrt(32**2-(T*.5)**2)-y;if(_(l,24,0,0,3.8,7.36,6.31,.45),_(h,A,0,0,y*2,T,6.74,.34),v||E)for(let b of[-1,1]){for(let C=0;C<4;C++){let I=A-y+(.5+C)*y*.5;_(C%2?f:h,I,b*4.54,3.39,y*.48,2.25,.16,.031),_(l,I,b*4.54,-3.39,y*.48,2.21,.16);for(let D=0;D<4;D++)_(7829884,I,b*(3.74+.51*D),-3.51,y*.39,.36,.15)}for(let C=0;C<10;C++)_(C%3?h:f,A-y+y*(C+.5)/5,b*T*.5,0,y*.188,.18,6.21);i(l,...g(A,b*4.66,3.56),.75,.53),s(9864567,...g(A,b*4.66,3.89),.59,.094,0,0,0,24)}for(let b of[-1,1]){_(f,A-y+1.4,0,b*3.35,.27,6.31,.19),_(15460057,A-y+2.25,0,b*3.39,1.12,6.36,.16),_(l,A-y+2.18,b*2.35,b*3.5,.57,.58,.13),_(M||v?ie:12105649,A+(E?0:1.1),0,b*3.398,E?6.7:7.34,6.22,.13);for(let C=-1;C<2;C++)if(_(M||v?4742514:Dn,A+(E?0:1.09),C*2.036,b*3.499,E?6.44:7.07,1.83,.12),M||v)for(let I=0;I<8;I++)_(8492193,A-(E?3.12:1.96)+I*.87,C*2.036,b*3.584,.04,1.72,.035);for(let C=0;C<4;C++)_(C===2&&u%2?10979936:12764352,A+y*(C-1.5)*.49,b*3.403,0,2.2,.15,5.75),_(l,A+y*(C-1.5)*.49,b*3.51,1.86,.52,.18,.72);for(let C=0;C<4;C++)_(16768942,A-y+.18,(C-1.5)*1.13,b*2.98,.32,.5,.31,0,1)}if(v){_(l,A+2,0,-3.97,3.54,6.43,1.32,.16);for(let b of[-1,0,1]){i(10380867,...g(A+2,b*2.08,-4.89),.81,1.44,Math.PI/2,0,d,24,1),i(At,...g(A+2,b*2.08,-5.62),.93,.11);for(let C=0;C<3;C++)s(C?9588268:12747860,...g(A+2,b*2.08,-5.69),.93-C*.18,.042,0,0,0,24);o.push(ni(t,...g(A+2,b*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let b of[-1,1]){for(let C=0;C<8;C++)_(C%3?f:l,A-y+(.5+C)*y*.25,b*3.47,0,1.14,.14,3.32),_(l,A-y+(.5+C)*y*.25,b*3.55,-.49,.18,.04,1.1);for(let C=0;C<7;C++)_(C%3?h:11645354,A+y+.04,b*(.26+.44*C),0,.1,.414,5.87);_(7960693,A-y+.23,b*1.65,-3.55,1.65,2.95,.32,.05);for(let C=0;C<6;C++)_(l,A-y-.4+.23*C,b*1.65,-3.73,.11,2.39,.085)}let w=d+Math.PI/12,S=(b,C,I)=>[b*Math.cos(w)-C*Math.sin(w),b*Math.sin(w)+C*Math.cos(w),I];r(Ot,S(23.6,-4.3,0),S(23.6,4.3,0),1.33,12);for(let b of[-1,1])r(h,S(23.6,b*1.15,0),S(23.6,b*2.57,0),1.52,12),r(l,S(23.6,b*1.83,0),S(23.6,b*2.14,0),1.65,12),r(Ot,S(22.65,-4,b*.9),S(22.65,4,b*.9),.121);i(h,...S(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(l,...S(23.6,0,2.25),1.58,.22),s(f,...S(23.6,0,2.46),1.12,.17),i(l,...S(23.6,0,-2.16),1.56,.36),i(f,...S(23.6,0,-2.37),1.34,.12),s(h,...S(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let b=0;b<6;b++)e(l,...S(23.6-.61+b*.237,0,-2.46),.13,1.12,.09,0,0,w);u%3===0&&r(h,S(23.6,0,0),S(27.5,0,0),1.17,12)}r(f,[3,0,0],[22.5,0,0],1.53,12);for(let u=0;u<5;u++)r(u===1?l:h,[3.2+u*3.78,0,0],[6.76+u*3.78,0,0],1.78,16),r(l,[4+u*3.78,0,0],[4.32+u*3.78,0,0],1.81,16);for(let u of[-1,1]){e(l,0,u*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(h,0,u*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let d=0;d<6;d++)e(f,-2.62+d*1.04,u*4.3,1.98,.88,3.77,.3);r(Ot,[3,u*1.51,1],[21,u*1.51,1],.17)}for(let u=0;u<10;u++)i([Dn,ie,Dn,Ot,ie,h,Ot,h,l,At][u],0,0,u-4,4.63-u*.296,1.05,Math.PI/2,0,0,16);for(let[u,d,m,x]of[[1.94,5.1,f,.087],[1.68,5.49,Ot,.095],[1.55,5.56,h,.057],[1.32,5.53,l,.095],[1.16,5.55,f,.096],[.91,5.59,h,.06],[.69,5.72,At,.07]])s(m,0,0,d,u,x,0,0,0,56);i(l,0,0,5.6,.88,.18),i(At,0,0,5.71,.66,.054);let p=[];for(let u=0;u<36;u++){let d=u*Math.PI/18,m=Math.cos(d),x=Math.sin(d);if(i(Ot,m*1.43,x*1.43,5.56,.056,.15,Math.PI/2,0,0,8),u%3===0&&(e(u%6?f:h,m*1.85,x*1.85,5.37,.51,.5,.32,0,0,d,.04),e(u%6?16760411:12774652,m*1.85,x*1.85,5.54,.063,.24,.048,0,0,d,0,1)),u%6!==0)continue;let g=fe(t,1.14*m,1.14*x,5.57);g.rotation.z=d;let _=fe(g),v=ge(_);e(l,1.18*m,1.18*x,5.58,.47,.42,.2,0,0,d,.026),v.cyl(f,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let M of[-1,1])v.box(12237231,0,M*.126,.321,.146,.094,.706,0,0,0,.022),v.box(5067608,-.157,M*.126,.684,.426,.11,.162,0,.14,0,.025),v.cyl(l,.002,M*.182,.653,.062,.025,0,0,0,10);v.box(Xe,-.293,0,.689,.14,.369,.171,0,0,0,.02),v.box(At,-.31,0,.562,.127,.31,.084),v.finish(),p.push(_)}t.userData.actuate=u=>{let d=u.docked||u.carrier?12:u.seal;for(let m=0;m<6;m++){let x=p[m],g=It.smoothstep(d,.5*m,.5*m+.62);x.rotation.y=1.1*(1-g),x.position.z=-.07*It.smoothstep(d,3.4,6.6)}for(let m of o)m.material.opacity=u.carrier?Math.abs(u.thrust)*.99:0;c(u.t,u.carrier&&!u.fall?u.omega:null,null,u.roll)};for(let u of[-1,1]){e(f,u*4.1,0,4.5,3.6,2.6,1.2,0,0,0,.22),e(l,u*5.35,0,7.5,2.9,3.6,5.4,0,0,0,.6),e(2764340,u*5.6,0,10.3,2.2,3,.6,0,u*.3,0,.2),e(h,u*6.82,0,7.8,.12,2.4,3.6,0,0,0,.04),e(11645354,u*5.35,0,10.2,2,2.2,.12,0,0,0,.03),e(At,u*3.86,0,8.1,.12,2.4,2.6,0,0,0,.03);for(let d of[-1,1])e(3817286,u*5.35,d*1.82,7.5,2.5,.14,4.6,0,0,0,.05),e(d>0?10285250:16747100,u*6.84,d*.9,9.5,.05,.12,.12,0,0,0,0,1)}return e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),a()}function EM(n,t){let e=new Map,i=[],s=[];for(let a=0;a<t.length;a+=24)if(!(t[a+7]<.5||t[a+15]<.5||t[a+23]<.5))for(let o=0;o<3;o++){let c=X().fromArray(t,a+8*o),l=X().fromArray(t,a+8*((o+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,X().fromArray(t,a+3)])}for(let[a,o,c]of e.values()){let l=o.clone().sub(a).normalize(),h=c.clone().cross(l).normalize(),f=l.clone().cross(h),p=i.length/3;for(let u=0;u<6;u++){let d=Math.PI*u/3,m=h.clone().multiplyScalar(.195*Math.cos(d)).addScaledVector(f,.085+.15*Math.sin(d));for(let _ of[a,o])i.push(_.x+m.x,_.y+m.y,_.z+m.z);let x=p+2*u,g=p+2*((u+1)%6);s.push(x,g,x+1,g,g+1,x+1)}}let r=new Me;r.setAttribute("position",new ue(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new ne(r,new bn({color:3751491,metalness:.5,roughness:.48,side:ke})))}function ro(n,t,e=!1){let i=fe(n),s=ge(i),{tor:r,box:a,rod:o,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,f=ei.radius,p=(u,d,m,x,g,_,v=16)=>c(u,d,m,x,g,_,Math.PI/2,0,0,v);p(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(At,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),p(2106155,0,0,.006,f,.012,64);for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(M,E,T)=>[M*Math.cos(E),M*Math.sin(E),T],_=d+.013,v=d+Math.PI/6-.013;s.patch(u%3?l:h,g(.195,_,.014),g(.639,_,.014),g(.639,v,.014),g(.195,v,.014)),o(h,g(.196,d,.013),g(.639,d,.013),.009);for(let M of[.246,.575,.719])p(M===.719?At:h,M*m,M*x,.018,.012,.008,6);u%2===0&&(a(At,.701*m,.701*x,.019,.082,.141,.019,0,0,d,.006),a(h,.699*m,.699*x,.029,.053,.115,.008,0,0,d),a(Xe,.695*m,.695*x,.035,.038,.033,.005,0,0,d))}p(At,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),p(858146,0,0,.028,.132,.007,48);for(let u=0;u<20;u++)p(Ot,.165*Math.sin(u*Math.PI/10),.165*Math.cos(u*Math.PI/10),.031,.007,.008,6);if(t){let u=e?.115:.034;p(At,.34,-.24,.018,.116,.01,32),p(h,.34,-.24,.023,.091,.012,32),r(Ot,.34,-.24,u,.084,.013),o(ie,[.18,-.045,.032],[.34,-.24,u],.019),p(Xe,.34,-.24,u,.026,.014,8)}return s.finish(),i}function ff(n,t){let e=ro(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:ei.outerY,ei.z),e}function cs(n,t,e,i,s){let r=new Br;return r.name=t,r.position.set(e,i,s),n.add(r),r}function i0(n,t,e,i,s,r,a){let o=[],c=[],l=[],h=[],f=[],d=r?.309:.408;for(let g=0;g<=56;g++){let _=g/56,v=_*s,M=It.smoothstep(v,d-.094,d+.083),E=It.smoothstep(_,.87,1),T=r?.088+.021*Math.cos(_*2.7):.112+.01*Math.cos(_*3.3);for(let y=0;y<28;y++){let A=y*Math.PI*2/28,w=Math.sin(v*125+2*Math.cos(A*2)+Math.sin(A+12*v)),S=.044*Math.cos(54*v+2.3*Math.sin(A)*Math.sin(17*v))+.047*w,b=y===7||y===21,C=T*(1+S-(b?.034:0))*(1-.09*Math.exp(-((v-d)**2)/.003));o.push(e+C*Math.cos(A),i-v,C*(r?1.03:1.13)*Math.sin(A)),l.push(0,1,2,0),h.push(1-M,M-E,E,0);let I=(b?.49:.9)+S*1.65;if(f.push(I,I*.979,I*.92),g===0)continue;let D=g*28+y,N=g*28+(y+1)%28;c.push(D-28,N-28,D,D,N-28,N)}}let m=new Me;m.setAttribute("position",new ue(o,3)),m.setAttribute("skinIndex",new Ts(l,4)),m.setAttribute("skinWeight",new ue(h,4)),m.setAttribute("color",new ue(f,3)),m.setIndex(c),m.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new Ia(m,a);return n.add(x),x.bind(new La(t)),x.frustumCulled=!1,x}function Bc(n){let r=fe(n),a=cs(r,"pelvis",0,.905,0),o=cs(a,"spine",0,.015,0),c=ge(o),l=new bn({color:14802903,roughness:.91,vertexColors:!0,side:ke});function h(u,d,m,x,g,_,v,M){let E=new Mn(1,24,24);if(d===14078663&&x<.49){let T=E.attributes.position;for(let y=0;y<T.count;y++){let A=T.getX(y),w=T.getY(y),S=T.getZ(y),b=1+.046*Math.sin(24*w+A*5+2*S)+.025*Math.cos(12*w-7*S);T.setXYZ(y,A*b,w,S*b)}E.computeVertexNormals()}u.add(E.scale(_,v,M),d,m,x,g)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let u=0;u<6;u++)c.tor(u%2?14078663:9934994,0,.087+u*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let u=0;u<9;u++)c.box(12368303,0,.184+u*.011,.281,.317,.005,.009);for(let u of[-1,1]){c.rod(6315866,[0,.36,.289],[u*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[u*.158,.493,.311],.034,8),c.cyl(5856348,u*.117,.459,.339,.014,.019),c.cyl(4738126,u*.061,.389,.339,.01,.014),c.box(14998986,u*.164,.362,-.156,.128,.213,.053,0,0,-u*.2,.016);for(let d=0;d<9;d++){let m=-1.24+d*.33;c.box(d%3?11118754:1909286,u*.176,.441+.103*Math.cos(m),.177*Math.sin(m),.092,.039,.061,-m,0,0,.007),c.box(3422267,u*.176,.459+.103*Math.cos(m),.178*Math.sin(m),.027,.023,.063,-m)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Ot,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let u=0;u<3;u++)for(let d of[-1,1])c.cyl(At,.021*d,.197+.026*u,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let u=0;u<5;u++)c.box(u===2?10897960:1909286,(u-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let u=0;u<5;u++)c.tor(u%2?3422267:1909286,0,.517+.013*u,0,.155,.01,Math.PI/2);c.box(At,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let u of[-.023,.023])c.rod(2238251,[u,.456,.194],[u,.848,.133],.015,10);for(let u=0;u<6;u++)c.box(Ot,0,.594+.033*u,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(At,0,.689,0,.171,.091,0,0,0,36);let f=new ne(new Mn(1,32,20),new Di({color:1518386,specular:11322575,shininess:56}));f.scale.set(.164,.129,.15),f.position.set(0,.708,-.071),o.add(f);let p=[];for(let u of[-1,1]){let d=u*.128;c.rod(9934994,[d*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[d*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[u*.051,.57,.135],[u*.041,.858,.117],.011),c.rod(9934994,[u*.055,.191,.28],[u*.055,.313,.281],.01),c.box(8797219,d,.124,.297,.056,.018,.021,0,0,u*.16),c.box(9934994,d,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,u*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,u*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let m=cs(o,"shoulder"+u,u*.248,.435,0),x=cs(m,"elbow"+u,0,-.309,0),g=cs(x,"wrist"+u,0,-.26,0),_=cs(a,"hip"+u,d,0,0),v=cs(_,"knee"+u,0,-.408,0),M=cs(v,"ankle"+u,0,-.399,0);i0(r,[m,x,g],u*.248,1.355,.569,!0,l),i0(r,[_,v,M],d,.905,.807,!1,l);let E=ge(m),T=ge(x),y=ge(_),A=ge(v);h(E,14078663,0,0,0,.109,.106,.112),E.box(9934994,u*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let S=0;S<5;S++)E.box(S%2?14078663:10503222,u*.112,-.09-S*.013,0,.006,.012,.086);T.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),T.cyl(1909286,0,-.261,0,.084,.084,0),h(T,3422267,0,-.338,0,.065,.098,.08),h(T,At,-u*.044,-.326,-.062,.032,.069,.032),y.box(14078663,u*.107,-.217,.006,.034,.174,.165,0,0,0,.021),A.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let S=0;S<7;S++)y.tor(S%2?14078663:11907239,0,-.303-S*.017,0,.094,.019,Math.PI/2+.065*Math.sin(S),0,0,20),A.tor(14078663,0,-.093-S*.022,0,.101,.016,Math.PI/2+.11*Math.cos(S),0,0,20),E.tor(14078663,0,-.202-S*.014,0,.077,.012,Math.PI/2,0,0,16);let w=ge(M);w.cyl(3422267,0,.038,0,.102,.127,0),w.tor(9934994,0,.087,0,.097,.012,Math.PI/2),w.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),w.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let S=0;S<9;S++)w.box(At,0,-.093,-.194+S*.035,.183,.017,.024);for(let S=0;S<3;S++)w.box(9934994,0,.02+S*.029,.111,.139,.013,.012);for(let S of[E,T,y,A,w])S.finish();p.push({arm:m,elbow:x,leg:_,knee:v,ankle:M,side:u})}return c.finish(),{root:r,pose(u,d,m,x){if(r.visible=u.out&&d.view!==1,!r.visible)return;let g=d.yaw+(u.walkAngle||0),_=Math.sin(g),v=Math.cos(g),M=st(u.jumpHeight*4,0,1),E=u.gait||0,T=(u.effort||0)*(1-M),y=st((u.move-2)/1.7,0,1);r.position.set(u.x,m+u.jumpHeight,u.z),r.rotation.y=g,a.position.y=.905-.105*u.landFlex-T*(.044+.022*Math.cos(E*4*Math.PI)),a.position.x=.027*T*Math.sin(E*Math.PI*2),o.rotation.y=.097*Math.sin(E*2*Math.PI)*T,o.rotation.x=-.044*u.move,o.position.y=.015+.003*Math.sin(u.t*2);for(let{arm:A,elbow:w,leg:S,knee:b,ankle:C,side:I}of p){let D=(E+(I===1?.5:0))%1,N=.59-y*.18,F=st((D-N)/(1-N),0,1),P=u.stepLength||1.42,O=(u.reverse?-1:1)*T*P*(D<N?D-N*.5:N*(.5-It.smoothstep(F,0,1))),z=(I>0?.148:.088)*M+Math.sin(F*Math.PI)*T*(.128+y*.12),j=I*.128,ft=W=>x(u.x+j*v+W*_,u.z+W*v-j*_),Dt=ft(O)-m,Vt=a.position.y-.101-Dt-z,it=st(Math.hypot(O,Vt),.22,.8068);S.rotation.x=Math.atan2(-O,Vt)+Math.acos(st((it*it+.408**2-.399**2)/(.816*it),-1,1)),b.rotation.x=-Math.acos(st((it*it-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=st(Math.atan2(ft(O-.1)-ft(O+.1),.2),-.47,.47)-S.rotation.x-b.rotation.x-.28*z,A.rotation.z=I*(.14+.034*T+.36*M),A.rotation.x=1.05*O+.04,w.rotation.x=.18+.28*T+.54*y}}}}function s0(n,t,e,i,s,r,a){let o=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],f=X(),p=X();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=i.get(x)?.original||x.geometry;if(!g.userData.pieces&&!g.userData.shell)return;let _=o.clone().multiply(x.matrixWorld),v=g.attributes.position,M=i.get(x)?.missing;function E(T,y){let A=y.distanceTo(c);A<3.6+t.strength*2.7&&h.push({obj:x,mesh:g,mat:_,ids:T,p:y,distance:A})}if(g.userData.shell){let T=new Map;for(let y=0;y<v.count;y+=3){if(M?.has(y))continue;f.set(0,0,0);for(let w=y;w<y+3;w++)f.add(p.fromBufferAttribute(v,w));if(f.divideScalar(3).applyMatrix4(_),f.distanceToSquared(c)>25)continue;let A=[f.x,f.y,f.z].map(w=>Math.floor(w/.72)).join();T.has(A)||T.set(A,{ids:[],p:f.clone()}),T.get(A).ids.push(y,y+1,y+2)}for(let{ids:y,p:A}of T.values())E(y,A)}else{let T=0;for(let y of g.userData.pieces){if(!M?.has(T)){f.set(0,0,0);for(let A=T;A<T+y;A+=3)f.add(p.fromBufferAttribute(v,A));f.multiplyScalar(3/y).applyMatrix4(_),f.distanceToSquared(c)<42&&E([T],f.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===T&&(h.at(-1).count=y)}T+=y}}}),h.sort((x,g)=>x.distance-g.distance);let u=new Set,d=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),m=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:g,mesh:_,p:v,mat:M,count:E}=x,T=E?Array.from({length:E},(D,N)=>N+x.ids[0]):x.ids;i.has(g)||i.set(g,{original:_,missing:new Set});let y=i.get(g);for(let D of T)y.missing.add(D);if(u.add(g),a>22)continue;let A=new Me;for(let[D,N]of Object.entries(_.attributes)){let F=new Float32Array(T.length*N.itemSize),P=0;for(let k of T)for(let O=0;O<N.itemSize;O++)F[P++]=N.getComponent(k,O);A.setAttribute(D,new Ie(F,N.itemSize))}let w=new ne(A,g.material),S=new ln;S.add(w),r.add(S),w.matrixAutoUpdate=!1,w.matrix.makeTranslation(-v.x,-v.y,-v.z).multiply(M);let b=v.clone().sub(c).applyQuaternion(l).add(t.origin),C=X(m()-.5,m()-.5,m()-.5).normalize(),I=X(m()-.5,m()-.5,m()-.5).normalize().addScaledVector(t.n,.55);I.multiplyScalar((2+m()*18)*(.3+t.strength)),e==="station"&&I.add(t.velocity),s.push({event:t,pivot:S,geom:A,pos:b,speed:I,axis:C,rotation:l,rate:1+m()*7})}for(let x of u){let{original:g,missing:_}=i.get(x),v=[];for(let M=0;M<g.attributes.position.count;M++)_.has(M)||v.push(M);x.geometry===g?x.geometry=g.clone():x.geometry.dispose(),x.geometry.setIndex(v)}}function r0(n){let t=new Map,e=[],i=null,s=0,r=null,a,o=new ln;n.add(o);let c=new ln;n.add(c);let l=new ns(16752466,0,32);c.add(l);let h=new Map;function f(d,m,x){for(let[g,_]of Object.entries(d.sections)){let v=_.area>0&&_.pressure>.8,M=h.get(g);if(!M&&!v)continue;if(!M){M=new ln,n.add(M),h.set(g,M);for(let y=0;y<12;y++)ni(M,0,0,0,1,1,12640764,0)}let E=g[0]==="R"?x:m;if(M.visible=v&&E.visible,!M.visible)continue;M.position.copy(_.arm).applyQuaternion(E.quaternion).add(E.position),M.quaternion.setFromUnitVectors(X(0,0,1),_.normal.clone().applyQuaternion(E.quaternion));let T=Math.min(1,Math.sqrt(_.area/.028))*_.pressure/101.325;M.children.forEach((y,A)=>{let w=(d.t*2.7+A/12)%1;y.position.set(.56*w*Math.sin(A*31),.48*w*Math.cos(A*17),.12+w*6.5),y.scale.setScalar(.68+w*3.1),y.material.opacity=T*.55*(1-w)**1.4})}}let p=[];for(let d=0;d<14;d++){let m=ni(c,0,0,0,1,1,d%3?16745004:16774594,1),x=X(Math.cos(d*2.4),Math.sin(d*2.4),Math.sin(d*5.7)).multiplyScalar(d?.45+d%4*.26:0);p.push({dir:x,p:m})}function u(){for(let[d,{original:m}]of t)d.geometry.dispose(),d.geometry=m;for(let d of e)d.geom.dispose();for(let d of h.values()){n.remove(d);for(let m of d.children)m.material.dispose()}h.clear(),e=[],s=0,t.clear(),o.clear()}return(d,m,x,g,_)=>{if((d.damage!==i||x!==r)&&(u(),i=d.damage,r=x),c.visible=!1,a&&(a.root.visible=!1),!i.length)return;if(f(d,x,m),_&&s<i.length)for(x.updateMatrixWorld(!0),m.updateMatrixWorld(!0);s<i.length;s++){let S=i[s];s0(x,S,"station",t,e,o,d.t-S.t),s0(m,S,"ship",t,e,o,d.t-S.t)}for(let S=e.length-1;S>=0;S--){let b=e[S],C=d.t-b.event.t;if(C>22){o.remove(b.pivot),b.geom.dispose(),e.splice(S,1);continue}b.pivot.position.copy(b.pos).addScaledVector(b.speed,C),b.pivot.quaternion.setFromAxisAngle(b.axis,C*b.rate).multiply(b.rotation)}let v=i.at(-1),M=d.t-v.t;if(M<1.46){c.visible=!0,c.position.copy(v.origin);let S=(.16+v.strength)*Math.exp(-M*3.9);l.intensity=3200*S;for(let{p:b,dir:C}of p)b.position.copy(C).multiplyScalar(M*11),b.scale.setScalar((9+M*28)*(1.26-.44*C.length())*(.32+v.strength)),b.material.opacity=Math.min(1,S*2.7)}if(!d.eva)return;a??=Bc(n);let{pos:E,orientation:T}=d.eva;a.pose({out:!0,move:0,t:d.t,x:0,z:0,jumpHeight:.2,landFlex:0},d,0,()=>0),a.root.quaternion.copy(T).multiply(new ae().setFromEuler(new le(.25*Math.sin(M*.8),0,.38*Math.cos(M*.46)))),a.root.position.copy(E).addScaledVector(X(0,1,0).applyQuaternion(T),-1);let y=It.smoothstep(M,1,5),A=v.origin.clone().add(X(14,7,21).applyQuaternion(v.shipQ)),w=E.clone().add(X(1.3,1.3,5.1).applyQuaternion(T));g.position.copy(A.lerp(w,y)),g.up.set(0,1,0).applyQuaternion(T),g.lookAt(v.origin.clone().lerp(E,y)),g.up.set(0,1,0),g.updateMatrixWorld()}}function a0(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,a=new Map,o=new Set,c=0,l=0,h=null,f="",p=!1,u=!1,d=matchMedia("(any-pointer:coarse),(max-width:600px)");function m(y){for(let A of a.values())if(A.keys.includes(y))return!0;return o.has(y)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function g(y){y===h&&x();let A=a.get(y);if(A){a.delete(y);for(let w of A.keys)m(w)||i.querySelector('[data-hold="'+w+'"]')?.classList.remove("held");m(A.button.dataset.hold)||A.button.classList.remove("held")}}function _(){o.clear();for(let y of a.keys())g(y);x(),i.querySelectorAll(".held").forEach(y=>y.classList.remove("held"))}function v(y){if(h!==y.pointerId)return;let A=s.getBoundingClientRect(),w=y.clientX-A.left-A.width/2,S=y.clientY-A.top-A.height/2,b=A.width*.33,C=Math.hypot(w,S),I=Math.max(0,Math.min(1,(C/b-.14)/.86));c=w/(C||1)*I,l=-S/(C||1)*I,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*b+"px,"+-l*b+"px)"}s.onpointerdown=y=>{h==null&&(y.preventDefault(),h=y.pointerId,s.setPointerCapture(h),s.classList.add("held"),v(y))},s.onpointermove=v,i.oncontextmenu=y=>y.preventDefault();for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,A=>g(A.pointerId));function M(y,A,w,S=w){let b=document.createElement("button");return b.type="button",b.dataset.hold=A,b.textContent=w,b.setAttribute("aria-label",S),y.append(b),["gear","fine","rcs"].includes(A)?(b.onclick=()=>{A==="gear"&&e(),A==="fine"&&(p=!p),A==="rcs"&&(u=!u),E()},b):(b.onpointerdown=C=>{if(C.preventDefault(),A==="Space"&&f==="air"&&t()){o.delete(A);return}b.setPointerCapture(C.pointerId),a.set(C.pointerId,{keys:[A],button:b}),A==="Space"&&f==="foot"&&o.add(A),b.classList.add("held")},(A==="KeyW"||A==="Space")&&(b.onpointermove=C=>{let I=a.get(C.pointerId);if(!I||f!=="air")return;let D=A==="KeyW"?"Space":"KeyW",N=i.querySelector('[data-hold="'+D+'"]'),F=N.getBoundingClientRect();C.clientX>=F.left&&C.clientX<=F.right&&C.clientY>=F.top&&C.clientY<=F.bottom?(I.keys.length===1&&I.keys.push(D),N.classList.add("held")):I.keys.length>1&&(I.keys.pop(),m(D)||N.classList.remove("held"))}),b)}function E(){if(!d.matches)return;let y=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",A=i.children[1],w=i.children[2];if(f!==y){let b=I=>I==="dock"||I==="space"||I==="air",C=b(y)&&b(f);if(C){for(let[I,D]of a)["KeyW","KeyS","KeyA","KeyD"].includes(D.keys[0])?D.keys.length=1:g(I);for(let I of[...A.children,...w.children])["KeyW","KeyS","KeyA","KeyD"].includes(I.dataset.hold)?I.classList.toggle("held",m(I.dataset.hold)):I.remove()}else _();f=y,u=p=!1,i.dataset.mode=f,C||(A.replaceChildren(),w.replaceChildren()),y==="foot"||y==="camera"?(n.surface?.out&&M(w,"Space","Jump"),M(w,"ShiftLeft",y==="foot"?"Run":"Fast")):y!=="linked"&&(C||(M(A,"KeyA","\u21B6","Roll left"),M(A,"KeyD","\u21B7","Roll right")),f==="air"?(M(A,"gear","Gear","Toggle landing gear"),M(A,"KeyZ","Drag","Air brake")):f==="dock"&&(M(A,"fine","Fine","Precision thrust"),M(A,"rcs","RCS","Translate with joystick")),C||M(w,"KeyW","Main","Main thrust"),f==="air"?M(w,"Space","Lift","Lift or double tap to hold altitude"):M(w,"ShiftLeft","Boost"),C||M(w,"KeyS","Retro","Reverse thrust"),M(w,f==="air"?"KeyB":"Space","Brake"))}i.hidden=y==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let S=u?"Move":f==="foot"?"Walk":f==="camera"?"Move":"Steer";s.lastChild.textContent!==S&&(s.lastChild.textContent=S,s.setAttribute("aria-label",S));for(let[b,C]of[["fine",p],["rcs",u],["gear",n.gear],["Space",f==="air"&&(n.surface||n.entry)?.hold!=null]]){let I=i.querySelector('[data-hold="'+b+'"]');I&&I.getAttribute("aria-pressed")!==String(C)&&I.setAttribute("aria-pressed",String(C))}}function T(){if(!d.matches)return null;let y=f==="foot"||f==="camera";return{x:y||u?0:l,y:y||u?0:-c,drive:y?l:0,side:y?c:0,strafe:u?c:0,lift:u?l:0,precision:p}}return d.onchange=()=>{_(),f="",E()},E(),{enabled:d,down:m,reset:_,axes:T,sync:E,consume:()=>o.clear()}}function df(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function o0(n){let t=n.surface;if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2)}function l0(n,t){n.engine==="start"?(n.spool=st(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=st(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function Oc(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*st((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function js(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",a=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:a}}var Vc=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var c0=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],ea=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Gc(n,t){let e=0,i=1;for(let[s,r,a]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let o=t[s]-n[s];if(Math.abs(o)<1e-8){if(n[s]<r||n[s]>a)return!0;continue}let c=(r-n[s])/o,l=(a-n[s])/o;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function pf(n,t){if(Gc(n,t))return[t];let e=1/0,i=[];for(let s of c0)for(let r of c0){if(!Gc(n,s)||!Gc(s,r)||!Gc(r,t))continue;let a=ea(n,s)+ea(s,r)+ea(r,t);a<e&&(e=a,i=s===r?[s,t]:[s,r,t])}return i}function Hc(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var h0=[0,11.8],CM=[1.055,2.72],u0=[0,2.72],f0=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function d0(n,t,e,i){let[s,r]=i,[a,o]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[u0,h0],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(o<11.75&&o>1.5&&Math.abs(a)<1.18?[]:pf(e,h0)).concat([u0,CM]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let m=f0[n.jobIndex++%f0.length];c.push(...pf(e,m)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(ea(e,i)>(n.order==="call"?3.2:7)){let m=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(m[0]=Math.sign(s||1)*5.75),c.push(...pf(e,m))}n.nextJob=n.t+1.6}c.length===1&&ea(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=ea(e,l),u=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(a)<1.55&&o<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+st(Math.min(u,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let d=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return d===1&&(c.shift(),c.length||(n.leaving=!1)),[a+(l[0]-a)*d,o+(l[1]-o)*d]}var tn=[0,0,12.748645,7.84532,9.80665];var ao=ls,Wc=11.74;function hs(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return X(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function yn(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var mf=n=>hs(n,0,10).distanceTo(X(n.x,0,n.z))<4.8,RM=n=>n.id===2?-.34:0,p0=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,g0=(n,t,e,i)=>{let[s,r]=yn(n,t,e);return r<.31||r>=Wc||Math.abs(s)>(r>ao?.94:1.65)?i:p0(n)+(RM(n)-p0(n))*st((r-ao)/(Wc-ao),0,1)};function oo(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=yn(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function x0(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=yn(t,t.x,t.z);if(!oo(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(hs(t,1.055,2.72)),Hc(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=hs(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=X(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&y0(n,0)}}function y0(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=It.smoothstep(e.seatTime-s,0,1.42),a=i?r:1-r,[o,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),f=s?It.smoothstep(h,0,Math.min(.33,s)):0,p=hs(e,-.86+(o*(1-f)+.86)*It.smoothstep(a,0,.68),.451+(c-h*1.56-.451)*It.smoothstep(a,.55,1));e.x=p.x,e.z=p.z,e.depth=yn(e,e.x,e.z)[1],e.eye=ta[1]+.324*a,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*a,n.pitch=-.052-.08*a,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function m0(n,t,e){let[i,s]=yn(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function PM(n,t){let e=yn(n,n.bot.x,n.bot.z),i=d0(n,t,e,yn(n,n.x,n.z)),s=hs(n,...i).sub(n.bot);n.bot.add(s);let[r,a]=yn(n,n.bot.x,n.bot.z);if(n.crewInside=a<7.3&&a>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=st((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let o=Math.atan2(s.x,s.z)-n.heading;n.heading+=st(Math.atan2(Math.sin(o),Math.cos(o)),-t*4,t*4)}}function v0(n,t,e,i){if(t.seatMotion)y0(n,e);else if(t.out){let{drive:a=0,side:o=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=st(n.pitch+c*e*1.25,-1.25,1.25);let p=t.depth<Wc&&t.depth>0&&Math.abs(yn(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),u=X(o,0,-a).applyAxisAngle(X(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(p),[d,m]=yn(t,t.x,t.z);if(a&&!o&&m>0&&m<10.7&&Math.abs(d)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let y=X(Math.cos(t.yaw),0,-Math.sin(t.yaw));u.addScaledVector(y,-u.dot(y)-d*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*tn[t.id]*e*e,t.jumpSpeed-=tn[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=X(),t.strideVel.add(u.sub(t.strideVel).clampLength(0,x));let g=t.strideVel.clone().multiplyScalar(e),_=t.x,v=t.z;m0(t,_+g.x,v)&&(t.x=st(_+g.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),m0(t,t.x,v+g.z)&&(t.z=st(v+g.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[M,E]=yn(t,t.x,t.z);t.depth=E,t.inPassage=Math.abs(M)<1.1&&E>.5&&E<Wc,t.reverse=a<0;let T=o||a?Math.atan2(o*(t.reverse?1:-1),Math.abs(a)):0;t.walkAngle=(t.walkAngle||0)+(T-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-_,t.z-v)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*st((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&PM(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=st(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=X(),t.move=0)}var xf=1.04,_0=3.24;function M0(n,t=1){let e=Math.abs(n)/(t*(n<0?_0:xf));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var ia=460,qc=1130,IM=(8.376238-3.663366)/5,us=IM*Math.sqrt(tn[2]*ia),Xc=250,Ni=us*Xc,lo=ia*xf*Math.sqrt(Math.log(qc/.86)),gf=1650,b0=2950;function yf(n){let t=Math.min(1,Math.max(0,(n-gf)/(b0-gf)));return(1-t*t*(3-2*t))**2}var S0=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${Ni.toFixed(5)}*floor(q/${Ni.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(_0*ia).toFixed(4)}:${(xf*ia).toFixed(4)});
  float h=${qc.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${gf}.0,${b0}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(Ni*.29).toFixed(1)},${(Ni*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var Js=n=>n.waveFront;function vf(n,t,e=0){let i=(s,r,a)=>((s-t+a)%r+r)%r-a;return n===2?i(120+e/us,Xc,0):1/0}function _f(n,t){let e=vf(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=us*((n.t-120)%Xc)-lo;t.waveFront=i+Ni*Math.round((t.shipZ-i)/Ni)}e>t.left+60&&(t.warning=0),t.left=e}var w0=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(tn[2]*s*Math.tanh(s*.46)),e,i*2.39]}),T0=w0.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function Qs(n,t,e){let i=n.weatherTime??n.t,s=Js(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-Ni*Math.round((e-s)/Ni),o=(qc+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*M0(r,ia)*yf(e-r);for(let[c,l,h,f,p]of w0)o+=f*Math.sin(c*t+l*e-i*h+p);return o}function A0(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,a=Math.sin(r),o=Math.cos(r),c=Qs(t,i-7*a,s-7*o),l=Qs(t,i+7*a,s+7*o),h=Qs(t,i-4*o,s+4*a),f=Qs(t,i+4*o,s-4*a),p=Qs(t,i,s),u=(c+l+h+f+p*2)/6;t.swell=u;let d=st(u/85,0,1);if(t.phase!=="landed"&&p>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=p),t.phase!=="landed")return;u>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let m=(l-c)/14,x=(f-h)/8,g=o*x+a*m,_=o*m-a*x,v=1+g*g+_*_,M=st((u-850)/350,0,1),E=us*d*(.31+1.02*M*M*(3-2*M)),T=t.sliding&&_<0,y=Math.hypot(t.vx,t.vz-E),A=T?.009+26e-5*y:.036+.009*y,w=(1-d)*.92+d*A;t.vx+=e*(-tn[2]*g/v*d-t.vx*w),t.vz+=e*(-tn[2]*_/v*d+(E-t.vz)*w),u>650&&t.vz>us&&_<0&&(t.sliding=!0);let S=Math.atan2(-t.vx,-t.vz),b=Math.atan2(Math.sin(S-t.yaw),Math.cos(S-t.yaw)),C=d*st((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(st(b*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let I=(u-(t.lastLevel??u))/e;t.lastLevel=u,t.heaveRate+=e*(64*(u-t.heave)+12*(I-t.heaveRate)),t.heave=Math.max(p-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(m)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,m))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,u),t.surfing=(t.sliding||_>0)&&t.crest>u+1,t.surfSpeed=Math.hypot(t.vx,t.vz,I),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),u<.42&&(t.sliding||Js(t)>t.shipZ||yf(Js(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function Mf(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function E0(n,t,e){if(!(!e||e!==Mf(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function co(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=yn(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=ao?i<3?"Ranger cabin":"Airlock":"Outside"}function C0(n){let t=n.surface||n.entry,e=n.surface,i=co(n),s=e?.flood==="riding",r=s?0:t?vf(t.id,n.t,e?.shipZ||0):1/0,a=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",o=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=js(n);return{crew:i,hatch:a,state:o,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}function Yc(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?co(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","fuel","empty","stress","fall","warn"].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function Ks(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,a=t*.008,o=0,c=1;for(let l=0;l<7;l++){o+=c*Math.abs(Math.sin(r+Math.sin(a*.83))*Math.cos(a-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-a*1.22,a=a*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*st((i-36)/11,0,1)+Math.min(s*.296,149)*o**(e===3?1.8:1.42)}function Bi(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new le().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function R0(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),Bi(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function bf(n,t,e,i,s,r,a){return r&&(n.hold=null),r?s:n.hold!=null?st(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):a?st(e-i+n.sink*2.35,0,s):0}function Sf(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function P0(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:a=!1,x:o=0,y:c=0,side:l=0,boost:h=!1}=i,f=tn[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,p=Math.exp(-t.h/4200),u=tn[t.id]+17,d=n.fuel>0&&n.engine==="ready",m=(z,j,ft)=>z+st(j-z,-ft*e,ft*e);t.pitchRate=m(t.pitchRate,st(o,-1,1)*.27,.35),t.yawRate=m(t.yawRate,st(c,-1,1)*.41,.49),t.pitch=st(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(st(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),g=Math.cos(t.yaw),_=-x*t.vx-g*t.vz,v=g*t.vx-x*t.vz,M=Math.hypot(t.vx,t.vz);n.thrust=d?m(n.thrust,a?0:s,3.8):0;let E=(h?25:16)*n.thrust;t.transition=Math.sqrt(f/(.0046*p));let T=Math.max(0,_)**2*.0046*p,y=st(Math.max(0,n.thrust)*2,0,1),A=st(T/f,0,1)*y,w=A*st(f+1.32*t.sink,-3,f*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),S=w+E*Math.sin(t.pitch)+51e-5*p*t.sink*Math.abs(t.sink),b=d?bf(t,t.h,f,S,u,r,a):0,C=d&&t.hold!=null&&!s&&!l?Sf(M,u,b):0;n.liftPower=Math.hypot(b,C)/u,t.hover=!!a||t.hold!=null,t.airspeed=Math.max(0,_),t.support=A,t.sink+=e*(f-S-b),t.h+=e*-t.sink;let I=E*Math.cos(t.pitch),D=l*9-v*(.22+.025*M)-w*Math.sin(t.bank),N=t.pitch+Math.atan2(t.sink,Math.max(1,_)),F=C/Math.max(.001,M)+p*M*(57e-5+.0034*Math.sin(N)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(a?1.27:0);t.vx+=e*(-x*I+g*D-F*t.vx),t.vz+=e*(-g*I-x*D-F*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",d||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let P=Ks(t.shipX,t.shipZ,t.id),k=t.h-P;t.clearance=k;let O=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&k<O+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),k<=0&&(t.h=P,t.sink>(n.gearTravel>.96?5:2.4)||M>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=P,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var I0=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],L0=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],D0=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?L0:I0)[n.view-4]?.[0];function Zc(n,t,e){let[,i,s]=(t.carrier?L0:I0)[t.view-4],r=X(...i),a=X(...s),o=X(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(r,a,o)).premultiply(e.quaternion)}function F0(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),a=s?e:i,o=s?X(2.28,.53,6.42):X(-3.74,1.42,12.12),c=s?X(.46,.13,5.91+Math.min(3,r*.46)):X(0,0,8.52);n.position.copy(o).applyQuaternion(a.quaternion).add(a.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(o,c,X(0,1,0))).premultiply(a.quaternion)}function U0(n,t){let e=X(1.34,-4.59,7.88),i=X(0,ei.outerY,ei.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(e,i,X(0,0,-1))).premultiply(t.quaternion)}function k0(){let n=new un(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,ui);n.wrapS=n.wrapT=nn,n.magFilter=n.minFilter=Ve,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new Zt},opacity:{value:0}},e=new ne(new Mn(31,32,20),new Ce({transparent:!0,depthWrite:!1,side:je,uniforms:t,vertexShader:`varying vec3 dir;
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
   }`}));return e.renderOrder=-1,(i,s,r)=>{let a=r.surface,o=r.entry,c=a?a.h:o?.alt??1e6,l=a?It.smoothstep(c,a.id===3?900:370,1720):1-It.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][a?.id??o.id]))}}var z0="periapsis.transfer.v1";function LM(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=X().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function DM(n,t){let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function FM(n,t){return!t||typeof t!="object"?t:t.v3?X().fromArray(t.v3):t.quat?new ae().fromArray(t.quat):t.v2?new Xt().fromArray(t.v2):t.v4?new pe().fromArray(t.v4):t.euler?new le().fromArray(t.euler):Array.isArray(t.path)?new Rs(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function N0(n,t={}){let e=0,i=!1;function s(r=!1){let a=Date.now();if(!(!r&&a-e<1e3)){e=a;try{let o={version:2,at:a,flight:n,prefs:t.read?.()};localStorage.setItem(z0,JSON.stringify(o,DM))}catch(o){i||console.warn("Flight save unavailable",o),i=!0}}}try{let r=JSON.parse(localStorage.getItem(z0)||"null",FM);if(r?.version===2){let a=r.flight;if(!a.pos?.isVector3||!a.q?.isQuaternion||!Number.isFinite(a.t)||!a.vel?.isVector3)throw Error("Invalid flight");for(let[o,c]of Object.entries(a))!(o in Object.getPrototypeOf(n))&&o!=="say"&&(n[o]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(o=>!o.hits)&&(n.damage=n.damage.filter(o=>o.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let o=(Date.now()-r.at)/1e3;o>5&&n.sleep(o)}}else r&&LM(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var $c=[{h:945,x:16},{h:405,x:-15}],B0=14,jc=24;function wf(n){if(n.id===3){if(n.phase==="down")return $c.find(t=>n.h>=t.h-jc-10);if(n.phase==="up")return $c.findLast(t=>n.h<=t.h+jc+10)}}function Qc(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return B0-e-Math.abs(n.shipX-t.x)}function Tf(n){let t=wf(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&Qc(n,t)<2.5,s=st(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function O0(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of $c)Math.abs(n.h-e.h)<=jc+8&&Qc(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function V0(){let n=new ln,t=new bn({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of $c)for(let s of[-1,1]){let r=new hn(1,1,1,28,10,64),a=r.attributes.position,o=[];for(let c=0;c<a.count;c++){let l=a.getX(c)*s+.5,h=a.getY(c),p=a.getZ(c)*620,u=Math.max(0,Math.abs(p)-38),d=Math.sin(p*.095+l*26)*.55+Math.sin(p*.021-l*14)*.3+Math.cos(l*52+p*.37)*.15,m=st(u/56+l*9,0,1),x=B0+Math.min(1,u/45)*(10+d*13)+Math.abs(h)*1.2,g=e+h*(jc*2+m*d*31)+d*m*13+Math.sin(p*.1)*m*3;a.setXYZ(c,i+s*(x+l**1.7*375),g,p);let _=st(.24+(h+.5)*.49+.12*d+.105*Math.cos(h*71+p*.018)+.09*Math.sin(p*.43),.06,1);o.push(.052+.79*_*_,.14+.72*_,.225+.73*_)}r.setAttribute("color",new ue(o,3)),r.computeVertexNormals(),n.add(new ne(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var UM=2/139.6,Af;function kM(){return Af||(Af=fetch(We("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let o=0;o<i;o++,e+=2)s[o]=t.getInt16(e,!0)*UM/400;let r=new Me;r.setAttribute("position",new Ie(s,3)),r.computeVertexNormals();let a=new Float32Array(i);for(let o=0;o<i;o+=9){let c=Math.abs(s[o+1]),h=Math.abs(s[o+2])<.121&&Math.abs(s[o])<.121?.145:c>.97?.27:.36;for(let f=o;f<o+9;f+=3)a[f]=h,a[f+1]=h*.99,a[f+2]=h*.94}return r.setAttribute("color",new Ie(a,3)),r})})),Af}var G0=zc();G0.shininess=48;function Jc(n){let t=fe(n),e=[],i=[],s=new Di({color:1053721,shininess:85}),r=-1;for(let o=0;o<4;o++){let c=fe(t,(o-1.5)*.251,1,0);e.push(c);let l=ge(c);for(let h of[-1,1]){for(let f of[-.745,-.497,0,.497,.745])o>0&&o<3&&f<0||l.box(At,0,f,h*.1229,.244,.004,.002);for(let f of[-.103,.103])for(let p of[-.972,-.475,.475,.972])l.cyl(2631973,f,p,h*.124,.004,.003,1.57,0,0,8)}if(o===1||o===2){for(let d of[-.627,.627])l.box(10197911,0,d,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=fe(c,0,.405,.124),f=document.createElement("canvas");f.width=f.height=256;let p=new Vn(f);p.colorSpace=Oe;let u=new ne(new fn(.219,.255),new rn({map:p}));if(u.position.z=.01,h.add(u),i.push({panel:h,map:p,c:f.getContext("2d"),i:o}),o===1){let d=document.createElement("canvas");d.width=256,d.height=384;let m=d.getContext("2d");m.fillStyle="#cc562c",m.save(),m.translate(103,354),m.rotate(-Math.PI/2),m.font="bold 114px sans-serif",m.fillText("TARS",0,0),m.restore();for(let _=0;_<12;_++)m.beginPath(),m.arc(143+37*(_%3),51+42*Math.floor(_/3),_%3===0?12:9,0,Math.PI*2),m.fill();let x=new Vn(d);x.colorSpace=Oe;let g=new ne(new fn(.233,.33),new rn({map:x,transparent:!0,depthWrite:!1}));g.position.set(0,.063,.13),c.add(g)}}l.finish()}kM().then(o=>{o.forEach((c,l)=>{let h=new ne(c,l<4?G0:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function a(o,c){if(t.scale.setScalar(o.propScale?.76:1),!(o.t>=r&&o.t-r<.12)){r=o.t;for(let{map:l,c:h,i:f}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=f===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let p=o.surface;h.fillText(f===1?"TARS":p?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let u=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);f===1?u.slice(0,5).forEach((d,m)=>h.fillText(d,14,91+m*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(p&&p.id!==2?String(p.readings||0):p?Math.max(0,Math.ceil(p.left))+" S":o.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(p?.id===3?"ICE READINGS":p?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let d=0;d<21;d++)h.fillRect(13+d*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(d*.7+o.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:a,pose(o,c,l,h=!1,f=0,p=0){let u=Math.sin(o),d=Math.cos(o),m=Math.pow(Math.abs(d),6),x=.066*c*u;for(let g=0;g<4;g++){let _=e[g],v=g===0?-1:g===3?1:0;if(h){let S=(g<2?-1:1)*.224*d;_.rotation.set(S,0,.024*u),_.position.set((g-1.5)*.251,Math.cos(S)+.126*Math.abs(Math.sin(S))+.118*Math.max(0,u*(g<2?-1:1)),-.92*Math.sin(S));continue}let M=v*u,E=c*Math.max(0,M),T=c*(v?.335*v*d:-.044*d);_.rotation.x=T,_.rotation.z=x+(v?.13*v*E:0);let y=Math.cos(_.rotation.z),A=Math.cos(T)*y+.123*(Math.abs(Math.sin(T))+Math.abs(Math.sin(_.rotation.z))),w=v?.204*E+.047*c*m:.127*c*(1-m);if(_.position.y=A+w,_.position.x=(g-1.5)*.251+.095*v*E,_.position.z=-.84*Math.sin(T)+.006*l,f>0){let S=p+g*Math.PI/4;_.rotation.x+=f*Math.atan2(Math.sin(S-T),Math.cos(S-T)),_.rotation.z*=1-f,_.position.y+=(1.012-_.position.y)*f,_.position.z*=1-f}}}}}var xe=128,Oi=.25,Kc=1/40,zM=.46,NM=tn[2]*zM,BM=NM*Kc*Kc/(Oi*Oi),H0=xe*Oi;function W0(){let n=new Float32Array(xe*xe),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(xe*xe*4),r=0,a=0,o=0,c=0,l=0,h=-1;for(let d=0;d<xe;d++)for(let m=0;m<xe;m++){let x=Math.min(m,d,xe-1-m,xe-1-d);i[d*xe+m]=.984-.49*Math.max(0,1-x/12)**2}function f(d,m,x){if(d=Math.round(d/Oi)-r,m=Math.round(m/Oi)-a,!(d<3||m<3||d>=xe-3||m>=xe-3))for(let g=-2;g<=2;g++)for(let _=-2;_<=2;_++){let v=_*_+g*g;t[(m+g)*xe+d+_]+=x*(v===0?1:v<=2?.31:-.2175)}}function p(){for(let m=1;m<xe-1;m++)for(let x=m*xe+1;x<(m+1)*xe-1;x++){let g=n[x],_=n[x-1]+n[x+1]+n[x-xe]+n[x+xe]-4*g;e[x]=(g+(g-t[x])*i[x]+BM*_)*(.999-.04*(1-i[x]))}let d=t;t=n,n=e,e=d}function u(d,m){let x=Math.floor((d.out?d.x:d.shipX)/Oi)-xe/2,g=Math.floor((d.out?d.z:d.shipZ)/Oi)-xe/2;if(Math.abs(x-r)>8||Math.abs(g-a)>8){for(let _ of[n,t]){e.fill(0);for(let v=1;v<xe-1;v++){let M=v+g-a,E=Math.max(1,1+r-x),T=Math.min(xe-1,xe-1+r-x);M>0&&M<xe-1&&T>E&&e.set(_.subarray(M*xe+E+x-r,M*xe+T+x-r),v*xe+E)}_.set(e)}r=x,a=g}if(d.touch>=0&&d.touch!==h){h=d.touch;for(let _=0;_<36;_++)f(d.shipX+3.9*Math.sin(_*.17453),d.shipZ+7.6*Math.cos(_*.17453),.046)}if(d.out&&!d.inPassage&&!d.jumpHeight){let _=Math.floor(d.pace/.52),v=Math.floor(d.stride/.61);(_!==c||d.landFlex>.94)&&f(d.x+(_%2?.13:-.13),d.z,d.landFlex>.94?.096:.04),v!==l&&f(d.bot.x,d.bot.z,.067),c=_,l=v}for(o+=Math.min(.25,m);o>=Kc;)p(),o-=Kc;for(let _=xe;_<xe*xe-xe;_++)s[4*_]=128.5+Math.max(-127,Math.min(127,n[_]*680)),s[4*_+1]=128.5+Math.max(-127,Math.min(127,(n[_+1]-n[_-1])*740)),s[4*_+2]=128.5+Math.max(-127,Math.min(127,(n[_+xe]-n[_-xe])*740)),s[4*_+3]=Math.min(255,Math.abs(n[_]-t[_])*12e3);return[r*Oi,a*Oi]}return s.fill(128),{pixels:s,update:u,N:xe}}var q0=`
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
`,X0=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${H0.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,OM=X0+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${S0}
  vec2 p=P.xz;
  float height=swell*h;
  ${T0}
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
}`,VM=X0+q0+`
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
}`;function GM(n,t){let e=n===2,i=new fn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=o=>o*94+o**3*1950+o**15*12500;for(let o=0;o<s.count;o++){let c=s.getX(o)*2,l=-s.getY(o)*2,h=r(c),f=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(o,h,Ks(h,f,n),f)}i.computeVertexNormals();let a=new ne(i,new Ce({uniforms:t,vertexShader:OM,fragmentShader:VM,side:ke}));return a.frustumCulled=!1,a}function Y0(n,t,e,i){let{renderer:s,camera:r,scene:a}=n,o=new As,c=Jc(o),l=Bc(o),h=new ne(new Mn(18e3,40,28),new Ce({side:je,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:q0+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,o.add(h);let f=new un(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,ui);f.wrapS=f.wrapT=nn,f.magFilter=f.minFilter=Ve,f.needsUpdate=!0;let p={};for(let[P,k]of Object.entries({detail:0,randomField:f,hullPlane:new pe,wake:f,wakeOrigin:new Xt,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new Xt,craft:new Xt,boots:new Xt,sun:X(),air:new Zt,lightColor:new Zt,deep:new Zt}))p[P]={value:k};h.material.uniforms=p;let u=new is(16772825,2.4);o.add(u,new Is(14872063,9007717,1.65));let d=fe(o,13,0,-22),m=ge(d);m.cyl(Ot,0,.7,0,.11,1.7,0),m.box(At,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let P of[-1,1])m.rod(Ot,[0,1.18,0],[P*.54,.05,0],.057);m.cyl(Xe,0,1.886,0,.126,.31,0,0,0,12,.126,1),m.finish();let x=ni(d,0,1.98,0,3.8,3.8,16750132,1),g=fe(o),_=ge(g);for(let P of[-1,1])for(let k of[-1,1]){let O=P*2.35,z=k*4;_.rod(Ot,[P*1.66,.14,z-.64],[O,-1.42,z],.145),_.rod(10921893,[O,-1.42,z],[P*2.05,-.36,z+.78],.073),_.cyl(At,O,-1.36,z,.147,.46,0,0,Math.PI/2),_.box(At,O,-1.48,z,.69,.19,2.1,0,0,0,.075),_.box(Ot,O,-1.38,z-1.11,.69,.13,.49,.43,0,0,.034);for(let j=0;j<7;j++)_.box(Ot,O,-1.375,z-.81+j*.28,.51,.027,.05)}_.finish();let v=1400,M=new Float32Array(v*3),E=new Me;for(let P=0;P<M.length;P++)M[P]=Math.random();E.setAttribute("position",new Ie(M,3));let T=new Ji(E,new Ce({transparent:!0,depthWrite:!1,uniforms:p,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));T.frustumCulled=!1,o.add(T);let y=new Ji(E,new Ce({transparent:!0,depthWrite:!1,uniforms:{...p,vent:{value:0},lift:{value:0},origin:{value:X()},pose:{value:new ee}},vertexShader:`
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
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));y.frustumCulled=!1,o.add(y);let A,w,S,b,C,I;function D(){A&&(b&&(o.remove(b),b.userData.release(),b=null),I&&(I.dispose(),C=I=null,p.wake.value=f),o.remove(A,w),A.geometry.dispose(),A.material.dispose(),w.dispose(),w.geometry.dispose(),w.material.dispose(),A=w=S=null)}function N(P){D(),P===2&&(C=W0(),I=new un(C.pixels,C.N,C.N,xn),I.magFilter=I.minFilter=Ve,I.needsUpdate=!0,p.wake.value=I),S=P,A=GM(S,p),o.add(A);let k=S===3;k&&(b=V0(),o.add(b)),p.air.value.set([0,0,12632249,11914714,15119238][S]),p.deep.value.set([0,0,4410712,3164518,4728885][S]),p.lightColor.value.set(k?13430271:16770758),p.sun.value.set(-.43,k?.34:.24,-.88).normalize(),u.position.copy(p.sun.value),w=new Cs(new Ua(1,0),new bn({color:k?8562875:8802619,roughness:.86,flatShading:!0}),S===2?0:1e3);let O=new He;for(let z=0;z<w.count;z++){let j=14+Math.random()**2*102,ft=Math.random()*6.28,Dt=j*Math.sin(ft),Vt=j*Math.cos(ft),it=.05+Math.random()**3*j*.055;j<50&&(it*=.29),O.position.set(Dt,Ks(Dt,Vt,S)-it*.51,Vt),O.rotation.set(.34,ft,.21),O.scale.set(it,it*(k?1.66:.73),it*1.14),O.updateMatrix(),w.setMatrixAt(z,O.matrix)}o.add(w)}function F(P,k,O){p.detail.value=+n.ultra();let z=P.surface;z.id!==S&&N(z.id);let j=S===2,ft=z.h,Dt=z.t,Vt=z.impact;if(j&&ft<30&&(p.wakeOrigin.value.set(...C.update(z,O)),I.needsUpdate=!0),p.planing.value=z.flood==="riding"?It.smoothstep(Math.hypot(z.vx,z.vz),26,100):0,p.hullYaw.value=z.yaw,p.stepRate.value=Math.min(1,z.move),p.t.value=z.weatherTime??Dt,p.storm.value=z.wind,p.front.value=j?Js(z):0,p.world.value=S,p.alt.value=ft,p.craft.value.set(z.shipX,z.shipZ),j){let Et=X(0,1,0).applyQuaternion(z.attitude);p.hullPlane.value.set(-Et.x/Et.y,-Et.z/Et.y,z.heave+.03,z.flood==="riding"?1:0)}p.touch.value=z.touch<0?-1:Dt-z.touch,p.robot.value.set(z.out?z.bot.x:400,z.out?z.bot.z:400),p.boots.value.set(z.out?z.x:400,z.out?z.z:400);let it=t.ship;o.add(it,e.room),it.visible=P.view!==1||z.out&&(!z.inPassage||z.depth>6.8);let W=It.smoothstep(ft,410,1800);it.position.set(z.shipX,ft+(j?.96:1.24+.32*P.gearTravel)+z.heave+Vt*2,z.shipZ),it.quaternion.copy(z.attitude),t.body.rotation.set(-.023*W,0,-.057*W),t.update(P.t,Math.max(Oc(P),z.spark||0),0,1,z,P.pos,null,1/0,P.liftPower);let Z=y.material.uniforms;Z.origin.value.copy(it.position),Z.pose.value.setFromMatrix4(new qt().makeRotationFromQuaternion(it.quaternion)),Z.vent.value=z.vent||(z.flood==="draining"?.31:0),Z.lift.value=Math.min(1,P.liftPower*2)*Math.exp(-ft*.2)+Math.exp(-Math.abs(Dt-z.touch))+.5*Math.min(1,z.heave/20),y.visible=j&&(Z.vent.value>0||Z.lift.value>.02),g.visible=it.visible&&P.gearTravel>.001,g.scale.y=P.gearTravel,g.position.copy(it.position),g.quaternion.copy(it.quaternion),e.update(P,k,O),e.room.visible=!it.visible||z.out||z.hatch>0,e.room.position.copy(it.position).add(X(0,-.82,0).applyQuaternion(it.quaternion)),e.room.quaternion.copy(it.quaternion);let nt=(Et,B)=>g0(z,Et,B,Ks(Et,B,S)-(j?.34:0)),lt=nt(z.x,z.z);l.pose(z,P,lt,nt),c.bot.visible=z.out||z.hatch>0,c.bot.position.copy(z.bot),c.bot.position.y=nt(z.bot.x,z.bot.z),c.bot.scale.setScalar(z.inPassage?.87:1),c.bot.rotation.y=z.heading;let dt=/Sampling|Testing/.test(z.botActivity||"");if(c.bot.rotation.x=dt?-.16*Math.sin(Math.PI*st((z.nextJob-z.t)/10,0,1)):0,z.out&&c.pose(z.stride*3.13,Math.min(1,z.robotSpeed*.48),k.level,!1,z.roll,z.stride),z.out&&c.refresh(P,k),c.bot.visible&&!P.propScale&&c.bot.scale.setScalar(.9+.1*It.smoothstep(yn(z,z.bot.x,z.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(Dt*6),d.visible=!z.sample,z.out){if(r.position.set(z.x,lt+(z.jumpHeight||0)-.071*(z.landFlex||0)+(z.eye||1.628)+Math.sin(z.pace*4)*.027,z.z),r.rotation.set(P.pitch,P.yaw,.017*Math.sin(z.pace*2),"YXZ"),P.view!==1){let Et=l.root.position.clone().add(X(0,1.13,0)),B=P.view===2?X(.46,.79,3.54).applyEuler(new le(st(P.pitch,-.88,.17),P.yaw,0,"YXZ")):X(0,0,5).applyEuler(new le(-z.orbitPitch,z.orbitYaw,0,"YXZ"));for(let Yt=1;Yt<=16;Yt++){let Ut=Et.clone().addScaledVector(B,Yt/16).sub(it.position).applyQuaternion(it.quaternion.clone().invert());if(!(Math.abs(Ut.x)<.65&&Ut.z>.25&&Ut.z<9.5&&Ut.y<.97)&&Math.abs(Ut.x)<4.96&&Math.abs(Ut.y)<1.55&&Ut.z>-10.35&&Ut.z<8.65){B.multiplyScalar((Yt-1)/16);break}}r.position.copy(Et).add(B),r.position.y=Math.max(r.position.y,.6+Ks(r.position.x,r.position.z,S)),r.lookAt(Et),B.length()<.66&&(l.root.visible=!1,r.position.copy(Et).add(X(0,.488,0)),r.rotation.set(P.pitch,P.yaw,0,"YXZ"))}}else if(P.view>=4)Zc(r,P,it);else if(P.view===1)e.eye(r.position,P).applyQuaternion(it.quaternion).add(e.room.position),r.rotation.set(P.walk?P.pitch:P.pitch-.052-.15*(1-W)*Math.min(1,ft/150),P.yaw,0,"YXZ"),r.quaternion.premultiply(it.quaternion);else{let Et=X(5,6.6-3.6*P.liftPower*It.smoothstep(ft,1,7),29).applyAxisAngle(X(0,1,0),z.yaw);if(P.view===3&&(Et=X(0,0,26).applyEuler(new le(-z.orbitPitch,z.orbitYaw,0,"YXZ"))),j&&ft<1250){if(P.view===2&&z.phase==="landed"){let Nt=It.smoothstep(Js(z)-z.shipZ,-lo-460,-lo+115)*(1-It.smoothstep(Js(z)-z.shipZ,2850,4500));Et.applyAxisAngle(X(0,1,0),Nt*(1.53-z.yaw)),Et.multiplyScalar(1+Nt*.27),Et.y+=Nt*Math.min(6,z.heave*.15)}let B=it.position.y+1.8,Yt=Et.y+Math.min(3,z.heave*.21);for(let Nt=2;Nt<=16;Nt++){let St=Nt/16,$=Qs(z,z.shipX+Et.x*St,z.shipZ+Et.z*St);Yt=Math.max(Yt,1.8+($-B+St*7)/St)}let Ut=z.cameraLift??Yt;Et.y=z.cameraLift=Math.max(Yt,Ut+(Yt-Ut)*(1-Math.exp(-O*3.1)))}if(r.position.copy(it.position).add(Et),r.lookAt(it.position.clone().add(X(0,1.8,-1))),P.view===3&&W>0){let B=Et.clone().applyQuaternion(it.quaternion),Yt=new ae().setFromRotationMatrix(new qt().lookAt(B,X(),X(0,1,0).applyQuaternion(it.quaternion)));r.position.lerp(it.position.clone().add(B),W),r.quaternion.slerp(Yt,W)}if(P.view===2&&W>0){let B=X(0,(5.57-3.1*P.liftPower+Math.sin(P.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(it.quaternion);r.position.lerp(it.position.clone().add(B),W),r.quaternion.slerp(it.quaternion,W)}}if(P.view===2&&z.phase==="down"&&S===3&&!z.out&&!z.free){let Et=It.smoothstep(ft,150,355)*(1-It.smoothstep(ft,1210,1770)),B=X(0,31,11).applyAxisAngle(X(0,1,0),z.yaw),Yt=new ae().setFromRotationMatrix(new qt().lookAt(B,X(),X(0,1,0)));r.position.lerp(B.add(it.position),Et),r.quaternion.slerp(Yt,Et)}if(z.out&&c.bot.visible){let Et=r.position,B=X(z.x,lt+1.23,z.z).sub(Et),Yt=c.bot.position.clone().add(X(0,1.12,0)).sub(Et),Ut=st(Yt.dot(B)/Math.max(B.lengthSq(),.001),0,1);Yt.addScaledVector(B,-Ut).length()<.83&&(c.bot.visible=!1)}let Ct=.001*z.wind+91e-6*Math.abs(z.heaveRate)+.028*Math.exp(-Math.abs(Dt-z.touch)*2)+.087*Vt;r.rotateZ(Math.sin(Dt*19)*Ct+Vt*.42),r.rotateX(Math.sin(Dt*41)*Ct),r.updateMatrixWorld(),h.position.copy(r.position),i(o,r,P),s.setRenderTarget(null),s.clear(),s.render(o,r),a.add(it,e.room)}return F.prepare=P=>{S!==P&&N(P)},F.release=D,F}var tr=(...n)=>new V(...n),th=tr(0,0,1),HM=.4,Ef=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;Ef.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}Ef.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var WM=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function Z0(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,a,o,c]of WM){let l=tr(r,a,o).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,f,p,u,d]of Ef){if(Math.abs(l.z)>d+c)continue;let m=Math.cos(h),x=Math.sin(h),g=l.x*m+l.y*x-f,_=-l.x*x+l.y*m;if(Math.abs(g)>p+c||Math.abs(_)>u+c)continue;let v=tr(g,_,l.z);v.sub(v.clone().clamp(tr(-p,-u,-d),tr(p,u,d)));let M=c-v.length();if(M<=0||M<=s?.pen)continue;v.lengthSq()||v.set(0,0,l.z>=0?1:-1),v.normalize().applyAxisAngle(th,h),s={point:l.clone().addScaledVector(v,-c).applyQuaternion(n.stationQ),pen:M,normal:v.applyQuaternion(n.stationQ)}}}return s}function Cf(n,t,e,i){let s=i.normal,r=i.point,a=n.dockAxis.clone().cross(r).multiplyScalar(e),o=n.vel.clone().multiplyScalar(t).sub(a),c=Math.max(0,-o.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<HM||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*o.length()),h=Math.min(1,l/18),f=n.body[1].clone().multiplyScalar(t).add(r),p={t:n.t,n:s,velocity:a,origin:f,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:f.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};if(YM(n,p,l,o,t,e),n.damage.push(p),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector(tr(.17,.3,-.25),h),n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let u=tr(0,1,0).applyQuaternion(n.q),d=n.pos.clone().multiplyScalar(t).addScaledVector(u,2.5).addScaledVector(s,2),m=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(s,1.1).addScaledVector(u,2.2);n.eva={pos:d,drift:m,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message("Rapid decompression \xB7 Suit on emergency oxygen",5)}function $0(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new ae().setFromEuler(new le((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new ae().setFromEuler(new le(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var j0=12e5,ho=25e3,eh=j0*24**2,qM=eh*.56,XM=101.325;function Q0(n,t,e,i){let s=e.clone().divideScalar(j0);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/eh}function YM(n,t,e,i,s,r){let a=t.station,o=t.ship,c=Math.hypot(a.x,a.y)>17?(Math.round(Math.atan2(a.y,a.x)*6/Math.PI)+12)%12:a.x>5?13:12,l=o.z>4.5?Math.abs(o.x)>1.55?o.x>0?3:2:1:Math.abs(o.x)>3.6?o.x>0?5:4:0,h="E"+c,f="R"+l;t.hits=[h,f],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(eh*r));for(let x of t.hits){let g=x[0]==="R",_=n.sections[x]??={integrity:100,pressure:g&&l>1?null:XM,area:0,volume:g?l===0?78:13:c===12?65:c===13?100:350},v=_.integrity;_.integrity=Math.max(0,v-(g?100:83)*Math.min(1,e/18)**1.35),_.integrity<=82&&_.pressure!==null&&(_.area+=6e-4+.18*((100-_.integrity)/100)**3,_.arm=(g?o:a).clone(),_.normal=t.n.clone().multiplyScalar(g?-1:1).applyQuaternion((g?t.shipQ:t.stationQ).clone().invert()))}let p=a.clone().applyQuaternion(t.stationQ),d=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(d,-1/s);let m=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(d).multiplyScalar(ho);if(n.sections[h].area>0){let x=ho*.9*t.strength;m.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/ho/s)}Q0(n,p,m,s)}function Rf(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let a=r.pressure;r.pressure=a*Math.exp(-t*196*r.area/r.volume);let o=(a-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-o*318),f=r.arm.clone().applyQuaternion(l);c||n.linked?Q0(n,f,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(ho*e)),n.omega.addScaledVector(f.cross(h).applyQuaternion(n.q.clone().invert()),1/(ho*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),a=n.momentum.length()/qM,o=new ae().setFromAxisAngle(r,a*t);n.mount.premultiply(o).multiply(new ae().setFromAxisAngle(th,-a*t)).normalize();let c=th.clone().applyQuaternion(n.mount),l=new ae().setFromUnitVectors(c,r);n.mount.premultiply(new ae().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot(th.clone().applyQuaternion(n.mount))/eh}n.spinBias+=t*(n.stationSpin-i)}}var If=.08,J0=n=>X(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),K0=n=>n.carrier?X(.063,.063,.092):X(.22,.22,n.range<125?.5:.32);function Pf(n,t,e,i){let s=t-n,r=e*i;return Math.abs(s)<=r?t:n+Math.sign(s)*r}function er(n,t,e){let i=n.q.clone().invert().multiply(e),s=X(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),a=s.setLength((i.w<0?-r:r)/t).multiplyScalar(t),o=n.aimMemory&&n.aimMemory.owner===n.auto?n.aimMemory:null,c=o?.feed?.clone()||X();if(o&&t>=.004){let p=o.q.clone().invert().multiply(e),u=X(p.x,p.y,p.z),d=2*Math.atan2(u.length(),Math.abs(p.w));c=u.setLength((p.w<0?-d:d)/t).applyQuaternion(n.q.clone().invert().multiply(e))}(!o||t>=.004)&&(n.aimMemory={q:e.clone(),feed:c.clone(),owner:n.auto});let l=K0(n),h=J0(n),f=X();for(let p of["x","y","z"]){let u=a[p],d=Math.sqrt(1.6*l[p]*Math.abs(u))+Math.abs(c[p]);f[p]=st(u/t,-d,d)}return f.divide(h),{x:f.x,y:f.y,z:f.z}}function t1(n,t,e,i,s){if(e.drive!=null||e.brake)return{...er(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||X(),a=e.velocity||X(),o=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(o).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=a.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(If).clampLength(0,1);return{...er(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function uo(n,t,e,i){let{x:s=0,y:r=0,z:a=0,brake:o=!1,precision:c=!1}=e,l=X(st(s,-1,1),st(r,-1,1),st(a,-1,1)).multiply(J0(n)),h=K0(n);n.omega.set(Pf(n.omega.x,l.x,h.x,t),Pf(n.omega.y,l.y,h.y,t),Pf(n.omega.z,l.z,h.z,t)),n.q.multiply(new ae().setFromEuler(new le(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let f=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!o,p=n.sections?.R2?.integrity??100,u=n.sections?.R3?.integrity??100,d=n.carrier?1:(p+u)/200,m=f?st(e.drive||0,-1,1)*d:0;p!==u&&!n.carrier&&(n.omega.y+=t*m*(u-p)*8e-4),n.previousDrive=n.thrust,n.commandDrive=m,n.precision=!!c,n.thrust=c?0:n.thrust+(m-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(f&&e.strafe||0,f&&e.lift||0,c?-m:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function Lf(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:a=!1}=e,o=n.translation.clone().multiplyScalar(If),c=0;if(!s){let h=lf(i,r),f=n.previousDrive-n.commandDrive,p=-Math.expm1(-6*t)/6;o.z=-h*(n.commandDrive+f*p/t),c=-h*f*((t-p)/6-.5*t*p)}o.applyQuaternion(n.q),a&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,o.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(o).applyQuaternion(n.q.clone().invert()).divideScalar(If).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(X(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(o,.5*t*t/i),n.vel.addScaledVector(o,t/i).clampLength(0,.12),a&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(o.length()*.24+18e-5))}var Df=n=>Math.hypot(n.x-13,n.z+22),e1=n=>n.id===2?"Wave":"";function nr(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:X(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},_f(n,n.surface),n.omega.set(0,0,0)}function nh(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):(Bi(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),E0(n,e,t);return}if(t==="exit"||t==="board")x0(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&Df(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function n1(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,_f(n,i),i.phase==="landed"&&(v0(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,nh(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:a=0,side:o=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let f=i.phase!=="landed";if(f&&(s||h||r||a||o||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&Bi(n),f&&i.free)P0(n,i,t,e);else if(i.phase==="down"){let _=tn[i.id];(s||r||a||o||l)&&(i.guided=!1);let v=i.id===3&&i.guided?Tf(i):null,M=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),E=s<-.05,T=l||v?.hold?0:E?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,M*(1+Math.max(0,s)*.36)),y=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),A=_/(1+i.h/(i.local.radius*i.local.scale))**2,w=st(A-y+(i.sink-T)*3.2,0,_+17);i.sink+=t*(A-y-w),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||v?.hold;let S=st(i.h/8,0,1);i.yawRate+=(a*.37*S-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let b=Math.sin(i.yaw),C=Math.cos(i.yaw),I=st(-1.6*i.shipZ-1.6*i.vz,-14,14),D=st(v?(v.lateral*C-I*b)/7:o-a,-1,1)*S*7,N=st(v?(v.lateral*b+I*C)/8:r,-1,1)*S*8;i.vx+=t*(D*C+N*b-i.vx*1.1),i.vz+=t*(N*C-D*b-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let F=i.shipX-13,P=i.shipZ+22,k=Math.hypot(F,P);if(k<14&&i.h<24&&(i.shipX=13+14*F/Math.max(.001,k),i.shipZ=-22+14*P/Math.max(.001,k)),i.waveOrigin=i.shipZ,i.id!==2){let z=Math.hypot(i.shipX,i.shipZ),j=31+Math.min(90,i.h*.22);z>j&&(i.shipX*=j/z,i.shipZ*=j/z)}i.bank+=(st(-D*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let O=It.smoothstep(i.h,65,1800);i.pitch+=(-1.32*O-.095*S+N*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=w/(_+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let _=Tf(i);i.vx+=t*(_.lateral-i.vx*1.1),i.shipX+=i.vx*t,_.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*It.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&A0(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let _=i.id===2&&i.out?i.left+(i.z-i.shipZ)/us:i.left;_<48&&!i.warning&&(i.warning=1,n.say("wave")),_<22&&i.warning===1&&(i.warning=2,co(n)==="Outside"&&n.say("backnow")),_<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(co(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}f&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,Bi(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=st((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,O0(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:st(1-i.left/78,0,1)*st((i.left+34)/22,0,1);let{basis:p,normal:u,radius:d,scale:m,attitude:x}=i.local;i.attitude.setFromEuler(new le(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,It.smoothstep(i.h,1110,1800)),n.q.copy(p).multiply(i.attitude);let g=X(i.shipX,d*m,i.shipZ).applyQuaternion(p).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(g,d+(i.h+i.heave)/m),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let _=g.clone().multiplyScalar(-i.sink);i.manualLift&&_.add(X(i.vx,0,i.vz).applyQuaternion(p).projectOnPlane(g)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:_,departing:!i.manualLift,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(m),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var sa=[0,0,12e3,13500,14700],fo=1800;function ir(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*sa[t]}function ih(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=X(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(X(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),a=new ae().setFromRotationMatrix(new qt().makeBasis(s,i,r)),o=a.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:a,attitude:o,scale:sa[t]/e}}function i1(n,t){let e=st((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function QM(n,t,e,i,s){let r=Math.asin(st(i,-1,1))*180/Math.PI,a=90-i1(e,t.alt)*180/Math.PI,o=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<o?"lowentry":r>a+10?"steep":r<a-10?"shallow":"";t.band={pitch:r,desired:a,min:o,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function s1(n,t,e,i){let s=ir(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),a=X(0,0,-1).applyQuaternion(n.q),c=X(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=i1(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),f=new ae().setFromUnitVectors(a,h),p=n.q.clone().rotateTowards(f.multiply(n.q),i*.21);return{...er(n,i,p),drive:st(a.dot(r)*1.6,0,1)}}function r1(n,t,e,i,s,r,a,o,c=!1,l=!1){let h=n.body[t],f=sa[t]/e,p=n.pos.clone().sub(h).normalize(),u=p.clone().negate(),d=ir(n,t,e),m=n.entry;if(!m){if(d>fo&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&d>fo&&!n.manualEntry&&!(r>0&&s.dot(u)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;m=n.entry={id:t,alt:d,velocity:n.vel.clone().multiplyScalar(n.range<130?840:f).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(m.band=null,c&&(m.manualLift=!0),m.departing)if(o||r)m.departing=!1,n.thrust=0;else{let b=2.26*sa[t]-d,C=Math.min(340,Math.sqrt(Math.max(0,b)*16)),I=-m.sink+st(C+.3+m.sink,-10*i,7*i),D=m.velocity.clone().projectOnPlane(p).multiplyScalar(Math.exp(-i*.38));if(m.velocity.copy(p).multiplyScalar(I).add(D),n.pos.addScaledVector(m.velocity,i/f),n.vel.copy(m.velocity).divideScalar(f),m.alt=ir(n,t,e),m.sink=-I,n.thrust=.86,m.alt<=fo&&I<0){let N=ih(n,t,e),F=m.velocity.clone().applyQuaternion(N.basis.clone().invert());nr(n,{...N,height:m.alt,sink:-I,lateral:F.x,longitudinal:F.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=N.attitude.clone()}else b<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"));return!0}(o||r)&&(n.guided=!1);let x=m.velocity,g=tn[t]/(1+d/sa[t])**2,_=x.dot(u),v=Math.exp(-Math.max(0,d)/4200),M=Math.sqrt(Math.max(0,d-fo)*16+86**2),E=n.guided&&n.fuel>0?st((_-M)*2,0,45):0,T=c&&n.fuel>0&&n.engine==="ready",y=(a?19.61:9.80665)*n.thrust,A=Math.min(.48,v*(l?.0018:16e-5)*x.length()),w=tn[t]+17,S=n.fuel>0?bf(m,d,g,y*s.dot(p)-A*_,w,T,!1):0;if(m.hold!=null&&!r&&n.fuel>0){let b=x.clone().projectOnPlane(p),C=Sf(b.length(),w,S);x.addScaledVector(b.normalize(),-C*i),n.liftPower=Math.hypot(S,C)/w}else n.liftPower=Math.min(1,(S+E)/w);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(m.hold=null),o)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(u,i*(g-E)),x.addScaledVector(s,i*y),x.addScaledVector(p,i*S),x.multiplyScalar(Math.exp(-i*A)),n.guided||d<9e3){let b=x.clone().addScaledVector(u,-x.dot(u));x.addScaledVector(b,-Math.min(1,i*(n.guided?.025+.25*v:.14*v)))}if(m.heat=st(v*x.lengthSq()/39e3,0,1),m.sink=x.dot(u),m.braking=E>0,n.pos.addScaledVector(x,i/f),n.vel.copy(x).divideScalar(f),m.alt=ir(n,t,e),m.sink>0&&!T&&(m.manualLift=!1),m.alt<11e3&&m.sink>=0&&!m.manualLift&&!T&&m.hold==null&&QM(n,m,t,s.dot(u),M),m.alt<=fo){let b=ih(n,t,e),C=x.clone().applyQuaternion(b.basis.clone().invert());nr(n,{...b,guided:n.guided,height:m.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=m.hold,T?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=b.attitude.clone()):t===3&&n.say("icepath")}else m.alt>4.4*sa[t]&&m.sink<0&&(n.liftAxis=c?p.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var fs=n=>9.80665*(n?2:1),Fn=299792458,sr=fs(!0),JM=14766e7;function Sn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function sh(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,It.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let a=new Rs(i),o=a.getLength()*JM,c=2*Fn/sr*Math.acosh(1+o*sr/(2*Fn*Fn));return{curve:a,duration:c,meters:o}}function Ff(n){if(n.first){let f=n.elapsed<n.first.duration,p=f?n.first:n.last;p.elapsed=f?n.elapsed:n.elapsed-n.first.duration;let u=Ff(p);return n.kps=p.kps,n.braking=p.braking,n.passed=!f,n.remaining=p.remaining+(f?n.last.meters/1e3:0),u}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),a=r?Math.max(0,t-e):e,o=(r?n.endRapidity:n.startRapidity)||0,c=o+a*sr/Fn,l=2*Fn*Fn*(Math.sinh(c*.5)**2-Math.sinh(o*.5)**2)/sr/Math.max(1,s),h=r?1-l:l;return n.kps=Fn*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(It.clamp(h,0,1))}var KM=185e6,po=(n,t,e=!0)=>(100+n)*-Math.expm1(-fs(e)*t/KM);function a1(n,t,e){let i=Math.atanh(t/Fn),s=Math.atanh(e/Fn),r=Math.acosh((n.meters*sr/(Fn*Fn)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Fn/sr,duration:(2*r-i-s)*Fn/sr}}function o1(n,t,e,i,s,r){let a=i[r],o=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,f=2*Math.asin(1/(1+l*h**2/c)),p=e.clone().cross(a).setLength([0,0,42800,29100,21100][r]),u=p.clone().normalize(),d=t.clone().sub(a).normalize(),m=d.clone().addScaledVector(u,-d.dot(u)).normalize(),x=Math.acos(It.clamp(u.dot(d),-1,1)),g=Math.min(Math.PI-f,x),_=C=>p.clone().addScaledVector(u,h*Math.cos(C)).addScaledVector(m,h*Math.sin(C)),v=_(g+f),M=_(g),E=v.length(),T=M.length();if(T<=E||n.distanceTo(a)<o*2.7)return null;let y=a.clone().addScaledVector(e,o*1.46),A=a1(sh(n,y,e),0,E),w=a1(sh(y,t,e),T,0),S=A.duration+w.duration,b=A.meters+w.meters;return{via:r,turn:f,gain:T-E,vi:E,vo:T,first:A,last:w,curve:A.curve,meters:b,duration:S}}var tb=n=>1+Math.sqrt(Math.max(1-n*n,0)),u1=(n,t="in")=>({spin:n,rHorizon:tb(n),chart:t}),Un=u1(.94,"in"),l1=new Map;function f1(n){let t=l1.get(n);return t||l1.set(n,t=u1(n,"in")),t}function eb(n){return[n[0],-n[2],n[1]]}var Uf=n=>[n,0,0,0],rr=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2],n[3]+t[3]],c1=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2],n[3]-t[3]],yi=(n,t)=>[n[0]*t[0],n[1]*t[0]+t[1]*n[0],n[2]*t[0]+t[2]*n[0],n[3]*t[0]+t[3]*n[0]],Vi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t,n[3]*t];function kf(n,t){let e=1/t[0],i=n[0]*e;return[i,(n[1]-t[1]*i)*e,(n[2]-t[2]*i)*e,(n[3]-t[3]*i)*e]}function h1(n){let t=Math.sqrt(Math.max(n[0],1e-300)),e=.5/t;return[t,n[1]*e,n[2]*e,n[3]*e]}function aa(n,t=Un){let e=t.spin,i=n[0]*n[0]+n[1]*n[1]+n[2]*n[2]-e*e;return Math.sqrt(Math.max(.5*(i+Math.sqrt(i*i+4*e*e*n[2]*n[2])),1e-300))}function zf(n,t){let e=t.spin,i=[n[0],1,0,0],s=[n[1],0,1,0],r=[n[2],0,0,1],a=yi(r,r),o=c1(rr(rr(yi(i,i),yi(s,s)),a),Uf(e*e)),c=Vi(rr(o,h1(rr(yi(o,o),Vi(a,4*e*e)))),.5),l=h1(c),h=kf(Vi(yi(c,l),2),rr(yi(c,c),Vi(a,e*e))),f=kf(Uf(1),rr(c,Uf(e*e))),p=t.chart==="in"?1:-1,u=p*e;return{r:l,f:h,lx:Vi(yi(rr(yi(l,i),Vi(s,u)),f),p),ly:Vi(yi(c1(yi(l,s),Vi(i,u)),f),p),lz:Vi(kf(r,l),p)}}function ah(n,t=Un){return zf(n,t).f[0]}function oa(n,t=Un){let e=zf(n,t);return[e.lx[0],e.ly[0],e.lz[0]]}function mo(n,t=Un){let e=ah(n,t),i=[1,...oa(n,t)],s=[-1,1,1,1];return i.map((r,a)=>i.map((o,c)=>(a===c?s[a]:0)+e*r*o))}function d1(n,t=Un){let e=ah(n,t),i=[-1,...oa(n,t)],s=[-1,1,1,1];return i.map((r,a)=>i.map((o,c)=>(a===c?s[a]:0)-e*r*o))}function oh(n,t,e,i=Un){let s=zf(n,i),r=[s.lx[0],s.ly[0],s.lz[0]],a=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2],o=s.f[0],c=[0,1,2].map(h=>t[h]-o*a*r[h]),l=[1,2,3].map(h=>{let f=t[0]*s.lx[h]+t[1]*s.ly[h]+t[2]*s.lz[h];return .5*(a*a*s.f[h]+2*o*a*f)});return{dP:c,dp:l}}var ra=(n,t,e)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]];function nb(n,t,e,i,s=Un,r=null){let a=(d,m)=>{let x=oh(d,m,e,s);return r&&(x.dp=x.dp.map((g,_)=>g+r[_])),x},o=a(n,t),c=a(ra(n,.5*i,o.dP),ra(t,.5*i,o.dp)),l=a(ra(n,.5*i,c.dP),ra(t,.5*i,c.dp)),h=a(ra(n,i,l.dP),ra(t,i,l.dp)),f=(d,m,x,g)=>[0,1,2].map(_=>(d[_]+2*m[_]+2*x[_]+g[_])*i/6),p=f(o.dP,c.dP,l.dP,h.dP),u=f(o.dp,c.dp,l.dp,h.dp);return{P:[n[0]+p[0],n[1]+p[1],n[2]+p[2]],p:[t[0]+u[0],t[1]+u[1],t[2]+u[2]]}}function rh(n,t,e,i=Un){let s=ah(n,i),r=oa(n,i),a=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2];return-e+s*a}function ib(n,t,e=Un){let i=ah(n,e),s=oa(n,e),r=t[0]*s[0]+t[1]*s[1]+t[2]*s[2],a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=i*i*r*r+(1+i)*(a-i*r*r+1);return(i*r-Math.sqrt(Math.max(o,0)))/(1+i)}function p1(n,t,e,i=Un){let s=rh(n.P,n.p,n.pt,i),r=nb(n.P,n.p,n.pt,e,i,eb(t||[0,0,0]));n.P=r.P,n.p=r.p,n.pt=ib(n.P,n.p,i);let a=rh(n.P,n.p,n.pt,i);return n.t+=.5*e*(s+a),n.tau+=e,n}function go(n,t,e){let i=0;for(let s=0;s<4;s++)for(let r=0;r<4;r++)i+=n[s][r]*t[s]*e[r];return i}function m1(n,t,e,i=Un){let s=d1(n,i),r=[e,t[0],t[1],t[2]];return s.map(a=>a[0]*r[0]+a[1]*r[1]+a[2]*r[2]+a[3]*r[3])}function Nf(n,t,e=Un){let i=mo(n,e),s=Math.sqrt(-go(i,t,t)),r=t.map(o=>o/s),a=i.map(o=>o[0]*r[0]+o[1]*r[1]+o[2]*r[2]+o[3]*r[3]);return{P:[...n],p:[a[1],a[2],a[3]],pt:a[0],tau:0,t:0}}var xo=492.55;var sb=299792458,y1=xo/sb,g1=new V(0,1,0),rb=(n,t)=>1/(n**1.5+t);function ch(n){if(!n.ks||n.ks.spin!==n.spin){let t=new ae().setFromUnitVectors((n.up||g1).clone().normalize(),g1);n.ks={q:t,inv:t.clone().invert(),par:f1(n.spin),spin:n.spin}}return n.ks}var Bf=(n,t)=>{let e=t.clone().applyQuaternion(n);return[e.x,-e.z,e.y]},Of=(n,t)=>new V(t[0],t[2],-t[1]).applyQuaternion(n);function x1(n,t){let e=Math.hypot(n[0],n[1],n[2]),i=Math.hypot(n[0],n[1]);if(e<1e-300)return[0,0,0];let s=Math.hypot(e,t)*i/e,r=Math.atan2(n[1],n[0])+Math.atan2(t,e);return[s*Math.cos(r),s*Math.sin(r),n[2]]}function Vf(n,t){let e=t.spin,i=aa(n,t),r=Math.hypot(n[0],n[1])/Math.hypot(i,e),a=Math.atan2(n[1],n[0])-Math.atan2(e,i);return[i*r*Math.cos(a),i*r*Math.sin(a),n[2]]}function v1(n,t,e,i){let s=Math.hypot(e[0],e[1],e[2]);if(s<1e-300)return[0,0,0];let r=1e-5*Math.max(1,i),a=e.map(l=>l/s),o=n(t.map((l,h)=>l+r*a[h])),c=n(t.map((l,h)=>l-r*a[h]));return o.map((l,h)=>(l-c[h])/(2*r)*s)}var _1=(n,t)=>new V().crossVectors(n.axis,t).multiplyScalar(n.omega);function Gf(n,t,e){let{q:i,par:s}=ch(e),r=s.spin,a=Bf(i,n),o=t.clone().add(_1(e,n)),c=Bf(i,o).map(u=>u*xo),l=x1(a,r),h=v1(u=>x1(u,r),a,c,Math.hypot(...a)),f=mo(l,s),p=[1,...h];if(!(go(f,p,p)<-.02)){let u=oa(l,s);p=[1,-.85*u[0],-.85*u[1],-.85*u[2]]}return Nf(l,p,s)}function ab(n,t,e,i,s=0){let{inv:r,par:a}=ch(t),o=a.spin,c=oh(n.P,n.p,n.pt,a).dP,l=rh(n.P,n.p,n.pt,a),h=c.map(u=>u/l),f=Vf(n.P,a),p=v1(u=>Vf(u,a),n.P,h,Math.hypot(...n.P));return e.copy(Of(r,f)),i.copy(Of(r,p)).divideScalar(xo),s&&(e.applyAxisAngle(t.axis,s),i.applyAxisAngle(t.axis,s)),i.sub(_1(t,e)),n}function ob(n,t,e,i){let s=mo(n.P,i),r=m1(n.P,n.p,n.pt,i),a=[0,e[0],e[1],e[2]],o=go(s,r,a),c=a.map((f,p)=>f+o*r[p]),l=Math.sqrt(go(s,c,c));if(!(l>1e-9))return;let h=Nf(n.P,r.map((f,p)=>f+t*c[p]/l),i);!h.p.every(Number.isFinite)||!Number.isFinite(h.pt)||(n.p=h.p,n.pt=h.pt)}var lh=n=>n.P.every(Number.isFinite)&&n.p.every(Number.isFinite)&&Number.isFinite(n.pt);function M1(n,t,e,i=0,s=null){let r=aa(n.P,e),a=Math.min(400,Math.max(1,Math.ceil(t/(.03*(r**1.5+e.spin)))));for(let o=0;o<a;o++)p1(n,null,t/a,e),i&&s&&ob(n,i*t/a,s,e);return n}function b1(n,t,e,i,s=null){let{q:r,par:a}=ch(e),o=i/xo;if(!(o>0))return null;let c=Gf(n,t,e);if(!lh(c)||(M1(c,o,a,s?.accel||0,s?.accel?Bf(r,s.dir):null),!lh(c)))return null;let l=-e.omega*c.t*xo,h=new V,f=new V;return ab(c,e,h,f,l),[h.x,h.y,h.z,f.x,f.y,f.z].every(Number.isFinite)?(n.copy(h),t.copy(f),{r:aa(c.P,a),energy:-c.pt}):null}function S1(n,t,e){let i=Gf(n,t,e);return lh(i)?-i.pt:NaN}function w1(n,t,e,i,s=180){let{inv:r,par:a}=ch(e),o=Gf(n,t,e),c=[],l=()=>Of(r,Vf(o.P,a));c.push(l());for(let h=0;h<s;h++){let f=aa(o.P,a),p=Math.hypot(...oh(o.P,o.p,o.pt,a).dP),u=Math.min(.018/rb(f,a.spin),.027*(f**1.5+a.spin),.06*f/Math.max(p,1e-6));if(M1(o,u,a),!lh(o))break;let d=l();if(d.length()<i.low||d.length()>i.high)break;c.push(d)}return c}var Hf=1/492.55,lb=(n,t)=>Hf/(n**1.5+t);function yo(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:lb(n.length(),e),spin:e,up:t}}function T1(n,t,e){let i=X().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/Hf),r=t.clone().divideScalar(Math.hypot(Hf,t.length())),a=r.dot(i.normalize()),o=Math.max(0,r.lengthSq()-a*a);return 299792.458*Math.sqrt((s+a)**2+o*(1-s*s))/(1+s*a)}function hh(n,t,e,i,s=null){return b1(n,t,e,i,s)}function A1(n,t,e){return w1(n,t,e,{low:Le(e.spin),high:94})}var qn=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],E1=Array.from({length:12},(n,t)=>X(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),vi=E1.concat([X()]),cb=[...E1.map((n,t)=>[t,(t+1)%12]),[12,0]],C1=cb.map(([n,t])=>{let e=vi[t].clone().sub(vi[n]),i=e.length(),s=vi[n],r=vi[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function R1(n){let t=vi.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var la=Math.PI*2,si=()=>new ae,Ye=(n,t,e,i="YXZ")=>si().setFromEuler(new le(n,t,e,i)),or=(n,t=X(0,1,0))=>si().setFromRotationMatrix(new qt().lookAt(X(),n,t)),ar=Ye(0,Math.PI,0),D1=Ye(-.125,.072,-.145,"ZXY"),fh=Ye(-.09,0,0).multiply(D1),ii=X(0,1,0).applyQuaternion(fh.clone().invert()),Xf=X(0,0,29).applyQuaternion(D1.clone().invert()),$t=840,uh=la*5.6/60,Zf=X(466,-44,-810).divideScalar($t),F1=or(Zf),ub=X(0,0,1).applyQuaternion(F1),mh=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],Ze=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],lr=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),_o=(n,t,e)=>X(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(fh.clone().invert()),kn=[0,26/$t,.34,.82,1.14,1e3/$t];function fb(n,t){return[X(),Xf.clone().add(Zf),_o(10.3,-1.11,.34),_o(20,1.45,-.08),_o(40,-.85,.13),_o(61,1.78,-.04)]}var $f=.052,I1=3,jf=3.9,db=.42,Wf=1e7,L1=.15,pb=30;function U1(n,t){let e=Math.sqrt(n),i=64,s=0;for(let r=0;r<=i;r++){let a=e*r/i,o=r===0||r===i?1:r%2?4:2;s+=o*2*a*a/Math.sqrt(Math.max(2-t*a*a,1e-9))}return s*e/i/3}function mb(n,t,e){let i=0,s=e;for(let r=0;r<48;r++){let a=.5*(i+s);U1(a,t)<n?i=a:s=a}return .5*(i+s)}function gb(n,t,e){let i=Math.min(n,Le(e)),s=1-t*t;return{E:t,drift:s,r:i,rmax:i,rem:U1(i,s),lam:1,vlam:0,broken:!1,spag:0}}function xb(n,t){let e=n.rem,i=n.r;n.rem=e*Math.exp(-t/db);let s=Math.max(1e-5,mb(n.rem,n.drift,n.rmax)),r=e-n.rem,a=Math.ceil(r*Math.sqrt(2/Math.min(s,i)**3)/.08);a=Math.min(2e3,Math.max(1,a));let o=r/a;for(let c=1;c<=a;c++){let l=e-o*(c-.5),h=i*Math.pow(Math.max(l,1e-300)/e,2/3),f=Math.max(1e-5,Math.min(i,h)),p=2/f**3;n.broken?(n.vlam+=o*p*n.lam,n.lam=Math.min(1e6,n.lam+o*n.vlam)):(n.lam=Wf/(Wf-Math.min(p,.99*Wf)),n.vlam=0,n.lam-1>L1&&(n.broken=!0,n.lam=1+L1,n.vlam=Math.sqrt(p)*n.lam))}return n.r=s,n.spag=Math.max(n.spag,It.smoothstep(n.lam,1,pb)),n.r}var dh=7*365.25*24,yb=3e6,qf=_o(10.3,-1.11,.34).length(),vb=24;function _b(n,t){let e=Math.max(qe(t),n);return(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5))}function Yf(n,t){let e=Le(t);if(n<=qf)return Math.min(yb,dh*(qf-e)/Math.max(.002,n-e));let i=It.smoothstep(n,qf,vb);return Math.exp((1-i)*Math.log(dh)+i*Math.log(_b(n,t)))}function ds(n,t){return{speed:299792.458*n/(n**1.5+t),period:la*492.55*(n**1.5+t),rate:Yf(n,t)}}var ph=class{constructor(t=()=>{}){this.say=t,this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:uh,stationVelocity:X(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:X(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:Xf.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:si(),vel:X(),omega:X(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,spag:0,lam:1,plunge:null,lostAt:null,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:F1.clone(),dockAxis:ub.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:X(0,8,35),freeQ:si(),view:2,walk:!1,walkPos:X(...ta),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.q.copy(or(this.pos.clone().negate(),ii)).multiply(Ye($f,0,0)),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto&&this.auto.type!=="dive"||this.docked||this.vel.lengthSq()===0&&this.r>qe(this.spin))&&(this.frame=yo(this.pos,ii,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*$t/1e3:T1(this.pos,this.vel,this.frame),this.body=fb(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(ar),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*uh+this.spinBias,this.stationQ=this.mount.clone().multiply(Ye(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<kn[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*$t<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?ir(this,this.arrival,kn[this.arrival]):null,this.rate=this.sol?1:Yf(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=It.lerp(dh,this.rate,It.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*$t,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*$t,this.closing=-t.normalize().dot(this.vel)*$t,this.alignment=X(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(st(X(0,1,0).applyQuaternion(this.q).dot(X(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(fh).normalize(),s=Math.asin(st(i.y,-.998,.998)),r=Ye(s,0,0).multiply(Ye(0,-Math.atan2(i.x,i.z),0)).multiply(fh).multiply(t);return[Math.max(Le(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...ta)}viewAs(t){this.fall&&(this.carrier||t>2)||(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&(this.freePos.copy((this.carrier?X(32,26,82):X(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,$t),this.freeQ.copy(this.q).multiply(this.carrier?Ye(-.28,.37,0):Ye(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1))}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(ar),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(vi[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...af))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ar))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked?It.smoothstep(this.t-this.securedAt,.12,1.81):0}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,a=o=>o<2.34?.28:o<2.84?.53:o<7.56?.451:.32;i.x=st(i.x+t.x*e*1.56,-a(i.z),a(i.z)),Math.abs(i.x)<=a(s)&&(i.z=st(s,.88,r?9.5:this.innerDoor>=.6?ls-.36:2.79)),i.z>=9.21&&this.crossPort()}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?X(...ta):X(...af),s=e?X(0,1.575,1.47):X(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=It.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=It.lerp(e.chair.x,e.aisle.x,It.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=R1(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?Xf:s.clone().addScaledVector(i.clone().sub(s).normalize(),kn[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let a=e?o1(i,r,ii,this.body,kn,e):sh(i,r,ii);if(!a)return null;let o=this.carrier||this.docked?null:io(this.pos,this.body[1],this.dockAxis,$t,!1,this.vel,this.q,this.fuel);return a.rangerCost=o?$s(o):0,a.dockingTime=o?.duration||0,a.cost=po(this.endFuel,a.duration),a.allowed=this.endFuel>=a.cost&&this.fuel>=a.rangerCost,a}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/la))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return ih(this,this.arrival,kn[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(X(0,.15,1).normalize(),kn[t]*3.26),this.anchor=this.pos.clone().add(Zf),this.q.copy(or(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||nr(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",a=r?this.plan(t,i):null;if(r&&!a){this.message("No transfer needed or flyby unavailable");return}if(a&&!a.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||a)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let o=a;if(!o&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=o?.duration??(e==="tour"?ds(Math.max(this.r,qe(this.spin)),this.spin).period:e==="dive"?600:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!o&&(Object.assign(l,io(this.pos,this.body[1],this.dockAxis,$t,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=$s(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(o){Object.assign(l,o),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=la,l.center=X(),h>=2&&h<=4){let f=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=la*Math.sqrt(f**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=yo(l.fromV,ii,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+Ze[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/$t),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/$t),this.updateEnvironment(),t||this.message("Ranger released")}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*$t,r=i.normalize().multiplyScalar(e.through?-1:1),a=X(0,0,-1).applyQuaternion(this.q),o=si().setFromUnitVectors(a,r).multiply(this.q),c=a.dot(r)>.998,l=this.vel.length()*$t,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let f=!c&&l>.18||e.through&&s>3100,p=!c||f||e.through?0:l<96?1:0;e.stage=f?"Braking":c?e.through?"Clearing throat":p?"Accelerating":"Coasting":"Aligning",uo(this,t,{...er(this,t,o),drive:p,boost:!0,brake:f},!1),this.vel.addScaledVector(a,t*this.thrust*fs(!0)/$t),f&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-po(h,t*(Math.abs(this.thrust)+Number(f)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(f))*1.38),e.through&&f&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=kn[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),a=s.dot(r),o=r.lengthSq();if(a>=0||!o||s.lengthSq()<i*i-1e-8)return;let c=a*a-o*(s.lengthSq()-i*i);if(c<=0)return;let l=(-a-Math.sqrt(c))/o;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*$t),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=X(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:a,fromQ:o}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=st(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),f=this.body[s],p=si();if(e.curve)this.pos.copy(Ff(e)),this.endFuel=Math.max(0,e.startFuel-po(e.startFuel,e.elapsed)),p=s===1?this.mount.clone():s===0?si():or(f.clone().sub(this.pos),ii).multiply(Ye(-.09,-.06,0));else if(i==="tour"){let m=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(m).add(e.center),p=or(m.clone().negate(),e.axis).multiply(Ye(-.13,.08,-.14*Math.sin(la*c))),!e.world)for(let[x,g]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(g)}else if(i==="dive")this.diveStep(t),p=or(this.pos.clone().negate(),ii);else if(s===1){if(e.goal=Km(e),this.momentum&&e.center){let m=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=It.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(si().slerp(m,x)).add(this.body[1]),e.velocity.applyQuaternion(si().slerp(m,x))}if(p.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let m=st((e.elapsed-e.spinStart)/24,0,1),g=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,_=24*this.stationSpin*m**3*(1-.5*m)+Math.atan2(Math.sin(g),Math.cos(g))*m**3*(10+m*(-15+6*m));p.multiply(Ye(0,0,m===1?this.roll:_)),m<1&&(e.stage="Matching spin")}p.multiply(ar)}let u=st(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,o.angleTo(p)*38):6),0,1),d=si().slerpQuaternions(o,p,u*u*(3-2*u));if(e.legs){let m=e.cruise;if(m&&e.elapsed<=e.spinStart){let g=m.pointing||or(m.dir,Math.abs(m.dir.dot(ii))>.97?X(1,0,0):ii),_=o;e.elapsed<=m.finish?d.slerpQuaternions(_,g,It.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):d.slerpQuaternions(g,p,It.smoothstep(e.elapsed-m.finish,0,Math.min(21,e.spinStart-m.finish)))}let x=t1(this,t,e,d,$t);if(uo(this,t,x,!0),Lf(this,t,x,$t),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else{let m=i==="dive"&&e.elapsed<I1;t<=.4?uo(this,t,{...er(this,t,d),drive:e.curve||m?1:0,boost:!!e.curve},!1):(this.q.copy(d),this.omega.set(0,0,0),this.thrust=e.curve||m?1:0),i!=="dive"&&this.vel.subVectors(this.pos,h).multiplyScalar(1/t)}c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message(Ze[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}diveStep(t){let e=this.auto;if(!e.inertial){let h=yo(this.pos,ii,this.spin);this.vel.add(X().crossVectors(h.axis,this.pos).multiplyScalar(h.omega)),this.frame=Object.assign(h,{omega:0}),e.inertial=!0}let i=this.frame,s=X();if(e.elapsed<I1){let h=this.vel.clone().add(s),f=this.pos.clone().normalize(),p=f.multiplyScalar(h.dot(f)).sub(s);this.vel.lerp(p,1-Math.exp(-t/.7)),hh(this.pos,this.vel,i,t);return}let r=this.pos.length(),a=Math.max(.04,Math.sqrt(Math.max(0,2/r-.05))),o=.45*r,c=It.clamp(o*492.55/a,1,4e4),l=Math.min(t*c,500);hh(this.pos,this.vel,i,l),this.t+=l-t,this.local+=l-t,this.far+=(l-t)*this.rate}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ar),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5)}captureHorizon(t){if(this.sol||this.fall)return!1;let e=Le(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),a=t.lengthSq()-e*e;if(a>0){let c=r*r-s*a;if(s===0||c<0||r>=0)return!1;let l=a/(-r+Math.sqrt(c));if(l>1)return!1;this.pos.copy(t).addScaledVector(i,l)}else this.pos.copy(t);this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001);let o=this.frame?S1(t,this.vel,this.frame):NaN;return this.plunge=gb(this.pos.length(),Number.isFinite(o)?st(o,.2,4):1,this.spin),this.spag=0,this.lam=1,this.lostAt=null,this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=this.view===1&&!this.walk&&!this.carrier?1:2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=X(0,0,-1).applyQuaternion(this.q),r=si().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:a=0,boost:o=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=st(this.pitch+i*t*1.5,-1.28,1.28);let c=X(a,0,-r).applyQuaternion(Ye(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,o&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=st(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",Rf(this,t,$t,uh),$0(this,t,e,$t),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let d=Math.ceil(t*60);for(let m=0;m<d;m++)this.step(t/d,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let d=Math.ceil(t/.125);for(let m=0;m<d;m++)this.step(t/d,e);return}let i=this.auto;if(i?.legs&&!this.seal){let d=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),m=d?d.time+d.seconds-i.elapsed:1/0;if(t>m+1e-8){this.step(m,e),this.step(t-m,e);return}}let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=st(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=st(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?dh:Yf(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",Rf(this,t,$t,uh),l0(this,t),this.surface){n1(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ar),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let d=this.auto?.next;this.stopAuto(!0),this.lock(),d&&this.go(d.id,d.type,d.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(xb(this.plunge,t)),this.lam=this.plunge.lam,this.spag=this.plunge.spag,this.faceInward(t,3.8),this.updateEnvironment(),this.lam>1.15&&this.warn("stress"),this.spag>=1&&this.lostAt===null&&(this.lostAt=this.fall),this.lostAt!==null&&this.fall-this.lostAt>=jf&&(this.dead=!0);return}let a=this.pos.clone();if(!this.sol&&this.r<=Le(this.spin)){this.captureHorizon(a);return}let{x:o=0,y:c=0,z:l=0,drive:h=0,boost:f=!1,brake:p=!1,side:u=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=yo(this.pos,ii,this.spin),this.entry=null,this.guided=!1),this.view===3){this.freeQ.multiply(Ye(o*t,c*t,l*t));let d=X(u,0,-h).applyQuaternion(this.freeQ);!f&&!h&&!u&&this.freeGear>1&&this.t-(this.freeIdle??this.t)>1.5&&(this.freeGear=1),(h||u)&&(this.freeIdle=this.t),this.freePos.addScaledVector(d,t*(f?270*10**((this.freeGear||1)-1):12)),(h||u||f)&&(this.freeMoved=!0),!this.sol&&this.freePos.length()<$t*Le(this.spin)+.5&&this.freePos.setLength($t*Le(this.spin)+.5)}else this.auto&&(o||c||l||h||p||e.lift||e.strafe)&&this.interrupt();if(this.interrupted){let d=this.interrupted;d.released=o||c||l||h||p||e.lift||e.strafe?0:d.released+t,d.released>.45&&(d.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(ar),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let d=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,p=!1),d||(o=c=l=h=0,p=!1),d&&(o||c||l||h||p||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&d&&!p&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*fs(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let m=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:o,y:c,z:l,drive:h,boost:f,brake:p,precision:m&&e.precision,strafe:d?e.strafe:0,lift:d?e.lift:0},g=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;g&&this.guided&&Object.assign(x,s1(this,this.arrival,kn[this.arrival],t)),uo(this,t,x,m),this.carrier?this.endFuel=Math.max(0,this.endFuel-po(this.endFuel,t*Math.abs(this.thrust),f)):(!m||g)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(g?f?.16:.065:f?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let _=X(0,0,-1).applyQuaternion(this.q);if(g&&r1(this,this.arrival,kn[this.arrival],t,_,h,f,p,d&&e.vtol,d&&e.precision)){if(this.surface)return;this.updateEnvironment()}else if((this.gateZone||this.sol)&&!m)this.vel.addScaledVector(_,t*this.thrust*fs(f)/$t),p&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t);else if(m)Lf(this,t,x,$t);else{if(p&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.sol||m)this.vel.addScaledVector(_,t*this.thrust*fs(f)/14766e7),this.vel.clampLength(0,m?.12:.0019),this.pos.addScaledVector(this.vel,t);else{let v=this.thrust*fs(f)*y1;this.r>qe(this.spin)&&this.vel.clampLength(0,.0019),(this.vel.lengthSq()>0||this.r<qe(this.spin)||v)&&hh(this.pos,this.vel,this.frame,t,v?{accel:v,dir:_}:null)}p&&this.vel.length()<(m?12e-5:1e-12)&&this.vel.set(0,0,0)}if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let v=Z0(this,$t);if(v){Cf(this,$t,this.stationSpin,v);return}if(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin")),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0);else{let M=this.pos.clone().sub(this.body[1]).normalize();Cf(this,$t,this.stationSpin,{point:M.clone().multiplyScalar(5.79),normal:M,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let v=this.arrival,M=this.pos.clone().sub(this.body[v]);ir(this,v,kn[v])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[v]).add(M.setLength(kn[v]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(a),!this.captureHorizon(a)){if(this.r=this.pos.length(),!this.sol&&this.r<qe(this.spin)&&!this.auto&&!this.docked){let d=st((qe(this.spin)-this.r)/(qe(this.spin)-Le(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*d)}this.carrier&&this.updateEnvironment(),this.r<Le(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var Mb={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},Re=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+Mb[n]+"</svg>";function Jf(n){let t=+n.slice(1);return n[0]==="E"?qn[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var yt=n=>document.getElementById(n),De=n=>"<kbd>"+n+"</kbd>",ye=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",k1=(n,t,e)=>ye(n,Re(t,20),e,"tool"),Qf=(n,t)=>Re(n,15)+"<span>"+t+"</span>",Mo=(n,t)=>"<span>"+n.split(" ").map(De).join("")+"<em>"+t+"</em></span>",bo=(n,t,e,i="")=>ye(n,Re(t,18)+"<span>"+e+"</span>"+(i?De(i):Re("arrow",15)),e,"quick");function O1(){yt("hud").innerHTML=`
 <header>
 <div class="brand">${Re("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>ye("view"+(t+1),Re(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${ye("mounts",Re("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${Re("menu",18)}<span>Flight menu</span>${Re("down",15)}</button>
  ${k1("full","full","Enter fullscreen")}${k1("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${bo("settings","settings","Flight settings")}${bo("help","keys","Controls","?")}
   ${bo("sound","sound","Sound","M")}${bo("hideHud","eye","Hide HUD","H")}
   ${bo("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${Re("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${Qf("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${Qf("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${Qf("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${Re("time",17)}<span id="timeValue">1\xD7</span>${Re("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>ye("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${Re("cockpit",18)} Leave seat ${De("F")}</button>
 <button id="seatPrompt" hidden data-do="stand" aria-keyshortcuts="F">${De("F")} Sit in pilot seat</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button data-do="land">TARS landing ${De("X")}</button>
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
 ${ye("copilot",'<span class="vox">'+Re("wave",23)+"</span><span>TARS</span><i></i>"+De("E"),"Talk to TARS (E)","copilot")}
 <div class="legend">${Mo("W S","Thrust")+Mo("A D","Roll")+Mo("\u2190 \u2191 \u2193 \u2192","Steer")+Mo("Shift","Boost")+Mo("Space","Brake")}</div>
 ${ye("map",Re("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+De("G"),"Open system map (G)","map")}
 </footer>
`}function Ht(n,t){let e=yt(n);e.textContent!=t&&(e.textContent=t)}function bb(n){let t=yt("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(f,p,u,d,m=1){t.beginPath(),t.arc(0,0,f,p,u),t.strokeStyle=d,t.lineWidth=m,t.stroke()}function i(f,p,u,d,m,x=1){t.beginPath(),t.moveTo(f,p),t.lineTo(u,d),t.strokeStyle=m,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:a}=new le().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),o="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(a);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let f=-4;f<=4;f++){let p=h+f*10;i(-44,p,44,p,f===0?"#edf0efba":"#ddeeff2e",.7),f&&i(-8,p,8,p,"#e1eaff94",1)}for(let f=-3;f<=3;f++){let p=Math.sin(f*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(p*56,-26,p*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let f=0;f<60;f++)t.save(),t.rotate(f*Math.PI/30),i(0,-47,0,f%5?-49:-53,f%5?l:c,f%5?.84:1.3),t.restore();for(let f of[-1,1]){i(f*56,0,f*78,0,c),i(f*22,0,f*8,0,o,1.8),i(f*8,0,f*5,4,o,1.8);for(let p of[-2,-1,1,2])i(f*58,p*7,f*(p%2?61:64),p*7,l)}e(2,0,Math.PI*2,o,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=o,t.fill()}var z1="",N1,B1=0;function Sb(n){let t=n.interrupted,e=yt("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===N1&&n.t<B1))return;N1=t,B1=n.t+3;let i=t.type==="tour"?"scenic orbit":Ze[t.id][0];Ht("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Ht("courseEstimate",s?Sn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function Kf(n,t,e){let{speed:i,period:s}=ds(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((D,N)=>{if(D.classList.toggle("active",N===3?n.view>=4:n.view===N+1),N===3){D.hidden=!!n.surface?.out;let F=D.querySelector("span"),P=D0(n)||"Mounts";F.textContent!==P&&(F.textContent=P)}if(N<2){let F=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[N],P=D.querySelector("span");P.textContent!==F&&(P.textContent=F,D.title=F,D.setAttribute("aria-label",F))}});let a=yt("damageAlert");if(a.hidden=!n.damage.length,!a.hidden){let D=Object.entries(n.sections).filter(([,P])=>P.area>0).sort((P,k)=>P[1].pressure-k[1].pressure)[0],F=(D?Jf(D[0])+" \xB7 "+D[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";a.textContent!==F&&(a.textContent=F)}let o=Vc(n);Ht("speedLabel",o?"Relative":"Velocity"),Ht("speedUnit",o?"m/s":"km/s"),Ht("speed",o?(n.docked?0:n.vel.length()*$t).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Ht("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:f}=js(n),p=n.auto?.legs&&l<5e-4&&n.vel.length()*$t>.02,u=n.liftAxis&&n.liftPower&&!l?"Lift":p?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Ht("propulsionLabel",u),Ht("thrust",u==="Lift"?"100%":f),yt("burn").style.width=(u==="Lift"?n.liftPower:l)*100+"%",Ht("shiptime",lr(n.local)),Ht("earth",lr(n.far)),Ht("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),yt("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Ht("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Ht("name",n.carrier?"Endurance":n.sol?"Saturn":Ze[n.docked||n.auto?.legs?1:r][0]);let d=(n.r-Le(n.spin))*147.66;Ht("class",n.carrier?n.walk?qn[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?Ze[r][1]:(d>1e3?(d/1e3).toFixed(2)+"B":Math.max(0,d).toFixed(1)+"M")+" km to horizon");let m=n.body[1].clone().multiplyScalar($t).project(t);yt("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||m.z<0||m.z>1||Math.abs(m.x)>.91||Math.abs(m.y)>.68||n.range>3700,yt("marker").style.left=(m.x+1)*50+"%",yt("marker").style.top=(1-m.y)*50+"%",Ht("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x=n.lostAt===null?"Horizon crossed    /    Hull failing":"Horizon crossed    /    Signal loss in "+Math.max(0,jf-(n.fall-n.lostAt)).toFixed(1)+" s"),n.view===8&&Ht("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Ht("class","Airlock \xB7 Floor port sealed"),Ht("notice",x),yt("notice").className=n.alarm||n.fall?"warning":"",yt("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let g=Math.max(0,n.range-15),_=g<5?Math.round(g*100)+" cm":g.toFixed(1)+" m",v=oo(n);yt("seatPrompt").hidden=!v;let M=n.view===1&&(n.assisting||n.seal)&&n.canStand;yt("leaveSeat").hidden=!M;let E=()=>ye("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+De("T"),n.assisting?"Take manual control":"Engage TARS"),T="";if(n.auto?T=E():n.walk&&!n.linked?T="":n.docked&&n.inRanger&&!n.aboardWalk?T=ye("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?T=ye("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+Ze[r][0]+" "+De(r===5?"X":"Q")):r===5?T=ye("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+De("X")):n.view===1&&!n.linked&&!n.entry&&!M&&(T=ye("stand","Leave seat "+De("F"))),n.linked&&(!n.auto&&!T.includes('data-do="undock"')&&(T+=ye("undock","Undock Ranger")),n.view===1&&(Ht("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Ht("name",n.inRanger?"Ranger":"Endurance"),Ht("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?qn[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!M&&(T+=ye("stand","Leave seat "+De("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(T='<div class="guidance">Port '+_+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?T:ye("dock","Auto dock "+De("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let D=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(T+=ye("entryOptions","Enter "+Ze[r][0]+" "+De("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||D||n.manualEntry||n.guided)){Ht("status",D?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Ht("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Ht("speedLabel","Local speed"),Ht("speedUnit","m/s"),Ht("speed",(D?.velocity.length()||0).toFixed(1));let F=D?Math.abs(D.sink).toFixed(1)+" m/s "+(D.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",P=D?D.departing?"Ascent to orbit":D.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":D.braking?"Entry braking":D.alt<11e3?"Atmospheric entry":"Orbital approach":Ze[r][0],k="";if(D?.band){let{rate:O,min:z,max:j,pitch:ft,desired:Dt,warning:Vt}=D.band,it={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[Vt]||"On profile",W=(Z,nt,lt,dt)=>'<div class="band"><i style="left:'+100*nt/dt+"%;width:"+100*(lt-nt)/dt+'%"></i><b style="left:'+st(Z/dt*100,1,99)+'%"></b></div>';k=W(O,z,j,j*1.25)+"Nose down "+ft.toFixed(0)+"\xB0 \xB7 Aim "+Dt.toFixed(0)+"\xB0"+W(ft,Dt-10,Dt+10,90)+'<strong class="'+(Vt?"caution":"nominal")+'">TARS \xB7 '+it+"</strong>"}T='<div class="guidance">'+P+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+F+k+"</div>"+E()+(!D&&n.range>=125?T:"")}}if(n.auto?.legs){let D=n.auto,N=D.drive===0&&D.stage==="Rendezvous"&&D.peakThrust>0,F=D.spinLocked||D.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":N?"<br>Peak "+Math.round(100*D.peakThrust)+"% \xB7 Brake in "+Sn(D.legs.find(P=>P.drive===-1).time-D.elapsed):"";T='<div class="guidance">TARS \xB7 '+(D.stage||"Rendezvous")+" \xB7 "+(c?f+" RCS":l<5e-4?p?"Coasting":"Idle":h==="Reverse"?f+" reverse":f+(D.boost?" boost":" thrust"))+"<br>"+_+" to port \xB7 "+(g<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*$t).toFixed(2)+" m/s")+F+"<br>"+Sn(D.duration-D.elapsed)+" remaining</div>"+E()}if(n.auto?.curve){let D=n.auto;T='<div class="guidance">'+(D.via?(D.passed?"Flyby complete":"Flyby \xB7 "+Ze[D.via][0])+"<br>":"")+"Endurance \xB7 "+(D.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Sn(D.duration-D.elapsed)+" to arrival</div>"+ye("sleep","Crew sleep")+E()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(T='<div class="guidance">'+df(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),yt("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,yt("warp").hidden)yt("timeChoices").hidden||(yt("timeChoices").hidden=!0,yt("timeToggle").setAttribute("aria-expanded","false"));else{Ht("timeValue",n.warp+"\xD7");for(let D of yt("timeChoices").children){let N=D.dataset.do==="warp"+n.warp;N!==D.classList.contains("chosen")&&(D.classList.toggle("chosen",N),D.setAttribute("aria-pressed",String(N)))}}n.auto?.next&&(T='<div class="guidance">Next \xB7 '+Ze[n.auto.next.id][0]+"</div>"+T),n.auto?.type==="tour"&&(T='<div class="guidance">Scenic orbit \xB7 '+Sn(n.auto.duration-n.auto.elapsed)+"</div>"+E()),Sb(n),yt("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let y=n.surface,A=yt("engineControl"),w=n.engine==="off",S=y?y.phase==="landed"&&!y.launchQueued&&!y.out&&!y.hatch&&!y.impact&&(!y.flood||y.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(A.hidden=!S||!(w||n.engine==="ready"),!A.hidden){A.classList.toggle("offline",w);let D=w?"Start engines":"Shut down engines";A.children[1].textContent!==D&&(A.children[1].textContent=D)}if(document.body.classList.toggle("atmo",!!n.entry||!!y&&!y.out&&y.phase!=="landed"),document.body.classList.toggle("surface",!!y),document.body.classList.toggle("outside",!!y?.out),document.body.classList.toggle("recovery",!!y?.flood&&y.flood!=="ready"&&y.phase==="landed"),document.body.classList.toggle("descending",y?.phase==="down"),yt("impact").style.opacity=y?.impact?Math.min(1,y.impact*.91):0,yt("waypoint").hidden=!y?.out,y){let D=y.phase==="down",N=y.phase==="up",F=y.left<30;if(Ht("status",D?y.h>680?"Cloud deck":y.hover?"Hover":y.h<10?"Touchdown assist":"Final approach":N?"Climbing":y.out?"EVA":y.id===2?"Water landing":"Landed"),Ht("name",Ze[y.id][0]),Ht("class",D||N?Math.round(y.h)+" m \xB7 "+Math.abs(y.sink).toFixed(1)+" m/s "+(y.sink<0?"\u2191":"\u2193"):y.out?"TARS \xB7 "+(y.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),yt("marker").hidden=!0,T="",yt("expedition").className=F?"danger":"",Ht("expedition",D?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":N&&y.h>60?"POWERED ASCENT":y.id===3?"MANN  /  0.80 g":y.id===4?"EDMUNDS  /  1.00 g":e1(y)+" arrival   "+Sn(y.left)),y.id===2&&y.left<=0&&!D&&Ht("expedition",y.phase==="up"?"Powered ascent":"Swell passing"),(D||N)&&!y.impact){let P=wf(y);if(P){let k=P.x-y.shipX,O=Qc(y,P)>1,z=k*Math.cos(y.yaw)>0?"Right \u2192":"\u2190 Left",j=O?"Gap aligned":(y.guided?"Correcting":z)+" \xB7 "+Math.ceil(Math.abs(k))+" m";T='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(y.h-P.h)-24))+" m<br>"+j+"</div>",yt("expedition").classList.toggle("danger",!O&&Math.abs(y.h-P.h)<245)}T+=E(),N&&Ht("expedition",y.manualLift?n.thrust>.01?y.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(y.phase==="landed"&&!y.impact)if(y.out&&y.inPassage){yt("waypoint").hidden=!0;let P=y.hatch<1;Ht("status",y.depth<3?"Ranger cabin":y.depth<8.21?"Airlock":"Ramp"),Ht("class",y.seatMotion?"Harness":y.closing?"Sealing":P?"Opening hatch":"Hatch open"),!y.seatMotion&&(!v||!y.crossed&&Math.cos(n.yaw-y.yaw)<0)&&(T='<div class="guidance">'+(P?"Opening ramp":y.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(y.out){let P=y.sample||F||y.manualHome,k=mf(y),O=Df(y);P&&k&&(yt("waypoint").hidden=!0);let z=P?hs(y,0,10).setY(1.6):X(13,2.38,-22),j=z.distanceTo(t.position),ft=z.clone().project(t),Dt=z.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),Vt=yt("waypoint"),it=Dt.z>=0;Vt.style.left=(it?Dt.x>0?82:18:st(50+ft.x*50,18,82))+"%",Vt.style.top=(it?52:st(50-ft.y*50,34,64))+"%",Ht("waypoint",(it&&Dt.x<0?"\u25C0 ":"")+(P?"Hatch":"Sensor")+" \xB7 "+Math.round(j)+" m"+(it&&Dt.x>0?" \u25B6":"")),!y.sample&&O<3&&(T=ye("collect","Recover sample "+De("X"))),k&&(T+='<div class="guidance">Walk up the ramp</div>'),!k&&!T&&!y.sample&&!F&&(T=ye("guideHome",P?"Locate sensor":"Locate Ranger"))}else if(y.flood&&y.flood!=="ready"){let P=Math.ceil(100*y.water)+"%",k=y.flood==="riding",O=Math.round(y.charge*100)+"%",z={riding:(y.surfing?"Sliding":Math.abs(y.heaveRate)<4&&y.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(y.heave)+" m  /  "+Math.round(y.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+P,purge:"Water "+P+"  /  Pressure "+O,ignite:"Dry  /  Pressure "+O,starting:"Ignition \xB7 "+Math.round(y.spool*100)+"%"};Ht("status",k?"Wave contact":"Engine recovery"),Ht("class",k?y.surfing?Math.round(y.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Ht("expedition",z[y.flood]);let j={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[Mf(n)],ft=n.aboardWalk?"Return to the Ranger pilot seat":y.flood==="ignite"?j?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":y.flood==="purge"?n.fuel<.75?"Insufficient propellant":y.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";T=(ft?'<div class="guidance">'+ft+"</div>":"")+(j?ye(y.flood,j+" "+De("X"),j):"")}else Ht("class",y.hatch?y.crewInside?"Sealing airlock":"Waiting for TARS":df(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!y.hatch&&!y.launchQueued?n.aboardWalk?(Ht("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(T=ye("exit","Open hatch "+De("X")))):T=ye("exit","Leave seat "+De("F"))+E():y.launchQueued&&(T=E())}let b=y||n.entry,C=yt("flightData");if(C.hidden=!b||y?.out||y?.impact||y?.flood&&y.flood!=="ready",!C.hidden){let D=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",N=y?Math.hypot(y.vx,y.vz):b.velocity.length(),F=b.hold!=null?"HOLD  "+b.hold.toFixed(1)+" m":n.assisting?"TARS":y?.phase==="landed"?"ON SURFACE":y?.support>.97?"FORWARD FLIGHT":y?.support>.03?"TRANSITION":"MANUAL",P=y?.unsafe?"PULL UP \xB7 BRAKE":F;C.classList.toggle("unsafe",!!y?.unsafe),Ht("flightData",P+`
`+Math.round(N)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+D),y?.free&&!y.impact&&y.phase!=="landed"&&(Ht("status",b.hold!=null?"Altitude hold":y.sink<0?"Climbing":"Descending"),Ht("expedition",y.unsafe?"SINK RATE HIGH":b.hold!=null?"HOLD   /   "+b.hold.toFixed(1)+" m":y.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(T='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(T+=ye("deck","Deck plan "+De("B")));let I=yt("arrivalPrompt");if(I.hidden=!n.offerEntry,!I.hidden){let D=n.inRanger&&!n.aboardWalk;Ht("arrivalPlace","In orbit \xB7 "+Ze[r][0]),Ht("entryQuestion",D?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),I.classList.toggle("away",!D)}if(n.aboardWalk&&n.view===1&&!y&&!n.entry&&(Ht("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Ht("name",n.inRanger?"Ranger":"Endurance"),Ht("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":qn[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let D=n.pos.distanceTo(n.body[5])*$t-1e3;Ht("name",n.sol?"Saturn":"Wormhole"),Ht("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let N=D>1e3?(D/1e3).toFixed(2)+" km":Math.max(0,Math.round(D))+" m";T='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+N+" to surface")+"<br>"+(n.auto?N+" \xB7 ":"")+(n.vel.length()*$t).toFixed(1)+" m/s</div>"+(n.auto?E():ye("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+De("X"))),n.sol&&!n.auto?T+=ye("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(T+=ye("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+De("Q"))),n.carrier&&!n.auto&&(T+=ye("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(T+=ye("stand","Leave seat "+De("F"))),n.scope>=0&&(Ht("name",mh[n.scope]),Ht("class","Telescope \xB7 Drag to rotate"),T=ye("solMap","Choose planet")+ye("scopeOff","Exit telescope"))}if(n.eva){Ht("status","Hull breach"),Ht("name","Emergency EVA"),Ht("class","Free drift \xB7 Arrows to look"),Ht("speedLabel","Drift"),Ht("speedUnit","m/s"),Ht("speed",n.eva.drift.length().toFixed(2)),Ht("propulsionLabel","Suit O\u2082"),Ht("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),yt("burn").style.width=n.eva.oxygen/1.8+"%",T='<div class="guidance oxygen">Emergency oxygen<br><b>'+lr(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let D of["marker","dockCam","seatPrompt","leaveSeat"])yt(D).hidden=!0}if(yt("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(T=""),document.body.classList.toggle("walking",n.walk),T!==z1){let D=yt("actions"),N=document.createElement("template");N.innerHTML=T;let F=N.content.children;if(D.children.length===F.length&&[...F].every((P,k)=>P.tagName===D.children[k].tagName&&P.dataset.do===D.children[k].dataset.do))for(let P=0;P<F.length;P++){let k=D.children[P];k.className=F[P].className,k.innerHTML!==F[P].innerHTML&&(k.innerHTML=F[P].innerHTML)}else D.replaceChildren(N.content);z1=T}document.body.classList.toggle("interior",n.view===1),yt("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",yt("hud").classList.toggle("talking",!!e.caption),bb(n)}var V1=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function wb(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&V1(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function G1(){let n=new Map,t=(r,a)=>r+a*256;function e(r){r.updateMatrix();let a=r.matrix.elements;r.userData.solid=o=>{o.computeBoundingBox();let{min:c,max:l}=o.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=o.attributes.position.array,f=[];function p(x,g){f.push({x:a[0]*x+a[8]*g+a[12],z:a[2]*x+a[10]*g+a[14]})}for(let x=0;x<h.length;x+=3){let g=h[x+1],_=x%9===6?x-6:x+3,v=h[_+1];if(g>=.145&&g<=1.79&&p(h[x],h[x+2]),g!==v)for(let M of[.145,1.79]){let E=(M-g)/(v-g);E>0&&E<1&&p(h[x]+E*(h[_]-h[x]),h[x+2]+E*(h[_+2]-h[x+2]))}}let u=wb(f);if(u.length<3)return;let d=u.map(x=>x.x),m=u.map(x=>x.z);for(let x=Math.floor(Math.min(...d)-.235);x<=Math.max(...d)+.235;x++)for(let g=Math.floor(Math.min(...m)-.235);g<=Math.max(...m)+.235;g++){let _=t(x,g);n.has(_)||n.set(_,[]),n.get(_).push(u)}}}function i(r,a){let o=!0,c=1/0,l,h;for(let p=0;p<a.length;p++){let u=a[p],d=a[(p+1)%a.length];V1(u,d,r)<0&&(o=!1);let m=d.x-u.x,x=d.z-u.z,g=Math.min(1,Math.max(0,((r.x-u.x)*m+(r.z-u.z)*x)/(m*m+x*x))),_=r.x-u.x-g*m,v=r.z-u.z-g*x,M=_*_+v*v;M<c&&(c=M,l=_,h=v)}if(!o&&c>=.235*.235-1e-10||c<1e-16)return!1;let f=(o?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*f,r.z+=h*f,!0}function s(r,a,o){let c=Math.ceil(Math.hypot(a,o)/.065);for(let l=0;l<c;l++){r.x+=a/c,r.z+=o/c;for(let h=0;h<4;h++){let f=n.get(t(Math.floor(r.x),Math.floor(r.z))),p=!1;if(f)for(let u of f)i(r,u)&&(p=!0);if(!p)break}}}return{attach:e,move:s}}var Tb=2106155,So=8093569,Ab=14276808,Eb=4277322,gh=16755777,_i=n=>Math.min(1,Math.max(0,n||0)),H1=n=>824e-8*25/Math.max(n,.001)**3/9.81,td=(n,t)=>2*t/(n**3+t*t*n+2*t*t),xh=new Map;function yh(n,t,e){let i=xh.get(n);i||xh.set(n,i={dial:[],lamp:[],lever:[],knob:[]}),i[t].push(e)}var Cb=new Zt(8843980),Rb=new Zt(gh),ed=new Zt(2304301),W1=[n=>n.engine==="off"?0:n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0?1:.5,n=>(n.carrier?n.endFuel:n.fuel)>0?1:0,n=>n.auto?1:0,n=>n.gearTravel>=1?1:n.gearTravel>0?.5:0,n=>n.docked||n.linked?1:n.seal?.5:0,n=>n.dead?0:n.integrity<100?.5:1,n=>n.alarm?.5:1,n=>n.dead?0:1];function q1(){let n=Array.from({length:9},()=>{let y=document.createElement("canvas");y.width=448,y.height=332;let A=new Vn(y);return A.colorSpace=Oe,A.anisotropy=4,{mat:new rn({map:A}),t:A,c:y.getContext("2d")}}),t=-1,e=-1,i=n.map(()=>[]),s=new qt,r=new ae,a=new le,o=new V,c=new V,l=new hn(.066,1,.004).translate(0,.5,0),h=new hn(1,1,1),f=new Ki(.006,.006,.032,6).translate(0,.016,0),p=new hn(.004,.035,.005),u=new bn({color:gh,roughness:.55,metalness:.2}),d=new bn({color:Ab,roughness:.5}),m=new rn;function x(y,A){A.ready=!0;for(let[w,S,b]of[["dial",l,u],["lamp",h,m],["lever",f,d],["knob",p,d]]){if(!A[w].length)continue;let C=new Cs(S,b,A[w].length);if(C.instanceMatrix.setUsage(vu),w==="lamp")for(let I=0;I<A[w].length;I++)C.setColorAt(I,ed);y.add(C),A[w].mesh=C}}function g(y){for(;y.parent;)y=y.parent;return y.isScene}function _(y){let A=(y.carrier?y.endFuel:y.fuel)/100,w=y.sol||y.surface||y.entry,S=y.spin,b=y.r,C=Le(S);return[A,y.thrust,w?0:_i((Math.log10(H1(b))+12)/14),_i(Math.log10(y.rate||1)/2),w?1:_i(Math.log(b/qe(S))/Math.log(40)),w?0:_i(td(b,S)/td(C,S)),_i((y.speed||0)/299792.458),y.docked?1:_i(1-(y.range-15)/400)]}function v(y){return[y.thrust,y.liftPower,y.spin/.998,_i(Math.log10(y.warp||1)/3),y.precision?1:0,_i(.5+y.omega.z)]}function M(y){let A=_(y),w=v(y);for(let[S,b]of xh){if(!g(S)){b.ready&&xh.delete(S);continue}b.ready||x(S,b),b.dial.forEach((C,I)=>{C.now+=(-2.22+4.44*A[I%A.length]-C.now)*.18,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,-C.now)),c.set(C.r,C.r*.58,1)),b.dial.mesh.setMatrixAt(I,s)}),b.lamp.forEach((C,I)=>{let D=W1[(C.n%8+8)%8](y);b.lamp.mesh.setColorAt(I,D<0?ed:D>=1?Cb:D>0?Rb:ed),s.compose(o.set(C.x,C.y,C.z),r.identity(),c.set(.028,.012,.006)),b.lamp.mesh.setMatrixAt(I,s)}),b.lever.forEach((C,I)=>{let D=W1[(C.n%8+8)%8](y)>0?.92:2.27;C.now+=(D-C.now)*.25,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(C.now,0,0)),c.set(1,1,1)),b.lever.mesh.setMatrixAt(I,s)}),b.knob.forEach((C,I)=>{let D=-2+4*_i(w[C.n%w.length]);C.now+=(D-C.now)*.2,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,C.now)),c.set(1,1,1)),b.knob.mesh.setMatrixAt(I,s)});for(let C of["dial","lamp","lever","knob"]){let I=b[C].mesh;I&&(I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0))}}}function E(y){if(M(y),y.t>t&&y.t-t<.12)return;t=y.t;let A=ds(y.r,y.spin),w=y.sol?9.69:y.speed??A.speed,S=y.spin,b=y.sol||y.surface||y.entry,C=H1(y.r),I=y.rate||1,D=td(y.r,S)/492.55*57.2958*3600,N=[["PROPULSION",(y.carrier?y.endFuel:y.fuel).toFixed(1)+" %","FUEL","THR",Math.round(y.thrust*100)+" %"],["VELOCITY",Math.round(w).toLocaleString("en-US"),"KM / S","ORBIT",(A.period/3600).toFixed(2)+" H"],["CHRONO",lr(y.local),"SHIP","EARTH",lr(y.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(y.r-Le(y.spin)))+" M KM"],["ATTITUDE","","","ROLL",(y.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",y.auto?"AUTO":"MANUAL","NAV","SPIN",y.spin.toFixed(3)],["TIDAL STRETCH",b?"0":C.toExponential(1).toUpperCase(),"G","RADIUS",b?"---":y.r.toFixed(2)+" GM/C\xB2"],["TIME DILATION",I<100?I.toFixed(3):Math.round(I).toLocaleString("en-US"),"\xD7 EARTH","ISCO",b?"---":Math.round(147.66*(y.r-qe(S)))+" M KM"],["FRAME DRAG",b?"0":D<1?D.toFixed(3):D.toFixed(1),"DEG / H","SPIN A",S.toFixed(3)]];if(y.t-e>=1||y.t<e){e=y.t;let P=[y.thrust,w,Math.log10(I),0,0,y.r,b?0:Math.log10(C)+12,Math.log10(I),b?0:D];i.forEach((k,O)=>{k.push(P[O]),k.length>12&&k.shift()})}let F=Vc(y);if(F){let{label:P,percent:k}=js(y);N[0][3]=P==="Reverse"?"REV":P==="RCS"?"RCS":"THR",N[0][4]=k,N[1]=["RELATIVE",y.vel.length()?(y.vel.length()*$t).toFixed(2):"0.00","M/S","PORT",Math.max(0,y.range-15).toFixed(2)+" M"],N[3]=["AFT GUIDANCE","","","OFFSET",y.offset.toFixed(2)+" M"],N[5]=["ROLL ERROR",y.phase.toFixed(1),"DEG","SPIN ERR",y.spinError.toFixed(2)+" DEG/S"]}if(y.entry||y.surface){let P=y.entry||y.surface,k=y.entry?P.alt:P.h;N[0]=["THRUST",Math.round(y.thrust*100)+" %","MAIN","LIFT",Math.round(y.liftPower*100)+" %"],N[1]=["VERTICAL SPEED",Math.abs(P.sink).toFixed(1),"M/S",P.sink<0?"UP":"DOWN",Math.ceil(k)+" M"],P.flood&&P.flood!=="ready"&&(N[0]=["INTAKE",Math.ceil(P.water*100)+" %","WATER","PRESS",Math.round(P.charge*100)+" %"],N[1]=["SEA STATE",Math.round(P.heave)+" M","SWELL","PITCH",Math.round(P.pitch*57.3)+" DEG"]),N[5]=P.flood&&P.flood!=="ready"?["ENGINE",P.flood.toUpperCase(),"","RPM",Math.round(P.spool*100)+" %"]:["APPROACH",y.gearTravel>.99?"LOCKED":y.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(k)+" M"]}n.forEach(({c:P,t:k},O)=>{let[z,j,ft,Dt,Vt]=N[O],it=O===0||O===2?"#a2edbf":"#8de1fc";P.fillStyle="#061116",P.fillRect(0,0,448,332),P.strokeStyle="#1b3947",P.lineWidth=1;for(let nt=0;nt<20;nt++)P.beginPath(),P.moveTo(24*nt,0),P.lineTo(24*nt,332),P.moveTo(0,24*nt),P.lineTo(448,24*nt),P.stroke();function W(nt,lt,dt,Ct,Et=it){P.font="bold "+Ct+"px monospace",P.fillStyle=Et,P.fillText(nt,lt,dt)}function Z(nt,lt,dt,Ct,Et=2,B=it){P.strokeStyle=B,P.lineWidth=Et,P.beginPath(),P.moveTo(nt,lt),P.lineTo(dt,Ct),P.stroke()}if(W(z,16,34,25),W("0"+(O+1),394,34,23),Z(14,48,432,48,3),Z(14,272,432,272,2),W(Dt,16,313,26),W(Vt,199,313,28,"#e1faff"),O===3&&F){let nt=y.body[1].clone().sub(y.pos).multiplyScalar($t).applyQuaternion(y.q.clone().invert()),lt=76/Math.max(3,Math.hypot(nt.x,nt.y));P.save(),P.translate(224,160),Z(-140,0,140,0),Z(0,-95,0,95),P.translate(-nt.x*lt,-nt.y*lt);let dt=new V(0,1,0).applyQuaternion(y.stationQ).applyQuaternion(y.q.clone().invert());P.rotate(Math.atan2(-dt.x,dt.y)),P.strokeStyle=y.phase<3&&y.offset<1?"#87f6c0":"#ffb964",P.lineWidth=6,P.beginPath(),P.arc(0,0,39,0,6.29),P.stroke(),Z(0,-39,0,-62,9,P.strokeStyle),P.restore()}else if(O===3){let nt=Le(y.spin),lt=Ct=>22+150*_i(Math.log(Ct/nt)/Math.log(60/nt));P.save(),P.translate(226,156),P.rotate(-.29);for(let[Ct,Et]of[[qe(y.spin),"#ffcd79"],[10,it],[30,it],[y.r,"#e1faff"]])P.strokeStyle=Et,P.lineWidth=Ct===y.r?1:2,P.beginPath(),P.ellipse(0,0,lt(Ct),lt(Ct)*.36,0,0,Math.PI*2),P.stroke();P.fillStyle="#ffbc74",P.beginPath(),P.arc(0,0,lt(nt),0,6.29),P.fill();let dt=Math.atan2(y.pos.z,y.pos.x);y.sol||(P.fillStyle="white",P.fillRect(lt(y.r)*Math.cos(dt)-6,lt(y.r)*.36*Math.sin(dt)-6,12,12)),P.restore()}else if(O===4){P.save(),P.translate(224,160),P.rotate(new le().setFromQuaternion(y.q,"YXZ").z);for(let nt=-3;nt<=3;nt++)Z(-40-nt%2*20,nt*21,40+nt%2*20,nt*21,2.4);Z(-173,0,-15,0,3.8),Z(15,0,173,0,3.8),P.beginPath(),P.arc(0,0,97,0,6.29),P.stroke(),P.restore(),Z(158,160,287,160,5,"#ffb964"),Z(223,145,223,174,4,"#ffb964")}else{W(j,14,115,53,"#dbfaff"),W(ft,311,111,25);let nt=i[O],lt=Math.min(...nt),dt=Math.max(...nt);for(let Ct=0;Ct<nt.length;Ct++){let Et=.12+.82*(dt>lt?(nt[Ct]-lt)/(dt-lt):.5);Z(184+Ct*21,244,184+Ct*21,244-111*Et,12,Ct===nt.length-1?"#ffca79":it)}W(y.surface?.water?"IGN  LOCK":"RCS  "+(js(y).rcs?"FIRE":" OK"),16,172,23),W("PWR  "+(y.engine==="off"?"OFF":" ON"),16,205,23),W("SYS  "+(y.alarm?"WRN":"NOM"),16,238,23)}for(let nt=0;nt<332;nt+=4)P.fillStyle="#04080f44",P.fillRect(0,nt,448,1);k.needsUpdate=!0})}function T(y,A,w,S,b,C=.26,I=.195,D=0){let N=fe(y,A,w,S);N.rotation.x=D;let{box:F,cyl:P,finish:k}=ge(N);F(1185049,0,0,-.045,C+.084,I+.078,.078,0,0,0,.013),F(3553596,0,0,-.014,C+.023,I+.026,.024);for(let z of[-1,1]){for(let j=0;j<6;j++)F(1448476,(j-2.5)*C/6,z*(I/2+.022),0,C*.135,.018,.021),F(j===3?gh:11187374,(j-2.5)*C/6,z*(I/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let j=0;j<5;j++)F(j===1?So:Eb,z*(C/2+.025),(j-2)*I/5,.002,.023,I*.152,.017);for(let j of[-1,1])P(So,z*(C/2+.024),j*(I/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}k();let O=new ne(new fn(C,I),n[b].mat);return N.add(O),N}return{update:E,array:T}}function Mi(n,t,e,i,s,r=0){let{box:a,cyl:o}=n;a(Tb,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let c=0;c<s;c++){let l=t+(c-(s-1)/2)*.056;yh(n.par,"lamp",{x:l,y:e+.036,z:i+.022,n:c+r}),o(So,l,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),o(At,l,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),yh(n.par,"lever",{x:l,y:e-.009,z:i+.044,n:c+r,now:.92}),a(12433319,l,e-.042,i+.022,.023,.004,.002)}}function wo(n,t,e,i,s,r,a){let{box:o,cyl:c,tor:l}=t;c(So,e,i,s,r,.038,Math.PI/2,0,0,24),c(At,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let h=-12;h<=12;h++){let f=h*.185;o(h<-9?gh:16182993,e+Math.sin(f)*r*.711,i+Math.cos(f)*r*.711,s+.028,r*.032,h%3===0?r*.17:r*.071,.003,0,0,-f,0,1)}yh(t.par,"dial",{x:e,y:i,z:s+.033,r,now:a}),c(Ot,e,i,s+.034,r*.124,.01)}function To(n,t,e,i){let{box:s,cyl:r,rod:a}=n;for(let o of[-1,1]){s(1645601,t+o*.271,e+1.141,i+.197,.106,.461,.195,.112,-o*.17,-o*.067,.043),a(7828328,[t+o*.284,e+.954,i+.09],[t+o*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+o*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);a(6316382,[t+o*.226,e+.25,i+.325],[t+o*.096,e+.579,i+.393],.026),r(9013375,t+o*.226,e+.25,i+.359,.047,.03),r(At,t+o*.226,e+.25,i+.379,.023,.013),s(2763046,t+o*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+o*.138,e+.957,i+.124,.078,.933,.025,.096,0,-o*.134,.009),s(10394770,t+o*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-o*.134,.012),s(At,t+o*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-o*.134),s(3487289,t+o*.144,e+.517,i-.021,.29,.037,.087,0,-o*.41),s(10720386,t+o*.083,e+.543,i-.061,.036,.027,.083),a(9738133,[t+o*.248,e+.07,i+.21],[t+o*.248,e+.452,i-.15],.043),s(At,t+o*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+o*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+o*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+o*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+o*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+o*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(At,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let o=0;o<7;o++)s(1645860,t,e+.62+o*.094,i+.368+(o-3)*.009,.448,.081,.064,.094,0,0,.022);s(At,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let o=0;o<5;o++)s(11315358,t-.051+o*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let o=0;o<22;o++)s(9868428,t-.164+.0155*o,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*o,e+1.389,i+.436,.008,.005,.006);for(let o of[-1,1])s(So,t+o*.146,e+.32,i+.33,.046,.183,.043)}function ca(n,t,e,i,s){for(let r=0;r<s;r++){let a=t+(r-(s-1)/2)*.074;n.cyl(9078658,a,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(At,a,e,i+.019,.025,.048,Math.PI/2,0,0,12),yh(n.par,"knob",{x:a,y:e,z:i+.045,n:r,now:0})}}var bi=12368299,Ib=15921639,Gi=7698812,nd=15131091,Y1=3159360,Ao=16768161,vh=9168093,X1=n=>n===12?"HUB":String(n+1).padStart(2,"0");function cr(n,t,e,i,s,r,a,o="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=o,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let f=new Vn(l);f.colorSpace=Oe,f.anisotropy=4;let p=new ne(new fn(r,a),new rn({map:f}));p.userData.sign=!0,n.add(p),p.position.set(e,i,s),p.rotation.y=c}function Lb(n,t,e,i){let s=vi[t],r=fe(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let a=ge(r),{box:o,cyl:c,rod:l,tor:h,finish:f}=a,p=(d,m,x,g,_,v,M)=>o(d,m,x,g,_,v,M,0,0,0,0,1),u=qn[t];for(let d of[0,1]){c(d?Ot:Gi,0,d?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let g=x*1.14,_=2*Math.sqrt(12.1-g*g);if(o(d?bi:Y1,g,d?3.06:.004,0,1.08,.04,_),d)p(16773078,g,3.031,0,.148,.02,_*.84);else for(let v=0;v<8;v++)o(ie,g,.028,(v-3.5)*_/8,1.018,.012,_/8-.047)}}for(let d=0;d<24;d++){let m=d*Math.PI/12,x=t!==12&&(Math.abs(d-7)<2||Math.abs(d-17)<2)||t===0&&Math.abs(d-12)<2||t===12&&(d<2||d>22||Math.abs(d-12)<2),g=t===0&&(d<=3||d>=21)||[3,9,1,11].includes(t)&&(d<2||d>=23),_=(v,M)=>[Math.sin(m)*v,M,-Math.cos(m)*v];if(!x){if(g)o(ie,..._(3.56,.38),1.04,.76,.27,0,-m),o(ie,..._(3.56,2.822),1.06,.5,.26,0,-m);else{let M=qn[t].includes("Habitat");o(M?2377551:nd,..._(3.69,1.53),1.01,3.19,.15,0,-m);for(let E=0;E<3;E++)o(M?(d+E)%4===0?15000280:3104618:(d+E)%4===0?bi:Ib,..._(3.56,.54+E*.98),.893,.878,.122,0,-m,0,.041);for(let E=0;E<2;E++)o(Gi,..._(3.489,.78+E*.98),.21,.073,.043,0,-m)}let v=[3.56*Math.sin(m+.131),0,-3.56*Math.cos(m+.131)];l(g?ie:Gi,v,[v[0],3.08,v[2]],g?.035:.045),o(At,..._(3.44,2.975),1.01,.22,.33,0,-m),o(16770756,..._(3.26,2.93),.76,.062,.032,0,-m,0,0,1)}}if(t!==12)for(let d of[-1,1]){let m=-d*7*Math.PI/12;cr(r,X1((t+d+12)%12)+" / "+qn[(t+d+12)%12],d*3.1,2.73,.832,2.25,.285,"#94ebd3",m)}if(t===12){cr(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),cr(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),cr(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){o(Gi,x*1.131,1.47,3.35,.96,3.18,.5),o(bi,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),o(Ot,x*.737,1,5.08,.196,2.02,3.52);for(let g=0;g<4;g++)p(g===2?8060867:Ao,x*1.29,1.08+g*.102,2.997,.113,.039,.03)}let d=fe(r),m=ge(d);m.box(bi,0,2.437,3.32,1.57,1.62,.55),m.box(ie,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let g=x*Math.PI/12,_=Math.sin(g),v=Math.cos(g);m.box(x%3?nd:bi,_*.639,.988+v*.639,4.963,.177,.083,3.79,0,0,-g),m.box(Ot,_*.922,.988+v*.922,3.102,.263,.69,.113,0,0,-g),m.cyl(ie,_*.819,.988+v*.819,3.029,.029,.048),x%6===3&&m.box(x===3||x===21?16773071:16759383,_*.591,.988+v*.591,4.971,.045,.02,3.511,0,0,-g,0,1)}for(let[x,g,_]of[[.913,.048,Ot],[.781,.052,At],[.69,.062,Dn]])m.tor(_,0,.988,3.012,x,g);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])m.tor(x===5.79?Xe:Ot,0,.988,x,.599,.031),m.tor(At,0,.988,x+.05,.596,.018);for(let x of[-1,1])m.rod(Xe,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);m.finish();for(let x of[-1,1]){for(let g=0;g<3;g++)o(bi,x*2.08,.476+g*.792,-1.34,.775,.742,1.14,0,0,0,.095),o(ie,x*2.08,.53+g*.792,-.755,.34,.1,.047),o(Xe,x*2.32,.65+g*.792,-.758,.098,.2,.04);o(Ot,x*2.97,1.38,0,.63,2.76,1.18),o(At,x*2.632,1.35,0,.07,2.1,1);for(let g=0;g<8;g++)p(g%2?vh:Ao,x*2.575,.61+g*.17,.08,.04,.031,.75)}}else if(t===0){cr(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),cr(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),o(ie,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),o(At,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),To(a,0,.105,-.18);for(let d of[-1,1]){To(a,d*1.48,.105,-.417),o(ie,d*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let m=0;m<3;m++)e.array(r,d*.79,1.027+m*.271,-1.394,[2,7,5][m],.207,.167);for(let m=0;m<2;m++)Mi(a,d*.79,1.753+m*.132,-1.427,5,m),wo(r,a,d*(.725+m*.128),2.042,-1.43,.059,d*(m+.45));o(Ot,d*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let m=0;m<4;m++)l(At,[d*(.68+m*.066),.81,-.733],[d*(.68+m*.066),1.064,-.856],.016),c(m===3?Xe:ie,d*(.68+m*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,d*1.476,.928,-1.776,d>0?0:3,.482,.328,-.14),Mi(a,d*1.48,.648,-1.813,9),o(ie,d*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,d*.211,2.141,-1.55,d>0?6:8,.272,.18,.269),Mi(a,d*.551,2.163,-1.566,5)}o(At,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let d=-1;d<2;d++)e.array(r,d*.413,.943,-1.552,[1,4,3][d+1],.314,.229,-.199),Mi(a,d*.413,.702,-1.589,6,d),ca(a,d*.413,.591,-1.582,5);for(let d=0;d<18;d++){let m=-.568+d*.067;o(5330266,m,1.091,-1.825,.06,.05,.22),p(d%4?vh:Ao,m,1.092,-1.707,.039,.011,.01)}}else{cr(r,X1(t)+"  /  "+u,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let d of[-1,1]){if(u.includes("Main")){c(Ot,d*1.59,1.37,-2.4,.74,2.68,0);for(let m=0;m<7;m++)c(m%2?ie:Gi,d*1.59,.37+m*.34,-2.4,.82,.22,0),c(10479103,d*1.59,.5+m*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let m=0;m<3;m++)l(Xe,[d*(.22+m*.14),.12,-2.67],[d*(.22+m*.14),2.97,-2.67],.044)}else if(t===6){let m=d*1.22,x=-1.574,g=15329505,_=14868696,v=1849410,M=11843771;o(g,m,.07,x,1.52,.14,2.78,0,0,0,.02);for(let y=1;y<11;y++)o(13224128,m,.142,x-1.39+y*.253,1.5,.004,.012);o(v,m,.33,x,1.05,.38,2.3,0,0,0,.06);for(let y=0;y<3;y++)for(let A of[-1,1])o(1189164,m+A*.527,.22+y*.1,x,.012,.018,2.2);o(At,m,.53,x,1.1,.035,2.34,0,0,0,.015),o(_,m,.68,x+.2,1.13,.26,1.94,0,0,0,.05),o(_,m,.68,x-.98,.66,.26,.5,0,0,0,.04);for(let y of[-1,1])o(_,m+y*.4,.68,x-.82,.4,.26,.4,0,Math.PI/4,0,.04),o(ie,m+y*.24,.72,x-1.12,.16,.05,.11,-.5,0,0,.01),o(At,m+y*.569,.65,x+.6,.012,.06,.3);for(let y of[-.6,.15,.72])c(M,m,.818,x+y,.085,.024,0,0,0,20),h(9277844,m,.83,x+y,.068,.011,Math.PI/2,0,0,20),o(8225413,m,.834,x+y,.07,.012,.022);o(M,m+.27,.82,x+.36,.26,.03,.13,0,0,0,.01),p(6544358,m+.27,.836,x+.36,.17,.004,.075);for(let y=0;y<9;y++)p(y%3?vh:Ao,m-.301+y*.076,.44,x+1.16,.044,.024,.016);let E=d*1.68,T=1.42;for(let y=0;y<11;y++)for(let A=0;A<9;A++){let w=d*(.13+y*.256),S=.14+A*.256;Math.abs(Math.abs(w)-1.68)<.66&&Math.abs(S-T)<1.04||o(g,w,S,-2.962,.246,.246,.06,0,0,0,.012)}o(At,E,T,-2.93,1.26,2.02,.12,0,0,0,.2),o(2049616,E,T,-2.87,1.02,1.78,.02,0,0,0,.009),o(14672865,E+d*.08,T+.18,-2.855,.36,.7,.03,0,0,0,.01);for(let y=0;y<4;y++)p(y===1?16738890:9236680,E+d*.08-.1+y*.065,T+.44,-2.838,.03,.03,.008);o(5988710,E-d*.27,T-.08,-2.85,.16,.98,.05,0,0,0,.01),o(M,E+d*.08,T-.42,-2.85,.44,.2,.06,0,0,0,.01),o(14725154,d*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02),o(At,d*.5,1.32,-2.84,.13,.08,.01),e.array(r,d*.5,1.93,-2.875,2,.34,.23)}else if(u.includes("Cargo"))for(let m=0;m<2;m++)for(let x=0;x<3;x++)o(m===1?Gi:bi,d*(.51+m),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),o(ie,d*(.51+m),.58+x*.83,-1.792,.29,.097,.047),o(Xe,d*(.81+m),.46+x*.83,-1.782,.065,.75,.052);else if(u.includes("Habitat")){let m=d*Math.PI/3,x=(g,_)=>[Math.sin(m)*g,_,-Math.cos(m)*g];for(let g=0;g<3;g++){let _=.66+g*.74;o(15197660,...x(3.47,_),.6,.6,.05,0,-m,0,.12),o(1913144,...x(3.44,_),.44,.44,.02,0,-m,0,.08),o(4163248,...x(3.43,_),.04,.4,.008,0,-m,d*.785)}c(13225162,...x(3.46,2.7),.07,.04,Math.PI/2,-m,0);for(let g=0;g<2;g++)o(ie,d*1.63,.32+g*1.07,-2.12,1.62,.25,.89),o(Dn,d*1.63,.547+g*1.07,-2.1,1.59,.24,.87,0,0,0,.078),o(bi,d*2.12,.748+g*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Ot,[d*.827,.75+g*1.07,-1.63],[d*2.42,.75+g*1.07,-1.63],.033)}else{o(Dn,d*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let m=0;m<4;m++)o(ie,d*1.8,.47+m*.514,-1.86,.812,.37,.09)}o(Ot,d*1.39,.71,2.47,1.11,1.35,.76),o(At,d*1.39,1.54,2.425,1.15,.68,.412);for(let m=0;m<6;m++)p(m%2?vh:Ao,d*1.39,1.45+m*.057,2.206,.241+.064*m,.018,.042)}}f()}function Db(n,t,e){let i=fe(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:a}=ge(i),o=t.l-6.46,c=Math.round(o/1.26);s(Ot,0,-.061,0,2.95,.162,o),s(Gi,0,2.88,0,2.94,.18,o);for(let l of[-1,1]){s(bi,l*1.46,1.44,0,.16,2.83,o),r(ie,[l*1.16,.933,-o/2],[l*1.16,.933,o/2],.062),r(Ot,[l*1.11,2.52,-o/2],[l*1.11,2.52,o/2],.118);for(let h=0;h<c;h++){let f=o*((h+.5)/c-.5),p=o/c;s(h%3?nd:bi,l*1.33,1.4,f,.15,2.17,p-.047,0,0,0,.065),s(Gi,l*1.238,1.62,f,.035,.817,p*.73),s(Dn,l*1.208,1.62,f,.036,.721,p*.64),s(ie,l*1.179,1.68,f,.033,.062,p*.251),s(Y1,l*.53,.027,f,.986,.036,p-.042);for(let u=0;u<5;u++)s(At,l*.53,.05,f+(u-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,f,.076,.073,p*.92,0,0,0,0,1),s(ie,l*.76,2.781,f,.405,.071,p-.08),s(16774877,l*.76,2.735,f,.204,.04,p-.177,0,0,0,0,1),h%3===0&&(s(Gi,l*1.173,1.431,f,.09,2.78,.111),s(ie,l*.61,2.659,f,1.14,.093,.132),s(Xe,l*1.098,1.877,f,.049,.35,.095))}}a()}function Z1(n,t){let e=fe(n),i=!1,s;function r(a){e.visible=a.linked&&a.view===1,e.visible&&(i||(s=G1(),vi.forEach((o,c)=>Lb(e,c,t,s)),C1.forEach(o=>Db(e,o,s)),a.deckMove=s.move,i=!0),e.position.copy(a.body[1]).multiplyScalar($t),e.quaternion.copy(a.stationQ),e.position.add(X(0,-.988,0).applyQuaternion(a.stationQ)))}return r.release=a=>{i&&(e.traverse(o=>{o.geometry?.dispose(),o.userData.sign&&(o.material.map.dispose(),o.material.dispose())}),e.clear(),s=null,i=!1,a.deckMove=null)},r}function $1(n,t){let e=fe(n),i=ge(e),{box:s,rod:r,tor:a,cyl:o,finish:c}=i,l=[];function h(b,C){let I=fe(e,b,.34,C),D=ge(I);To(D,0,-.34,0),D.finish(),l.push(I),s(At,b,.082,C,.645,.11,.563,0,0,0,.033),o(Ot,b,.173,C,.23,.118,0,0,0,24);for(let N of[-1,1])o(10921893,b+.281*N,.268,C,.084,.093,0,0,Math.PI/2)}let f=(b,C,I,D,N,F)=>s(16772566,b,C,I,D,N,F,0,0,0,0,1),p=11118751,u=3290688;s(ie,0,-.08,.32,4,.16,6.1),s(u,0,2.26,1.947,4,.15,2.86);for(let b of[-1,1])s(ie,b*1.43,1.11,3.3,1.27,2.38,.2);s(ie,0,2.11,3.3,1.61,.26,.23),s(At,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let b=0;b<4;b++)t.array(e,0,.975+b*.273,-.724,[0,3,2,5][b],.267,.186);Mi(i,0,1.995,-.749,8),ca(i,0,.777,-.732,6),s(ie,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let b=0;b<7;b++){s(At,0,.793,-.61+b*.139,.4,.023,.12);for(let C=0;C<5;C++){let I=(C-2)*.07,D=-.607+b*.139;o(C%2?Ot:u,I,.825,D,.022,.04,0,0,0,10),s((C+b)%3?Dn:Xe,I,.848,D,.006,.003,.022,0,.3*b,0,0,1)}}for(let b of[-1,1]){let C=b*sf;for(let[F,P]of[[-2.35,-.06],[1.36,3.27]])s(At,b*1.94,1.04,(F+P)/2,.225,2.44,P-F);for(let F of[.812,1.482,2.152])s(10262670,b*1.826,F,.65,.23,.123,1.42,0,0,0,.027);for(let F of[1.147,1.817]){for(let[P,k,O]of[[.135,.045,1381911],[.112,.022,14144453]]){let z=[];for(let j=0;j<4;j++)for(let ft=0;ft<=5;ft++){let Dt=(j+ft/5)*Math.PI/2;z.push([b*(1.81+k),F+(j<2?.166:-.166)+P*Math.sin(Dt),.65+(j===0||j===3?.53:-.53)+P*Math.cos(Dt)])}for(let j=0;j<z.length;j++)r(O,z[j],z[(j+1)%z.length],k)}for(let P of[-1,1]){s(12237231,b*1.843,F,.65+P*.684,.228,.61,.112,0,0,0,.027);for(let k=-1;k<=1;k++)o(Ot,b*1.719,F+.21*k,.65+P*.685,.011,.022,0,0,Math.PI/2)}}s(Ot,b*1.83,.41,.26,.23,.82,5.42);for(let F=0;F<8;F++){let P=-1.52+F*.62;F>4&&(s(12303026,b*1.766,1.503,P,.14,1.21,.606,0,0,0,.041),s(6711395,b*1.692,1.567,P,.034,.782,.457,0,0,0,.012),s(2369330,b*1.665,1.567,P,.028,.659,.398),s(Ot,b*1.633,1.726,P,.058,.055,.23),r(Dn,[b*1.575,1.067,P-.229],[b*1.575,1.067,P+.229],.019)),s(8489107,b*.968,.011,P,.994,.021,.587),s(At,b*.968,.024,P,.86,.021,.481,0,0,0,.01),F>2&&f(C,2.17,P,.18,.051,.47)}for(let F of[-1,1]){let P=C+F*.543;r(At,[P,.67,-1.494],[P,2.16,-.945],.052),r(7566193,[P,.748,-1.441],[P,2.16,-.912],.017),r(ie,[P,2.133,-1.12],[P,2.133,2.67],.071);for(let k=0;k<7;k++)o(Ot,P,.982+k*.146,-1.309+.055*k,.009,.031);if(F===1)for(let k of[-1.12,-.586,-.056,.474])s(At,C,2.148,k,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,k,1.015,.031,.11),f(C,2.063,k,.741,.01,.026);if(F===1)for(let k=0;k<4;k++)wo(e,i,b*.211,1.008+k*.259,-.758,.036,k-1)}for(let F=0;F<3;F++){let P=-.94+F*.56;s(Ot,b*1.633,1.78,P,.102,.946,.095,0,0,b*.389,.024),r(6645605,[b*1.443,2.023,P],[b*1.443,2.023,P+.436],.026)}s(ie,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let F of[-1,1]){let P=C+F*.493;r(5592147,[P,1.025,-1.207],[P,1.098,-1.111],.012),r(6052696,[P,1.098,-1.111],[P-F*.143,1.098,-1.111],.012),r(5592147,[P-F*.143,1.098,-1.111],[P-F*.143,1.025,-1.207],.012)}for(let F=-4;F<=4;F++){s(At,C+F*.075,.968,-1.124,.069,.021,.203);for(let P=0;P<6;P++)s(5066835,C+F*.075,.98,-1.206+P*.032,.064,.007,.012)}s(At,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let F=0;F<3;F++)t.array(e,C+(F-1)*.349,.841,-.66,[1,4,3,2,7,6][F+(b>0?3:0)],.256,.19,-.148);for(let F=0;F<3;F++)Mi(i,C+(F-1)*.345,.628,-.693,5,F),ca(i,C+(F-1)*.345,.503,-.685,4);s(u,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let F=-6;F<=6;F++){let P=C+F*.077;s(At,P,1.011,-.787,.068,.046,.017),s(F%5?13292490:Xe,P,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(ie,b*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let F=0;F<2;F++)for(let P=0;P<2;P++)wo(e,i,b*(1.558+F*.156),1.112+P*.176,-.565,.074,F*2.7-P*1.63);t.array(e,b*1.633,1.562,-.554,b>0?8:2,.26,.182);for(let F=0;F<3;F++)Mi(i,b*1.63,.66+F*.127,-.58,5,F);t.array(e,C+b*.388,1.92,-.872,5,.181,.122,.29),h(C,rf),h(C,1.76);for(let F=0;F<7;F++){let P=-.57+.352*F;s(At,b*.169,2.04,P,.292,.05,.314,0,0,0,.013);for(let k=0;k<4;k++){let O=P+(k-1.5)*.069;o(Ot,b*.118,2.003,O,.023,.042,0,0,0,8),r(Dn,[b*.118,1.985,O],[b*.14,1.954,O+.01],.008),s(k===1?Xe:k===2?10955298:10144441,b*.248,2.01,O,.052,.016,.028,0,0,0,0,1)}}for(let F=0;F<12;F++){let P=.176+F*.235;s(At,b*.184,.017,P,.333,.028,.213);for(let k=0;k<5;k++)s(6447197,b*.184,.038,P+(k-2)*.038,.311,.014,.017)}for(let F=0;F<4;F++)for(let P=0;P<7;P++){let k=b*(.892+F*.235),O=.22+.272*P;s((F+P)%3?9339249:10260609,k,O,3.051,.235,.268,.086,0,0,0,.041),o(6971736,k,O,3.004,.012,.007)}if(b<0){let F=fe(e,-1.23,1.38,2.968);F.rotation.y=Math.PI,t.array(F,0,0,0,2,.427,.309);let P=ge(F);Mi(P,0,-.266,0,8),ca(P,0,-.412,0,6),P.finish()}for(let F=0;F<5;F++){let P=1.029+F*.212;s(2434858,b*1.548,P,3.006,.061,.16,.053),f(b*1.548,P,2.974,.025,.052,.01)}let I=fe(e,b*1.384,.914,-.542);I.rotation.set(-.21,-b*.32,0,"YXZ");let D=ge(I);D.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),D.box(At,0,0,.026,.153,.277,.01);for(let F=-1;F<=1;F++)for(let P=-2;P<=2;P++){let k=F*.046,O=P*.049;D.box(3946804,k,O,.041,.041,.043,.017,0,0,0,.004),D.box(P===2||P===-2&&F===1?Xe:15330258,k,O,.05,.028,.017,.002,0,0,0,0,1);for(let z=0;z<2;z++)D.box(At,k-.006+z*.011,O,.052,.003,.009,.001,0,0,(P+F)*.3)}D.finish();let N=C+.285;r(Ot,[N,.39,-.144],[N,.786,-.197],.032);for(let F=0;F<5;F++)o(At,N,.573+.026*F,-.168,.069-.007*F,.03,0);s(At,N,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,N,.902,-.187,.04,.027,.039),o(Ot,N,.849,-.106,.02,.031),s(3751235,b*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let F=0;F<8;F++)s(At,b*1.17,1.8-F*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let b of[-1,1]){s(9934220,b*.884,.952,5.67,.132,1.91,5),r(Ot,[b*.718,.913,3.33],[b*.718,.913,8.11],.026);for(let C=0;C<8;C++){let I=3.41+C*.635;s(4474434,b*.794,.953,I,.08,1.91,.083),s(12828592,b*.808,1.359,I+.302,.035,.507,.505,0,0,0,.017),s(At,b*.799,.442,I+.302,.052,.377,.505,0,0,0,.026);for(let D=0;D<5;D++)s(Ot,b*.769,.306+D*.067,I+.302,.022,.028,.433);s(12434353,b*.667,1.792,I+.32,.37,.09,.59,0,0,-b*.75),f(b*.434,1.883,I+.32,.08,.066,.5);for(let D=0;D<5;D++)Math.abs(I+D*.125-.041-ei.z)>.815&&s(Ot,b*.378,.007,I+D*.125-.041,.706,.021,.081);s(Xe,b*.682,.027,I+.14,.042,.021,.222,0,0,0,0,1)}s(ie,b*.845,.935,8.17,.119,1.989,.193),s(Dn,b*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)o(Ot,b*.831,.113+.2*C,8.297,.018,.024)}s(ie,0,1.906,8.17,1.73,.107,.166),f(0,1.84,8.117,.612,.048,.095),c();let d=ff(e,!0),m=fe(e),x=ge(m);x.box(ie,0,1.02,Qm,1.665,2.051,.111,0,0,0,.042),x.tor(At,0,1.032,3.126,.815,.066),x.tor(Ot,0,1.032,3.08,.788,.032),x.finish();let g=ro(m,!0,!0);g.rotation.y=Math.PI,g.position.set(0,1.032,3.071),ro(m,!0,!0).position.set(0,1.032,3.265);let v=fe(e,0,0,ls),M=ge(v);M.box(3356733,0,.937,0,1.655,1.95,.083);for(let b of[-1,1]){M.box(6711138,b*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)M.box(16760417,b*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}M.finish();let E=ro(v,!0,!0);E.rotation.y=Math.PI,E.position.set(0,.82,-.091);let T=Jc(e),y=T.bot;y.position.set(1.055,0,2.754),y.rotation.y=Math.PI;let A=0;function w(b,C,I){if(m.position.x=1.86*It.smootherstep(Math.max(b.surface?.hatch||0,b.openPort,b.innerDoor||0),0,.61),v.visible=b.openPort<.01&&!(b.surface?.hatch>0),y.visible=!b.surface?.out&&!b.surface?.hatch,e.visible=b.view===1||!!b.surface?.out,!!e.visible){e.position.copy(b.pos).multiplyScalar(840),e.quaternion.copy(b.q),b.linked&&(e.position.copy(b.body[1]).multiplyScalar(840).addScaledVector(b.dockAxis,15),e.quaternion.copy(b.stationQ),e.rotateY(Math.PI)),e.position.add(X(0,-.82,0).applyQuaternion(e.quaternion));{let D=st(-b.omega.x*.35-(b.surface?.pitch||0)*.18+b.thrust*.041,-.16,.22),N=st(-b.omega.z*.29-(b.surface?.bank||0)*.44,-.15,.15);for(let z of l){let j=1-Math.exp(-I*3.2);z.rotation.z+=(N-z.rotation.z)*j,z.rotation.x+=(D-z.rotation.x)*j}let F=y.position,P=b.called?X(.02,0,1.29):X(1.055,0,2.754);(b.called&&F.x>.055||!b.called&&F.z<2.71)&&(P=X(.02,0,2.754)),F.distanceTo(P)>.015&&P.distanceTo(X(b.walkPos.x,0,b.walkPos.z))>.45&&(F.addScaledVector(P.clone().sub(F).normalize(),Math.min(.5*I,F.distanceTo(P))),A+=I*1.795,T.pose(A,1,C.level,!0),A>Math.PI*2&&(A-=Math.PI*2,C.clunk(.32)));let O=(F.distanceTo(P)>.015?Math.atan2(P.x-F.x,P.z-F.z):Math.PI)-y.rotation.y;y.rotation.y+=st(Math.atan2(Math.sin(O),Math.cos(O)),-I*2,I*2),F.distanceTo(P)<=.016&&T.pose(0,0,C.level)}T.refresh(b,C)}}function S(b,C){if(b.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let I=l[0];b.sub(I.position).applyQuaternion(I.quaternion).add(I.position)}return b}return{room:e,update:w,bot:y,floor:d,iris:m,rear:v,seats:l,eye:S}}var Fb=`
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
}`,Ub=`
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
}`;function j1(n){let t=new Uint8Array(131072);for(let u=0;u<65536;u++)t[2*u]=Math.random()*256;for(let u=0;u<65536;u++)t[u*2+1]=t[2*((u+37+256*113)%65536)];let e=new un(t,256,256,Us);e.wrapS=e.wrapT=nn,e.magFilter=e.minFilter=Ve,e.needsUpdate=!0;let i=[],s={value:0},r=Rc(),a=null,o=new Mn(1,96,64);for(let u=2;u<=6;u++){let d=new Ce({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:u!==5?"uniform mat4 modelMatrix;"+Fb:"uniform mat4 modelMatrix;"+Ub,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:u},noiseMap:{value:e},time:s,stars:{value:r}}}),m=new ne(o,d);i[u]=m,n.add(m),m.scale.setScalar((kn[u]||.85)*$t)}let c=new Map,l=new li;function h(u){if(!c.has(u)){let d=l.load(We(u));d.wrapS=nn,d.colorSpace=Oe,d.anisotropy=4,c.set(u,d)}return c.get(u)}let f=new ne(new ka(1.11,2.32,256,1),new Ce({uniforms:{band:{value:r},light:{value:X()}},side:ke,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(f),f.rotation.x=Math.PI/2;let p=-1;return(u,d)=>{s.value=u.t;let m=u.sol?u.scope>=0?u.scope:5:-1;if(m!==p){let x=i[6].material.uniforms,g=new Set,_=v=>(g.add(v),h(v));x.albedo.value=m>=0?_("planet"+m+".jpg"):r,x.cityMap.value=m===2?_("nights.jpg"):r,x.cloudMap.value=m===2?_("clouds.jpg"):m===1?_("venus-clouds.jpg"):r,x.ringMap.value=f.material.uniforms.band.value=m===5?_("rings.png"):r;for(let[v,M]of c)g.has(v)||(M.dispose(),c.delete(v));p=m}for(let x=2;x<=6;x++){let g=i[x];if(g.visible=!u.fall&&(u.sol?x===6||x===5&&u.scope<0:x!==6),x===5&&(u.arrival===5||u.sol?(a||(a=new li().load(We("milkyway.jpg"))),g.material.uniforms.galaxy.value=a):a&&(a.dispose(),a=null,g.material.uniforms.galaxy.value=r),g.material.uniforms.reverseSide.value=+u.sol),x!==6)g.position.copy(u.body[x]).multiplyScalar($t),g.rotation.y=u.t*.008;else if(u.sol){let _=u.scope>=0,v=_?u.scope:5;f.visible=v===5,g.material.uniforms.scope.value=v;let M=_?d.getWorldDirection(X()):u.solarAxis||X(0,0,-1);g.position.copy(d.position).addScaledVector(M,47e3),g.scale.setScalar(47e3*(_?.316*Math.min(1,d.aspect/(v===5?1.55:.8)):58232/18e4)),g.quaternion.copy(_?d.quaternion:new ae().setFromRotationMatrix(new qt().lookAt(X(),M,u.solarUp||X(0,1,0)))),g.rotateZ(v===5?.27:.14),v===5&&g.rotateX(.275),(v===5||v===4)&&(g.scale.y*=v===5?.902:.935),g.material.uniforms.angle.value=(_&&u.scopeTurn||0)+u.t*25e-5%1,f.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(g.quaternion.clone().multiply(f.quaternion).invert())}}}}var Q1=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],J1={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Lt=(n,t,e=!1)=>ye(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Te=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",oe=(...n)=>'<div class="row">'+n.join("")+"</div>",hr=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function K1(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=yt("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function a(){let v=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=v?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(v))}let o=navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;r.hidden=o,document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a),a();let c=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function l(v=!1){let M=!1;for(let[E,T]of c)yt(T).hidden||(yt(T).hidden=!0,yt(E).setAttribute("aria-expanded","false"),M=!0,v&&yt(E).focus({preventScroll:!0}));return M}for(let[v,M]of c)yt(v).onclick=()=>{let E=yt(M).hidden;l(),E&&(yt(M).hidden=!1,yt(v).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()}),document.addEventListener("focusin",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()});function h(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function f(v){if(n.dead&&v!=="end")return;i.panel=v;let M=v==="location";v==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=M?"lab":"";let E="",T="",y=!1;if(v==="damage"){E="Impact report";let A=n.stationSpin*60/(2*Math.PI);T="<small>Endurance \xB7 Motion</small>"+Te("Rotation",A.toFixed(4)+" rpm")+Te("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let w of["E","R"]){T+="<hr><small>"+(w==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[S,b]of Object.entries(n.sections))S[0]===w&&(T+=Te(Jf(S),Math.round(b.integrity)+"% integrity")+Te(b.area?"Breach \xB7 Isolated":b.pressure===null?"Exterior":"Sealed",b.pressure===null?"Unpressurized":b.pressure.toFixed(2)+" kPa"))}T+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+oe(Lt("close","Back to flight",!0))}else if(v==="map"&&n.sol)E="Solar System",T='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+mh.map((A,w)=>Lt("scope"+w,A,n.scope===w)).join("")+"</div><hr>"+oe(Lt("scopeOff","Flight view"),n.auto?Lt("autopilot","Autopilot off"):Lt("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(T+=oe(Lt("go1","Dock to Endurance")));else if(v==="map"&&n.surface)E="Surface operations",T="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+oe(Lt("close","Continue",!0),Lt("help","Controls"));else if(v==="itinerary"){let A=i.id,w=n.options(A),S=w[0];E="TARS \xB7 Flight plan";let b=S?.dockingTime>0;if(T="<small>"+Ze[A][0]+" / Endurance</small>",!S)T+="<p>Already at the requested orbit.</p>";else{T+="<p>"+(b?"I\u2019ll dock the Ranger first. Allow "+Sn(S.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",T+=Te("Ranger \xB7 docking",S.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),T+=Te("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let C of w){let I=C.via||0,D=I?"Scenic flyby \xB7 "+Ze[I][0]:"Direct",N=C.cost+.04*C.rangerCost;T+='<div class="routeOpt"><b>'+(I?D:"Direct \xB7 fastest")+"</b><strong>"+N.toFixed(2)+" t total</strong><span>"+Sn(C.dockingTime+C.duration)+"</span><span>Endurance "+C.cost.toFixed(2)+"%</span>",I&&(T+="<div>Flyby \xB7 +"+(C.gain/1e3).toFixed(2)+" km/s \xB7 "+(C.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),T+=C.allowed?Lt("depart"+I,(b?"Dock & depart":"Depart")+" \xB7 "+D,!I):"<div>Insufficient propellant</div>",T+="</div>"}T+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}T+=oe(Lt("map","Back to map"))}else if(v==="sleep")E="Crew sleep",T="<p>TARS will hold the 2g course. Skip the remaining "+Sn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+oe(Lt("rest","Sleep to arrival",!0),Lt("close","Stay awake"));else if(v==="landing")E=Ze[n.arrival][0],T="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(T+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),T+=oe(Lt("land","TARS \xB7 Guide landing",!0),Lt("manualEntry","Fly manually"))+oe(Lt("close",n.entry?"Continue flight":"Stay in orbit"));else if(v==="end"&&n.eva)E="Oxygen depleted",T="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+oe(Lt("confirm","Restart flight",!0));else if(v==="end"&&n.surface)E=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],T="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+oe(Lt("retrySurface","Retry approach",!0),Lt("confirm","Restart flight"));else if(v==="deck"&&n.linked)E="Endurance",T="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":qn[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+qn.slice(0,12).map((w,S)=>'<div class="choice '+(!n.inRanger&&S===n.deck?"selected":"")+'">'+String(S+1).padStart(2,"0")+"  "+w+"</div>").join("")+"</div>"+oe(Lt("close","Back",!0));else if(v==="pause")E="Flight paused",T="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+oe(Lt("close",Re("play")+"Resume flight",!0))+oe(Lt("map","System map"),Lt("help","Flight controls"))+oe(Lt("settings","Settings"),Lt("reset","Restart flight"));else if(v==="map"){E="System map",y=!0;let A=i.id,w=Ze[A],S=A>1&&A<5,b=S&&n.arrival===A&&!n.auto&&!n.sol,C=n.plan(A),I=A===1&&!C&&!n.carrier&&!n.docked?io(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,N=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([k,O],z)=>'<button class="pin '+(A===z?"selected":"")+'" data-do="select'+z+'" style="left:'+k+"%;top:"+O+"%;--tone:"+Q1[z]+'">'+Ze[z][0]+"</button>").join(""),F=[19,30,39,45].map(k=>'<ellipse cx="50" cy="50" rx="'+k+'" ry="'+k*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),P=Ze.map((k,O)=>ye("select"+O,'<div class="spot" style="--tone:'+Q1[O]+'"></div>'+k[0]+(n.scans.includes(O)?" \u2713":""),k[0],"choice "+(A===O?"selected":""))).join("");T=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${F}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${N}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(ds(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${P}</div>
   <h3>${w[0]}</h3><small>${w[1]}</small><p>${w[2]}</p>
   ${I?'<div class="trip">Docking \xB7 '+Sn(I.duration)+" \xB7 "+$s(I).toFixed(2)+"% fuel</div>":""}
   ${C&&!b&&!(n.carrier&&A===1)?'<div class="trip">2g transfer \xB7 '+Sn(C.duration+C.dockingTime)+" \xB7 "+(C.cost+.04*C.rangerCost).toFixed(2)+" t direct</div>":""}
   ${A===5&&n.arrival===5&&!n.auto?oe(Lt("transit","TARS \xB7 Cross wormhole",!0)):oe(b?Lt("landing","Plan descent to "+w[0],!0):Lt("go"+A,(A===1?n.linked?"View deck plan":"Auto dock":A===0?"Return to orbit":"Plan flight to "+w[0])+" "+Re("arrow",17),!0))}

   ${A===1&&!n.carrier&&!n.docked?oe(Lt("approach","Start manual approach")):""}
   ${A===0?oe(Lt("location","Spin controls"),Lt("dive","Cross horizon")):""}
   ${oe(Lt("tour",Re("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(v==="location")E="Gargantua",T="<small>Rotating Kerr black hole</small>"+Te("Mass","100M M\u2609")+Te("Altitude",Math.max(0,(n.r-Le(n.spin))*147.66).toFixed(1)+"M km")+Te("Orbital period",(ds(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+hr("Black hole spin","spin",n.spin,.998,.001)+Te("Horizon radius",'<span id="event">'+Le(n.spin).toFixed(3)+"</span> GM/c\xB2")+Te("Innermost orbit",'<span id="isco">'+qe(n.spin).toFixed(3)+"</span> GM/c\xB2")+oe(Lt("tour","Scenic tour",!0),Lt("dive","Cross horizon"))+oe(Lt("close","Back to flight"));else if(v==="settings")E="Flight settings",T=Te("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+oe(...["Economy","Adaptive","Ultra"].map(A=>Lt("profile-"+A.toLowerCase(),A,e.profile===A.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+J1[e.profile]+"</p>"+hr("Master volume","volume",Math.round(t.volume*100))+hr("Music","music",Math.round(t.music*100))+hr("Steering sensitivity","sense",e.sense,150)+hr("Black hole spin","spin",n.spin,.998,.001)+Te("TARS height",oe(Lt("tall","2.00 m",!n.propScale),Lt("prop","1.52 m",!!n.propScale)))+oe(Lt("location","Black hole data"),o?"":Lt("full",Re("full")+"Fullscreen"))+oe(Lt("hideHud","Hide HUD \xB7 H"),Lt("credits","Credits"),Lt("reset","Restart flight"))+oe(Lt("close","Back to flight",!0));else if(v==="credits"){E="Credits";let A=!!globalThis.gargantuaFiles,w=document.documentElement.hasAttribute("data-local");T='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>starfield WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",T+='<a class="source" href="'+(A?We("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',T='<div class="downloads">'+(A?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+Re("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+Re("download",16)+" Save offline game</a>")+(!A&&!w?'<a download href="Gargantua.zip">'+Re("download",16)+" Download source</a>":"")+"</div>"+T,T+=oe(Lt("settings","Settings"))}else if(v==="help")E="Flight controls",T="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 Copilot"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([A,w])=>Te(w,A.split(" ").map(De).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+oe(Lt("map","System map",!0),Lt("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(T="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+T);else if(v==="copilot"){if(E="TARS",T='<small id="link">Copilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+Re("arrow")+"</button></form>"+oe(Lt("talk","Talk"),Lt("hint","Mission brief"),Lt("tour","Scenic tour"))+oe(Lt("map","Set course"),n.linked?Lt("deck","Deck plan"):Lt("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?oe(Lt("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+hr("Humor %","humor",i.humor)+hr("Honesty %","honesty",i.honesty)+oe(Lt("close","Back to flight",!0)),n.surface?.out){let S=n.surface;T="<small>Surface team \xB7 "+(S.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+S.readings+"</p>",T+=S.returning||S.leaving||!S.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":oe(Lt("bot-survey","Survey area",S.order==="survey"),Lt("bot-hold","Hold position",S.order==="hold"))+oe(Lt("bot-follow","Follow me",S.order==="follow"),Lt("bot-call","Call TARS")),T+=oe(Lt("talk","Talk"),Lt("close","Back"))}let A=C0(n),w=Te("Crew",A.crew)+Te("Vessel",A.state)+Te("Aft hatch",A.hatch)+(n.inRanger?Te("Floor port","Sealed"):"")+Te("Control",A.controls)+Te("Engine",A.engine)+Te("Main / lift",Math.round(A.main*100)+"% / "+Math.round(A.lift*100)+"%")+Te("Translation jets",Math.round(A.rcs*100)+"%")+Te("Propellant",A.fuel.toFixed(2)+"%")+Te("Gear",A.gear)+(A.altitude==null?"":Te("Altitude",Math.round(A.altitude)+" m")+Te("Sink rate",A.sink.toFixed(1)+" m/s"))+(Number.isFinite(A.hazard)?Te("Wave front",A.hazard<=0?"Passing":Sn(A.hazard)):"");if(A.pressure!=null&&(w+=Te("Water remaining",Math.ceil(A.water*100)+"%")+Te("Purge pressure",Math.round(A.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let S=n.surface?.phase==="landed";T=A.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?oe(Lt("autopilot","Autopilot off \xB7 Manual control",!0)):oe(Lt("launch","Fly to orbit"),S?"":Lt(n.surface?"icePilot":"land","Guide landing")),T+=oe(Lt("close","Back"))}T+="<hr><small>Sensor readings</small>"+w}else v==="end"?(E="Signal lost",T="<small>Ship time frozen \xB7 "+u(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+oe(Lt("confirm","Return to orbit "+De("Space"),!0))):(v==="reset"||v==="dive")&&(E=v==="reset"?"Restart flight?":"Cross the horizon?",T="<p>"+(v==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+oe(Lt("close","Cancel"),v==="reset"?Lt("confirm","Restart",!0):Lt("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+E+'" class="window '+(y?"wide":"")+'"><div class="head"><h2>'+E+"</h2>"+(v==="end"?"":ye("close",Re("close",21),"Close"))+"</div>"+T+"</section>",v==="settings")for(let A of s.querySelectorAll('[data-do^="profile-"]'))A.setAttribute("aria-pressed",String(A.classList.contains("primary")));v==="map"&&!n.surface&&!n.sol&&p(),v==="copilot"&&yt("command")&&(yt("command").onsubmit=A=>{A.preventDefault(),m(A.target.querySelector("input").value),A.target.reset()})}function p(){let v=[];for(let M of A1(n.pos,n.vel,n.frame)){let E=st(5.5*Math.sqrt(M.length()),3,49),T=Math.atan2(M.x,M.z)-2.34,y=Math.cos(T)*E,A=Math.sin(T)*E*.76,w=50+y*.891+A*.454,S=50-y*.454+A*.891;v.length||(yt("vessel").setAttribute("cx",w),yt("vessel").setAttribute("cy",S)),v.push((v.length?"L":"M")+w.toFixed(2)+" "+S.toFixed(2))}yt("forecast").setAttribute("d",v.join(" "))}let u=v=>[Math.floor(v/3600),Math.floor(v/60)%60,Math.floor(v)%60].map(M=>("0"+M).slice(-2)).join(":");function d(v){t.say(v),yt("reply")&&(yt("reply").textContent=t.caption)}function m(v){let M=v.toLowerCase(),E=Ze.findIndex(T=>M.includes(T[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(M)&&(E=2),/mann|frozen|ice planet/.test(M)&&(E=3),/edmund/.test(M)&&(E=4),/dock|station|our ship|mother ship|big ship/.test(M)&&(E=1),E<0&&/home|black hole/.test(M)&&(E=0),/land|touch down/.test(M)&&n.arrival>=2&&n.arrival<=4&&(E<0||E===n.arrival)&&!n.auto)x("land");else if(/tour/.test(M))x("tour");else if(E>=0)x("go"+E);else if(/humou?r|honest/.test(M)){let T=/honest/.test(M)?"honesty":"humor",y=parseInt(M.match(/\d+/)?.[0]);isNaN(y)?d(i.honesty<45?"lie":"truth"):(i[T]=st(y,0,100),d(T),f("copilot"))}else/help|mission/.test(M)?d("help"):/come|here/.test(M)&&n.view===1?x("call"):/hello|hi\b/.test(M)?d("hello"):/stop|cancel/.test(M)?x("cancel"):d("no")}function x(v){if(!(!v||n.dead&&v!=="confirm"&&v!=="retrySurface")&&!(n.eva&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))&&!((n.fall||n.seal&&v!=="stand"&&!v.startsWith("view")&&v!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))){if(v!=="sound"&&l(),v.startsWith("bot-")&&n.surface?.out){Hc(n.surface,v.slice(4)),h();return}if(v.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+v.slice(4))&&(n.warp=+v.slice(4));return}if(v==="foldCourse"||v==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=v==="foldCourse");return}if(v==="resumeCourse"){h(),n.resume();return}if(v==="dropCourse"){n.interrupted=null,h(),n.message("Course cancelled");return}if(v.startsWith("depart")){h(),n.go(i.id,"fly",+v.slice(6));return}if(v==="hideHud"){h(),e.toggleHud();return}if(v==="stayOrbit"){n.entryOffer=0;return}if(v==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(v==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(v==="autopilot"||v==="cancel"){if(n.walk&&!n.assisting)return;if(h(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),Bi(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(v==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?f("copilot"):n.surface||n.entry&&n.resumeClimb?x(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():f("map");return}if(v==="engine"){o0(n);return}if(v==="location"&&n.sol&&(v="map"),(v.startsWith("view")||v==="mounts")&&(n.scope=-1),v==="mounts"&&(v="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((v==="view7"||v==="view8")&&n.surface)&&!(n.surface?.out&&v.startsWith("view")&&+v.slice(-1)>3))if(v==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(v==="manualEntry")h(),n.startDescent(!1);else if(v==="manualFlight")Bi(n),n.message("Manual flight");else if(v==="launch"&&n.entry)h(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(v==="icePilot"&&n.surface){h();let M=n.surface;M.guided&&M.phase==="down"||M.phase==="up"&&!M.manualLift?Bi(n):(M.hold=null,M.free=M.manualLift=!1,M.phase="down",M.guided=!0,M.run=0,M.abortAttitude=M.attitude.clone(),M.local.attitude.copy(M.attitude))}else if(v==="rest")h(),n.sleep();else if(v==="retrySurface"){h(),n.dead=!1;let M=n.surface.entry;n.surface=null,n.updateEnvironment(),nr(n,M)}else if(v==="land")h(),n.startDescent();else if(v==="flyManual")h(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(v==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){h(),nh(n,n.surface.out?"board":"exit");return}if(n.walk&&!oo(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}h(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(v))h(),nh(n,v);else if(n.surface&&(v.startsWith("view")||["tour","dock","deck","station","location"].includes(v)||v.startsWith("go")))h(),v.startsWith("view")?n.surface.out?n.view=+v.slice(-1):n.viewAs(+v.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(v==="close")h();else if(v==="confirm")n.reset(),h();else if(v.startsWith("view"))n.viewAs(+v.slice(-1)),h();else if(v==="prop"||v==="tall")n.propScale=v==="prop",e.refresh=!0,f("settings");else if(v==="sound")t.muted=!t.muted,g();else if(v.startsWith("profile-")){e.profile=v.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let M of s.querySelectorAll('[data-do^="profile-"]'))M.className=M.dataset.do===v?"primary":"action",M.setAttribute("aria-pressed",String(M.dataset.do===v));s.querySelector(".profileNote").textContent=J1[e.profile]}else if(v==="station")i.id=1,f("map");else if(v.startsWith("select"))i.id=+v.slice(-1),f("map");else if(v.startsWith("go")){let M=+v.slice(-1);M!==1?(i.id=M,f("itinerary")):(h(),n.linked?f("deck"):n.go(1))}else if(v==="deck"&&!n.linked)i.id=1,f("map");else if(v==="tour"||v==="fall"||v==="dock"||v==="approach")h(),n.go(v==="dock"||v==="approach"?1:0,v==="fall"?"dive":v);else if(v==="undock"&&n.linked&&!n.auto&&!n.fall){let M=n.walk?1:n.view;n.carrier?n.ranger():(!n.inRanger||n.aboardWalk||n.walk)&&n.resumeSeat(),n.undock(),n.viewAs(M)}else if(v==="transit")h(),n.transit();else if(v.startsWith("scope")&&n.sol)h(),n.scope=v==="scopeOff"?-1:Number(v.slice(5)),n.scope>=0&&n.viewAs(2);else if(v==="solMap")f("map");else if(v==="scan")n.scan||(n.scan=.01);else if(v==="copilot")f("copilot");else if(v==="talk")d(i.honesty<30?"lie":i.humor<33?"calm":"poke"+i.pokes++%25);else if(v==="hint")d("help");else if(v==="call"&&t.ready)n.called=!n.called,d(n.called?"walk":"back"),h();else if(v==="retry")t.retry();else if(v==="full"){let M=document.documentElement,E=!!(document.fullscreenElement||document.webkitFullscreenElement),T=E?document.exitFullscreen||document.webkitExitFullscreen:M.requestFullscreen||M.webkitRequestFullscreen,y=/iPhone|iPod/.test(navigator.userAgent),A=()=>{h(),n.message(y?"Full screen on iPhone \xB7 Share, Add to Home Screen, then open Gargantua from there":"This browser blocks fullscreen \xB7 Open the game in its own tab",y?9:5)};T?Promise.resolve(T.call(E?document:M,E?void 0:{navigationUI:"hide"})).catch(A):A()}else v!=="stand"&&v!=="call"&&f(v)}}let g=()=>{let v=document.querySelector("[data-do=sound]"),M=t.muted;v.getAttribute("aria-pressed")!==String(!M)&&(v.setAttribute("aria-pressed",String(!M)),v.innerHTML=Re(M?"mute":"sound",18)+"<span>Sound \xB7 "+(M?"Off":"On")+"</span>"+De("M"))};s.addEventListener("input",v=>{let M=v.target.dataset.slide;if(!M)return;let E=+v.target.value;yt(M+"-val").textContent=E,(M==="volume"||M==="music")&&(t[M]=E/100,t.muted=!1,g()),M==="spin"&&(n.spin=E,e.refresh=!0,yt("event")&&(yt("event").textContent=Le(E).toFixed(3),yt("isco").textContent=qe(E).toFixed(3))),M==="sense"&&(e.sense=E),(M==="humor"||M==="honesty")&&(i[M]=E)}),s.addEventListener("change",v=>{["humor","honesty"].includes(v.target.dataset.slide)&&d(v.target.dataset.slide)}),document.addEventListener("click",v=>{let M=v.target.closest("button[data-do]");M&&x(M.dataset.do),v.target===s&&i.panel!=="end"&&h()});function _(){yt("engine")&&yt("engine").textContent!==e.backend()&&(yt("engine").textContent=e.backend()),yt("link")&&(yt("link").textContent=t.failed?"Audio unavailable":t.ready?"Copilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&yt("link").insertAdjacentHTML("afterend",Lt("retry","Retry")))}return{state:i,show:f,close:h,act:x,poll:_,syncSound:g,collapse:l}}var id={hello:["Ranger flight computer online. Tars reporting.",[.25,2.9731],[.25,2.9731]],ready:["Tars here. What do you need?",[3.4731,1.5813],[3.4731,1.5813]],start:["All systems nominal. We have a stable orbit.",[5.3044,2.7357],[5.3044,2.7357]],tour:["Taking the scenic route. I'll keep the disk in view.",[8.2902,2.9497],[8.2902,2.9497]],cancel:["You have the controls.",[11.4898,1.5977],[11.4898,1.5977]],auto:["Course plotted. I'll handle the approach.",[13.3375,2.3415],[13.3375,2.3415]],station:["I have the Ranger. Approaching Endurance. Matching spin for docking.",[15.929,3.8056],[15.929,3.8056]],dock:["Contact. Hard seal confirmed. Refueling now.",[19.9847,3.0292],[19.9847,3.0292]],undock:["Clamps released. Moving clear.",[23.2638,1.9784],[23.2638,1.9784]],fast:["Closing too fast. Reverse thrust.",[25.4922,2.4206],[25.4922,2.4206]],align:["Correct your alignment before moving in.",[28.1628,2.3862],[28.1628,2.3862]],spin:["Match your roll to the station.",[30.7991,2.1087],[30.7991,2.1087]],fail:["Contact outside tolerance. Backing off for another attempt.",[33.1578,3.6712],[33.1578,3.6712]],water:["Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",[37.079,3.0381],[37.079,3.0381]],ice:["Mann\u2019s planet. Ice crystals suspended above the cloud deck.",[40.3671,3.5396],[40.3671,3.5396]],rock:["Terra Nova. Interesting mineral signatures on the sunlit side.",[44.1567,3.7596],[44.1567,3.7596]],gate:["The passage is stable. Saturn is visible on the other side.",[48.1663,3.6518],[48.1663,3.6518]],home:["Returning to our initial orbit.",[52.0681,1.979],[52.0681,1.979]],endtour:["Circuit complete. Holding position.",[54.2971,2.1852],[54.2971,2.1852]],first:["Light from the far side of the disk bends over both poles.",[56.7323,3.2775],[56.7323,3.2775]],second:["That bright edge is made of photons that nearly stayed in orbit.",[60.2599,3.5348],[60.2599,3.5348]],third:["The blue side of the disk is rotating toward us.",[64.0447,2.7967],[64.0447,2.7967]],fourth:["Our clock is falling behind the one we left at home.",[67.0915,2.9021],[67.0915,2.9021]],fifth:["Change the spin and watch the inner edge of the disk move.",[70.2435,3.1928],[70.2435,3.1928]],warn:["We're approaching the event horizon. I recommend turning back.",[73.6863,3.4073],[73.6863,3.4073]],fall:["Horizon crossed. No outward trajectory remains.",[77.3436,3.336],[77.3436,3.336]],stress:["Tidal forces beyond design limits.",[80.9296,2.5083],[80.9296,2.5083]],fuel:["Fuel reserves low. We can refuel at Endurance.",[83.6879,3.1516],[83.6879,3.1516]],empty:["Propellant depleted. Reserve power is available for automatic flight.",[87.0895,4.1621],[87.0895,4.1621]],observe:["Spectral scan complete. Data stored.",[91.5016,2.5862],[91.5016,2.5862]],done:["All surveys complete. Return to Endurance to deliver the data.",[94.3378,4.0165],[94.3378,4.0165]],win:["Data transferred. Mission accomplished. Excellent flying, Commander.",[98.6043,4.0423],[98.6043,4.0423]],arrive:["Course complete. You have the ship.",[102.8965,2.0209],[102.8965,2.0209]],honesty:["Honesty setting updated.",[105.1674,1.9941],[105.1674,1.9941]],humor:["Humor setting updated.",[107.4115,1.7841],[107.4115,1.7841]],walk:["On my way.",[109.4456,.9675],[109.4456,.9675]],back:["Returning to my post.",[110.6632,1.5775],[110.6632,1.5775]],ok:["Understood.",[112.4907,1.0046],[112.4907,1.0046]],no:["I can take us to any marked destination. Choose one on the chart.",[113.7452,3.7514],[113.7452,3.7514]],truth:["Survival is likely. I'd prefer to keep it that way.",[117.7466,3.2627],[117.7466,3.2627]],lie:["Your piloting is impeccable. You did lower my honesty setting.",[121.2593,3.816],[121.2593,3.816]],calm:["Telemetry steady. I'm monitoring the flight path.",[125.3252,2.845],[125.3252,2.845]],help:["Visit the four survey sites, scan each one, then dock at Endurance.",[128.4202,4.0217],[128.4202,4.0217]],pilot:["Use the chart to select a course. Any flight input returns control to you.",[132.692,4.6298],[132.692,4.6298]],guide:["To dock, keep the port centered. Approach slowly and match the station's spin.",[137.5718,4.3788],[137.5718,4.3788]],pass:["Transit complete. Welcome to the outer Solar System.",[142.2007,3.3445],[142.2007,3.3445]],return:["We're back in the black hole system.",[145.7952,2.0976],[145.7952,2.0976]],board:["Welcome aboard Endurance. Command is straight ahead.",[148.1428,3.0001],[148.1428,3.0001]],helm:["Endurance flight controls are yours. The Ranger is secured.",[151.3929,3.6028],[151.3929,3.6028]],boardback:["Ranger systems online. Ready to separate.",[155.2457,2.6815],[155.2457,2.6815]],stop:["Holding relative velocity at zero.",[158.1772,2.5062],[158.1772,2.5062]],poke0:["Yes, I'm still here.",[160.9334,1.5405],[160.9334,1.5405]],poke1:["We have a whole universe to explore. And you picked me.",[162.7238,2.9947],[162.7238,2.9947]],poke2:["My warranty does cover repeated interruptions.",[165.9685,2.8708],[165.9685,2.8708]],poke3:["That's my good side. They're all my good side.",[169.0893,2.469],[169.0893,2.469]],poke4:["Please don't mistake silence for a malfunction.",[171.8082,2.6449],[171.8082,2.6449]],poke5:["I'm running a diagnostic on your attention span.",[174.7032,3.0187],[174.7032,3.0187]],poke6:["I can feel that. Technically.",[177.9719,1.9986],[177.9719,1.9986]],poke7:["Still traveling faster than your average commuter.",[180.2205,2.8962],[180.2205,2.8962]],poke8:["I'm busy counting stars. Now I have to start over.",[183.3667,3.0938],[183.3667,3.0938]],poke9:["My sensors indicate a high probability of another question.",[186.7105,3.7239],[186.7105,3.7239]],poke10:["Gravity is doing most of the work. We should thank it.",[190.6843,2.949],[190.6843,2.949]],poke11:["There's coffee in the galley. Theoretically.",[193.8834,2.432],[193.8834,2.432]],poke12:["Is this a systems check, or are we bonding?",[196.5654,2.8431],[196.5654,2.8431]],poke13:["I voted for a window seat.",[199.6585,1.9977],[199.6585,1.9977]],poke14:["The universe is expanding. Our fuel tank isn't.",[201.9062,2.8694],[201.9062,2.8694]],poke15:["That button seems to be working.",[205.0255,2.0276],[205.0255,2.0276]],poke16:["For the record, I suggested a quieter orbit.",[207.3031,2.6558],[207.3031,2.6558]],poke17:["I'm not asleep. I'm conserving wit.",[210.2089,2.1674],[210.2089,2.1674]],poke18:["There are no traffic reports. That's probably good.",[212.6263,2.7666],[212.6263,2.7666]],poke19:["I could tell you a time dilation joke. It takes years.",[215.6429,3.0551],[215.6429,3.0551]],poke20:["Mission control will get back to you. Eventually.",[218.948,2.8957],[218.948,2.8957]],poke21:["No new messages. Space is like that.",[222.0937,2.3163],[222.0937,2.3163]],poke22:["I have an excellent view of the back of your chair.",[224.6601,2.5917],[224.6601,2.5917]],poke23:["Your pulse is up. So is my workload.",[227.5018,2.3838],[227.5018,2.3838]],poke24:["I think we're getting to know each other.",[230.1356,2.0561],[230.1356,2.0561]],down:["Approach locked. Landing gear down. Stay with me.",[232.4417,2.9442],[232.4417,2.9442]],wet:["We have water contact. Keep an eye on that horizon.",[235.6359,3.2942],[235.6359,3.2942]],ground:["Touchdown confirmed. Suit seals are green.",[239.1802,2.7593],[239.1802,2.7593]],exit:["I have your back. The amber signal marks the sensor. Stay close.",[242.1895,3.6838],[242.1895,3.6838]],sample:["Data recovered. Let\u2019s get back to the Ranger.",[246.1232,2.7014],[246.1232,2.7014]],wave:["That ridge is moving. We have an incoming wave.",[249.0746,2.6961],[249.0746,2.6961]],backnow:["Get back to the ship. Now!",[252.0207,2.1669],[252.0207,2.1669]],launch:["Launching. Hold on.",[254.4376,1.506],[254.4376,1.506]],seal:["Hatch sealed. Ready for engine start.",[256.1936,2.2003],[256.1936,2.2003]],missed:["Brace for impact!",[258.6439,1.2407],[258.6439,1.2407]],transfer:["Transfer burn started. I will wake you on approach.",[260.1345,2.9953],[260.1345,2.9953]],icewarn:["Whiteout approaching. Get inside before the temperature drops.",[263.3799,3.5125],[263.3799,3.5125]],dustwarn:["Dust front inbound. Shelter in the ship.",[267.1424,2.4889],[267.1424,2.4889]],stay:["Stay close to the aft hatch.",[269.8813,1.9256],[269.8813,1.9256]],hotentry:["Descent rate high. Brake now.",[272.0569,2.0682],[272.0569,2.0682]],lowentry:["Below approach speed. Ease off the brakes.",[274.3751,2.4743],[274.3751,2.4743]],steep:["Nose too low. Pitch up toward the entry band.",[277.0994,2.6884],[277.0994,2.6884]],shallow:["Too shallow. Lower the nose toward the entry band.",[280.0378,3.1498],[280.0378,3.1498]],icepath:["Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",[283.4377,3.2088],[283.4377,3.2088]],vtol:["I have the climb. Taking us to orbit.",[286.8964,2.3461],[286.8964,2.3461]]};var zb={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function tg(n,t=zb){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let a=n.createDynamicsCompressor();a.threshold.value=t.comp.threshold,a.knee.value=t.comp.knee,a.ratio.value=t.comp.ratio,a.attack.value=t.comp.attack,a.release.value=t.comp.release;let o=n.createGain();return o.gain.value=t.makeup,r.connect(a),a.connect(o),{input:e,output:o}}function eg(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,a,o,c,l,h=0,f=!1,p=0,u,d,m,x,g,_,v,M,E=0,T=0,y,A,w,S=0,b=new Uint8Array(256);async function C(){n.failed=!1;for(let $ of["webm","m4a"])try{let rt=await fetch(We("tars."+$));if(!rt.ok)continue;a=await t.decodeAudioData(await rt.arrayBuffer()),n.ready=!0,u&&performance.now()<h&&n.say(u,k);return}catch{}n.failed=!0}function I($=0,rt=e){let pt=t.createGain();return pt.gain.value=$,pt.connect(rt),pt}function D($,rt,pt="sine"){let kt=t.createOscillator();return kt.frequency.value=$,kt.type=pt,kt.connect(rt),kt.start(),kt}function N($,rt,pt,kt){let Ft=t.createBiquadFilter();return Ft.type=pt,Ft.frequency.value=$,Ft.Q.value=rt,Ft.connect(kt),Ft}function F($,rt,pt,kt){let Ft=t.createBuffer(1,t.sampleRate*3,t.sampleRate),L=Ft.getChannelData(0);for(let G=0;G<L.length;G++)L[G]=Math.random()*2-1;let R=t.createBufferSource();R.buffer=Ft,R.loop=!0,R.connect(N(rt,pt,$,kt)),R.start()}function P(){let $=window.AudioContext||window.webkitAudioContext;if(!$||f)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new $,f=!0,e=I(n.muted?0:n.volume,t.destination),i=I(.036),s=I(.001),r=I(n.music),D(47,i),D(48.4,i),D(83.2,I(.008)),F("lowpass",150,.7,s),D(35,I(.22,s)),d=I(0),m=I(0),x=I(0),g=I(0),_=I(0),v=I(0),F("bandpass",485,.8,d),F("lowpass",118,.7,x),F("bandpass",2170,.52,m),F("bandpass",1030,1.9,_),D(48,v),D(49.2,v),D(69,g),D(61,g),M=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let rt=M.getChannelData(0);for(let kt=0;kt<rt.length;kt++)rt[kt]=Math.random()*2-1;c=t.createAnalyser(),c.fftSize=256,l=t.createStereoPanner(),c.connect(l);let pt=tg(t);l.connect(pt.input),pt.output.connect(e),C(),Ut()}n.unlock=()=>{P(),t&&t.state!=="running"&&t.resume().catch(()=>{}),W&&!Z&&W.el.paused&&W.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.ready||C()},n.pause=$=>{t&&(Z=!!$,$?(t.suspend(),W?.el.pause()):(t.resume(),W?.el.play().catch(()=>{})))};let k=!1;n.say=($,rt=!1)=>{if(k=rt,!id[$])return;let pt=id[$],kt=pt[1+p++%2];h=performance.now()+Math.max(2400,(kt[1]+.5)*1e3),n.caption=pt[0],u=$,n.ready&&(o&&o.stop(),o=t.createBufferSource(),o.buffer=a,o.connect(c),o.start(0,kt[0],kt[1]),($==="dock"||$==="win")&&n.clunk())},n.clunk=($=0)=>{if(!t)return;let rt=t.createStereoPanner();rt.pan.value=$,rt.connect(e);let pt=I(.22,rt),kt=t.currentTime;for(let Ft of[73,129,310,978]){let L=D(Ft,pt,Ft===73?"triangle":"sine");L.frequency.exponentialRampToValueAtTime(Ft*.43,kt+.22),L.stop(kt+.31)}pt.gain.exponentialRampToValueAtTime(1e-4,kt+.28)};function O($,rt,pt,kt=0){let Ft=t.currentTime,L=t.createStereoPanner();L.pan.value=kt,L.connect(e);let R=I(1e-4,L),G=t.createBufferSource();G.buffer=M;let Q=N($,.85,"lowpass",R);Q.frequency.exponentialRampToValueAtTime($*.18,Ft+pt),G.connect(Q),G.start(Ft,Math.random()*.32),G.stop(Ft+pt),R.gain.exponentialRampToValueAtTime(rt,Ft+.021),R.gain.exponentialRampToValueAtTime(1e-4,Ft+pt)}let z,j,ft;function Dt($,rt){y!==$&&(y=$,w=A=!1,E=T=0);let pt=$?.out,kt=$?.id===2,Ft=$?$.wind:0,L=$?.impact||0,R=$?(pt?1:.45)*Math.exp(-L*1.35):0,G=.79+.08*Math.sin(rt*.53)+.13*Math.sin(rt*1.92);function Q(K,J){K.gain.setTargetAtTime(J,rt,.092)}if(Q(d,R*(.073+.45*Ft)*G),Q(x,R*(.29+1.24*Ft**2+Math.min($?.h||0,110)*.003)),Q(m,R*(kt?.044+.037*Math.sin(rt*1.3)+Ft*.22:.007+Ft*.065)),Q(v,R*(.008+.063*Ft**2)),Q(_,pt?.046*Math.pow(.5+.5*Math.sin(rt*(2+Ft*2)),2):0),!(!$||L>=3)){if($.pulses&&$.lastPulse!==$.pulses){$.lastPulse=$.pulses;for(let K of[-.6,.6])O(5360,.55,.18+.57*$.vent,K);O(230,.67,.22)}if($.attempts&&$.lastIgnition!==$.attempts&&($.lastIgnition=$.attempts,O(1800,.6,.16),O(177,.49,.42)),ft!==$.flood&&(ft=$.flood,$.flood==="riding"&&(O(139,.91,2.4),O(2480,.36,1.7)),$.flood==="draining"&&(O(218,.86,.27),O(720,.55,2)),$.flood==="starting"&&(O(164,1,1.86),O(690,.64,1))),$.touch>=0&&!A&&(A=!0,O(157,.98,1.3),O(kt?2400:860,.44,1.53)),$.landEvent&&pt&&($.landEvent=0,O(kt?2400:440,.62,.36),O(165,.72,.24)),$.pace>E&&pt&&!$.jumpHeight&&$.move>.1&&(E=$.pace+.91,O($.inPassage?1090:kt?3540:$.id===3?2150:1380,.29,$.inPassage?.16:kt?.52:.29,Math.sin($.pace*3)*.4),O(216,.69,.32)),$.left>0&&$.left<40&&rt>T&&!L&&$.h<58){T=rt+.4+Math.max(0,$.left)*.012;for(let K of[rt,rt+.124])g.gain.setValueAtTime(.001,K),g.gain.linearRampToValueAtTime(.089,K+.025),g.gain.exponentialRampToValueAtTime(1e-4,K+.12);if($.left<16){let K=I(1e-4),J=D(874,K);K.gain.linearRampToValueAtTime(.043,rt+.009),K.gain.exponentialRampToValueAtTime(1e-4,rt+.145),J.stop(rt+.16)}}L&&!w&&(w=!0,O(3500,.8,.82),O(290,2.1,1.59))}}let Vt=[],it=[],W,Z=!1,nt=0,lt=0,dt=2;function Ct(){return it.length||(it=Vt.map(($,rt)=>rt).sort(()=>Math.random()-.5)),Vt[it.pop()]}function Et($,rt,pt){$.gain.cancelScheduledValues(pt),$.gain.setValueAtTime($.gain.value,pt),$.gain.linearRampToValueAtTime(rt,pt+dt)}function B(){if(!Vt.length||!t)return;let $=new Audio,rt=$.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";$.preload="auto",$.src=We("music/"+Ct().file+"."+rt);let pt=I(0,r),kt=t.createMediaElementSource($),Ft=W,L=t.currentTime;kt.connect(pt),W={el:$,g:pt,src:kt},$.onplaying=()=>{nt=0};let R=W;$.onerror=()=>{Yt(R),++nt<=Vt.length*2&&setTimeout(B,600)},$.onended=()=>Yt(R),Z||$.play().catch(()=>{}),Et(pt,1,L),Ft&&(Et(Ft.g,0,L),setTimeout(()=>Yt(Ft),dt*1e3+200)),lt=0}function Yt($){if(!(!$||$.dead)){$.dead=!0,$.el.pause(),$.el.removeAttribute("src"),$.el.load();try{$.src.disconnect(),$.g.disconnect()}catch{}}}async function Ut(){try{let $=await fetch(We("music/tracks.json"));if(!$.ok)return;let rt=await $.json();Vt=rt.tracks||[],n.musicCredit=rt.credit||"",B()}catch{}}function Nt(){if(!W||Z||W.dead)return;let $=W.el;$.paused&&!$.ended&&$.readyState>0&&$.play().catch(()=>{}),$.duration>dt*3&&$.currentTime>$.duration-dt&&!lt&&(lt=1,B())}let St=null;return n.update=($,rt=0)=>{if(k&&u&&!Yc($,u)&&(u=null,h=0,n.caption="",o&&(o.stop(),o=null)),performance.now()>h&&(n.caption=""),!t)return;let pt=t.currentTime,kt=$.damage?.at(-1);kt&&kt!==St&&$.t-kt.t<1&&(St=kt,O(122,1.6,.65),O(806,.48,.19),$.eva&&O(2040,.7,1.4)),Dt($.surface,pt),z!==$.engine&&(z=$.engine,z==="start"&&(O(580,.19,1.56),O(98,.49,2.8)),z==="stop"&&(O(176,.22,1.38),O(1400,.071,1.1)));let Ft=$.surface?.hatch,L=Ft>0&&Ft<1?1:Ft===1?2:0;if(L!==j&&$.surface?.out&&(O(L===1?580:142,.29,L===1?1.84:.44),n.clunk(.23)),j=L,$.entry){let G=$.entry.heat;d.gain.setTargetAtTime(G*.43,pt,.15),x.gain.setTargetAtTime(G*.66,pt,.13),v.gain.setTargetAtTime(G*.044,pt,.1)}let R=$.seal?1+Math.min(6,Math.floor($.seal*2))+($.seal>=6?1:0)+($.seal>=8?1:0):0;R!==S&&R&&(R===9?O(2350,.12,1.5):(O(R===8?125:480,.34,.3),n.clunk(R%2?.42:-.42))),S=R,e.gain.setTargetAtTime(n.muted?0:n.volume,pt,.04),s.gain.setTargetAtTime($.view===1||$.surface?$.spool*.011+Math.max(Math.abs($.thrust),$.liftPower)*.64:0,pt,.15),r.gain.setTargetAtTime(($.surface?.impact?0:$.surface?.32:1)*n.music*(n.caption?.45:1),pt,.19),l.pan.setTargetAtTime(st(rt,-1,1)*.68,pt,.06),c.getByteTimeDomainData(b),n.level=b.reduce((G,Q)=>G+Math.abs(Q-128),0)/2304,Nt()},n}function Nb(){yt("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",yt("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+We("orbit.webp")+") center/cover"}function Bb(){let n=yt("space"),t;try{t=jm(n)}catch(L){return console.error(L),Nb()}let{scene:e,camera:i}=t,s=eg(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},a=new ph(L=>{Yc(a,L)&&s.say(L,!0)});O1();let o=K1(a,s,r),c=new is(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=Rl;let l=new ns(10479100,0,2.1,2),h=new ns(16770758,0,4.1,2);e.add(l,h);let f=new is(12177385,.82);f.position.set(1,2,5),e.add(f),e.add(new Is(13162480,5327684,1.34)),o.syncSound();let p=r0(e),u=q1(),d=n0(e),m=Nc(e),x=j1(e),g=$1(e,u),_=Z1(e,u);new URLSearchParams(location.search).has("debug")&&(globalThis.__game={g:a,camera:i,model:d,station:m,sound:s,view:t}),d.loaded.catch(L=>{console.error(L);let R=yt("boot");R&&(R.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let v=new ne(new Mn(1,96,64),new rn({color:0,side:ke}));v.renderOrder=-100,v.material.colorWrite=!1,e.add(v);let M=new ae,E=new Zt(0),T=!1,y=null,A=0,w=X(-4.3,5.6,-8.1),S=[X(0,1,0).cross(w).normalize()];S.push(w.clone().normalize().cross(S[0]));function b(){if(a.entry||a.surface||a.fall||a.crossing||a.eva||!d.ready())return .025;if(!A){let R=new Cn().setFromObject(d.ship).getBoundingSphere(new Rn);A=R.radius+R.center.distanceTo(d.ship.position)}let L=i.position.distanceTo(d.ship.position)-A;if(m.visible){let R=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());L=Math.min(L,Math.hypot(Math.max(Math.hypot(R.x,R.y)-36,0),Math.max(Math.abs(R.z)-8,0)))}return st(L*.5,.025,2)}let C=new Set,I=new Map,D=0,N=0,F=0,P=!1,k=a0(a,Dt,()=>Vt("KeyL")),O=L=>Number(C.has(L)||k.down(L));function z(){k.reset(),j=-1/0,C.clear(),I.clear(),D=N=F=0,document.querySelectorAll(".held").forEach(L=>L.classList.remove("held"))}let j=-1/0,ft=!1;function Dt(){if(!a.surface&&!a.entry)return!1;let L=performance.now();return L-j<=390?(j=-1/0,ft?((a.surface||a.entry).hold=null,a.message("Altitude hold off",1.6)):R0(a),!0):(ft=(a.surface||a.entry).hold!=null,j=L,!1)}function Vt(L){if(a.dead){L==="Space"&&o.act("confirm");return}if(L==="Escape"){if(o.collapse(!0))return;o.state.panel?o.close():P?it():o.show("pause");return}if(L==="KeyM"){o.act("sound");return}if(o.state.panel){({KeyG:"map",KeyE:"copilot",KeyP:"pause",Slash:"help"})[L]===o.state.panel&&o.close();return}if(L==="Space"&&!a.aboardWalk&&(a.entry||a.surface&&!a.surface.out)&&Dt())return!0;if(L==="KeyH"&&it(),L==="KeyV"&&lt(),L==="KeyI"&&o.act("engine"),L==="KeyT"&&o.act("autopilot"),L==="KeyL"&&o.act("gear"),L==="KeyX"&&(a.entry||a.assisting||a.surface&&a.surface.phase!=="landed")){o.act("autopilot");return}if(L==="KeyB"&&(a.entry||a.surface))return;if(L==="KeyX"&&a.offerEntry&&a.inRanger&&!a.aboardWalk){o.act("land");return}if(L==="KeyX"&&a.carrier&&!yt("seatPrompt").hidden){o.act("stand");return}L==="KeyX"&&Array.from(yt("actions").querySelectorAll("button")).find(G=>G.querySelector("kbd")?.textContent==="X")?.click(),L==="KeyQ"&&yt("actions").querySelector('[data-do="scan"]')?.click(),L==="KeyC"&&o.act("view"+(a.view%(a.surface?.out?3:a.surface?6:8)+1));let R={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"copilot",KeyB:"deck",KeyG:"map",Slash:"help"}[L];R&&o.act(R)}function it(){o.collapse(),P=!P,yt("hud").hidden=P,yt("showHud").hidden=!P,P&&k.reset()}yt("showHud").onclick=it,r.toggleHud=it,addEventListener("keydown",L=>{if(!(L.target.matches("input")&&L.code!=="Escape")&&!(L.altKey||L.ctrlKey||L.metaKey)&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(L.code)&&L.preventDefault(),s.unlock(),o.syncSound(),!L.repeat)){if(L.code.startsWith("Shift")&&a.view===3){let R=performance.now();a.freeGear=R-(a.shiftAt||0)<350?Math.min((a.freeGear||1)+1,4):a.freeGear||1,a.shiftAt=R,a.freeGear>1&&a.message("Free cam boost \xD7 "+10**(a.freeGear-1),1.5)}Vt(L.code)||o.state.panel||C.add(L.code)}}),addEventListener("keyup",L=>C.delete(L.code)),addEventListener("blur",z),addEventListener("orientationchange",z),document.addEventListener("visibilitychange",()=>{z(),document.hidden?s.pause(!0):s.pause(!1)});for(let L of["pointerdown","pointerup","touchend","click"])addEventListener(L,()=>{s.unlock(),s.initialized||(o.syncSound(),s.initialized=!0)},{capture:!0});function W(){let[L,R]=I.values();return Math.hypot(L.x-R.x,L.y-R.y)}n.oncontextmenu=L=>L.preventDefault();let Z=null,nt=N0(a,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:P,panel:o.state.panel,id:o.state.id,humor:o.state.humor,honesty:o.state.honesty}),write:L=>{["economy","adaptive","ultra"].includes(L.profile)&&(r.profile=L.profile,t.profile(L.profile)),L.sense!=null&&(r.sense=L.sense);for(let R of["volume","music","muted"])L[R]!=null&&(s[R]=L[R]);for(let R of["id","humor","honesty"])L[R]!=null&&(o.state[R]=L[R]);o.syncSound(),L.hide&&it(),L.panel&&["damage","settings","credits","pause","map","help","copilot","mounts","deck","end"].includes(L.panel)&&o.show(L.panel)}});function lt(){a.view===1&&!a.walk&&(Z={yaw:0,pitch:0})}n.ondblclick=lt,yt("centerHead").onclick=lt,n.onpointerdown=L=>{if(o.state.panel){o.close();return}n.setPointerCapture(L.pointerId),I.set(L.pointerId,{x:L.clientX,y:L.clientY,origin:[L.clientX,L.clientY],look:L.button===2,t:performance.now()}),I.size===2&&(F=W())},n.onpointermove=L=>{let R=I.get(L.pointerId);if(!R)return;let G=L.clientX-R.x,Q=L.clientY-R.y;if(R.x=L.clientX,R.y=L.clientY,a.sol&&a.scope>=0){a.scopeTurn=(a.scopeTurn||0)-G/850;return}if(I.size===1)if(a.view===1&&!a.walk){let K=.0046*r.sense/100;Z??={yaw:a.yaw,pitch:a.pitch},Z.yaw=st(Z.yaw-G*K,-2.14,2.14),Z.pitch=st(Z.pitch-Q*K,-1.23,1.31)}else D+=G,N+=Q},n.onpointerup=L=>{let R=I.get(L.pointerId);if(!R||!a.inRanger||a.view!==1||!a.walk||performance.now()-R.t>290)return;let G=new Oa;G.setFromCamera(new Xt(R.x/innerWidth*2-1,-R.y/innerHeight*2+1),i),G.intersectObject(g.bot,!0).length&&o.act("copilot")},n.onlostpointercapture=L=>{I.delete(L.pointerId),I.size<2&&(F=0)};function dt(L){let R=k.axes(),G=O("KeyW")-O("KeyS"),Q=O("KeyD")-O("KeyA");I.size===2&&!k.enabled.matches&&(G=st((W()-F)/64,-1,1));let K=a.walk||a.view===3?1.6:1,J=O("ArrowUp")-O("ArrowDown"),Rt=O("ArrowLeft")-O("ArrowRight");R&&(G=st(G+R.drive,-1,1),Q=st(Q+R.side,-1,1),J+=R.x,Rt+=R.y);let mt=a.view===1&&!a.walk;if(!mt)Z=null;else if(Z){let vt=1-Math.exp(-13*L);a.yaw+=(Z.yaw-a.yaw)*vt,a.pitch+=(Z.pitch-a.pitch)*vt,Math.hypot(a.yaw-Z.yaw,a.pitch-Z.pitch)<15e-5&&(a.yaw=Z.yaw,a.pitch=Z.pitch,Z=null)}if(I.size===1&&!a.walk&&a.view!==3&&!mt){let vt=I.values().next().value,ut=r.sense*.01;vt.origin||(vt.origin=[vt.x,vt.y]),J-=st((vt.y-vt.origin[1])*ut/72,-1,1),Rt-=st((vt.x-vt.origin[0])*ut/72,-1,1)}if((mt||a.walk||a.view===3)&&(D||N)){let vt=.0038*r.sense/100;if((a.surface||a.entry)&&a.view===3){let ut=a.surface||a;ut.orbitYaw-=D*vt,ut.orbitPitch=st(ut.orbitPitch+N*vt,-1.25,1.35)}else a.walk?(a.yaw-=D*vt,a.pitch=st(a.pitch-N*vt,-1.23,1.23)):a.freeQ.multiply(Ye(-N*vt,-D*vt,0))}D=N=0;let Tt=(a.surface&&!a.surface.out||a.entry||a.liftAxis)&&!a.walk&&!a.aboardWalk;return{vtol:!!Tt&&!!O("Space"),precision:O("KeyZ")||R?.precision,strafe:st(O("KeyK")-O("KeyJ")+(R?.strafe||0),-1,1),lift:st(O("KeyU")-O("KeyN")+(R?.lift||0),-1,1),x:st(J,-1,1)*K,y:st(Rt,-1,1)*K,z:a.view===3?0:-Q,drive:G,boost:O("ShiftLeft")||O("ShiftRight"),brake:O(Tt?"KeyB":"Space"),side:Q}}let Ct=k0(),Et=-.058,B,Yt=!1,Ut=new qt;function Nt(L){B??=Y0(t,d,g,Ct),B.prepare(L)}function St(L){if(a.surface){d.ready()&&yt("boot")&&yt("boot").remove(),t.surfaceSize(!0),Yt||(Nt(a.surface.id),Yt=!0,t.suspend(),_.release(a),e.remove(m),m.traverse(ct=>{ct.geometry?.dispose(),ct.isSprite&&ct.material.dispose()}),m=null),!m&&a.surface.phase==="up"&&a.surface.h>600&&(m=Nc(e)),(a.view===1||a.surface.out)&&u.update(a),B(a,s,L),Kf(a,i,s);return}Yt&&(Yt=!1,t.surfaceSize(!1),B.release()),m||(m=Nc(e)),a.entry&&!a.entry.departing&&a.entry.alt<5100?Nt(a.entry.id):B&&(!a.entry||a.entry.alt>6800)&&B.release(),m.userData.actuate(a),d.ship.position.copy(a.pos).multiplyScalar($t),d.ship.quaternion.copy(a.q),d.ship.visible=a.view!==1,m.visible=(a.sol===a.stationSol||a.carrier)&&!(a.view===1&&a.linked),m.position.copy(a.body[1]).multiplyScalar($t),m.quaternion.copy(a.stationQ),(a.carrier||a.docked)&&(a.carrier&&m.position.copy(a.pos).multiplyScalar($t),d.ship.position.copy(m.position).add(X(0,0,15).applyQuaternion(a.mount)),d.ship.quaternion.copy(a.stationQ).multiply(Ye(0,Math.PI,0))),g.update(a,s,L);let R=a.view===3;R&&!a.fromCam&&y&&!a.surface&&!a.entry&&a.freePos.add(d.ship.position).sub(y),y=(y||X()).copy(d.ship.position),R&&a.fromCam&&(!a.surface&&!a.entry?(a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)):a.freeMoved=!0,a.fromCam=!1),i.quaternion.copy(a.q);let G=Math.max(1,.74/i.aspect);if((!a.carrier||a.view!==2)&&(T=!1),a.view===8)U0(i,d.ship);else if(a.view===7)F0(i,a,m,d.ship);else if(a.view>=4)Zc(i,a,a.carrier?m:d.ship);else if(a.view===2){let ct=(k.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(a.t*.5)*.077-3.1*a.liftPower;if(a.carrier){T||(M.copy(a.q),T=!0);let Pt=X(0,0,-1).applyQuaternion(M),H=X(0,0,-1).applyQuaternion(a.q);M.premultiply(new ae().setFromUnitVectors(Pt,H)).normalize(),i.quaternion.copy(M).multiply(Ye(-.08*a.fall,.081*a.fall,0)),i.position.copy(X(0,10*G,(106+a.fall*6)*G).applyQuaternion(i.quaternion)).add(m.position)}else if(a.fall)i.quaternion.multiply(Ye(-.11-.032*a.fall,.14+.102*a.fall,0)),i.position.copy(X(0,0,(34+a.fall*8)*G).applyQuaternion(i.quaternion)).add(d.ship.position);else{let Pt=X(0,0,-1).applyQuaternion(a.q).dot(a.dockAxis),ot=(!a.entry&&!a.manualEntry&&a.sol===a.stationSol?a.auto?.legs?It.smoothstep(190-a.range,0,70):It.smoothstep(125-a.range,0,52):0)*(a.auto?.legs||a.docked?1:It.smoothstep(Pt,-.6,.7)),gt=It.smoothstep(54-a.range,0,37)*ot;if(i.quaternion.slerp(a.mount,ot),i.position.copy(X(0,ct*G,31.2).applyQuaternion(i.quaternion)).add(d.ship.position),gt){let _t=It.smoothstep(18-a.range,0,2.4)*(a.docked?1-It.smoothstep(a.t-a.securedAt,1,7):1);i.quaternion.multiply(Ye(-.18*gt,(-1.03-.36*_t)*gt,0)),i.position.copy(X(0,ct*G*(1-gt),(31.2-26.2*_t)*G).applyQuaternion(i.quaternion)).add(d.ship.position).addScaledVector(a.dockAxis,-(6+2.98*_t)*gt)}}}else if(R&&a.entry){let ct=X(0,0,26).applyEuler(new le(-a.orbitPitch,a.orbitYaw,0,"YXZ")).applyQuaternion(a.q);i.position.copy(d.ship.position).add(ct),i.quaternion.setFromRotationMatrix(new qt().lookAt(ct,X(),X(0,1,0).applyQuaternion(a.q))),a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)}else if(R){i.position.copy(a.freePos),i.quaternion.copy(a.freeQ);let ct=i.position.clone().sub(d.ship.position);a.freeMoved===!1||ct.length()<9.2&&i.position.copy(d.ship.position).add(ct.setLength(9.2));let Pt=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());m.visible&&Math.abs(Pt.z)<7&&Math.hypot(Pt.x,Pt.y)<35&&(Pt.z=Math.sign(Pt.z||1)*7,i.position.copy(m.position).add(Pt.applyQuaternion(m.quaternion)))}else{let ct=a.inRanger?d.ship:m;if(i.quaternion.copy(ct.quaternion),g.eye(i.position,a),i.position.y+=of(a.inRanger),a.linked&&a.walk){let Pt=a.inRanger?15-a.walkPos.z:a.walkPos.z,H=It.smoothstep(Pt,1.81,3.07)*(1-It.smoothstep(Pt,6.81,8.19));i.position.y=It.lerp(i.position.y,0,H)}i.position.applyQuaternion(ct.quaternion).add(ct.position),i.quaternion.multiply(Ye(a.walk?a.pitch:a.pitch-$f,a.yaw,0))}let Q=a.view===1;c.castShadow=r.profile==="ultra"||Q&&!t.slow&&r.profile!=="economy";let K=Q?3.86:a.carrier?40:12,J=r.profile==="ultra"?2048:1024;t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==J&&(c.shadow.mapSize.set(J,J),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==K&&(Object.assign(c.shadow.camera,{left:-K,right:K,top:K,bottom:-K,far:K*5+10}),c.shadow.camera.updateProjectionMatrix());let Rt=(Q?i.position:a.carrier?m.position:d.ship.position).clone(),mt=2*K/J;for(let ct of S){let Pt=Rt.dot(ct);Rt.addScaledVector(ct,Math.round(Pt/mt)*mt-Pt)}if(c.target.position.copy(Rt),c.position.copy(Rt).addScaledVector(w,Q?1:K*.2),c.intensity=Q?3.14:4.7,l.intensity=Q?.084:0,h.intensity=Q?.78:a.view===8?3.7:0,a.view===8&&h.position.copy(i.position).add(X(-1.6,2,-1.7).applyQuaternion(d.ship.quaternion)),Q&&(l.position.copy(X(a.inRanger?-.86:0,1.083+of(a.inRanger),a.inRanger?-.326:-27.38).applyQuaternion(a.inRanger?d.ship.quaternion:m.quaternion)).add(a.inRanger?d.ship.position:m.position),h.position.copy(i.position).add(X(.29,.674,.25).applyQuaternion(a.q))),a.entry){let ct=a.entry.heat;i.rotateX(.007*Math.sin(a.t*18)*ct),i.rotateZ(.012*Math.cos(a.t*15)*ct)}let Tt=b();Math.abs(i.near-Tt)>1e-4&&(i.near=Tt,i.updateProjectionMatrix()),i.updateMatrixWorld(),Et+=(-.057+a.omega.y*.44-Et)*(1-Math.exp(-L*3.1));let vt=a.docked||a.carrier?0:It.smoothstep(a.range,50,100);a.view>=4?d.body.rotation.set(0,0,0):d.body.rotation.set(vt*(-.023+a.omega.x*.22),0,vt*Et),d.update(a.t,Oc(a),a.carrier||a.docked||a.seal||a.fall||a.eva?null:a.omega,1,null,null,a.translation,a.carrier||a.docked||a.seal?0:a.range-15,a.liftPower,a.precision),Q&&u.update(a),_(a),p(a,d.ship,m,i,d.ready());{let ct=a.fall>0&&a.lam>1.0005;if(ct){let Pt=Math.min(a.lam,60),H=1/Math.sqrt(Pt),ot=a.pos.clone().normalize(),gt=a.view===1?i.position:a.carrier?m.position:d.ship.position,_t=Pt-H,ht=[[H+_t*ot.x*ot.x,_t*ot.x*ot.y,_t*ot.x*ot.z],[_t*ot.y*ot.x,H+_t*ot.y*ot.y,_t*ot.y*ot.z],[_t*ot.z*ot.x,_t*ot.z*ot.y,H+_t*ot.z*ot.z]],at=ht.map(Bt=>Bt[0]*gt.x+Bt[1]*gt.y+Bt[2]*gt.z);Ut.set(ht[0][0],ht[0][1],ht[0][2],gt.x-at[0],ht[1][0],ht[1][1],ht[1][2],gt.y-at[1],ht[2][0],ht[2][1],ht[2][2],gt.z-at[2],0,0,0,1)}for(let Pt of[m,d.ship,g.room])ct?(Pt.matrixAutoUpdate=!1,Pt.updateMatrix(),Pt.matrix.premultiply(Ut),Pt.matrixWorldNeedsUpdate=!0):Pt.matrixAutoUpdate||(Pt.matrixAutoUpdate=!0,Pt.matrixWorldNeedsUpdate=!0)}let[ut,bt,Jt,Wt]=a.sky(i.quaternion,R?a.freePos.clone().divideScalar($t):a.pos);x(a,i),Ct(e,i,a),a.sol&&(ut=110,Wt.copy(i.quaternion),a.scope>=0&&(d.ship.visible=!1,m.visible=!1)),v.visible=!a.sol&&!a.fall,v.material.colorWrite=a.r<Le(a.spin)+.36,v.scale.setScalar($t*Le(a.spin)),a.fall?(m.visible=a.carrier,c.intensity*=Math.exp(-a.fall*.25),e.background=E,t.renderer.setRenderTarget(null),t.renderer.clear(),t.renderer.render(e,i),e.background=null):t.render(a.t,ut,bt,Jt,Wt,a.sol?1:It.smoothstep(ut-Le(bt),0,1.5),!1,a.sol),n.style.opacity=String(1-It.smoothstep(a.spag,.97,1));for(let ct of n.parentNode.querySelectorAll("canvas[data-ready]"))ct!==n&&(ct.style.visibility=a.fall?"hidden":"");Kf(a,i,s),d.ready()&&t.ready()&&yt("boot")&&yt("boot").remove()}let $=0,rt=.017,pt=0,kt=.95;function Ft(L){let R=$?(L-$)/1e3:0,G=Math.min(.4,R);$=L,k.sync();let Q=!!yt("boot")||o.state.panel&&o.state.panel!=="location";if(Q)z(),o.poll(),yt("boot")&&($=0);else{let K=dt(G),J=(K.x||K.y||K.z||K.drive||K.brake||K.lift||K.strafe)&&!a.walk&&!a.aboardWalk&&a.view!==3;if(a.auto&&!J){let Tt=a.auto.type==="dive"?1:a.warp;(a.auto.curve||a.auto.legs||a.auto.type==="tour")&&R>G&&a.sleep((R-G)*Tt),K.crewRate=1/Tt,G*=Tt}let Rt=Math.ceil(G*60),mt=a.walk;for(let Tt=0;Tt<Rt;Tt++)a.step(G/Rt,K),mt&&!a.walk&&(mt=!1,z(),K={crewRate:K.crewRate});Rt&&k.consume(),a.dead&&o.state.panel!=="end"&&o.show("end")}G=Math.min(.4,R),nt(),s.update(a,a.walk?Math.sin(a.yaw)*.4:0),(!Q||r.refresh||yt("boot"))&&(St(G),r.refresh=!1),!Q&&!t.slow&&(rt+=.06*(G-rt),L-pt>1600&&(pt=L,kt=st(kt+(rt>.025?-.09:rt<.018?.06:0),.48,1),t.quality(kt))),requestAnimationFrame(Ft)}document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",L=>{L.preventDefault(),o.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(Ft)}Bb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
