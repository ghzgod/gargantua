(()=>{var vt={version:"5.28",time:1797129790693};var vd=0,qh=1,_d=2;var Xh=1,yl=2,li=3,Ri=0,Qe=1,ze=2,Li=0,ys=1,Rs=2,Yh=3,Zh=4,Md=5,Zi=100,bd=101,wd=102,Sd=103,Td=104,Ad=200,Ed=201,Cd=202,Rd=203,Xo=204,Yo=205,Pd=206,Id=207,Ld=208,Dd=209,Fd=210,Ud=211,kd=212,zd=213,Nd=214,vl=0,_l=1,Ml=2,vs=3,bl=4,wl=5,Sl=6,Tl=7,Al=0,Bd=1,Od=2,Di=0,Vd=1,Gd=2,Hd=3,Wd=4,qd=5,Xd=6,Yd=7,Uh="attached",Zd="detached",$h=300,Ps=301,Is=302,El=303,Cl=304,Ua=306,sn=1e3,Yi=1001,Zo=1002,Mn=1003,$d=1004;var ka=1005;var Ge=1006,Rl=1007;var ci=1008;var Jn=1009,jh=1010,Qh=1011,Or=1012,Pl=1013,ns=1014,Gn=1015,is=1016,Il=1017,Ll=1018,Vr=1020,Jh=35902,Kh=35899,tu=1021,eu=1022,yn=1023,Er=1026,Gr=1027,hi=1028,Dl=1029,Ls=1030,Fl=1031;var Ul=1033,za=33776,Na=33777,Ba=33778,Oa=33779,kl=35840,zl=35841,Nl=35842,Bl=35843,Ol=36196,Vl=37492,Gl=37496,Hl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,Zl=37813,$l=37814,jl=37815,Ql=37816,Jl=37817,Kl=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,lc=36285,cc=36286;var xa=2300,$o=2301,Wo=2302,kh=2400,zh=2401,Nh=2402;var jd=3200,Qd=3201;var hc=0,Jd=1,Fi="",Ve="srgb",_s="srgb-linear",ya="linear",Te="srgb";var xs=7680;var Bh=519,Kd=512,tp=513,ep=514,nu=515,np=516,ip=517,sp=518,rp=519,jo=35044,iu=35048;var Va="300 es",jn=2e3,va=2001;var Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,ma=Math.PI/180,Cr=180/Math.PI;function ai(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function su(n,t){return(n%t+t)%t}function wg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Sg(n,t,e){return n!==t?(e-n)/(t-n):0}function ga(n,t,e){return(1-e)*n+e*t}function Tg(n,t,e,i){return ga(n,t,1-Math.exp(-e*i))}function Ag(n,t=1){return t-Math.abs(su(n,t*2)-t)}function Eg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pg(n,t){return n+Math.random()*(t-n)}function Ig(n){return n*(.5-Math.random())}function Lg(n){n!==void 0&&(Nf=n);let t=Nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(n){return n*ma}function Fg(n){return n*Cr}function Ug(n){return(n&n-1)===0&&n!==0}function kg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ng(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),p=a((t-i)/2),u=r((i-t)/2),d=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*d,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*d,o*l);break;case"ZYZ":n.set(c*d,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:ma,RAD2DEG:Cr,generateUUID:ai,clamp:ue,euclideanModulo:su,mapLinear:wg,inverseLerp:Sg,lerp:ga,damp:Tg,pingpong:Ag,smoothstep:Eg,smootherstep:Cg,randInt:Rg,randFloat:Pg,randFloatSpread:Ig,seededRandom:Lg,degToRad:Dg,radToDeg:Fg,isPowerOfTwo:Ug,ceilPowerOfTwo:kg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Ng,normalize:Se,denormalize:$n},Yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=d,t[e+3]=m;return}if(f!==m||c!==p||l!==u||h!==d){let x=1-o,g=c*p+l*u+h*d+f*m,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,g*_);x=Math.sin(x*S)/E,o=Math.sin(o*S)/E}let M=o*_;if(c=c*x+p*M,l=l*x+u*M,h=h*x+d*M,f=f*x+m*M,x===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+c*u-l*p,t[e+1]=c*d+h*p+l*f-o*u,t[e+2]=l*d+h*u+o*p-c*f,t[e+3]=h*d-o*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),p=c(i/2),u=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"YZX":this._x=p*h*f+l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f-p*u*d;break;case"XZY":this._x=p*h*f-l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f+p*u*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new V,Bf=new he,ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],_=s[1],v=s[4],M=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*m+o*_+c*E,r[3]=a*x+o*v+c*S,r[6]=a*g+o*M+c*y,r[1]=l*m+h*_+f*E,r[4]=l*x+h*v+f*S,r[7]=l*g+h*M+f*y,r[2]=p*m+u*_+d*E,r[5]=p*x+u*v+d*S,r[8]=p*g+u*M+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oh.makeScale(t,e)),this}rotate(t){return this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new ne;function ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=Rr("canvas");return n.style.display="block",n}var Of={};function Pr(n){n in Of||(Of[n]=!0,console.warn(n))}function op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let n={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_s]:{primaries:t,whitePoint:i,transfer:ya,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var _e=Bg();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Rr("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Og=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vg=0,ch=new V,hn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Ge,a=ci,o=yn,c=Jn,l=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ai(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=$h;hn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],d=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(u+1)/2,E=(g+1)/2,S=(h+p)/4,y=(f+m)/4,A=(d+x)/4;return v>M&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=y/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-d)*(x-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(x-d)/_,this.y=(f-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new hn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_a=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),vo.subVectors(this.max,ra),cr.subVectors(t.a,ra),hr.subVectors(t.b,ra),ur.subVectors(t.c,ra),Vi.subVectors(hr,cr),Gi.subVectors(ur,hr),ds.subVectors(cr,ur);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!hh(e,cr,hr,ur,vo)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,cr,hr,ur,vo))?!1:(_o.crossVectors(Vi,Gi),e=[_o.x,_o.y,_o.z],hh(e,cr,hr,ur,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new V,new V,new V,new V,new V,new V,new V,new V],Xn=new V,yo=new Rn,cr=new V,hr=new V,ur=new V,Vi=new V,Gi=new V,ds=new V,ra=new V,vo=new V,_o=new V,ps=new V;function hh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Gg=new Rn,aa=new V,uh=new V,Pn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(uh)),this.expandByPoint(aa.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wi=new V,fh=new V,Mo=new V,Hi=new V,dh=new V,bo=new V,ph=new V,Ms=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=Hi.dot(this.direction),c=-Hi.dot(Mo),l=Hi.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*c-o,p=a*o-c,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=d?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fh).addScaledVector(Mo,p),u}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){dh.subVectors(e,t),bo.subVectors(i,t),ph.crossVectors(dh,bo);let a=this.direction.dot(ph),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,t);let c=o*this.direction.dot(bo.crossVectors(Hi,bo));if(c<0)return null;let l=o*this.direction.dot(dh.cross(Hi));if(l<0||c+l>a)return null;let h=-o*Hi.dot(ph);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+d*l,e[5]=p-m*l,e[9]=-o*c,e[2]=m-p*l,e[6]=d+u*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p+m*o,e[4]=d*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=m+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p-m*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=d*l-u,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=u*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hg,t,Wg)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(i,En),Wi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(i,En)),Wi.normalize(),wo.crossVectors(En,Wi),s[0]=Wi.x,s[4]=wo.x,s[8]=En.x,s[1]=Wi.y,s[5]=wo.y,s[9]=En.y,s[2]=Wi.z,s[6]=wo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],_=i[3],v=i[7],M=i[11],E=i[15],S=s[0],y=s[4],A=s[8],T=s[12],w=s[1],b=s[5],C=s[9],I=s[13],L=s[2],N=s[6],D=s[10],R=s[14],k=s[3],O=s[7],z=s[11],J=s[15];return r[0]=a*S+o*w+c*L+l*k,r[4]=a*y+o*b+c*N+l*O,r[8]=a*A+o*C+c*D+l*z,r[12]=a*T+o*I+c*R+l*J,r[1]=h*S+f*w+p*L+u*k,r[5]=h*y+f*b+p*N+u*O,r[9]=h*A+f*C+p*D+u*z,r[13]=h*T+f*I+p*R+u*J,r[2]=d*S+m*w+x*L+g*k,r[6]=d*y+m*b+x*N+g*O,r[10]=d*A+m*C+x*D+g*z,r[14]=d*T+m*I+x*R+g*J,r[3]=_*S+v*w+M*L+E*k,r[7]=_*y+v*b+M*N+E*O,r[11]=_*A+v*C+M*D+E*z,r[15]=_*T+v*I+M*R+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15];return d*(+r*c*f-s*l*f-r*o*p+i*l*p+s*o*u-i*c*u)+m*(+e*c*u-e*l*p+r*a*p-s*a*u+s*l*h-r*c*h)+x*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+g*(-s*o*h-e*c*f+e*o*p+s*a*f-i*a*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],_=f*x*l-m*p*l+m*c*u-o*x*u-f*c*g+o*p*g,v=d*p*l-h*x*l-d*c*u+a*x*u+h*c*g-a*p*g,M=h*m*l-d*f*l+d*o*u-a*m*u-h*o*g+a*f*g,E=d*f*c-h*m*c-d*o*p+a*m*p+h*o*x-a*f*x,S=e*_+i*v+s*M+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/S;return t[0]=_*y,t[1]=(m*p*r-f*x*r-m*s*u+i*x*u+f*s*g-i*p*g)*y,t[2]=(o*x*r-m*c*r+m*s*l-i*x*l-o*s*g+i*c*g)*y,t[3]=(f*c*r-o*p*r-f*s*l+i*p*l+o*s*u-i*c*u)*y,t[4]=v*y,t[5]=(h*x*r-d*p*r+d*s*u-e*x*u-h*s*g+e*p*g)*y,t[6]=(d*c*r-a*x*r-d*s*l+e*x*l+a*s*g-e*c*g)*y,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*u+e*c*u)*y,t[8]=M*y,t[9]=(d*f*r-h*m*r-d*i*u+e*m*u+h*i*g-e*f*g)*y,t[10]=(a*m*r-d*o*r+d*i*l-e*m*l-a*i*g+e*o*g)*y,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*y,t[12]=E*y,t[13]=(h*m*s-d*f*s+d*i*p-e*m*p-h*i*x+e*f*x)*y,t[14]=(d*o*s-a*m*s-d*i*c+e*m*c+a*i*x-e*o*x)*y,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*p+e*o*p)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,_=c*l,v=c*h,M=c*f,E=i.x,S=i.y,y=i.z;return s[0]=(1-(m+g))*E,s[1]=(u+M)*E,s[2]=(d-v)*E,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(p+g))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(d+v)*y,s[9]=(x-_)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),o=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let l=1/r,h=1/a,f=1/o;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===jn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===va)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===jn)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===va)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new V,Yn=new qt,Hg=new V(0,0,0),Wg=new V(1,1,1),Wi=new V,wo=new V,En=new V,Hf=new qt,Wf=new he,le=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};le.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qg=0,qf=new V,dr=new he,Si=new qt,So=new V,oa=new V,Xg=new V,Yg=new he,Xf=new V(1,0,0),Yf=new V(0,1,0),Zf=new V(0,0,1),$f={type:"added"},Zg={type:"removed"},pr={type:"childadded",child:null},mh={type:"childremoved",child:null},We=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new le,i=new he,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new ne}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(oa,So,this.up):Si.lookAt(So,oa,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Si),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($f),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($f),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,Xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};We.DEFAULT_UP=new V(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new V,Ti=new V,gh=new V,Ai=new V,mr=new V,gr=new V,jf=new V,xh=new V,yh=new V,vh=new V,_h=new me,Mh=new me,bh=new me,Ei=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Ti.subVectors(i,e),gh.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ti),c=Zn.dot(gh),l=Ti.dot(Ti),h=Ti.dot(gh),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*c-o*h)*p,d=(a*h-o*c)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return _h.setScalar(0),Mh.setScalar(0),bh.setScalar(0),_h.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Ti.subVectors(t,e),Zn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,i),gr.subVectors(r,i),xh.subVectors(t,i);let c=mr.dot(xh),l=gr.dot(xh);if(c<=0&&l<=0)return e.copy(i);yh.subVectors(t,s);let h=mr.dot(yh),f=gr.dot(yh);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(mr,a);vh.subVectors(t,r);let u=mr.dot(vh),d=gr.dot(vh);if(d>=0&&u<=d)return e.copy(r);let m=u*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(gr,o);let x=h*d-u*f;if(x<=0&&f-h>=0&&u-d>=0)return jf.subVectors(r,s),o=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(jf,o);let g=1/(x+m+p);return a=m*g,o=p*g,e.copy(i).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},To={h:0,s:0,l:0};function wh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=su(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=lp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return _e.workingToColorSpace(ln.copy(this),t),Math.round(ue(ln.r*255,0,255))*65536+Math.round(ue(ln.g*255,0,255))*256+Math.round(ue(ln.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ve){_e.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(To);let i=ga(qi.h,To.h,e),s=ga(qi.s,To.s,e),r=ga(qi.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new jt;jt.NAMES=lp;var $g=0,Qn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=ys,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Yo,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xo&&(i.blendSrc=this.blendSrc),this.blendDst!==Yo&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new V,Ao=new Yt,jg=0,Le=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jo,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}};var bs=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ma=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qg=0,Bn=new qt,Sh=new We,xr=new V,Cn=new Rn,la=new Rn,nn=new V,be=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?Ma:bs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Cn.min,la.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,la.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(la.min),Cn.expandByPoint(la.max))}Cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(t,l),nn.add(xr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new V,c[A]=new V;let l=new V,h=new V,f=new V,p=new Yt,u=new Yt,d=new Yt,m=new V,x=new V;function g(A,T,w){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),p.fromBufferAttribute(r,A),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,w),h.sub(l),f.sub(l),u.sub(p),d.sub(p);let b=1/(u.x*d.y-d.x*u.y);isFinite(b)&&(m.copy(h).multiplyScalar(d.y).addScaledVector(f,-u.y).multiplyScalar(b),x.copy(f).multiplyScalar(u.x).addScaledVector(h,-d.x).multiplyScalar(b),o[A].add(m),o[T].add(m),o[w].add(m),c[A].add(x),c[T].add(x),c[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let w=_[A],b=w.start,C=w.count;for(let I=b,L=b+C;I<L;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new V,M=new V,E=new V,S=new V;function y(A){E.fromBufferAttribute(s,A),S.copy(E);let T=o[A];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),M.crossVectors(S,T);let b=M.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,b)}for(let A=0,T=_.length;A<T;++A){let w=_[A],b=w.start,C=w.count;for(let I=b,L=b+C;I<L;I+=3)y(t.getX(I+0)),y(t.getX(I+1)),y(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,d),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,p=new l.constructor(c.length*h),u=0,d=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*h;for(let g=0;g<h;g++)p[d++]=l[u++]}return new Le(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new qt,ms=new Ms,Eo=new Pn,Jf=new V,Co=new V,Ro=new V,Po=new V,Th=new V,Io=new V,Kf=new V,Lo=new V,ie=class extends We{constructor(t=new be,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Th.fromBufferAttribute(f,t),a?Io.addScaledVector(Th,h):Io.addScaledVector(Th.sub(e),h))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Eo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Eo,Jf)===null||ms.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,E=v;M<E;M+=3){let S=o.getX(M),y=o.getX(M+1),A=o.getX(M+2);s=Do(this,g,t,i,l,h,f,S,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=Do(this,a,t,i,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let M=_,E=v;M<E;M+=3){let S=M,y=M+1,A=M+2;s=Do(this,g,t,i,l,h,f,S,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=x,v=x+1,M=x+2;s=Do(this,a,t,i,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Jg(n,t,e,i,s,r,a,o){let c;if(t.side===Qe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ri,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Co),n.getVertexPosition(c,Ro),n.getVertexPosition(l,Po);let h=Jg(n,t,e,i,Co,Ro,Po,Kf);if(h){let f=new V;Ei.getBarycoord(Kf,Co,Ro,Po,f),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,c,l,f,new Yt)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,c,l,f,new Yt)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,c,l,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new V,materialIndex:0};Ei.getNormal(Co,Ro,Po,p.normal),h.face=p,h.barycoord=f}return h}var un=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function d(m,x,g,_,v,M,E,S,y,A,T){let w=M/y,b=E/A,C=M/2,I=E/2,L=S/2,N=y+1,D=A+1,R=0,k=0,O=new V;for(let z=0;z<D;z++){let J=z*b-I;for(let ut=0;ut<N;ut++){let It=ut*w-C;O[m]=It*_,O[x]=J*v,O[g]=L,l.push(O.x,O.y,O.z),O[m]=0,O[x]=0,O[g]=S>0?1:-1,h.push(O.x,O.y,O.z),f.push(ut/y),f.push(1-z/A),R+=1}}for(let z=0;z<A;z++)for(let J=0;J<y;J++){let ut=p+J+N*z,It=p+J+N*(z+1),Vt=p+(J+1)+N*(z+1),st=p+(J+1)+N*z;c.push(ut,It,st),c.push(It,Vt,st),k+=6}o.addGroup(u,k,T),u+=k,p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=Ds(n[e]);for(let s in i)t[s]=i[s]}return t}function Kg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var cp={clone:Ds,merge:pn},t1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t1,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ba=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new V,td=new Yt,ed=new Yt,rn=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ma*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yr=-90,vr=1,tl=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(yr,vr,t,e);s.layers=this.layers,this.add(s);let r=new rn(yr,vr,t,e);r.layers=this.layers,this.add(r);let a=new rn(yr,vr,t,e);a.layers=this.layers,this.add(a);let o=new rn(yr,vr,t,e);o.layers=this.layers,this.add(o);let c=new rn(yr,vr,t,e);c.layers=this.layers,this.add(c);let l=new rn(yr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},wa=class extends hn{constructor(t=[],e=Ps,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Li});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Ge),new tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},cn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},n1={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;l.inputState.pinching&&p>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ws=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new le,this.environmentIntensity=1,this.environmentRotation=new le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ss=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new V,$i=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fr=class extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,ca=new V,Mr=new V,br=new V,wr=new Yt,ha=new Yt,hp=new qt,Fo=new V,ua=new V,Uo=new V,nd=new Yt,Ah=new Yt,id=new Yt,Sa=class extends We{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ss(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new $i(i,3,0,!1)),_r.setAttribute("uv",new $i(i,2,3,!1))}this.geometry=_r,this.material=t,this.center=new Yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ko(Fo.set(-.5,-.5,0),br,a,Mr,s,r),ko(ua.set(.5,-.5,0),br,a,Mr,s,r),ko(Uo.set(.5,.5,0),br,a,Mr,s,r),nd.set(0,0),Ah.set(1,0),id.set(1,1);let o=t.ray.intersectTriangle(Fo,ua,Uo,!1,ca);if(o===null&&(ko(ua.set(-.5,.5,0),br,a,Mr,s,r),Ah.set(0,1),o=t.ray.intersectTriangle(Fo,Uo,ua,!1,ca),o===null))return;let c=t.ray.origin.distanceTo(ca);c<t.near||c>t.far||e.push({distance:c,point:ca.clone(),uv:Ei.getInterpolation(ca,Fo,ua,Uo,nd,Ah,id,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(n,t,e,i,s,r){wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ha.x=r*wr.x-s*wr.y,ha.y=s*wr.x+r*wr.y):ha.copy(wr),n.copy(t),n.x+=ha.x,n.y+=ha.y,n.applyMatrix4(hp)}var sd=new V,rd=new me,ad=new me,i1=new V,od=new qt,zo=new V,Eh=new Pn,ld=new qt,Ch=new Ms,Ta=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingSphere.expandByPoint(zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),t.ray.intersectsSphere(Eh)!==!1&&(ld.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(ld),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ch)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;rd.fromBufferAttribute(s.attributes.skinIndex,t),ad.fromBufferAttribute(s.attributes.skinWeight,t),sd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=ad.getComponent(r);if(a!==0){let o=rd.getComponent(r);od.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(i1.copy(sd).applyMatrix4(od),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ur=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},fn=class extends hn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Mn,h=Mn,f,p){super(null,a,o,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=new qt,s1=new qt,Aa=class n{constructor(t=[],e=[]){this.uuid=ai(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:s1;cd.multiplyMatrices(o,e[r]),cd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new fn(e,t,t,yn,Gn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ur),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},kr=class extends Le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new qt,hd=new qt,No=[],ud=new Rn,r1=new qt,fa=new ie,da=new Pn,Ts=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),ud.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),da.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),hd.multiplyMatrices(i,Sr),fa.matrixWorld=hd,fa.raycast(t,No);for(let a=0,o=No.length;a<o;a++){let c=No[a];c.instanceId=r,c.object=this,e.push(c)}No.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fn(new Float32Array(s*this.count),s,this.count,hi,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rh=new V,a1=new V,o1=new ne,ri=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rh.subVectors(i,e).cross(a1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||o1.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Pn,l1=new Yt(.5,.5),Bo=new V,zr=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],_=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,u-h,g-d,E-_).normalize(),s[1].setComponents(l+a,u+h,g+d,E+_).normalize(),s[2].setComponents(l+o,u+f,g+m,E+v).normalize(),s[3].setComponents(l-o,u-f,g-m,E-v).normalize(),i)s[4].setComponents(c,p,x,M).normalize(),s[5].setComponents(l-c,u-p,g-x,E-M).normalize();else if(s[4].setComponents(l-c,u-p,g-x,E-M).normalize(),e===jn)s[5].setComponents(l+c,u+p,g+x,E+M).normalize();else if(e===va)s[5].setComponents(c,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=l1.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nl=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new qt,Oh=new Ms,Oo=new Pn,Vo=new V,ji=class extends We{constructor(t=new be,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;fd.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let d=p,m=u;d<m;d++){let x=l.getX(d);Vo.fromBufferAttribute(f,x),dd(Vo,x,c,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,m=u;d<m;d++)Vo.fromBufferAttribute(f,d),dd(Vo,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dd(n,t,e,i,s,r,a){let o=Oh.distanceSqToPoint(n);if(o<e){let c=new V;Oh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vn=class extends hn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends hn{constructor(t,e,i=ns,s,r,a,o=Mn,c=Mn,l,h=Er,f=1){if(h!==Er&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ca=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qi=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],x=i/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(p,3)),this.setAttribute("uv",new fe(u,2));function _(){let M=new V,E=new V,S=0,y=(e-t)/i;for(let A=0;A<=r;A++){let T=[],w=A/r,b=w*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,L=I*c+o,N=Math.sin(L),D=Math.cos(L);E.x=b*N,E.y=-w*i+x,E.z=b*D,f.push(E.x,E.y,E.z),M.set(N,y,D).normalize(),p.push(M.x,M.y,M.z),u.push(I,1-w),T.push(d++)}m.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let w=m[T][A],b=m[T+1][A],C=m[T+1][A+1],I=m[T][A+1];(t>0||T!==0)&&(h.push(w,b,I),S+=3),(e>0||T!==r-1)&&(h.push(b,C,I),S+=3)}l.addGroup(g,S,0),g+=S}function v(M){let E=d,S=new Yt,y=new V,A=0,T=M===!0?t:e,w=M===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,x*w,0),p.push(0,w,0),u.push(.5,.5),d++;let b=d;for(let C=0;C<=s;C++){let L=C/s*c+o,N=Math.cos(L),D=Math.sin(L);y.x=T*D,y.y=x*w,y.z=T*N,f.push(y.x,y.y,y.z),p.push(0,w,0),S.x=N*.5+.5,S.y=D*.5*w+.5,u.push(S.x,S.y),d++}for(let C=0;C<s;C++){let I=E+C,L=b+C;M===!0?h.push(L,L+1,I):h.push(L+1,L,I),A+=3}l.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var il=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new V,M=new V,E=new V;for(let S=0;S<e.length;S+=3)u(e[S+0],v),u(e[S+1],M),u(e[S+2],E),c(v,M,E,_)}function c(_,v,M,E){let S=E+1,y=[];for(let A=0;A<=S;A++){y[A]=[];let T=_.clone().lerp(M,A/S),w=v.clone().lerp(M,A/S),b=S-A;for(let C=0;C<=b;C++)C===0&&A===S?y[A][C]=T:y[A][C]=T.clone().lerp(w,C/b)}for(let A=0;A<S;A++)for(let T=0;T<2*(S-A)-1;T++){let w=Math.floor(T/2);T%2===0?(p(y[A][w+1]),p(y[A+1][w]),p(y[A][w])):(p(y[A][w+1]),p(y[A+1][w+1]),p(y[A+1][w]))}}function l(_){let v=new V;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new V;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=x(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(M,1-E)}d(),f()}function f(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],E=a[_+4],S=Math.max(v,M,E),y=Math.min(v,M,E);S>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function d(){let _=new V,v=new V,M=new V,E=new V,S=new Yt,y=new Yt,A=new Yt;for(let T=0,w=0;T<r.length;T+=9,w+=6){_.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),S.set(a[w+0],a[w+1]),y.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),E.copy(_).add(v).add(M).divideScalar(3);let b=x(E);m(S,w+0,_,b),m(y,w+2,v,b),m(A,w+4,M,b)}}function m(_,v,M,E){E<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ra=class n extends il{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var sl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Yt:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,c=new qt;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ue(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ou(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Go=new V,Ph=new ou,Ih=new ou,Lh=new ou,As=class extends sl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),x<1e-4&&(x=m),Ph.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,d,m,x),Ih.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,d,m,x),Lh.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,d,m,x)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Ih.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Lh.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Ph.calc(c),Ih.calc(c),Lh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var dn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,p=e/c,u=[],d=[],m=[],x=[];for(let g=0;g<h;g++){let _=g*p-a;for(let v=0;v<l;v++){let M=v*f-r;d.push(M,-_,0),m.push(0,0,1),x.push(v/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let v=_+l*g,M=_+l*(g+1),E=_+1+l*(g+1),S=_+1+l*g;u.push(v,M,S),u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Pa=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,p=(e-t)/s,u=new V,d=new Yt;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let g=r+x/i*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let m=0;m<s;m++){let x=m*(i+1);for(let g=0;g<i;g++){let _=g+x,v=_,M=_+i+1,E=_+i+2,S=_+1;o.push(v,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new V,p=new V,u=[],d=[],m=[],x=[];for(let g=0;g<=i;g++){let _=[],v=g/i,M=0;g===0&&a===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let S=E/e;f.x=-t*Math.cos(s+S*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+S*r)*Math.sin(a+v*o),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),x.push(S+M,1-v),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let v=h[g][_+1],M=h[g][_],E=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&u.push(v,M,S),(g!==i-1||c<Math.PI)&&u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ia=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new V,f=new V,p=new V;for(let u=0;u<=i;u++)for(let d=0;d<=s;d++){let m=d/s*r,x=u/i*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(m),f.y=(t+e*Math.cos(x))*Math.sin(m),f.z=e*Math.sin(x),o.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(d/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let d=1;d<=s;d++){let m=(s+1)*u+d-1,x=(s+1)*(u-1)+d-1,g=(s+1)*(u-1)+d,_=(s+1)*u+d;a.push(m,x,_),a.push(x,g,_)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wn=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ii=class extends Qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rl=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function c1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Es=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends Es{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zh:r=t,o=2*e-i;break;case Nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zh:a=t,c=2*i-e;break;case Nh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),m=d*d,x=m*d,g=-p*x+2*p*m-p*d,_=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*d+1,v=(-1-u)*x+(1.5+u)*m+.5*d,M=u*x-u*m;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[l+E]+v*a[c+E]+M*a[f+E];return r}},ll=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[c+p]*h;return r}},cl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&c1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=$o;var Ji=class extends In{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=xa;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="color";var ul=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};ul.prototype.ValueTypeName="number";var fl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)he.slerpFlat(r,0,a,l-o,a,l,c);return r}},La=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends In{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=xa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};dl.prototype.ValueTypeName="vector";var qo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},pl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],d=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},up=new pl,Nr=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new WeakMap,ml=class extends Nr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=qo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Tr.get(a);f===void 0&&(f=[],Tr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Rr("img");function c(){h(),e&&e(this);let f=Tr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Tr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),qo.remove(`image:${t}`);let p=Tr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}Tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var oi=class extends Nr{constructor(t){super(t)}load(t,e,i,s){let r=new hn,a=new ml(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Br=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cs=class extends Br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dh=new qt,pd=new V,md=new V,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gd=new qt,pa=new V,Fh=new V,Vh=class extends gl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),pa.setFromMatrixPosition(t.matrixWorld),i.position.copy(pa),Fh.copy(i.position),Fh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Fh),i.updateMatrixWorld(),s.makeTranslation(-pa.x,-pa.y,-pa.z),gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd,i.coordinateSystem,i.reversedDepth)}},ts=class extends Br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Da=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends gl{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lu="\\[\\]\\.:\\/",h1=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",u1="[^"+lu.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",cu),d1=/(WCOD+)?/.source.replace("WCOD",u1),p1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),g1=new RegExp("^"+f1+d1+p1+m1+"$"),x1=["material","materials","bones","map"],Hh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=g1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);x1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Hh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var xd=new qt,Fa=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(yd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,i,e);return i.sort(yd),i}};function yd(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Wh(r[a],t,e,!0)}}function hu(n,t,e,i){let s=y1(i);switch(e){case tu:return n*t;case hi:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case Ls:return n*t*2/s.components*s.byteLength;case Fl:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case za:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case kl:case Nl:return Math.max(n,8)*Math.max(t,8)/2;case Ol:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y1(n){switch(n){case Jn:case jh:return{byteLength:1,components:1};case Or:case Qh:case is:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case ns:case Pl:case Gn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Up(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function w1(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],m=f[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let m=f[u];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,N1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y1=`#define PI 3.141592653589793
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
} // validated`,Z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,bx=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Gy=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,jy=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:S1,alphahash_pars_fragment:T1,alphamap_fragment:A1,alphamap_pars_fragment:E1,alphatest_fragment:C1,alphatest_pars_fragment:R1,aomap_fragment:P1,aomap_pars_fragment:I1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:F1,beginnormal_vertex:U1,bsdfs:k1,iridescence_fragment:z1,bumpmap_pars_fragment:N1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:G1,color_fragment:H1,color_pars_fragment:W1,color_pars_vertex:q1,color_vertex:X1,common:Y1,cube_uv_reflection_fragment:Z1,defaultnormal_vertex:$1,displacementmap_pars_vertex:j1,displacementmap_vertex:Q1,emissivemap_fragment:J1,emissivemap_pars_fragment:K1,colorspace_fragment:tx,colorspace_pars_fragment:ex,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ax,fog_vertex:ox,fog_pars_vertex:lx,fog_fragment:cx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:fx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:xx,lights_toon_pars_fragment:yx,lights_phong_fragment:vx,lights_phong_pars_fragment:_x,lights_physical_fragment:Mx,lights_physical_pars_fragment:bx,lights_fragment_begin:wx,lights_fragment_maps:Sx,lights_fragment_end:Tx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Rx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:kx,morphcolor_vertex:zx,morphnormal_vertex:Nx,morphtarget_pars_vertex:Bx,morphtarget_vertex:Ox,normal_fragment_begin:Vx,normal_fragment_maps:Gx,normal_pars_fragment:Hx,normal_pars_vertex:Wx,normal_vertex:qx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:Jx,premultiplied_alpha_fragment:Kx,project_vertex:ty,dithering_fragment:ey,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:ay,shadowmap_vertex:oy,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:yy,uv_pars_fragment:vy,uv_pars_vertex:_y,uv_vertex:My,worldpos_vertex:by,background_vert:wy,background_frag:Sy,backgroundCube_vert:Ty,backgroundCube_frag:Ay,cube_vert:Ey,cube_frag:Cy,depth_vert:Ry,depth_frag:Py,distanceRGBA_vert:Iy,distanceRGBA_frag:Ly,equirect_vert:Dy,equirect_frag:Fy,linedashed_vert:Uy,linedashed_frag:ky,meshbasic_vert:zy,meshbasic_frag:Ny,meshlambert_vert:By,meshlambert_frag:Oy,meshmatcap_vert:Vy,meshmatcap_frag:Gy,meshnormal_vert:Hy,meshnormal_frag:Wy,meshphong_vert:qy,meshphong_frag:Xy,meshphysical_vert:Yy,meshphysical_frag:Zy,meshtoon_vert:$y,meshtoon_frag:jy,points_vert:Qy,points_frag:Jy,shadow_vert:Ky,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},St={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ui={basic:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:pn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:pn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new jt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:pn([St.points,St.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:pn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:pn([St.common,St.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:pn([St.sprite,St.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:pn([St.common,St.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:pn([St.lights,St.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:pn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var uc={r:0,b:0,g:0},Fs=new le,iv=new qt;function sv(n,t,e,i,s,r,a){let o=new jt(0),c=r===!0?0:1,l,h,f=null,p=0,u=null;function d(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function m(v){let M=!1,E=d(v);E===null?g(o,c):E&&E.isColor&&(g(E,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){let E=d(M);E&&(E.isCubeTexture||E.mapping===Ua)?(h===void 0&&(h=new ie(new un(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(M.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Fs)),h.material.toneMapped=_e.getTransfer(E.colorSpace)!==Te,(f!==E||p!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ie(new dn(2,2),new Re({name:"BackgroundMaterial",uniforms:Ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(E.colorSpace)!==Te,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||p!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=E,p=E.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(uc,au(n)),i.buffers.color.setClear(uc.r,uc.g,uc.b,M,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(o,c)},render:m,addToRenderList:x,dispose:_}}function rv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(w,b,C,I,L){let N=!1,D=f(I,C,b);r!==D&&(r=D,l(r.object)),N=u(w,I,C,L),N&&d(w,I,C,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(w,b,C,I),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,b,C){let I=C.wireframe===!0,L=i[w.id];L===void 0&&(L={},i[w.id]=L);let N=L[b.id];N===void 0&&(N={},L[b.id]=N);let D=N[I];return D===void 0&&(D=p(c()),N[I]=D),D}function p(w){let b=[],C=[],I=[];for(let L=0;L<e;L++)b[L]=0,C[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:I,object:w,attributes:{},index:null}}function u(w,b,C,I){let L=r.attributes,N=b.attributes,D=0,R=C.getAttributes();for(let k in R)if(R[k].location>=0){let z=L[k],J=N[k];if(J===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),z===void 0||z.attribute!==J||J&&z.data!==J.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function d(w,b,C,I){let L={},N=b.attributes,D=0,R=C.getAttributes();for(let k in R)if(R[k].location>=0){let z=N[k];z===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(z=w.instanceColor));let J={};J.attribute=z,z&&z.data&&(J.data=z.data),L[k]=J,D++}r.attributes=L,r.attributesNum=D,r.index=I}function m(){let w=r.newAttributes;for(let b=0,C=w.length;b<C;b++)w[b]=0}function x(w){g(w,0)}function g(w,b){let C=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;C[w]=1,I[w]===0&&(n.enableVertexAttribArray(w),I[w]=1),L[w]!==b&&(n.vertexAttribDivisor(w,b),L[w]=b)}function _(){let w=r.newAttributes,b=r.enabledAttributes;for(let C=0,I=b.length;C<I;C++)b[C]!==w[C]&&(n.disableVertexAttribArray(C),b[C]=0)}function v(w,b,C,I,L,N,D){D===!0?n.vertexAttribIPointer(w,b,C,L,N):n.vertexAttribPointer(w,b,C,I,L,N)}function M(w,b,C,I){m();let L=I.attributes,N=C.getAttributes(),D=b.defaultAttributeValues;for(let R in N){let k=N[R];if(k.location>=0){let O=L[R];if(O===void 0&&(R==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),R==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let z=O.normalized,J=O.itemSize,ut=t.get(O);if(ut===void 0)continue;let It=ut.buffer,Vt=ut.type,st=ut.bytesPerElement,H=Vt===n.INT||Vt===n.UNSIGNED_INT||O.gpuType===Pl;if(O.isInterleavedBufferAttribute){let $=O.data,nt=$.stride,lt=O.offset;if($.isInstancedInterleavedBuffer){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,$.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<k.locationSize;dt++)x(k.location+dt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let dt=0;dt<k.locationSize;dt++)v(k.location+dt,J/k.locationSize,Vt,z,nt*st,(lt+J/k.locationSize*dt)*st,H)}else{if(O.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)g(k.location+$,O.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let $=0;$<k.locationSize;$++)x(k.location+$);n.bindBuffer(n.ARRAY_BUFFER,It);for(let $=0;$<k.locationSize;$++)v(k.location+$,J/k.locationSize,Vt,z,J*st,J/k.locationSize*$*st,H)}}else if(D!==void 0){let z=D[R];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(k.location,z);break;case 3:n.vertexAttrib3fv(k.location,z);break;case 4:n.vertexAttrib4fv(k.location,z);break;default:n.vertexAttrib1fv(k.location,z)}}}}_()}function E(){A();for(let w in i){let b=i[w];for(let C in b){let I=b[C];for(let L in I)h(I[L].object),delete I[L];delete b[C]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let b=i[w.id];for(let C in b){let I=b[C];for(let L in I)h(I[L].object),delete I[L];delete b[C]}delete i[w.id]}function y(w){for(let b in i){let C=i[b];if(C[w.id]===void 0)continue;let I=C[w.id];for(let L in I)h(I[L].object),delete I[L];delete C[w.id]}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function av(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<l.length;d++)a(l[d],h[d],p[d]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m]*p[m];e.update(d,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ov(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==yn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Jn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Gn&&!A)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=d>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:E,maxSamples:S}}function lv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ri,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!s||d===null||d.length===0||r&&!x)r?h(null):l();else{let _=r?0:i,v=_*4,M=g.clippingState||null;c.value=M,M=h(d,p,v,u);for(let E=0;E!==v;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=c.value,d!==!0||x===null){let g=u+m*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let v=0,M=u;v!==m;++v,M+=4)a.copy(f[v]).applyMatrix4(_,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function cv(n){let t=new WeakMap;function e(a,o){return o===El?a.mapping=Ps:o===Cl&&(a.mapping=Is),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Cl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new el(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wr=4,fp=[.125,.215,.35,.446,.526,.582],zs=20,uu=new Da,dp=new jt,fu=null,du=0,pu=0,mu=!1,ks=(1+Math.sqrt(5))/2,Hr=1/ks,pp=[new V(-ks,Hr,0),new V(ks,Hr,0),new V(-Hr,0,ks),new V(Hr,0,ks),new V(0,ks,-Hr),new V(0,ks,Hr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],hv=new V,pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=hv}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,t.scissorTest=!1,fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:is,format:yn,colorSpace:_s,depthBuffer:!1},s=mp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,uu)}_sceneToCubeUV(t,e,i,s,r){let c=new rn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(dp),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new an({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),x=new ie(new un,m),g=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,g=!0):(m.color.copy(dp),g=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):M===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;fc(s,M*E,v>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(x,c),f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;fc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,uu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pp[(s-r-1)%pp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ie(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*zs-1),m=r/d,x=isFinite(r)?1+Math.floor(h*m):zs;x>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zs}`);let g=[],_=0;for(let y=0;y<zs;++y){let A=y/m,T=Math.exp(-A*A/2);g.push(T),y===0?_+=T:y<x&&(_+=2*T)}for(let y=0;y<g.length;y++)g[y]=g[y]/_;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=d,p.mipInt.value=v-i;let M=this._sizeLods[s],E=3*M*(s>v-Wr?s-v+Wr:0),S=4*(this._cubeSize-M);fc(e,E,S,3*M,2*M),c.setRenderTarget(e),c.render(f,uu)}};function uv(n){let t=[],e=[],i=[],s=n,r=n-Wr+1+fp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Wr?c=fp[a-n+Wr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,d=6,m=3,x=2,g=1,_=new Float32Array(m*d*u),v=new Float32Array(x*d*u),M=new Float32Array(g*d*u);for(let S=0;S<u;S++){let y=S%3*2/3-1,A=S>2?0:-1,T=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];_.set(T,m*d*S),v.set(p,x*d*S);let w=[S,S,S,S,S,S];M.set(w,g*d*S)}let E=new be;E.setAttribute("position",new Le(_,m)),E.setAttribute("uv",new Le(v,x)),E.setAttribute("faceIndex",new Le(M,g)),t.push(E),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mp(n,t,e){let i=new On(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function fv(n,t,e){let i=new Float32Array(zs),s=new V(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function gp(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function xp(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function dv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===El||c===Cl,h=c===Ps||c===Is;if(l||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new pc(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new pc(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function pv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mv(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){let p=[],u=f.index,d=f.attributes.position,m=0;if(u!==null){let _=u.array;m=u.version;for(let v=0,M=_.length;v<M;v+=3){let E=_[v+0],S=_[v+1],y=_[v+2];p.push(E,S,S,y,y,E)}}else if(d!==void 0){let _=d.array;m=d.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let E=v+0,S=v+1,y=v+2;p.push(E,S,S,y,y,E)}}else return;let x=new(ru(p)?Ma:bs)(p,1);x.version=m;let g=r.get(f);g&&t.remove(g),r.set(f,x)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function gv(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){n.drawElements(i,u,r,p*a),e.update(u,i,1)}function l(p,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,p*a,d),e.update(u,i,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,i,1)}function f(p,u,d,m){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)l(p[g]/a,u[g],m[g]);else{x.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,m,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*m[_];e.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function xv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yv(n,t,e){let i=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let T=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;u===!0&&(v=1),d===!0&&(v=2),m===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*f),y=new _a(S,M,E,f);y.type=Gn,y.needsUpdate=!0;let A=v*4;for(let w=0;w<f;w++){let b=x[w],C=g[w],I=_[w],L=M*E*4*w;for(let N=0;N<b.count;N++){let D=N*A;u===!0&&(s.fromBufferAttribute(b,N),S[L+D+0]=s.x,S[L+D+1]=s.y,S[L+D+2]=s.z,S[L+D+3]=0),d===!0&&(s.fromBufferAttribute(C,N),S[L+D+4]=s.x,S[L+D+5]=s.y,S[L+D+6]=s.z,S[L+D+7]=0),m===!0&&(s.fromBufferAttribute(I,N),S[L+D+8]=s.x,S[L+D+9]=s.y,S[L+D+10]=s.z,S[L+D+11]=I.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Yt(M,E)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let d=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function vv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var kp=new hn,yp=new Ea(1,1),zp=new _a,Np=new Ko,Bp=new wa,vp=[],_p=[],Mp=new Float32Array(16),bp=new Float32Array(9),wp=new Float32Array(4);function Xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gc(n,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),Ke(e,i)}}function Tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),Ke(e,i)}}function Av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Mp.set(i),n.uniformMatrix4fv(this.addr,!1,Mp),Ke(e,i)}}function Ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yp.compareFunction=nu,r=yp):r=kp,e.setTexture2D(t||r,s)}function kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Np,s)}function zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bp,s)}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zp,s)}function Bv(n){switch(n){case 5126:return _v;case 35664:return Mv;case 35665:return bv;case 35666:return wv;case 35674:return Sv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(n,t){n.uniform1fv(this.addr,t)}function Vv(n,t){let e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gv(n,t){let e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function Hv(n,t){let e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function Wv(n,t){let e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qv(n,t){let e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xv(n,t){let e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yv(n,t){n.uniform1iv(this.addr,t)}function Zv(n,t){n.uniform2iv(this.addr,t)}function $v(n,t){n.uniform3iv(this.addr,t)}function jv(n,t){n.uniform4iv(this.addr,t)}function Qv(n,t){n.uniform1uiv(this.addr,t)}function Jv(n,t){n.uniform2uiv(this.addr,t)}function Kv(n,t){n.uniform3uiv(this.addr,t)}function t_(n,t){n.uniform4uiv(this.addr,t)}function e_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kp,r[a])}function n_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function i_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bp,r[a])}function s_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zp,r[a])}function r_(n){switch(n){case 5126:return Ov;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return Jv;case 36295:return Kv;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r_(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Sp(n,t){n.seq.push(t),n.map[t.id]=t}function a_(n,t,e){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sp(e,l===void 0?new xu(o,n,t):new yu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new vu(o),Sp(e,f)),e=f}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);a_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Tp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var o_=37297,l_=0;function c_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ap=new ne;function h_(n){_e._getMatrix(Ap,_e.workingColorSpace,n);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case ya:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+c_(n.getShaderSource(t),o)}else return r}function u_(n,t){let e=h_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f_(n,t){let e;switch(t){case Vd:e="Linear";break;case Gd:e="Reinhard";break;case Hd:e="Cineon";break;case Wd:e="ACESFilmic";break;case Xd:e="AgX";break;case Yd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new V;function d_(){_e.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function m_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ga(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(n){return n.replace(x_,v_)}var y_=new Map;function v_(n,t){let e=ce[t];if(e===void 0){let i=y_.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _u(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(n){return n.replace(__,M_)}function M_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function b_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function w_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function T_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case Od:t="ENVMAP_BLENDING_ADD";break}return t}function A_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function E_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=b_(e),l=w_(e),h=S_(e),f=T_(e),p=A_(e),u=p_(e),d=m_(r),m=s.createProgram(),x,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(x=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ce.tonemapping_pars_fragment:"",e.toneMapping!==Di?f_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),d_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=_u(a),a=Cp(a,e),a=Rp(a,e),o=_u(o),o=Cp(o,e),o=Rp(o,e),a=Pp(a),o=Pp(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+x+a,M=_+g+o,E=Tp(s,s.VERTEX_SHADER,v),S=Tp(s,s.FRAGMENT_SHADER,M);s.attachShader(m,E),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(b){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(S)||"",N=C.trim(),D=I.trim(),R=L.trim(),k=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,S);else{let z=Ep(s,E,"vertex"),J=Ep(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+z+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||R==="")&&(O=!1);O&&(b.diagnostics={runnable:k,programLog:N,vertexShader:{log:D,prefix:x},fragmentShader:{log:R,prefix:g}})}s.deleteShader(E),s.deleteShader(S),A=new qr(s,m),T=g_(s,m)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,o_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=S,this}var C_=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bu(t),e.set(t,i)),i}},bu=class{constructor(t){this.id=C_++,this.code=t,this.usedTimes=0}};function R_(n,t,e,i,s,r,a){let o=new Lr,c=new Mu,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,w,b,C,I){let L=C.fog,N=I.geometry,D=T.isMeshStandardMaterial?C.environment:null,R=(T.isMeshStandardMaterial?e:t).get(T.envMap||D),k=R&&R.mapping===Ua?R.image.height:null,O=d[T.type];T.precision!==null&&(u=s.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));let z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=z!==void 0?z.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let It,Vt,st,H;if(O){let we=ui[O];It=we.vertexShader,Vt=we.fragmentShader}else It=T.vertexShader,Vt=T.fragmentShader,c.update(T),st=c.getVertexShaderID(T),H=c.getFragmentShaderID(T);let $=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),lt=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,Ct=!!T.map,Et=!!T.matcap,B=!!R,Zt=!!T.aoMap,Dt=!!T.lightMap,Ot=!!T.bumpMap,bt=!!T.normalMap,j=!!T.displacementMap,at=!!T.emissiveMap,ft=!!T.metalnessMap,zt=!!T.roughnessMap,X=T.anisotropy>0,F=T.clearcoat>0,P=T.dispersion>0,W=T.iridescence>0,Q=T.sheen>0,it=T.transmission>0,K=X&&!!T.anisotropyMap,Lt=F&&!!T.clearcoatMap,ct=F&&!!T.clearcoatNormalMap,_t=F&&!!T.clearcoatRoughnessMap,Ft=W&&!!T.iridescenceMap,mt=W&&!!T.iridescenceThicknessMap,wt=Q&&!!T.sheenColorMap,Jt=Q&&!!T.sheenRoughnessMap,Xt=!!T.specularMap,Mt=!!T.specularColorMap,Ut=!!T.specularIntensityMap,G=it&&!!T.transmissionMap,pt=it&&!!T.thicknessMap,yt=!!T.gradientMap,Rt=!!T.alphaMap,ht=T.alphaTest>0,ot=!!T.alphaHash,Wt=!!T.extensions,re=Di;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ie={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:It,fragmentShader:Vt,defines:T.defines,customVertexShaderID:st,customFragmentShaderID:H,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_s,alphaToCoverage:!!T.alphaToCoverage,map:Ct,matcap:Et,envMap:B,envMapMode:B&&R.mapping,envMapCubeUVHeight:k,aoMap:Zt,lightMap:Dt,bumpMap:Ot,normalMap:bt,displacementMap:p&&j,emissiveMap:at,normalMapObjectSpace:bt&&T.normalMapType===Jd,normalMapTangentSpace:bt&&T.normalMapType===hc,metalnessMap:ft,roughnessMap:zt,anisotropy:X,anisotropyMap:K,clearcoat:F,clearcoatMap:Lt,clearcoatNormalMap:ct,clearcoatRoughnessMap:_t,dispersion:P,iridescence:W,iridescenceMap:Ft,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:wt,sheenRoughnessMap:Jt,specularMap:Xt,specularColorMap:Mt,specularIntensityMap:Ut,transmission:it,transmissionMap:G,thicknessMap:pt,gradientMap:yt,opaque:T.transparent===!1&&T.blending===ys&&T.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ht,alphaHash:ot,combine:T.combine,mapUv:Ct&&m(T.map.channel),aoMapUv:Zt&&m(T.aoMap.channel),lightMapUv:Dt&&m(T.lightMap.channel),bumpMapUv:Ot&&m(T.bumpMap.channel),normalMapUv:bt&&m(T.normalMap.channel),displacementMapUv:j&&m(T.displacementMap.channel),emissiveMapUv:at&&m(T.emissiveMap.channel),metalnessMapUv:ft&&m(T.metalnessMap.channel),roughnessMapUv:zt&&m(T.roughnessMap.channel),anisotropyMapUv:K&&m(T.anisotropyMap.channel),clearcoatMapUv:Lt&&m(T.clearcoatMap.channel),clearcoatNormalMapUv:ct&&m(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&m(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&m(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&m(T.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&m(T.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&m(T.sheenRoughnessMap.channel),specularMapUv:Xt&&m(T.specularMap.channel),specularColorMapUv:Mt&&m(T.specularColorMap.channel),specularIntensityMapUv:Ut&&m(T.specularIntensityMap.channel),transmissionMapUv:G&&m(T.transmissionMap.channel),thicknessMapUv:pt&&m(T.thicknessMap.channel),alphaMapUv:Rt&&m(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(bt||X),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ct||Rt),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ct&&T.map.isVideoTexture===!0&&_e.getTransfer(T.map.colorSpace)===Te,decodeVideoTextureEmissive:at&&T.emissiveMap.isVideoTexture===!0&&_e.getTransfer(T.emissiveMap.colorSpace)===Te,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ze,flipSided:T.side===Qe,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Wt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&T.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function g(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let b in T.defines)w.push(b),w.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(_(w,T),v(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function v(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let w=d[T.type],b;if(w){let C=ui[w];b=cp.clone(C.uniforms)}else b=T.uniforms;return b}function E(T,w){let b;for(let C=0,I=h.length;C<I;C++){let L=h[C];if(L.cacheKey===w){b=L,++b.usedTimes;break}}return b===void 0&&(b=new E_(n,w,T,r),h.push(b)),b}function S(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function y(T){c.remove(T)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:y,programs:h,dispose:A}}function P_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,u,d,m,x){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:u,groupOrder:d,renderOrder:f.renderOrder,z:m,group:x},n[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=u,g.groupOrder=d,g.renderOrder=f.renderOrder,g.z=m,g.group=x),t++,g}function o(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):e.push(g)}function c(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,p){e.length>1&&e.sort(f||I_),i.length>1&&i.sort(p||Lp),s.length>1&&s.sort(p||Lp)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function L_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Dp,n.set(i,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function D_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new jt};break;case"SpotLight":e={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function F_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var U_=0;function k_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z_(n){let t=new D_,e=F_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new qt,a=new qt;function o(l){let h=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,d=0,m=0,x=0,g=0,_=0,v=0,M=0,E=0,S=0,y=0;l.sort(k_);for(let T=0,w=l.length;T<w;T++){let b=l[T],C=b.color,I=b.intensity,L=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=C.r*I,f+=C.g*I,p+=C.b*I;else if(b.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(b.sh.coefficients[D],I);y++}else if(b.isDirectionalLight){let D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let R=b.shadow,k=e.get(b);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=N,i.directionalShadowMatrix[u]=b.shadow.matrix,_++}i.directional[u]=D,u++}else if(b.isSpotLight){let D=t.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(C).multiplyScalar(I),D.distance=L,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,i.spot[m]=D;let R=b.shadow;if(b.map&&(i.spotLightMap[E]=b.map,E++,R.updateMatrices(b),b.castShadow&&S++),i.spotLightMatrix[m]=R.matrix,b.castShadow){let k=e.get(b);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=N,M++}m++}else if(b.isRectAreaLight){let D=t.get(b);D.color.copy(C).multiplyScalar(I),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=D,x++}else if(b.isPointLight){let D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){let R=b.shadow,k=e.get(b);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,k.shadowCameraNear=R.camera.near,k.shadowCameraFar=R.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=N,i.pointShadowMatrix[d]=b.shadow.matrix,v++}i.point[d]=D,d++}else if(b.isHemisphereLight){let D=t.get(b);D.skyColor.copy(b.color).multiplyScalar(I),D.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[g]=D,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==u||A.pointLength!==d||A.spotLength!==m||A.rectAreaLength!==x||A.hemiLength!==g||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==M||A.numSpotMaps!==E||A.numLightProbes!==y)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=y,A.directionalLength=u,A.pointLength=d,A.spotLength=m,A.rectAreaLength=x,A.hemiLength=g,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=M,A.numSpotMaps=E,A.numLightProbes=y,i.version=U_++)}function c(l,h){let f=0,p=0,u=0,d=0,m=0,x=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){let v=l[g];if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(v.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(v.isRectAreaLight){let M=i.rectArea[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:i}}function Fp(n){let t=new z_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function N_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fp(n),t.set(s,[o])):r>=a.length?(o=new Fp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function V_(n,t,e){let i=new zr,s=new Yt,r=new Yt,a=new me,o=new rl({depthPacking:Qd}),c=new al,l={},h=e.maxTextureSize,f={[Ri]:Qe,[Qe]:Ri,[ze]:ze},p=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:B_,fragmentShader:O_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new be;d.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ie(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let g=this.type;this.render=function(S,y,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Li),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=g!==li&&this.type===li,L=g===li&&this.type!==li;for(let N=0,D=S.length;N<D;N++){let R=S[N],k=R.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||I===!0||L===!0){let J=this.type!==li?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new On(s.x,s.y,J),k.map.texture.name=R.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let z=k.getViewportCount();for(let J=0;J<z;J++){let ut=k.getViewport(J);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),C.viewport(a),k.updateMatrices(R,J),i=k.getFrustum(),M(y,A,k.camera,R,this.type)}k.isPointLightShadow!==!0&&this.type===li&&_(k,A),k.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(T,w,b)};function _(S,y){let A=t.update(m);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,A,p,m,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,A,u,m,null)}function v(S,y,A,T){let w=null,b=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)w=b;else if(w=A.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=w.uuid,I=y.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let N=L[I];N===void 0&&(N=w.clone(),L[I]=N,y.addEventListener("dispose",E)),w=N}if(w.visible=y.visible,w.wireframe=y.wireframe,T===li?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:f[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=A}return w}function M(S,y,A,T,w){if(S.visible===!1)return;if(S.layers.test(y.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let I=t.update(S),L=S.material;if(Array.isArray(L)){let N=I.groups;for(let D=0,R=N.length;D<R;D++){let k=N[D],O=L[k.materialIndex];if(O&&O.visible){let z=v(S,O,T,w);S.onBeforeShadow(n,S,y,A,I,z,k),n.renderBufferDirect(A,null,I,z,S,k),S.onAfterShadow(n,S,y,A,I,z,k)}}}else if(L.visible){let N=v(S,L,T,w);S.onBeforeShadow(n,S,y,A,I,N,null),n.renderBufferDirect(A,null,I,N,S,null),S.onAfterShadow(n,S,y,A,I,N,null)}}let C=S.children;for(let I=0,L=C.length;I<L;I++)M(C[I],y,A,T,w)}function E(S){S.target.removeEventListener("dispose",E);for(let A in l){let T=l[A],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var G_={[vl]:_l,[Ml]:Sl,[bl]:Tl,[vs]:wl,[_l]:vl,[Sl]:Ml,[Tl]:bl,[wl]:vs};function H_(n,t){function e(){let G=!1,pt=new me,yt=null,Rt=new me(0,0,0,0);return{setMask:function(ht){yt!==ht&&!G&&(n.colorMask(ht,ht,ht,ht),yt=ht)},setLocked:function(ht){G=ht},setClear:function(ht,ot,Wt,re,Ie){Ie===!0&&(ht*=re,ot*=re,Wt*=re),pt.set(ht,ot,Wt,re),Rt.equals(pt)===!1&&(n.clearColor(ht,ot,Wt,re),Rt.copy(pt))},reset:function(){G=!1,yt=null,Rt.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,yt=null,Rt=null,ht=null;return{setReversed:function(ot){if(pt!==ot){let Wt=t.get("EXT_clip_control");ot?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let re=ht;ht=null,this.setClear(re)}},getReversed:function(){return pt},setTest:function(ot){ot?$(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(ot){yt!==ot&&!G&&(n.depthMask(ot),yt=ot)},setFunc:function(ot){if(pt&&(ot=G_[ot]),Rt!==ot){switch(ot){case vl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=ot}},setLocked:function(ot){G=ot},setClear:function(ot){ht!==ot&&(pt&&(ot=1-ot),n.clearDepth(ot),ht=ot)},reset:function(){G=!1,yt=null,Rt=null,ht=null,pt=!1}}}function s(){let G=!1,pt=null,yt=null,Rt=null,ht=null,ot=null,Wt=null,re=null,Ie=null;return{setTest:function(we){G||(we?$(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(we){pt!==we&&!G&&(n.stencilMask(we),pt=we)},setFunc:function(we,Mi,si){(yt!==we||Rt!==Mi||ht!==si)&&(n.stencilFunc(we,Mi,si),yt=we,Rt=Mi,ht=si)},setOp:function(we,Mi,si){(ot!==we||Wt!==Mi||re!==si)&&(n.stencilOp(we,Mi,si),ot=we,Wt=Mi,re=si)},setLocked:function(we){G=we},setClear:function(we){Ie!==we&&(n.clearStencil(we),Ie=we)},reset:function(){G=!1,pt=null,yt=null,Rt=null,ht=null,ot=null,Wt=null,re=null,Ie=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,_=null,v=null,M=null,E=null,S=null,y=new jt(0,0,0),A=0,T=!1,w=null,b=null,C=null,I=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,R=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=R>=1):k.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=R>=2);let O=null,z={},J=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),It=new me().fromArray(J),Vt=new me().fromArray(ut);function st(G,pt,yt,Rt){let ht=new Uint8Array(4),ot=n.createTexture();n.bindTexture(G,ot),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<yt;Wt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(pt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ot}let H={};H[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(vs),Ot(!1),bt(qh),$(n.CULL_FACE),Zt(Li);function $(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function nt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function lt(G,pt){return f[G]!==pt?(n.bindFramebuffer(G,pt),f[G]=pt,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function dt(G,pt){let yt=u,Rt=!1;if(G){yt=p.get(pt),yt===void 0&&(yt=[],p.set(pt,yt));let ht=G.textures;if(yt.length!==ht.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Wt=ht.length;ot<Wt;ot++)yt[ot]=n.COLOR_ATTACHMENT0+ot;yt.length=ht.length,Rt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(yt)}function Ct(G){return d!==G?(n.useProgram(G),d=G,!0):!1}let Et={[Zi]:n.FUNC_ADD,[bd]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};Et[Sd]=n.MIN,Et[Td]=n.MAX;let B={[Ad]:n.ZERO,[Ed]:n.ONE,[Cd]:n.SRC_COLOR,[Xo]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[Yo]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[zd]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(G,pt,yt,Rt,ht,ot,Wt,re,Ie,we){if(G===Li){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&($(n.BLEND),m=!0),G!==Md){if(G!==x||we!==T){if((g!==Zi||M!==Zi)&&(n.blendEquation(n.FUNC_ADD),g=Zi,M=Zi),we)switch(G){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,v=null,E=null,S=null,y.set(0,0,0),A=0,x=G,T=we}return}ht=ht||pt,ot=ot||yt,Wt=Wt||Rt,(pt!==g||ht!==M)&&(n.blendEquationSeparate(Et[pt],Et[ht]),g=pt,M=ht),(yt!==_||Rt!==v||ot!==E||Wt!==S)&&(n.blendFuncSeparate(B[yt],B[Rt],B[ot],B[Wt]),_=yt,v=Rt,E=ot,S=Wt),(re.equals(y)===!1||Ie!==A)&&(n.blendColor(re.r,re.g,re.b,Ie),y.copy(re),A=Ie),x=G,T=!1}function Dt(G,pt){G.side===ze?nt(n.CULL_FACE):$(n.CULL_FACE);let yt=G.side===Qe;pt&&(yt=!yt),Ot(yt),G.blending===ys&&G.transparent===!1?Zt(Li):Zt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Rt=G.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),at(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function bt(G){G!==vd?($(n.CULL_FACE),G!==b&&(G===qh?n.cullFace(n.BACK):G===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),b=G}function j(G){G!==C&&(D&&n.lineWidth(G),C=G)}function at(G,pt,yt){G?($(n.POLYGON_OFFSET_FILL),(I!==pt||L!==yt)&&(n.polygonOffset(pt,yt),I=pt,L=yt)):nt(n.POLYGON_OFFSET_FILL)}function ft(G){G?$(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function zt(G){G===void 0&&(G=n.TEXTURE0+N-1),O!==G&&(n.activeTexture(G),O=G)}function X(G,pt,yt){yt===void 0&&(O===null?yt=n.TEXTURE0+N-1:yt=O);let Rt=z[yt];Rt===void 0&&(Rt={type:void 0,texture:void 0},z[yt]=Rt),(Rt.type!==G||Rt.texture!==pt)&&(O!==yt&&(n.activeTexture(yt),O=yt),n.bindTexture(G,pt||H[G]),Rt.type=G,Rt.texture=pt)}function F(){let G=z[O];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(G){It.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),It.copy(G))}function Jt(G){Vt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Vt.copy(G))}function Xt(G,pt){let yt=l.get(pt);yt===void 0&&(yt=new WeakMap,l.set(pt,yt));let Rt=yt.get(G);Rt===void 0&&(Rt=n.getUniformBlockIndex(pt,G.name),yt.set(G,Rt))}function Mt(G,pt){let Rt=l.get(pt).get(G);c.get(pt)!==Rt&&(n.uniformBlockBinding(pt,Rt,G.__bindingPointIndex),c.set(pt,Rt))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,z={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,_=null,v=null,M=null,E=null,S=null,y=new jt(0,0,0),A=0,T=!1,w=null,b=null,C=null,I=null,L=null,It.set(0,0,n.canvas.width,n.canvas.height),Vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:nt,bindFramebuffer:lt,drawBuffers:dt,useProgram:Ct,setBlending:Zt,setMaterial:Dt,setFlipSided:Ot,setCullFace:bt,setLineWidth:j,setPolygonOffset:at,setScissorTest:ft,activeTexture:zt,bindTexture:X,unbindTexture:F,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:Ft,texImage3D:mt,updateUBOMapping:Xt,uniformBlockBinding:Mt,texStorage2D:ct,texStorage3D:_t,texSubImage2D:Q,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Lt,scissor:wt,viewport:Jt,reset:Ut}}function W_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(F,P){return u?new OffscreenCanvas(F,P):Rr("canvas")}function m(F,P,W){let Q=1,it=X(F);if((it.width>W||it.height>W)&&(Q=W/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let K=Math.floor(Q*it.width),Lt=Math.floor(Q*it.height);f===void 0&&(f=d(K,Lt));let ct=P?d(K,Lt):f;return ct.width=K,ct.height=Lt,ct.getContext("2d").drawImage(F,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Lt+")."),ct}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),F;return F}function x(F){return F.generateMipmaps}function g(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,P,W,Q,it=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let K=P;if(P===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),P===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),P===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),P===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),P===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),P===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),P===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),P===n.RGBA){let Lt=it?ya:_e.getTransfer(Q);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Lt===Te?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(F,P){let W;return F?P===null||P===ns||P===Vr?W=n.DEPTH24_STENCIL8:P===Gn?W=n.DEPTH32F_STENCIL8:P===Or&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ns||P===Vr?W=n.DEPTH_COMPONENT24:P===Gn?W=n.DEPTH_COMPONENT32F:P===Or&&(W=n.DEPTH_COMPONENT16),W}function E(F,P){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mn&&F.minFilter!==Ge?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function S(F){let P=F.target;P.removeEventListener("dispose",S),A(P),P.isVideoTexture&&h.delete(P)}function y(F){let P=F.target;P.removeEventListener("dispose",y),w(P)}function A(F){let P=i.get(F);if(P.__webglInit===void 0)return;let W=F.source,Q=p.get(W);if(Q){let it=Q[P.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(F),Object.keys(Q).length===0&&p.delete(W)}i.remove(F)}function T(F){let P=i.get(F);n.deleteTexture(P.__webglTexture);let W=F.source,Q=p.get(W);delete Q[P.__cacheKey],a.memory.textures--}function w(F){let P=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(P.__webglFramebuffer[Q]))for(let it=0;it<P.__webglFramebuffer[Q].length;it++)n.deleteFramebuffer(P.__webglFramebuffer[Q][it]);else n.deleteFramebuffer(P.__webglFramebuffer[Q]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Q])}else{if(Array.isArray(P.__webglFramebuffer))for(let Q=0;Q<P.__webglFramebuffer.length;Q++)n.deleteFramebuffer(P.__webglFramebuffer[Q]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Q=0;Q<P.__webglColorRenderbuffer.length;Q++)P.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Q]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=F.textures;for(let Q=0,it=W.length;Q<it;Q++){let K=i.get(W[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(W[Q])}i.remove(F)}let b=0;function C(){b=0}function I(){let F=b;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),b+=1,F}function L(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function N(F,P){let W=i.get(F);if(F.isVideoTexture&&ft(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(W,F,P);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+P)}function D(F,P){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){H(W,F,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+P)}function R(F,P){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){H(W,F,P);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+P)}function k(F,P){let W=i.get(F);if(F.version>0&&W.__version!==F.version){$(W,F,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+P)}let O={[sn]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},z={[Mn]:n.NEAREST,[$d]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},J={[Kd]:n.NEVER,[rp]:n.ALWAYS,[tp]:n.LESS,[nu]:n.LEQUAL,[ep]:n.EQUAL,[sp]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function ut(F,P){if(P.type===Gn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ge||P.magFilter===Rl||P.magFilter===ka||P.magFilter===ci||P.minFilter===Ge||P.minFilter===Rl||P.minFilter===ka||P.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,O[P.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,O[P.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,O[P.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,z[P.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,z[P.minFilter]),P.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Mn||P.minFilter!==ka&&P.minFilter!==ci||P.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function It(F,P){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",S));let Q=P.source,it=p.get(Q);it===void 0&&(it={},p.set(Q,it));let K=L(P);if(K!==F.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[K].usedTimes++;let Lt=it[F.__cacheKey];Lt!==void 0&&(it[F.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(P)),F.__cacheKey=K,F.__webglTexture=it[K].texture}return W}function Vt(F,P,W){return Math.floor(Math.floor(F/W)/P)}function st(F,P,W,Q){let K=F.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,W,Q,P.data);else{K.sort((mt,wt)=>mt.start-wt.start);let Lt=0;for(let mt=1;mt<K.length;mt++){let wt=K[Lt],Jt=K[mt],Xt=wt.start+wt.count,Mt=Vt(Jt.start,P.width,4),Ut=Vt(wt.start,P.width,4);Jt.start<=Xt+1&&Mt===Ut&&Vt(Jt.start+Jt.count-1,P.width,4)===Mt?wt.count=Math.max(wt.count,Jt.start+Jt.count-wt.start):(++Lt,K[Lt]=Jt)}K.length=Lt+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),_t=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let mt=0,wt=K.length;mt<wt;mt++){let Jt=K[mt],Xt=Math.floor(Jt.start/4),Mt=Math.ceil(Jt.count/4),Ut=Xt%P.width,G=Math.floor(Xt/P.width),pt=Mt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Ut,G,pt,yt,W,Q,P.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function H(F,P,W){let Q=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Q=n.TEXTURE_3D);let it=It(F,P),K=P.source;e.bindTexture(Q,F.__webglTexture,n.TEXTURE0+W);let Lt=i.get(K);if(K.version!==Lt.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let ct=_e.getPrimaries(_e.workingColorSpace),_t=P.colorSpace===Fi?null:_e.getPrimaries(P.colorSpace),Ft=P.colorSpace===Fi||ct===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let mt=m(P.image,!1,s.maxTextureSize);mt=zt(P,mt);let wt=r.convert(P.format,P.colorSpace),Jt=r.convert(P.type),Xt=v(P.internalFormat,wt,Jt,P.colorSpace,P.isVideoTexture);ut(Q,P);let Mt,Ut=P.mipmaps,G=P.isVideoTexture!==!0,pt=Lt.__version===void 0||it===!0,yt=K.dataReady,Rt=E(P,mt);if(P.isDepthTexture)Xt=M(P.format===Gr,P.type),pt&&(G?e.texStorage2D(n.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,wt,Jt,null));else if(P.isDataTexture)if(Ut.length>0){G&&pt&&e.texStorage2D(n.TEXTURE_2D,Rt,Xt,Ut[0].width,Ut[0].height);for(let ht=0,ot=Ut.length;ht<ot;ht++)Mt=Ut[ht],G?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,Jt,Mt.data):e.texImage2D(n.TEXTURE_2D,ht,Xt,Mt.width,Mt.height,0,wt,Jt,Mt.data);P.generateMipmaps=!1}else G?(pt&&e.texStorage2D(n.TEXTURE_2D,Rt,Xt,mt.width,mt.height),yt&&st(P,mt,wt,Jt)):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,wt,Jt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){G&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Xt,Ut[0].width,Ut[0].height,mt.depth);for(let ht=0,ot=Ut.length;ht<ot;ht++)if(Mt=Ut[ht],P.format!==yn)if(wt!==null)if(G){if(yt)if(P.layerUpdates.size>0){let Wt=hu(Mt.width,Mt.height,P.format,P.type);for(let re of P.layerUpdates){let Ie=Mt.data.subarray(re*Wt/Mt.data.BYTES_PER_ELEMENT,(re+1)*Wt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,re,Mt.width,Mt.height,1,wt,Ie)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,mt.depth,wt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,Xt,Mt.width,Mt.height,mt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,mt.depth,wt,Jt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,Xt,Mt.width,Mt.height,mt.depth,0,wt,Jt,Mt.data)}else{G&&pt&&e.texStorage2D(n.TEXTURE_2D,Rt,Xt,Ut[0].width,Ut[0].height);for(let ht=0,ot=Ut.length;ht<ot;ht++)Mt=Ut[ht],P.format!==yn?wt!==null?G?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,Xt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,Jt,Mt.data):e.texImage2D(n.TEXTURE_2D,ht,Xt,Mt.width,Mt.height,0,wt,Jt,Mt.data)}else if(P.isDataArrayTexture)if(G){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Xt,mt.width,mt.height,mt.depth),yt)if(P.layerUpdates.size>0){let ht=hu(mt.width,mt.height,P.format,P.type);for(let ot of P.layerUpdates){let Wt=mt.data.subarray(ot*ht/mt.data.BYTES_PER_ELEMENT,(ot+1)*ht/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,mt.width,mt.height,1,wt,Jt,Wt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,Jt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,wt,Jt,mt.data);else if(P.isData3DTexture)G?(pt&&e.texStorage3D(n.TEXTURE_3D,Rt,Xt,mt.width,mt.height,mt.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,Jt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,wt,Jt,mt.data);else if(P.isFramebufferTexture){if(pt)if(G)e.texStorage2D(n.TEXTURE_2D,Rt,Xt,mt.width,mt.height);else{let ht=mt.width,ot=mt.height;for(let Wt=0;Wt<Rt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,Xt,ht,ot,0,wt,Jt,null),ht>>=1,ot>>=1}}else if(Ut.length>0){if(G&&pt){let ht=X(Ut[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Xt,ht.width,ht.height)}for(let ht=0,ot=Ut.length;ht<ot;ht++)Mt=Ut[ht],G?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,wt,Jt,Mt):e.texImage2D(n.TEXTURE_2D,ht,Xt,wt,Jt,Mt);P.generateMipmaps=!1}else if(G){if(pt){let ht=X(mt);e.texStorage2D(n.TEXTURE_2D,Rt,Xt,ht.width,ht.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Jt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Xt,wt,Jt,mt);x(P)&&g(Q),Lt.__version=K.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function $(F,P,W){if(P.image.length!==6)return;let Q=It(F,P),it=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+W);let K=i.get(it);if(it.version!==K.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);let Lt=_e.getPrimaries(_e.workingColorSpace),ct=P.colorSpace===Fi?null:_e.getPrimaries(P.colorSpace),_t=P.colorSpace===Fi||Lt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ft=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,wt=[];for(let ot=0;ot<6;ot++)!Ft&&!mt?wt[ot]=m(P.image[ot],!0,s.maxCubemapSize):wt[ot]=mt?P.image[ot].image:P.image[ot],wt[ot]=zt(P,wt[ot]);let Jt=wt[0],Xt=r.convert(P.format,P.colorSpace),Mt=r.convert(P.type),Ut=v(P.internalFormat,Xt,Mt,P.colorSpace),G=P.isVideoTexture!==!0,pt=K.__version===void 0||Q===!0,yt=it.dataReady,Rt=E(P,Jt);ut(n.TEXTURE_CUBE_MAP,P);let ht;if(Ft){G&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Ut,Jt.width,Jt.height);for(let ot=0;ot<6;ot++){ht=wt[ot].mipmaps;for(let Wt=0;Wt<ht.length;Wt++){let re=ht[Wt];P.format!==yn?Xt!==null?G?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt,0,0,re.width,re.height,Xt,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt,Ut,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt,0,0,re.width,re.height,Xt,Mt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt,Ut,re.width,re.height,0,Xt,Mt,re.data)}}}else{if(ht=P.mipmaps,G&&pt){ht.length>0&&Rt++;let ot=X(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Ut,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(mt){G?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,wt[ot].width,wt[ot].height,Xt,Mt,wt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ut,wt[ot].width,wt[ot].height,0,Xt,Mt,wt[ot].data);for(let Wt=0;Wt<ht.length;Wt++){let Ie=ht[Wt].image[ot].image;G?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt+1,0,0,Ie.width,Ie.height,Xt,Mt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt+1,Ut,Ie.width,Ie.height,0,Xt,Mt,Ie.data)}}else{G?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Xt,Mt,wt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ut,Xt,Mt,wt[ot]);for(let Wt=0;Wt<ht.length;Wt++){let re=ht[Wt];G?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt+1,0,0,Xt,Mt,re.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Wt+1,Ut,Xt,Mt,re.image[ot])}}}x(P)&&g(n.TEXTURE_CUBE_MAP),K.__version=it.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function nt(F,P,W,Q,it,K){let Lt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),_t=v(W.internalFormat,Lt,ct,W.colorSpace),Ft=i.get(P),mt=i.get(W);if(mt.__renderTarget=P,!Ft.__hasExternalTextures){let wt=Math.max(1,P.width>>K),Jt=Math.max(1,P.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,_t,wt,Jt,P.depth,0,Lt,ct,null):e.texImage2D(it,K,_t,wt,Jt,0,Lt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),at(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,it,mt.__webglTexture,0,j(P)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,it,mt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(F,P,W){if(n.bindRenderbuffer(n.RENDERBUFFER,F),P.depthBuffer){let Q=P.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,K=M(P.stencilBuffer,it),Lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=j(P);at(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,K,P.width,P.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,K,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,K,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,F)}else{let Q=P.textures;for(let it=0;it<Q.length;it++){let K=Q[it],Lt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),_t=v(K.internalFormat,Lt,ct,K.colorSpace),Ft=j(P);W&&at(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,_t,P.width,P.height):at(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,_t,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,_t,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(P.depthTexture);Q.__renderTarget=P,(!Q.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),N(P.depthTexture,0);let it=Q.__webglTexture,K=j(P);if(P.depthTexture.format===Er)at(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(P.depthTexture.format===Gr)at(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ct(F){let P=i.get(F),W=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Q){let it=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),P.__depthDisposeCallback=it}P.__boundDepthTexture=Q}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Q=F.texture.mipmaps;Q&&Q.length>0?dt(P.__webglFramebuffer[0],F):dt(P.__webglFramebuffer,F)}else if(W){P.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Q]),P.__webglDepthbuffer[Q]===void 0)P.__webglDepthbuffer[Q]=n.createRenderbuffer(),lt(P.__webglDepthbuffer[Q],F,!1);else{let it=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{let Q=F.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),lt(P.__webglDepthbuffer,F,!1);else{let it=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(F,P,W){let Q=i.get(F);P!==void 0&&nt(Q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ct(F)}function B(F){let P=F.texture,W=i.get(F),Q=i.get(P);F.addEventListener("dispose",y);let it=F.textures,K=F.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=P.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let _t=0;_t<P.mipmaps.length;_t++)W.__webglFramebuffer[ct][_t]=n.createFramebuffer()}else W.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<P.mipmaps.length;ct++)W.__webglFramebuffer[ct]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ct=0,_t=it.length;ct<_t;ct++){let Ft=i.get(it[ct]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&at(F)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){let _t=it[ct];W.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);let Ft=r.convert(_t.format,_t.colorSpace),mt=r.convert(_t.type),wt=v(_t.internalFormat,Ft,mt,_t.colorSpace,F.isXRRenderTarget===!0),Jt=j(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,wt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(n.TEXTURE_CUBE_MAP,P);for(let ct=0;ct<6;ct++)if(P.mipmaps&&P.mipmaps.length>0)for(let _t=0;_t<P.mipmaps.length;_t++)nt(W.__webglFramebuffer[ct][_t],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else nt(W.__webglFramebuffer[ct],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);x(P)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ct=0,_t=it.length;ct<_t;ct++){let Ft=it[ct],mt=i.get(Ft),wt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(wt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,mt.__webglTexture),ut(wt,Ft),nt(W.__webglFramebuffer,F,Ft,n.COLOR_ATTACHMENT0+ct,wt,0),x(Ft)&&g(wt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),ut(ct,P),P.mipmaps&&P.mipmaps.length>0)for(let _t=0;_t<P.mipmaps.length;_t++)nt(W.__webglFramebuffer[_t],F,P,n.COLOR_ATTACHMENT0,ct,_t);else nt(W.__webglFramebuffer,F,P,n.COLOR_ATTACHMENT0,ct,0);x(P)&&g(ct),e.unbindTexture()}F.depthBuffer&&Ct(F)}function Zt(F){let P=F.textures;for(let W=0,Q=P.length;W<Q;W++){let it=P[W];if(x(it)){let K=_(F),Lt=i.get(it).__webglTexture;e.bindTexture(K,Lt),g(K),e.unbindTexture()}}}let Dt=[],Ot=[];function bt(F){if(F.samples>0){if(at(F)===!1){let P=F.textures,W=F.width,Q=F.height,it=n.COLOR_BUFFER_BIT,K=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(F),ct=P.length>1;if(ct)for(let Ft=0;Ft<P.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let _t=F.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ft=0;Ft<P.length;Ft++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ft]);let mt=i.get(P[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,it,n.NEAREST),c===!0&&(Dt.length=0,Ot.length=0,Dt.push(n.COLOR_ATTACHMENT0+Ft),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Dt.push(K),Ot.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Ft=0;Ft<P.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ft]);let mt=i.get(P[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let P=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function j(F){return Math.min(s.maxSamples,F.samples)}function at(F){let P=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ft(F){let P=a.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function zt(F,P){let W=F.colorSpace,Q=F.format,it=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==_s&&W!==Fi&&(_e.getTransfer(W)===Te?(Q!==yn||it!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function X(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=R,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=at}function q_(n,t){function e(i,s=Fi){let r,a=_e.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===is)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===yn)return n.RGBA;if(i===Er)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===hi)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===Ls)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===za||i===Na||i===Ba||i===Oa)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Nl||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Vl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Wl||i===ql||i===Xl||i===Yl||i===Zl||i===$l||i===jl||i===Ql||i===Jl||i===Kl||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:X_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding<"u",x=new wu,g={},_=e.getContextAttributes(),v=null,M=null,E=[],S=[],y=new Yt,A=null,T=new rn;T.viewport=new me;let w=new rn;w.viewport=new me;let b=[T,w],C=new xl,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let $=E[H];return $===void 0&&($=new Dr,E[H]=$),$.getTargetRaySpace()},this.getControllerGrip=function(H){let $=E[H];return $===void 0&&($=new Dr,E[H]=$),$.getGripSpace()},this.getHand=function(H){let $=E[H];return $===void 0&&($=new Dr,E[H]=$),$.getHandSpace()};function N(H){let $=S.indexOf(H.inputSource);if($===-1)return;let nt=E[$];nt!==void 0&&(nt.update(H.inputSource,H.frame,l||a),nt.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",R);for(let H=0;H<E.length;H++){let $=S[H];$!==null&&(S[H]=null,E[H].disconnect($))}I=null,L=null,x.reset();for(let H in g)delete g[H];t.setRenderTarget(v),u=null,p=null,f=null,s=null,M=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,lt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Gr:Er,lt=_.stencil?Vr:ns);let Ct={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ct),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new On(p.textureWidth,p.textureHeight,{format:yn,type:Jn,depthTexture:new Ea(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new On(u.framebufferWidth,u.framebufferHeight,{format:yn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(H){for(let $=0;$<H.removed.length;$++){let nt=H.removed[$],lt=S.indexOf(nt);lt>=0&&(S[lt]=null,E[lt].disconnect(nt))}for(let $=0;$<H.added.length;$++){let nt=H.added[$],lt=S.indexOf(nt);if(lt===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=S.length){S.push(nt),lt=Ct;break}else if(S[Ct]===null){S[Ct]=nt,lt=Ct;break}if(lt===-1)break}let dt=E[lt];dt&&dt.connect(nt)}}let k=new V,O=new V;function z(H,$,nt){k.setFromMatrixPosition($.matrixWorld),O.setFromMatrixPosition(nt.matrixWorld);let lt=k.distanceTo(O),dt=$.projectionMatrix.elements,Ct=nt.projectionMatrix.elements,Et=dt[14]/(dt[10]-1),B=dt[14]/(dt[10]+1),Zt=(dt[9]+1)/dt[5],Dt=(dt[9]-1)/dt[5],Ot=(dt[8]-1)/dt[0],bt=(Ct[8]+1)/Ct[0],j=Et*Ot,at=Et*bt,ft=lt/(-Ot+bt),zt=ft*-Ot;if($.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(zt),H.translateZ(ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),dt[10]===-1)H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let X=Et+ft,F=B+ft,P=j-zt,W=at+(lt-zt),Q=Zt*B/F*X,it=Dt*B/F*X;H.projectionMatrix.makePerspective(P,W,Q,it,X,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function J(H,$){$===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices($.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let $=H.near,nt=H.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),C.near=w.near=T.near=$,C.far=w.far=T.far=nt,(I!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,L=C.far),C.layers.mask=H.layers.mask|6,T.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let lt=H.parent,dt=C.cameras;J(C,lt);for(let Ct=0;Ct<dt.length;Ct++)J(dt[Ct],lt);dt.length===2?z(C,T,w):C.projectionMatrix.copy(T.projectionMatrix),ut(H,C,lt)};function ut(H,$,nt){nt===null?H.matrix.copy($.matrixWorld):(H.matrix.copy(nt.matrixWorld),H.matrix.invert(),H.matrix.multiply($.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Cr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(H){c=H,p!==null&&(p.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(H){return g[H]};let It=null;function Vt(H,$){if(h=$.getViewerPose(l||a),d=$,h!==null){let nt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let lt=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let B=0;B<nt.length;B++){let Zt=nt[B],Dt=null;if(u!==null)Dt=u.getViewport(Zt);else{let bt=f.getViewSubImage(p,Zt);Dt=bt.viewport,B===0&&(t.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(M))}let Ot=b[B];Ot===void 0&&(Ot=new rn,Ot.layers.enable(B),Ot.viewport=new me,b[B]=Ot),Ot.matrix.fromArray(Zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),B===0&&(C.matrix.copy(Ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(Ot)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let B=f.getDepthInformation(nt[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(dt&&dt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let B=0;B<nt.length;B++){let Zt=nt[B].camera;if(Zt){let Dt=g[Zt];Dt||(Dt=new Ca,g[Zt]=Dt);let Ot=f.getCameraImage(Zt);Dt.sourceTexture=Ot}}}}for(let nt=0;nt<E.length;nt++){let lt=S[nt],dt=E[nt];lt!==null&&dt!==void 0&&dt.update(lt,$,l||a)}It&&It(H,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),d=null}let st=new Up;st.setAnimationLoop(Vt),this.setAnimationLoop=function(H){It=H},this.dispose=function(){}}},Us=new le,Z_=new qt;function $_(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,au(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&u(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,_,v):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Qe&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Qe&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(x.envMap.value=v,Us.copy(M),Us.x*=-1,Us.y*=-1,Us.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),x.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Us)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,_,v){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=v*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,_){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let M=v.program;i.uniformBlockBinding(_,M)}function l(_,v){let M=s[_.id];M===void 0&&(d(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",x));let E=v.program;i.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(p(_),r[_.id]=S)}function h(_){let v=f();_.__bindingPointIndex=v;let M=n.createBuffer(),E=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=s[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,y=M.length;S<y;S++){let A=Array.isArray(M[S])?M[S]:[M[S]];for(let T=0,w=A.length;T<w;T++){let b=A[T];if(u(b,S,T,E)===!0){let C=b.__offset,I=Array.isArray(b.value)?b.value:[b.value],L=0;for(let N=0;N<I.length;N++){let D=I[N],R=m(D);typeof D=="number"||typeof D=="boolean"?(b.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+L,b.__data)):D.isMatrix3?(b.__data[0]=D.elements[0],b.__data[1]=D.elements[1],b.__data[2]=D.elements[2],b.__data[3]=0,b.__data[4]=D.elements[3],b.__data[5]=D.elements[4],b.__data[6]=D.elements[5],b.__data[7]=0,b.__data[8]=D.elements[6],b.__data[9]=D.elements[7],b.__data[10]=D.elements[8],b.__data[11]=0):(D.toArray(b.__data,L),L+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,v,M,E){let S=_.value,y=v+"_"+M;if(E[y]===void 0)return typeof S=="number"||typeof S=="boolean"?E[y]=S:E[y]=S.clone(),!0;{let A=E[y];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[y]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function d(_){let v=_.uniforms,M=0,E=16;for(let y=0,A=v.length;y<A;y++){let T=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,b=T.length;w<b;w++){let C=T[w],I=Array.isArray(C.value)?C.value:[C.value];for(let L=0,N=I.length;L<N;L++){let D=I[L],R=m(D),k=M%E,O=k%R.boundary,z=k+O;M+=O,z!==0&&E-z<R.storage&&(M+=E-z),C.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=R.storage}}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function m(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var mc=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Ve;let S=0,y=0,A=null,T=-1,w=null,b=new me,C=new me,I=null,L=new jt(0),N=0,D=e.width,R=e.height,k=1,O=null,z=null,J=new me(0,0,D,R),ut=new me(0,0,D,R),It=!1,Vt=new zr,st=!1,H=!1,$=new qt,nt=new V,lt=new me,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Et(){return A===null?k:1}let B=i;function Zt(U,q){return e.getContext(U,q)}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){let q="webgl2";if(B=Zt(q,U),B===null)throw Zt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Dt,Ot,bt,j,at,ft,zt,X,F,P,W,Q,it,K,Lt,ct,_t,Ft,mt,wt,Jt,Xt,Mt,Ut;function G(){Dt=new pv(B),Dt.init(),Xt=new q_(B,Dt),Ot=new ov(B,Dt,t,Xt),bt=new H_(B,Dt),Ot.reversedDepthBuffer&&p&&bt.buffers.depth.setReversed(!0),j=new xv(B),at=new P_,ft=new W_(B,Dt,bt,at,Ot,Xt,j),zt=new cv(M),X=new dv(M),F=new w1(B),Mt=new rv(B,F),P=new mv(B,F,j,Mt),W=new vv(B,P,F,j),mt=new yv(B,Ot,ft),ct=new lv(at),Q=new R_(M,zt,X,Dt,Ot,Mt,ct),it=new $_(M,at),K=new L_,Lt=new N_(Dt),Ft=new sv(M,zt,X,bt,W,u,c),_t=new V_(M,W,Ot),Ut=new j_(B,j,Ot,bt),wt=new av(B,Dt,j),Jt=new gv(B,Dt,j),j.programs=Q.programs,M.capabilities=Ot,M.extensions=Dt,M.properties=at,M.renderLists=K,M.shadowMap=_t,M.state=bt,M.info=j}G();let pt=new Su(M,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=Dt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Dt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(D,R,!1))},this.getSize=function(U){return U.set(D,R)},this.setSize=function(U,q,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,R=q,e.width=Math.floor(U*k),e.height=Math.floor(q*k),tt===!0&&(e.style.width=U+"px",e.style.height=q+"px"),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(D*k,R*k).floor()},this.setDrawingBufferSize=function(U,q,tt){D=U,R=q,k=tt,e.width=Math.floor(U*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(b)},this.getViewport=function(U){return U.copy(J)},this.setViewport=function(U,q,tt,et){U.isVector4?J.set(U.x,U.y,U.z,U.w):J.set(U,q,tt,et),bt.viewport(b.copy(J).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,q,tt,et){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,q,tt,et),bt.scissor(C.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(U){bt.setScissorTest(It=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){z=U},this.getClearColor=function(U){return U.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,tt=!0){let et=0;if(U){let Z=!1;if(A!==null){let gt=A.texture.format;Z=gt===Ul||gt===Fl||gt===Dl}if(Z){let gt=A.texture.type,Tt=gt===Jn||gt===ns||gt===Or||gt===Vr||gt===Il||gt===Ll,Gt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),te=Gt.r,ee=Gt.g,Qt=Gt.b;Tt?(d[0]=te,d[1]=ee,d[2]=Qt,d[3]=Nt,B.clearBufferuiv(B.COLOR,0,d)):(m[0]=te,m[1]=ee,m[2]=Qt,m[3]=Nt,B.clearBufferiv(B.COLOR,0,m))}else et|=B.COLOR_BUFFER_BIT}q&&(et|=B.DEPTH_BUFFER_BIT),tt&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ft.dispose(),K.dispose(),Lt.dispose(),at.dispose(),zt.dispose(),X.dispose(),W.dispose(),Mt.dispose(),Ut.dispose(),Q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",si),pt.removeEventListener("sessionend",Lf),us.stop()};function yt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=j.autoReset,q=_t.enabled,tt=_t.autoUpdate,et=_t.needsUpdate,Z=_t.type;G(),j.autoReset=U,_t.enabled=q,_t.autoUpdate=tt,_t.needsUpdate=et,_t.type=Z}function ht(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ot(U){let q=U.target;q.removeEventListener("dispose",ot),Wt(q)}function Wt(U){re(U),at.remove(U)}function re(U){let q=at.get(U).programs;q!==void 0&&(q.forEach(function(tt){Q.releaseProgram(tt)}),U.isShaderMaterial&&Q.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,tt,et,Z,gt){q===null&&(q=dt);let Tt=Z.isMesh&&Z.matrixWorld.determinant()<0,Gt=gg(U,q,tt,et,Z);bt.setMaterial(et,Tt);let Nt=tt.index,te=1;if(et.wireframe===!0){if(Nt=P.getWireframeAttribute(tt),Nt===void 0)return;te=2}let ee=tt.drawRange,Qt=tt.attributes.position,pe=ee.start*te,Ee=(ee.start+ee.count)*te;gt!==null&&(pe=Math.max(pe,gt.start*te),Ee=Math.min(Ee,(gt.start+gt.count)*te)),Nt!==null?(pe=Math.max(pe,0),Ee=Math.min(Ee,Nt.count)):Qt!=null&&(pe=Math.max(pe,0),Ee=Math.min(Ee,Qt.count));let Oe=Ee-pe;if(Oe<0||Oe===1/0)return;Mt.setup(Z,et,Gt,tt,Nt);let Ue,Ce=wt;if(Nt!==null&&(Ue=F.get(Nt),Ce=Jt,Ce.setIndex(Ue)),Z.isMesh)et.wireframe===!0?(bt.setLineWidth(et.wireframeLinewidth*Et()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(Z.isLine){let Kt=et.linewidth;Kt===void 0&&(Kt=1),bt.setLineWidth(Kt*Et()),Z.isLineSegments?Ce.setMode(B.LINES):Z.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else Z.isPoints?Ce.setMode(B.POINTS):Z.isSprite&&Ce.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Kt=Z._multiDrawStarts,Ne=Z._multiDrawCounts,Me=Z._multiDrawCount,Tn=Nt?F.get(Nt).bytesPerElement:1,or=at.get(et).currentProgram.getUniforms();for(let An=0;An<Me;An++)or.setValue(B,"_gl_DrawID",An),Ce.render(Kt[An]/Tn,Ne[An])}else if(Z.isInstancedMesh)Ce.renderInstances(pe,Oe,Z.count);else if(tt.isInstancedBufferGeometry){let Kt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ne=Math.min(tt.instanceCount,Kt);Ce.renderInstances(pe,Oe,Ne)}else Ce.render(pe,Oe)};function Ie(U,q,tt){U.transparent===!0&&U.side===ze&&U.forceSinglePass===!1?(U.side=Qe,U.needsUpdate=!0,xo(U,q,tt),U.side=Ri,U.needsUpdate=!0,xo(U,q,tt),U.side=ze):xo(U,q,tt)}this.compile=function(U,q,tt=null){tt===null&&(tt=U),g=Lt.get(tt),g.init(q),v.push(g),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),U!==tt&&U.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let et=new Set;return U.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let gt=Z.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){let Gt=gt[Tt];Ie(Gt,tt,Z),et.add(Gt)}else Ie(gt,tt,Z),et.add(gt)}),g=v.pop(),et},this.compileAsync=function(U,q,tt=null){let et=this.compile(U,q,tt);return new Promise(Z=>{function gt(){if(et.forEach(function(Tt){at.get(Tt).currentProgram.isReady()&&et.delete(Tt)}),et.size===0){Z(U);return}setTimeout(gt,10)}Dt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let we=null;function Mi(U){we&&we(U)}function si(){us.stop()}function Lf(){us.start()}let us=new Up;us.setAnimationLoop(Mi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(U){we=U,pt.setAnimationLoop(U),U===null?us.stop():us.start()},pt.addEventListener("sessionstart",si),pt.addEventListener("sessionend",Lf),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,q,A),g=Lt.get(U,v.length),g.init(q),v.push(g),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Vt.setFromProjectionMatrix($,jn,q.reversedDepth),H=this.localClippingEnabled,st=ct.init(this.clippingPlanes,H),x=K.get(U,_.length),x.init(),_.push(x),pt.enabled===!0&&pt.isPresenting===!0){let gt=M.xr.getDepthSensingMesh();gt!==null&&sh(gt,q,-1/0,M.sortObjects)}sh(U,q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(O,z),Ct=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ct&&Ft.addToRenderList(x,U),this.info.render.frame++,st===!0&&ct.beginShadows();let tt=g.state.shadowsArray;_t.render(tt,U,q),st===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,Z=x.transmissive;if(g.setupLights(),q.isArrayCamera){let gt=q.cameras;if(Z.length>0)for(let Tt=0,Gt=gt.length;Tt<Gt;Tt++){let Nt=gt[Tt];Ff(et,Z,U,Nt)}Ct&&Ft.render(U);for(let Tt=0,Gt=gt.length;Tt<Gt;Tt++){let Nt=gt[Tt];Df(x,U,Nt,Nt.viewport)}}else Z.length>0&&Ff(et,Z,U,q),Ct&&Ft.render(U),Df(x,U,q);A!==null&&y===0&&(ft.updateMultisampleRenderTarget(A),ft.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(M,U,q),Mt.resetDefaultState(),T=-1,w=null,v.pop(),v.length>0?(g=v[v.length-1],st===!0&&ct.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function sh(U,q,tt,et){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)tt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Vt.intersectsSprite(U)){et&&lt.setFromMatrixPosition(U.matrixWorld).applyMatrix4($);let Tt=W.update(U),Gt=U.material;Gt.visible&&x.push(U,Tt,Gt,tt,lt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Vt.intersectsObject(U))){let Tt=W.update(U),Gt=U.material;if(et&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),lt.copy(U.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),lt.copy(Tt.boundingSphere.center)),lt.applyMatrix4(U.matrixWorld).applyMatrix4($)),Array.isArray(Gt)){let Nt=Tt.groups;for(let te=0,ee=Nt.length;te<ee;te++){let Qt=Nt[te],pe=Gt[Qt.materialIndex];pe&&pe.visible&&x.push(U,Tt,pe,tt,lt.z,Qt)}}else Gt.visible&&x.push(U,Tt,Gt,tt,lt.z,null)}}let gt=U.children;for(let Tt=0,Gt=gt.length;Tt<Gt;Tt++)sh(gt[Tt],q,tt,et)}function Df(U,q,tt,et){let Z=U.opaque,gt=U.transmissive,Tt=U.transparent;g.setupLightsView(tt),st===!0&&ct.setGlobalState(M.clippingPlanes,tt),et&&bt.viewport(b.copy(et)),Z.length>0&&go(Z,q,tt),gt.length>0&&go(gt,q,tt),Tt.length>0&&go(Tt,q,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ff(U,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new On(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?is:Jn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let gt=g.state.transmissionRenderTarget[et.id],Tt=et.viewport||b;gt.setSize(Tt.z*M.transmissionResolutionScale,Tt.w*M.transmissionResolutionScale);let Gt=M.getRenderTarget(),Nt=M.getActiveCubeFace(),te=M.getActiveMipmapLevel();M.setRenderTarget(gt),M.getClearColor(L),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),Ct&&Ft.render(tt);let ee=M.toneMapping;M.toneMapping=Di;let Qt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),st===!0&&ct.setGlobalState(M.clippingPlanes,et),go(U,tt,et),ft.updateMultisampleRenderTarget(gt),ft.updateRenderTargetMipmap(gt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ee=0,Oe=q.length;Ee<Oe;Ee++){let Ue=q[Ee],Ce=Ue.object,Kt=Ue.geometry,Ne=Ue.material,Me=Ue.group;if(Ne.side===ze&&Ce.layers.test(et.layers)){let Tn=Ne.side;Ne.side=Qe,Ne.needsUpdate=!0,Uf(Ce,tt,et,Kt,Ne,Me),Ne.side=Tn,Ne.needsUpdate=!0,pe=!0}}pe===!0&&(ft.updateMultisampleRenderTarget(gt),ft.updateRenderTargetMipmap(gt))}M.setRenderTarget(Gt,Nt,te),M.setClearColor(L,N),Qt!==void 0&&(et.viewport=Qt),M.toneMapping=ee}function go(U,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,gt=U.length;Z<gt;Z++){let Tt=U[Z],Gt=Tt.object,Nt=Tt.geometry,te=Tt.group,ee=Tt.material;ee.allowOverride===!0&&et!==null&&(ee=et),Gt.layers.test(tt.layers)&&Uf(Gt,q,tt,Nt,ee,te)}}function Uf(U,q,tt,et,Z,gt){U.onBeforeRender(M,q,tt,et,Z,gt),U.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Z.onBeforeRender(M,q,tt,et,U,gt),Z.transparent===!0&&Z.side===ze&&Z.forceSinglePass===!1?(Z.side=Qe,Z.needsUpdate=!0,M.renderBufferDirect(tt,q,et,Z,U,gt),Z.side=Ri,Z.needsUpdate=!0,M.renderBufferDirect(tt,q,et,Z,U,gt),Z.side=ze):M.renderBufferDirect(tt,q,et,Z,U,gt),U.onAfterRender(M,q,tt,et,Z,gt)}function xo(U,q,tt){q.isScene!==!0&&(q=dt);let et=at.get(U),Z=g.state.lights,gt=g.state.shadowsArray,Tt=Z.state.version,Gt=Q.getParameters(U,Z.state,gt,q,tt),Nt=Q.getProgramCacheKey(Gt),te=et.programs;et.environment=U.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(U.isMeshStandardMaterial?X:zt).get(U.envMap||et.environment),et.envMapRotation=et.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,te===void 0&&(U.addEventListener("dispose",ot),te=new Map,et.programs=te);let ee=te.get(Nt);if(ee!==void 0){if(et.currentProgram===ee&&et.lightsStateVersion===Tt)return zf(U,Gt),ee}else Gt.uniforms=Q.getUniforms(U),U.onBeforeCompile(Gt,M),ee=Q.acquireProgram(Gt,Nt),te.set(Nt,ee),et.uniforms=Gt.uniforms;let Qt=et.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Qt.clippingPlanes=ct.uniform),zf(U,Gt),et.needsLights=yg(U),et.lightsStateVersion=Tt,et.needsLights&&(Qt.ambientLightColor.value=Z.state.ambient,Qt.lightProbe.value=Z.state.probe,Qt.directionalLights.value=Z.state.directional,Qt.directionalLightShadows.value=Z.state.directionalShadow,Qt.spotLights.value=Z.state.spot,Qt.spotLightShadows.value=Z.state.spotShadow,Qt.rectAreaLights.value=Z.state.rectArea,Qt.ltc_1.value=Z.state.rectAreaLTC1,Qt.ltc_2.value=Z.state.rectAreaLTC2,Qt.pointLights.value=Z.state.point,Qt.pointLightShadows.value=Z.state.pointShadow,Qt.hemisphereLights.value=Z.state.hemi,Qt.directionalShadowMap.value=Z.state.directionalShadowMap,Qt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qt.spotShadowMap.value=Z.state.spotShadowMap,Qt.spotLightMatrix.value=Z.state.spotLightMatrix,Qt.spotLightMap.value=Z.state.spotLightMap,Qt.pointShadowMap.value=Z.state.pointShadowMap,Qt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=ee,et.uniformsList=null,ee}function kf(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=qr.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function zf(U,q){let tt=at.get(U);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function gg(U,q,tt,et,Z){q.isScene!==!0&&(q=dt),ft.resetTextureUnits();let gt=q.fog,Tt=et.isMeshStandardMaterial?q.environment:null,Gt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_s,Nt=(et.isMeshStandardMaterial?X:zt).get(et.envMap||Tt),te=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ee=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Qt=!!tt.morphAttributes.position,pe=!!tt.morphAttributes.normal,Ee=!!tt.morphAttributes.color,Oe=Di;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=M.toneMapping);let Ue=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ce=Ue!==void 0?Ue.length:0,Kt=at.get(et),Ne=g.state.lights;if(st===!0&&(H===!0||U!==w)){let gn=U===w&&et.id===T;ct.setState(et,U,gn)}let Me=!1;et.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ne.state.version||Kt.outputColorSpace!==Gt||Z.isBatchedMesh&&Kt.batching===!1||!Z.isBatchedMesh&&Kt.batching===!0||Z.isBatchedMesh&&Kt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Kt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Kt.instancing===!1||!Z.isInstancedMesh&&Kt.instancing===!0||Z.isSkinnedMesh&&Kt.skinning===!1||!Z.isSkinnedMesh&&Kt.skinning===!0||Z.isInstancedMesh&&Kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Kt.instancingMorph===!1&&Z.morphTexture!==null||Kt.envMap!==Nt||et.fog===!0&&Kt.fog!==gt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==ct.numPlanes||Kt.numIntersection!==ct.numIntersection)||Kt.vertexAlphas!==te||Kt.vertexTangents!==ee||Kt.morphTargets!==Qt||Kt.morphNormals!==pe||Kt.morphColors!==Ee||Kt.toneMapping!==Oe||Kt.morphTargetsCount!==Ce)&&(Me=!0):(Me=!0,Kt.__version=et.version);let Tn=Kt.currentProgram;Me===!0&&(Tn=xo(et,q,Z));let or=!1,An=!1,sa=!1,Be=Tn.getUniforms(),zn=Kt.uniforms;if(bt.useProgram(Tn.program)&&(or=!0,An=!0,sa=!0),et.id!==T&&(T=et.id,An=!0),or||w!==U){bt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Be.setValue(B,"projectionMatrix",U.projectionMatrix),Be.setValue(B,"viewMatrix",U.matrixWorldInverse);let _n=Be.map.cameraPosition;_n!==void 0&&_n.setValue(B,nt.setFromMatrixPosition(U.matrixWorld)),Ot.logarithmicDepthBuffer&&Be.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Be.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,An=!0,sa=!0)}if(Z.isSkinnedMesh){Be.setOptional(B,Z,"bindMatrix"),Be.setOptional(B,Z,"bindMatrixInverse");let gn=Z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Be.setValue(B,"boneTexture",gn.boneTexture,ft))}Z.isBatchedMesh&&(Be.setOptional(B,Z,"batchingTexture"),Be.setValue(B,"batchingTexture",Z._matricesTexture,ft),Be.setOptional(B,Z,"batchingIdTexture"),Be.setValue(B,"batchingIdTexture",Z._indirectTexture,ft),Be.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Be.setValue(B,"batchingColorTexture",Z._colorsTexture,ft));let Nn=tt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&mt.update(Z,tt,Tn),(An||Kt.receiveShadow!==Z.receiveShadow)&&(Kt.receiveShadow=Z.receiveShadow,Be.setValue(B,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(zn.envMap.value=Nt,zn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(zn.envMapIntensity.value=q.environmentIntensity),An&&(Be.setValue(B,"toneMappingExposure",M.toneMappingExposure),Kt.needsLights&&xg(zn,sa),gt&&et.fog===!0&&it.refreshFogUniforms(zn,gt),it.refreshMaterialUniforms(zn,et,k,R,g.state.transmissionRenderTarget[U.id]),qr.upload(B,kf(Kt),zn,ft)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(qr.upload(B,kf(Kt),zn,ft),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Be.setValue(B,"center",Z.center),Be.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Be.setValue(B,"normalMatrix",Z.normalMatrix),Be.setValue(B,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let gn=et.uniformsGroups;for(let _n=0,rh=gn.length;_n<rh;_n++){let fs=gn[_n];Ut.update(fs,Tn),Ut.bind(fs,Tn)}}return Tn}function xg(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function yg(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,q,tt){let et=at.get(U);et.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),at.get(U.texture).__webglTexture=q,at.get(U.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let tt=at.get(U);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0};let vg=B.createFramebuffer();this.setRenderTarget=function(U,q=0,tt=0){A=U,S=q,y=tt;let et=!0,Z=null,gt=!1,Tt=!1;if(U){let Nt=at.get(U);if(Nt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)ft.setupRenderTarget(U);else if(Nt.__hasExternalTextures)ft.rebindTextures(U,at.get(U.texture).__webglTexture,at.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Qt=U.depthTexture;if(Nt.__boundDepthTexture!==Qt){if(Qt!==null&&at.has(Qt)&&(U.width!==Qt.image.width||U.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(U)}}let te=U.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Tt=!0);let ee=at.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?Z=ee[q][tt]:Z=ee[q],gt=!0):U.samples>0&&ft.useMultisampledRTT(U)===!1?Z=at.get(U).__webglMultisampledFramebuffer:Array.isArray(ee)?Z=ee[tt]:Z=ee,b.copy(U.viewport),C.copy(U.scissor),I=U.scissorTest}else b.copy(J).multiplyScalar(k).floor(),C.copy(ut).multiplyScalar(k).floor(),I=It;if(tt!==0&&(Z=vg),bt.bindFramebuffer(B.FRAMEBUFFER,Z)&&et&&bt.drawBuffers(U,Z),bt.viewport(b),bt.scissor(C),bt.setScissorTest(I),gt){let Nt=at.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,tt)}else if(Tt){let Nt=q;for(let te=0;te<U.textures.length;te++){let ee=at.get(U.textures[te]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+te,ee.__webglTexture,tt,Nt)}}else if(U!==null&&tt!==0){let Nt=at.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,tt)}T=-1},this.readRenderTargetPixels=function(U,q,tt,et,Z,gt,Tt,Gt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=at.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt){bt.bindFramebuffer(B.FRAMEBUFFER,Nt);try{let te=U.textures[Gt],ee=te.format,Qt=te.type;if(!Ot.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-et&&tt>=0&&tt<=U.height-Z&&(U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Gt),B.readPixels(q,tt,et,Z,Xt.convert(ee),Xt.convert(Qt),gt))}finally{let te=A!==null?at.get(A).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(U,q,tt,et,Z,gt,Tt,Gt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=at.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt)if(q>=0&&q<=U.width-et&&tt>=0&&tt<=U.height-Z){bt.bindFramebuffer(B.FRAMEBUFFER,Nt);let te=U.textures[Gt],ee=te.format,Qt=te.type;if(!Ot.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Gt),B.readPixels(q,tt,et,Z,Xt.convert(ee),Xt.convert(Qt),0);let Ee=A!==null?at.get(A).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,Ee);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await op(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.deleteBuffer(pe),B.deleteSync(Oe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,tt=0){let et=Math.pow(2,-tt),Z=Math.floor(U.image.width*et),gt=Math.floor(U.image.height*et),Tt=q!==null?q.x:0,Gt=q!==null?q.y:0;ft.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,Tt,Gt,Z,gt),bt.unbindTexture()};let _g=B.createFramebuffer(),Mg=B.createFramebuffer();this.copyTextureToTexture=function(U,q,tt=null,et=null,Z=0,gt=null){gt===null&&(Z!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=Z,Z=0):gt=0);let Tt,Gt,Nt,te,ee,Qt,pe,Ee,Oe,Ue=U.isCompressedTexture?U.mipmaps[gt]:U.image;if(tt!==null)Tt=tt.max.x-tt.min.x,Gt=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,te=tt.min.x,ee=tt.min.y,Qt=tt.isBox3?tt.min.z:0;else{let Nn=Math.pow(2,-Z);Tt=Math.floor(Ue.width*Nn),Gt=Math.floor(Ue.height*Nn),U.isDataArrayTexture?Nt=Ue.depth:U.isData3DTexture?Nt=Math.floor(Ue.depth*Nn):Nt=1,te=0,ee=0,Qt=0}et!==null?(pe=et.x,Ee=et.y,Oe=et.z):(pe=0,Ee=0,Oe=0);let Ce=Xt.convert(q.format),Kt=Xt.convert(q.type),Ne;q.isData3DTexture?(ft.setTexture3D(q,0),Ne=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ft.setTexture2DArray(q,0),Ne=B.TEXTURE_2D_ARRAY):(ft.setTexture2D(q,0),Ne=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let Me=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),or=B.getParameter(B.UNPACK_SKIP_PIXELS),An=B.getParameter(B.UNPACK_SKIP_ROWS),sa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,te),B.pixelStorei(B.UNPACK_SKIP_ROWS,ee),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let Be=U.isDataArrayTexture||U.isData3DTexture,zn=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let Nn=at.get(U),gn=at.get(q),_n=at.get(Nn.__renderTarget),rh=at.get(gn.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let fs=0;fs<Nt;fs++)Be&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.get(U).__webglTexture,Z,Qt+fs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.get(q).__webglTexture,gt,Oe+fs)),B.blitFramebuffer(te,ee,Tt,Gt,pe,Ee,Tt,Gt,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||U.isRenderTargetTexture||at.has(U)){let Nn=at.get(U),gn=at.get(q);bt.bindFramebuffer(B.READ_FRAMEBUFFER,_g),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mg);for(let _n=0;_n<Nt;_n++)Be?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nn.__webglTexture,Z,Qt+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nn.__webglTexture,Z),zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,gt,Oe+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,gt),Z!==0?B.blitFramebuffer(te,ee,Tt,Gt,pe,Ee,Tt,Gt,B.COLOR_BUFFER_BIT,B.NEAREST):zn?B.copyTexSubImage3D(Ne,gt,pe,Ee,Oe+_n,te,ee,Tt,Gt):B.copyTexSubImage2D(Ne,gt,pe,Ee,te,ee,Tt,Gt);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zn?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Ne,gt,pe,Ee,Oe,Tt,Gt,Nt,Ce,Kt,Ue.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,gt,pe,Ee,Oe,Tt,Gt,Nt,Ce,Ue.data):B.texSubImage3D(Ne,gt,pe,Ee,Oe,Tt,Gt,Nt,Ce,Kt,Ue):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,pe,Ee,Tt,Gt,Ce,Kt,Ue.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,pe,Ee,Ue.width,Ue.height,Ce,Ue.data):B.texSubImage2D(B.TEXTURE_2D,gt,pe,Ee,Tt,Gt,Ce,Kt,Ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,Me),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,or),B.pixelStorei(B.UNPACK_SKIP_ROWS,An),B.pixelStorei(B.UNPACK_SKIP_IMAGES,sa),gt===0&&q.generateMipmaps&&B.generateMipmap(Ne),bt.unbindTexture()},this.initRenderTarget=function(U){at.get(U).__webglFramebuffer===void 0&&ft.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ft.setTextureCube(U,0):U.isData3DTexture?ft.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ft.setTexture2DArray(U,0):ft.setTexture2D(U,0),bt.unbindTexture()},this.resetState=function(){S=0,y=0,A=null,bt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var qe=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,xc;function yc(){return xc||(xc=new oi().load(qe("stars.webp")),xc.wrapS=sn),xc}var ge={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},a={};for(let h in r)s[h]!==void 0&&(a[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:a});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},Q_={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function Au(n){let t=Q_[n];if(!t)throw new Error("Unknown texture format "+n);return t}function Op(n){let t=Au(n).sample;return t==="unfilterable-float"&&ge.hasFloat32Filterable?"float":t}var J_=0,Ns=class{constructor(t={}){this.id=J_++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return Op(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=ge.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;ge.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:a=null,x:o=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=Au(this.format).bytes,h=r||Math.max(1,this.width>>e),f=a||Math.max(1,this.height>>e),p=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),u=t instanceof ArrayBuffer?t:t.buffer,d=t instanceof ArrayBuffer?0:t.byteOffset;ge.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:o,y:c,z:i}},u,{offset:d,bytesPerRow:h*l,rowsPerImage:f},{width:h,height:f,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var Vp={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function K_(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!Vp[t[1]])throw new Error("Unsupported uniform type "+n);let e=Vp[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function Gp(n,t,e,i,s,r){let{base:a}=s,o=a.int?e:a.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){o[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(a.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){o[i]=r.r,o[i+1]=r.g,o[i+2]=r.b,a.n===4&&(o[i+3]=1);return}if(r.isVector2){o[i]=r.x,o[i+1]=r.y;return}if(r.isVector3){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z,o[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,a.n);c++)o[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var t2=0,ss=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=t2++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let o in e){let c=e[o],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,f=K_(l),p=f.base.align;r=Math.max(r,p),s=Math.ceil(s/p)*p;let u=f.count?Math.ceil(f.base.size/16)*16:f.base.size,d=f.count?u*f.count:f.base.size;this.layout[o]={offset:s,type:f,typeStr:l,stride:u,size:d},this.order.push(o),this.fields[o]={value:h!==void 0?h:e2(f)},s+=d}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(o,c)=>a.fields[c]&&a.fields[c].value,set:(o,c,l)=>(a.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let a=0;a<r.length;a++){let{name:o,o:c,type:l,stride:h,count:f,n:p}=r[a],u=s[o].value;if(typeof u=="number"){(l.base.int?i:l.base.uint?e:t)[c]=u;continue}if(f){if(!u)continue;if(typeof u[0]=="number"){let d=l.base.int?i:l.base.uint?e:t,m=Math.min(f,u.length/p);for(let x=0;x<m;x++){let g=c+x*h,_=x*p,v=Math.min(p,u.length-_);for(let M=0;M<v;M++)d[g+M]=u[_+M]}}else{let d=Math.min(f,u.length);for(let m=0;m<d;m++)Gp(t,e,i,c+m*h,l,u[m])}}else Gp(t,e,i,c,l,u)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=ge.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let a=0;a<i.length;a++)if(i[a]!==s[a]){r=!0;break}return r&&(s.set(i),ge.queue.writeBuffer(e,0,this.data)),e}};function e2(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var $p=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],n2=0,vc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:a=null}){this.id=n2++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[a||i2(r.structName)]={uniform:r}),this.isShaderModule=!0}};function i2(n){return n[0].toLowerCase()+n.slice(1)}function s2(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function Hp(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,a=o=>{o=o.trim();let c;if(c=/^!\s*(\w+)$/.exec(o))return!Wp(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(o)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(o)?o.split("||").some(l=>a(l)):/&&/.test(o)?o.split("&&").every(l=>a(l)):Wp(t[o])};for(let o of e){let c=o.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),f;l[1]==="ifdef"?f=t[l[2].trim()]!==void 0:l[1]==="ifndef"?f=t[l[2].trim()]===void 0:f=a(l[2]),s.push({active:h&&f,taken:f,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],f=!h.taken&&a(l[1]);h.active=h.parent&&f,h.taken=h.taken||f;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(o)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function Wp(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function Kn(n){return typeof n=="function"?n():n}function r2(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=Kn(t.storage),a=t.access||"read",o=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:a==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:a==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${a==="read"?"read":"read_write"}> ${n}: ${o};`}}if(t.storageTexture){let r=Kn(t.storageTexture),a=t.access||"write",o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:a==="write"?"write-only":a==="read"?"read-only":"read-write",format:r.format,viewDimension:o}},decl:`var ${n}: texture_storage_${o.replace("-","_")}<${r.format}, ${a}>;`}}if(t.texture){let r=Kn(t.texture),a=t.viewDimension||t.view?.dimension||r.defaultViewDimension,o=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(a);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${a.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:o,viewDimension:a,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function a2(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:Kn(n.uniformBuffer)};if(n.storage){let t=Kn(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return Kn(n.storageTexture).view(n.view||{dimension:n.viewDimension||Kn(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=Kn(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?ge.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var jp=0,Qp=1,Jp=2,Kp=3,o2=4;function l2(n){return n.uniform?jp:n.uniformBuffer?Qp:n.storage?Jp:n.storageTexture||n.texture?Kp:o2}var c2=4,qp=new Map;function h2(n,t){let e=JSON.stringify(n),i=qp.get(e);return i||(i=ge.device.createBindGroupLayout({label:t,entries:n}),qp.set(e,i)),i}var Ha=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(o=>r2(o,t[o],e)),s)for(let o=0;o<this.names.length;o++){let c=this.described[o].layout,l=s[this.names[o]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let o=0;o<this.names.length;o++){let c=this.described[o];r.has(this.names[o])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=h2(this.described.map((o,c)=>({binding:c,...o.layout})),i),this.group=null;let a=this.names.length;this._specs=this.names.map(o=>t[o]),this._kinds=this._specs.map(l2),this._blocks=this._specs.filter(o=>o.uniform).map(o=>o.uniform),this._objs=new Array(a).fill(null),this._vers=new Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,a=e.length;for(let h=0;h<a;h++){let f=e[h],p=null,u=0;switch(i[h]){case jp:p=f.uniform;break;case Qp:p=Kn(f.uniformBuffer);break;case Jp:p=Kn(f.storage),p.getGPU&&(p.getGPU(),u=p.version);break;case Kp:p=Kn(f.storageTexture||f.texture),p&&p.getGPU&&(p.getGPU(),u=p.version);break;default:p=f.sampler}s[h]=p,r[h]=u}let o=this._blocks;for(let h=0;h<o.length;h++)o[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let f=c[h];if(!(f===this._entry||!this._matches(f)))return this._entry=f,this.group=f.group,this.group}let l=new Array(a);for(let h=0;h<a;h++)l[h]={binding:h,resource:a2(e[h])};return this.group=ge.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>c2&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let a=0;a<e.length;a++)if(e[a]!==s[a]||i[a]!==r[a])return!1;return!0}},Eu=null,Yr=null;function tm(n){Eu=n,Yr=null}function em(n){if(Yr||(Yr={}),!Yr[n]){let t={frame:{uniform:Eu}};for(let[e,i,s]of $p)t[e]={sampler:i,samplerType:s};Yr[n]=new Ha(t,n,"group0-"+n)}return Yr[n]}var Xp=new WeakMap;function nm(n,t="render"){if(n===Eu)return em(t);let e=Xp.get(n);if(e||Xp.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,a]of $p)i[s]={sampler:r,samplerType:a};e[t]=new Ha(i,t,"group0-"+n.label)}return e[t]}function im({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:a=""}){let o=s2(n),c={};for(let m of o)for(let x in m.bindings){if(c[x]&&c[x]!==m.bindings[x]&&!u2(c[x],m.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${m.name})`);c[x]=m.bindings[x]}for(let m in t)c[m]=t[m];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let m="";for(let y of o)m+=y.code+`
`;let x=Hp(m+e,i),g=Yp(x,"vs"),_=/@fragment\s+fn\s+fs\b/.test(x)?Yp(x,"fs"):null;l={};for(let y in c)!g.has(y)&&(!_||_.has(y))?l[y]="fragment":_&&!_.has(y)&&g.has(y)&&(l[y]="vertex");h=new Set;let v=ge.limits||{},M=(v.maxUniformBuffersPerShaderStage||12)-2,E={vertex:v.maxStorageBuffersInVertexStage??4,fragment:v.maxStorageBuffersInFragmentStage??v.maxStorageBuffersPerShaderStage??8},S=(y,A)=>!l[y]||l[y]===A;for(let y of["fragment","vertex"]){let A=Object.keys(c).filter(b=>c[b].uniform&&S(b,y)&&!h.has(b)),T=Object.keys(c).filter(b=>(c[b].storage||h.has(b))&&S(b,y)).length;A.sort((b,C)=>(l[b]===y?0:1)-(l[C]===y?0:1));let w=A.length;for(let b of A){if(w<=M||T>=E[y])break;h.add(b),T++,w--}}}let f=new Ha(c,s,r+".g1",l,h),p=em(s),u=[...new Set([...p.structs(),...f.structs()])],d="";ge.features.has("shader-f16")&&i.F16&&(d+=`enable f16;
`),i.CLIP_DISTANCES&&(d+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(a)||(d+=`diagnostic( off, derivative_uniformity );
`),d+=a,d+=u.map(m=>m.wgsl).join(`
`)+`
`,d+=p.declarations(0)+`
`,d+=f.declarations(1)+`
`;for(let m of o)d+=`// ---- ${m.name}
${m.code}
`;return d+=e,{code:Hp(d,i),bindings:f,group0:p,modules:o}}function Yp(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let p=n[h];if(p==="{")l++;else if(p==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,a=[t],o=new Set;for(;a.length;){let c=a.pop();if(!(o.has(c)||!e.has(c))){o.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!o.has(l)&&a.push(l)}}return r}function u2(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var Zp=new Map;function sm(n,t){let e=Zp.get(n);return e||(e=ge.device.createShaderModule({label:t,code:n}),Zp.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(a=>a.type==="error");if(!s.length)return;let r=n.split(`
`);for(let a of s){let o=Math.max(0,a.lineNum-4),c=Math.min(r.length,a.lineNum+2),l=r.slice(o,c).map((h,f)=>`${o+f+1}${o+f+1===a.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${a.lineNum}:${a.linePos}): ${a.message}
${l}`)}}),e)}var KS=Math.PI/180,t3=180/Math.PI,f2=[];for(let n=0;n<256;n++)f2[n]=(n<16?"0":"")+n.toString(16);var Hn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hn.prototype.isVector2=!0;var fi=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=d2}static slerpFlat(t,e,i,s,r,a,o){let c=new n().fromArray(i,s),l=new n().fromArray(r,a);c.slerp(l,o).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),f=Math.sin(s/2),p=Math.sin(r/2);switch(a){case"XYZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"YXZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"ZXY":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"ZYX":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"YZX":this._x=h*c*l+o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l-h*f*p;break;case"XZY":this._x=h*c*l-o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l+h*f*p;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+a)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,f=t._w;if(o<0&&(c=-c,l=-l,h=-h,f=-f,o=-o),o>=1)return this;let p=1-o*o;if(p<=Number.EPSILON){let g=1-e;return this._w=g*a+e*f,this._x=g*i+e*c,this._y=g*s+e*l,this._z=g*r+e*h,this.normalize()}let u=Math.sqrt(p),d=Math.atan2(u,o),m=Math.sin((1-e)*d)/u,x=Math.sin(e*d)/u;return this._w=a*m+f*x,this._x=i*m+c*x,this._y=s*m+l*x,this._z=r*m+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function d2(){}fi.prototype.isQuaternion=!0;var rm=new fi,ae=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion(rm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ae.prototype.isVector3=!0;var Bs=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bs.prototype.isVector4=!0;var Os=2001,Cu=new ae,rs=new ae,_c=new ae,Ln=new ae,p2=new fi,am=new ae(1,1,1),om=new ae,ti=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cu.setFromMatrixColumn(t,0).length(),r=1/Cu.setFromMatrixColumn(t,1).length(),a=1/Cu.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(om,p2.setFromEuler(t,!1),am)}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(i,Ln),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(i,Ln)),rs.normalize(),_c.crossVectors(Ln,rs),s[0]=rs.x,s[4]=_c.x,s[8]=Ln.x,s[1]=rs.y,s[5]=_c.y,s[9]=Ln.y,s[2]=rs.z,s[6]=_c.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],_=i[3],v=i[7],M=i[11],E=i[15],S=s[0],y=s[4],A=s[8],T=s[12],w=s[1],b=s[5],C=s[9],I=s[13],L=s[2],N=s[6],D=s[10],R=s[14],k=s[3],O=s[7],z=s[11],J=s[15];return r[0]=a*S+o*w+c*L+l*k,r[4]=a*y+o*b+c*N+l*O,r[8]=a*A+o*C+c*D+l*z,r[12]=a*T+o*I+c*R+l*J,r[1]=h*S+f*w+p*L+u*k,r[5]=h*y+f*b+p*N+u*O,r[9]=h*A+f*C+p*D+u*z,r[13]=h*T+f*I+p*R+u*J,r[2]=d*S+m*w+x*L+g*k,r[6]=d*y+m*b+x*N+g*O,r[10]=d*A+m*C+x*D+g*z,r[14]=d*T+m*I+x*R+g*J,r[3]=_*S+v*w+M*L+E*k,r[7]=_*y+v*b+M*N+E*O,r[11]=_*A+v*C+M*D+E*z,r[15]=_*T+v*I+M*R+E*J,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15],_=p*g-u*x,v=f*g-u*m,M=f*x-p*m,E=h*g-u*d,S=h*x-p*d,y=h*m-f*d;return e*(o*_-c*v+l*M)-i*(a*_-c*E+l*S)+s*(a*v-o*E+l*y)-r*(a*M-o*S+c*y)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],_=e*o-i*a,v=e*c-s*a,M=e*l-r*a,E=i*c-s*o,S=i*l-r*o,y=s*l-r*c,A=h*m-f*d,T=h*x-p*d,w=h*g-u*d,b=f*x-p*m,C=f*g-u*m,I=p*g-u*x,L=_*I-v*C+M*b+E*w-S*T+y*A;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(o*I-c*C+l*b)*N,t[1]=(s*C-i*I-r*b)*N,t[2]=(m*y-x*S+g*E)*N,t[3]=(p*S-f*y-u*E)*N,t[4]=(c*w-a*I-l*T)*N,t[5]=(e*I-s*w+r*T)*N,t[6]=(x*M-d*y-g*v)*N,t[7]=(h*y-p*M+u*v)*N,t[8]=(a*C-o*w+l*A)*N,t[9]=(i*w-e*C-r*A)*N,t[10]=(d*S-m*M+g*_)*N,t[11]=(f*M-h*S-u*_)*N,t[12]=(o*T-a*b-c*A)*N,t[13]=(e*b-i*T+s*A)*N,t[14]=(m*v-d*E-x*_)*N,t[15]=(h*E-f*v+p*_)*N,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,_=c*l,v=c*h,M=c*f,E=i.x,S=i.y,y=i.z;return s[0]=(1-(m+g))*E,s[1]=(u+M)*E,s[2]=(d-v)*E,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(p+g))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(d+v)*y,s[9]=(x-_)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),a=Math.hypot(s[4],s[5],s[6]),o=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=m2.copy(this),l=c.elements,h=1/r,f=1/a,p=1/o;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=f,l[5]*=f,l[6]*=f,l[8]*=p,l[9]*=p,l[10]*=p,e.setFromRotationMatrix(c),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Os,c=!0){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m,x=a===1/0;if(c){if(o!==Os)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");d=x?0:r/(a-r),m=x?r:a*r/(a-r)}else o===Os?(d=x?-1:-a/(a-r),m=x?-r:-a*r/(a-r)):(d=x?-1:-(a+r)/(a-r),m=x?-2*r:-2*a*r/(a-r));return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Os,c=!0){let l=this.elements,h=1/(e-t),f=1/(i-s),p=1/(a-r),u=(e+t)*h,d=(i+s)*f,m,x;return c?(m=a*p,x=p):o===Os?(m=-r*p,x=-p):(m=-(a+r)*p,x=-2*p),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};ti.prototype.isMatrix4=!0;var m2=new ti;var lm=new ti,cm=new fi,Zr=n=>Math.max(-1,Math.min(1,n)),Wa=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=g2}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10],d=.9999999;switch(e){case"XYZ":this._y=Math.asin(Zr(o)),Math.abs(o)<d?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zr(h)),Math.abs(h)<d?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zr(p)),Math.abs(p)<d?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zr(f)),Math.abs(f)<d?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zr(c)),Math.abs(c)<d?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zr(a)),Math.abs(a)<d?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function g2(){}Wa.DEFAULT_ORDER="XYZ";Wa.prototype.isEuler=!0;var Vs=class n{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],_=s[1],v=s[4],M=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*m+o*_+c*E,r[3]=a*x+o*v+c*S,r[6]=a*g+o*M+c*y,r[1]=l*m+h*_+f*E,r[4]=l*x+h*v+f*S,r[7]=l*g+h*M+f*y,r[2]=p*m+u*_+d*E,r[5]=p*x+u*v+d*S,r[8]=p*g+u*M+d*y,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1)}scale(t,e){return this.premultiply(Ru.makeScale(t,e))}rotate(t){return this.premultiply(Ru.makeRotation(-t))}translate(t,e){return this.premultiply(Ru.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};Vs.prototype.isMatrix3=!0;var Ru=new Vs;var di="srgb",Xa="srgb-linear",Gs=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Dn=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,qa=n=>Math.max(0,Math.min(1,n)),x2=(n,t)=>(n%t+t)%t;function Pu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Mc={h:0,s:0,l:0},pi=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=Xa){return s===di&&(t=Gs(t),e=Gs(e),i=Gs(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=Xa){if(t=x2(t,1),e=qa(e),i=qa(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;return this.setRGB(Pu(a,r,t+1/3),Pu(a,r,t),Pu(a,r,t-1/3),s)}setStyle(t,e=di){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(Iu[t.toLowerCase()]!==void 0)return this.setHex(Iu[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=di){let e=this.r,i=this.g,s=this.b;return t===di&&(e=Dn(e),i=Dn(i),s=Dn(s)),Math.round(qa(e)*255)*65536+Math.round(qa(i)*255)*256+Math.round(qa(s)*255)}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xa){let i=this.r,s=this.g,r=this.b;e===di&&(i=Dn(i),s=Dn(s),r=Dn(r));let a=Math.max(i,s,r),o=Math.min(i,s,r),c=0,l=0,h=(o+a)/2;if(o!==a){let f=a-o;l=h<=.5?f/(a+o):f/(2-a-o),a===i?c=(s-r)/f+(s<r?6:0):a===s?c=(r-i)/f+2:c=(i-s)/f+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Xa){return t.r=this.r,t.g=this.g,t.b=this.b,e===di&&(t.r=Dn(t.r),t.g=Dn(t.g),t.b=Dn(t.b)),t}getStyle(t=di){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(Mc),this.setHSL(Mc.h+t,Mc.s+e,Mc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};pi.prototype.isColor=!0;var Iu={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};pi.NAMES=Iu;var mi=new ae,Ui=Array.from({length:8},()=>new ae),Hs=class n{constructor(t=new ae(1/0,1/0,1/0),e=new ae(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return mi.copy(e).multiplyScalar(.5),this.min.copy(t).sub(mi),this.max.copy(t).add(mi),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(mi.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),hm.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(hm)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return Ui[0].set(e.x,e.y,e.z).applyMatrix4(t),Ui[1].set(e.x,e.y,i.z).applyMatrix4(t),Ui[2].set(e.x,i.y,e.z).applyMatrix4(t),Ui[3].set(e.x,i.y,i.z).applyMatrix4(t),Ui[4].set(i.x,e.y,e.z).applyMatrix4(t),Ui[5].set(i.x,e.y,i.z).applyMatrix4(t),Ui[6].set(i.x,i.y,e.z).applyMatrix4(t),Ui[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(Ui)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};Hs.prototype.isBox3=!0;var hm=new Hs;var y2=new Hs,Lu=new ae,Ya=class n{constructor(t=new ae,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):y2.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lu.subVectors(t,this.center);let e=Lu.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lu,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};Ya.prototype.isSphere=!0;var um=new ae,v2=new ae,_2=new Vs,Za=class n{constructor(t=new ae(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=um.subVectors(i,e).cross(v2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||_2.getNormalMatrix(t),s=this.coplanarPoint(um).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};Za.prototype.isPlane=!0;var bc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let a=this.getPoint(r/t);s+=a.distanceTo(i),e.push(s),i=a}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],a=0,o=s-1;for(;a<=o;){let f=Math.floor(a+(o-a)/2),p=i[f]-r;if(p<0)a=f+1;else if(p>0)o=f-1;else{o=f;break}}let c=o;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new ae){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),a=this.getPoint(s),o=this.getPoint(r);return e.copy(o).sub(a).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new ae,s=[],r=[],a=[],o=new ae,c=new ti;for(let u=0;u<=t;u++)s[u]=this.getTangentAt(u/t,new ae);r[0]=new ae,a[0]=new ae;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Math.max(-1,Math.min(1,s[u-1].dot(s[u]))));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}};function fm(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function Du(n,t,e,i,s,r){fm(n,e,i,r*(i-t),r*(s-e))}function Fu(n,t,e,i,s,r,a,o){let c=(e-t)/r-(i-t)/(r+a)+(i-e)/a,l=(i-e)/a-(s-e)/(a+o)+(s-i)/o;c*=a,l*=a,fm(n,e,i,c,l)}var Uu=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),ku=[0,0,0,0],zu=[0,0,0,0],Nu=[0,0,0,0],b2=new ae,w2=new ae,wc=class n extends bc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new ae){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:c=b2.subVectors(i[0],i[1]).add(i[0]);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:l=w2.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);d<1e-4&&(d=1),u<1e-4&&(u=d),m<1e-4&&(m=d),Fu(ku,c.x,h.x,f.x,l.x,u,d,m),Fu(zu,c.y,h.y,f.y,l.y,u,d,m),Fu(Nu,c.z,h.z,f.z,l.z,u,d,m)}else Du(ku,c.x,h.x,f.x,l.x,this.tension),Du(zu,c.y,h.y,f.y,l.y,this.tension),Du(Nu,c.z,h.z,f.z,l.z,this.tension);return e.set(Uu(ku,o),Uu(zu,o),Uu(Nu,o))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};wc.prototype.isCatmullRomCurve3=!0;var S2=new Float32Array(1),tT=new Uint32Array(S2.buffer);var T2={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new ae],near:["f32",.1],prevCameraPos:["vec3f",new ae],far:["f32",6e4],resolution:["vec2f",new Hn(1,1)],invResolution:["vec2f",new Hn(1,1)],outputResolution:["vec2f",new Hn(1,1)],jitter:["vec2f",new Hn],prevJitter:["vec2f",new Hn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new ae(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new pi(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new pi(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new pi(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new ae(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new ae(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Hn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new Bs]};var $a=new ss("Frame",T2,{label:"frame"});tm($a);var mn=$a.fields,UT={time:mn.time,dt:mn.dt,seaLevel:mn.seaLevel,sunDir:mn.sunDir,sunColor:mn.sunColor,skyIrradiance:mn.skyIrradiance,horizonColor:mn.horizonColor,waterAbsorption:mn.waterAbsorption,waterScattering:mn.waterScattering,cameraUnderwater:mn.cameraUnderwater,cameraWaterHeight:mn.cameraWaterHeight,exposure:mn.exposure,windDir:mn.windDir,windSpeed:mn.windSpeed,night:mn.night,envIntensity:mn.envIntensity};var kT=new ti;var dm=new vc({name:"common",code:`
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
`});function pm(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var A2=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Ws=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:a="none",defines:o={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:f=0,writeMasks:p=null,blends:u=null}){this.label=t,this.colorFormats=r;let d=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,m=im({modules:[dm,...e],bindings:i,code:A2.replace("FS_DEPTH",f.toFixed(6))+d,defines:o,stage:"render",label:t});this.source=m.code,this.bindings=m.bindings;let x=sm(m.code,t),g={label:t,layout:ge.device.createPipelineLayout({bindGroupLayouts:[m.group0.layout,m.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((_,v)=>({format:_,blend:pm(u?u[v]:v===0?a:"none"),writeMask:p?p[v]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(g.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=ge.renderPipeline(g),this.timestampWrites=null}get pipeline(){return ge.ready(this.handle)}draw(t,e=$a){t.setPipeline(ge.ready(this.handle)),t.setBindGroup(0,nm(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=$a,depthView:r=null,encoder:a=ge.getEncoder()}={}){let o=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:o.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=a.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var mm=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
`;var C2=22;var $r=1e3,Ou=4e4,gi=48,qs=(n,t,e,i)=>{let s=(n-t)/(n<t?e:i);return Math.exp(-.5*s*s)};function R2(n){let t=0,e=0,i=0;for(let a=360;a<=830;a++){let o=1/(a**5*(Math.exp(14388e3/(a*n))-1));t+=o*(1.056*qs(a,599.8,37.9,31)+.362*qs(a,442,16,26.7)-.065*qs(a,501.1,20.4,26.2)),e+=o*(.821*qs(a,568.8,46.9,40.5)+.286*qs(a,530.9,16.3,31.1)),i+=o*(1.217*qs(a,437,11.8,36)+.681*qs(a,459,26,13.8))}let s=[3.2404542*t-1.5371385*e-.4985314*i,-.969266*t+1.8760108*e+.041556*i,.0556434*t-.2040259*e+1.0572252*i].map(a=>Math.max(a,0)),r=Math.max(...s)||1;return s.map(a=>a/r)}var P2=Array.from({length:gi},(n,t)=>R2($r*(Ou/$r)**(t/(gi-1)))),gm=n=>P2.map(t=>n+"("+t.map(e=>e.toFixed(5)).join(",")+")").join(","),xm=`var<private> BB: array<vec3f,${gi}> = array<vec3f,${gi}>(${gm("vec3f")});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${$r.toFixed(1)})/${Math.log(Ou/$r).toFixed(6)},0.,1.)*${(gi-1).toFixed(1)};
 let i=u32(min(floor(x),${(gi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`,ym=`const vec3 BB[${gi}]=vec3[${gi}](${gm("vec3")});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${$r.toFixed(1)})/${Math.log(Ou/$r).toFixed(6)},0.,1.)*${(gi-1).toFixed(1)};
 int i=int(min(floor(x),${(gi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`;function I2(n){let t=Math.acos(n);return[2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]}function L2(n,t,e=$e(t)){if(n<e)return 0;let i=Math.sqrt(n),s=Math.sqrt(e),[r,a,o]=I2(t),c=(h,f,p)=>Math.abs(h)<1e-6?0:3*(h-t)**2/(h*(h-f)*(h-p))*Math.log((i-h)/(s-h)),l=i-s-1.5*t*Math.log(i/s)-c(r,a,o)-c(a,r,o)-c(o,r,a);return 1.5*Math.max(l,0)/(i**4*(i**3-3*i+2*t))}var Bu=new Map;function Sc(n){let t=n.toFixed(4);if(!Bu.has(t)){let e=$e(n),i=0;for(let s=0;s<2e3;s++)i=Math.max(i,L2(e+(C2-e)*s/1999,n,e));Bu.set(t,i>0?1/i:1)}return Bu.get(t)}var D2=mm.replace("//BLACKBODY",xm),ja=[0,0,0,1],F2=9,U2=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`,vm=async n=>{let t=await createImageBitmap(await(await fetch(qe(n))).blob()),{width:e,height:i}=t,s=new Ns({width:e,height:i,usage:["sample","copyDst","render"]});return ge.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function _m(n=!1){let t=document.createElement("canvas");t.id="tidewater",await ge.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(ge.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new Ns({format:ge.format,usage:["render","copySrc"]}));let[a,o]=await Promise.all([vm("milkyway.jpg"),vm("stars.webp")]),c=new Ns({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new ss("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32",norm:"f32",brightness:"f32"}),h=new Ws({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:a},points:{texture:o},grain:{texture:c}},code:D2}),f=()=>new Ns({format:"rgba16float",usage:["sample","render"]}),p=f(),u=f(),d=f(),m=Array.from({length:6},f),x=new Ws({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:p},prev:{texture:()=>u}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),g=m.map((A,T)=>new Ws({label:"Bloom "+T,bindings:{src:{texture:()=>T?m[T-1]:d}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),_={hole:{uniform:l},hdr:{texture:()=>d},grain:{texture:c}};m.forEach((A,T)=>_["mip"+T]={texture:A});let v=new Ws({label:"Filmic response",bindings:_,colorFormats:[ge.format],code:`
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
 }`+U2});if(await ge.pipelinesReady(),[h,x,...g,v].some(A=>!A.pipeline))throw new Error("Tidewater pipeline unavailable");let M="",E=0,S=!1;ge.device.lost.then(()=>S=!0),ge.device.addEventListener("uncapturederror",()=>S=!0);let y=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let A of[p,u,d,...m])A.destroy();M="",E=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(A,T,w,b,C,I,L,N,D,R,k,O){if(S)throw new Error("WebGPU device lost");if(e)return;(A!==t.width||T!==t.height)&&(t.width=A,t.height=T);let z=Math.max(2,Math.round(A*k)),J=Math.max(2,Math.round(T*k)),ut=O+[...w.elements,A,T,z,C,I,L].map(st=>st.toFixed(5)).join(",");E=M===ut?E+1:0,M=ut,p.resize(z,J),d.resize(A,T),u.resize(A,T);let[It,Vt]=y[E%8];Object.assign(l.values,{camera:w,span:[b.x,-b.y],jitter:[It/z,Vt/J],spin:I,radius:C,latitude:L,inner:N,delta:O==="ultra"?.057:O==="economy"?.16:E>2?.069:k<.88?.146:.102,t:D,history:Math.min(.84,E/(E+1)),exposure:R,norm:Sc(I),brightness:F2}),ge.beginFrame(),h.render({colorViews:[p],clear:ja}),x.render({colorViews:[d],clear:ja});for(let st=0;st<m.length;st++){let H=m[st];H.resize(Math.max(A>>st+1,2),Math.max(T>>st+1,2)),g[st].render({colorViews:[H],clear:ja})}if(n){s.resize(A,T)&&(i?.destroy(),i=null);let st=Math.ceil(A/64)*256;i??=ge.device.createBuffer({size:st*T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),v.render({colorViews:[s],clear:ja}),ge.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:st},[A,T])}else v.render({colorViews:[ge.context.getCurrentTexture().createView()],clear:ja});ge.submit(),[u,d]=[d,u],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let st=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(st,st.length/(T*4),T),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{S=!0})):t.dataset.ready||(t.dataset.ready="pending",ge.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{S=!0}))}}}var Mm=`in vec2 uv0;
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
`;var bm=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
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
`;var wm=`precision highp float;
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
`;var B2=wm.replace("//BLACKBODY",ym),Y=(...n)=>new V(...n),rt=kt.clamp,De=n=>1+Math.sqrt(1-n*n);function $e(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var O2="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function Sm(n){let t=new mc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),a=null,o=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(o=!0,_m(!!s).then(H=>{a=H,n.before(H.canvas)}).catch(H=>console.warn("Using WebGL 2",H)).finally(()=>o=!1)),c==="webgl"&&(s=!1);let l=new ws,h=new rn(54,1,.025,1e5),f=new oi,p=f.load(qe("orbit.webp")),u=yc(),d=null,m=new fn(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,hi);m.wrapS=m.wrapT=sn,m.magFilter=m.minFilter=Ge,m.needsUpdate=!0;let x=(H=1)=>new On(1,1,{count:H,type:is,depthBuffer:!1}),g=x(2),_=x(),v=Array.from({length:6},()=>[x(),x()]),M={basis:{value:new ne},size:{value:new Yt},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function E(H,$){let nt={...M};for(let Ct in $)nt[Ct]={value:$[Ct]};let lt=new Re({glslVersion:Va,vertexShader:O2,fragmentShader:H,uniforms:nt,depthWrite:!1,depthTest:!1}),dt=new ie(new dn(2,2),lt);return dt.frustumCulled=!1,dt}let S=E(bm),y=E(B2,{disks:g.textures[0],skies:g.textures[1],galaxy:d,stars:u,grit:m,norm:1,brightness:9}),A=new ne().setFromMatrix4(new qt().makeRotationFromEuler(new le(-.114,.072,-.145,"ZXY"))).transpose(),T=E(Mm,{home:A,wide:p,field:u,exposure:1}),w=E(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new Yt}),b=E(`in vec2 uv0;out vec4 color;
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
 }`,{src:_.texture,grit:m,exposure:1.04,...Object.fromEntries(v.map((H,$)=>["b"+$,H[1].texture]))}),C="adaptive",I="Initializing",L,N,D="",R=0,k=s?.34:.95;function O(){let H=C==="ultra",$=C==="economy",nt=H?s?235e4:6e6:$?11e5:s?145e4:34e5,lt=H?1.42:$?.74:1,dt=H?2.75:$?1.1:s?1.35:2,Ct=Math.min(devicePixelRatio*lt,dt,Math.sqrt(nt/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));L=Math.round(innerWidth*Ct),N=Math.round(innerHeight*Ct),t.setSize(L,N,!1),h.aspect=L/N,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Et=2*Math.tan(h.fov*Math.PI/360);M.size.value.set(Et*h.aspect,Et),D=""}t.autoClear=!1,O(),window.addEventListener("resize",O);function z(H,$){t.setRenderTarget($),t.render(H,h)}let J=0;function ut(H,$,nt,lt,dt,Ct=1,Et=!1,B=!1){let Zt=M.basis.value;Zt.setFromMatrix4(new qt().makeRotationFromQuaternion(dt)),M.r0.value=$,M.elev.value=lt,M.a.value=nt;let Dt=C==="ultra",Ot=C==="economy",bt=Dt?1:Ot?.48:s?.66:k;if(B){I="WebGL 2 \xB7 Solar System",T.material.uniforms.exposure.value=-1,z(T,null),t.clearDepth(),t.render(l,h),D="";return}if(a)try{if(a.render(L,N,Zt,M.size.value,$,nt,lt,$e(nt),H,Ct,bt,C),a.canvas.dataset.ready==="yes"){I="Tidewater \xB7 WebGPU",t.setRenderTarget(null),t.clear(),t.render(l,h);return}}catch(X){a.canvas.remove(),a=null,console.warn("WebGL 2 fallback",X)}if(!r||o||a||s&&!Et&&!Dt&&Math.abs(nt-.94)<.001){I=o?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",T.material.uniforms.exposure.value=Ct,z(T,null),t.clearDepth(),t.render(l,h),D="";return}I="WebGL 2 \xB7 Kerr tracer",d||(d=f.load(qe("milkyway.jpg")),d.wrapS=sn,y.material.uniforms.galaxy.value=d);let j=[...Zt.elements,$,nt,lt,L,N].map(X=>X.toFixed(5)).join(","),at=j!==D;J=at?0:J+1;let ft=J===2&&!Ot&&!Dt;y.material.uniforms.norm.value=Sc(nt);let zt=M;if(zt.a.value=nt,zt.inner.value=$e(nt),zt.r0.value=$,zt.time.value=H,zt.elev.value=lt,at||ft||Et){let X=ft||Et?Math.min(1,(s?900:2300)/L):Dt?1:s?Math.min(.4,k):bt,F=Math.round(L*X),P=Math.round(N*X);g.setSize(F,P),_.setSize(F,P),zt.stepAngle.value=ft||Et||Dt?.052:s||Ot||k<.89?.154:.102,z(S,g),D=j}if(at||ft||Et||!s||H-R>.5){z(y,_),R=H;let X=_,F=w.material.uniforms;v.forEach(([P,W],Q)=>{let it=Math.max(2,_.width>>Q+1),K=Math.max(2,_.height>>Q+1);P.setSize(it,K),W.setSize(it,K),F.src.value=X.texture,F.shift.value.set(.82/it,0),z(w,P),F.src.value=P.texture,F.shift.value.set(0,.82/K),z(w,W),X=W})}b.material.uniforms.exposure.value=Ct,z(b,null),t.clearDepth(),t.render(l,h)}function It(H){let $=!H||C==="ultra"?1:C==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(k*10)/10)),nt=Math.round(L*$),lt=Math.round(N*$);(n.width!==nt||n.height!==lt)&&t.setSize(nt,lt,!1)}function Vt(){for(let H of[g,_,...v.flat()])H.dispose();a?.suspend(),d&&(d.dispose(),y.material.uniforms.galaxy.value=null,d=null),u.dispose(),p.dispose(),m.dispose(),t.renderLists.dispose(),D="",J=0,I="Local atmosphere \xB7 WebGL 2"}function st(){a?.canvas.remove(),a=null,D="",O()}return{renderer:t,camera:h,scene:l,render:ut,suspend:Vt,surfaceSize:It,slow:s,restore:st,profile:H=>{C=H,O()},ultra:()=>C==="ultra",backend:()=>I+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>p.image?.width,quality:H=>k=H}}var ei={z:5.56,radius:.65,rim:.775,outerY:-1.062},Vu=.86,Gu=.483,jr=[-Vu,1.304,Gu-.032],Hu=[0,1.438,-26.19],Tm=3.194,as=8.205;function Wu(n){return n?-.82:-.988}var Am=18.5/178.39099;var qu=(n,t=!1)=>(t?.017:.005)*n;var Xs=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*.24+e.seconds*18e-5,.12);function Qa(n,t,e,i,s=!1,r=null,a=null,o=100){let c=n.clone(),l=[],h=0,f=null,p=r?.clone()||n.clone().setScalar(0);function u(D,R,k={}){l.push({start:c,end:c,length:0,time:h,seconds:D,rate0:0,rate1:0,label:R,...k}),h+=D}p.length()*i>.001&&(u(2,"Arresting drift",{brake:!0}),l[0].rate0=p.length()*i,c=c.clone().addScaledVector(p,1/4.4));let d=c.clone().sub(t).multiplyScalar(i),m=d.dot(e),x=d.clone().addScaledVector(e,-m);function g(D,R,k,O){let z=D.distanceTo(c)*i;if(z<1e-5)return;let J=2*z/(R+k),ut=D.clone().sub(c).normalize().multiplyScalar((k-R)/J);l.push({start:c,end:D,length:z,time:h,seconds:J,rate0:R,rate1:k,label:O,accel:ut}),h+=J,c=D}function _(D,R,k){let O=Math.min(R,Math.sqrt(D.distanceTo(c)*i*.022)),z=c.clone();g(z.clone().lerp(D,.15),0,O,k),g(z.clone().lerp(D,.85),O,O,k),g(D,O,0,k)}let v=D=>t.clone().addScaledVector(e,D/i),M=c.distanceTo(t)*i,E=s?86:Math.max(15,Math.min(105,M)),S=v(E),y=S.clone().sub(c).multiplyScalar(i),A=d.clone().addScaledVector(y,Math.max(0,Math.min(1,-d.dot(y)/Math.max(y.lengthSq(),1e-10)))),T=(m<0||m<46&&x.length()>3)&&A.length()<45;if(T){let D=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),R=55;if(M<65)_(v(m).addScaledVector(D,55/i),1.5,"Ring clearance");else for(;R<400;R+=5){let k=y.clone().addScaledVector(D,R);if(d.clone().addScaledVector(k,Math.max(0,Math.min(1,-d.dot(k)/k.lengthSq()))).length()>45)break}S.addScaledVector(D,R/i)}let w=c.distanceTo(S)*i,b=Math.max(0,o-Xs({legs:l})-1.6),C=qu(i,!0),I=Math.min(.12*i,Math.sqrt(w*C),b/(2*.24));if(w>=36&&M>105&&I>.5){let st=function(H,$,nt,lt,dt){g(H,$,nt,dt),Object.assign(l.at(-1),{drive:lt,boost:!0})},D=I/C,R=c.clone(),k=S.clone().sub(R).normalize(),O=.5*I*D,z=H=>R.clone().addScaledVector(k,H/i),J=h,ut=a?k.clone().set(0,0,-1).applyQuaternion(a):null,It=ut?a.clone().setFromUnitVectors(ut,k).multiply(a):null,Vt=ut?Math.max(1.5,.9+ut.angleTo(k)*6):21;u(Vt,"Aligning for burn"),st(z(O),0,I,1,"Main burn"),w-2*O>1e-5&&st(z(w-O),I,I,0,"Rendezvous"),st(S,I,0,-1,"Braking"),u(2.6,"Settling",{drive:0,boost:!0}),f={dir:k,turnStart:J,turnSeconds:Vt,pointing:It,finish:h,peak:I}}else w>1e-5&&_(S,2.4,"Rendezvous");let L=f?.finish||0;h-L<21&&u(21-(h-L),"Turning aft"),T&&_(v(E),2.4,"Port alignment");let N=h;if(!s){let D=E-15,R=.074,k=.115,O=D-.75;if(O>k*k/(2*R)){let z=Math.sqrt(R*O+.5*k*k),J=30-((2*z-k)/R+.75/k);J>0&&u(J,"Holding clear"),g(v(E-.5*z*z/R),0,z,"Closing"),g(v(15+.75),z,k,"Braking for contact"),g(v(15),k,k,"Soft capture")}else u(30,"Holding clear"),_(v(15),k,"Soft capture")}return{legs:l,cruise:f,entryVelocity:p,spinStart:N,contact:h,duration:s?h:h+12}}function Em(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function Xu(n,t=!1){let e=[],i=new be,s=[];for(let o=0;o<88;o++){let c=o*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new fe(s,3));for(let o of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=Y(l?o*.37:o,l,.07*c).normalize(),f=c>0?Y(o*30,l<0?4:14,-98):Y(o*20,l<0?5:16,-198);t&&f.set(o*29,l*3.3,c*3.65);let p={strength:{value:0},phase:{value:0}},u=new Re({transparent:!0,depthWrite:!1,blending:Rs,uniforms:p,vertexShader:`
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
    }`}),d=new ji(i,u);d.name=t?"Endurance RCS":"Ranger RCS",t&&d.scale.setScalar(.23),d.position.copy(f),d.quaternion.setFromUnitVectors(Y(0,0,1),h),d.frustumCulled=!1,d.visible=!1,n.add(d),e.push({puff:d,side:o,aft:c,vertical:l,uniforms:p})}let r=Y(),a=0;return(o,c,l,h=0,f=!1)=>{let p=Math.max(.001,o-a),u=c?c.clone().sub(r).divideScalar(p):Y();c?r.copy(c):r.set(0,0,0),t&&u.set(-u.x,u.y,-u.z).applyAxisAngle(Y(0,0,1),-h),a=o;for(let{puff:d,side:m,aft:x,vertical:g,uniforms:_}of e){let v=g?g*(x*u.x-m*u.z):-x*m*u.y,M=l?g?-g*l.y:-m*l.x:0,E=l&&!g&&(f||x<0)?Math.max(0,-x*l.z):0,S=Math.max(v>55e-6?Math.sqrt(v*65):0,Math.sqrt(Math.max(0,M+E)*3)),y=o*1.63%1<Math.min(1,.24+S*.58)||S>=1,A=S>.005&&y?Math.min(1,.41+S*.62):0;if(!t&&!g){let T=Y(m,0,x*(E>1e-4?1.5:.07)).normalize();d.quaternion.setFromUnitVectors(Y(0,0,1),T)}_.strength.value=c?Math.max(A,_.strength.value*Math.exp(-p*7)):0,_.phase.value=o%100*4.8,d.visible=_.strength.value>.04}}}function Rm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new be,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Cm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][p]);let d=Cm(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}return c}function Cm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Le(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);o.setComponent(p+f,d,m)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ja=new V;function Wn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ja.copy(t),Ja[i]=0,Ja.normalize();let l=.5*a/(a+o),h=1-Ja.angleTo(n)/c;return Math.sign(Ja[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Tc=class n extends un{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,m=new V,x=.5/a;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,p[g+0]=l.x,p[g+1]=l.y,p[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[_+0]=Wn(m,l,"z","y",r,i),u[_+1]=1-Wn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[_+0]=1-Wn(m,l,"z","y",r,i),u[_+1]=1-Wn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[_+0]=1-Wn(m,l,"x","z",r,t),u[_+1]=Wn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[_+0]=1-Wn(m,l,"x","z",r,t),u[_+1]=1-Wn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[_+0]=1-Wn(m,l,"x","y",r,t),u[_+1]=1-Wn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[_+0]=Wn(m,l,"x","y",r,t),u[_+1]=1-Wn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ac(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let a=0;a<i.length;a+=2)i[a]=t()*255,i[a+1]=t()*105;for(let a=0;a<700;a++){let o=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let f=Math.floor(o+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*f+1]=174+t()*80}}let s=new fn(i,e,e,Ls);s.magFilter=Ge,s.minFilter=ci,s.generateMipmaps=!0,s.wrapS=s.wrapT=sn,s.needsUpdate=!0;let r=new Ii({vertexColors:!0,side:ze,shininess:27,specular:3552308});return r.onBeforeCompile=a=>{a.uniforms.finishGrain={value:s},a.vertexShader=`varying vec3 panelPosition;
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
  `)},r}var se=1777705,Bt=5726059,Fn=15131094,Xe=15767866,At=461586,V2=[Ac(),new an({vertexColors:!0,side:ze})];function de(n,t=0,e=0,i=0){let s=new cn;return n.add(s),s.position.set(t,e,i),s}function ye(n){let t=[[],[]];function e(l,h,f,p,u,d=0,m=0,x=0,g=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(d),l.rotateY(m),l.rotateZ(x),l.translate(f,p,u),n.userData.solid?.(l);let _=new jt(h),v=l.attributes.position.count,M=new Float32Array(3*v);for(let E=0;E<v;E++)_.toArray(M,E*3);l.setAttribute("color",new Le(M,3)),t[+g].push(l)}function i(l,h,f,p,u,d,m,x=0,g=0,_=0,v=0,M=0){e(v?new Tc(u,d,m,1,v):new un(u,d,m),l,h,f,p,x,g,_,M)}function s(l,h,f,p,u,d,m=Math.PI/2,x=0,g=0,_=16,v=u,M=0){e(new Qi(u,v,d,_),l,h,f,p,m,x,g,M)}function r(l,h,f,p,u,d,m=0,x=0,g=0,_=64,v=0){e(new Ia(u,d,6,_),l,h,f,p,m,x,g,v)}function a(l,h,f,p=.04,u=6){let d=Y(...h),m=Y(...f),x=d.clone().lerp(m,.5),g=new Qi(p,p,d.distanceTo(m),u);g.applyQuaternion(new he().setFromUnitVectors(Y(0,1,0),m.sub(d).normalize())),e(g,l,...x.toArray())}function o(l,h,f,p,u){let d=new be;d.setAttribute("position",new fe([...h,...f,...p,...p,...u,...h],3)),d.computeVertexNormals(),e(d,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let f=new ie(Rm(l),V2[h]);f.geometry.userData.pieces=l.map(p=>p.attributes.position.count),f.castShadow=f.receiveShadow=!h,n.add(f)}}),t=[[],[]],n}return{box:i,cyl:s,rod:a,patch:o,tor:r,finish:c,add:e,par:n}}var Yu;function ni(n,t,e,i,s,r,a,o=1){if(!Yu){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),f=h.createRadialGradient(64,64,0,64,64,64);for(let[p,u]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+u+")");h.fillStyle=f,h.fillRect(0,0,128,128),Yu=new Vn(l)}let c=new Sa(new Fr({map:Yu,color:a,opacity:o,depthWrite:!1,blending:Rs,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function Pm(n){let t=de(n),e=de(t),i=Am,s=!1,r=[],a={value:Y(-.54,.88,.53).normalize()},o=fetch(qe("ship.bin")).then(I=>I.arrayBuffer()).then(I=>{let L=new Float32Array(I);if(L.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let N=new be,D=new Ss(L,8);for(let[O,z,J]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])N.setAttribute(O,new $i(D,z,J));let R=new Re({side:ze,uniforms:{sun:a},vertexShader:`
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
   }`});N.userData.shell=!0;let k=new ie(N,R);k.scale.setScalar(i),k.rotation.x=-Math.PI/2,k.position.set(0,-10*i,8.212+39.69*i),e.add(k),G2(k,L),s=!0}),c=de(e),{box:l,cyl:h,tor:f,finish:p}=ye(c),u=de(c),d=ye(u),m=Xu(c);c.scale.setScalar(i),c.position.set(0,-10*i,8.212+39.69*i);for(let I of[-1,1]){let L=17.87*I;l(At,L,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let R=0;R<5;R++){let k=L+(R-2)*2.56;l(Bt,k,9.3,-46.2,2.27,5.63,.93),l(730163,k,9.3,-45.67,2.04,5.18,.44);for(let O=0;O<3;O++)d.box(12185087,k,7.92+1.39*O,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(ni(c,L,9.2,-44.97,27,15,4896767,.88)),r.push(ni(c,L,9.2,-44.84,16,6.4,14154495,.86));let N=ni(c,L,9.2,-42.85,22,12,7786239,.2);N.userData.jet=!0,r.push(N);let D=I<0?16733748:7208908;l(D,I*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),ni(c,I*45.78,3,-113,6.8,6.8,D,.94);for(let R of[6.8,12.41])l(16764294,I*9.36,R,-40.63,.38,.42,.3,0,0,0,0,1)}d.finish();let x=u.children[0].material=u.children[0].material.clone();l(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let I of[-1,1])l(2369584,I*8.46,4.2,-71.8,.89,7.42,64.7),l(Bt,I*7.57,.26,-72,.32,.13,62);l(se,0,3,-102,17.56,5.61,7),l(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let I=0;I<4;I++){l(1514016,0,.29,-48-I*15,14.95,.11,.17);for(let L of[-1,1])h(Bt,L*2.35,-.52,-113-I*2,.156,.125,0,0,0,8)}$u(e,!1);let g=ye(e);g.cyl(2369584,0,-.94,ei.z,ei.rim,.236,0,0,0,64),g.finish();let _=de(e,0,-.87,as),v=de(_,0,.87,-8.205),M=de(v);M.scale.setScalar(i),M.position.copy(c.position);let E=ye(M);E.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),E.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let I=0;I<12;I++){let L=I*Math.PI/6;E.box(Bt,7.6*Math.cos(L),9.71+7.6*Math.sin(L),-39.8,1.8,1.38,.54,0,0,L)}E.cyl(At,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[I,L]of[[7.52,Bt],[6.88,10063484],[4.82,Bt],[4.14,se]])E.tor(L,0,9.71,-39.69,I,.32,0,0,0,32);for(let I=0;I<12;I++){let L=I*Math.PI/6;E.box(Bt,5.78*Math.cos(L),9.71+5.78*Math.sin(L),-39.7,.76,1.43,.41,0,0,L)}E.finish();let S=de(v,0,0,9.21-1),y=ye(S),A=10265767,T=13289145;y.cyl(se,0,0,.085,.855,.155,Math.PI/2,0,0,64),y.cyl(Bt,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),y.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let I=0;I<6;I++)y.tor(I%2?se:Bt,0,0,.357+I*.051,.619,.023);y.cyl(A,0,0,.83,.917,.124,Math.PI/2,0,0,64),y.cyl(At,0,0,.905,.832,.042,Math.PI/2,0,0,64),y.cyl(Bt,0,0,.918,.635,.019,Math.PI/2,0,0,64),y.cyl(se,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[I,L,N,D]of[[.153,.82,.039,T],[.77,.873,.023,Bt],[.892,.878,.023,T],[.942,.753,.018,A],[.956,.69,.044,At],[.939,.598,.021,T],[.949,.186,.018,Bt]])y.tor(D,0,0,I,L,N);for(let I=0;I<48;I++){let L=I*Math.PI/24,N=Math.cos(L),D=Math.sin(L);if(y.cyl(I%2?se:T,.812*N,.812*D,.927,.019,.016,Math.PI/2,0,0,6),I%4===0&&(y.box(Bt,.369*N,.369*D,.945,.345,.013,.01,0,0,L),y.box(A,.708*N,.708*D,.272,.059,.13,.265,0,0,L,.013)),I%8===0){y.box(4540756,.89*N,.89*D,.82,.073,.314,.087,0,0,L,.015);for(let R of[-1,1])y.box(Xe,.91*N-R*.181*D,.91*D+R*.181*N,.828,.036,.034,.101,0,0,L,.005)}}y.finish();let w=de(_),b=ye(w);b.box(se,0,.88,-.124,1.62,1.78,.086);for(let I=0;I<13;I++)b.box(Bt,0,.078+I*.133,-.172,1.43,.088,.024);for(let I of[-1,1]){b.box(12433838,I*.786,.89,-.18,.064,1.77,.093);for(let L=0;L<5;L++)b.box(Xe,I*.734,.126+L*.36,-.201,.037,.162,.024,0,0,0,0,1)}b.finish();let C=[];for(let I of[-1,1])for(let L of[78,136]){let N=I*(L===78?24:18),D=de(c,N,-1.6,-L);for(let R=0;R<10;R++){let k=ni(D,0,-1-R*6.4,0,12+R*1.75,16+R*2.15,R?9030125:14285567,0);k.userData.strength=1.42*Math.exp(-R*.255),k.renderOrder=3}C.push(D),h(2633528,N,2.1,-L,5.92,6.41,0,0,0,32,5.54),h(At,N,-1.18,-L,5.47,.46,0,0,0,32);for(let R=0;R<3;R++)f(R?se:Bt,N,-1.52,-L,5.41-R*1.16,.27,Math.PI/2,0,0,24)}return p(),{ship:t,body:e,loaded:o,ready:()=>s,update(I,L,N,D,R,k,O,z=1/0,J=0,ut=!1){let It=Math.sqrt(J);for(let lt of C)if(lt.visible=It>.001,lt.visible){lt.scale.y=.57+.49*It;for(let dt of lt.children)dt.material.opacity=dt.userData.strength*It*(.96+.04*Math.sin(I*21))}let Vt=L>.001;x.color.setScalar(L*L*1.35),u.visible=Vt;let st=R?.id===2?.48:.42+(R?.gearHeight||0),H=kt.smootherstep(R?.hatch||0,0,1);S.scale.z=(1-.79*kt.smoothstep(z,5,45))*(1-kt.smoothstep(H,0,.08)),S.visible=S.scale.z>.001,_.rotation.x=H*(Math.PI/2+Math.atan2(st,3.53)),w.position.z=.121*H,v.position.z=-8.205+.121*H,w.scale.y=1+H*(Math.hypot(3.53,st)/1.77-1),e.scale.z=D;let $=(k||t.position).clone().negate().normalize().add(Y(-.57,.96,.46)).normalize();R&&($.applyQuaternion(R.local.basis.clone().invert()),$.lerp(Y(-.43,.34,-.88).normalize(),1-kt.smoothstep(R.h,370,1800)).normalize()),$.applyQuaternion(t.quaternion.clone().invert()),a.value.set($.x,-$.z,$.y);let nt=Math.abs(L);for(let lt of r)lt.visible=Vt,lt.userData.jet?(lt.position.z=-42.85+nt*7.8,lt.scale.y=11+nt*14,lt.material.opacity=nt*.86):lt.material.opacity=nt*(.98+Math.sin(42*I)*.045);m(I,N,O,0,ut)}}}function Ec(n){let t=de(n),{box:e,cyl:i,tor:s,rod:r,finish:a}=ye(t),o=[],c=Xu(t,!0),l=3290426,h=14078663,f=8750471;for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(b,C,I)=>[b*m-C*x,b*x+C*m,I],_=(b,C,I,L,N,D,R,k=0,O=0)=>e(b,...g(C,I,L),N,D,R,0,0,d,k,O),v=[1,5,7,11].includes(u),M=u%3===0,E=u===0||u===6,S=v?11.74:E?11.68:6.78,y=v?5.95:E?3.84:4.83,A=Math.sqrt(32**2-(S*.5)**2)-y;if(_(l,24,0,0,3.8,7.36,6.31,.45),_(h,A,0,0,y*2,S,6.74,.34),v||E)for(let b of[-1,1]){for(let C=0;C<4;C++){let I=A-y+(.5+C)*y*.5;_(C%2?f:h,I,b*4.54,3.39,y*.48,2.25,.16,.031),_(l,I,b*4.54,-3.39,y*.48,2.21,.16);for(let L=0;L<4;L++)_(7829884,I,b*(3.74+.51*L),-3.51,y*.39,.36,.15)}for(let C=0;C<10;C++)_(C%3?h:f,A-y+y*(C+.5)/5,b*S*.5,0,y*.188,.18,6.21);i(l,...g(A,b*4.66,3.56),.75,.53),s(9864567,...g(A,b*4.66,3.89),.59,.094,0,0,0,24)}for(let b of[-1,1]){_(f,A-y+1.4,0,b*3.35,.27,6.31,.19),_(15460057,A-y+2.25,0,b*3.39,1.12,6.36,.16),_(l,A-y+2.18,b*2.35,b*3.5,.57,.58,.13),_(M||v?se:12105649,A+(E?0:1.1),0,b*3.398,E?6.7:7.34,6.22,.13);for(let C=-1;C<2;C++)if(_(M||v?4742514:Fn,A+(E?0:1.09),C*2.036,b*3.499,E?6.44:7.07,1.83,.12),M||v)for(let I=0;I<8;I++)_(8492193,A-(E?3.12:1.96)+I*.87,C*2.036,b*3.584,.04,1.72,.035);for(let C=0;C<4;C++)_(C===2&&u%2?10979936:12764352,A+y*(C-1.5)*.49,b*3.403,0,2.2,.15,5.75),_(l,A+y*(C-1.5)*.49,b*3.51,1.86,.52,.18,.72);for(let C=0;C<4;C++)_(16768942,A-y+.18,(C-1.5)*1.13,b*2.98,.32,.5,.31,0,1)}if(v){_(l,A+2,0,-3.97,3.54,6.43,1.32,.16);for(let b of[-1,0,1]){i(10380867,...g(A+2,b*2.08,-4.89),.81,1.44,Math.PI/2,0,d,24,1),i(At,...g(A+2,b*2.08,-5.62),.93,.11);for(let C=0;C<3;C++)s(C?9588268:12747860,...g(A+2,b*2.08,-5.69),.93-C*.18,.042,0,0,0,24);o.push(ni(t,...g(A+2,b*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let b of[-1,1]){for(let C=0;C<8;C++)_(C%3?f:l,A-y+(.5+C)*y*.25,b*3.47,0,1.14,.14,3.32),_(l,A-y+(.5+C)*y*.25,b*3.55,-.49,.18,.04,1.1);for(let C=0;C<7;C++)_(C%3?h:11645354,A+y+.04,b*(.26+.44*C),0,.1,.414,5.87);_(7960693,A-y+.23,b*1.65,-3.55,1.65,2.95,.32,.05);for(let C=0;C<6;C++)_(l,A-y-.4+.23*C,b*1.65,-3.73,.11,2.39,.085)}let T=d+Math.PI/12,w=(b,C,I)=>[b*Math.cos(T)-C*Math.sin(T),b*Math.sin(T)+C*Math.cos(T),I];r(Bt,w(23.6,-4.3,0),w(23.6,4.3,0),1.33,12);for(let b of[-1,1])r(h,w(23.6,b*1.15,0),w(23.6,b*2.57,0),1.52,12),r(l,w(23.6,b*1.83,0),w(23.6,b*2.14,0),1.65,12),r(Bt,w(22.65,-4,b*.9),w(22.65,4,b*.9),.121);i(h,...w(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(l,...w(23.6,0,2.25),1.58,.22),s(f,...w(23.6,0,2.46),1.12,.17),i(l,...w(23.6,0,-2.16),1.56,.36),i(f,...w(23.6,0,-2.37),1.34,.12),s(h,...w(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let b=0;b<6;b++)e(l,...w(23.6-.61+b*.237,0,-2.46),.13,1.12,.09,0,0,T);u%3===0&&r(h,w(23.6,0,0),w(27.5,0,0),1.17,12)}r(f,[3,0,0],[22.5,0,0],1.53,12);for(let u=0;u<5;u++)r(u===1?l:h,[3.2+u*3.78,0,0],[6.76+u*3.78,0,0],1.78,16),r(l,[4+u*3.78,0,0],[4.32+u*3.78,0,0],1.81,16);for(let u of[-1,1]){e(l,0,u*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(h,0,u*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let d=0;d<6;d++)e(f,-2.62+d*1.04,u*4.3,1.98,.88,3.77,.3);r(Bt,[3,u*1.51,1],[21,u*1.51,1],.17)}for(let u=0;u<10;u++)i([Fn,se,Fn,Bt,se,h,Bt,h,l,At][u],0,0,u-4,4.63-u*.296,1.05,Math.PI/2,0,0,16);for(let[u,d,m,x]of[[1.94,5.1,f,.087],[1.68,5.49,Bt,.095],[1.55,5.56,h,.057],[1.32,5.53,l,.095],[1.16,5.55,f,.096],[.91,5.59,h,.06],[.69,5.72,At,.07]])s(m,0,0,d,u,x,0,0,0,56);i(l,0,0,5.6,.88,.18),i(At,0,0,5.71,.66,.054);let p=[];for(let u=0;u<36;u++){let d=u*Math.PI/18,m=Math.cos(d),x=Math.sin(d);if(i(Bt,m*1.43,x*1.43,5.56,.056,.15,Math.PI/2,0,0,8),u%3===0&&(e(u%6?f:h,m*1.85,x*1.85,5.37,.51,.5,.32,0,0,d,.04),e(u%6?16760411:12774652,m*1.85,x*1.85,5.54,.063,.24,.048,0,0,d,0,1)),u%6!==0)continue;let g=de(t,1.14*m,1.14*x,5.57);g.rotation.z=d;let _=de(g),v=ye(_);e(l,1.18*m,1.18*x,5.58,.47,.42,.2,0,0,d,.026),v.cyl(f,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let M of[-1,1])v.box(12237231,0,M*.126,.321,.146,.094,.706,0,0,0,.022),v.box(5067608,-.157,M*.126,.684,.426,.11,.162,0,.14,0,.025),v.cyl(l,.002,M*.182,.653,.062,.025,0,0,0,10);v.box(Xe,-.293,0,.689,.14,.369,.171,0,0,0,.02),v.box(At,-.31,0,.562,.127,.31,.084),v.finish(),p.push(_)}t.userData.actuate=u=>{let d=u.docked||u.carrier?12:u.seal;for(let m=0;m<6;m++){let x=p[m],g=kt.smoothstep(d,.5*m,.5*m+.62);x.rotation.y=1.1*(1-g),x.position.z=-.07*kt.smoothstep(d,3.4,6.6)}for(let m of o)m.material.opacity=u.carrier?Math.abs(u.thrust)*.99:0;c(u.t,u.carrier&&!u.fall?u.omega:null,null,u.roll)};for(let u of[-1,1]){e(f,u*4.1,0,4.5,3.6,2.6,1.2,0,0,0,.22),e(l,u*5.35,0,7.5,2.9,3.6,5.4,0,0,0,.6),e(2764340,u*5.6,0,10.3,2.2,3,.6,0,u*.3,0,.2),e(h,u*6.82,0,7.8,.12,2.4,3.6,0,0,0,.04),e(11645354,u*5.35,0,10.2,2,2.2,.12,0,0,0,.03),e(At,u*3.86,0,8.1,.12,2.4,2.6,0,0,0,.03);for(let d of[-1,1])e(3817286,u*5.35,d*1.82,7.5,2.5,.14,4.6,0,0,0,.05),e(d>0?10285250:16747100,u*6.84,d*.9,9.5,.05,.12,.12,0,0,0,0,1)}return e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),a()}function G2(n,t){let e=new Map,i=[],s=[];for(let a=0;a<t.length;a+=24)if(!(t[a+7]<.5||t[a+15]<.5||t[a+23]<.5))for(let o=0;o<3;o++){let c=Y().fromArray(t,a+8*o),l=Y().fromArray(t,a+8*((o+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,Y().fromArray(t,a+3)])}for(let[a,o,c]of e.values()){let l=o.clone().sub(a).normalize(),h=c.clone().cross(l).normalize(),f=l.clone().cross(h),p=i.length/3;for(let u=0;u<6;u++){let d=Math.PI*u/3,m=h.clone().multiplyScalar(.195*Math.cos(d)).addScaledVector(f,.085+.15*Math.sin(d));for(let _ of[a,o])i.push(_.x+m.x,_.y+m.y,_.z+m.z);let x=p+2*u,g=p+2*((u+1)%6);s.push(x,g,x+1,g,g+1,x+1)}}let r=new be;r.setAttribute("position",new fe(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new ie(r,new wn({color:3751491,metalness:.5,roughness:.48,side:ze})))}function Ka(n,t,e=!1){let i=de(n),s=ye(i),{tor:r,box:a,rod:o,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,f=ei.radius,p=(u,d,m,x,g,_,v=16)=>c(u,d,m,x,g,_,Math.PI/2,0,0,v);p(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(At,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),p(2106155,0,0,.006,f,.012,64);for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(M,E,S)=>[M*Math.cos(E),M*Math.sin(E),S],_=d+.013,v=d+Math.PI/6-.013;s.patch(u%3?l:h,g(.195,_,.014),g(.639,_,.014),g(.639,v,.014),g(.195,v,.014)),o(h,g(.196,d,.013),g(.639,d,.013),.009);for(let M of[.246,.575,.719])p(M===.719?At:h,M*m,M*x,.018,.012,.008,6);u%2===0&&(a(At,.701*m,.701*x,.019,.082,.141,.019,0,0,d,.006),a(h,.699*m,.699*x,.029,.053,.115,.008,0,0,d),a(Xe,.695*m,.695*x,.035,.038,.033,.005,0,0,d))}p(At,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),p(858146,0,0,.028,.132,.007,48);for(let u=0;u<20;u++)p(Bt,.165*Math.sin(u*Math.PI/10),.165*Math.cos(u*Math.PI/10),.031,.007,.008,6);if(t){let u=e?.115:.034;p(At,.34,-.24,.018,.116,.01,32),p(h,.34,-.24,.023,.091,.012,32),r(Bt,.34,-.24,u,.084,.013),o(se,[.18,-.045,.032],[.34,-.24,u],.019),p(Xe,.34,-.24,u,.026,.014,8)}return s.finish(),i}function $u(n,t){let e=Ka(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:ei.outerY,ei.z),e}function os(n,t,e,i,s){let r=new Ur;return r.name=t,r.position.set(e,i,s),n.add(r),r}function Im(n,t,e,i,s,r,a){let o=[],c=[],l=[],h=[],f=[],d=r?.309:.408;for(let g=0;g<=56;g++){let _=g/56,v=_*s,M=kt.smoothstep(v,d-.094,d+.083),E=kt.smoothstep(_,.87,1),S=r?.088+.021*Math.cos(_*2.7):.112+.01*Math.cos(_*3.3);for(let y=0;y<28;y++){let A=y*Math.PI*2/28,T=Math.sin(v*125+2*Math.cos(A*2)+Math.sin(A+12*v)),w=.044*Math.cos(54*v+2.3*Math.sin(A)*Math.sin(17*v))+.047*T,b=y===7||y===21,C=S*(1+w-(b?.034:0))*(1-.09*Math.exp(-((v-d)**2)/.003));o.push(e+C*Math.cos(A),i-v,C*(r?1.03:1.13)*Math.sin(A)),l.push(0,1,2,0),h.push(1-M,M-E,E,0);let I=(b?.49:.9)+w*1.65;if(f.push(I,I*.979,I*.92),g===0)continue;let L=g*28+y,N=g*28+(y+1)%28;c.push(L-28,N-28,L,L,N-28,N)}}let m=new be;m.setAttribute("position",new fe(o,3)),m.setAttribute("skinIndex",new bs(l,4)),m.setAttribute("skinWeight",new fe(h,4)),m.setAttribute("color",new fe(f,3)),m.setIndex(c),m.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new Ta(m,a);return n.add(x),x.bind(new Aa(t)),x.frustumCulled=!1,x}function Cc(n){let r=de(n),a=os(r,"pelvis",0,.905,0),o=os(a,"spine",0,.015,0),c=ye(o),l=new wn({color:14802903,roughness:.91,vertexColors:!0,side:ze});function h(u,d,m,x,g,_,v,M){let E=new bn(1,24,24);if(d===14078663&&x<.49){let S=E.attributes.position;for(let y=0;y<S.count;y++){let A=S.getX(y),T=S.getY(y),w=S.getZ(y),b=1+.046*Math.sin(24*T+A*5+2*w)+.025*Math.cos(12*T-7*w);S.setXYZ(y,A*b,T,w*b)}E.computeVertexNormals()}u.add(E.scale(_,v,M),d,m,x,g)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let u=0;u<6;u++)c.tor(u%2?14078663:9934994,0,.087+u*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let u=0;u<9;u++)c.box(12368303,0,.184+u*.011,.281,.317,.005,.009);for(let u of[-1,1]){c.rod(6315866,[0,.36,.289],[u*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[u*.158,.493,.311],.034,8),c.cyl(5856348,u*.117,.459,.339,.014,.019),c.cyl(4738126,u*.061,.389,.339,.01,.014),c.box(14998986,u*.164,.362,-.156,.128,.213,.053,0,0,-u*.2,.016);for(let d=0;d<9;d++){let m=-1.24+d*.33;c.box(d%3?11118754:1909286,u*.176,.441+.103*Math.cos(m),.177*Math.sin(m),.092,.039,.061,-m,0,0,.007),c.box(3422267,u*.176,.459+.103*Math.cos(m),.178*Math.sin(m),.027,.023,.063,-m)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Bt,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let u=0;u<3;u++)for(let d of[-1,1])c.cyl(At,.021*d,.197+.026*u,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let u=0;u<5;u++)c.box(u===2?10897960:1909286,(u-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let u=0;u<5;u++)c.tor(u%2?3422267:1909286,0,.517+.013*u,0,.155,.01,Math.PI/2);c.box(At,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let u of[-.023,.023])c.rod(2238251,[u,.456,.194],[u,.848,.133],.015,10);for(let u=0;u<6;u++)c.box(Bt,0,.594+.033*u,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(At,0,.689,0,.171,.091,0,0,0,36);let f=new ie(new bn(1,32,20),new Ii({color:1518386,specular:11322575,shininess:56}));f.scale.set(.164,.129,.15),f.position.set(0,.708,-.071),o.add(f);let p=[];for(let u of[-1,1]){let d=u*.128;c.rod(9934994,[d*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[d*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[u*.051,.57,.135],[u*.041,.858,.117],.011),c.rod(9934994,[u*.055,.191,.28],[u*.055,.313,.281],.01),c.box(8797219,d,.124,.297,.056,.018,.021,0,0,u*.16),c.box(9934994,d,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,u*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,u*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let m=os(o,"shoulder"+u,u*.248,.435,0),x=os(m,"elbow"+u,0,-.309,0),g=os(x,"wrist"+u,0,-.26,0),_=os(a,"hip"+u,d,0,0),v=os(_,"knee"+u,0,-.408,0),M=os(v,"ankle"+u,0,-.399,0);Im(r,[m,x,g],u*.248,1.355,.569,!0,l),Im(r,[_,v,M],d,.905,.807,!1,l);let E=ye(m),S=ye(x),y=ye(_),A=ye(v);h(E,14078663,0,0,0,.109,.106,.112),E.box(9934994,u*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let w=0;w<5;w++)E.box(w%2?14078663:10503222,u*.112,-.09-w*.013,0,.006,.012,.086);S.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),S.cyl(1909286,0,-.261,0,.084,.084,0),h(S,3422267,0,-.338,0,.065,.098,.08),h(S,At,-u*.044,-.326,-.062,.032,.069,.032),y.box(14078663,u*.107,-.217,.006,.034,.174,.165,0,0,0,.021),A.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let w=0;w<7;w++)y.tor(w%2?14078663:11907239,0,-.303-w*.017,0,.094,.019,Math.PI/2+.065*Math.sin(w),0,0,20),A.tor(14078663,0,-.093-w*.022,0,.101,.016,Math.PI/2+.11*Math.cos(w),0,0,20),E.tor(14078663,0,-.202-w*.014,0,.077,.012,Math.PI/2,0,0,16);let T=ye(M);T.cyl(3422267,0,.038,0,.102,.127,0),T.tor(9934994,0,.087,0,.097,.012,Math.PI/2),T.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),T.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let w=0;w<9;w++)T.box(At,0,-.093,-.194+w*.035,.183,.017,.024);for(let w=0;w<3;w++)T.box(9934994,0,.02+w*.029,.111,.139,.013,.012);for(let w of[E,S,y,A,T])w.finish();p.push({arm:m,elbow:x,leg:_,knee:v,ankle:M,side:u})}return c.finish(),{root:r,pose(u,d,m,x){if(r.visible=u.out&&d.view!==1,!r.visible)return;let g=d.yaw+(u.walkAngle||0),_=Math.sin(g),v=Math.cos(g),M=rt(u.jumpHeight*4,0,1),E=u.gait||0,S=(u.effort||0)*(1-M),y=rt((u.move-2)/1.7,0,1);r.position.set(u.x,m+u.jumpHeight,u.z),r.rotation.y=g,a.position.y=.905-.105*u.landFlex-S*(.044+.022*Math.cos(E*4*Math.PI)),a.position.x=.027*S*Math.sin(E*Math.PI*2),o.rotation.y=.097*Math.sin(E*2*Math.PI)*S,o.rotation.x=-.044*u.move,o.position.y=.015+.003*Math.sin(u.t*2);for(let{arm:A,elbow:T,leg:w,knee:b,ankle:C,side:I}of p){let L=(E+(I===1?.5:0))%1,N=.59-y*.18,D=rt((L-N)/(1-N),0,1),R=u.stepLength||1.42,O=(u.reverse?-1:1)*S*R*(L<N?L-N*.5:N*(.5-kt.smoothstep(D,0,1))),z=(I>0?.148:.088)*M+Math.sin(D*Math.PI)*S*(.128+y*.12),J=I*.128,ut=H=>x(u.x+J*v+H*_,u.z+H*v-J*_),It=ut(O)-m,Vt=a.position.y-.101-It-z,st=rt(Math.hypot(O,Vt),.22,.8068);w.rotation.x=Math.atan2(-O,Vt)+Math.acos(rt((st*st+.408**2-.399**2)/(.816*st),-1,1)),b.rotation.x=-Math.acos(rt((st*st-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=rt(Math.atan2(ut(O-.1)-ut(O+.1),.2),-.47,.47)-w.rotation.x-b.rotation.x-.28*z,A.rotation.z=I*(.14+.034*S+.36*M),A.rotation.x=1.05*O+.04,T.rotation.x=.18+.28*S+.54*y}}}}function Lm(n,t,e,i,s,r,a){let o=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],f=Y(),p=Y();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=i.get(x)?.original||x.geometry;if(!g.userData.pieces&&!g.userData.shell)return;let _=o.clone().multiply(x.matrixWorld),v=g.attributes.position,M=i.get(x)?.missing;function E(S,y){let A=y.distanceTo(c);A<3.6+t.strength*2.7&&h.push({obj:x,mesh:g,mat:_,ids:S,p:y,distance:A})}if(g.userData.shell){let S=new Map;for(let y=0;y<v.count;y+=3){if(M?.has(y))continue;f.set(0,0,0);for(let T=y;T<y+3;T++)f.add(p.fromBufferAttribute(v,T));if(f.divideScalar(3).applyMatrix4(_),f.distanceToSquared(c)>25)continue;let A=[f.x,f.y,f.z].map(T=>Math.floor(T/.72)).join();S.has(A)||S.set(A,{ids:[],p:f.clone()}),S.get(A).ids.push(y,y+1,y+2)}for(let{ids:y,p:A}of S.values())E(y,A)}else{let S=0;for(let y of g.userData.pieces){if(!M?.has(S)){f.set(0,0,0);for(let A=S;A<S+y;A+=3)f.add(p.fromBufferAttribute(v,A));f.multiplyScalar(3/y).applyMatrix4(_),f.distanceToSquared(c)<42&&E([S],f.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===S&&(h.at(-1).count=y)}S+=y}}}),h.sort((x,g)=>x.distance-g.distance);let u=new Set,d=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),m=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:g,mesh:_,p:v,mat:M,count:E}=x,S=E?Array.from({length:E},(L,N)=>N+x.ids[0]):x.ids;i.has(g)||i.set(g,{original:_,missing:new Set});let y=i.get(g);for(let L of S)y.missing.add(L);if(u.add(g),a>22)continue;let A=new be;for(let[L,N]of Object.entries(_.attributes)){let D=new Float32Array(S.length*N.itemSize),R=0;for(let k of S)for(let O=0;O<N.itemSize;O++)D[R++]=N.getComponent(k,O);A.setAttribute(L,new Le(D,N.itemSize))}let T=new ie(A,g.material),w=new cn;w.add(T),r.add(w),T.matrixAutoUpdate=!1,T.matrix.makeTranslation(-v.x,-v.y,-v.z).multiply(M);let b=v.clone().sub(c).applyQuaternion(l).add(t.origin),C=Y(m()-.5,m()-.5,m()-.5).normalize(),I=Y(m()-.5,m()-.5,m()-.5).normalize().addScaledVector(t.n,.55);I.multiplyScalar((2+m()*18)*(.3+t.strength)),e==="station"&&I.add(t.velocity),s.push({event:t,pivot:w,geom:A,pos:b,speed:I,axis:C,rotation:l,rate:1+m()*7})}for(let x of u){let{original:g,missing:_}=i.get(x),v=[];for(let M=0;M<g.attributes.position.count;M++)_.has(M)||v.push(M);x.geometry===g?x.geometry=g.clone():x.geometry.dispose(),x.geometry.setIndex(v)}}function Dm(n){let t=new Map,e=[],i=null,s=0,r=null,a,o=new cn;n.add(o);let c=new cn;n.add(c);let l=new ts(16752466,0,32);c.add(l);let h=new Map;function f(d,m,x){for(let[g,_]of Object.entries(d.sections)){let v=_.area>0&&_.pressure>.8,M=h.get(g);if(!M&&!v)continue;if(!M){M=new cn,n.add(M),h.set(g,M);for(let y=0;y<12;y++)ni(M,0,0,0,1,1,12640764,0)}let E=g[0]==="R"?x:m;if(M.visible=v&&E.visible,!M.visible)continue;M.position.copy(_.arm).applyQuaternion(E.quaternion).add(E.position),M.quaternion.setFromUnitVectors(Y(0,0,1),_.normal.clone().applyQuaternion(E.quaternion));let S=Math.min(1,Math.sqrt(_.area/.028))*_.pressure/101.325;M.children.forEach((y,A)=>{let T=(d.t*2.7+A/12)%1;y.position.set(.56*T*Math.sin(A*31),.48*T*Math.cos(A*17),.12+T*6.5),y.scale.setScalar(.68+T*3.1),y.material.opacity=S*.55*(1-T)**1.4})}}let p=[];for(let d=0;d<14;d++){let m=ni(c,0,0,0,1,1,d%3?16745004:16774594,1),x=Y(Math.cos(d*2.4),Math.sin(d*2.4),Math.sin(d*5.7)).multiplyScalar(d?.45+d%4*.26:0);p.push({dir:x,p:m})}function u(){for(let[d,{original:m}]of t)d.geometry.dispose(),d.geometry=m;for(let d of e)d.geom.dispose();for(let d of h.values()){n.remove(d);for(let m of d.children)m.material.dispose()}h.clear(),e=[],s=0,t.clear(),o.clear()}return(d,m,x,g,_)=>{if((d.damage!==i||x!==r)&&(u(),i=d.damage,r=x),c.visible=!1,a&&(a.root.visible=!1),!i.length)return;if(f(d,x,m),_&&s<i.length)for(x.updateMatrixWorld(!0),m.updateMatrixWorld(!0);s<i.length;s++){let w=i[s];Lm(x,w,"station",t,e,o,d.t-w.t),Lm(m,w,"ship",t,e,o,d.t-w.t)}for(let w=e.length-1;w>=0;w--){let b=e[w],C=d.t-b.event.t;if(C>22){o.remove(b.pivot),b.geom.dispose(),e.splice(w,1);continue}b.pivot.position.copy(b.pos).addScaledVector(b.speed,C),b.pivot.quaternion.setFromAxisAngle(b.axis,C*b.rate).multiply(b.rotation)}let v=i.at(-1),M=d.t-v.t;if(M<1.46){c.visible=!0,c.position.copy(v.origin);let w=(.16+v.strength)*Math.exp(-M*3.9);l.intensity=3200*w;for(let{p:b,dir:C}of p)b.position.copy(C).multiplyScalar(M*11),b.scale.setScalar((9+M*28)*(1.26-.44*C.length())*(.32+v.strength)),b.material.opacity=Math.min(1,w*2.7)}if(!d.eva)return;a??=Cc(n);let{pos:E,orientation:S}=d.eva;if(a.pose({out:!0,move:0,t:d.t,x:0,z:0,jumpHeight:.2,landFlex:0},d,0,()=>0),a.root.quaternion.copy(S).multiply(new he().setFromEuler(new le(.25*Math.sin(M*.8),0,.38*Math.cos(M*.46)))),a.root.position.copy(E).addScaledVector(Y(0,1,0).applyQuaternion(S),-1),a.root.visible=d.view!==1,d.view===3)return;if(d.view===1){g.position.copy(E).addScaledVector(Y(0,1,0).applyQuaternion(S),.62),g.quaternion.copy(S),g.updateMatrixWorld();return}let y=kt.smoothstep(M,1,5),A=v.origin.clone().add(Y(14,7,21).applyQuaternion(v.shipQ)),T=E.clone().add(Y(1.3,1.3,5.1).applyQuaternion(S));g.position.copy(A.lerp(T,y)),g.up.set(0,1,0).applyQuaternion(S),g.lookAt(v.origin.clone().lerp(E,y)),g.up.set(0,1,0),g.updateMatrixWorld()}}function Fm(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,a=new Map,o=new Set,c=0,l=0,h=null,f="",p=!1,u=!1,d=matchMedia("(any-pointer:coarse),(max-width:600px)");function m(y){for(let A of a.values())if(A.keys.includes(y))return!0;return o.has(y)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function g(y){y===h&&x();let A=a.get(y);if(A){a.delete(y);for(let T of A.keys)m(T)||i.querySelector('[data-hold="'+T+'"]')?.classList.remove("held");m(A.button.dataset.hold)||A.button.classList.remove("held")}}function _(){o.clear();for(let y of a.keys())g(y);x(),i.querySelectorAll(".held").forEach(y=>y.classList.remove("held"))}function v(y){if(h!==y.pointerId)return;let A=s.getBoundingClientRect(),T=y.clientX-A.left-A.width/2,w=y.clientY-A.top-A.height/2,b=A.width*.33,C=Math.hypot(T,w),I=Math.max(0,Math.min(1,(C/b-.14)/.86));c=T/(C||1)*I,l=-w/(C||1)*I,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*b+"px,"+-l*b+"px)"}s.onpointerdown=y=>{h==null&&(y.preventDefault(),h=y.pointerId,s.setPointerCapture(h),s.classList.add("held"),v(y))},s.onpointermove=v,i.oncontextmenu=y=>y.preventDefault();for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,A=>g(A.pointerId));function M(y,A,T,w=T){let b=document.createElement("button");return b.type="button",b.dataset.hold=A,b.textContent=T,b.setAttribute("aria-label",w),y.append(b),["gear","fine","rcs"].includes(A)?(b.onclick=()=>{A==="gear"&&e(),A==="fine"&&(p=!p),A==="rcs"&&(u=!u),E()},b):(b.onpointerdown=C=>{if(C.preventDefault(),A==="Space"&&f==="air"&&t()){o.delete(A);return}b.setPointerCapture(C.pointerId),a.set(C.pointerId,{keys:[A],button:b}),A==="Space"&&f==="foot"&&o.add(A),b.classList.add("held")},(A==="KeyW"||A==="Space")&&(b.onpointermove=C=>{let I=a.get(C.pointerId);if(!I||f!=="air")return;let L=A==="KeyW"?"Space":"KeyW",N=i.querySelector('[data-hold="'+L+'"]'),D=N.getBoundingClientRect();C.clientX>=D.left&&C.clientX<=D.right&&C.clientY>=D.top&&C.clientY<=D.bottom?(I.keys.length===1&&I.keys.push(L),N.classList.add("held")):I.keys.length>1&&(I.keys.pop(),m(L)||N.classList.remove("held"))}),b)}function E(){if(!d.matches)return;let y=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",A=i.children[1],T=i.children[2];if(f!==y){let b=I=>I==="dock"||I==="space"||I==="air",C=b(y)&&b(f);if(C){for(let[I,L]of a)["KeyW","KeyS","KeyA","KeyD"].includes(L.keys[0])?L.keys.length=1:g(I);for(let I of[...A.children,...T.children])["KeyW","KeyS","KeyA","KeyD"].includes(I.dataset.hold)?I.classList.toggle("held",m(I.dataset.hold)):I.remove()}else _();f=y,u=p=!1,i.dataset.mode=f,C||(A.replaceChildren(),T.replaceChildren()),y==="foot"||y==="camera"?(n.surface?.out&&M(T,"Space","Jump"),M(T,"ShiftLeft",y==="foot"?"Run":"Fast")):y!=="linked"&&(C||(M(A,"KeyA","\u21B6","Roll left"),M(A,"KeyD","\u21B7","Roll right")),f==="air"?(M(A,"gear","Gear","Toggle landing gear"),M(A,"KeyZ","Drag","Air brake")):f==="dock"&&(M(A,"fine","Fine","Precision thrust"),M(A,"rcs","RCS","Translate with joystick")),C||M(T,"KeyW","Main","Main thrust"),f==="air"?M(T,"Space","Lift","Lift or double tap to hold altitude"):M(T,"ShiftLeft","Boost"),C||M(T,"KeyS","Retro","Reverse thrust"),M(T,f==="air"?"KeyB":"Space","Brake"))}i.hidden=y==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let w=u?"Move":f==="foot"?"Walk":f==="camera"?"Move":"Steer";s.lastChild.textContent!==w&&(s.lastChild.textContent=w,s.setAttribute("aria-label",w));for(let[b,C]of[["fine",p],["rcs",u],["gear",n.gear],["Space",f==="air"&&(n.surface||n.entry)?.hold!=null]]){let I=i.querySelector('[data-hold="'+b+'"]');I&&I.getAttribute("aria-pressed")!==String(C)&&I.setAttribute("aria-pressed",String(C))}}function S(){if(!d.matches)return null;let y=f==="foot"||f==="camera";return{x:y||u?0:l,y:y||u?0:-c,drive:y?l:0,side:y?c:0,strafe:u?c:0,lift:u?l:0,precision:p}}return d.onchange=()=>{_(),f="",E()},E(),{enabled:d,down:m,reset:_,axes:S,sync:E,consume:()=>o.clear()}}function ju(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function Um(n){let t=n.surface;if(!t&&n.integrity<=.01){n.message("Ranger disabled \xB7 Engines lost");return}if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2)}function km(n,t){n.engine==="start"?(n.spool=rt(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=rt(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function Rc(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*rt((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function Ys(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",a=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:a}}var Pc=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var zm=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],Qr=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Ic(n,t){let e=0,i=1;for(let[s,r,a]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let o=t[s]-n[s];if(Math.abs(o)<1e-8){if(n[s]<r||n[s]>a)return!0;continue}let c=(r-n[s])/o,l=(a-n[s])/o;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function Qu(n,t){if(Ic(n,t))return[t];let e=1/0,i=[];for(let s of zm)for(let r of zm){if(!Ic(n,s)||!Ic(s,r)||!Ic(r,t))continue;let a=Qr(n,s)+Qr(s,r)+Qr(r,t);a<e&&(e=a,i=s===r?[s,t]:[s,r,t])}return i}function Lc(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var Nm=[0,11.8],H2=[1.055,2.72],Bm=[0,2.72],Om=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function Vm(n,t,e,i){let[s,r]=i,[a,o]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[Bm,Nm],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(o<11.75&&o>1.5&&Math.abs(a)<1.18?[]:Qu(e,Nm)).concat([Bm,H2]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let m=Om[n.jobIndex++%Om.length];c.push(...Qu(e,m)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(Qr(e,i)>(n.order==="call"?3.2:7)){let m=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(m[0]=Math.sign(s||1)*5.75),c.push(...Qu(e,m))}n.nextJob=n.t+1.6}c.length===1&&Qr(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=Qr(e,l),u=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(a)<1.55&&o<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+rt(Math.min(u,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let d=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return d===1&&(c.shift(),c.length||(n.leaving=!1)),[a+(l[0]-a)*d,o+(l[1]-o)*d]}var en=[0,0,12.748645,7.84532,9.80665];var to=as,Dc=11.74;function ls(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return Y(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function vn(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var Ju=n=>ls(n,0,10).distanceTo(Y(n.x,0,n.z))<4.8,W2=n=>n.id===2?-.34:0,Gm=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,Wm=(n,t,e,i)=>{let[s,r]=vn(n,t,e);return r<.31||r>=Dc||Math.abs(s)>(r>to?.94:1.65)?i:Gm(n)+(W2(n)-Gm(n))*rt((r-to)/(Dc-to),0,1)};function eo(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=vn(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function qm(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=vn(t,t.x,t.z);if(!eo(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(ls(t,1.055,2.72)),Lc(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=ls(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=Y(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&Xm(n,0)}}function Xm(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=kt.smoothstep(e.seatTime-s,0,1.42),a=i?r:1-r,[o,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),f=s?kt.smoothstep(h,0,Math.min(.33,s)):0,p=ls(e,-.86+(o*(1-f)+.86)*kt.smoothstep(a,0,.68),.451+(c-h*1.56-.451)*kt.smoothstep(a,.55,1));e.x=p.x,e.z=p.z,e.depth=vn(e,e.x,e.z)[1],e.eye=jr[1]+.324*a,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*a,n.pitch=-.052-.08*a,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function Hm(n,t,e){let[i,s]=vn(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function q2(n,t){let e=vn(n,n.bot.x,n.bot.z),i=Vm(n,t,e,vn(n,n.x,n.z)),s=ls(n,...i).sub(n.bot);n.bot.add(s);let[r,a]=vn(n,n.bot.x,n.bot.z);if(n.crewInside=a<7.3&&a>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=rt((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let o=Math.atan2(s.x,s.z)-n.heading;n.heading+=rt(Math.atan2(Math.sin(o),Math.cos(o)),-t*4,t*4)}}function Ym(n,t,e,i){if(t.seatMotion)Xm(n,e);else if(t.out){let{drive:a=0,side:o=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=rt(n.pitch+c*e*1.25,-1.25,1.25);let p=t.depth<Dc&&t.depth>0&&Math.abs(vn(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),u=Y(o,0,-a).applyAxisAngle(Y(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(p),[d,m]=vn(t,t.x,t.z);if(a&&!o&&m>0&&m<10.7&&Math.abs(d)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let y=Y(Math.cos(t.yaw),0,-Math.sin(t.yaw));u.addScaledVector(y,-u.dot(y)-d*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*en[t.id]*e*e,t.jumpSpeed-=en[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=Y(),t.strideVel.add(u.sub(t.strideVel).clampLength(0,x));let g=t.strideVel.clone().multiplyScalar(e),_=t.x,v=t.z;Hm(t,_+g.x,v)&&(t.x=rt(_+g.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),Hm(t,t.x,v+g.z)&&(t.z=rt(v+g.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[M,E]=vn(t,t.x,t.z);t.depth=E,t.inPassage=Math.abs(M)<1.1&&E>.5&&E<Dc,t.reverse=a<0;let S=o||a?Math.atan2(o*(t.reverse?1:-1),Math.abs(a)):0;t.walkAngle=(t.walkAngle||0)+(S-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-_,t.z-v)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*rt((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&q2(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=rt(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=Y(),t.move=0)}var tf=1.04,Zm=3.24;function $m(n,t=1){let e=Math.abs(n)/(t*(n<0?Zm:tf));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var Kr=460,Fc=1130,X2=(8.376238-3.663366)/5,cs=X2*Math.sqrt(en[2]*Kr),Uc=250,ki=cs*Uc,no=Kr*tf*Math.sqrt(Math.log(Fc/.86)),Ku=1650,jm=2950;function ef(n){let t=Math.min(1,Math.max(0,(n-Ku)/(jm-Ku)));return(1-t*t*(3-2*t))**2}var Qm=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${ki.toFixed(5)}*floor(q/${ki.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(Zm*Kr).toFixed(4)}:${(tf*Kr).toFixed(4)});
  float h=${Fc.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${Ku}.0,${jm}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(ki*.29).toFixed(1)},${(ki*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var $s=n=>n.waveFront;function nf(n,t,e=0){let i=(s,r,a)=>((s-t+a)%r+r)%r-a;return n===2?i(120+e/cs,Uc,0):1/0}function sf(n,t){let e=nf(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=cs*((n.t-120)%Uc)-no;t.waveFront=i+ki*Math.round((t.shipZ-i)/ki)}e>t.left+60&&(t.warning=0),t.left=e}var Jm=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(en[2]*s*Math.tanh(s*.46)),e,i*2.39]}),Km=Jm.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function Zs(n,t,e){let i=n.weatherTime??n.t,s=$s(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-ki*Math.round((e-s)/ki),o=(Fc+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*$m(r,Kr)*ef(e-r);for(let[c,l,h,f,p]of Jm)o+=f*Math.sin(c*t+l*e-i*h+p);return o}function t0(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,a=Math.sin(r),o=Math.cos(r),c=Zs(t,i-7*a,s-7*o),l=Zs(t,i+7*a,s+7*o),h=Zs(t,i-4*o,s+4*a),f=Zs(t,i+4*o,s-4*a),p=Zs(t,i,s),u=(c+l+h+f+p*2)/6;t.swell=u;let d=rt(u/85,0,1);if(t.phase!=="landed"&&p>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=p),t.phase!=="landed")return;u>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let m=(l-c)/14,x=(f-h)/8,g=o*x+a*m,_=o*m-a*x,v=1+g*g+_*_,M=rt((u-850)/350,0,1),E=cs*d*(.31+1.02*M*M*(3-2*M)),S=t.sliding&&_<0,y=Math.hypot(t.vx,t.vz-E),A=S?.009+26e-5*y:.036+.009*y,T=(1-d)*.92+d*A;t.vx+=e*(-en[2]*g/v*d-t.vx*T),t.vz+=e*(-en[2]*_/v*d+(E-t.vz)*T),u>650&&t.vz>cs&&_<0&&(t.sliding=!0);let w=Math.atan2(-t.vx,-t.vz),b=Math.atan2(Math.sin(w-t.yaw),Math.cos(w-t.yaw)),C=d*rt((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(rt(b*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let I=(u-(t.lastLevel??u))/e;t.lastLevel=u,t.heaveRate+=e*(64*(u-t.heave)+12*(I-t.heaveRate)),t.heave=Math.max(p-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(m)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,m))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,u),t.surfing=(t.sliding||_>0)&&t.crest>u+1,t.surfSpeed=Math.hypot(t.vx,t.vz,I),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),u<.42&&(t.sliding||$s(t)>t.shipZ||ef($s(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function rf(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function e0(n,t,e){if(!(!e||e!==rf(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function io(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=vn(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=to?i<3?"Ranger cabin":"Airlock":"Outside"}function n0(n){let t=n.surface||n.entry,e=n.surface,i=io(n),s=e?.flood==="riding",r=s?0:t?nf(t.id,n.t,e?.shipZ||0):1/0,a=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",o=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=Ys(n);return{crew:i,hatch:a,state:o,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}function kc(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?io(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","fuel","empty","stress","fall","warn"].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function js(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,a=t*.008,o=0,c=1;for(let l=0;l<7;l++){o+=c*Math.abs(Math.sin(r+Math.sin(a*.83))*Math.cos(a-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-a*1.22,a=a*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*rt((i-36)/11,0,1)+Math.min(s*.296,149)*o**(e===3?1.8:1.42)}function zi(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new le().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function i0(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),zi(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function af(n,t,e,i,s,r,a){return r&&(n.hold=null),r?s:n.hold!=null?rt(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):a?rt(e-i+n.sink*2.35,0,s):0}function of(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function s0(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:a=!1,x:o=0,y:c=0,side:l=0,boost:h=!1}=i,f=en[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,p=Math.exp(-t.h/4200),u=en[t.id]+17,d=n.fuel>0&&n.engine==="ready",m=(z,J,ut)=>z+rt(J-z,-ut*e,ut*e);t.pitchRate=m(t.pitchRate,rt(o,-1,1)*.27,.35),t.yawRate=m(t.yawRate,rt(c,-1,1)*.41,.49),t.pitch=rt(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(rt(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),g=Math.cos(t.yaw),_=-x*t.vx-g*t.vz,v=g*t.vx-x*t.vz,M=Math.hypot(t.vx,t.vz);n.thrust=d?m(n.thrust,a?0:s,3.8):0;let E=(h?25:16)*n.thrust;t.transition=Math.sqrt(f/(.0046*p));let S=Math.max(0,_)**2*.0046*p,y=rt(Math.max(0,n.thrust)*2,0,1),A=rt(S/f,0,1)*y,T=A*rt(f+1.32*t.sink,-3,f*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),w=T+E*Math.sin(t.pitch)+51e-5*p*t.sink*Math.abs(t.sink),b=d?af(t,t.h,f,w,u,r,a):0,C=d&&t.hold!=null&&!s&&!l?of(M,u,b):0;n.liftPower=Math.hypot(b,C)/u,t.hover=!!a||t.hold!=null,t.airspeed=Math.max(0,_),t.support=A,t.sink+=e*(f-w-b),t.h+=e*-t.sink;let I=E*Math.cos(t.pitch),L=l*9-v*(.22+.025*M)-T*Math.sin(t.bank),N=t.pitch+Math.atan2(t.sink,Math.max(1,_)),D=C/Math.max(.001,M)+p*M*(57e-5+.0034*Math.sin(N)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(a?1.27:0);t.vx+=e*(-x*I+g*L-D*t.vx),t.vz+=e*(-g*I-x*L-D*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",d||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let R=js(t.shipX,t.shipZ,t.id),k=t.h-R;t.clearance=k;let O=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&k<O+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),k<=0&&(t.h=R,t.sink>(n.gearTravel>.96?5:2.4)||M>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=R,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var r0=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],a0=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],o0=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?a0:r0)[n.view-4]?.[0];function zc(n,t,e){let[,i,s]=(t.carrier?a0:r0)[t.view-4],r=Y(...i),a=Y(...s),o=Y(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(r,a,o)).premultiply(e.quaternion)}function l0(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),a=s?e:i,o=s?Y(2.28,.53,6.42):Y(-3.74,1.42,12.12),c=s?Y(.46,.13,5.91+Math.min(3,r*.46)):Y(0,0,8.52);n.position.copy(o).applyQuaternion(a.quaternion).add(a.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(o,c,Y(0,1,0))).premultiply(a.quaternion)}function c0(n,t){let e=Y(1.34,-4.59,7.88),i=Y(0,ei.outerY,ei.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new qt().lookAt(e,i,Y(0,0,-1))).premultiply(t.quaternion)}function h0(){let n=new fn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,hi);n.wrapS=n.wrapT=sn,n.magFilter=n.minFilter=Ge,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new jt},opacity:{value:0}},e=new ie(new bn(31,32,20),new Re({transparent:!0,depthWrite:!1,side:Qe,uniforms:t,vertexShader:`varying vec3 dir;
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
   }`}));return e.renderOrder=-1,(i,s,r)=>{let a=r.surface,o=r.entry,c=a?a.h:o?.alt??1e6,l=a?kt.smoothstep(c,a.id===3?900:370,1720):1-kt.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][a?.id??o.id]))}}var u0="periapsis.transfer.v1";function Y2(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=Y().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function Z2(n,t){let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function $2(n,t){return!t||typeof t!="object"?t:t.v3?Y().fromArray(t.v3):t.quat?new he().fromArray(t.quat):t.v2?new Yt().fromArray(t.v2):t.v4?new me().fromArray(t.v4):t.euler?new le().fromArray(t.euler):Array.isArray(t.path)?new As(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function f0(n,t={}){let e=0,i=!1;function s(r=!1){let a=Date.now();if(!(!r&&a-e<1e3)){e=a;try{let o={version:2,at:a,flight:n,prefs:t.read?.()};localStorage.setItem(u0,JSON.stringify(o,Z2))}catch(o){i||console.warn("Flight save unavailable",o),i=!0}}}try{let r=JSON.parse(localStorage.getItem(u0)||"null",$2);if(r?.version===2){let a=r.flight;if(!a.pos?.isVector3||!a.q?.isQuaternion||!Number.isFinite(a.t)||!a.vel?.isVector3)throw Error("Invalid flight");for(let[o,c]of Object.entries(a))!(o in Object.getPrototypeOf(n))&&o!=="say"&&(n[o]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(o=>!o.hits)&&(n.damage=n.damage.filter(o=>o.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let o=(Date.now()-r.at)/1e3;o>5&&n.sleep(o)}}else r&&Y2(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var Nc=[{h:945,x:16},{h:405,x:-15}],d0=14,Bc=24;function lf(n){if(n.id===3){if(n.phase==="down")return Nc.find(t=>n.h>=t.h-Bc-10);if(n.phase==="up")return Nc.findLast(t=>n.h<=t.h+Bc+10)}}function Oc(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return d0-e-Math.abs(n.shipX-t.x)}function cf(n){let t=lf(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&Oc(n,t)<2.5,s=rt(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function p0(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of Nc)Math.abs(n.h-e.h)<=Bc+8&&Oc(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function m0(){let n=new cn,t=new wn({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of Nc)for(let s of[-1,1]){let r=new un(1,1,1,28,10,64),a=r.attributes.position,o=[];for(let c=0;c<a.count;c++){let l=a.getX(c)*s+.5,h=a.getY(c),p=a.getZ(c)*620,u=Math.max(0,Math.abs(p)-38),d=Math.sin(p*.095+l*26)*.55+Math.sin(p*.021-l*14)*.3+Math.cos(l*52+p*.37)*.15,m=rt(u/56+l*9,0,1),x=d0+Math.min(1,u/45)*(10+d*13)+Math.abs(h)*1.2,g=e+h*(Bc*2+m*d*31)+d*m*13+Math.sin(p*.1)*m*3;a.setXYZ(c,i+s*(x+l**1.7*375),g,p);let _=rt(.24+(h+.5)*.49+.12*d+.105*Math.cos(h*71+p*.018)+.09*Math.sin(p*.43),.06,1);o.push(.052+.79*_*_,.14+.72*_,.225+.73*_)}r.setAttribute("color",new fe(o,3)),r.computeVertexNormals(),n.add(new ie(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var j2=2/139.6,hf;function Q2(){return hf||(hf=fetch(qe("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let o=0;o<i;o++,e+=2)s[o]=t.getInt16(e,!0)*j2/400;let r=new be;r.setAttribute("position",new Le(s,3)),r.computeVertexNormals();let a=new Float32Array(i);for(let o=0;o<i;o+=9){let c=Math.abs(s[o+1]),h=Math.abs(s[o+2])<.121&&Math.abs(s[o])<.121?.145:c>.97?.27:.36;for(let f=o;f<o+9;f+=3)a[f]=h,a[f+1]=h*.99,a[f+2]=h*.94}return r.setAttribute("color",new Le(a,3)),r})})),hf}var g0=Ac();g0.shininess=48;function Vc(n){let t=de(n),e=[],i=[],s=new Ii({color:1053721,shininess:85}),r=-1;for(let o=0;o<4;o++){let c=de(t,(o-1.5)*.251,1,0);e.push(c);let l=ye(c);for(let h of[-1,1]){for(let f of[-.745,-.497,0,.497,.745])o>0&&o<3&&f<0||l.box(At,0,f,h*.1229,.244,.004,.002);for(let f of[-.103,.103])for(let p of[-.972,-.475,.475,.972])l.cyl(2631973,f,p,h*.124,.004,.003,1.57,0,0,8)}if(o===1||o===2){for(let d of[-.627,.627])l.box(10197911,0,d,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=de(c,0,.405,.124),f=document.createElement("canvas");f.width=f.height=256;let p=new Vn(f);p.colorSpace=Ve;let u=new ie(new dn(.219,.255),new an({map:p}));if(u.position.z=.01,h.add(u),i.push({panel:h,map:p,c:f.getContext("2d"),i:o}),o===1){let d=document.createElement("canvas");d.width=256,d.height=384;let m=d.getContext("2d");m.fillStyle="#cc562c",m.save(),m.translate(103,354),m.rotate(-Math.PI/2),m.font="bold 114px sans-serif",m.fillText("TARS",0,0),m.restore();for(let _=0;_<12;_++)m.beginPath(),m.arc(143+37*(_%3),51+42*Math.floor(_/3),_%3===0?12:9,0,Math.PI*2),m.fill();let x=new Vn(d);x.colorSpace=Ve;let g=new ie(new dn(.233,.33),new an({map:x,transparent:!0,depthWrite:!1}));g.position.set(0,.063,.13),c.add(g)}}l.finish()}Q2().then(o=>{o.forEach((c,l)=>{let h=new ie(c,l<4?g0:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function a(o,c){if(t.scale.setScalar(o.propScale?.76:1),!(o.t>=r&&o.t-r<.12)){r=o.t;for(let{map:l,c:h,i:f}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=f===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let p=o.surface;h.fillText(f===1?"TARS":p?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let u=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);f===1?u.slice(0,5).forEach((d,m)=>h.fillText(d,14,91+m*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(p&&p.id!==2?String(p.readings||0):p?Math.max(0,Math.ceil(p.left))+" S":o.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(p?.id===3?"ICE READINGS":p?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let d=0;d<21;d++)h.fillRect(13+d*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(d*.7+o.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:a,pose(o,c,l,h=!1,f=0,p=0){let u=Math.sin(o),d=Math.cos(o),m=Math.pow(Math.abs(d),6),x=.066*c*u;for(let g=0;g<4;g++){let _=e[g],v=g===0?-1:g===3?1:0;if(h){let w=(g<2?-1:1)*.224*d;_.rotation.set(w,0,.024*u),_.position.set((g-1.5)*.251,Math.cos(w)+.126*Math.abs(Math.sin(w))+.118*Math.max(0,u*(g<2?-1:1)),-.92*Math.sin(w));continue}let M=v*u,E=c*Math.max(0,M),S=c*(v?.335*v*d:-.044*d);_.rotation.x=S,_.rotation.z=x+(v?.13*v*E:0);let y=Math.cos(_.rotation.z),A=Math.cos(S)*y+.123*(Math.abs(Math.sin(S))+Math.abs(Math.sin(_.rotation.z))),T=v?.204*E+.047*c*m:.127*c*(1-m);if(_.position.y=A+T,_.position.x=(g-1.5)*.251+.095*v*E,_.position.z=-.84*Math.sin(S)+.006*l,f>0){let w=p+g*Math.PI/4;_.rotation.x+=f*Math.atan2(Math.sin(w-S),Math.cos(w-S)),_.rotation.z*=1-f,_.position.y+=(1.012-_.position.y)*f,_.position.z*=1-f}}}}}var ve=128,Ni=.25,Gc=1/40,J2=.46,K2=en[2]*J2,tM=K2*Gc*Gc/(Ni*Ni),x0=ve*Ni;function y0(){let n=new Float32Array(ve*ve),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(ve*ve*4),r=0,a=0,o=0,c=0,l=0,h=-1;for(let d=0;d<ve;d++)for(let m=0;m<ve;m++){let x=Math.min(m,d,ve-1-m,ve-1-d);i[d*ve+m]=.984-.49*Math.max(0,1-x/12)**2}function f(d,m,x){if(d=Math.round(d/Ni)-r,m=Math.round(m/Ni)-a,!(d<3||m<3||d>=ve-3||m>=ve-3))for(let g=-2;g<=2;g++)for(let _=-2;_<=2;_++){let v=_*_+g*g;t[(m+g)*ve+d+_]+=x*(v===0?1:v<=2?.31:-.2175)}}function p(){for(let m=1;m<ve-1;m++)for(let x=m*ve+1;x<(m+1)*ve-1;x++){let g=n[x],_=n[x-1]+n[x+1]+n[x-ve]+n[x+ve]-4*g;e[x]=(g+(g-t[x])*i[x]+tM*_)*(.999-.04*(1-i[x]))}let d=t;t=n,n=e,e=d}function u(d,m){let x=Math.floor((d.out?d.x:d.shipX)/Ni)-ve/2,g=Math.floor((d.out?d.z:d.shipZ)/Ni)-ve/2;if(Math.abs(x-r)>8||Math.abs(g-a)>8){for(let _ of[n,t]){e.fill(0);for(let v=1;v<ve-1;v++){let M=v+g-a,E=Math.max(1,1+r-x),S=Math.min(ve-1,ve-1+r-x);M>0&&M<ve-1&&S>E&&e.set(_.subarray(M*ve+E+x-r,M*ve+S+x-r),v*ve+E)}_.set(e)}r=x,a=g}if(d.touch>=0&&d.touch!==h){h=d.touch;for(let _=0;_<36;_++)f(d.shipX+3.9*Math.sin(_*.17453),d.shipZ+7.6*Math.cos(_*.17453),.046)}if(d.out&&!d.inPassage&&!d.jumpHeight){let _=Math.floor(d.pace/.52),v=Math.floor(d.stride/.61);(_!==c||d.landFlex>.94)&&f(d.x+(_%2?.13:-.13),d.z,d.landFlex>.94?.096:.04),v!==l&&f(d.bot.x,d.bot.z,.067),c=_,l=v}for(o+=Math.min(.25,m);o>=Gc;)p(),o-=Gc;for(let _=ve;_<ve*ve-ve;_++)s[4*_]=128.5+Math.max(-127,Math.min(127,n[_]*680)),s[4*_+1]=128.5+Math.max(-127,Math.min(127,(n[_+1]-n[_-1])*740)),s[4*_+2]=128.5+Math.max(-127,Math.min(127,(n[_+ve]-n[_-ve])*740)),s[4*_+3]=Math.min(255,Math.abs(n[_]-t[_])*12e3);return[r*Ni,a*Ni]}return s.fill(128),{pixels:s,update:u,N:ve}}var v0=`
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
`,_0=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${x0.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,eM=_0+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${Qm}
  vec2 p=P.xz;
  float height=swell*h;
  ${Km}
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
}`,nM=_0+v0+`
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
}`;function iM(n,t){let e=n===2,i=new dn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=o=>o*94+o**3*1950+o**15*12500;for(let o=0;o<s.count;o++){let c=s.getX(o)*2,l=-s.getY(o)*2,h=r(c),f=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(o,h,js(h,f,n),f)}i.computeVertexNormals();let a=new ie(i,new Re({uniforms:t,vertexShader:eM,fragmentShader:nM,side:ze}));return a.frustumCulled=!1,a}function M0(n,t,e,i){let{renderer:s,camera:r,scene:a}=n,o=new ws,c=Vc(o),l=Cc(o),h=new ie(new bn(18e3,40,28),new Re({side:Qe,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:v0+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,o.add(h);let f=new fn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,hi);f.wrapS=f.wrapT=sn,f.magFilter=f.minFilter=Ge,f.needsUpdate=!0;let p={};for(let[R,k]of Object.entries({detail:0,randomField:f,hullPlane:new me,wake:f,wakeOrigin:new Yt,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new Yt,craft:new Yt,boots:new Yt,sun:Y(),air:new jt,lightColor:new jt,deep:new jt}))p[R]={value:k};h.material.uniforms=p;let u=new es(16772825,2.4);o.add(u,new Cs(14872063,9007717,1.65));let d=de(o,13,0,-22),m=ye(d);m.cyl(Bt,0,.7,0,.11,1.7,0),m.box(At,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let R of[-1,1])m.rod(Bt,[0,1.18,0],[R*.54,.05,0],.057);m.cyl(Xe,0,1.886,0,.126,.31,0,0,0,12,.126,1),m.finish();let x=ni(d,0,1.98,0,3.8,3.8,16750132,1),g=de(o),_=ye(g);for(let R of[-1,1])for(let k of[-1,1]){let O=R*2.35,z=k*4;_.rod(Bt,[R*1.66,.14,z-.64],[O,-1.42,z],.145),_.rod(10921893,[O,-1.42,z],[R*2.05,-.36,z+.78],.073),_.cyl(At,O,-1.36,z,.147,.46,0,0,Math.PI/2),_.box(At,O,-1.48,z,.69,.19,2.1,0,0,0,.075),_.box(Bt,O,-1.38,z-1.11,.69,.13,.49,.43,0,0,.034);for(let J=0;J<7;J++)_.box(Bt,O,-1.375,z-.81+J*.28,.51,.027,.05)}_.finish();let v=1400,M=new Float32Array(v*3),E=new be;for(let R=0;R<M.length;R++)M[R]=Math.random();E.setAttribute("position",new Le(M,3));let S=new ji(E,new Re({transparent:!0,depthWrite:!1,uniforms:p,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));S.frustumCulled=!1,o.add(S);let y=new ji(E,new Re({transparent:!0,depthWrite:!1,uniforms:{...p,vent:{value:0},lift:{value:0},origin:{value:Y()},pose:{value:new ne}},vertexShader:`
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
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));y.frustumCulled=!1,o.add(y);let A,T,w,b,C,I;function L(){A&&(b&&(o.remove(b),b.userData.release(),b=null),I&&(I.dispose(),C=I=null,p.wake.value=f),o.remove(A,T),A.geometry.dispose(),A.material.dispose(),T.dispose(),T.geometry.dispose(),T.material.dispose(),A=T=w=null)}function N(R){L(),R===2&&(C=y0(),I=new fn(C.pixels,C.N,C.N,yn),I.magFilter=I.minFilter=Ge,I.needsUpdate=!0,p.wake.value=I),w=R,A=iM(w,p),o.add(A);let k=w===3;k&&(b=m0(),o.add(b)),p.air.value.set([0,0,12632249,11914714,15119238][w]),p.deep.value.set([0,0,4410712,3164518,4728885][w]),p.lightColor.value.set(k?13430271:16770758),p.sun.value.set(-.43,k?.34:.24,-.88).normalize(),u.position.copy(p.sun.value),T=new Ts(new Ra(1,0),new wn({color:k?8562875:8802619,roughness:.86,flatShading:!0}),w===2?0:1e3);let O=new We;for(let z=0;z<T.count;z++){let J=14+Math.random()**2*102,ut=Math.random()*6.28,It=J*Math.sin(ut),Vt=J*Math.cos(ut),st=.05+Math.random()**3*J*.055;J<50&&(st*=.29),O.position.set(It,js(It,Vt,w)-st*.51,Vt),O.rotation.set(.34,ut,.21),O.scale.set(st,st*(k?1.66:.73),st*1.14),O.updateMatrix(),T.setMatrixAt(z,O.matrix)}o.add(T)}function D(R,k,O){p.detail.value=+n.ultra();let z=R.surface;z.id!==w&&N(z.id);let J=w===2,ut=z.h,It=z.t,Vt=z.impact;if(J&&ut<30&&(p.wakeOrigin.value.set(...C.update(z,O)),I.needsUpdate=!0),p.planing.value=z.flood==="riding"?kt.smoothstep(Math.hypot(z.vx,z.vz),26,100):0,p.hullYaw.value=z.yaw,p.stepRate.value=Math.min(1,z.move),p.t.value=z.weatherTime??It,p.storm.value=z.wind,p.front.value=J?$s(z):0,p.world.value=w,p.alt.value=ut,p.craft.value.set(z.shipX,z.shipZ),J){let Et=Y(0,1,0).applyQuaternion(z.attitude);p.hullPlane.value.set(-Et.x/Et.y,-Et.z/Et.y,z.heave+.03,z.flood==="riding"?1:0)}p.touch.value=z.touch<0?-1:It-z.touch,p.robot.value.set(z.out?z.bot.x:400,z.out?z.bot.z:400),p.boots.value.set(z.out?z.x:400,z.out?z.z:400);let st=t.ship;o.add(st,e.room),st.visible=R.view!==1||z.out&&(!z.inPassage||z.depth>6.8);let H=kt.smoothstep(ut,410,1800);st.position.set(z.shipX,ut+(J?.96:1.24+.32*R.gearTravel)+z.heave+Vt*2,z.shipZ),st.quaternion.copy(z.attitude),t.body.rotation.set(-.023*H,0,-.057*H),t.update(R.t,Math.max(Rc(R),z.spark||0),0,1,z,R.pos,null,1/0,R.liftPower);let $=y.material.uniforms;$.origin.value.copy(st.position),$.pose.value.setFromMatrix4(new qt().makeRotationFromQuaternion(st.quaternion)),$.vent.value=z.vent||(z.flood==="draining"?.31:0),$.lift.value=Math.min(1,R.liftPower*2)*Math.exp(-ut*.2)+Math.exp(-Math.abs(It-z.touch))+.5*Math.min(1,z.heave/20),y.visible=J&&($.vent.value>0||$.lift.value>.02),g.visible=st.visible&&R.gearTravel>.001,g.scale.y=R.gearTravel,g.position.copy(st.position),g.quaternion.copy(st.quaternion),e.update(R,k,O),e.room.visible=!st.visible||z.out||z.hatch>0,e.room.position.copy(st.position).add(Y(0,-.82,0).applyQuaternion(st.quaternion)),e.room.quaternion.copy(st.quaternion);let nt=(Et,B)=>Wm(z,Et,B,js(Et,B,w)-(J?.34:0)),lt=nt(z.x,z.z);l.pose(z,R,lt,nt),c.bot.visible=z.out||z.hatch>0,c.bot.position.copy(z.bot),c.bot.position.y=nt(z.bot.x,z.bot.z),c.bot.scale.setScalar(z.inPassage?.87:1),c.bot.rotation.y=z.heading;let dt=/Sampling|Testing/.test(z.botActivity||"");if(c.bot.rotation.x=dt?-.16*Math.sin(Math.PI*rt((z.nextJob-z.t)/10,0,1)):0,z.out&&c.pose(z.stride*3.13,Math.min(1,z.robotSpeed*.48),k.level,!1,z.roll,z.stride),z.out&&c.refresh(R,k),c.bot.visible&&!R.propScale&&c.bot.scale.setScalar(.9+.1*kt.smoothstep(vn(z,z.bot.x,z.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(It*6),d.visible=!z.sample,z.out){if(r.position.set(z.x,lt+(z.jumpHeight||0)-.071*(z.landFlex||0)+(z.eye||1.628)+Math.sin(z.pace*4)*.027,z.z),r.rotation.set(R.pitch,R.yaw,.017*Math.sin(z.pace*2),"YXZ"),R.view!==1){let Et=l.root.position.clone().add(Y(0,1.13,0)),B=R.view===2?Y(.46,.79,3.54).applyEuler(new le(rt(R.pitch,-.88,.17),R.yaw,0,"YXZ")):Y(0,0,5).applyEuler(new le(-z.orbitPitch,z.orbitYaw,0,"YXZ"));for(let Zt=1;Zt<=16;Zt++){let Dt=Et.clone().addScaledVector(B,Zt/16).sub(st.position).applyQuaternion(st.quaternion.clone().invert());if(!(Math.abs(Dt.x)<.65&&Dt.z>.25&&Dt.z<9.5&&Dt.y<.97)&&Math.abs(Dt.x)<4.96&&Math.abs(Dt.y)<1.55&&Dt.z>-10.35&&Dt.z<8.65){B.multiplyScalar((Zt-1)/16);break}}r.position.copy(Et).add(B),r.position.y=Math.max(r.position.y,.6+js(r.position.x,r.position.z,w)),r.lookAt(Et),B.length()<.66&&(l.root.visible=!1,r.position.copy(Et).add(Y(0,.488,0)),r.rotation.set(R.pitch,R.yaw,0,"YXZ"))}}else if(R.view>=4)zc(r,R,st);else if(R.view===1)e.eye(r.position,R).applyQuaternion(st.quaternion).add(e.room.position),r.rotation.set(R.walk?R.pitch:R.pitch-.052-.15*(1-H)*Math.min(1,ut/150),R.yaw,0,"YXZ"),r.quaternion.premultiply(st.quaternion);else{let Et=Y(5,6.6-3.6*R.liftPower*kt.smoothstep(ut,1,7),29).applyAxisAngle(Y(0,1,0),z.yaw);if(R.view===3&&(Et=Y(0,0,26).applyEuler(new le(-z.orbitPitch,z.orbitYaw,0,"YXZ"))),J&&ut<1250){if(R.view===2&&z.phase==="landed"){let Ot=kt.smoothstep($s(z)-z.shipZ,-no-460,-no+115)*(1-kt.smoothstep($s(z)-z.shipZ,2850,4500));Et.applyAxisAngle(Y(0,1,0),Ot*(1.53-z.yaw)),Et.multiplyScalar(1+Ot*.27),Et.y+=Ot*Math.min(6,z.heave*.15)}let B=st.position.y+1.8,Zt=Et.y+Math.min(3,z.heave*.21);for(let Ot=2;Ot<=16;Ot++){let bt=Ot/16,j=Zs(z,z.shipX+Et.x*bt,z.shipZ+Et.z*bt);Zt=Math.max(Zt,1.8+(j-B+bt*7)/bt)}let Dt=z.cameraLift??Zt;Et.y=z.cameraLift=Math.max(Zt,Dt+(Zt-Dt)*(1-Math.exp(-O*3.1)))}if(r.position.copy(st.position).add(Et),r.lookAt(st.position.clone().add(Y(0,1.8,-1))),R.view===3&&H>0){let B=Et.clone().applyQuaternion(st.quaternion),Zt=new he().setFromRotationMatrix(new qt().lookAt(B,Y(),Y(0,1,0).applyQuaternion(st.quaternion)));r.position.lerp(st.position.clone().add(B),H),r.quaternion.slerp(Zt,H)}if(R.view===2&&H>0){let B=Y(0,(5.57-3.1*R.liftPower+Math.sin(R.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(st.quaternion);r.position.lerp(st.position.clone().add(B),H),r.quaternion.slerp(st.quaternion,H)}}if(R.view===2&&z.phase==="down"&&w===3&&!z.out&&!z.free){let Et=kt.smoothstep(ut,150,355)*(1-kt.smoothstep(ut,1210,1770)),B=Y(0,31,11).applyAxisAngle(Y(0,1,0),z.yaw),Zt=new he().setFromRotationMatrix(new qt().lookAt(B,Y(),Y(0,1,0)));r.position.lerp(B.add(st.position),Et),r.quaternion.slerp(Zt,Et)}if(z.out&&c.bot.visible){let Et=r.position,B=Y(z.x,lt+1.23,z.z).sub(Et),Zt=c.bot.position.clone().add(Y(0,1.12,0)).sub(Et),Dt=rt(Zt.dot(B)/Math.max(B.lengthSq(),.001),0,1);Zt.addScaledVector(B,-Dt).length()<.83&&(c.bot.visible=!1)}let Ct=.001*z.wind+91e-6*Math.abs(z.heaveRate)+.028*Math.exp(-Math.abs(It-z.touch)*2)+.087*Vt;r.rotateZ(Math.sin(It*19)*Ct+Vt*.42),r.rotateX(Math.sin(It*41)*Ct),r.updateMatrixWorld(),h.position.copy(r.position),i(o,r,R),s.setRenderTarget(null),s.clear(),s.render(o,r),a.add(st,e.room)}return D.prepare=R=>{w!==R&&N(R)},D.release=L,D}var Qs=(...n)=>new V(...n),Hc=Qs(0,0,1),sM=.4,uf=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;uf.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}uf.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var rM=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function b0(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,a,o,c]of rM){let l=Qs(r,a,o).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,f,p,u,d]of uf){if(Math.abs(l.z)>d+c)continue;let m=Math.cos(h),x=Math.sin(h),g=l.x*m+l.y*x-f,_=-l.x*x+l.y*m;if(Math.abs(g)>p+c||Math.abs(_)>u+c)continue;let v=Qs(g,_,l.z);v.sub(v.clone().clamp(Qs(-p,-u,-d),Qs(p,u,d)));let M=c-v.length();if(M<=0||M<=s?.pen)continue;v.lengthSq()||v.set(0,0,l.z>=0?1:-1),v.normalize().applyAxisAngle(Hc,h),s={point:l.clone().addScaledVector(v,-c).applyQuaternion(n.stationQ),pen:M,normal:v.applyQuaternion(n.stationQ)}}}return s}function ff(n,t,e,i){let s=i.normal,r=i.point,a=n.dockAxis.clone().cross(r).multiplyScalar(e),o=n.vel.clone().multiplyScalar(t).sub(a),c=Math.max(0,-o.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<sM||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*o.length()),h=Math.min(1,l/18),f=n.body[1].clone().multiplyScalar(t).add(r),p={t:n.t,n:s,velocity:a,origin:f,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:f.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};lM(n,p,l,o,t,e),n.damage.push(p),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector(Qs(.17,.3,-.25),h);let u=n.sections.R0;if(u&&u.integrity<=0){df(n,t,s);return}if(n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.message("Ranger disabled \xB7 Engines lost \xB7 Cabin "+(u?.area?"breached":"intact"),7)}function df(n,t,e=null){n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let i=Qs(0,1,0).applyQuaternion(n.q),s=n.pos.clone().multiplyScalar(t).addScaledVector(i,2.5),r=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(i,e?2.2:.6);e&&(s.addScaledVector(e,2),r.addScaledVector(e,1.1)),n.eva={pos:s,drift:r,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message(e?"Cabin destroyed \xB7 Thrown clear \xB7 Suit on emergency oxygen":"Hatch open \xB7 Clear of the Ranger \xB7 Suit on emergency oxygen",5)}function w0(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new he().setFromEuler(new le((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new he().setFromEuler(new le(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var S0=12e5,so=25e3,Wc=S0*24**2,aM=Wc*.56,oM=101.325;function T0(n,t,e,i){let s=e.clone().divideScalar(S0);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/Wc}function lM(n,t,e,i,s,r){let a=t.station,o=t.ship,c=Math.hypot(a.x,a.y)>17?(Math.round(Math.atan2(a.y,a.x)*6/Math.PI)+12)%12:a.x>5?13:12,l=o.z>4.5?Math.abs(o.x)>1.55?o.x>0?3:2:1:Math.abs(o.x)>3.6?o.x>0?5:4:0,h="E"+c,f="R"+l;t.hits=[h,f],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(Wc*r));for(let x of t.hits){let g=x[0]==="R",_=n.sections[x]??={integrity:100,pressure:g&&l>1?null:oM,area:0,volume:g?l===0?78:13:c===12?65:c===13?100:350},v=_.integrity;_.integrity=Math.max(0,v-(g?100:83)*Math.min(1,e/18)**1.35),_.integrity<=82&&_.pressure!==null&&(_.area+=6e-4+.18*((100-_.integrity)/100)**3,_.arm=(g?o:a).clone(),_.normal=t.n.clone().multiplyScalar(g?-1:1).applyQuaternion((g?t.shipQ:t.stationQ).clone().invert()))}let p=a.clone().applyQuaternion(t.stationQ),d=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(d,-1/s);let m=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(d).multiplyScalar(so);if(n.sections[h].area>0){let x=so*.9*t.strength;m.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/so/s)}T0(n,p,m,s)}function pf(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let a=r.pressure;r.pressure=a*Math.exp(-t*196*r.area/r.volume);let o=(a-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-o*318),f=r.arm.clone().applyQuaternion(l);c||n.linked?T0(n,f,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(so*e)),n.omega.addScaledVector(f.cross(h).applyQuaternion(n.q.clone().invert()),1/(so*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),a=n.momentum.length()/aM,o=new he().setFromAxisAngle(r,a*t);n.mount.premultiply(o).multiply(new he().setFromAxisAngle(Hc,-a*t)).normalize();let c=Hc.clone().applyQuaternion(n.mount),l=new he().setFromUnitVectors(c,r);n.mount.premultiply(new he().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot(Hc.clone().applyQuaternion(n.mount))/Wc}n.spinBias+=t*(n.stationSpin-i)}}var mf=.08,A0=n=>Y(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),E0=(n,t)=>1-Math.exp(-t*(n.carrier?1.12:3.1));function Js(n,t,e){let i=n.q.clone().invert().multiply(e),s=Y(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),o=s.setLength((i.w<0?-r:r)/t).sub(n.omega).divideScalar(E0(n,t)).add(n.omega).divide(A0(n));return{x:o.x,y:o.y,z:o.z}}function C0(n,t,e,i,s){if(e.drive!=null||e.brake)return{...Js(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||Y(),a=e.velocity||Y(),o=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(o).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=a.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(mf).clampLength(0,1);return{...Js(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function ro(n,t,e,i){let{x:s=0,y:r=0,z:a=0,brake:o=!1,precision:c=!1}=e,l=Y(rt(s,-1,1),rt(r,-1,1),rt(a,-1,1)).multiply(A0(n));n.omega.lerp(l,E0(n,t)),n.q.multiply(new he().setFromEuler(new le(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let h=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!o,f=n.sections?.R2?.integrity??100,p=n.sections?.R3?.integrity??100,u=n.carrier?1:(f+p)/200,d=h?rt(e.drive||0,-1,1)*u:0;f!==p&&!n.carrier&&(n.omega.y+=t*d*(p-f)*8e-4),n.previousDrive=n.thrust,n.commandDrive=d,n.precision=!!c,n.thrust=c?0:n.thrust+(d-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(h&&e.strafe||0,h&&e.lift||0,c?-d:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function gf(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:a=!1}=e,o=n.translation.clone().multiplyScalar(mf),c=0;if(!s){let h=qu(i,r),f=n.previousDrive-n.commandDrive,p=-Math.expm1(-6*t)/6;o.z=-h*(n.commandDrive+f*p/t),c=-h*f*((t-p)/6-.5*t*p)}o.applyQuaternion(n.q),a&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,o.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(o).applyQuaternion(n.q.clone().invert()).divideScalar(mf).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(Y(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(o,.5*t*t/i),n.vel.addScaledVector(o,t/i).clampLength(0,.12),a&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(o.length()*.24+18e-5))}var xf=n=>Math.hypot(n.x-13,n.z+22),R0=n=>n.id===2?"Wave":"";function Ks(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:Y(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},sf(n,n.surface),n.omega.set(0,0,0)}function qc(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):(zi(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),e0(n,e,t);return}if(t==="exit"||t==="board")qm(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&xf(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function P0(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,sf(n,i),i.phase==="landed"&&(Ym(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,qc(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:a=0,side:o=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let f=i.phase!=="landed";if(f&&(s||h||r||a||o||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&zi(n),f&&i.free)s0(n,i,t,e);else if(i.phase==="down"){let _=en[i.id];(s||r||a||o||l)&&(i.guided=!1);let v=i.id===3&&i.guided?cf(i):null,M=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),E=s<-.05,S=l||v?.hold?0:E?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,M*(1+Math.max(0,s)*.36)),y=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),A=_/(1+i.h/(i.local.radius*i.local.scale))**2,T=rt(A-y+(i.sink-S)*3.2,0,_+17);i.sink+=t*(A-y-T),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||v?.hold;let w=rt(i.h/8,0,1);i.yawRate+=(a*.37*w-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let b=Math.sin(i.yaw),C=Math.cos(i.yaw),I=rt(-1.6*i.shipZ-1.6*i.vz,-14,14),L=rt(v?(v.lateral*C-I*b)/7:o-a,-1,1)*w*7,N=rt(v?(v.lateral*b+I*C)/8:r,-1,1)*w*8;i.vx+=t*(L*C+N*b-i.vx*1.1),i.vz+=t*(N*C-L*b-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let D=i.shipX-13,R=i.shipZ+22,k=Math.hypot(D,R);if(k<14&&i.h<24&&(i.shipX=13+14*D/Math.max(.001,k),i.shipZ=-22+14*R/Math.max(.001,k)),i.waveOrigin=i.shipZ,i.id!==2){let z=Math.hypot(i.shipX,i.shipZ),J=31+Math.min(90,i.h*.22);z>J&&(i.shipX*=J/z,i.shipZ*=J/z)}i.bank+=(rt(-L*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let O=kt.smoothstep(i.h,65,1800);i.pitch+=(-1.32*O-.095*w+N*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=T/(_+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let _=cf(i);i.vx+=t*(_.lateral-i.vx*1.1),i.shipX+=i.vx*t,_.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*kt.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&t0(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let _=i.id===2&&i.out?i.left+(i.z-i.shipZ)/cs:i.left;_<48&&!i.warning&&(i.warning=1,n.say("wave")),_<22&&i.warning===1&&(i.warning=2,io(n)==="Outside"&&n.say("backnow")),_<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(io(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}f&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,zi(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=rt((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,p0(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:rt(1-i.left/78,0,1)*rt((i.left+34)/22,0,1);let{basis:p,normal:u,radius:d,scale:m,attitude:x}=i.local;i.attitude.setFromEuler(new le(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,kt.smoothstep(i.h,1110,1800)),n.q.copy(p).multiply(i.attitude);let g=Y(i.shipX,d*m,i.shipZ).applyQuaternion(p).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(g,d+(i.h+i.heave)/m),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let _=g.clone().multiplyScalar(-i.sink);i.manualLift&&_.add(Y(i.vx,0,i.vz).applyQuaternion(p).projectOnPlane(g)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:_,departing:!i.manualLift,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(m),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var ta=[0,0,12e3,13500,14700],ao=1800;function tr(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*ta[t]}function Xc(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=Y(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(Y(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),a=new he().setFromRotationMatrix(new qt().makeBasis(s,i,r)),o=a.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:a,attitude:o,scale:ta[t]/e}}function I0(n,t){let e=rt((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function fM(n,t,e,i,s){let r=Math.asin(rt(i,-1,1))*180/Math.PI,a=90-I0(e,t.alt)*180/Math.PI,o=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<o?"lowentry":r>a+10?"steep":r<a-10?"shallow":"";t.band={pitch:r,desired:a,min:o,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function L0(n,t,e,i){let s=tr(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),a=Y(0,0,-1).applyQuaternion(n.q),c=Y(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=I0(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),f=new he().setFromUnitVectors(a,h),p=n.q.clone().rotateTowards(f.multiply(n.q),i*.21);return{...Js(n,i,p),drive:rt(a.dot(r)*1.6,0,1)}}function D0(n,t,e,i,s,r,a,o,c=!1,l=!1){let h=n.body[t],f=ta[t]/e,p=n.pos.clone().sub(h).normalize(),u=p.clone().negate(),d=tr(n,t,e),m=n.entry;if(!m){if(d>ao&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&d>ao&&!n.manualEntry&&!(r>0&&s.dot(u)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;m=n.entry={id:t,alt:d,velocity:n.vel.clone().multiplyScalar(n.range<130?840:f).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(m.band=null,c&&(m.manualLift=!0),m.departing)if(o||r)m.departing=!1,n.thrust=0;else{let b=2.26*ta[t]-d,C=Math.min(340,Math.sqrt(Math.max(0,b)*16)),I=-m.sink+rt(C+.3+m.sink,-10*i,7*i),L=m.velocity.clone().projectOnPlane(p).multiplyScalar(Math.exp(-i*.38));if(m.velocity.copy(p).multiplyScalar(I).add(L),n.pos.addScaledVector(m.velocity,i/f),n.vel.copy(m.velocity).divideScalar(f),m.alt=tr(n,t,e),m.sink=-I,n.thrust=.86,m.alt<=ao&&I<0){let N=Xc(n,t,e),D=m.velocity.clone().applyQuaternion(N.basis.clone().invert());Ks(n,{...N,height:m.alt,sink:-I,lateral:D.x,longitudinal:D.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=N.attitude.clone()}else b<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"));return!0}(o||r)&&(n.guided=!1);let x=m.velocity,g=en[t]/(1+d/ta[t])**2,_=x.dot(u),v=Math.exp(-Math.max(0,d)/4200),M=Math.sqrt(Math.max(0,d-ao)*16+86**2),E=n.guided&&n.fuel>0?rt((_-M)*2,0,45):0,S=c&&n.fuel>0&&n.engine==="ready",y=(a?19.61:9.80665)*n.thrust,A=Math.min(.48,v*(l?.0018:16e-5)*x.length()),T=en[t]+17,w=n.fuel>0?af(m,d,g,y*s.dot(p)-A*_,T,S,!1):0;if(m.hold!=null&&!r&&n.fuel>0){let b=x.clone().projectOnPlane(p),C=of(b.length(),T,w);x.addScaledVector(b.normalize(),-C*i),n.liftPower=Math.hypot(w,C)/T}else n.liftPower=Math.min(1,(w+E)/T);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(m.hold=null),o)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(u,i*(g-E)),x.addScaledVector(s,i*y),x.addScaledVector(p,i*w),x.multiplyScalar(Math.exp(-i*A)),n.guided||d<9e3){let b=x.clone().addScaledVector(u,-x.dot(u));x.addScaledVector(b,-Math.min(1,i*(n.guided?.025+.25*v:.14*v)))}if(m.heat=rt(v*x.lengthSq()/39e3,0,1),m.sink=x.dot(u),m.braking=E>0,n.pos.addScaledVector(x,i/f),n.vel.copy(x).divideScalar(f),m.alt=tr(n,t,e),m.sink>0&&!S&&(m.manualLift=!1),m.alt<11e3&&m.sink>=0&&!m.manualLift&&!S&&m.hold==null&&fM(n,m,t,s.dot(u),M),m.alt<=ao){let b=Xc(n,t,e),C=x.clone().applyQuaternion(b.basis.clone().invert());Ks(n,{...b,guided:n.guided,height:m.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=m.hold,S?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=b.attitude.clone()):t===3&&n.say("icepath")}else m.alt>4.4*ta[t]&&m.sink<0&&(n.liftAxis=c?p.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var nr=n=>9.80665*(n?2:1),Un=299792458,er=nr(!0),dM=14766e7;function Sn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function Yc(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,kt.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let a=new As(i),o=a.getLength()*dM,c=2*Un/er*Math.acosh(1+o*er/(2*Un*Un));return{curve:a,duration:c,meters:o}}function yf(n){if(n.first){let f=n.elapsed<n.first.duration,p=f?n.first:n.last;p.elapsed=f?n.elapsed:n.elapsed-n.first.duration;let u=yf(p);return n.kps=p.kps,n.braking=p.braking,n.passed=!f,n.remaining=p.remaining+(f?n.last.meters/1e3:0),u}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),a=r?Math.max(0,t-e):e,o=(r?n.endRapidity:n.startRapidity)||0,c=o+a*er/Un,l=2*Un*Un*(Math.sinh(c*.5)**2-Math.sinh(o*.5)**2)/er/Math.max(1,s),h=r?1-l:l;return n.kps=Un*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(kt.clamp(h,0,1))}var pM=185e6,oo=(n,t,e=!0)=>(100+n)*-Math.expm1(-nr(e)*t/pM);function F0(n,t,e){let i=Math.atanh(t/Un),s=Math.atanh(e/Un),r=Math.acosh((n.meters*er/(Un*Un)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Un/er,duration:(2*r-i-s)*Un/er}}function U0(n,t,e,i,s,r){let a=i[r],o=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,f=2*Math.asin(1/(1+l*h**2/c)),p=e.clone().cross(a).setLength([0,0,42800,29100,21100][r]),u=p.clone().normalize(),d=t.clone().sub(a).normalize(),m=d.clone().addScaledVector(u,-d.dot(u)).normalize(),x=Math.acos(kt.clamp(u.dot(d),-1,1)),g=Math.min(Math.PI-f,x),_=C=>p.clone().addScaledVector(u,h*Math.cos(C)).addScaledVector(m,h*Math.sin(C)),v=_(g+f),M=_(g),E=v.length(),S=M.length();if(S<=E||n.distanceTo(a)<o*2.7)return null;let y=a.clone().addScaledVector(e,o*1.46),A=F0(Yc(n,y,e),0,E),T=F0(Yc(y,t,e),S,0),w=A.duration+T.duration,b=A.meters+T.meters;return{via:r,turn:f,gain:S-E,vi:E,vo:S,first:A,last:T,curve:A.curve,meters:b,duration:w}}var vf=1/492.55,_f=(n,t)=>vf/(n**1.5+t);function Zc(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:_f(n.length(),e),spin:e}}function z0(n,t,e){return Y().crossVectors(e.axis,n).multiplyScalar(e.omega).add(t)}function N0(n,t,e){let i=Y().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/vf),r=t.clone().divideScalar(Math.hypot(vf,t.length())),a=r.dot(i.normalize()),o=Math.max(0,r.lengthSq()-a*a);return 299792.458*Math.sqrt((s+a)**2+o*(1-s*s))/(1+s*a)}function k0(n,t,e,i){let s=_f(n.length(),e);t.addScaledVector(n,-i*s*s)}function B0(n,t,e,i){k0(n,t,e,i*.5),n.addScaledVector(t,i),k0(n,t,e,i*.5)}function O0(n,t,e,i){let{axis:s,omega:r,spin:a}=e,o=z0(n,t,e);B0(n,o,a,i),n.applyAxisAngle(s,-r*i),t.copy(o.applyAxisAngle(s,-r*i)).addScaledVector(Y().crossVectors(s,n),-r)}function V0(n,t,e){let i=n.clone(),s=z0(i,t,e),r=[i.clone()];for(let a=0;a<180;a++){let o=Math.min(.018/e.omega,.027/_f(i.length(),e.spin),.06*i.length()/Math.max(s.length(),1e-6));if(B0(i,s,e.spin,o),i.length()<De(e.spin)||i.length()>94)break;r.push(i.clone())}return r}var qn=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],G0=Array.from({length:12},(n,t)=>Y(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),xi=G0.concat([Y()]),mM=[...G0.map((n,t)=>[t,(t+1)%12]),[12,0]],H0=mM.map(([n,t])=>{let e=xi[t].clone().sub(xi[n]),i=e.length(),s=xi[n],r=xi[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function W0(n){let t=xi.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var na=Math.PI*2,ii=()=>new he,je=(n,t,e,i="YXZ")=>ii().setFromEuler(new le(n,t,e,i)),ea=(n,t=Y(0,1,0))=>ii().setFromRotationMatrix(new qt().lookAt(Y(),n,t)),ir=je(0,Math.PI,0),Y0=je(-.125,.072,-.145,"ZXY"),Qc=je(-.09,0,0).multiply(Y0),Bi=Y(0,1,0).applyQuaternion(Qc.clone().invert()),Mf=Y(0,0,29).applyQuaternion(Y0.clone().invert()),$t=840,$c=na*5.6/60,wf=Y(466,-44,-810).divideScalar($t),Z0=ea(wf),xM=Y(0,0,1).applyQuaternion(Z0),Kc=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],Ye=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],sr=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),jc=(n,t,e)=>Y(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(Qc.clone().invert()),kn=[0,26/$t,.34,.82,1.14,1e3/$t];function yM(n,t){return[Y(),Mf.clone().add(wf),jc(10.3,-1.11,.34),jc(20,1.45,-.08),jc(40,-.85,.13),jc(61,1.78,-.04)]}var X0=7*365.25*24;function bf(n,t){let e=Math.max($e(t),n),i=(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5));return Math.min(61362,i*(e-De(t))/Math.max(1e-6,Math.min(e,n)-De(t)))}function hs(n,t){return{speed:299792.458*n/(n**1.5+t),period:na*492.55*(n**1.5+t),rate:bf(n,t)}}var Jc=class{constructor(t=()=>{}){this.say=t,this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:$c,stationVelocity:Y(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:Y(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:Mf.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:ii(),vel:Y(),omega:Y(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:Z0.clone(),dockAxis:xM.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:Y(0,8,35),freeQ:ii(),view:2,walk:!1,walkPos:Y(...jr),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto||this.docked||this.vel.lengthSq()===0&&this.r>$e(this.spin))&&(this.frame=Zc(this.pos,Bi,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*$t/1e3:N0(this.pos,this.vel,this.frame),this.body=yM(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(ir),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*$c+this.spinBias,this.stationQ=this.mount.clone().multiply(je(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<kn[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*$t<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?tr(this,this.arrival,kn[this.arrival]):null,this.rate=this.sol?1:bf(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=kt.lerp(X0,this.rate,kt.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*$t,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*$t,this.closing=-t.normalize().dot(this.vel)*$t,this.alignment=Y(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(rt(Y(0,1,0).applyQuaternion(this.q).dot(Y(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(Qc).normalize(),s=Math.asin(rt(i.y,-.998,.998)),r=je(s,0,0).multiply(je(0,-Math.atan2(i.x,i.z),0)).multiply(Qc).multiply(t);return[Math.max(De(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...jr)}viewAs(t){if(!this.fall){if(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&this.eva){let e=this.eva;this.freePos.copy(e.pos).add(Y(3,2,8).applyQuaternion(e.orientation)),this.freeQ.setFromRotationMatrix(new qt().lookAt(this.freePos,e.pos,Y(0,1,0).applyQuaternion(e.orientation))),this.fromCam=!1,this.freeMoved=!1;return}t===3&&(this.freePos.copy((this.carrier?Y(32,26,82):Y(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,$t),this.freeQ.copy(this.q).multiply(this.carrier?je(-.28,.37,0):je(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1)}}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(ir),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(xi[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...Hu))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ir))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canBail(){return!this.eva&&!this.surface&&!this.linked&&!this.fall&&!this.dead&&(this.integrity<=.01||!!this.sections.R0?.area)}bail(){this.canBail&&df(this,$t)}freeFly(t,{x:e=0,y:i=0,z:s=0,drive:r=0,boost:a=!1,side:o=0}){this.freeQ.multiply(je(e*t,i*t,s*t));let c=Y(o,0,-r).applyQuaternion(this.freeQ);!a&&!r&&!o&&this.freeGear>1&&this.t-(this.freeIdle??this.t)>1.5&&(this.freeGear=1),(r||o)&&(this.freeIdle=this.t),this.freePos.addScaledVector(c,t*(a?270*10**((this.freeGear||1)-1):12)),(r||o||a)&&(this.freeMoved=!0)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked?kt.smoothstep(this.t-this.securedAt,.12,1.81):0}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,a=o=>o<2.34?.28:o<2.84?.53:o<7.56?.451:.32;i.x=rt(i.x+t.x*e*1.56,-a(i.z),a(i.z)),Math.abs(i.x)<=a(s)&&(i.z=rt(s,.88,r?9.5:this.innerDoor>=.6?as-.36:2.79)),i.z>=9.21&&this.crossPort()}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?Y(...jr):Y(...Hu),s=e?Y(0,1.575,1.47):Y(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=kt.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=kt.lerp(e.chair.x,e.aisle.x,kt.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=W0(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?Mf:s.clone().addScaledVector(i.clone().sub(s).normalize(),kn[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let a=e?U0(i,r,Bi,this.body,kn,e):Yc(i,r,Bi);if(!a)return null;let o=this.carrier||this.docked?null:Qa(this.pos,this.body[1],this.dockAxis,$t,!1,this.vel,this.q,this.fuel);return a.rangerCost=o?Xs(o):0,a.dockingTime=o?.duration||0,a.cost=oo(this.endFuel,a.duration),a.allowed=this.endFuel>=a.cost&&this.fuel>=a.rangerCost,a}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/na))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return Xc(this,this.arrival,kn[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(Y(0,.15,1).normalize(),kn[t]*3.26),this.anchor=this.pos.clone().add(wf),this.q.copy(ea(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||Ks(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",a=r?this.plan(t,i):null;if(r&&!a){this.message("No transfer needed or flyby unavailable");return}if(a&&!a.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||a)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let o=a;if(!o&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=o?.duration??(e==="tour"?hs(Math.max(this.r,$e(this.spin)),this.spin).period:e==="dive"?14:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!o&&(Object.assign(l,Qa(this.pos,this.body[1],this.dockAxis,$t,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=Xs(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(o){Object.assign(l,o),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=na,l.center=Y(),h>=2&&h<=4){let f=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=na*Math.sqrt(f**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=Zc(l.fromV,Bi,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+Ye[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/$t),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/$t),this.updateEnvironment(),t||this.message("Ranger released")}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*$t,r=i.normalize().multiplyScalar(e.through?-1:1),a=Y(0,0,-1).applyQuaternion(this.q),o=ii().setFromUnitVectors(a,r).multiply(this.q),c=a.dot(r)>.998,l=this.vel.length()*$t,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let f=!c&&l>.18||e.through&&s>3100,p=!c||f||e.through?0:l<96?1:0;e.stage=f?"Braking":c?e.through?"Clearing throat":p?"Accelerating":"Coasting":"Aligning",ro(this,t,{...Js(this,t,o),drive:p,boost:!0,brake:f},!1),this.vel.addScaledVector(a,t*this.thrust*nr(!0)/$t),f&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-oo(h,t*(Math.abs(this.thrust)+Number(f)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(f))*1.38),e.through&&f&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=kn[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),a=s.dot(r),o=r.lengthSq();if(a>=0||!o||s.lengthSq()<i*i-1e-8)return;let c=a*a-o*(s.lengthSq()-i*i);if(c<=0)return;let l=(-a-Math.sqrt(c))/o;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*$t),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=Y(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:a,fromQ:o}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=rt(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),f=this.body[s],p=ii();if(e.curve)this.pos.copy(yf(e)),this.endFuel=Math.max(0,e.startFuel-oo(e.startFuel,e.elapsed)),p=s===1?this.mount.clone():s===0?ii():ea(f.clone().sub(this.pos),Bi).multiply(je(-.09,-.06,0));else if(i==="tour"){let m=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(m).add(e.center),p=ea(m.clone().negate(),e.axis).multiply(je(-.13,.08,-.14*Math.sin(na*c))),!e.world)for(let[x,g]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(g)}else if(i==="dive")this.pos.copy(a).setLength(kt.lerp(a.length(),.45,Math.pow(c,1.65))),p=ea(this.pos.clone().negate(),Bi);else if(s===1){if(e.goal=Em(e),this.momentum&&e.center){let m=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=kt.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(ii().slerp(m,x)).add(this.body[1]),e.velocity.applyQuaternion(ii().slerp(m,x))}if(p.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let m=rt((e.elapsed-e.spinStart)/24,0,1),g=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,_=24*this.stationSpin*m**3*(1-.5*m)+Math.atan2(Math.sin(g),Math.cos(g))*m**3*(10+m*(-15+6*m));p.multiply(je(0,0,m===1?this.roll:_)),m<1&&(e.stage="Matching spin")}p.multiply(ir)}let u=rt(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,o.angleTo(p)*38):6),0,1),d=ii().slerpQuaternions(o,p,u*u*(3-2*u));if(e.legs){let m=e.cruise;if(m&&e.elapsed<=e.spinStart){let g=m.pointing||ea(m.dir,Math.abs(m.dir.dot(Bi))>.97?Y(1,0,0):Bi),_=o;e.elapsed<=m.finish?d.slerpQuaternions(_,g,kt.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):d.slerpQuaternions(g,p,kt.smoothstep(e.elapsed-m.finish,0,Math.min(21,e.spinStart-m.finish)))}let x=C0(this,t,e,d,$t);if(ro(this,t,x,!0),gf(this,t,x,$t),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else t<=.4?ro(this,t,{...Js(this,t,d),drive:e.curve?1:0,boost:!!e.curve},!1):(this.q.copy(d),this.omega.set(0,0,0),this.thrust=e.curve?1:0),this.vel.subVectors(this.pos,h).multiplyScalar(1/t);c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message(Ye[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ir),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5)}captureHorizon(t){if(this.sol||this.fall)return!1;let e=De(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),a=t.lengthSq()-e*e;if(a>0){let o=r*r-s*a;if(s===0||o<0||r>=0)return!1;let c=a/(-r+Math.sqrt(o));if(c>1)return!1;this.pos.copy(t).addScaledVector(i,c)}else this.pos.copy(t);return this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001),this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=Y(0,0,-1).applyQuaternion(this.q),r=ii().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:a=0,boost:o=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=rt(this.pitch+i*t*1.5,-1.28,1.28);let c=Y(a,0,-r).applyQuaternion(je(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,o&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=rt(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",this.view===3&&(this.freeFly(t,e),e={}),pf(this,t,$t,$c),w0(this,t,e,$t),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let d=Math.ceil(t*60);for(let m=0;m<d;m++)this.step(t/d,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let d=Math.ceil(t/.125);for(let m=0;m<d;m++)this.step(t/d,e);return}let i=this.auto;if(i?.legs&&!this.seal){let d=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),m=d?d.time+d.seconds-i.elapsed:1/0;if(t>m+1e-8){this.step(m,e),this.step(t-m,e);return}}let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=rt(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=rt(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?X0:bf(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",pf(this,t,$t,$c),km(this,t),this.surface){P0(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(ir),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let d=this.auto?.next;this.stopAuto(!0),this.lock(),d&&this.go(d.id,d.type,d.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(Math.max(.001,this.r*Math.exp(-t*.5))),this.faceInward(t,3.8),this.updateEnvironment(),this.fall>4.2&&this.warn("stress"),this.fall>=8&&(this.dead=!0);return}let a=this.pos.clone();if(!this.sol&&this.r<=De(this.spin)){this.captureHorizon(a);return}let{x:o=0,y:c=0,z:l=0,drive:h=0,boost:f=!1,brake:p=!1,side:u=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=Zc(this.pos,Bi,this.spin),this.entry=null,this.guided=!1),this.view===3?(this.freeFly(t,{x:o,y:c,z:l,drive:h,boost:f,side:u}),!this.sol&&this.freePos.length()<$t*De(this.spin)+.5&&this.freePos.setLength($t*De(this.spin)+.5)):this.auto&&(o||c||l||h||p||e.lift||e.strafe)&&this.interrupt(),this.interrupted){let d=this.interrupted;d.released=o||c||l||h||p||e.lift||e.strafe?0:d.released+t,d.released>.45&&(d.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(ir),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let d=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,p=!1),d||(o=c=l=h=0,p=!1),d&&(o||c||l||h||p||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&d&&!p&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*nr(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let m=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:o,y:c,z:l,drive:h,boost:f,brake:p,precision:m&&e.precision,strafe:d?e.strafe:0,lift:d?e.lift:0},g=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;g&&this.guided&&Object.assign(x,L0(this,this.arrival,kn[this.arrival],t)),ro(this,t,x,m),this.carrier?this.endFuel=Math.max(0,this.endFuel-oo(this.endFuel,t*Math.abs(this.thrust),f)):(!m||g)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(g?f?.16:.065:f?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let _=Y(0,0,-1).applyQuaternion(this.q);if(g&&D0(this,this.arrival,kn[this.arrival],t,_,h,f,p,d&&e.vtol,d&&e.precision)){if(this.surface)return;this.updateEnvironment()}else(this.gateZone||this.sol)&&!m?(this.vel.addScaledVector(_,t*this.thrust*nr(f)/$t),p&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t)):m?gf(this,t,x,$t):(this.vel.addScaledVector(_,t*this.thrust*nr(f)/14766e7),p&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.vel.clampLength(0,m?.12:.0019),this.sol||m?this.pos.addScaledVector(this.vel,t):(this.r<$e(this.spin)&&this.vel.addScaledVector(this.pos,-t*.29/this.r**3),this.vel.lengthSq()>0&&O0(this.pos,this.vel,this.frame,t)),p&&this.vel.length()<(m?12e-5:1e-12)&&this.vel.set(0,0,0));if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let v=b0(this,$t);if(v){ff(this,$t,this.stationSpin,v);return}if(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin")),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0);else{let M=this.pos.clone().sub(this.body[1]).normalize();ff(this,$t,this.stationSpin,{point:M.clone().multiplyScalar(5.79),normal:M,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let v=this.arrival,M=this.pos.clone().sub(this.body[v]);tr(this,v,kn[v])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[v]).add(M.setLength(kn[v]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(a),!this.captureHorizon(a)){if(this.r=this.pos.length(),!this.sol&&this.r<$e(this.spin)&&!this.auto&&!this.docked){let d=rt(($e(this.spin)-this.r)/($e(this.spin)-De(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*d)}this.carrier&&this.updateEnvironment(),this.r<De(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var vM={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},Pe=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+vM[n]+"</svg>";function Tf(n){let t=+n.slice(1);return n[0]==="E"?qn[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var xt=n=>document.getElementById(n),Fe=n=>"<kbd>"+n+"</kbd>",xe=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",$0=(n,t,e)=>xe(n,Pe(t,20),e,"tool"),Sf=(n,t)=>Pe(n,15)+"<span>"+t+"</span>",co=(n,t)=>"<span>"+n.split(" ").map(Fe).join("")+"<em>"+t+"</em></span>",ho=(n,t,e,i="")=>xe(n,Pe(t,18)+"<span>"+e+"</span>"+(i?Fe(i):Pe("arrow",15)),e,"quick");function K0(){xt("hud").innerHTML=`
 <header>
 <div class="brand">${Pe("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>xe("view"+(t+1),Pe(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${xe("mounts",Pe("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${Pe("menu",18)}<span>Flight menu</span>${Pe("down",15)}</button>
  ${$0("full","full","Enter fullscreen")}${$0("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${ho("settings","settings","Flight settings")}${ho("help","keys","Controls","?")}
   ${ho("sound","sound","Sound","M")}${ho("hideHud","eye","Hide HUD","H")}
   ${ho("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${Pe("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${Sf("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${Sf("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${Sf("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${Pe("time",17)}<span id="timeValue">1\xD7</span>${Pe("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>xe("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${Pe("cockpit",18)} Leave seat ${Fe("F")}</button>
 <button id="seatPrompt" hidden data-do="stand" aria-keyshortcuts="F">${Fe("F")} Sit in pilot seat</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button data-do="land">TARS landing ${Fe("X")}</button>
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
 ${xe("copilot",'<span class="vox">'+Pe("wave",23)+"</span><span>TARS</span><i></i>"+Fe("E"),"Talk to TARS (E)","copilot")}
 <div class="legend">${co("W S","Thrust")+co("A D","Roll")+co("\u2190 \u2191 \u2193 \u2192","Steer")+co("Shift","Boost")+co("Space","Brake")}</div>
 ${xe("map",Pe("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+Fe("G"),"Open system map (G)","map")}
 </footer>
`}function Ht(n,t){let e=xt(n);e.textContent!=t&&(e.textContent=t)}function _M(n){let t=xt("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(f,p,u,d,m=1){t.beginPath(),t.arc(0,0,f,p,u),t.strokeStyle=d,t.lineWidth=m,t.stroke()}function i(f,p,u,d,m,x=1){t.beginPath(),t.moveTo(f,p),t.lineTo(u,d),t.strokeStyle=m,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:a}=new le().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),o="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(a);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let f=-4;f<=4;f++){let p=h+f*10;i(-44,p,44,p,f===0?"#edf0efba":"#ddeeff2e",.7),f&&i(-8,p,8,p,"#e1eaff94",1)}for(let f=-3;f<=3;f++){let p=Math.sin(f*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(p*56,-26,p*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let f=0;f<60;f++)t.save(),t.rotate(f*Math.PI/30),i(0,-47,0,f%5?-49:-53,f%5?l:c,f%5?.84:1.3),t.restore();for(let f of[-1,1]){i(f*56,0,f*78,0,c),i(f*22,0,f*8,0,o,1.8),i(f*8,0,f*5,4,o,1.8);for(let p of[-2,-1,1,2])i(f*58,p*7,f*(p%2?61:64),p*7,l)}e(2,0,Math.PI*2,o,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=o,t.fill()}var j0="",Q0,J0=0;function MM(n){let t=n.interrupted,e=xt("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===Q0&&n.t<J0))return;Q0=t,J0=n.t+3;let i=t.type==="tour"?"scenic orbit":Ye[t.id][0];Ht("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Ht("courseEstimate",s?Sn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function Af(n,t,e){let{speed:i,period:s}=hs(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((L,N)=>{if(L.classList.toggle("active",N===3?n.view>=4:n.view===N+1),N===3){L.hidden=!!n.surface?.out;let D=L.querySelector("span"),R=o0(n)||"Mounts";D.textContent!==R&&(D.textContent=R)}if(N<2){let D=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[N],R=L.querySelector("span");R.textContent!==D&&(R.textContent=D,L.title=D,L.setAttribute("aria-label",D))}});let a=xt("damageAlert");if(a.hidden=!n.damage.length,!a.hidden){let L=Object.entries(n.sections).filter(([,R])=>R.area>0).sort((R,k)=>R[1].pressure-k[1].pressure)[0],D=(L?Tf(L[0])+" \xB7 "+L[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";a.textContent!==D&&(a.textContent=D)}let o=Pc(n);Ht("speedLabel",o?"Relative":"Velocity"),Ht("speedUnit",o?"m/s":"km/s"),Ht("speed",o?(n.docked?0:n.vel.length()*$t).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Ht("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:f}=Ys(n),p=n.auto?.legs&&l<5e-4&&n.vel.length()*$t>.02,u=n.liftAxis&&n.liftPower&&!l?"Lift":p?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Ht("propulsionLabel",u),Ht("thrust",u==="Lift"?"100%":f),xt("burn").style.width=(u==="Lift"?n.liftPower:l)*100+"%",Ht("shiptime",sr(n.local)),Ht("earth",sr(n.far)),Ht("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),xt("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Ht("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Ht("name",n.carrier?"Endurance":n.sol?"Saturn":Ye[n.docked||n.auto?.legs?1:r][0]);let d=(n.r-De(n.spin))*147.66;Ht("class",n.carrier?n.walk?qn[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?Ye[r][1]:(d>1e3?(d/1e3).toFixed(2)+"B":Math.max(0,d).toFixed(1)+"M")+" km to horizon");let m=n.body[1].clone().multiplyScalar($t).project(t);xt("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||m.z<0||m.z>1||Math.abs(m.x)>.91||Math.abs(m.y)>.68||n.range>3700,xt("marker").style.left=(m.x+1)*50+"%",xt("marker").style.top=(1-m.y)*50+"%",Ht("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x="Horizon crossed    /    Signal loss in "+(8-n.fall).toFixed(1)+" s"),n.view===8&&Ht("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Ht("class","Airlock \xB7 Floor port sealed"),Ht("notice",x),xt("notice").className=n.alarm||n.fall?"warning":"",xt("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let g=Math.max(0,n.range-15),_=g<5?Math.round(g*100)+" cm":g.toFixed(1)+" m",v=eo(n);xt("seatPrompt").hidden=!v;let M=n.view===1&&(n.assisting||n.seal)&&n.canStand;xt("leaveSeat").hidden=!M;let E=()=>xe("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+Fe("T"),n.assisting?"Take manual control":"Engage TARS"),S="";if(n.auto?S=E():n.canBail?S=xe("bail","Bail out"):n.walk&&!n.linked?S="":n.docked&&n.inRanger&&!n.aboardWalk?S=xe("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?S=xe("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+Ye[r][0]+" "+Fe(r===5?"X":"Q")):r===5?S=xe("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+Fe("X")):n.view===1&&!n.linked&&!n.entry&&!M&&(S=xe("stand","Leave seat "+Fe("F"))),n.linked&&(!n.auto&&!S.includes('data-do="undock"')&&(S+=xe("undock","Undock Ranger")),n.view===1&&(Ht("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Ht("name",n.inRanger?"Ranger":"Endurance"),Ht("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?qn[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!M&&(S+=xe("stand","Leave seat "+Fe("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(S='<div class="guidance">Port '+_+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?S:xe("dock","Auto dock "+Fe("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let L=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(S+=xe("entryOptions","Enter "+Ye[r][0]+" "+Fe("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||L||n.manualEntry||n.guided)){Ht("status",L?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Ht("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Ht("speedLabel","Local speed"),Ht("speedUnit","m/s"),Ht("speed",(L?.velocity.length()||0).toFixed(1));let D=L?Math.abs(L.sink).toFixed(1)+" m/s "+(L.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",R=L?L.departing?"Ascent to orbit":L.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":L.braking?"Entry braking":L.alt<11e3?"Atmospheric entry":"Orbital approach":Ye[r][0],k="";if(L?.band){let{rate:O,min:z,max:J,pitch:ut,desired:It,warning:Vt}=L.band,st={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[Vt]||"On profile",H=($,nt,lt,dt)=>'<div class="band"><i style="left:'+100*nt/dt+"%;width:"+100*(lt-nt)/dt+'%"></i><b style="left:'+rt($/dt*100,1,99)+'%"></b></div>';k=H(O,z,J,J*1.25)+"Nose down "+ut.toFixed(0)+"\xB0 \xB7 Aim "+It.toFixed(0)+"\xB0"+H(ut,It-10,It+10,90)+'<strong class="'+(Vt?"caution":"nominal")+'">TARS \xB7 '+st+"</strong>"}S='<div class="guidance">'+R+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+D+k+"</div>"+E()+(!L&&n.range>=125?S:"")}}if(n.auto?.legs){let L=n.auto,N=L.drive===0&&L.stage==="Rendezvous"&&L.peakThrust>0,D=L.spinLocked||L.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":N?"<br>Peak "+Math.round(100*L.peakThrust)+"% \xB7 Brake in "+Sn(L.legs.find(R=>R.drive===-1).time-L.elapsed):"";S='<div class="guidance">TARS \xB7 '+(L.stage||"Rendezvous")+" \xB7 "+(c?f+" RCS":l<5e-4?p?"Coasting":"Idle":h==="Reverse"?f+" reverse":f+(L.boost?" boost":" thrust"))+"<br>"+_+" to port \xB7 "+(g<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*$t).toFixed(2)+" m/s")+D+"<br>"+Sn(L.duration-L.elapsed)+" remaining</div>"+E()}if(n.auto?.curve){let L=n.auto;S='<div class="guidance">'+(L.via?(L.passed?"Flyby complete":"Flyby \xB7 "+Ye[L.via][0])+"<br>":"")+"Endurance \xB7 "+(L.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Sn(L.duration-L.elapsed)+" to arrival</div>"+xe("sleep","Crew sleep")+E()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(S='<div class="guidance">'+ju(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),xt("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,xt("warp").hidden)xt("timeChoices").hidden||(xt("timeChoices").hidden=!0,xt("timeToggle").setAttribute("aria-expanded","false"));else{Ht("timeValue",n.warp+"\xD7");for(let L of xt("timeChoices").children){let N=L.dataset.do==="warp"+n.warp;N!==L.classList.contains("chosen")&&(L.classList.toggle("chosen",N),L.setAttribute("aria-pressed",String(N)))}}n.auto?.next&&(S='<div class="guidance">Next \xB7 '+Ye[n.auto.next.id][0]+"</div>"+S),n.auto?.type==="tour"&&(S='<div class="guidance">Scenic orbit \xB7 '+Sn(n.auto.duration-n.auto.elapsed)+"</div>"+E()),MM(n),xt("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let y=n.surface,A=xt("engineControl"),T=n.engine==="off",w=y?y.phase==="landed"&&!y.launchQueued&&!y.out&&!y.hatch&&!y.impact&&(!y.flood||y.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(A.hidden=!w||!(T||n.engine==="ready"),!A.hidden){A.classList.toggle("offline",T);let L=T?"Start engines":"Shut down engines";A.children[1].textContent!==L&&(A.children[1].textContent=L)}if(document.body.classList.toggle("atmo",!!n.entry||!!y&&!y.out&&y.phase!=="landed"),document.body.classList.toggle("surface",!!y),document.body.classList.toggle("outside",!!y?.out),document.body.classList.toggle("recovery",!!y?.flood&&y.flood!=="ready"&&y.phase==="landed"),document.body.classList.toggle("descending",y?.phase==="down"),xt("impact").style.opacity=y?.impact?Math.min(1,y.impact*.91):0,xt("waypoint").hidden=!y?.out,y){let L=y.phase==="down",N=y.phase==="up",D=y.left<30;if(Ht("status",L?y.h>680?"Cloud deck":y.hover?"Hover":y.h<10?"Touchdown assist":"Final approach":N?"Climbing":y.out?"EVA":y.id===2?"Water landing":"Landed"),Ht("name",Ye[y.id][0]),Ht("class",L||N?Math.round(y.h)+" m \xB7 "+Math.abs(y.sink).toFixed(1)+" m/s "+(y.sink<0?"\u2191":"\u2193"):y.out?"TARS \xB7 "+(y.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),xt("marker").hidden=!0,S="",xt("expedition").className=D?"danger":"",Ht("expedition",L?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":N&&y.h>60?"POWERED ASCENT":y.id===3?"MANN  /  0.80 g":y.id===4?"EDMUNDS  /  1.00 g":R0(y)+" arrival   "+Sn(y.left)),y.id===2&&y.left<=0&&!L&&Ht("expedition",y.phase==="up"?"Powered ascent":"Swell passing"),(L||N)&&!y.impact){let R=lf(y);if(R){let k=R.x-y.shipX,O=Oc(y,R)>1,z=k*Math.cos(y.yaw)>0?"Right \u2192":"\u2190 Left",J=O?"Gap aligned":(y.guided?"Correcting":z)+" \xB7 "+Math.ceil(Math.abs(k))+" m";S='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(y.h-R.h)-24))+" m<br>"+J+"</div>",xt("expedition").classList.toggle("danger",!O&&Math.abs(y.h-R.h)<245)}S+=E(),N&&Ht("expedition",y.manualLift?n.thrust>.01?y.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(y.phase==="landed"&&!y.impact)if(y.out&&y.inPassage){xt("waypoint").hidden=!0;let R=y.hatch<1;Ht("status",y.depth<3?"Ranger cabin":y.depth<8.21?"Airlock":"Ramp"),Ht("class",y.seatMotion?"Harness":y.closing?"Sealing":R?"Opening hatch":"Hatch open"),!y.seatMotion&&(!v||!y.crossed&&Math.cos(n.yaw-y.yaw)<0)&&(S='<div class="guidance">'+(R?"Opening ramp":y.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(y.out){let R=y.sample||D||y.manualHome,k=Ju(y),O=xf(y);R&&k&&(xt("waypoint").hidden=!0);let z=R?ls(y,0,10).setY(1.6):Y(13,2.38,-22),J=z.distanceTo(t.position),ut=z.clone().project(t),It=z.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),Vt=xt("waypoint"),st=It.z>=0;Vt.style.left=(st?It.x>0?82:18:rt(50+ut.x*50,18,82))+"%",Vt.style.top=(st?52:rt(50-ut.y*50,34,64))+"%",Ht("waypoint",(st&&It.x<0?"\u25C0 ":"")+(R?"Hatch":"Sensor")+" \xB7 "+Math.round(J)+" m"+(st&&It.x>0?" \u25B6":"")),!y.sample&&O<3&&(S=xe("collect","Recover sample "+Fe("X"))),k&&(S+='<div class="guidance">Walk up the ramp</div>'),!k&&!S&&!y.sample&&!D&&(S=xe("guideHome",R?"Locate sensor":"Locate Ranger"))}else if(y.flood&&y.flood!=="ready"){let R=Math.ceil(100*y.water)+"%",k=y.flood==="riding",O=Math.round(y.charge*100)+"%",z={riding:(y.surfing?"Sliding":Math.abs(y.heaveRate)<4&&y.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(y.heave)+" m  /  "+Math.round(y.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+R,purge:"Water "+R+"  /  Pressure "+O,ignite:"Dry  /  Pressure "+O,starting:"Ignition \xB7 "+Math.round(y.spool*100)+"%"};Ht("status",k?"Wave contact":"Engine recovery"),Ht("class",k?y.surfing?Math.round(y.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Ht("expedition",z[y.flood]);let J={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[rf(n)],ut=n.aboardWalk?"Return to the Ranger pilot seat":y.flood==="ignite"?J?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":y.flood==="purge"?n.fuel<.75?"Insufficient propellant":y.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";S=(ut?'<div class="guidance">'+ut+"</div>":"")+(J?xe(y.flood,J+" "+Fe("X"),J):"")}else Ht("class",y.hatch?y.crewInside?"Sealing airlock":"Waiting for TARS":ju(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!y.hatch&&!y.launchQueued?n.aboardWalk?(Ht("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(S=xe("exit","Open hatch "+Fe("X")))):S=xe("exit","Leave seat "+Fe("F"))+E():y.launchQueued&&(S=E())}let b=y||n.entry,C=xt("flightData");if(C.hidden=!b||y?.out||y?.impact||y?.flood&&y.flood!=="ready",!C.hidden){let L=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",N=y?Math.hypot(y.vx,y.vz):b.velocity.length(),D=b.hold!=null?"HOLD  "+b.hold.toFixed(1)+" m":n.assisting?"TARS":y?.phase==="landed"?"ON SURFACE":y?.support>.97?"FORWARD FLIGHT":y?.support>.03?"TRANSITION":"MANUAL",R=y?.unsafe?"PULL UP \xB7 BRAKE":D;C.classList.toggle("unsafe",!!y?.unsafe),Ht("flightData",R+`
`+Math.round(N)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+L),y?.free&&!y.impact&&y.phase!=="landed"&&(Ht("status",b.hold!=null?"Altitude hold":y.sink<0?"Climbing":"Descending"),Ht("expedition",y.unsafe?"SINK RATE HIGH":b.hold!=null?"HOLD   /   "+b.hold.toFixed(1)+" m":y.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(S='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(S+=xe("deck","Deck plan "+Fe("B")));let I=xt("arrivalPrompt");if(I.hidden=!n.offerEntry,!I.hidden){let L=n.inRanger&&!n.aboardWalk;Ht("arrivalPlace","In orbit \xB7 "+Ye[r][0]),Ht("entryQuestion",L?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),I.classList.toggle("away",!L)}if(n.aboardWalk&&n.view===1&&!y&&!n.entry&&(Ht("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Ht("name",n.inRanger?"Ranger":"Endurance"),Ht("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":qn[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let L=n.pos.distanceTo(n.body[5])*$t-1e3;Ht("name",n.sol?"Saturn":"Wormhole"),Ht("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let N=L>1e3?(L/1e3).toFixed(2)+" km":Math.max(0,Math.round(L))+" m";S='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+N+" to surface")+"<br>"+(n.auto?N+" \xB7 ":"")+(n.vel.length()*$t).toFixed(1)+" m/s</div>"+(n.auto?E():xe("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+Fe("X"))),n.sol&&!n.auto?S+=xe("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(S+=xe("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+Fe("Q"))),n.carrier&&!n.auto&&(S+=xe("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(S+=xe("stand","Leave seat "+Fe("F"))),n.scope>=0&&(Ht("name",Kc[n.scope]),Ht("class","Telescope \xB7 Drag to rotate"),S=xe("solMap","Choose planet")+xe("scopeOff","Exit telescope"))}if(n.eva){Ht("status","Hull breach"),Ht("name","Emergency EVA"),Ht("class","Free drift \xB7 Arrows to look"),Ht("speedLabel","Drift"),Ht("speedUnit","m/s"),Ht("speed",n.eva.drift.length().toFixed(2)),Ht("propulsionLabel","Suit O\u2082"),Ht("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),xt("burn").style.width=n.eva.oxygen/1.8+"%",S='<div class="guidance oxygen">Emergency oxygen<br><b>'+sr(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let L of["marker","dockCam","seatPrompt","leaveSeat"])xt(L).hidden=!0}if(xt("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(S=""),document.body.classList.toggle("walking",n.walk),S!==j0){let L=xt("actions"),N=document.createElement("template");N.innerHTML=S;let D=N.content.children;if(L.children.length===D.length&&[...D].every((R,k)=>R.tagName===L.children[k].tagName&&R.dataset.do===L.children[k].dataset.do))for(let R=0;R<D.length;R++){let k=L.children[R];k.className=D[R].className,k.innerHTML!==D[R].innerHTML&&(k.innerHTML=D[R].innerHTML)}else L.replaceChildren(N.content);j0=S}document.body.classList.toggle("interior",n.view===1),xt("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",xt("hud").classList.toggle("talking",!!e.caption),_M(n)}var tg=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function bM(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&tg(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function eg(){let n=new Map,t=(r,a)=>r+a*256;function e(r){r.updateMatrix();let a=r.matrix.elements;r.userData.solid=o=>{o.computeBoundingBox();let{min:c,max:l}=o.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=o.attributes.position.array,f=[];function p(x,g){f.push({x:a[0]*x+a[8]*g+a[12],z:a[2]*x+a[10]*g+a[14]})}for(let x=0;x<h.length;x+=3){let g=h[x+1],_=x%9===6?x-6:x+3,v=h[_+1];if(g>=.145&&g<=1.79&&p(h[x],h[x+2]),g!==v)for(let M of[.145,1.79]){let E=(M-g)/(v-g);E>0&&E<1&&p(h[x]+E*(h[_]-h[x]),h[x+2]+E*(h[_+2]-h[x+2]))}}let u=bM(f);if(u.length<3)return;let d=u.map(x=>x.x),m=u.map(x=>x.z);for(let x=Math.floor(Math.min(...d)-.235);x<=Math.max(...d)+.235;x++)for(let g=Math.floor(Math.min(...m)-.235);g<=Math.max(...m)+.235;g++){let _=t(x,g);n.has(_)||n.set(_,[]),n.get(_).push(u)}}}function i(r,a){let o=!0,c=1/0,l,h;for(let p=0;p<a.length;p++){let u=a[p],d=a[(p+1)%a.length];tg(u,d,r)<0&&(o=!1);let m=d.x-u.x,x=d.z-u.z,g=Math.min(1,Math.max(0,((r.x-u.x)*m+(r.z-u.z)*x)/(m*m+x*x))),_=r.x-u.x-g*m,v=r.z-u.z-g*x,M=_*_+v*v;M<c&&(c=M,l=_,h=v)}if(!o&&c>=.235*.235-1e-10||c<1e-16)return!1;let f=(o?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*f,r.z+=h*f,!0}function s(r,a,o){let c=Math.ceil(Math.hypot(a,o)/.065);for(let l=0;l<c;l++){r.x+=a/c,r.z+=o/c;for(let h=0;h<4;h++){let f=n.get(t(Math.floor(r.x),Math.floor(r.z))),p=!1;if(f)for(let u of f)i(r,u)&&(p=!0);if(!p)break}}}return{attach:e,move:s}}var wM=2106155,uo=8093569,SM=14276808,TM=4277322,th=16755777,yi=n=>Math.min(1,Math.max(0,n||0)),ng=n=>824e-8*25/Math.max(n,.001)**3/9.81,Ef=(n,t)=>2*t/(n**3+t*t*n+2*t*t),eh=new Map;function nh(n,t,e){let i=eh.get(n);i||eh.set(n,i={dial:[],lamp:[],lever:[],knob:[]}),i[t].push(e)}var AM=new jt(8843980),EM=new jt(th),Cf=new jt(2304301),ig=[n=>n.engine==="off"?0:n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0?1:.5,n=>(n.carrier?n.endFuel:n.fuel)>0?1:0,n=>n.auto?1:0,n=>n.gearTravel>=1?1:n.gearTravel>0?.5:0,n=>n.docked||n.linked?1:n.seal?.5:0,n=>n.dead?0:n.integrity<100?.5:1,n=>n.alarm?.5:1,n=>n.dead?0:1];function sg(){let n=Array.from({length:9},()=>{let y=document.createElement("canvas");y.width=448,y.height=332;let A=new Vn(y);return A.colorSpace=Ve,A.anisotropy=4,{mat:new an({map:A}),t:A,c:y.getContext("2d")}}),t=-1,e=-1,i=n.map(()=>[]),s=new qt,r=new he,a=new le,o=new V,c=new V,l=new un(.066,1,.004).translate(0,.5,0),h=new un(1,1,1),f=new Qi(.006,.006,.032,6).translate(0,.016,0),p=new un(.004,.035,.005),u=new wn({color:th,roughness:.55,metalness:.2}),d=new wn({color:SM,roughness:.5}),m=new an;function x(y,A){A.ready=!0;for(let[T,w,b]of[["dial",l,u],["lamp",h,m],["lever",f,d],["knob",p,d]]){if(!A[T].length)continue;let C=new Ts(w,b,A[T].length);if(C.instanceMatrix.setUsage(iu),T==="lamp")for(let I=0;I<A[T].length;I++)C.setColorAt(I,Cf);y.add(C),A[T].mesh=C}}function g(y){for(;y.parent;)y=y.parent;return y.isScene}function _(y){let A=(y.carrier?y.endFuel:y.fuel)/100,T=y.sol||y.surface||y.entry,w=y.spin,b=y.r,C=De(w);return[A,y.thrust,T?0:yi((Math.log10(ng(b))+12)/14),yi(Math.log10(y.rate||1)/2),T?1:yi(Math.log(b/$e(w))/Math.log(40)),T?0:yi(Ef(b,w)/Ef(C,w)),yi((y.speed||0)/299792.458),y.docked?1:yi(1-(y.range-15)/400)]}function v(y){return[y.thrust,y.liftPower,y.spin/.998,yi(Math.log10(y.warp||1)/3),y.precision?1:0,yi(.5+y.omega.z)]}function M(y){let A=_(y),T=v(y);for(let[w,b]of eh){if(!g(w)){b.ready&&eh.delete(w);continue}b.ready||x(w,b),b.dial.forEach((C,I)=>{C.now+=(-2.22+4.44*A[I%A.length]-C.now)*.18,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,-C.now)),c.set(C.r,C.r*.58,1)),b.dial.mesh.setMatrixAt(I,s)}),b.lamp.forEach((C,I)=>{let L=ig[(C.n%8+8)%8](y);b.lamp.mesh.setColorAt(I,L<0?Cf:L>=1?AM:L>0?EM:Cf),s.compose(o.set(C.x,C.y,C.z),r.identity(),c.set(.028,.012,.006)),b.lamp.mesh.setMatrixAt(I,s)}),b.lever.forEach((C,I)=>{let L=ig[(C.n%8+8)%8](y)>0?.92:2.27;C.now+=(L-C.now)*.25,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(C.now,0,0)),c.set(1,1,1)),b.lever.mesh.setMatrixAt(I,s)}),b.knob.forEach((C,I)=>{let L=-2+4*yi(T[C.n%T.length]);C.now+=(L-C.now)*.2,s.compose(o.set(C.x,C.y,C.z),r.setFromEuler(a.set(0,0,C.now)),c.set(1,1,1)),b.knob.mesh.setMatrixAt(I,s)});for(let C of["dial","lamp","lever","knob"]){let I=b[C].mesh;I&&(I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0))}}}function E(y){if(M(y),y.t>t&&y.t-t<.12)return;t=y.t;let A=hs(y.r,y.spin),T=y.sol?9.69:y.speed??A.speed,w=y.spin,b=y.sol||y.surface||y.entry,C=ng(y.r),I=y.rate||1,L=Ef(y.r,w)/492.55*57.2958*3600,N=[["PROPULSION",(y.carrier?y.endFuel:y.fuel).toFixed(1)+" %","FUEL","THR",Math.round(y.thrust*100)+" %"],["VELOCITY",Math.round(T).toLocaleString("en-US"),"KM / S","ORBIT",(A.period/3600).toFixed(2)+" H"],["CHRONO",sr(y.local),"SHIP","EARTH",sr(y.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(y.r-De(y.spin)))+" M KM"],["ATTITUDE","","","ROLL",(y.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",y.auto?"AUTO":"MANUAL","NAV","SPIN",y.spin.toFixed(3)],["TIDAL STRETCH",b?"0":C.toExponential(1).toUpperCase(),"G","RADIUS",b?"---":y.r.toFixed(2)+" GM/C\xB2"],["TIME DILATION",I<100?I.toFixed(3):Math.round(I).toLocaleString("en-US"),"\xD7 EARTH","ISCO",b?"---":Math.round(147.66*(y.r-$e(w)))+" M KM"],["FRAME DRAG",b?"0":L<1?L.toFixed(3):L.toFixed(1),"DEG / H","SPIN A",w.toFixed(3)]];if(y.t-e>=1||y.t<e){e=y.t;let R=[y.thrust,T,Math.log10(I),0,0,y.r,b?0:Math.log10(C)+12,Math.log10(I),b?0:L];i.forEach((k,O)=>{k.push(R[O]),k.length>12&&k.shift()})}let D=Pc(y);if(D){let{label:R,percent:k}=Ys(y);N[0][3]=R==="Reverse"?"REV":R==="RCS"?"RCS":"THR",N[0][4]=k,N[1]=["RELATIVE",y.vel.length()?(y.vel.length()*$t).toFixed(2):"0.00","M/S","PORT",Math.max(0,y.range-15).toFixed(2)+" M"],N[3]=["AFT GUIDANCE","","","OFFSET",y.offset.toFixed(2)+" M"],N[5]=["ROLL ERROR",y.phase.toFixed(1),"DEG","SPIN ERR",y.spinError.toFixed(2)+" DEG/S"]}if(y.entry||y.surface){let R=y.entry||y.surface,k=y.entry?R.alt:R.h;N[0]=["THRUST",Math.round(y.thrust*100)+" %","MAIN","LIFT",Math.round(y.liftPower*100)+" %"],N[1]=["VERTICAL SPEED",Math.abs(R.sink).toFixed(1),"M/S",R.sink<0?"UP":"DOWN",Math.ceil(k)+" M"],R.flood&&R.flood!=="ready"&&(N[0]=["INTAKE",Math.ceil(R.water*100)+" %","WATER","PRESS",Math.round(R.charge*100)+" %"],N[1]=["SEA STATE",Math.round(R.heave)+" M","SWELL","PITCH",Math.round(R.pitch*57.3)+" DEG"]),N[5]=R.flood&&R.flood!=="ready"?["ENGINE",R.flood.toUpperCase(),"","RPM",Math.round(R.spool*100)+" %"]:["APPROACH",y.gearTravel>.99?"LOCKED":y.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(k)+" M"]}n.forEach(({c:R,t:k},O)=>{let[z,J,ut,It,Vt]=N[O],st=O===0||O===2?"#a2edbf":"#8de1fc";R.fillStyle="#061116",R.fillRect(0,0,448,332),R.strokeStyle="#1b3947",R.lineWidth=1;for(let nt=0;nt<20;nt++)R.beginPath(),R.moveTo(24*nt,0),R.lineTo(24*nt,332),R.moveTo(0,24*nt),R.lineTo(448,24*nt),R.stroke();function H(nt,lt,dt,Ct,Et=st){R.font="bold "+Ct+"px monospace",R.fillStyle=Et,R.fillText(nt,lt,dt)}function $(nt,lt,dt,Ct,Et=2,B=st){R.strokeStyle=B,R.lineWidth=Et,R.beginPath(),R.moveTo(nt,lt),R.lineTo(dt,Ct),R.stroke()}if(H(z,16,34,25),H("0"+(O+1),394,34,23),$(14,48,432,48,3),$(14,272,432,272,2),H(It,16,313,26),H(Vt,199,313,28,"#e1faff"),O===3&&D){let nt=y.body[1].clone().sub(y.pos).multiplyScalar($t).applyQuaternion(y.q.clone().invert()),lt=76/Math.max(3,Math.hypot(nt.x,nt.y));R.save(),R.translate(224,160),$(-140,0,140,0),$(0,-95,0,95),R.translate(-nt.x*lt,-nt.y*lt);let dt=new V(0,1,0).applyQuaternion(y.stationQ).applyQuaternion(y.q.clone().invert());R.rotate(Math.atan2(-dt.x,dt.y)),R.strokeStyle=y.phase<3&&y.offset<1?"#87f6c0":"#ffb964",R.lineWidth=6,R.beginPath(),R.arc(0,0,39,0,6.29),R.stroke(),$(0,-39,0,-62,9,R.strokeStyle),R.restore()}else if(O===3){let nt=De(y.spin),lt=Ct=>22+150*yi(Math.log(Ct/nt)/Math.log(60/nt));R.save(),R.translate(226,156),R.rotate(-.29);for(let[Ct,Et]of[[$e(y.spin),"#ffcd79"],[10,st],[30,st],[y.r,"#e1faff"]])R.strokeStyle=Et,R.lineWidth=Ct===y.r?1:2,R.beginPath(),R.ellipse(0,0,lt(Ct),lt(Ct)*.36,0,0,Math.PI*2),R.stroke();R.fillStyle="#ffbc74",R.beginPath(),R.arc(0,0,lt(nt),0,6.29),R.fill();let dt=Math.atan2(y.pos.z,y.pos.x);y.sol||(R.fillStyle="white",R.fillRect(lt(y.r)*Math.cos(dt)-6,lt(y.r)*.36*Math.sin(dt)-6,12,12)),R.restore()}else if(O===4){R.save(),R.translate(224,160),R.rotate(new le().setFromQuaternion(y.q,"YXZ").z);for(let nt=-3;nt<=3;nt++)$(-40-nt%2*20,nt*21,40+nt%2*20,nt*21,2.4);$(-173,0,-15,0,3.8),$(15,0,173,0,3.8),R.beginPath(),R.arc(0,0,97,0,6.29),R.stroke(),R.restore(),$(158,160,287,160,5,"#ffb964"),$(223,145,223,174,4,"#ffb964")}else{H(J,14,115,53,"#dbfaff"),H(ut,311,111,25);let nt=i[O],lt=Math.min(...nt),dt=Math.max(...nt);for(let Ct=0;Ct<nt.length;Ct++){let Et=.12+.82*(dt>lt?(nt[Ct]-lt)/(dt-lt):.5);$(184+Ct*21,244,184+Ct*21,244-111*Et,12,Ct===nt.length-1?"#ffca79":st)}H(y.surface?.water?"IGN  LOCK":"RCS  "+(Ys(y).rcs?"FIRE":" OK"),16,172,23),H("PWR  "+(y.engine==="off"?"OFF":" ON"),16,205,23),H("SYS  "+(y.alarm?"WRN":"NOM"),16,238,23)}for(let nt=0;nt<332;nt+=4)R.fillStyle="#04080f44",R.fillRect(0,nt,448,1);k.needsUpdate=!0})}function S(y,A,T,w,b,C=.26,I=.195,L=0){let N=de(y,A,T,w);N.rotation.x=L;let{box:D,cyl:R,finish:k}=ye(N);D(1185049,0,0,-.045,C+.084,I+.078,.078,0,0,0,.013),D(3553596,0,0,-.014,C+.023,I+.026,.024);for(let z of[-1,1]){for(let J=0;J<6;J++)D(1448476,(J-2.5)*C/6,z*(I/2+.022),0,C*.135,.018,.021),D(J===3?th:11187374,(J-2.5)*C/6,z*(I/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let J=0;J<5;J++)D(J===1?uo:TM,z*(C/2+.025),(J-2)*I/5,.002,.023,I*.152,.017);for(let J of[-1,1])R(uo,z*(C/2+.024),J*(I/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}k();let O=new ie(new dn(C,I),n[b].mat);return N.add(O),N}return{update:E,array:S}}function vi(n,t,e,i,s,r=0){let{box:a,cyl:o}=n;a(wM,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let c=0;c<s;c++){let l=t+(c-(s-1)/2)*.056;nh(n.par,"lamp",{x:l,y:e+.036,z:i+.022,n:c+r}),o(uo,l,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),o(At,l,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),nh(n.par,"lever",{x:l,y:e-.009,z:i+.044,n:c+r,now:.92}),a(12433319,l,e-.042,i+.022,.023,.004,.002)}}function fo(n,t,e,i,s,r,a){let{box:o,cyl:c,tor:l}=t;c(uo,e,i,s,r,.038,Math.PI/2,0,0,24),c(At,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let h=-12;h<=12;h++){let f=h*.185;o(h<-9?th:16182993,e+Math.sin(f)*r*.711,i+Math.cos(f)*r*.711,s+.028,r*.032,h%3===0?r*.17:r*.071,.003,0,0,-f,0,1)}nh(t.par,"dial",{x:e,y:i,z:s+.033,r,now:a}),c(Bt,e,i,s+.034,r*.124,.01)}function po(n,t,e,i){let{box:s,cyl:r,rod:a}=n;for(let o of[-1,1]){s(1645601,t+o*.271,e+1.141,i+.197,.106,.461,.195,.112,-o*.17,-o*.067,.043),a(7828328,[t+o*.284,e+.954,i+.09],[t+o*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+o*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);a(6316382,[t+o*.226,e+.25,i+.325],[t+o*.096,e+.579,i+.393],.026),r(9013375,t+o*.226,e+.25,i+.359,.047,.03),r(At,t+o*.226,e+.25,i+.379,.023,.013),s(2763046,t+o*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+o*.138,e+.957,i+.124,.078,.933,.025,.096,0,-o*.134,.009),s(10394770,t+o*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-o*.134,.012),s(At,t+o*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-o*.134),s(3487289,t+o*.144,e+.517,i-.021,.29,.037,.087,0,-o*.41),s(10720386,t+o*.083,e+.543,i-.061,.036,.027,.083),a(9738133,[t+o*.248,e+.07,i+.21],[t+o*.248,e+.452,i-.15],.043),s(At,t+o*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+o*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+o*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+o*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+o*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+o*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(At,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let o=0;o<7;o++)s(1645860,t,e+.62+o*.094,i+.368+(o-3)*.009,.448,.081,.064,.094,0,0,.022);s(At,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let o=0;o<5;o++)s(11315358,t-.051+o*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let o=0;o<22;o++)s(9868428,t-.164+.0155*o,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*o,e+1.389,i+.436,.008,.005,.006);for(let o of[-1,1])s(uo,t+o*.146,e+.32,i+.33,.046,.183,.043)}function ia(n,t,e,i,s){for(let r=0;r<s;r++){let a=t+(r-(s-1)/2)*.074;n.cyl(9078658,a,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(At,a,e,i+.019,.025,.048,Math.PI/2,0,0,12),nh(n.par,"knob",{x:a,y:e,z:i+.045,n:r,now:0})}}var _i=12368299,RM=15921639,Oi=7698812,Rf=15131091,ag=3159360,mo=16768161,ih=9168093,rg=n=>n===12?"HUB":String(n+1).padStart(2,"0");function rr(n,t,e,i,s,r,a,o="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=o,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let f=new Vn(l);f.colorSpace=Ve,f.anisotropy=4;let p=new ie(new dn(r,a),new an({map:f}));p.userData.sign=!0,n.add(p),p.position.set(e,i,s),p.rotation.y=c}function PM(n,t,e,i){let s=xi[t],r=de(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let a=ye(r),{box:o,cyl:c,rod:l,tor:h,finish:f}=a,p=(d,m,x,g,_,v,M)=>o(d,m,x,g,_,v,M,0,0,0,0,1),u=qn[t];for(let d of[0,1]){c(d?Bt:Oi,0,d?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let g=x*1.14,_=2*Math.sqrt(12.1-g*g);if(o(d?_i:ag,g,d?3.06:.004,0,1.08,.04,_),d)p(16773078,g,3.031,0,.148,.02,_*.84);else for(let v=0;v<8;v++)o(se,g,.028,(v-3.5)*_/8,1.018,.012,_/8-.047)}}for(let d=0;d<24;d++){let m=d*Math.PI/12,x=t!==12&&(Math.abs(d-7)<2||Math.abs(d-17)<2)||t===0&&Math.abs(d-12)<2||t===12&&(d<2||d>22||Math.abs(d-12)<2),g=t===0&&(d<=3||d>=21)||[3,9,1,11].includes(t)&&(d<2||d>=23),_=(v,M)=>[Math.sin(m)*v,M,-Math.cos(m)*v];if(!x){if(g)o(se,..._(3.56,.38),1.04,.76,.27,0,-m),o(se,..._(3.56,2.822),1.06,.5,.26,0,-m);else{let M=qn[t].includes("Habitat");o(M?2377551:Rf,..._(3.69,1.53),1.01,3.19,.15,0,-m);for(let E=0;E<3;E++)o(M?(d+E)%4===0?15000280:3104618:(d+E)%4===0?_i:RM,..._(3.56,.54+E*.98),.893,.878,.122,0,-m,0,.041);for(let E=0;E<2;E++)o(Oi,..._(3.489,.78+E*.98),.21,.073,.043,0,-m)}let v=[3.56*Math.sin(m+.131),0,-3.56*Math.cos(m+.131)];l(g?se:Oi,v,[v[0],3.08,v[2]],g?.035:.045),o(At,..._(3.44,2.975),1.01,.22,.33,0,-m),o(16770756,..._(3.26,2.93),.76,.062,.032,0,-m,0,0,1)}}if(t!==12)for(let d of[-1,1]){let m=-d*7*Math.PI/12;rr(r,rg((t+d+12)%12)+" / "+qn[(t+d+12)%12],d*3.1,2.73,.832,2.25,.285,"#94ebd3",m)}if(t===12){rr(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),rr(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),rr(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){o(Oi,x*1.131,1.47,3.35,.96,3.18,.5),o(_i,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),o(Bt,x*.737,1,5.08,.196,2.02,3.52);for(let g=0;g<4;g++)p(g===2?8060867:mo,x*1.29,1.08+g*.102,2.997,.113,.039,.03)}let d=de(r),m=ye(d);m.box(_i,0,2.437,3.32,1.57,1.62,.55),m.box(se,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let g=x*Math.PI/12,_=Math.sin(g),v=Math.cos(g);m.box(x%3?Rf:_i,_*.639,.988+v*.639,4.963,.177,.083,3.79,0,0,-g),m.box(Bt,_*.922,.988+v*.922,3.102,.263,.69,.113,0,0,-g),m.cyl(se,_*.819,.988+v*.819,3.029,.029,.048),x%6===3&&m.box(x===3||x===21?16773071:16759383,_*.591,.988+v*.591,4.971,.045,.02,3.511,0,0,-g,0,1)}for(let[x,g,_]of[[.913,.048,Bt],[.781,.052,At],[.69,.062,Fn]])m.tor(_,0,.988,3.012,x,g);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])m.tor(x===5.79?Xe:Bt,0,.988,x,.599,.031),m.tor(At,0,.988,x+.05,.596,.018);for(let x of[-1,1])m.rod(Xe,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);m.finish();for(let x of[-1,1]){for(let g=0;g<3;g++)o(_i,x*2.08,.476+g*.792,-1.34,.775,.742,1.14,0,0,0,.095),o(se,x*2.08,.53+g*.792,-.755,.34,.1,.047),o(Xe,x*2.32,.65+g*.792,-.758,.098,.2,.04);o(Bt,x*2.97,1.38,0,.63,2.76,1.18),o(At,x*2.632,1.35,0,.07,2.1,1);for(let g=0;g<8;g++)p(g%2?ih:mo,x*2.575,.61+g*.17,.08,.04,.031,.75)}}else if(t===0){rr(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),rr(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),o(se,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),o(At,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),po(a,0,.105,-.18);for(let d of[-1,1]){po(a,d*1.48,.105,-.417),o(se,d*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let m=0;m<3;m++)e.array(r,d*.79,1.027+m*.271,-1.394,[2,7,5][m],.207,.167);for(let m=0;m<2;m++)vi(a,d*.79,1.753+m*.132,-1.427,5,m),fo(r,a,d*(.725+m*.128),2.042,-1.43,.059,d*(m+.45));o(Bt,d*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let m=0;m<4;m++)l(At,[d*(.68+m*.066),.81,-.733],[d*(.68+m*.066),1.064,-.856],.016),c(m===3?Xe:se,d*(.68+m*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,d*1.476,.928,-1.776,d>0?0:3,.482,.328,-.14),vi(a,d*1.48,.648,-1.813,9),o(se,d*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,d*.211,2.141,-1.55,d>0?6:8,.272,.18,.269),vi(a,d*.551,2.163,-1.566,5)}o(At,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let d=-1;d<2;d++)e.array(r,d*.413,.943,-1.552,[1,4,3][d+1],.314,.229,-.199),vi(a,d*.413,.702,-1.589,6,d),ia(a,d*.413,.591,-1.582,5);for(let d=0;d<18;d++){let m=-.568+d*.067;o(5330266,m,1.091,-1.825,.06,.05,.22),p(d%4?ih:mo,m,1.092,-1.707,.039,.011,.01)}}else{rr(r,rg(t)+"  /  "+u,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let d of[-1,1]){if(u.includes("Main")){c(Bt,d*1.59,1.37,-2.4,.74,2.68,0);for(let m=0;m<7;m++)c(m%2?se:Oi,d*1.59,.37+m*.34,-2.4,.82,.22,0),c(10479103,d*1.59,.5+m*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let m=0;m<3;m++)l(Xe,[d*(.22+m*.14),.12,-2.67],[d*(.22+m*.14),2.97,-2.67],.044)}else if(t===6){let m=d*1.22,x=-1.574,g=15329505,_=14868696,v=1849410,M=11843771;o(g,m,.07,x,1.52,.14,2.78,0,0,0,.02);for(let y=1;y<11;y++)o(13224128,m,.142,x-1.39+y*.253,1.5,.004,.012);o(v,m,.33,x,1.05,.38,2.3,0,0,0,.06);for(let y=0;y<3;y++)for(let A of[-1,1])o(1189164,m+A*.527,.22+y*.1,x,.012,.018,2.2);o(At,m,.53,x,1.1,.035,2.34,0,0,0,.015),o(_,m,.68,x+.2,1.13,.26,1.94,0,0,0,.05),o(_,m,.68,x-.98,.66,.26,.5,0,0,0,.04);for(let y of[-1,1])o(_,m+y*.4,.68,x-.82,.4,.26,.4,0,Math.PI/4,0,.04),o(se,m+y*.24,.72,x-1.12,.16,.05,.11,-.5,0,0,.01),o(At,m+y*.569,.65,x+.6,.012,.06,.3);for(let y of[-.6,.15,.72])c(M,m,.818,x+y,.085,.024,0,0,0,20),h(9277844,m,.83,x+y,.068,.011,Math.PI/2,0,0,20),o(8225413,m,.834,x+y,.07,.012,.022);o(M,m+.27,.82,x+.36,.26,.03,.13,0,0,0,.01),p(6544358,m+.27,.836,x+.36,.17,.004,.075);for(let y=0;y<9;y++)p(y%3?ih:mo,m-.301+y*.076,.44,x+1.16,.044,.024,.016);let E=d*1.68,S=1.42;for(let y=0;y<11;y++)for(let A=0;A<9;A++){let T=d*(.13+y*.256),w=.14+A*.256;Math.abs(Math.abs(T)-1.68)<.66&&Math.abs(w-S)<1.04||o(g,T,w,-2.962,.246,.246,.06,0,0,0,.012)}o(At,E,S,-2.93,1.26,2.02,.12,0,0,0,.2),o(2049616,E,S,-2.87,1.02,1.78,.02,0,0,0,.009),o(14672865,E+d*.08,S+.18,-2.855,.36,.7,.03,0,0,0,.01);for(let y=0;y<4;y++)p(y===1?16738890:9236680,E+d*.08-.1+y*.065,S+.44,-2.838,.03,.03,.008);o(5988710,E-d*.27,S-.08,-2.85,.16,.98,.05,0,0,0,.01),o(M,E+d*.08,S-.42,-2.85,.44,.2,.06,0,0,0,.01),o(14725154,d*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02),o(At,d*.5,1.32,-2.84,.13,.08,.01),e.array(r,d*.5,1.93,-2.875,2,.34,.23)}else if(u.includes("Cargo"))for(let m=0;m<2;m++)for(let x=0;x<3;x++)o(m===1?Oi:_i,d*(.51+m),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),o(se,d*(.51+m),.58+x*.83,-1.792,.29,.097,.047),o(Xe,d*(.81+m),.46+x*.83,-1.782,.065,.75,.052);else if(u.includes("Habitat")){let m=d*Math.PI/3,x=(g,_)=>[Math.sin(m)*g,_,-Math.cos(m)*g];for(let g=0;g<3;g++){let _=.66+g*.74;o(15197660,...x(3.47,_),.6,.6,.05,0,-m,0,.12),o(1913144,...x(3.44,_),.44,.44,.02,0,-m,0,.08),o(4163248,...x(3.43,_),.04,.4,.008,0,-m,d*.785)}c(13225162,...x(3.46,2.7),.07,.04,Math.PI/2,-m,0);for(let g=0;g<2;g++)o(se,d*1.63,.32+g*1.07,-2.12,1.62,.25,.89),o(Fn,d*1.63,.547+g*1.07,-2.1,1.59,.24,.87,0,0,0,.078),o(_i,d*2.12,.748+g*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Bt,[d*.827,.75+g*1.07,-1.63],[d*2.42,.75+g*1.07,-1.63],.033)}else{o(Fn,d*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let m=0;m<4;m++)o(se,d*1.8,.47+m*.514,-1.86,.812,.37,.09)}o(Bt,d*1.39,.71,2.47,1.11,1.35,.76),o(At,d*1.39,1.54,2.425,1.15,.68,.412);for(let m=0;m<6;m++)p(m%2?ih:mo,d*1.39,1.45+m*.057,2.206,.241+.064*m,.018,.042)}}f()}function IM(n,t,e){let i=de(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:a}=ye(i),o=t.l-6.46,c=Math.round(o/1.26);s(Bt,0,-.061,0,2.95,.162,o),s(Oi,0,2.88,0,2.94,.18,o);for(let l of[-1,1]){s(_i,l*1.46,1.44,0,.16,2.83,o),r(se,[l*1.16,.933,-o/2],[l*1.16,.933,o/2],.062),r(Bt,[l*1.11,2.52,-o/2],[l*1.11,2.52,o/2],.118);for(let h=0;h<c;h++){let f=o*((h+.5)/c-.5),p=o/c;s(h%3?Rf:_i,l*1.33,1.4,f,.15,2.17,p-.047,0,0,0,.065),s(Oi,l*1.238,1.62,f,.035,.817,p*.73),s(Fn,l*1.208,1.62,f,.036,.721,p*.64),s(se,l*1.179,1.68,f,.033,.062,p*.251),s(ag,l*.53,.027,f,.986,.036,p-.042);for(let u=0;u<5;u++)s(At,l*.53,.05,f+(u-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,f,.076,.073,p*.92,0,0,0,0,1),s(se,l*.76,2.781,f,.405,.071,p-.08),s(16774877,l*.76,2.735,f,.204,.04,p-.177,0,0,0,0,1),h%3===0&&(s(Oi,l*1.173,1.431,f,.09,2.78,.111),s(se,l*.61,2.659,f,1.14,.093,.132),s(Xe,l*1.098,1.877,f,.049,.35,.095))}}a()}function og(n,t){let e=de(n),i=!1,s;function r(a){e.visible=a.linked&&a.view===1,e.visible&&(i||(s=eg(),xi.forEach((o,c)=>PM(e,c,t,s)),H0.forEach(o=>IM(e,o,s)),a.deckMove=s.move,i=!0),e.position.copy(a.body[1]).multiplyScalar($t),e.quaternion.copy(a.stationQ),e.position.add(Y(0,-.988,0).applyQuaternion(a.stationQ)))}return r.release=a=>{i&&(e.traverse(o=>{o.geometry?.dispose(),o.userData.sign&&(o.material.map.dispose(),o.material.dispose())}),e.clear(),s=null,i=!1,a.deckMove=null)},r}function lg(n,t){let e=de(n),i=ye(e),{box:s,rod:r,tor:a,cyl:o,finish:c}=i,l=[];function h(b,C){let I=de(e,b,.34,C),L=ye(I);po(L,0,-.34,0),L.finish(),l.push(I),s(At,b,.082,C,.645,.11,.563,0,0,0,.033),o(Bt,b,.173,C,.23,.118,0,0,0,24);for(let N of[-1,1])o(10921893,b+.281*N,.268,C,.084,.093,0,0,Math.PI/2)}let f=(b,C,I,L,N,D)=>s(16772566,b,C,I,L,N,D,0,0,0,0,1),p=11118751,u=3290688;s(se,0,-.08,.32,4,.16,6.1),s(u,0,2.26,1.947,4,.15,2.86);for(let b of[-1,1])s(se,b*1.43,1.11,3.3,1.27,2.38,.2);s(se,0,2.11,3.3,1.61,.26,.23),s(At,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let b=0;b<4;b++)t.array(e,0,.975+b*.273,-.724,[0,3,2,5][b],.267,.186);vi(i,0,1.995,-.749,8),ia(i,0,.777,-.732,6),s(se,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let b=0;b<7;b++){s(At,0,.793,-.61+b*.139,.4,.023,.12);for(let C=0;C<5;C++){let I=(C-2)*.07,L=-.607+b*.139;o(C%2?Bt:u,I,.825,L,.022,.04,0,0,0,10),s((C+b)%3?Fn:Xe,I,.848,L,.006,.003,.022,0,.3*b,0,0,1)}}for(let b of[-1,1]){let C=b*Vu;for(let[D,R]of[[-2.35,-.06],[1.36,3.27]])s(At,b*1.94,1.04,(D+R)/2,.225,2.44,R-D);for(let D of[.812,1.482,2.152])s(10262670,b*1.826,D,.65,.23,.123,1.42,0,0,0,.027);for(let D of[1.147,1.817]){for(let[R,k,O]of[[.135,.045,1381911],[.112,.022,14144453]]){let z=[];for(let J=0;J<4;J++)for(let ut=0;ut<=5;ut++){let It=(J+ut/5)*Math.PI/2;z.push([b*(1.81+k),D+(J<2?.166:-.166)+R*Math.sin(It),.65+(J===0||J===3?.53:-.53)+R*Math.cos(It)])}for(let J=0;J<z.length;J++)r(O,z[J],z[(J+1)%z.length],k)}for(let R of[-1,1]){s(12237231,b*1.843,D,.65+R*.684,.228,.61,.112,0,0,0,.027);for(let k=-1;k<=1;k++)o(Bt,b*1.719,D+.21*k,.65+R*.685,.011,.022,0,0,Math.PI/2)}}s(Bt,b*1.83,.41,.26,.23,.82,5.42);for(let D=0;D<8;D++){let R=-1.52+D*.62;D>4&&(s(12303026,b*1.766,1.503,R,.14,1.21,.606,0,0,0,.041),s(6711395,b*1.692,1.567,R,.034,.782,.457,0,0,0,.012),s(2369330,b*1.665,1.567,R,.028,.659,.398),s(Bt,b*1.633,1.726,R,.058,.055,.23),r(Fn,[b*1.575,1.067,R-.229],[b*1.575,1.067,R+.229],.019)),s(8489107,b*.968,.011,R,.994,.021,.587),s(At,b*.968,.024,R,.86,.021,.481,0,0,0,.01),D>2&&f(C,2.17,R,.18,.051,.47)}for(let D of[-1,1]){let R=C+D*.543;r(At,[R,.67,-1.494],[R,2.16,-.945],.052),r(7566193,[R,.748,-1.441],[R,2.16,-.912],.017),r(se,[R,2.133,-1.12],[R,2.133,2.67],.071);for(let k=0;k<7;k++)o(Bt,R,.982+k*.146,-1.309+.055*k,.009,.031);if(D===1)for(let k of[-1.12,-.586,-.056,.474])s(At,C,2.148,k,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,k,1.015,.031,.11),f(C,2.063,k,.741,.01,.026);if(D===1)for(let k=0;k<4;k++)fo(e,i,b*.211,1.008+k*.259,-.758,.036,k-1)}for(let D=0;D<3;D++){let R=-.94+D*.56;s(Bt,b*1.633,1.78,R,.102,.946,.095,0,0,b*.389,.024),r(6645605,[b*1.443,2.023,R],[b*1.443,2.023,R+.436],.026)}s(se,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let D of[-1,1]){let R=C+D*.493;r(5592147,[R,1.025,-1.207],[R,1.098,-1.111],.012),r(6052696,[R,1.098,-1.111],[R-D*.143,1.098,-1.111],.012),r(5592147,[R-D*.143,1.098,-1.111],[R-D*.143,1.025,-1.207],.012)}for(let D=-4;D<=4;D++){s(At,C+D*.075,.968,-1.124,.069,.021,.203);for(let R=0;R<6;R++)s(5066835,C+D*.075,.98,-1.206+R*.032,.064,.007,.012)}s(At,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let D=0;D<3;D++)t.array(e,C+(D-1)*.349,.841,-.66,[1,4,3,2,7,6][D+(b>0?3:0)],.256,.19,-.148);for(let D=0;D<3;D++)vi(i,C+(D-1)*.345,.628,-.693,5,D),ia(i,C+(D-1)*.345,.503,-.685,4);s(u,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let D=-6;D<=6;D++){let R=C+D*.077;s(At,R,1.011,-.787,.068,.046,.017),s(D%5?13292490:Xe,R,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(se,b*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let D=0;D<2;D++)for(let R=0;R<2;R++)fo(e,i,b*(1.558+D*.156),1.112+R*.176,-.565,.074,D*2.7-R*1.63);t.array(e,b*1.633,1.562,-.554,b>0?8:2,.26,.182);for(let D=0;D<3;D++)vi(i,b*1.63,.66+D*.127,-.58,5,D);t.array(e,C+b*.388,1.92,-.872,5,.181,.122,.29),h(C,Gu),h(C,1.76);for(let D=0;D<7;D++){let R=-.57+.352*D;s(At,b*.169,2.04,R,.292,.05,.314,0,0,0,.013);for(let k=0;k<4;k++){let O=R+(k-1.5)*.069;o(Bt,b*.118,2.003,O,.023,.042,0,0,0,8),r(Fn,[b*.118,1.985,O],[b*.14,1.954,O+.01],.008),s(k===1?Xe:k===2?10955298:10144441,b*.248,2.01,O,.052,.016,.028,0,0,0,0,1)}}for(let D=0;D<12;D++){let R=.176+D*.235;s(At,b*.184,.017,R,.333,.028,.213);for(let k=0;k<5;k++)s(6447197,b*.184,.038,R+(k-2)*.038,.311,.014,.017)}for(let D=0;D<4;D++)for(let R=0;R<7;R++){let k=b*(.892+D*.235),O=.22+.272*R;s((D+R)%3?9339249:10260609,k,O,3.051,.235,.268,.086,0,0,0,.041),o(6971736,k,O,3.004,.012,.007)}if(b<0){let D=de(e,-1.23,1.38,2.968);D.rotation.y=Math.PI,t.array(D,0,0,0,2,.427,.309);let R=ye(D);vi(R,0,-.266,0,8),ia(R,0,-.412,0,6),R.finish()}for(let D=0;D<5;D++){let R=1.029+D*.212;s(2434858,b*1.548,R,3.006,.061,.16,.053),f(b*1.548,R,2.974,.025,.052,.01)}let I=de(e,b*1.384,.914,-.542);I.rotation.set(-.21,-b*.32,0,"YXZ");let L=ye(I);L.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),L.box(At,0,0,.026,.153,.277,.01);for(let D=-1;D<=1;D++)for(let R=-2;R<=2;R++){let k=D*.046,O=R*.049;L.box(3946804,k,O,.041,.041,.043,.017,0,0,0,.004),L.box(R===2||R===-2&&D===1?Xe:15330258,k,O,.05,.028,.017,.002,0,0,0,0,1);for(let z=0;z<2;z++)L.box(At,k-.006+z*.011,O,.052,.003,.009,.001,0,0,(R+D)*.3)}L.finish();let N=C+.285;r(Bt,[N,.39,-.144],[N,.786,-.197],.032);for(let D=0;D<5;D++)o(At,N,.573+.026*D,-.168,.069-.007*D,.03,0);s(At,N,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,N,.902,-.187,.04,.027,.039),o(Bt,N,.849,-.106,.02,.031),s(3751235,b*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let D=0;D<8;D++)s(At,b*1.17,1.8-D*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let b of[-1,1]){s(9934220,b*.884,.952,5.67,.132,1.91,5),r(Bt,[b*.718,.913,3.33],[b*.718,.913,8.11],.026);for(let C=0;C<8;C++){let I=3.41+C*.635;s(4474434,b*.794,.953,I,.08,1.91,.083),s(12828592,b*.808,1.359,I+.302,.035,.507,.505,0,0,0,.017),s(At,b*.799,.442,I+.302,.052,.377,.505,0,0,0,.026);for(let L=0;L<5;L++)s(Bt,b*.769,.306+L*.067,I+.302,.022,.028,.433);s(12434353,b*.667,1.792,I+.32,.37,.09,.59,0,0,-b*.75),f(b*.434,1.883,I+.32,.08,.066,.5);for(let L=0;L<5;L++)Math.abs(I+L*.125-.041-ei.z)>.815&&s(Bt,b*.378,.007,I+L*.125-.041,.706,.021,.081);s(Xe,b*.682,.027,I+.14,.042,.021,.222,0,0,0,0,1)}s(se,b*.845,.935,8.17,.119,1.989,.193),s(Fn,b*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)o(Bt,b*.831,.113+.2*C,8.297,.018,.024)}s(se,0,1.906,8.17,1.73,.107,.166),f(0,1.84,8.117,.612,.048,.095),c();let d=$u(e,!0),m=de(e),x=ye(m);x.box(se,0,1.02,Tm,1.665,2.051,.111,0,0,0,.042),x.tor(At,0,1.032,3.126,.815,.066),x.tor(Bt,0,1.032,3.08,.788,.032),x.finish();let g=Ka(m,!0,!0);g.rotation.y=Math.PI,g.position.set(0,1.032,3.071),Ka(m,!0,!0).position.set(0,1.032,3.265);let v=de(e,0,0,as),M=ye(v);M.box(3356733,0,.937,0,1.655,1.95,.083);for(let b of[-1,1]){M.box(6711138,b*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)M.box(16760417,b*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}M.finish();let E=Ka(v,!0,!0);E.rotation.y=Math.PI,E.position.set(0,.82,-.091);let S=Vc(e),y=S.bot;y.position.set(1.055,0,2.754),y.rotation.y=Math.PI;let A=0;function T(b,C,I){if(m.position.x=1.86*kt.smootherstep(Math.max(b.surface?.hatch||0,b.openPort,b.innerDoor||0),0,.61),v.visible=b.openPort<.01&&!(b.surface?.hatch>0),y.visible=!b.surface?.out&&!b.surface?.hatch,e.visible=b.view===1||!!b.surface?.out,!!e.visible){e.position.copy(b.pos).multiplyScalar(840),e.quaternion.copy(b.q),b.linked&&(e.position.copy(b.body[1]).multiplyScalar(840).addScaledVector(b.dockAxis,15),e.quaternion.copy(b.stationQ),e.rotateY(Math.PI)),e.position.add(Y(0,-.82,0).applyQuaternion(e.quaternion));{let L=rt(-b.omega.x*.35-(b.surface?.pitch||0)*.18+b.thrust*.041,-.16,.22),N=rt(-b.omega.z*.29-(b.surface?.bank||0)*.44,-.15,.15);for(let z of l){let J=1-Math.exp(-I*3.2);z.rotation.z+=(N-z.rotation.z)*J,z.rotation.x+=(L-z.rotation.x)*J}let D=y.position,R=b.called?Y(.02,0,1.29):Y(1.055,0,2.754);(b.called&&D.x>.055||!b.called&&D.z<2.71)&&(R=Y(.02,0,2.754)),D.distanceTo(R)>.015&&R.distanceTo(Y(b.walkPos.x,0,b.walkPos.z))>.45&&(D.addScaledVector(R.clone().sub(D).normalize(),Math.min(.5*I,D.distanceTo(R))),A+=I*1.795,S.pose(A,1,C.level,!0),A>Math.PI*2&&(A-=Math.PI*2,C.clunk(.32)));let O=(D.distanceTo(R)>.015?Math.atan2(R.x-D.x,R.z-D.z):Math.PI)-y.rotation.y;y.rotation.y+=rt(Math.atan2(Math.sin(O),Math.cos(O)),-I*2,I*2),D.distanceTo(R)<=.016&&S.pose(0,0,C.level)}S.refresh(b,C)}}function w(b,C){if(b.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let I=l[0];b.sub(I.position).applyQuaternion(I.quaternion).add(I.position)}return b}return{room:e,update:T,bot:y,floor:d,iris:m,rear:v,seats:l,eye:w}}var LM=`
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
}`,DM=`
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
}`;function cg(n){let t=new Uint8Array(131072);for(let u=0;u<65536;u++)t[2*u]=Math.random()*256;for(let u=0;u<65536;u++)t[u*2+1]=t[2*((u+37+256*113)%65536)];let e=new fn(t,256,256,Ls);e.wrapS=e.wrapT=sn,e.magFilter=e.minFilter=Ge,e.needsUpdate=!0;let i=[],s={value:0},r=yc(),a=null,o=new bn(1,96,64);for(let u=2;u<=6;u++){let d=new Re({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:u!==5?"uniform mat4 modelMatrix;"+LM:"uniform mat4 modelMatrix;"+DM,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:u},noiseMap:{value:e},time:s,stars:{value:r}}}),m=new ie(o,d);i[u]=m,n.add(m),m.scale.setScalar((kn[u]||.85)*$t)}let c=new Map,l=new oi;function h(u){if(!c.has(u)){let d=l.load(qe(u));d.wrapS=sn,d.colorSpace=Ve,d.anisotropy=4,c.set(u,d)}return c.get(u)}let f=new ie(new Pa(1.11,2.32,256,1),new Re({uniforms:{band:{value:r},light:{value:Y()}},side:ze,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(f),f.rotation.x=Math.PI/2;let p=-1;return(u,d)=>{s.value=u.t;let m=u.sol?u.scope>=0?u.scope:5:-1;if(m!==p){let x=i[6].material.uniforms,g=new Set,_=v=>(g.add(v),h(v));x.albedo.value=m>=0?_("planet"+m+".jpg"):r,x.cityMap.value=m===2?_("nights.jpg"):r,x.cloudMap.value=m===2?_("clouds.jpg"):m===1?_("venus-clouds.jpg"):r,x.ringMap.value=f.material.uniforms.band.value=m===5?_("rings.png"):r;for(let[v,M]of c)g.has(v)||(M.dispose(),c.delete(v));p=m}for(let x=2;x<=6;x++){let g=i[x];if(g.visible=!u.fall&&(u.sol?x===6||x===5&&u.scope<0:x!==6),x===5&&(u.arrival===5||u.sol?(a||(a=new oi().load(qe("milkyway.jpg"))),g.material.uniforms.galaxy.value=a):a&&(a.dispose(),a=null,g.material.uniforms.galaxy.value=r),g.material.uniforms.reverseSide.value=+u.sol),x!==6)g.position.copy(u.body[x]).multiplyScalar($t),g.rotation.y=u.t*.008;else if(u.sol){let _=u.scope>=0,v=_?u.scope:5;f.visible=v===5,g.material.uniforms.scope.value=v;let M=_?d.getWorldDirection(Y()):u.solarAxis||Y(0,0,-1);g.position.copy(d.position).addScaledVector(M,47e3),g.scale.setScalar(47e3*(_?.316*Math.min(1,d.aspect/(v===5?1.55:.8)):58232/18e4)),g.quaternion.copy(_?d.quaternion:new he().setFromRotationMatrix(new qt().lookAt(Y(),M,u.solarUp||Y(0,1,0)))),g.rotateZ(v===5?.27:.14),v===5&&g.rotateX(.275),(v===5||v===4)&&(g.scale.y*=v===5?.902:.935),g.material.uniforms.angle.value=(_&&u.scopeTurn||0)+u.t*25e-5%1,f.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(g.quaternion.clone().multiply(f.quaternion).invert())}}}}var Pf=typeof vt<"u"?vt:{version:"dev",time:Date.now()};function hg(){let n=(Pf.time-Date.now())/1e3,t=new Intl.RelativeTimeFormat("en",{numeric:"auto"}),e=[["year",31536e3],["month",2592e3],["day",86400],["hour",3600],["minute",60],["second",1]],[i,s]=e.find(([,o])=>Math.abs(n)>=o)||e.at(-1),r=Math.round(n/s),a=new Date(Pf.time).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return'<p class="build"><span>Version '+Pf.version+"</span> \xB7 <span>Updated "+a+"</span> \xB7 <span>"+t.format(r,i)+"</span></p>"}var ug=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],fg={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Pt=(n,t,e=!1)=>xe(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Ae=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",oe=(...n)=>'<div class="row">'+n.join("")+"</div>",ar=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function dg(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=xt("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function a(){let v=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=v?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(v))}let o=navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;r.hidden=o,document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a),a();let c=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function l(v=!1){let M=!1;for(let[E,S]of c)xt(S).hidden||(xt(S).hidden=!0,xt(E).setAttribute("aria-expanded","false"),M=!0,v&&xt(E).focus({preventScroll:!0}));return M}for(let[v,M]of c)xt(v).onclick=()=>{let E=xt(M).hidden;l(),E&&(xt(M).hidden=!1,xt(v).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()}),document.addEventListener("focusin",v=>{v.target.closest("#optionsToggle,#flightOptions,#warp")||l()});function h(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function f(v){if(n.dead&&v!=="end")return;i.panel=v;let M=v==="location";v==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=M?"lab":"";let E="",S="",y=!1;if(v==="damage"){E="Impact report";let A=n.stationSpin*60/(2*Math.PI);S="<small>Endurance \xB7 Motion</small>"+Ae("Rotation",A.toFixed(4)+" rpm")+Ae("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let T of["E","R"]){S+="<hr><small>"+(T==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[w,b]of Object.entries(n.sections))w[0]===T&&(S+=Ae(Tf(w),Math.round(b.integrity)+"% integrity")+Ae(b.area?"Breach \xB7 Isolated":b.pressure===null?"Exterior":"Sealed",b.pressure===null?"Unpressurized":b.pressure.toFixed(2)+" kPa"))}S+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+oe(Pt("close","Back to flight",!0))}else if(v==="map"&&n.sol)E="Solar System",S='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+Kc.map((A,T)=>Pt("scope"+T,A,n.scope===T)).join("")+"</div><hr>"+oe(Pt("scopeOff","Flight view"),n.auto?Pt("autopilot","Autopilot off"):Pt("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(S+=oe(Pt("go1","Dock to Endurance")));else if(v==="map"&&n.surface)E="Surface operations",S="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+oe(Pt("close","Continue",!0),Pt("help","Controls"));else if(v==="itinerary"){let A=i.id,T=n.options(A),w=T[0];E="TARS \xB7 Flight plan";let b=w?.dockingTime>0;if(S="<small>"+Ye[A][0]+" / Endurance</small>",!w)S+="<p>Already at the requested orbit.</p>";else{S+="<p>"+(b?"I\u2019ll dock the Ranger first. Allow "+Sn(w.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",S+=Ae("Ranger \xB7 docking",w.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),S+=Ae("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let C of T){let I=C.via||0,L=I?"Scenic flyby \xB7 "+Ye[I][0]:"Direct",N=C.cost+.04*C.rangerCost;S+='<div class="routeOpt"><b>'+(I?L:"Direct \xB7 fastest")+"</b><strong>"+N.toFixed(2)+" t total</strong><span>"+Sn(C.dockingTime+C.duration)+"</span><span>Endurance "+C.cost.toFixed(2)+"%</span>",I&&(S+="<div>Flyby \xB7 +"+(C.gain/1e3).toFixed(2)+" km/s \xB7 "+(C.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),S+=C.allowed?Pt("depart"+I,(b?"Dock & depart":"Depart")+" \xB7 "+L,!I):"<div>Insufficient propellant</div>",S+="</div>"}S+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}S+=oe(Pt("map","Back to map"))}else if(v==="sleep")E="Crew sleep",S="<p>TARS will hold the 2g course. Skip the remaining "+Sn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+oe(Pt("rest","Sleep to arrival",!0),Pt("close","Stay awake"));else if(v==="landing")E=Ye[n.arrival][0],S="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(S+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),S+=oe(Pt("land","TARS \xB7 Guide landing",!0),Pt("manualEntry","Fly manually"))+oe(Pt("close",n.entry?"Continue flight":"Stay in orbit"));else if(v==="end"&&n.eva)E="Oxygen depleted",S="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+oe(Pt("confirm","Restart flight",!0));else if(v==="end"&&n.surface)E=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],S="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+oe(Pt("retrySurface","Retry approach",!0),Pt("confirm","Restart flight"));else if(v==="deck"&&n.linked)E="Endurance",S="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":qn[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+qn.slice(0,12).map((T,w)=>'<div class="choice '+(!n.inRanger&&w===n.deck?"selected":"")+'">'+String(w+1).padStart(2,"0")+"  "+T+"</div>").join("")+"</div>"+oe(Pt("close","Back",!0));else if(v==="pause")E="Flight paused",S="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+oe(Pt("close",Pe("play")+"Resume flight",!0))+oe(Pt("map","System map"),Pt("help","Flight controls"))+oe(Pt("settings","Settings"),Pt("reset","Restart flight")),S+=hg();else if(v==="map"){E="System map",y=!0;let A=i.id,T=Ye[A],w=A>1&&A<5,b=w&&n.arrival===A&&!n.auto&&!n.sol,C=n.plan(A),I=A===1&&!C&&!n.carrier&&!n.docked?Qa(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,N=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([k,O],z)=>'<button class="pin '+(A===z?"selected":"")+'" data-do="select'+z+'" style="left:'+k+"%;top:"+O+"%;--tone:"+ug[z]+'">'+Ye[z][0]+"</button>").join(""),D=[19,30,39,45].map(k=>'<ellipse cx="50" cy="50" rx="'+k+'" ry="'+k*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),R=Ye.map((k,O)=>xe("select"+O,'<div class="spot" style="--tone:'+ug[O]+'"></div>'+k[0]+(n.scans.includes(O)?" \u2713":""),k[0],"choice "+(A===O?"selected":""))).join("");S=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${D}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${N}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(hs(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${R}</div>
   <h3>${T[0]}</h3><small>${T[1]}</small><p>${T[2]}</p>
   ${I?'<div class="trip">Docking \xB7 '+Sn(I.duration)+" \xB7 "+Xs(I).toFixed(2)+"% fuel</div>":""}
   ${C&&!b&&!(n.carrier&&A===1)?'<div class="trip">2g transfer \xB7 '+Sn(C.duration+C.dockingTime)+" \xB7 "+(C.cost+.04*C.rangerCost).toFixed(2)+" t direct</div>":""}
   ${A===5&&n.arrival===5&&!n.auto?oe(Pt("transit","TARS \xB7 Cross wormhole",!0)):oe(b?Pt("landing","Plan descent to "+T[0],!0):Pt("go"+A,(A===1?n.linked?"View deck plan":"Auto dock":A===0?"Return to orbit":"Plan flight to "+T[0])+" "+Pe("arrow",17),!0))}

   ${A===1&&!n.carrier&&!n.docked?oe(Pt("approach","Start manual approach")):""}
   ${A===0?oe(Pt("location","Spin controls"),Pt("dive","Cross horizon")):""}
   ${oe(Pt("tour",Pe("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(v==="location")E="Gargantua",S="<small>Rotating Kerr black hole</small>"+Ae("Mass","100M M\u2609")+Ae("Altitude",Math.max(0,(n.r-De(n.spin))*147.66).toFixed(1)+"M km")+Ae("Orbital period",(hs(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+ar("Black hole spin","spin",n.spin,.998,.001)+Ae("Horizon radius",'<span id="event">'+De(n.spin).toFixed(3)+"</span> GM/c\xB2")+Ae("Innermost orbit",'<span id="isco">'+$e(n.spin).toFixed(3)+"</span> GM/c\xB2")+oe(Pt("tour","Scenic tour",!0),Pt("dive","Cross horizon"))+oe(Pt("close","Back to flight"));else if(v==="settings")E="Flight settings",S=Ae("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+oe(...["Economy","Adaptive","Ultra"].map(A=>Pt("profile-"+A.toLowerCase(),A,e.profile===A.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+fg[e.profile]+"</p>"+ar("Master volume","volume",Math.round(t.volume*100))+ar("Music","music",Math.round(t.music*100))+ar("Steering sensitivity","sense",e.sense,150)+ar("Black hole spin","spin",n.spin,.998,.001)+Ae("TARS height",oe(Pt("tall","2.00 m",!n.propScale),Pt("prop","1.52 m",!!n.propScale)))+oe(Pt("location","Black hole data"),o?"":Pt("full",Pe("full")+"Fullscreen"))+oe(Pt("hideHud","Hide HUD \xB7 H"),Pt("credits","Credits"),Pt("reset","Restart flight"))+oe(Pt("close","Back to flight",!0)),S+=hg();else if(v==="credits"){E="Credits";let A=!!globalThis.gargantuaFiles,T=document.documentElement.hasAttribute("data-local");S='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>Tidewater WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",S+='<a class="source" href="'+(A?qe("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',S='<div class="downloads">'+(A?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+Pe("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+Pe("download",16)+" Save offline game</a>")+(!A&&!T?'<a download href="Gargantua.zip">'+Pe("download",16)+" Download source</a>":"")+"</div>"+S,S+=oe(Pt("settings","Settings"))}else if(v==="help")E="Flight controls",S="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 Copilot"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([A,T])=>Ae(T,A.split(" ").map(Fe).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+oe(Pt("map","System map",!0),Pt("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(S="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+S);else if(v==="copilot"){if(E="TARS",S='<small id="link">Copilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+Pe("arrow")+"</button></form>"+oe(Pt("talk","Talk"),Pt("hint","Mission brief"),Pt("tour","Scenic tour"))+oe(Pt("map","Set course"),n.linked?Pt("deck","Deck plan"):Pt("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?oe(Pt("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+ar("Humor %","humor",i.humor)+ar("Honesty %","honesty",i.honesty)+oe(Pt("close","Back to flight",!0)),n.surface?.out){let w=n.surface;S="<small>Surface team \xB7 "+(w.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+w.readings+"</p>",S+=w.returning||w.leaving||!w.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":oe(Pt("bot-survey","Survey area",w.order==="survey"),Pt("bot-hold","Hold position",w.order==="hold"))+oe(Pt("bot-follow","Follow me",w.order==="follow"),Pt("bot-call","Call TARS")),S+=oe(Pt("talk","Talk"),Pt("close","Back"))}let A=n0(n),T=Ae("Crew",A.crew)+Ae("Vessel",A.state)+Ae("Aft hatch",A.hatch)+(n.inRanger?Ae("Floor port","Sealed"):"")+Ae("Control",A.controls)+Ae("Engine",A.engine)+Ae("Main / lift",Math.round(A.main*100)+"% / "+Math.round(A.lift*100)+"%")+Ae("Translation jets",Math.round(A.rcs*100)+"%")+Ae("Propellant",A.fuel.toFixed(2)+"%")+Ae("Gear",A.gear)+(A.altitude==null?"":Ae("Altitude",Math.round(A.altitude)+" m")+Ae("Sink rate",A.sink.toFixed(1)+" m/s"))+(Number.isFinite(A.hazard)?Ae("Wave front",A.hazard<=0?"Passing":Sn(A.hazard)):"");if(A.pressure!=null&&(T+=Ae("Water remaining",Math.ceil(A.water*100)+"%")+Ae("Purge pressure",Math.round(A.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let w=n.surface?.phase==="landed";S=A.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?oe(Pt("autopilot","Autopilot off \xB7 Manual control",!0)):oe(Pt("launch","Fly to orbit"),w?"":Pt(n.surface?"icePilot":"land","Guide landing")),S+=oe(Pt("close","Back"))}S+="<hr><small>Sensor readings</small>"+T}else v==="end"?(E="Signal lost",S="<small>Ship time frozen \xB7 "+u(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+oe(Pt("confirm","Return to orbit "+Fe("Space"),!0))):(v==="reset"||v==="dive")&&(E=v==="reset"?"Restart flight?":"Cross the horizon?",S="<p>"+(v==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+oe(Pt("close","Cancel"),v==="reset"?Pt("confirm","Restart",!0):Pt("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+E+'" class="window '+(y?"wide":"")+'"><div class="head"><h2>'+E+"</h2>"+(v==="end"?"":xe("close",Pe("close",21),"Close"))+"</div>"+S+"</section>",v==="settings")for(let A of s.querySelectorAll('[data-do^="profile-"]'))A.setAttribute("aria-pressed",String(A.classList.contains("primary")));v==="map"&&!n.surface&&!n.sol&&p(),v==="copilot"&&xt("command")&&(xt("command").onsubmit=A=>{A.preventDefault(),m(A.target.querySelector("input").value),A.target.reset()})}function p(){let v=[];for(let M of V0(n.pos,n.vel,n.frame)){let E=rt(5.5*Math.sqrt(M.length()),3,49),S=Math.atan2(M.x,M.z)-2.34,y=Math.cos(S)*E,A=Math.sin(S)*E*.76,T=50+y*.891+A*.454,w=50-y*.454+A*.891;v.length||(xt("vessel").setAttribute("cx",T),xt("vessel").setAttribute("cy",w)),v.push((v.length?"L":"M")+T.toFixed(2)+" "+w.toFixed(2))}xt("forecast").setAttribute("d",v.join(" "))}let u=v=>[Math.floor(v/3600),Math.floor(v/60)%60,Math.floor(v)%60].map(M=>("0"+M).slice(-2)).join(":");function d(v){t.say(v),xt("reply")&&(xt("reply").textContent=t.caption)}function m(v){let M=v.toLowerCase(),E=Ye.findIndex(S=>M.includes(S[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(M)&&(E=2),/mann|frozen|ice planet/.test(M)&&(E=3),/edmund/.test(M)&&(E=4),/dock|station|our ship|mother ship|big ship/.test(M)&&(E=1),E<0&&/home|black hole/.test(M)&&(E=0),/land|touch down/.test(M)&&n.arrival>=2&&n.arrival<=4&&(E<0||E===n.arrival)&&!n.auto)x("land");else if(/tour/.test(M))x("tour");else if(E>=0)x("go"+E);else if(/humou?r|honest/.test(M)){let S=/honest/.test(M)?"honesty":"humor",y=parseInt(M.match(/\d+/)?.[0]);isNaN(y)?d(i.honesty<45?"lie":"truth"):(i[S]=rt(y,0,100),d(S),f("copilot"))}else/help|mission/.test(M)?d("help"):/come|here/.test(M)&&n.view===1?x("call"):/hello|hi\b/.test(M)?d("hello"):/stop|cancel/.test(M)?x("cancel"):d("no")}function x(v){if(!(!v||n.dead&&v!=="confirm"&&v!=="retrySurface")&&!(n.eva&&!/^view[123]$/.test(v)&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))&&!((n.fall||n.seal&&v!=="stand"&&!v.startsWith("view")&&v!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(v))){if(v!=="sound"&&l(),v.startsWith("bot-")&&n.surface?.out){Lc(n.surface,v.slice(4)),h();return}if(v.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+v.slice(4))&&(n.warp=+v.slice(4));return}if(v==="foldCourse"||v==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=v==="foldCourse");return}if(v==="resumeCourse"){h(),n.resume();return}if(v==="dropCourse"){n.interrupted=null,h(),n.message("Course cancelled");return}if(v.startsWith("depart")){h(),n.go(i.id,"fly",+v.slice(6));return}if(v==="hideHud"){h(),e.toggleHud();return}if(v==="stayOrbit"){n.entryOffer=0;return}if(v==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(v==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(v==="autopilot"||v==="cancel"){if(n.walk&&!n.assisting)return;if(h(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),zi(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(v==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?f("copilot"):n.surface||n.entry&&n.resumeClimb?x(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():f("map");return}if(v==="engine"){Um(n);return}if(v==="location"&&n.sol&&(v="map"),(v.startsWith("view")||v==="mounts")&&(n.scope=-1),v==="mounts"&&(v="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((v==="view7"||v==="view8")&&n.surface)&&!(n.surface?.out&&v.startsWith("view")&&+v.slice(-1)>3))if(v==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(v==="manualEntry")h(),n.startDescent(!1);else if(v==="manualFlight")zi(n),n.message("Manual flight");else if(v==="launch"&&n.entry)h(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(v==="icePilot"&&n.surface){h();let M=n.surface;M.guided&&M.phase==="down"||M.phase==="up"&&!M.manualLift?zi(n):(M.hold=null,M.free=M.manualLift=!1,M.phase="down",M.guided=!0,M.run=0,M.abortAttitude=M.attitude.clone(),M.local.attitude.copy(M.attitude))}else if(v==="rest")h(),n.sleep();else if(v==="retrySurface"){h(),n.dead=!1;let M=n.surface.entry;n.surface=null,n.updateEnvironment(),Ks(n,M)}else if(v==="land")h(),n.startDescent();else if(v==="flyManual")h(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(v==="bail")h(),n.bail();else if(v==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){h(),qc(n,n.surface.out?"board":"exit");return}if(n.walk&&!eo(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}h(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(v))h(),qc(n,v);else if(n.surface&&(v.startsWith("view")||["tour","dock","deck","station","location"].includes(v)||v.startsWith("go")))h(),v.startsWith("view")?n.surface.out?n.view=+v.slice(-1):n.viewAs(+v.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(v==="close")h();else if(v==="confirm")n.reset(),h();else if(v.startsWith("view"))n.viewAs(+v.slice(-1)),h();else if(v==="prop"||v==="tall")n.propScale=v==="prop",e.refresh=!0,f("settings");else if(v==="sound")t.muted=!t.muted,g();else if(v.startsWith("profile-")){e.profile=v.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let M of s.querySelectorAll('[data-do^="profile-"]'))M.className=M.dataset.do===v?"primary":"action",M.setAttribute("aria-pressed",String(M.dataset.do===v));s.querySelector(".profileNote").textContent=fg[e.profile]}else if(v==="station")i.id=1,f("map");else if(v.startsWith("select"))i.id=+v.slice(-1),f("map");else if(v.startsWith("go")){let M=+v.slice(-1);M!==1?(i.id=M,f("itinerary")):(h(),n.linked?f("deck"):n.go(1))}else if(v==="deck"&&!n.linked)i.id=1,f("map");else if(v==="tour"||v==="fall"||v==="dock"||v==="approach")h(),n.go(v==="dock"||v==="approach"?1:0,v==="fall"?"dive":v);else if(v==="undock"&&n.linked&&!n.auto&&!n.fall){let M=n.walk?1:n.view;n.carrier?n.ranger():(!n.inRanger||n.aboardWalk||n.walk)&&n.resumeSeat(),n.undock(),n.viewAs(M)}else if(v==="transit")h(),n.transit();else if(v.startsWith("scope")&&n.sol)h(),n.scope=v==="scopeOff"?-1:Number(v.slice(5)),n.scope>=0&&n.viewAs(2);else if(v==="solMap")f("map");else if(v==="scan")n.scan||(n.scan=.01);else if(v==="copilot")f("copilot");else if(v==="talk")d(i.honesty<30?"lie":i.humor<33?"calm":"poke"+i.pokes++%25);else if(v==="hint")d("help");else if(v==="call"&&t.ready)n.called=!n.called,d(n.called?"walk":"back"),h();else if(v==="retry")t.retry();else if(v==="full"){let M=document.documentElement,E=!!(document.fullscreenElement||document.webkitFullscreenElement),S=E?document.exitFullscreen||document.webkitExitFullscreen:M.requestFullscreen||M.webkitRequestFullscreen,y=/iPhone|iPod/.test(navigator.userAgent),A=()=>{h(),n.message(y?"Full screen on iPhone \xB7 Share, Add to Home Screen, then open Gargantua from there":"This browser blocks fullscreen \xB7 Open the game in its own tab",y?9:5)};S?Promise.resolve(S.call(E?document:M,E?void 0:{navigationUI:"hide"})).catch(A):A()}else v!=="stand"&&v!=="call"&&f(v)}}let g=()=>{let v=document.querySelector("[data-do=sound]"),M=t.muted;v.getAttribute("aria-pressed")!==String(!M)&&(v.setAttribute("aria-pressed",String(!M)),v.innerHTML=Pe(M?"mute":"sound",18)+"<span>Sound \xB7 "+(M?"Off":"On")+"</span>"+Fe("M"))};s.addEventListener("input",v=>{let M=v.target.dataset.slide;if(!M)return;let E=+v.target.value;xt(M+"-val").textContent=E,(M==="volume"||M==="music")&&(t[M]=E/100,t.muted=!1,g()),M==="spin"&&(n.spin=E,e.refresh=!0,xt("event")&&(xt("event").textContent=De(E).toFixed(3),xt("isco").textContent=$e(E).toFixed(3))),M==="sense"&&(e.sense=E),(M==="humor"||M==="honesty")&&(i[M]=E)}),s.addEventListener("change",v=>{["humor","honesty"].includes(v.target.dataset.slide)&&d(v.target.dataset.slide)}),document.addEventListener("click",v=>{let M=v.target.closest("button[data-do]");M&&x(M.dataset.do),v.target===s&&i.panel!=="end"&&h()});function _(){xt("engine")&&xt("engine").textContent!==e.backend()&&(xt("engine").textContent=e.backend()),xt("link")&&(xt("link").textContent=t.failed?"Audio unavailable":t.ready?"Copilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&xt("link").insertAdjacentHTML("afterend",Pt("retry","Retry")))}return{state:i,show:f,close:h,act:x,poll:_,syncSound:g,collapse:l}}var If={hello:["Ranger flight computer online. Tars reporting.",[.25,2.9731],[.25,2.9731]],ready:["Tars here. What do you need?",[3.4731,1.5813],[3.4731,1.5813]],start:["All systems nominal. We have a stable orbit.",[5.3044,2.7357],[5.3044,2.7357]],tour:["Taking the scenic route. I'll keep the disk in view.",[8.2902,2.9497],[8.2902,2.9497]],cancel:["You have the controls.",[11.4898,1.5977],[11.4898,1.5977]],auto:["Course plotted. I'll handle the approach.",[13.3375,2.3415],[13.3375,2.3415]],station:["I have the Ranger. Approaching Endurance. Matching spin for docking.",[15.929,3.8056],[15.929,3.8056]],dock:["Contact. Hard seal confirmed. Refueling now.",[19.9847,3.0292],[19.9847,3.0292]],undock:["Clamps released. Moving clear.",[23.2638,1.9784],[23.2638,1.9784]],fast:["Closing too fast. Reverse thrust.",[25.4922,2.4206],[25.4922,2.4206]],align:["Correct your alignment before moving in.",[28.1628,2.3862],[28.1628,2.3862]],spin:["Match your roll to the station.",[30.7991,2.1087],[30.7991,2.1087]],fail:["Contact outside tolerance. Backing off for another attempt.",[33.1578,3.6712],[33.1578,3.6712]],water:["Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",[37.079,3.0381],[37.079,3.0381]],ice:["Mann\u2019s planet. Ice crystals suspended above the cloud deck.",[40.3671,3.5396],[40.3671,3.5396]],rock:["Terra Nova. Interesting mineral signatures on the sunlit side.",[44.1567,3.7596],[44.1567,3.7596]],gate:["The passage is stable. Saturn is visible on the other side.",[48.1663,3.6518],[48.1663,3.6518]],home:["Returning to our initial orbit.",[52.0681,1.979],[52.0681,1.979]],endtour:["Circuit complete. Holding position.",[54.2971,2.1852],[54.2971,2.1852]],first:["Light from the far side of the disk bends over both poles.",[56.7323,3.2775],[56.7323,3.2775]],second:["That bright edge is made of photons that nearly stayed in orbit.",[60.2599,3.5348],[60.2599,3.5348]],third:["The blue side of the disk is rotating toward us.",[64.0447,2.7967],[64.0447,2.7967]],fourth:["Our clock is falling behind the one we left at home.",[67.0915,2.9021],[67.0915,2.9021]],fifth:["Change the spin and watch the inner edge of the disk move.",[70.2435,3.1928],[70.2435,3.1928]],warn:["We're approaching the event horizon. I recommend turning back.",[73.6863,3.4073],[73.6863,3.4073]],fall:["Horizon crossed. No outward trajectory remains.",[77.3436,3.336],[77.3436,3.336]],stress:["Tidal forces beyond design limits.",[80.9296,2.5083],[80.9296,2.5083]],fuel:["Fuel reserves low. We can refuel at Endurance.",[83.6879,3.1516],[83.6879,3.1516]],empty:["Propellant depleted. Reserve power is available for automatic flight.",[87.0895,4.1621],[87.0895,4.1621]],observe:["Spectral scan complete. Data stored.",[91.5016,2.5862],[91.5016,2.5862]],done:["All surveys complete. Return to Endurance to deliver the data.",[94.3378,4.0165],[94.3378,4.0165]],win:["Data transferred. Mission accomplished. Excellent flying, Commander.",[98.6043,4.0423],[98.6043,4.0423]],arrive:["Course complete. You have the ship.",[102.8965,2.0209],[102.8965,2.0209]],honesty:["Honesty setting updated.",[105.1674,1.9941],[105.1674,1.9941]],humor:["Humor setting updated.",[107.4115,1.7841],[107.4115,1.7841]],walk:["On my way.",[109.4456,.9675],[109.4456,.9675]],back:["Returning to my post.",[110.6632,1.5775],[110.6632,1.5775]],ok:["Understood.",[112.4907,1.0046],[112.4907,1.0046]],no:["I can take us to any marked destination. Choose one on the chart.",[113.7452,3.7514],[113.7452,3.7514]],truth:["Survival is likely. I'd prefer to keep it that way.",[117.7466,3.2627],[117.7466,3.2627]],lie:["Your piloting is impeccable. You did lower my honesty setting.",[121.2593,3.816],[121.2593,3.816]],calm:["Telemetry steady. I'm monitoring the flight path.",[125.3252,2.845],[125.3252,2.845]],help:["Visit the four survey sites, scan each one, then dock at Endurance.",[128.4202,4.0217],[128.4202,4.0217]],pilot:["Use the chart to select a course. Any flight input returns control to you.",[132.692,4.6298],[132.692,4.6298]],guide:["To dock, keep the port centered. Approach slowly and match the station's spin.",[137.5718,4.3788],[137.5718,4.3788]],pass:["Transit complete. Welcome to the outer Solar System.",[142.2007,3.3445],[142.2007,3.3445]],return:["We're back in the black hole system.",[145.7952,2.0976],[145.7952,2.0976]],board:["Welcome aboard Endurance. Command is straight ahead.",[148.1428,3.0001],[148.1428,3.0001]],helm:["Endurance flight controls are yours. The Ranger is secured.",[151.3929,3.6028],[151.3929,3.6028]],boardback:["Ranger systems online. Ready to separate.",[155.2457,2.6815],[155.2457,2.6815]],stop:["Holding relative velocity at zero.",[158.1772,2.5062],[158.1772,2.5062]],poke0:["Yes, I'm still here.",[160.9334,1.5405],[160.9334,1.5405]],poke1:["We have a whole universe to explore. And you picked me.",[162.7238,2.9947],[162.7238,2.9947]],poke2:["My warranty does cover repeated interruptions.",[165.9685,2.8708],[165.9685,2.8708]],poke3:["That's my good side. They're all my good side.",[169.0893,2.469],[169.0893,2.469]],poke4:["Please don't mistake silence for a malfunction.",[171.8082,2.6449],[171.8082,2.6449]],poke5:["I'm running a diagnostic on your attention span.",[174.7032,3.0187],[174.7032,3.0187]],poke6:["I can feel that. Technically.",[177.9719,1.9986],[177.9719,1.9986]],poke7:["Still traveling faster than your average commuter.",[180.2205,2.8962],[180.2205,2.8962]],poke8:["I'm busy counting stars. Now I have to start over.",[183.3667,3.0938],[183.3667,3.0938]],poke9:["My sensors indicate a high probability of another question.",[186.7105,3.7239],[186.7105,3.7239]],poke10:["Gravity is doing most of the work. We should thank it.",[190.6843,2.949],[190.6843,2.949]],poke11:["There's coffee in the galley. Theoretically.",[193.8834,2.432],[193.8834,2.432]],poke12:["Is this a systems check, or are we bonding?",[196.5654,2.8431],[196.5654,2.8431]],poke13:["I voted for a window seat.",[199.6585,1.9977],[199.6585,1.9977]],poke14:["The universe is expanding. Our fuel tank isn't.",[201.9062,2.8694],[201.9062,2.8694]],poke15:["That button seems to be working.",[205.0255,2.0276],[205.0255,2.0276]],poke16:["For the record, I suggested a quieter orbit.",[207.3031,2.6558],[207.3031,2.6558]],poke17:["I'm not asleep. I'm conserving wit.",[210.2089,2.1674],[210.2089,2.1674]],poke18:["There are no traffic reports. That's probably good.",[212.6263,2.7666],[212.6263,2.7666]],poke19:["I could tell you a time dilation joke. It takes years.",[215.6429,3.0551],[215.6429,3.0551]],poke20:["Mission control will get back to you. Eventually.",[218.948,2.8957],[218.948,2.8957]],poke21:["No new messages. Space is like that.",[222.0937,2.3163],[222.0937,2.3163]],poke22:["I have an excellent view of the back of your chair.",[224.6601,2.5917],[224.6601,2.5917]],poke23:["Your pulse is up. So is my workload.",[227.5018,2.3838],[227.5018,2.3838]],poke24:["I think we're getting to know each other.",[230.1356,2.0561],[230.1356,2.0561]],down:["Approach locked. Landing gear down. Stay with me.",[232.4417,2.9442],[232.4417,2.9442]],wet:["We have water contact. Keep an eye on that horizon.",[235.6359,3.2942],[235.6359,3.2942]],ground:["Touchdown confirmed. Suit seals are green.",[239.1802,2.7593],[239.1802,2.7593]],exit:["I have your back. The amber signal marks the sensor. Stay close.",[242.1895,3.6838],[242.1895,3.6838]],sample:["Data recovered. Let\u2019s get back to the Ranger.",[246.1232,2.7014],[246.1232,2.7014]],wave:["That ridge is moving. We have an incoming wave.",[249.0746,2.6961],[249.0746,2.6961]],backnow:["Get back to the ship. Now!",[252.0207,2.1669],[252.0207,2.1669]],launch:["Launching. Hold on.",[254.4376,1.506],[254.4376,1.506]],seal:["Hatch sealed. Ready for engine start.",[256.1936,2.2003],[256.1936,2.2003]],missed:["Brace for impact!",[258.6439,1.2407],[258.6439,1.2407]],transfer:["Transfer burn started. I will wake you on approach.",[260.1345,2.9953],[260.1345,2.9953]],icewarn:["Whiteout approaching. Get inside before the temperature drops.",[263.3799,3.5125],[263.3799,3.5125]],dustwarn:["Dust front inbound. Shelter in the ship.",[267.1424,2.4889],[267.1424,2.4889]],stay:["Stay close to the aft hatch.",[269.8813,1.9256],[269.8813,1.9256]],hotentry:["Descent rate high. Brake now.",[272.0569,2.0682],[272.0569,2.0682]],lowentry:["Below approach speed. Ease off the brakes.",[274.3751,2.4743],[274.3751,2.4743]],steep:["Nose too low. Pitch up toward the entry band.",[277.0994,2.6884],[277.0994,2.6884]],shallow:["Too shallow. Lower the nose toward the entry band.",[280.0378,3.1498],[280.0378,3.1498]],icepath:["Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",[283.4377,3.2088],[283.4377,3.2088]],vtol:["I have the climb. Taking us to orbit.",[286.8964,2.3461],[286.8964,2.3461]]};var UM={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function pg(n,t=UM){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let a=n.createDynamicsCompressor();a.threshold.value=t.comp.threshold,a.knee.value=t.comp.knee,a.ratio.value=t.comp.ratio,a.attack.value=t.comp.attack,a.release.value=t.comp.release;let o=n.createGain();return o.gain.value=t.makeup,r.connect(a),a.connect(o),{input:e,output:o}}function mg(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,a,o,c,l,h=0,f=!1,p=0,u,d,m,x,g,_,v,M,E=0,S=0,y,A,T,w=0,b=new Uint8Array(256);async function C(){n.failed=!1;for(let j of["webm","m4a"])try{let at=await fetch(qe("tars."+j));if(!at.ok)continue;a=await t.decodeAudioData(await at.arrayBuffer()),n.ready=!0,u&&performance.now()<h&&n.say(u,k);return}catch{}n.failed=!0}function I(j=0,at=e){let ft=t.createGain();return ft.gain.value=j,ft.connect(at),ft}function L(j,at,ft="sine"){let zt=t.createOscillator();return zt.frequency.value=j,zt.type=ft,zt.connect(at),zt.start(),zt}function N(j,at,ft,zt){let X=t.createBiquadFilter();return X.type=ft,X.frequency.value=j,X.Q.value=at,X.connect(zt),X}function D(j,at,ft,zt){let X=t.createBuffer(1,t.sampleRate*3,t.sampleRate),F=X.getChannelData(0);for(let W=0;W<F.length;W++)F[W]=Math.random()*2-1;let P=t.createBufferSource();P.buffer=X,P.loop=!0,P.connect(N(at,ft,j,zt)),P.start()}function R(){let j=window.AudioContext||window.webkitAudioContext;if(!j||f)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new j,f=!0,e=I(n.muted?0:n.volume,t.destination),i=I(.036),s=I(.001),r=I(n.music),L(47,i),L(48.4,i),L(83.2,I(.008)),D("lowpass",150,.7,s),L(35,I(.22,s)),d=I(0),m=I(0),x=I(0),g=I(0),_=I(0),v=I(0),D("bandpass",485,.8,d),D("lowpass",118,.7,x),D("bandpass",2170,.52,m),D("bandpass",1030,1.9,_),L(48,v),L(49.2,v),L(69,g),L(61,g),M=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let at=M.getChannelData(0);for(let zt=0;zt<at.length;zt++)at[zt]=Math.random()*2-1;c=t.createAnalyser(),c.fftSize=256,l=t.createStereoPanner(),c.connect(l);let ft=pg(t);l.connect(ft.input),ft.output.connect(e),C(),Dt()}n.unlock=()=>{R(),t&&t.state!=="running"&&t.resume().catch(()=>{}),H&&!$&&H.el.paused&&H.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.ready||C()},n.pause=j=>{t&&($=!!j,j?(t.suspend(),H?.el.pause()):(t.resume(),H?.el.play().catch(()=>{})))};let k=!1;n.say=(j,at=!1)=>{if(k=at,!If[j])return;let ft=If[j],zt=ft[1+p++%2];h=performance.now()+Math.max(2400,(zt[1]+.5)*1e3),n.caption=ft[0],u=j,n.ready&&(o&&o.stop(),o=t.createBufferSource(),o.buffer=a,o.connect(c),o.start(0,zt[0],zt[1]),(j==="dock"||j==="win")&&n.clunk())},n.clunk=(j=0)=>{if(!t)return;let at=t.createStereoPanner();at.pan.value=j,at.connect(e);let ft=I(.22,at),zt=t.currentTime;for(let X of[73,129,310,978]){let F=L(X,ft,X===73?"triangle":"sine");F.frequency.exponentialRampToValueAtTime(X*.43,zt+.22),F.stop(zt+.31)}ft.gain.exponentialRampToValueAtTime(1e-4,zt+.28)};function O(j,at,ft,zt=0){let X=t.currentTime,F=t.createStereoPanner();F.pan.value=zt,F.connect(e);let P=I(1e-4,F),W=t.createBufferSource();W.buffer=M;let Q=N(j,.85,"lowpass",P);Q.frequency.exponentialRampToValueAtTime(j*.18,X+ft),W.connect(Q),W.start(X,Math.random()*.32),W.stop(X+ft),P.gain.exponentialRampToValueAtTime(at,X+.021),P.gain.exponentialRampToValueAtTime(1e-4,X+ft)}let z,J,ut;function It(j,at){y!==j&&(y=j,T=A=!1,E=S=0);let ft=j?.out,zt=j?.id===2,X=j?j.wind:0,F=j?.impact||0,P=j?(ft?1:.45)*Math.exp(-F*1.35):0,W=.79+.08*Math.sin(at*.53)+.13*Math.sin(at*1.92);function Q(it,K){it.gain.setTargetAtTime(K,at,.092)}if(Q(d,P*(.073+.45*X)*W),Q(x,P*(.29+1.24*X**2+Math.min(j?.h||0,110)*.003)),Q(m,P*(zt?.044+.037*Math.sin(at*1.3)+X*.22:.007+X*.065)),Q(v,P*(.008+.063*X**2)),Q(_,ft?.046*Math.pow(.5+.5*Math.sin(at*(2+X*2)),2):0),!(!j||F>=3)){if(j.pulses&&j.lastPulse!==j.pulses){j.lastPulse=j.pulses;for(let it of[-.6,.6])O(5360,.55,.18+.57*j.vent,it);O(230,.67,.22)}if(j.attempts&&j.lastIgnition!==j.attempts&&(j.lastIgnition=j.attempts,O(1800,.6,.16),O(177,.49,.42)),ut!==j.flood&&(ut=j.flood,j.flood==="riding"&&(O(139,.91,2.4),O(2480,.36,1.7)),j.flood==="draining"&&(O(218,.86,.27),O(720,.55,2)),j.flood==="starting"&&(O(164,1,1.86),O(690,.64,1))),j.touch>=0&&!A&&(A=!0,O(157,.98,1.3),O(zt?2400:860,.44,1.53)),j.landEvent&&ft&&(j.landEvent=0,O(zt?2400:440,.62,.36),O(165,.72,.24)),j.pace>E&&ft&&!j.jumpHeight&&j.move>.1&&(E=j.pace+.91,O(j.inPassage?1090:zt?3540:j.id===3?2150:1380,.29,j.inPassage?.16:zt?.52:.29,Math.sin(j.pace*3)*.4),O(216,.69,.32)),j.left>0&&j.left<40&&at>S&&!F&&j.h<58){S=at+.4+Math.max(0,j.left)*.012;for(let it of[at,at+.124])g.gain.setValueAtTime(.001,it),g.gain.linearRampToValueAtTime(.089,it+.025),g.gain.exponentialRampToValueAtTime(1e-4,it+.12);if(j.left<16){let it=I(1e-4),K=L(874,it);it.gain.linearRampToValueAtTime(.043,at+.009),it.gain.exponentialRampToValueAtTime(1e-4,at+.145),K.stop(at+.16)}}F&&!T&&(T=!0,O(3500,.8,.82),O(290,2.1,1.59))}}let Vt=[],st=[],H,$=!1,nt=0,lt=0,dt=2;function Ct(){return st.length||(st=Vt.map((j,at)=>at).sort(()=>Math.random()-.5)),Vt[st.pop()]}function Et(j,at,ft){j.gain.cancelScheduledValues(ft),j.gain.setValueAtTime(j.gain.value,ft),j.gain.linearRampToValueAtTime(at,ft+dt)}function B(){if(!Vt.length||!t)return;let j=new Audio,at=j.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";j.preload="auto",j.src=qe("music/"+Ct().file+"."+at);let ft=I(0,r),zt=t.createMediaElementSource(j),X=H,F=t.currentTime;zt.connect(ft),H={el:j,g:ft,src:zt},j.onplaying=()=>{nt=0};let P=H;j.onerror=()=>{Zt(P),++nt<=Vt.length*2&&setTimeout(B,600)},j.onended=()=>Zt(P),$||j.play().catch(()=>{}),Et(ft,1,F),X&&(Et(X.g,0,F),setTimeout(()=>Zt(X),dt*1e3+200)),lt=0}function Zt(j){if(!(!j||j.dead)){j.dead=!0,j.el.pause(),j.el.removeAttribute("src"),j.el.load();try{j.src.disconnect(),j.g.disconnect()}catch{}}}async function Dt(){try{let j=await fetch(qe("music/tracks.json"));if(!j.ok)return;let at=await j.json();Vt=at.tracks||[],n.musicCredit=at.credit||"",B()}catch{}}function Ot(){if(!H||$||H.dead)return;let j=H.el;j.paused&&!j.ended&&j.readyState>0&&j.play().catch(()=>{}),j.duration>dt*3&&j.currentTime>j.duration-dt&&!lt&&(lt=1,B())}let bt=null;return n.update=(j,at=0)=>{if(k&&u&&!kc(j,u)&&(u=null,h=0,n.caption="",o&&(o.stop(),o=null)),performance.now()>h&&(n.caption=""),!t)return;let ft=t.currentTime,zt=j.damage?.at(-1);zt&&zt!==bt&&j.t-zt.t<1&&(bt=zt,O(122,1.6,.65),O(806,.48,.19),j.eva&&O(2040,.7,1.4)),It(j.surface,ft),z!==j.engine&&(z=j.engine,z==="start"&&(O(580,.19,1.56),O(98,.49,2.8)),z==="stop"&&(O(176,.22,1.38),O(1400,.071,1.1)));let X=j.surface?.hatch,F=X>0&&X<1?1:X===1?2:0;if(F!==J&&j.surface?.out&&(O(F===1?580:142,.29,F===1?1.84:.44),n.clunk(.23)),J=F,j.entry){let W=j.entry.heat;d.gain.setTargetAtTime(W*.43,ft,.15),x.gain.setTargetAtTime(W*.66,ft,.13),v.gain.setTargetAtTime(W*.044,ft,.1)}let P=j.seal?1+Math.min(6,Math.floor(j.seal*2))+(j.seal>=6?1:0)+(j.seal>=8?1:0):0;P!==w&&P&&(P===9?O(2350,.12,1.5):(O(P===8?125:480,.34,.3),n.clunk(P%2?.42:-.42))),w=P,e.gain.setTargetAtTime(n.muted?0:n.volume,ft,.04),s.gain.setTargetAtTime(j.view===1||j.surface?j.spool*.011+Math.max(Math.abs(j.thrust),j.liftPower)*.64:0,ft,.15),r.gain.setTargetAtTime((j.surface?.impact?0:j.surface?.32:1)*n.music*(n.caption?.45:1),ft,.19),l.pan.setTargetAtTime(rt(at,-1,1)*.68,ft,.06),c.getByteTimeDomainData(b),n.level=b.reduce((W,Q)=>W+Math.abs(Q-128),0)/2304,Ot()},n}function kM(){xt("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",xt("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+qe("orbit.webp")+") center/cover"}function zM(){let n=xt("space"),t;try{t=Sm(n)}catch(X){return console.error(X),kM()}let{scene:e,camera:i}=t,s=mg(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},a=new Jc(X=>{kc(a,X)&&s.say(X,!0)});K0();let o=dg(a,s,r),c=new es(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=yl;let l=new ts(10479100,0,2.1,2),h=new ts(16770758,0,4.1,2);e.add(l,h);let f=new es(12177385,.82);f.position.set(1,2,5),e.add(f),e.add(new Cs(13162480,5327684,1.34)),o.syncSound();let p=Dm(e),u=sg(),d=Pm(e),m=Ec(e),x=cg(e),g=lg(e,u),_=og(e,u);new URLSearchParams(location.search).has("debug")&&(globalThis.__game={g:a,camera:i,model:d,station:m,sound:s,view:t}),d.loaded.catch(X=>{console.error(X);let F=xt("boot");F&&(F.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let v=new ie(new bn(1,96,64),new an({color:0,side:ze}));v.renderOrder=-100,v.material.colorWrite=!1,e.add(v);let M=new he,E=new jt(0),S=!1,y=null,A=0,T=Y(-4.3,5.6,-8.1),w=[Y(0,1,0).cross(T).normalize()];w.push(T.clone().normalize().cross(w[0]));function b(){if(a.entry||a.surface||a.fall||a.crossing||a.eva||!d.ready())return .025;if(!A){let F=new Rn().setFromObject(d.ship).getBoundingSphere(new Pn);A=F.radius+F.center.distanceTo(d.ship.position)}let X=i.position.distanceTo(d.ship.position)-A;if(m.visible){let F=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());X=Math.min(X,Math.hypot(Math.max(Math.hypot(F.x,F.y)-36,0),Math.max(Math.abs(F.z)-8,0)))}return rt(X*.5,.025,2)}let C=new Set,I=new Map,L=0,N=0,D=0,R=!1,k=Fm(a,It,()=>Vt("KeyL")),O=X=>Number(C.has(X)||k.down(X));function z(){k.reset(),J=-1/0,C.clear(),I.clear(),L=N=D=0,document.querySelectorAll(".held").forEach(X=>X.classList.remove("held"))}let J=-1/0,ut=!1;function It(){if(!a.surface&&!a.entry)return!1;let X=performance.now();return X-J<=390?(J=-1/0,ut?((a.surface||a.entry).hold=null,a.message("Altitude hold off",1.6)):i0(a),!0):(ut=(a.surface||a.entry).hold!=null,J=X,!1)}function Vt(X){if(a.dead){X==="Space"&&o.act("confirm");return}if(X==="Escape"){if(o.collapse(!0))return;o.state.panel?o.close():R?st():o.show("pause");return}if(X==="KeyM"){o.act("sound");return}if(o.state.panel){({KeyG:"map",KeyE:"copilot",KeyP:"pause",Slash:"help"})[X]===o.state.panel&&o.close();return}if(X==="Space"&&!a.aboardWalk&&(a.entry||a.surface&&!a.surface.out)&&It())return!0;if(X==="KeyH"&&st(),X==="KeyV"&&lt(),X==="KeyI"&&o.act("engine"),X==="KeyT"&&o.act("autopilot"),X==="KeyL"&&o.act("gear"),X==="KeyX"&&(a.entry||a.assisting||a.surface&&a.surface.phase!=="landed")){o.act("autopilot");return}if(X==="KeyB"&&(a.entry||a.surface))return;if(X==="KeyX"&&a.offerEntry&&a.inRanger&&!a.aboardWalk){o.act("land");return}if(X==="KeyX"&&a.carrier&&!xt("seatPrompt").hidden){o.act("stand");return}X==="KeyX"&&Array.from(xt("actions").querySelectorAll("button")).find(P=>P.querySelector("kbd")?.textContent==="X")?.click(),X==="KeyQ"&&xt("actions").querySelector('[data-do="scan"]')?.click(),X==="KeyC"&&o.act("view"+(a.view%(a.surface?.out||a.eva?3:a.surface?6:8)+1));let F={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"copilot",KeyB:"deck",KeyG:"map",Slash:"help"}[X];F&&o.act(F)}function st(){o.collapse(),R=!R,xt("hud").hidden=R,xt("showHud").hidden=!R,R&&k.reset()}xt("showHud").onclick=st,r.toggleHud=st,addEventListener("keydown",X=>{if(!(X.target.matches("input")&&X.code!=="Escape")&&!(X.altKey||X.ctrlKey||X.metaKey)&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(X.code)&&X.preventDefault(),s.unlock(),o.syncSound(),!X.repeat)){if(X.code.startsWith("Shift")&&a.view===3){let F=performance.now();a.freeGear=F-(a.shiftAt||0)<350?Math.min((a.freeGear||1)+1,4):a.freeGear||1,a.shiftAt=F,a.freeGear>1&&a.message("Free cam boost \xD7 "+10**(a.freeGear-1),1.5)}Vt(X.code)||o.state.panel||C.add(X.code)}}),addEventListener("keyup",X=>C.delete(X.code)),addEventListener("blur",z),addEventListener("orientationchange",z),document.addEventListener("visibilitychange",()=>{z(),document.hidden?s.pause(!0):s.pause(!1)});for(let X of["pointerdown","pointerup","touchend","click"])addEventListener(X,()=>{s.unlock(),s.initialized||(o.syncSound(),s.initialized=!0)},{capture:!0});function H(){let[X,F]=I.values();return Math.hypot(X.x-F.x,X.y-F.y)}n.oncontextmenu=X=>X.preventDefault();let $=null,nt=f0(a,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:R,panel:o.state.panel,id:o.state.id,humor:o.state.humor,honesty:o.state.honesty}),write:X=>{["economy","adaptive","ultra"].includes(X.profile)&&(r.profile=X.profile,t.profile(X.profile)),X.sense!=null&&(r.sense=X.sense);for(let F of["volume","music","muted"])X[F]!=null&&(s[F]=X[F]);for(let F of["id","humor","honesty"])X[F]!=null&&(o.state[F]=X[F]);o.syncSound(),X.hide&&st(),X.panel&&["damage","settings","credits","pause","map","help","copilot","mounts","deck","end"].includes(X.panel)&&o.show(X.panel)}});function lt(){a.view===1&&!a.walk&&($={yaw:0,pitch:0})}n.ondblclick=lt,xt("centerHead").onclick=lt,n.onpointerdown=X=>{if(o.state.panel){o.close();return}n.setPointerCapture(X.pointerId),I.set(X.pointerId,{x:X.clientX,y:X.clientY,origin:[X.clientX,X.clientY],look:X.button===2,t:performance.now()}),I.size===2&&(D=H())},n.onpointermove=X=>{let F=I.get(X.pointerId);if(!F)return;let P=X.clientX-F.x,W=X.clientY-F.y;if(F.x=X.clientX,F.y=X.clientY,a.sol&&a.scope>=0){a.scopeTurn=(a.scopeTurn||0)-P/850;return}if(I.size===1)if(a.view===1&&!a.walk){let Q=.0046*r.sense/100;$??={yaw:a.yaw,pitch:a.pitch},$.yaw=rt($.yaw-P*Q,-2.14,2.14),$.pitch=rt($.pitch-W*Q,-1.23,1.31)}else L+=P,N+=W},n.onpointerup=X=>{let F=I.get(X.pointerId);if(!F||!a.inRanger||a.view!==1||!a.walk||performance.now()-F.t>290)return;let P=new Fa;P.setFromCamera(new Yt(F.x/innerWidth*2-1,-F.y/innerHeight*2+1),i),P.intersectObject(g.bot,!0).length&&o.act("copilot")},n.onlostpointercapture=X=>{I.delete(X.pointerId),I.size<2&&(D=0)};function dt(X){let F=k.axes(),P=O("KeyW")-O("KeyS"),W=O("KeyD")-O("KeyA");I.size===2&&!k.enabled.matches&&(P=rt((H()-D)/64,-1,1));let Q=a.walk||a.view===3?1.6:1,it=O("ArrowUp")-O("ArrowDown"),K=O("ArrowLeft")-O("ArrowRight");F&&(P=rt(P+F.drive,-1,1),W=rt(W+F.side,-1,1),it+=F.x,K+=F.y);let Lt=a.view===1&&!a.walk;if(!Lt)$=null;else if($){let _t=1-Math.exp(-13*X);a.yaw+=($.yaw-a.yaw)*_t,a.pitch+=($.pitch-a.pitch)*_t,Math.hypot(a.yaw-$.yaw,a.pitch-$.pitch)<15e-5&&(a.yaw=$.yaw,a.pitch=$.pitch,$=null)}if(I.size===1&&!a.walk&&a.view!==3&&!Lt){let _t=I.values().next().value,Ft=r.sense*.01;_t.origin||(_t.origin=[_t.x,_t.y]),it-=rt((_t.y-_t.origin[1])*Ft/72,-1,1),K-=rt((_t.x-_t.origin[0])*Ft/72,-1,1)}if((Lt||a.walk||a.view===3)&&(L||N)){let _t=.0038*r.sense/100;if((a.surface||a.entry)&&a.view===3){let Ft=a.surface||a;Ft.orbitYaw-=L*_t,Ft.orbitPitch=rt(Ft.orbitPitch+N*_t,-1.25,1.35)}else a.walk?(a.yaw-=L*_t,a.pitch=rt(a.pitch-N*_t,-1.23,1.23)):a.freeQ.multiply(je(-N*_t,-L*_t,0))}L=N=0;let ct=(a.surface&&!a.surface.out||a.entry||a.liftAxis)&&!a.walk&&!a.aboardWalk;return{vtol:!!ct&&!!O("Space"),precision:O("KeyZ")||F?.precision,strafe:rt(O("KeyK")-O("KeyJ")+(F?.strafe||0),-1,1),lift:rt(O("KeyU")-O("KeyN")+(F?.lift||0),-1,1),x:rt(it,-1,1)*Q,y:rt(K,-1,1)*Q,z:a.view===3?0:-W,drive:P,boost:O("ShiftLeft")||O("ShiftRight"),brake:O(ct?"KeyB":"Space"),side:W}}let Ct=h0(),Et=-.058,B,Zt=!1;function Dt(X){B??=M0(t,d,g,Ct),B.prepare(X)}function Ot(X){if(a.surface){d.ready()&&xt("boot")&&xt("boot").remove(),t.surfaceSize(!0),Zt||(Dt(a.surface.id),Zt=!0,t.suspend(),_.release(a),e.remove(m),m.traverse(Ut=>{Ut.geometry?.dispose(),Ut.isSprite&&Ut.material.dispose()}),m=null),!m&&a.surface.phase==="up"&&a.surface.h>600&&(m=Ec(e)),(a.view===1||a.surface.out)&&u.update(a),B(a,s,X),Af(a,i,s);return}Zt&&(Zt=!1,t.surfaceSize(!1),B.release()),m||(m=Ec(e)),a.entry&&!a.entry.departing&&a.entry.alt<5100?Dt(a.entry.id):B&&(!a.entry||a.entry.alt>6800)&&B.release();let F=1+Math.pow(a.fall/8,2.4)*7,P=1/Math.sqrt(F);m.scale.set(P,P,F),d.ship.scale.set(P,P,F),m.userData.actuate(a),d.ship.position.copy(a.pos).multiplyScalar($t),d.ship.quaternion.copy(a.q),d.ship.visible=a.view!==1,m.visible=(a.sol===a.stationSol||a.carrier)&&!(a.view===1&&a.linked),m.position.copy(a.body[1]).multiplyScalar($t),m.quaternion.copy(a.stationQ),(a.carrier||a.docked)&&(a.carrier&&m.position.copy(a.pos).multiplyScalar($t),d.ship.position.copy(m.position).add(Y(0,0,15*F).applyQuaternion(a.mount)),d.ship.quaternion.copy(a.stationQ).multiply(je(0,Math.PI,0))),g.update(a,s,X);let W=a.view===3;W&&!a.fromCam&&y&&!a.surface&&!a.entry&&a.freePos.add(d.ship.position).sub(y),y=(y||Y()).copy(d.ship.position),W&&a.fromCam&&(!a.surface&&!a.entry?(a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)):a.freeMoved=!0,a.fromCam=!1),i.quaternion.copy(a.q);let Q=Math.max(1,.74/i.aspect);if((!a.carrier||a.view!==2)&&(S=!1),a.view===8)c0(i,d.ship);else if(a.view===7)l0(i,a,m,d.ship);else if(a.view>=4)zc(i,a,a.carrier?m:d.ship);else if(a.view===2){let Ut=(k.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(a.t*.5)*.077-3.1*a.liftPower;if(a.carrier){S||(M.copy(a.q),S=!0);let G=Y(0,0,-1).applyQuaternion(M),pt=Y(0,0,-1).applyQuaternion(a.q);M.premultiply(new he().setFromUnitVectors(G,pt)).normalize(),i.quaternion.copy(M).multiply(je(-.08*a.fall,.081*a.fall,0)),i.position.copy(Y(0,10*Q,(106+a.fall*6)*Q).applyQuaternion(i.quaternion)).add(m.position)}else if(a.fall)i.quaternion.multiply(je(-.11-.032*a.fall,.14+.102*a.fall,0)),i.position.copy(Y(0,0,(34+a.fall*8)*Q).applyQuaternion(i.quaternion)).add(d.ship.position);else{let G=Y(0,0,-1).applyQuaternion(a.q).dot(a.dockAxis),yt=(!a.entry&&!a.manualEntry&&a.sol===a.stationSol?a.auto?.legs?kt.smoothstep(190-a.range,0,70):kt.smoothstep(125-a.range,0,52):0)*(a.auto?.legs||a.docked?1:kt.smoothstep(G,-.6,.7)),Rt=kt.smoothstep(54-a.range,0,37)*yt;if(i.quaternion.slerp(a.mount,yt),i.position.copy(Y(0,Ut*Q,31.2).applyQuaternion(i.quaternion)).add(d.ship.position),Rt){let ht=kt.smoothstep(18-a.range,0,2.4)*(a.docked?1-kt.smoothstep(a.t-a.securedAt,1,7):1);i.quaternion.multiply(je(-.18*Rt,(-1.03-.36*ht)*Rt,0)),i.position.copy(Y(0,Ut*Q*(1-Rt),(31.2-26.2*ht)*Q).applyQuaternion(i.quaternion)).add(d.ship.position).addScaledVector(a.dockAxis,-(6+2.98*ht)*Rt)}}}else if(W&&a.entry){let Ut=Y(0,0,26).applyEuler(new le(-a.orbitPitch,a.orbitYaw,0,"YXZ")).applyQuaternion(a.q);i.position.copy(d.ship.position).add(Ut),i.quaternion.setFromRotationMatrix(new qt().lookAt(Ut,Y(),Y(0,1,0).applyQuaternion(a.q))),a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)}else if(W){i.position.copy(a.freePos),i.quaternion.copy(a.freeQ);let Ut=i.position.clone().sub(d.ship.position);a.freeMoved===!1||Ut.length()<9.2&&i.position.copy(d.ship.position).add(Ut.setLength(9.2));let G=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());m.visible&&Math.abs(G.z)<7&&Math.hypot(G.x,G.y)<35&&(G.z=Math.sign(G.z||1)*7,i.position.copy(m.position).add(G.applyQuaternion(m.quaternion)))}else{let Ut=a.inRanger?d.ship:m;if(i.quaternion.copy(Ut.quaternion),g.eye(i.position,a),i.position.y+=Wu(a.inRanger),a.linked&&a.walk){let G=a.inRanger?15-a.walkPos.z:a.walkPos.z,pt=kt.smoothstep(G,1.81,3.07)*(1-kt.smoothstep(G,6.81,8.19));i.position.y=kt.lerp(i.position.y,0,pt)}i.position.applyQuaternion(Ut.quaternion).add(Ut.position),i.quaternion.multiply(je(a.walk?a.pitch:a.pitch-.052,a.yaw,0))}let it=a.view===1;c.castShadow=r.profile==="ultra"||it&&!t.slow&&r.profile!=="economy";let K=it?3.86:a.carrier?40:12,Lt=r.profile==="ultra"?2048:1024;t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==Lt&&(c.shadow.mapSize.set(Lt,Lt),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==K&&(Object.assign(c.shadow.camera,{left:-K,right:K,top:K,bottom:-K,far:K*5+10}),c.shadow.camera.updateProjectionMatrix());let ct=(it?i.position:a.carrier?m.position:d.ship.position).clone(),_t=2*K/Lt;for(let Ut of w){let G=ct.dot(Ut);ct.addScaledVector(Ut,Math.round(G/_t)*_t-G)}if(c.target.position.copy(ct),c.position.copy(ct).addScaledVector(T,it?1:K*.2),c.intensity=it?3.14:4.7,l.intensity=it?.084:0,h.intensity=it?.78:a.view===8?3.7:0,a.view===8&&h.position.copy(i.position).add(Y(-1.6,2,-1.7).applyQuaternion(d.ship.quaternion)),it&&(l.position.copy(Y(a.inRanger?-.86:0,1.083+Wu(a.inRanger),a.inRanger?-.326:-27.38).applyQuaternion(a.inRanger?d.ship.quaternion:m.quaternion)).add(a.inRanger?d.ship.position:m.position),h.position.copy(i.position).add(Y(.29,.674,.25).applyQuaternion(a.q))),a.entry){let Ut=a.entry.heat;i.rotateX(.007*Math.sin(a.t*18)*Ut),i.rotateZ(.012*Math.cos(a.t*15)*Ut)}let Ft=b();Math.abs(i.near-Ft)>1e-4&&(i.near=Ft,i.updateProjectionMatrix()),i.updateMatrixWorld(),Et+=(-.057+a.omega.y*.44-Et)*(1-Math.exp(-X*3.1));let mt=a.docked||a.carrier?0:kt.smoothstep(a.range,50,100);a.view>=4?d.body.rotation.set(0,0,0):d.body.rotation.set(mt*(-.023+a.omega.x*.22),0,mt*Et),d.update(a.t,Rc(a),a.carrier||a.docked||a.seal||a.fall||a.eva?null:a.omega,1,null,null,a.translation,a.carrier||a.docked||a.seal?0:a.range-15,a.liftPower,a.precision),it&&u.update(a),_(a),p(a,d.ship,m,i,d.ready());let[wt,Jt,Xt,Mt]=a.sky(i.quaternion,W?a.freePos.clone().divideScalar($t):a.pos);x(a,i),Ct(e,i,a),a.sol&&(wt=110,Mt.copy(i.quaternion),a.scope>=0&&(d.ship.visible=!1,m.visible=!1)),v.visible=!a.sol&&!a.fall,v.material.colorWrite=a.r<De(a.spin)+.36,v.scale.setScalar($t*De(a.spin)),a.fall?(m.visible=a.carrier,c.intensity*=Math.exp(-a.fall*.25),e.background=E,t.renderer.setRenderTarget(null),t.renderer.clear(),t.renderer.render(e,i),e.background=null):t.render(a.t,wt,Jt,Xt,Mt,a.sol?1:kt.smoothstep(wt-De(Jt),0,1.5),!1,a.sol),n.style.opacity=String(1-kt.smoothstep(a.fall,5.6,8));for(let Ut of n.parentNode.querySelectorAll("canvas[data-ready]"))Ut!==n&&(Ut.style.visibility=a.fall?"hidden":"");Af(a,i,s),d.ready()&&t.ready()&&xt("boot")&&xt("boot").remove()}let bt=0,j=.017,at=0,ft=.95;function zt(X){let F=bt?(X-bt)/1e3:0,P=Math.min(.4,F);bt=X,k.sync();let W=!!xt("boot")||o.state.panel&&o.state.panel!=="location";if(W)z(),o.poll(),xt("boot")&&(bt=0);else{let Q=dt(P),it=(Q.x||Q.y||Q.z||Q.drive||Q.brake||Q.lift||Q.strafe)&&!a.walk&&!a.aboardWalk&&a.view!==3;if(a.auto&&!it){let ct=a.auto.type==="dive"?1:a.warp;(a.auto.curve||a.auto.legs||a.auto.type==="tour")&&F>P&&a.sleep((F-P)*ct),Q.crewRate=1/ct,P*=ct}let K=Math.ceil(P*60),Lt=a.walk;for(let ct=0;ct<K;ct++)a.step(P/K,Q),Lt&&!a.walk&&(Lt=!1,z(),Q={crewRate:Q.crewRate});K&&k.consume(),a.dead&&o.state.panel!=="end"&&o.show("end")}P=Math.min(.4,F),nt(),s.update(a,a.walk?Math.sin(a.yaw)*.4:0),(!W||r.refresh||xt("boot"))&&(Ot(P),r.refresh=!1),!W&&!t.slow&&(j+=.06*(P-j),X-at>1600&&(at=X,ft=rt(ft+(j>.025?-.09:j<.018?.06:0),.48,1),t.quality(ft))),requestAnimationFrame(zt)}document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",X=>{X.preventDefault(),o.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(zt)}zM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
