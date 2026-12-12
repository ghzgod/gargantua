(()=>{var rd=0,Nh=1,ad=2;var Bh=1,pl=2,ci=3,Ei=0,$e=1,Ue=2,Pi=0,ps=1,ws=2,Oh=3,Vh=4,od=5,qi=100,ld=101,cd=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,Go=204,Ho=205,gd=206,xd=207,yd=208,vd=209,_d=210,Md=211,bd=212,Sd=213,wd=214,ml=0,gl=1,xl=2,ms=3,yl=4,vl=5,_l=6,Ml=7,bl=0,Td=1,Ad=2,Ii=0,Ed=1,Rd=2,Cd=3,Pd=4,Id=5,Ld=6,Dd=7,Rh="attached",Fd="detached",Gh=300,Ts=301,As=302,Sl=303,wl=304,Pa=306,en=1e3,Wi=1001,Wo=1002,yn=1003,Ud=1004;var Ia=1005;var Ve=1006,Tl=1007;var hi=1008;var jn=1009,Hh=1010,Wh=1011,Fr=1012,Al=1013,Qi=1014,Nn=1015,Ki=1016,El=1017,Rl=1018,Ur=1020,qh=35902,Xh=35899,Yh=1021,Zh=1022,mn=1023,_r=1026,kr=1027,ui=1028,Cl=1029,Es=1030,Pl=1031;var Il=1033,La=33776,Da=33777,Fa=33778,Ua=33779,Ll=35840,Dl=35841,Fl=35842,Ul=35843,kl=36196,zl=37492,Nl=37496,Bl=37808,Ol=37809,Vl=37810,Gl=37811,Hl=37812,Wl=37813,ql=37814,Xl=37815,Yl=37816,Zl=37817,$l=37818,jl=37819,Jl=37820,Ql=37821,Kl=36492,tc=36494,ec=36495,nc=36283,ic=36284,sc=36285,rc=36286;var ua=2300,qo=2301,Oo=2302,Ch=2400,Ph=2401,Ih=2402;var kd=3200,zd=3201;var ac=0,Nd=1,Li="",Oe="srgb",gs="srgb-linear",fa="linear",we="srgb";var ds=7680;var Lh=519,Bd=512,Od=513,Vd=514,$h=515,Gd=516,Hd=517,Wd=518,qd=519,Xo=35044;var ka="300 es",qn=2e3,da=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,ca=Math.PI/180,Mr=180/Math.PI;function oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function jh(n,t){return(n%t+t)%t}function ng(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ig(n,t,e){return n!==t?(e-n)/(t-n):0}function ha(n,t,e){return(1-e)*n+e*t}function sg(n,t,e,i){return ha(n,t,1-Math.exp(-e*i))}function rg(n,t=1){return t-Math.abs(jh(n,t*2)-t)}function ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cg(n,t){return n+Math.random()*(t-n)}function hg(n){return n*(.5-Math.random())}function ug(n){n!==void 0&&(wf=n);let t=wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fg(n){return n*ca}function dg(n){return n*Mr}function pg(n){return(n&n-1)===0&&n!==0}function mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),p=a((t-i)/2),u=r((i-t)/2),d=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*d,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*d,o*l);break;case"ZYZ":n.set(c*d,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:ca,RAD2DEG:Mr,generateUUID:oi,clamp:ce,euclideanModulo:jh,mapLinear:ng,inverseLerp:ig,lerp:ha,damp:sg,pingpong:rg,smoothstep:ag,smootherstep:og,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:fg,radToDeg:dg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:xg,normalize:Se,denormalize:Wn},Vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=d,t[e+3]=m;return}if(f!==m||c!==p||l!==u||h!==d){let x=1-o,g=c*p+l*u+h*d+f*m,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,g*y);x=Math.sin(x*A)/T,o=Math.sin(o*A)/T}let M=o*y;if(c=c*x+p*M,l=l*x+u*M,h=h*x+d*M,f=f*x+m*M,x===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+c*u-l*p,t[e+1]=c*d+h*p+l*f-o*u,t[e+2]=l*d+h*u+o*p-c*f,t[e+3]=h*d-o*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),p=c(i/2),u=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f+p*u*d;break;case"YZX":this._x=p*h*f+l*u*d,this._y=l*u*f+p*h*d,this._z=l*h*d-p*u*f,this._w=l*h*f-p*u*d;break;case"XZY":this._x=p*h*f-l*u*d,this._y=l*u*f-p*h*d,this._z=l*h*d+p*u*f,this._w=l*h*f+p*u*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new G,Tf=new ue,te=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],y=s[1],_=s[4],M=s[7],T=s[2],A=s[5],v=s[8];return r[0]=a*m+o*y+c*T,r[3]=a*x+o*_+c*A,r[6]=a*g+o*M+c*v,r[1]=l*m+h*y+f*T,r[4]=l*x+h*_+f*A,r[7]=l*g+h*M+f*v,r[2]=p*m+u*y+d*T,r[5]=p*x+u*_+d*A,r[8]=p*g+u*M+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(th.makeScale(t,e)),this}rotate(t){return this.premultiply(th.makeRotation(-t)),this}translate(t,e){return this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new te;function Jh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){let n=br("canvas");return n.style.display="block",n}var Af={};function Sr(n){n in Af||(Af[n]=!0,console.warn(n))}function Yd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ef=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let n={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gs]:{primaries:t,whitePoint:i,transfer:fa,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var ve=yg();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=br("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vg=0,wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _g=0,nh=new G,on=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Ve,a=hi,o=mn,c=jn,l=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=oi(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Gh;on.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],d=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(u+1)/2,T=(g+1)/2,A=(h+p)/4,v=(f+m)/4,E=(d+x)/4;return _>M&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=v/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((x-d)*(x-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(x-d)/y,this.y=(f-m)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pa=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),mo.subVectors(this.max,Kr),nr.subVectors(t.a,Kr),ir.subVectors(t.b,Kr),sr.subVectors(t.c,Kr),Ni.subVectors(ir,nr),Bi.subVectors(sr,ir),cs.subVectors(nr,sr);let e=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-cs.z,cs.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,cs.z,0,-cs.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-cs.y,cs.x,0];return!ih(e,nr,ir,sr,mo)||(e=[1,0,0,0,1,0,0,0,1],!ih(e,nr,ir,sr,mo))?!1:(go.crossVectors(Ni,Bi),e=[go.x,go.y,go.z],ih(e,nr,ir,sr,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new G,new G,new G,new G,new G,new G,new G,new G],Vn=new G,po=new Xn,nr=new G,ir=new G,sr=new G,Ni=new G,Bi=new G,cs=new G,Kr=new G,mo=new G,go=new G,hs=new G;function ih(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Mg=new Xn,ta=new G,sh=new G,Yn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(sh)),this.expandByPoint(ta.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new G,rh=new G,xo=new G,Oi=new G,ah=new G,yo=new G,oh=new G,xs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rh.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xo),o=Oi.dot(this.direction),c=-Oi.dot(xo),l=Oi.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*c-o,p=a*o-c,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=d?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rh).addScaledVector(xo,p),u}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){ah.subVectors(e,t),yo.subVectors(i,t),oh.crossVectors(ah,yo);let a=this.direction.dot(oh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);let c=o*this.direction.dot(yo.crossVectors(Oi,yo));if(c<0)return null;let l=o*this.direction.dot(ah.cross(Oi));if(l<0||c+l>a)return null;let h=-o*Oi.dot(oh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+d*l,e[5]=p-m*l,e[9]=-o*c,e[2]=m-p*l,e[6]=d+u*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p+m*o,e[4]=d*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=m+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,u=c*f,d=l*h,m=l*f;e[0]=p-m*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=c*h,e[4]=d*l-u,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=u*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*c,u=a*l,d=o*c,m=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+m,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Sg)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Vi.crossVectors(i,wn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Vi.crossVectors(i,wn)),Vi.normalize(),vo.crossVectors(wn,Vi),s[0]=Vi.x,s[4]=vo.x,s[8]=wn.x,s[1]=Vi.y,s[5]=vo.y,s[9]=wn.y,s[2]=Vi.z,s[6]=vo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],y=i[3],_=i[7],M=i[11],T=i[15],A=s[0],v=s[4],E=s[8],w=s[12],S=s[1],b=s[5],C=s[9],D=s[13],I=s[2],z=s[6],L=s[10],P=s[14],k=s[3],V=s[7],N=s[11],J=s[15];return r[0]=a*A+o*S+c*I+l*k,r[4]=a*v+o*b+c*z+l*V,r[8]=a*E+o*C+c*L+l*N,r[12]=a*w+o*D+c*P+l*J,r[1]=h*A+f*S+p*I+u*k,r[5]=h*v+f*b+p*z+u*V,r[9]=h*E+f*C+p*L+u*N,r[13]=h*w+f*D+p*P+u*J,r[2]=d*A+m*S+x*I+g*k,r[6]=d*v+m*b+x*z+g*V,r[10]=d*E+m*C+x*L+g*N,r[14]=d*w+m*D+x*P+g*J,r[3]=y*A+_*S+M*I+T*k,r[7]=y*v+_*b+M*z+T*V,r[11]=y*E+_*C+M*L+T*N,r[15]=y*w+_*D+M*P+T*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15];return d*(+r*c*f-s*l*f-r*o*p+i*l*p+s*o*u-i*c*u)+m*(+e*c*u-e*l*p+r*a*p-s*a*u+s*l*h-r*c*h)+x*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+g*(-s*o*h-e*c*f+e*o*p+s*a*f-i*a*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],y=f*x*l-m*p*l+m*c*u-o*x*u-f*c*g+o*p*g,_=d*p*l-h*x*l-d*c*u+a*x*u+h*c*g-a*p*g,M=h*m*l-d*f*l+d*o*u-a*m*u-h*o*g+a*f*g,T=d*f*c-h*m*c-d*o*p+a*m*p+h*o*x-a*f*x,A=e*y+i*_+s*M+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/A;return t[0]=y*v,t[1]=(m*p*r-f*x*r-m*s*u+i*x*u+f*s*g-i*p*g)*v,t[2]=(o*x*r-m*c*r+m*s*l-i*x*l-o*s*g+i*c*g)*v,t[3]=(f*c*r-o*p*r-f*s*l+i*p*l+o*s*u-i*c*u)*v,t[4]=_*v,t[5]=(h*x*r-d*p*r+d*s*u-e*x*u-h*s*g+e*p*g)*v,t[6]=(d*c*r-a*x*r-d*s*l+e*x*l+a*s*g-e*c*g)*v,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*u+e*c*u)*v,t[8]=M*v,t[9]=(d*f*r-h*m*r-d*i*u+e*m*u+h*i*g-e*f*g)*v,t[10]=(a*m*r-d*o*r+d*i*l-e*m*l-a*i*g+e*o*g)*v,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*v,t[12]=T*v,t[13]=(h*m*s-d*f*s+d*i*p-e*m*p-h*i*x+e*f*x)*v,t[14]=(d*o*s-a*m*s-d*i*c+e*m*c+a*i*x-e*o*x)*v,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*p+e*o*p)*v,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,y=c*l,_=c*h,M=c*f,T=i.x,A=i.y,v=i.z;return s[0]=(1-(m+g))*T,s[1]=(u+M)*T,s[2]=(d-_)*T,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(p+g))*A,s[6]=(x+y)*A,s[7]=0,s[8]=(d+_)*v,s[9]=(x-y)*v,s[10]=(1-(p+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),o=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let l=1/r,h=1/a,f=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===qn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===da)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===qn)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===da)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new G,Gn=new Wt,bg=new G(0,0,0),Sg=new G(1,1,1),Vi=new G,vo=new G,wn=new G,Cf=new Wt,Pf=new ue,le=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};le.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wg=0,If=new G,ar=new ue,bi=new Wt,_o=new G,ea=new G,Tg=new G,Ag=new ue,Lf=new G(1,0,0),Df=new G(0,1,0),Ff=new G(0,0,1),Uf={type:"added"},Eg={type:"removed"},or={type:"childadded",child:null},lh={type:"childremoved",child:null},Ge=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new le,i=new ue,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new te}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(ea,_o,this.up):bi.lookAt(_o,ea,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(bi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eg),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new G(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new G,Si=new G,ch=new G,wi=new G,lr=new G,cr=new G,kf=new G,hh=new G,uh=new G,fh=new G,dh=new pe,ph=new pe,mh=new pe,Ti=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),Si.subVectors(i,e),ch.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(Si),c=Hn.dot(ch),l=Si.dot(Si),h=Si.dot(ch),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*c-o*h)*p,d=(a*h-o*c)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),Si.subVectors(t,e),Hn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Hn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,i),cr.subVectors(r,i),hh.subVectors(t,i);let c=lr.dot(hh),l=cr.dot(hh);if(c<=0&&l<=0)return e.copy(i);uh.subVectors(t,s);let h=lr.dot(uh),f=cr.dot(uh);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(lr,a);fh.subVectors(t,r);let u=lr.dot(fh),d=cr.dot(fh);if(d>=0&&u<=d)return e.copy(r);let m=u*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(cr,o);let x=h*d-u*f;if(x<=0&&f-h>=0&&u-d>=0)return kf.subVectors(r,s),o=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(kf,o);let g=1/(x+m+p);return a=m*g,o=p*g,e.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=jh(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gh(a,r,t+1/3),this.g=gh(a,r,t),this.b=gh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ve.workingToColorSpace(rn.copy(this),t),Math.round(ce(rn.r*255,0,255))*65536+Math.round(ce(rn.g*255,0,255))*256+Math.round(ce(rn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Oe){ve.workingToColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Mo);let i=ha(Gi.h,Mo.h,e),s=ha(Gi.s,Mo.s,e),r=ha(Gi.l,Mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Jt;Jt.NAMES=Zd;var Rg=0,Zn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=ps,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Ho,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Go&&(i.blendSrc=this.blendSrc),this.blendDst!==Ho&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ln=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new G,bo=new Vt,Cg=0,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xo,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}};var ys=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ma=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pg=0,Fn=new Wt,xh=new Ge,hr=new G,Tn=new Xn,na=new Xn,tn=new G,Me=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?ma:ys)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Tn.min,na.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,na.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(na.min),Tn.expandByPoint(na.max))}Tn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)tn.fromBufferAttribute(o,l),c&&(hr.fromBufferAttribute(t,l),tn.add(hr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<i.count;E++)o[E]=new G,c[E]=new G;let l=new G,h=new G,f=new G,p=new Vt,u=new Vt,d=new Vt,m=new G,x=new G;function g(E,w,S){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,E),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(p),d.sub(p);let b=1/(u.x*d.y-d.x*u.y);isFinite(b)&&(m.copy(h).multiplyScalar(d.y).addScaledVector(f,-u.y).multiplyScalar(b),x.copy(f).multiplyScalar(u.x).addScaledVector(h,-d.x).multiplyScalar(b),o[E].add(m),o[w].add(m),o[S].add(m),c[E].add(x),c[w].add(x),c[S].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let S=y[E],b=S.start,C=S.count;for(let D=b,I=b+C;D<I;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new G,M=new G,T=new G,A=new G;function v(E){T.fromBufferAttribute(s,E),A.copy(T);let w=o[E];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(A,w);let b=M.dot(c[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,b)}for(let E=0,w=y.length;E<w;++E){let S=y[E],b=S.start,C=S.count;for(let D=b,I=b+C;D<I;D+=3)v(t.getX(D+0)),v(t.getX(D+1)),v(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,d),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,p=new l.constructor(c.length*h),u=0,d=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*h;for(let g=0;g<h;g++)p[d++]=l[u++]}return new Ie(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new Wt,us=new xs,So=new Yn,Nf=new G,wo=new G,To=new G,Ao=new G,yh=new G,Eo=new G,Bf=new G,Ro=new G,ee=class extends Ge{constructor(t=new Me,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(yh.fromBufferAttribute(f,t),a?Eo.addScaledVector(yh,h):Eo.addScaledVector(yh.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(So.containsPoint(us.origin)===!1&&(us.intersectSphere(So,Nf)===null||us.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),us.copy(t.ray).applyMatrix4(zf),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],y=Math.max(x.start,u.start),_=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,T=_;M<T;M+=3){let A=o.getX(M),v=o.getX(M+1),E=o.getX(M+2);s=Co(this,g,t,i,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let y=o.getX(x),_=o.getX(x+1),M=o.getX(x+2);s=Co(this,a,t,i,l,h,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=a[x.materialIndex],y=Math.max(x.start,u.start),_=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,T=_;M<T;M+=3){let A=M,v=M+1,E=M+2;s=Co(this,g,t,i,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let y=x,_=x+1,M=x+2;s=Co(this,a,t,i,l,h,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Ig(n,t,e,i,s,r,a,o){let c;if(t.side===$e?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ei,o),c===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:n}}function Co(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,wo),n.getVertexPosition(c,To),n.getVertexPosition(l,Ao);let h=Ig(n,t,e,i,wo,To,Ao,Bf);if(h){let f=new G;Ti.getBarycoord(Bf,wo,To,Ao,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,f,new Vt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,f,new Vt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new G,materialIndex:0};Ti.getNormal(wo,To,Ao,p.normal),h.face=p,h.barycoord=f}return h}var kn=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function d(m,x,g,y,_,M,T,A,v,E,w){let S=M/v,b=T/E,C=M/2,D=T/2,I=A/2,z=v+1,L=E+1,P=0,k=0,V=new G;for(let N=0;N<L;N++){let J=N*b-D;for(let ct=0;ct<z;ct++){let _t=ct*S-C;V[m]=_t*y,V[x]=J*_,V[g]=I,l.push(V.x,V.y,V.z),V[m]=0,V[x]=0,V[g]=A>0?1:-1,h.push(V.x,V.y,V.z),f.push(ct/v),f.push(1-N/E),P+=1}}for(let N=0;N<E;N++)for(let J=0;J<v;J++){let ct=p+J+z*N,_t=p+J+z*(N+1),Gt=p+(J+1)+z*(N+1),rt=p+(J+1)+z*N;c.push(ct,_t,rt),c.push(_t,Gt,rt),k+=6}o.addGroup(u,k,w),u+=k,p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var $d={clone:Rs,merge:un},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ga=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new G,Of=new Vt,Vf=new Vt,nn=class extends ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Vf),e.subVectors(Vf,Of)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,fr=1,jo=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new nn(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new nn(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new nn(ur,fr,t,e);o.layers=this.layers,this.add(o);let c=new nn(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new nn(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},xa=class extends on{constructor(t=[],e=Ts,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Pi});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=Ve),new jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},an=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;l.inputState.pinching&&p>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vs=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new le,this.environmentIntensity=1,this.environmentRotation=new le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_s=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new G,Xi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,ia=new G,pr=new G,mr=new G,gr=new Vt,sa=new Vt,jd=new Wt,Po=new G,ra=new G,Io=new G,Gf=new Vt,vh=new Vt,Hf=new Vt,ya=class extends Ge{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _s(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Xi(i,3,0,!1)),dr.setAttribute("uv",new Xi(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new Vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),jd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Lo(Po.set(-.5,-.5,0),mr,a,pr,s,r),Lo(ra.set(.5,-.5,0),mr,a,pr,s,r),Lo(Io.set(.5,.5,0),mr,a,pr,s,r),Gf.set(0,0),vh.set(1,0),Hf.set(1,1);let o=t.ray.intersectTriangle(Po,ra,Io,!1,ia);if(o===null&&(Lo(ra.set(-.5,.5,0),mr,a,pr,s,r),vh.set(0,1),o=t.ray.intersectTriangle(Po,Io,ra,!1,ia),o===null))return;let c=t.ray.origin.distanceTo(ia);c<t.near||c>t.far||e.push({distance:c,point:ia.clone(),uv:Ti.getInterpolation(ia,Po,ra,Io,Gf,vh,Hf,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lo(n,t,e,i,s,r){gr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sa.x=r*gr.x-s*gr.y,sa.y=s*gr.x+r*gr.y):sa.copy(gr),n.copy(t),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(jd)}var Wf=new G,qf=new pe,Xf=new pe,kg=new G,Yf=new Wt,Do=new G,_h=new Yn,Zf=new Wt,Mh=new xs,va=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Do),this.boundingSphere.expandByPoint(Do)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_h.copy(this.boundingSphere),_h.applyMatrix4(s),t.ray.intersectsSphere(_h)!==!1&&(Zf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(Zf),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Mh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;qf.fromBufferAttribute(s.attributes.skinIndex,t),Xf.fromBufferAttribute(s.attributes.skinWeight,t),Wf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Xf.getComponent(r);if(a!==0){let o=qf.getComponent(r);Yf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(kg.copy(Wf).applyMatrix4(Yf),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},cn=class extends on{constructor(t=null,e=1,i=1,s,r,a,o,c,l=yn,h=yn,f,p){super(null,a,o,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Wt,zg=new Wt,_a=class n{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:zg;$f.multiplyMatrices(o,e[r]),$f.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new cn(e,t,t,mn,Nn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Rr),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Cr=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Wt,jf=new Wt,Fo=[],Jf=new Xn,Ng=new Wt,aa=new ee,oa=new Yn,Ma=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),Jf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),oa.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),jf.multiplyMatrices(i,xr),aa.matrixWorld=jf,aa.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let c=Fo[a];c.instanceId=r,c.object=this,e.push(c)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cn(new Float32Array(s*this.count),s,this.count,ui,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bh=new G,Bg=new G,Og=new te,ai=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bh.subVectors(i,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Og.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Yn,Vg=new Vt(.5,.5),Uo=new G,Pr=class{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],y=r[12],_=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,u-h,g-d,T-y).normalize(),s[1].setComponents(l+a,u+h,g+d,T+y).normalize(),s[2].setComponents(l+o,u+f,g+m,T+_).normalize(),s[3].setComponents(l-o,u-f,g-m,T-_).normalize(),i)s[4].setComponents(c,p,x,M).normalize(),s[5].setComponents(l-c,u-p,g-x,T-M).normalize();else if(s[4].setComponents(l-c,u-p,g-x,T-M).normalize(),e===qn)s[5].setComponents(l+c,u+p,g+x,T+M).normalize();else if(e===da)s[5].setComponents(c,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Vg.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qf=new Wt,Dh=new xs,ko=new Yn,zo=new G,Yi=class extends Ge{constructor(t=new Me,e=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Qf.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(Qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let d=p,m=u;d<m;d++){let x=l.getX(d);zo.fromBufferAttribute(f,x),Kf(zo,x,c,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,m=u;d<m;d++)zo.fromBufferAttribute(f,d),Kf(zo,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kf(n,t,e,i,s,r,a){let o=Dh.distanceSqToPoint(n);if(o<e){let c=new G;Dh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var zn=class extends on{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends on{constructor(t,e,i=Qi,s,r,a,o=yn,c=yn,l,h=_r,f=1){if(h!==_r&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sa=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ir=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],x=i/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(u,2));function y(){let M=new G,T=new G,A=0,v=(e-t)/i;for(let E=0;E<=r;E++){let w=[],S=E/r,b=S*(e-t)+t;for(let C=0;C<=s;C++){let D=C/s,I=D*c+o,z=Math.sin(I),L=Math.cos(I);T.x=b*z,T.y=-S*i+x,T.z=b*L,f.push(T.x,T.y,T.z),M.set(z,v,L).normalize(),p.push(M.x,M.y,M.z),u.push(D,1-S),w.push(d++)}m.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let S=m[w][E],b=m[w+1][E],C=m[w+1][E+1],D=m[w][E+1];(t>0||w!==0)&&(h.push(S,b,D),A+=3),(e>0||w!==r-1)&&(h.push(b,C,D),A+=3)}l.addGroup(g,A,0),g+=A}function _(M){let T=d,A=new Vt,v=new G,E=0,w=M===!0?t:e,S=M===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,x*S,0),p.push(0,S,0),u.push(.5,.5),d++;let b=d;for(let C=0;C<=s;C++){let I=C/s*c+o,z=Math.cos(I),L=Math.sin(I);v.x=w*L,v.y=x*S,v.z=w*z,f.push(v.x,v.y,v.z),p.push(0,S,0),A.x=z*.5+.5,A.y=L*.5*S+.5,u.push(A.x,A.y),d++}for(let C=0;C<s;C++){let D=T+C,I=b+C;M===!0?h.push(I,I+1,D):h.push(I+1,I,D),E+=3}l.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ko=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new G,M=new G,T=new G;for(let A=0;A<e.length;A+=3)u(e[A+0],_),u(e[A+1],M),u(e[A+2],T),c(_,M,T,y)}function c(y,_,M,T){let A=T+1,v=[];for(let E=0;E<=A;E++){v[E]=[];let w=y.clone().lerp(M,E/A),S=_.clone().lerp(M,E/A),b=A-E;for(let C=0;C<=b;C++)C===0&&E===A?v[E][C]=w:v[E][C]=w.clone().lerp(S,C/b)}for(let E=0;E<A;E++)for(let w=0;w<2*(A-E)-1;w++){let S=Math.floor(w/2);w%2===0?(p(v[E][S+1]),p(v[E+1][S]),p(v[E][S])):(p(v[E][S+1]),p(v[E+1][S+1]),p(v[E+1][S]))}}function l(y){let _=new G;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new G;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=x(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(M,1-T)}d(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],T=a[y+4],A=Math.max(_,M,T),v=Math.min(_,M,T);A>.9&&v<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function d(){let y=new G,_=new G,M=new G,T=new G,A=new Vt,v=new Vt,E=new Vt;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),A.set(a[S+0],a[S+1]),v.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),T.copy(y).add(_).add(M).divideScalar(3);let b=x(T);m(A,S+0,y,b),m(v,S+2,_,b),m(E,S+4,M,b)}}function m(y,_,M,T){T<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},wa=class n extends Ko{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var tl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Vt:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],a=[],o=new G,c=new Wt;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Kh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var No=new G,Sh=new Kh,wh=new Kh,Th=new Kh,Ms=class extends tl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),l=No);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),x<1e-4&&(x=m),Sh.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,d,m,x),wh.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,d,m,x),Th.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,d,m,x)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),wh.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Th.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Sh.calc(c),wh.calc(c),Th.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var hn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,p=e/c,u=[],d=[],m=[],x=[];for(let g=0;g<h;g++){let y=g*p-a;for(let _=0;_<l;_++){let M=_*f-r;d.push(M,-y,0),m.push(0,0,1),x.push(_/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let _=y+l*g,M=y+l*(g+1),T=y+1+l*(g+1),A=y+1+l*g;u.push(_,M,A),u.push(M,T,A)}this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(m,3)),this.setAttribute("uv",new he(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ta=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,p=(e-t)/s,u=new G,d=new Vt;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let g=r+x/i*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let m=0;m<s;m++){let x=m*(i+1);for(let g=0;g<i;g++){let y=g+x,_=y,M=y+i+1,T=y+i+2,A=y+1;o.push(_,M,A),o.push(M,T,A)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new G,p=new G,u=[],d=[],m=[],x=[];for(let g=0;g<=i;g++){let y=[],_=g/i,M=0;g===0&&a===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let A=T/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),x.push(A+M,1-_),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=h[g][y+1],M=h[g][y],T=h[g+1][y],A=h[g+1][y+1];(g!==0||a>0)&&u.push(_,M,A),(g!==i-1||c<Math.PI)&&u.push(M,T,A)}this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(m,3)),this.setAttribute("uv",new he(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Aa=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new G,f=new G,p=new G;for(let u=0;u<=i;u++)for(let d=0;d<=s;d++){let m=d/s*r,x=u/i*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(m),f.y=(t+e*Math.cos(x))*Math.sin(m),f.z=e*Math.sin(x),o.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(d/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let d=1;d<=s;d++){let m=(s+1)*u+d-1,x=(s+1)*(u-1)+d-1,g=(s+1)*(u-1)+d,y=(s+1)*u+d;a.push(m,x,y),a.push(x,g,y)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $n=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ci=class extends Zn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new le,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var el=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*e-i;break;case Ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,c=2*i-e;break;case Ih:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),m=d*d,x=m*d,g=-p*x+2*p*m-p*d,y=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*d+1,_=(-1-u)*x+(1.5+u)*m+.5*d,M=u*x-u*m;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[l+T]+_*a[c+T]+M*a[f+T];return r}},sl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[c+p]*h;return r}},rl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Gg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=qo;var Zi=class extends An{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ua;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="color";var ol=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="number";var ll=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ue.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ea=class extends An{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends An{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ua;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],d=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jd=new hl,Lr=class{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,ul=class extends Lr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=yr.get(a);f===void 0&&(f=[],yr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=br("img");function c(){h(),e&&e(this);let f=yr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Vo.remove(`image:${t}`);let p=yr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var li=class extends Lr{constructor(t){super(t)}load(t,e,i,s){let r=new on,a=new ul(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Dr=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ss=class extends Dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ah=new Wt,td=new G,ed=new G,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nd=new Wt,la=new G,Eh=new G,Fh=class extends fl{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),la.setFromMatrixPosition(t.matrixWorld),i.position.copy(la),Eh.copy(i.position),Eh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Eh),i.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),nd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd,i.coordinateSystem,i.reversedDepth)}},ji=class extends Dr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ra=class extends ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends fl{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dl=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var tu="\\[\\]\\.:\\/",Hg=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",Wg="[^"+tu.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",eu),Xg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),$g=new RegExp("^"+qg+Xg+Yg+Zg+"$"),jg=["material","materials","bones","map"],kh=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=kh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);var id=new Wt,Ca=class{constructor(t,e,i=0,s=1/0){this.ray=new xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(id),this}intersectObject(t,e=!0,i=[]){return zh(t,this,i,e),i.sort(sd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zh(t[s],this,i,e);return i.sort(sd),i}};function sd(n,t){return n.distance-t.distance}function zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],t,e,!0)}}function nu(n,t,e,i){let s=Jg(i);switch(e){case Yh:return n*t;case ui:return n*t/s.components*s.byteLength;case Cl:return n*t/s.components*s.byteLength;case Es:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case Il:return n*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Ll:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case kl:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kl:case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(n){switch(n){case jn:case Hh:return{byteLength:1,components:1};case Fr:case Wh:case Ki:return{byteLength:2,components:1};case El:case Rl:return{byteLength:2,components:4};case Qi:case Al:case Nn:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Mp(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function n1(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],m=f[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let m=f[u];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,E1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,ex=`struct PhysicalMaterial {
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:a1,alphatest_fragment:o1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:h1,batching_pars_vertex:u1,batching_vertex:f1,begin_vertex:d1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:x1,clipping_planes_fragment:y1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:M1,color_fragment:b1,color_pars_fragment:S1,color_pars_vertex:w1,color_vertex:T1,common:A1,cube_uv_reflection_fragment:E1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:P1,emissivemap_fragment:I1,emissivemap_pars_fragment:L1,colorspace_fragment:D1,colorspace_pars_fragment:F1,envmap_fragment:U1,envmap_common_pars_fragment:k1,envmap_pars_fragment:z1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:$1,envmap_vertex:B1,fog_vertex:O1,fog_pars_vertex:V1,fog_fragment:G1,fog_pars_fragment:H1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:q1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:Y1,lights_pars_begin:Z1,lights_toon_fragment:j1,lights_toon_pars_fragment:J1,lights_phong_fragment:Q1,lights_phong_pars_fragment:K1,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:fx,metalnessmap_fragment:dx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:xx,morphtarget_pars_vertex:yx,morphtarget_vertex:vx,normal_fragment_begin:_x,normal_fragment_maps:Mx,normal_pars_fragment:bx,normal_pars_vertex:Sx,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Cx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Lx,project_vertex:Dx,dithering_fragment:Fx,dithering_pars_fragment:Ux,roughnessmap_fragment:kx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Bx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Hx,skinning_vertex:Wx,skinnormal_vertex:qx,specularmap_fragment:Xx,specularmap_pars_fragment:Yx,tonemapping_fragment:Zx,tonemapping_pars_fragment:$x,transmission_fragment:jx,transmission_pars_fragment:Jx,uv_pars_fragment:Qx,uv_pars_vertex:Kx,uv_vertex:ty,worldpos_vertex:ey,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:ay,cube_frag:oy,depth_vert:ly,depth_frag:cy,distanceRGBA_vert:hy,distanceRGBA_frag:uy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:yy,meshlambert_frag:vy,meshmatcap_vert:_y,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ey,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Py,points_frag:Iy,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Fy,sprite_frag:Uy},bt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},fi={basic:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:un([bt.common,bt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:un([bt.lights,bt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var oc={r:0,b:0,g:0},Cs=new le,ky=new Wt;function zy(n,t,e,i,s,r,a){let o=new Jt(0),c=r===!0?0:1,l,h,f=null,p=0,u=null;function d(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function m(_){let M=!1,T=d(_);T===null?g(o,c):T&&T.isColor&&(g(T,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let T=d(M);T&&(T.isCubeTexture||T.mapping===Pa)?(h===void 0&&(h=new ee(new kn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Rs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(Cs)),h.material.toneMapped=ve.getTransfer(T.colorSpace)!==we,(f!==T||p!==T.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,p=T.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ee(new hn(2,2),new Re({name:"BackgroundMaterial",uniforms:Rs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(T.colorSpace)!==we,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||p!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,p=T.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(oc,Qh(n)),i.buffers.color.setClear(oc.r,oc.g,oc.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),c=M,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(o,c)},render:m,addToRenderList:x,dispose:y}}function Ny(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(S,b,C,D,I){let z=!1,L=f(D,C,b);r!==L&&(r=L,l(r.object)),z=u(S,D,C,I),z&&d(S,D,C,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(S,b,C,D),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,b,C){let D=C.wireframe===!0,I=i[S.id];I===void 0&&(I={},i[S.id]=I);let z=I[b.id];z===void 0&&(z={},I[b.id]=z);let L=z[D];return L===void 0&&(L=p(c()),z[D]=L),L}function p(S){let b=[],C=[],D=[];for(let I=0;I<e;I++)b[I]=0,C[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:D,object:S,attributes:{},index:null}}function u(S,b,C,D){let I=r.attributes,z=b.attributes,L=0,P=C.getAttributes();for(let k in P)if(P[k].location>=0){let N=I[k],J=z[k];if(J===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),N===void 0||N.attribute!==J||J&&N.data!==J.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function d(S,b,C,D){let I={},z=b.attributes,L=0,P=C.getAttributes();for(let k in P)if(P[k].location>=0){let N=z[k];N===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(N=S.instanceColor));let J={};J.attribute=N,N&&N.data&&(J.data=N.data),I[k]=J,L++}r.attributes=I,r.attributesNum=L,r.index=D}function m(){let S=r.newAttributes;for(let b=0,C=S.length;b<C;b++)S[b]=0}function x(S){g(S,0)}function g(S,b){let C=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;C[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),I[S]!==b&&(n.vertexAttribDivisor(S,b),I[S]=b)}function y(){let S=r.newAttributes,b=r.enabledAttributes;for(let C=0,D=b.length;C<D;C++)b[C]!==S[C]&&(n.disableVertexAttribArray(C),b[C]=0)}function _(S,b,C,D,I,z,L){L===!0?n.vertexAttribIPointer(S,b,C,I,z):n.vertexAttribPointer(S,b,C,D,I,z)}function M(S,b,C,D){m();let I=D.attributes,z=C.getAttributes(),L=b.defaultAttributeValues;for(let P in z){let k=z[P];if(k.location>=0){let V=I[P];if(V===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let N=V.normalized,J=V.itemSize,ct=t.get(V);if(ct===void 0)continue;let _t=ct.buffer,Gt=ct.type,rt=ct.bytesPerElement,q=Gt===n.INT||Gt===n.UNSIGNED_INT||V.gpuType===Al;if(V.isInterleavedBufferAttribute){let Q=V.data,ot=Q.stride,dt=V.offset;if(Q.isInstancedInterleavedBuffer){for(let xt=0;xt<k.locationSize;xt++)g(k.location+xt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<k.locationSize;xt++)x(k.location+xt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let xt=0;xt<k.locationSize;xt++)_(k.location+xt,J/k.locationSize,Gt,N,ot*rt,(dt+J/k.locationSize*xt)*rt,q)}else{if(V.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)g(k.location+Q,V.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<k.locationSize;Q++)x(k.location+Q);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Q=0;Q<k.locationSize;Q++)_(k.location+Q,J/k.locationSize,Gt,N,J*rt,J/k.locationSize*Q*rt,q)}}else if(L!==void 0){let N=L[P];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(k.location,N);break;case 3:n.vertexAttrib3fv(k.location,N);break;case 4:n.vertexAttrib4fv(k.location,N);break;default:n.vertexAttrib1fv(k.location,N)}}}}y()}function T(){E();for(let S in i){let b=i[S];for(let C in b){let D=b[C];for(let I in D)h(D[I].object),delete D[I];delete b[C]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let b=i[S.id];for(let C in b){let D=b[C];for(let I in D)h(D[I].object),delete D[I];delete b[C]}delete i[S.id]}function v(S){for(let b in i){let C=i[b];if(C[S.id]===void 0)continue;let D=C[S.id];for(let I in D)h(D[I].object),delete D[I];delete C[S.id]}}function E(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function By(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<l.length;d++)a(l[d],h[d],p[d]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m]*p[m];e.update(d,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Oy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==mn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==jn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==Nn&&!E)}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=d>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:T,maxSamples:A}}function Vy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ai,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!s||d===null||d.length===0||r&&!x)r?h(null):l();else{let y=r?0:i,_=y*4,M=g.clippingState||null;c.value=M,M=h(d,p,_,u);for(let T=0;T!==_;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=c.value,d!==!0||x===null){let g=u+m*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,M=u;_!==m;++_,M+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function Gy(n){let t=new WeakMap;function e(a,o){return o===Sl?a.mapping=Ts:o===wl&&(a.mapping=As),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sl||o===wl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Jo(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Nr=4,Qd=[.125,.215,.35,.446,.526,.582],Ls=20,iu=new Ra,Kd=new Jt,su=null,ru=0,au=0,ou=!1,Is=(1+Math.sqrt(5))/2,zr=1/Is,tp=[new G(-Is,zr,0),new G(Is,zr,0),new G(-zr,0,Is),new G(zr,0,Is),new G(0,Is,-zr),new G(0,Is,zr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Hy=new G,hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hy}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(su,ru,au),this._renderer.xr.enabled=ou,t.scissorTest=!1,lc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Ki,format:mn,colorSpace:gs,depthBuffer:!1},s=ep(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wy(r)),this._blurMaterial=qy(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,iu)}_sceneToCubeUV(t,e,i,s,r){let c=new nn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(Kd),f.toneMapping=Ii,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new ln({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),x=new ee(new kn,m),g=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,g=!0):(m.color.copy(Kd),g=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):M===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let T=this._cubeSize;lc(s,M*T,_>2?T:0,T,T),f.setRenderTarget(s),g&&f.render(x,c),f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ts||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=np());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;lc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,iu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tp[(s-r-1)%tp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ls-1),m=r/d,x=isFinite(r)?1+Math.floor(h*m):Ls;x>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ls}`);let g=[],y=0;for(let v=0;v<Ls;++v){let E=v/m,w=Math.exp(-E*E/2);g.push(w),v===0?y+=w:v<x&&(y+=2*w)}for(let v=0;v<g.length;v++)g[v]=g[v]/y;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=d,p.mipInt.value=_-i;let M=this._sizeLods[s],T=3*M*(s>_-Nr?s-_+Nr:0),A=4*(this._cubeSize-M);lc(e,T,A,3*M,2*M),c.setRenderTarget(e),c.render(f,iu)}};function Wy(n){let t=[],e=[],i=[],s=n,r=n-Nr+1+Qd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Nr?c=Qd[a-n+Nr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,d=6,m=3,x=2,g=1,y=new Float32Array(m*d*u),_=new Float32Array(x*d*u),M=new Float32Array(g*d*u);for(let A=0;A<u;A++){let v=A%3*2/3-1,E=A>2?0:-1,w=[v,E,0,v+2/3,E,0,v+2/3,E+1,0,v,E,0,v+2/3,E+1,0,v,E+1,0];y.set(w,m*d*A),_.set(p,x*d*A);let S=[A,A,A,A,A,A];M.set(S,g*d*A)}let T=new Me;T.setAttribute("position",new Ie(y,m)),T.setAttribute("uv",new Ie(_,x)),T.setAttribute("faceIndex",new Ie(M,g)),t.push(T),s>Nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ep(n,t,e){let i=new Un(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qy(n,t,e){let i=new Float32Array(Ls),s=new G(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function np(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ip(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function Xy(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Sl||c===wl,h=c===Ts||c===As;if(l||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new hc(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new hc(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Yy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zy(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){let p=[],u=f.index,d=f.attributes.position,m=0;if(u!==null){let y=u.array;m=u.version;for(let _=0,M=y.length;_<M;_+=3){let T=y[_+0],A=y[_+1],v=y[_+2];p.push(T,A,A,v,v,T)}}else if(d!==void 0){let y=d.array;m=d.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let T=_+0,A=_+1,v=_+2;p.push(T,A,A,v,v,T)}}else return;let x=new(Jh(p)?ma:ys)(p,1);x.version=m;let g=r.get(f);g&&t.remove(g),r.set(f,x)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function $y(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){n.drawElements(i,u,r,p*a),e.update(u,i,1)}function l(p,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,p*a,d),e.update(u,i,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,i,1)}function f(p,u,d,m){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)l(p[g]/a,u[g],m[g]);else{x.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,m,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*m[y];e.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function jy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jy(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let w=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;u===!0&&(_=1),d===!0&&(_=2),m===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*T*4*f),v=new pa(A,M,T,f);v.type=Nn,v.needsUpdate=!0;let E=_*4;for(let S=0;S<f;S++){let b=x[S],C=g[S],D=y[S],I=M*T*4*S;for(let z=0;z<b.count;z++){let L=z*E;u===!0&&(s.fromBufferAttribute(b,z),A[I+L+0]=s.x,A[I+L+1]=s.y,A[I+L+2]=s.z,A[I+L+3]=0),d===!0&&(s.fromBufferAttribute(C,z),A[I+L+4]=s.x,A[I+L+5]=s.y,A[I+L+6]=s.z,A[I+L+7]=0),m===!0&&(s.fromBufferAttribute(D,z),A[I+L+8]=s.x,A[I+L+9]=s.y,A[I+L+10]=s.z,A[I+L+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:v,size:new Vt(M,T)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let d=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Qy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var bp=new on,sp=new ba(1,1),Sp=new pa,wp=new $o,Tp=new xa,rp=[],ap=[],op=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;cp.set(i),n.uniformMatrix2fv(this.addr,!1,cp),Je(e,i)}}function sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;lp.set(i),n.uniformMatrix3fv(this.addr,!1,lp),Je(e,i)}}function rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),Je(e,i)}}function av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sp.compareFunction=$h,r=sp):r=bp,e.setTexture2D(t||r,s)}function mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wp,s)}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tp,s)}function xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sp,s)}function yv(n){switch(n){case 5126:return Ky;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function vv(n,t){n.uniform1fv(this.addr,t)}function _v(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function Mv(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function bv(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function Sv(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wv(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tv(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Av(n,t){n.uniform1iv(this.addr,t)}function Ev(n,t){n.uniform2iv(this.addr,t)}function Rv(n,t){n.uniform3iv(this.addr,t)}function Cv(n,t){n.uniform4iv(this.addr,t)}function Pv(n,t){n.uniform1uiv(this.addr,t)}function Iv(n,t){n.uniform2uiv(this.addr,t)}function Lv(n,t){n.uniform3uiv(this.addr,t)}function Dv(n,t){n.uniform4uiv(this.addr,t)}function Fv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bp,r[a])}function Uv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wp,r[a])}function kv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tp,r[a])}function zv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sp,r[a])}function Nv(n){switch(n){case 5126:return vv;case 35664:return _v;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Ev;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yv(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nv(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function hp(n,t){n.seq.push(t),n.map[t.id]=t}function Bv(n,t,e){let i=n.name,s=i.length;for(lu.lastIndex=0;;){let r=lu.exec(i),a=lu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hp(e,l===void 0?new cu(o,n,t):new hu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new uu(o),hp(e,f)),e=f}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bv(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function up(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ov=37297,Vv=0;function Gv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var fp=new te;function Hv(n){ve._getMatrix(fp,ve.workingColorSpace,n);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case fa:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gv(n.getShaderSource(t),o)}else return r}function Wv(n,t){let e=Hv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(n,t){let e;switch(t){case Ed:e="Linear";break;case Rd:e="Reinhard";break;case Cd:e="Cineon";break;case Pd:e="ACESFilmic";break;case Ld:e="AgX";break;case Dd:e="Neutral";break;case Id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new G;function Xv(){ve.getLuminanceCoefficients(cc);let n=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Zv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $v(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function za(n){return n!==""}function pp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(jv,Qv)}var Jv=new Map;function Qv(n,t){let e=oe[t];if(e===void 0){let i=Jv.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(n){return n.replace(Kv,t_)}function t_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function e_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function n_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function s_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function r_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function a_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=e_(e),l=n_(e),h=i_(e),f=s_(e),p=r_(e),u=Yv(e),d=Zv(r),m=s.createProgram(),x,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(za).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(za).join(`
`),g.length>0&&(g+=`
`)):(x=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ii?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Wv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),a=fu(a),a=pp(a,e),a=mp(a,e),o=fu(o),o=pp(o,e),o=mp(o,e),a=gp(a),o=gp(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+x+a,M=y+g+o,T=up(s,s.VERTEX_SHADER,_),A=up(s,s.FRAGMENT_SHADER,M);s.attachShader(m,T),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(b){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(A)||"",z=C.trim(),L=D.trim(),P=I.trim(),k=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{let N=dp(s,T,"vertex"),J=dp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+z+`
`+N+`
`+J)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||P==="")&&(V=!1);V&&(b.diagnostics={runnable:k,programLog:z,vertexShader:{log:L,prefix:x},fragmentShader:{log:P,prefix:g}})}s.deleteShader(T),s.deleteShader(A),E=new Br(s,m),w=$v(s,m)}let E;this.getUniforms=function(){return E===void 0&&v(this),E};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,Ov)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}var o_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}};function l_(n,t,e,i,s,r,a){let o=new Tr,c=new du,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,S,b,C,D){let I=C.fog,z=D.geometry,L=w.isMeshStandardMaterial?C.environment:null,P=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),k=P&&P.mapping===Pa?P.image.height:null,V=d[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let N=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,J=N!==void 0?N.length:0,ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let _t,Gt,rt,q;if(V){let be=fi[V];_t=be.vertexShader,Gt=be.fragmentShader}else _t=w.vertexShader,Gt=w.fragmentShader,c.update(w),rt=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);let Q=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,$t=!!w.map,Bt=!!w.matcap,O=!!P,qt=!!w.aoMap,Pt=!!w.lightMap,Lt=!!w.bumpMap,wt=!!w.normalMap,B=!!w.displacementMap,$=!!w.emissiveMap,it=!!w.metalnessMap,vt=!!w.roughnessMap,ft=w.anisotropy>0,U=w.clearcoat>0,R=w.dispersion>0,W=w.iridescence>0,j=w.sheen>0,nt=w.transmission>0,K=ft&&!!w.anisotropyMap,Ht=U&&!!w.clearcoatMap,mt=U&&!!w.clearcoatNormalMap,yt=U&&!!w.clearcoatRoughnessMap,Et=W&&!!w.iridescenceMap,lt=W&&!!w.iridescenceThicknessMap,St=j&&!!w.sheenColorMap,Xt=j&&!!w.sheenRoughnessMap,kt=!!w.specularMap,Tt=!!w.specularColorMap,re=!!w.specularIntensityMap,H=nt&&!!w.transmissionMap,pt=nt&&!!w.thicknessMap,Mt=!!w.gradientMap,Ut=!!w.alphaMap,ht=w.alphaTest>0,at=!!w.alphaHash,Ot=!!w.extensions,ne=Ii;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Pe={shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:_t,fragmentShader:Gt,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:gs,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:Bt,envMap:O,envMapMode:O&&P.mapping,envMapCubeUVHeight:k,aoMap:qt,lightMap:Pt,bumpMap:Lt,normalMap:wt,displacementMap:p&&B,emissiveMap:$,normalMapObjectSpace:wt&&w.normalMapType===Nd,normalMapTangentSpace:wt&&w.normalMapType===ac,metalnessMap:it,roughnessMap:vt,anisotropy:ft,anisotropyMap:K,clearcoat:U,clearcoatMap:Ht,clearcoatNormalMap:mt,clearcoatRoughnessMap:yt,dispersion:R,iridescence:W,iridescenceMap:Et,iridescenceThicknessMap:lt,sheen:j,sheenColorMap:St,sheenRoughnessMap:Xt,specularMap:kt,specularColorMap:Tt,specularIntensityMap:re,transmission:nt,transmissionMap:H,thicknessMap:pt,gradientMap:Mt,opaque:w.transparent===!1&&w.blending===ps&&w.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ht,alphaHash:at,combine:w.combine,mapUv:$t&&m(w.map.channel),aoMapUv:qt&&m(w.aoMap.channel),lightMapUv:Pt&&m(w.lightMap.channel),bumpMapUv:Lt&&m(w.bumpMap.channel),normalMapUv:wt&&m(w.normalMap.channel),displacementMapUv:B&&m(w.displacementMap.channel),emissiveMapUv:$&&m(w.emissiveMap.channel),metalnessMapUv:it&&m(w.metalnessMap.channel),roughnessMapUv:vt&&m(w.roughnessMap.channel),anisotropyMapUv:K&&m(w.anisotropyMap.channel),clearcoatMapUv:Ht&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(w.sheenRoughnessMap.channel),specularMapUv:kt&&m(w.specularMap.channel),specularColorMapUv:Tt&&m(w.specularColorMap.channel),specularIntensityMapUv:re&&m(w.specularIntensityMap.channel),transmissionMapUv:H&&m(w.transmissionMap.channel),thicknessMapUv:pt&&m(w.thicknessMap.channel),alphaMapUv:Ut&&m(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(wt||ft),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&($t||Ut),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&ve.getTransfer(w.map.colorSpace)===we,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&ve.getTransfer(w.emissiveMap.colorSpace)===we,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ue,flipSided:w.side===$e,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ot&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&w.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let b in w.defines)S.push(b),S.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(y(S,w),_(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let S=d[w.type],b;if(S){let C=fi[S];b=$d.clone(C.uniforms)}else b=w.uniforms;return b}function T(w,S){let b;for(let C=0,D=h.length;C<D;C++){let I=h[C];if(I.cacheKey===S){b=I,++b.usedTimes;break}}return b===void 0&&(b=new a_(n,S,w,r),h.push(b)),b}function A(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function v(w){c.remove(w)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:T,releaseProgram:A,releaseShaderCache:v,programs:h,dispose:E}}function c_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function h_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,u,d,m,x){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:u,groupOrder:d,renderOrder:f.renderOrder,z:m,group:x},n[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=u,g.groupOrder=d,g.renderOrder=f.renderOrder,g.z=m,g.group=x),t++,g}function o(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):e.push(g)}function c(f,p,u,d,m,x){let g=a(f,p,u,d,m,x);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,p){e.length>1&&e.sort(f||h_),i.length>1&&i.sort(p||yp),s.length>1&&s.sort(p||yp)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function u_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new vp,n.set(i,[a])):s>=r.length?(a=new vp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function f_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Jt};break;case"SpotLight":e={position:new G,direction:new G,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function d_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var p_=0;function m_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function g_(n){let t=new f_,e=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new Wt,a=new Wt;function o(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,d=0,m=0,x=0,g=0,y=0,_=0,M=0,T=0,A=0,v=0;l.sort(m_);for(let w=0,S=l.length;w<S;w++){let b=l[w],C=b.color,D=b.intensity,I=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=C.r*D,f+=C.g*D,p+=C.b*D;else if(b.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(b.sh.coefficients[L],D);v++}else if(b.isDirectionalLight){let L=t.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let P=b.shadow,k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=b.shadow.matrix,y++}i.directional[u]=L,u++}else if(b.isSpotLight){let L=t.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(C).multiplyScalar(D),L.distance=I,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,i.spot[m]=L;let P=b.shadow;if(b.map&&(i.spotLightMap[T]=b.map,T++,P.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[m]=P.matrix,b.castShadow){let k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=z,M++}m++}else if(b.isRectAreaLight){let L=t.get(b);L.color.copy(C).multiplyScalar(D),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=L,x++}else if(b.isPointLight){let L=t.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){let P=b.shadow,k=e.get(b);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,k.shadowCameraNear=P.camera.near,k.shadowCameraFar=P.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=b.shadow.matrix,_++}i.point[d]=L,d++}else if(b.isHemisphereLight){let L=t.get(b);L.skyColor.copy(b.color).multiplyScalar(D),L.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[g]=L,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==u||E.pointLength!==d||E.spotLength!==m||E.rectAreaLength!==x||E.hemiLength!==g||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==M||E.numSpotMaps!==T||E.numLightProbes!==v)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=v,E.directionalLength=u,E.pointLength=d,E.spotLength=m,E.rectAreaLength=x,E.hemiLength=g,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=M,E.numSpotMaps=T,E.numLightProbes=v,i.version=p_++)}function c(l,h){let f=0,p=0,u=0,d=0,m=0,x=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let _=l[g];if(_.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(_.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(_.isRectAreaLight){let M=i.rectArea[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:i}}function _p(n){let t=new g_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function x_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _p(n),t.set(s,[o])):r>=a.length?(o=new _p(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function __(n,t,e){let i=new Pr,s=new Vt,r=new Vt,a=new pe,o=new el({depthPacking:zd}),c=new nl,l={},h=e.maxTextureSize,f={[Ei]:$e,[$e]:Ei,[Ue]:Ue},p=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Me;d.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ee(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let g=this.type;this.render=function(A,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Pi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=g!==ci&&this.type===ci,I=g===ci&&this.type!==ci;for(let z=0,L=A.length;z<L;z++){let P=A[z],k=P.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();if(s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y)),k.map===null||D===!0||I===!0){let J=this.type!==ci?{minFilter:yn,magFilter:yn}:{};k.map!==null&&k.map.dispose(),k.map=new Un(s.x,s.y,J),k.map.texture.name=P.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let N=k.getViewportCount();for(let J=0;J<N;J++){let ct=k.getViewport(J);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),C.viewport(a),k.updateMatrices(P,J),i=k.getFrustum(),M(v,E,k.camera,P,this.type)}k.isPointLightShadow!==!0&&this.type===ci&&y(k,E),k.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(w,S,b)};function y(A,v){let E=t.update(m);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Un(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,E,p,m,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,E,u,m,null)}function _(A,v,E,w){let S=null,b=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)S=b;else if(S=E.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=S.uuid,D=v.uuid,I=l[C];I===void 0&&(I={},l[C]=I);let z=I[D];z===void 0&&(z=S.clone(),I[D]=z,v.addEventListener("dispose",T)),S=z}if(S.visible=v.visible,S.wireframe=v.wireframe,w===ci?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:f[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=E}return S}function M(A,v,E,w,S){if(A.visible===!1)return;if(A.layers.test(v.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ci)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=t.update(A),I=A.material;if(Array.isArray(I)){let z=D.groups;for(let L=0,P=z.length;L<P;L++){let k=z[L],V=I[k.materialIndex];if(V&&V.visible){let N=_(A,V,w,S);A.onBeforeShadow(n,A,v,E,D,N,k),n.renderBufferDirect(E,null,D,N,A,k),A.onAfterShadow(n,A,v,E,D,N,k)}}}else if(I.visible){let z=_(A,I,w,S);A.onBeforeShadow(n,A,v,E,D,z,null),n.renderBufferDirect(E,null,D,z,A,null),A.onAfterShadow(n,A,v,E,D,z,null)}}let C=A.children;for(let D=0,I=C.length;D<I;D++)M(C[D],v,E,w,S)}function T(A){A.target.removeEventListener("dispose",T);for(let E in l){let w=l[E],S=A.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var M_={[ml]:gl,[xl]:_l,[yl]:Ml,[ms]:vl,[gl]:ml,[_l]:xl,[Ml]:yl,[vl]:ms};function b_(n,t){function e(){let H=!1,pt=new pe,Mt=null,Ut=new pe(0,0,0,0);return{setMask:function(ht){Mt!==ht&&!H&&(n.colorMask(ht,ht,ht,ht),Mt=ht)},setLocked:function(ht){H=ht},setClear:function(ht,at,Ot,ne,Pe){Pe===!0&&(ht*=ne,at*=ne,Ot*=ne),pt.set(ht,at,Ot,ne),Ut.equals(pt)===!1&&(n.clearColor(ht,at,Ot,ne),Ut.copy(pt))},reset:function(){H=!1,Mt=null,Ut.set(-1,0,0,0)}}}function i(){let H=!1,pt=!1,Mt=null,Ut=null,ht=null;return{setReversed:function(at){if(pt!==at){let Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),pt=at;let ne=ht;ht=null,this.setClear(ne)}},getReversed:function(){return pt},setTest:function(at){at?Q(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(at){Mt!==at&&!H&&(n.depthMask(at),Mt=at)},setFunc:function(at){if(pt&&(at=M_[at]),Ut!==at){switch(at){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case _l:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=at}},setLocked:function(at){H=at},setClear:function(at){ht!==at&&(pt&&(at=1-at),n.clearDepth(at),ht=at)},reset:function(){H=!1,Mt=null,Ut=null,ht=null,pt=!1}}}function s(){let H=!1,pt=null,Mt=null,Ut=null,ht=null,at=null,Ot=null,ne=null,Pe=null;return{setTest:function(be){H||(be?Q(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(be){pt!==be&&!H&&(n.stencilMask(be),pt=be)},setFunc:function(be,vi,ri){(Mt!==be||Ut!==vi||ht!==ri)&&(n.stencilFunc(be,vi,ri),Mt=be,Ut=vi,ht=ri)},setOp:function(be,vi,ri){(at!==be||Ot!==vi||ne!==ri)&&(n.stencilOp(be,vi,ri),at=be,Ot=vi,ne=ri)},setLocked:function(be){H=be},setClear:function(be){Pe!==be&&(n.clearStencil(be),Pe=be)},reset:function(){H=!1,pt=null,Mt=null,Ut=null,ht=null,at=null,Ot=null,ne=null,Pe=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,y=null,_=null,M=null,T=null,A=null,v=new Jt(0,0,0),E=0,w=!1,S=null,b=null,C=null,D=null,I=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,P=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=P>=1):k.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=P>=2);let V=null,N={},J=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),_t=new pe().fromArray(J),Gt=new pe().fromArray(ct);function rt(H,pt,Mt,Ut){let ht=new Uint8Array(4),at=n.createTexture();n.bindTexture(H,at),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<Mt;Ot++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(pt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return at}let q={};q[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(ms),Lt(!1),wt(Nh),Q(n.CULL_FACE),qt(Pi);function Q(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function ot(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function dt(H,pt){return f[H]!==pt?(n.bindFramebuffer(H,pt),f[H]=pt,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function xt(H,pt){let Mt=u,Ut=!1;if(H){Mt=p.get(pt),Mt===void 0&&(Mt=[],p.set(pt,Mt));let ht=H.textures;if(Mt.length!==ht.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ot=ht.length;at<Ot;at++)Mt[at]=n.COLOR_ATTACHMENT0+at;Mt.length=ht.length,Ut=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(Mt)}function $t(H){return d!==H?(n.useProgram(H),d=H,!0):!1}let Bt={[qi]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};Bt[hd]=n.MIN,Bt[ud]=n.MAX;let O={[fd]:n.ZERO,[dd]:n.ONE,[pd]:n.SRC_COLOR,[Go]:n.SRC_ALPHA,[_d]:n.SRC_ALPHA_SATURATE,[yd]:n.DST_COLOR,[gd]:n.DST_ALPHA,[md]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[vd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[Md]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[wd]:n.ONE_MINUS_CONSTANT_ALPHA};function qt(H,pt,Mt,Ut,ht,at,Ot,ne,Pe,be){if(H===Pi){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),H!==od){if(H!==x||be!==w){if((g!==qi||M!==qi)&&(n.blendEquation(n.FUNC_ADD),g=qi,M=qi),be)switch(H){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,T=null,A=null,v.set(0,0,0),E=0,x=H,w=be}return}ht=ht||pt,at=at||Mt,Ot=Ot||Ut,(pt!==g||ht!==M)&&(n.blendEquationSeparate(Bt[pt],Bt[ht]),g=pt,M=ht),(Mt!==y||Ut!==_||at!==T||Ot!==A)&&(n.blendFuncSeparate(O[Mt],O[Ut],O[at],O[Ot]),y=Mt,_=Ut,T=at,A=Ot),(ne.equals(v)===!1||Pe!==E)&&(n.blendColor(ne.r,ne.g,ne.b,Pe),v.copy(ne),E=Pe),x=H,w=!1}function Pt(H,pt){H.side===Ue?ot(n.CULL_FACE):Q(n.CULL_FACE);let Mt=H.side===$e;pt&&(Mt=!Mt),Lt(Mt),H.blending===ps&&H.transparent===!1?qt(Pi):qt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ut=H.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),$(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function wt(H){H!==rd?(Q(n.CULL_FACE),H!==b&&(H===Nh?n.cullFace(n.BACK):H===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),b=H}function B(H){H!==C&&(L&&n.lineWidth(H),C=H)}function $(H,pt,Mt){H?(Q(n.POLYGON_OFFSET_FILL),(D!==pt||I!==Mt)&&(n.polygonOffset(pt,Mt),D=pt,I=Mt)):ot(n.POLYGON_OFFSET_FILL)}function it(H){H?Q(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function vt(H){H===void 0&&(H=n.TEXTURE0+z-1),V!==H&&(n.activeTexture(H),V=H)}function ft(H,pt,Mt){Mt===void 0&&(V===null?Mt=n.TEXTURE0+z-1:Mt=V);let Ut=N[Mt];Ut===void 0&&(Ut={type:void 0,texture:void 0},N[Mt]=Ut),(Ut.type!==H||Ut.texture!==pt)&&(V!==Mt&&(n.activeTexture(Mt),V=Mt),n.bindTexture(H,pt||q[H]),Ut.type=H,Ut.texture=pt)}function U(){let H=N[V];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(H){_t.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),_t.copy(H))}function Xt(H){Gt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Gt.copy(H))}function kt(H,pt){let Mt=l.get(pt);Mt===void 0&&(Mt=new WeakMap,l.set(pt,Mt));let Ut=Mt.get(H);Ut===void 0&&(Ut=n.getUniformBlockIndex(pt,H.name),Mt.set(H,Ut))}function Tt(H,pt){let Ut=l.get(pt).get(H);c.get(pt)!==Ut&&(n.uniformBlockBinding(pt,Ut,H.__bindingPointIndex),c.set(pt,Ut))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,N={},f={},p=new WeakMap,u=[],d=null,m=!1,x=null,g=null,y=null,_=null,M=null,T=null,A=null,v=new Jt(0,0,0),E=0,w=!1,S=null,b=null,C=null,D=null,I=null,_t.set(0,0,n.canvas.width,n.canvas.height),Gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ot,bindFramebuffer:dt,drawBuffers:xt,useProgram:$t,setBlending:qt,setMaterial:Pt,setFlipSided:Lt,setCullFace:wt,setLineWidth:B,setPolygonOffset:$,setScissorTest:it,activeTexture:vt,bindTexture:ft,unbindTexture:U,compressedTexImage2D:R,compressedTexImage3D:W,texImage2D:Et,texImage3D:lt,updateUBOMapping:kt,uniformBlockBinding:Tt,texStorage2D:mt,texStorage3D:yt,texSubImage2D:j,texSubImage3D:nt,compressedTexSubImage2D:K,compressedTexSubImage3D:Ht,scissor:St,viewport:Xt,reset:re}}function S_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,R){return u?new OffscreenCanvas(U,R):br("canvas")}function m(U,R,W){let j=1,nt=ft(U);if((nt.width>W||nt.height>W)&&(j=W/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let K=Math.floor(j*nt.width),Ht=Math.floor(j*nt.height);f===void 0&&(f=d(K,Ht));let mt=R?d(K,Ht):f;return mt.width=K,mt.height=Ht,mt.getContext("2d").drawImage(U,0,0,K,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Ht+")."),mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),U;return U}function x(U){return U.generateMipmaps}function g(U){n.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,R,W,j,nt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let K=R;if(R===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),R===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),R===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),R===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),R===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),R===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),R===n.RGBA){let Ht=nt?fa:ve.getTransfer(j);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Ht===we?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(U,R){let W;return U?R===null||R===Qi||R===Ur?W=n.DEPTH24_STENCIL8:R===Nn?W=n.DEPTH32F_STENCIL8:R===Fr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qi||R===Ur?W=n.DEPTH_COMPONENT24:R===Nn?W=n.DEPTH_COMPONENT32F:R===Fr&&(W=n.DEPTH_COMPONENT16),W}function T(U,R){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==yn&&U.minFilter!==Ve?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function A(U){let R=U.target;R.removeEventListener("dispose",A),E(R),R.isVideoTexture&&h.delete(R)}function v(U){let R=U.target;R.removeEventListener("dispose",v),S(R)}function E(U){let R=i.get(U);if(R.__webglInit===void 0)return;let W=U.source,j=p.get(W);if(j){let nt=j[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(U),Object.keys(j).length===0&&p.delete(W)}i.remove(U)}function w(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let W=U.source,j=p.get(W);delete j[R.__cacheKey],a.memory.textures--}function S(U){let R=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let nt=0;nt<R.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(R.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)n.deleteFramebuffer(R.__webglFramebuffer[j]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=U.textures;for(let j=0,nt=W.length;j<nt;j++){let K=i.get(W[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(W[j])}i.remove(U)}let b=0;function C(){b=0}function D(){let U=b;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),b+=1,U}function I(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function z(U,R){let W=i.get(U);if(U.isVideoTexture&&it(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let j=U.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,U,R);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}function L(U,R){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){q(W,U,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)}function P(U,R){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){q(W,U,R);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)}function k(U,R){let W=i.get(U);if(U.version>0&&W.__version!==U.version){Q(W,U,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)}let V={[en]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},N={[yn]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},J={[Bd]:n.NEVER,[qd]:n.ALWAYS,[Od]:n.LESS,[$h]:n.LEQUAL,[Vd]:n.EQUAL,[Wd]:n.GEQUAL,[Gd]:n.GREATER,[Hd]:n.NOTEQUAL};function ct(U,R){if(R.type===Nn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ve||R.magFilter===Tl||R.magFilter===Ia||R.magFilter===hi||R.minFilter===Ve||R.minFilter===Tl||R.minFilter===Ia||R.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,V[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,V[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,V[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,N[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,N[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===yn||R.minFilter!==Ia&&R.minFilter!==hi||R.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function _t(U,R){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",A));let j=R.source,nt=p.get(j);nt===void 0&&(nt={},p.set(j,nt));let K=I(R);if(K!==U.__cacheKey){nt[K]===void 0&&(nt[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[K].usedTimes++;let Ht=nt[U.__cacheKey];Ht!==void 0&&(nt[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&w(R)),U.__cacheKey=K,U.__webglTexture=nt[K].texture}return W}function Gt(U,R,W){return Math.floor(Math.floor(U/W)/R)}function rt(U,R,W,j){let K=U.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,W,j,R.data);else{K.sort((lt,St)=>lt.start-St.start);let Ht=0;for(let lt=1;lt<K.length;lt++){let St=K[Ht],Xt=K[lt],kt=St.start+St.count,Tt=Gt(Xt.start,R.width,4),re=Gt(St.start,R.width,4);Xt.start<=kt+1&&Tt===re&&Gt(Xt.start+Xt.count-1,R.width,4)===Tt?St.count=Math.max(St.count,Xt.start+Xt.count-St.start):(++Ht,K[Ht]=Xt)}K.length=Ht+1;let mt=n.getParameter(n.UNPACK_ROW_LENGTH),yt=n.getParameter(n.UNPACK_SKIP_PIXELS),Et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let lt=0,St=K.length;lt<St;lt++){let Xt=K[lt],kt=Math.floor(Xt.start/4),Tt=Math.ceil(Xt.count/4),re=kt%R.width,H=Math.floor(kt/R.width),pt=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,re,H,pt,Mt,W,j,R.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function q(U,R,W){let j=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(j=n.TEXTURE_3D);let nt=_t(U,R),K=R.source;e.bindTexture(j,U.__webglTexture,n.TEXTURE0+W);let Ht=i.get(K);if(K.version!==Ht.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let mt=ve.getPrimaries(ve.workingColorSpace),yt=R.colorSpace===Li?null:ve.getPrimaries(R.colorSpace),Et=R.colorSpace===Li||mt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let lt=m(R.image,!1,s.maxTextureSize);lt=vt(R,lt);let St=r.convert(R.format,R.colorSpace),Xt=r.convert(R.type),kt=_(R.internalFormat,St,Xt,R.colorSpace,R.isVideoTexture);ct(j,R);let Tt,re=R.mipmaps,H=R.isVideoTexture!==!0,pt=Ht.__version===void 0||nt===!0,Mt=K.dataReady,Ut=T(R,lt);if(R.isDepthTexture)kt=M(R.format===kr,R.type),pt&&(H?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,St,Xt,null));else if(R.isDataTexture)if(re.length>0){H&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,re[0].width,re[0].height);for(let ht=0,at=re.length;ht<at;ht++)Tt=re[ht],H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Tt.width,Tt.height,St,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,Tt.width,Tt.height,0,St,Xt,Tt.data);R.generateMipmaps=!1}else H?(pt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,lt.width,lt.height),Mt&&rt(R,lt,St,Xt)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,St,Xt,lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){H&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,kt,re[0].width,re[0].height,lt.depth);for(let ht=0,at=re.length;ht<at;ht++)if(Tt=re[ht],R.format!==mn)if(St!==null)if(H){if(Mt)if(R.layerUpdates.size>0){let Ot=nu(Tt.width,Tt.height,R.format,R.type);for(let ne of R.layerUpdates){let Pe=Tt.data.subarray(ne*Ot/Tt.data.BYTES_PER_ELEMENT,(ne+1)*Ot/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,ne,Tt.width,Tt.height,1,St,Pe)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Tt.width,Tt.height,lt.depth,St,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,kt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Tt.width,Tt.height,lt.depth,St,Xt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,kt,Tt.width,Tt.height,lt.depth,0,St,Xt,Tt.data)}else{H&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,re[0].width,re[0].height);for(let ht=0,at=re.length;ht<at;ht++)Tt=re[ht],R.format!==mn?St!==null?H?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Tt.width,Tt.height,St,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,Tt.width,Tt.height,0,St,Xt,Tt.data)}else if(R.isDataArrayTexture)if(H){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,kt,lt.width,lt.height,lt.depth),Mt)if(R.layerUpdates.size>0){let ht=nu(lt.width,lt.height,R.format,R.type);for(let at of R.layerUpdates){let Ot=lt.data.subarray(at*ht/lt.data.BYTES_PER_ELEMENT,(at+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,lt.width,lt.height,1,St,Xt,Ot)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Xt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,St,Xt,lt.data);else if(R.isData3DTexture)H?(pt&&e.texStorage3D(n.TEXTURE_3D,Ut,kt,lt.width,lt.height,lt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Xt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,St,Xt,lt.data);else if(R.isFramebufferTexture){if(pt)if(H)e.texStorage2D(n.TEXTURE_2D,Ut,kt,lt.width,lt.height);else{let ht=lt.width,at=lt.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,kt,ht,at,0,St,Xt,null),ht>>=1,at>>=1}}else if(re.length>0){if(H&&pt){let ht=ft(re[0]);e.texStorage2D(n.TEXTURE_2D,Ut,kt,ht.width,ht.height)}for(let ht=0,at=re.length;ht<at;ht++)Tt=re[ht],H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,St,Xt,Tt):e.texImage2D(n.TEXTURE_2D,ht,kt,St,Xt,Tt);R.generateMipmaps=!1}else if(H){if(pt){let ht=ft(lt);e.texStorage2D(n.TEXTURE_2D,Ut,kt,ht.width,ht.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Xt,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,St,Xt,lt);x(R)&&g(j),Ht.__version=K.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Q(U,R,W){if(R.image.length!==6)return;let j=_t(U,R),nt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);let K=i.get(nt);if(nt.version!==K.__version||j===!0){e.activeTexture(n.TEXTURE0+W);let Ht=ve.getPrimaries(ve.workingColorSpace),mt=R.colorSpace===Li?null:ve.getPrimaries(R.colorSpace),yt=R.colorSpace===Li||Ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,St=[];for(let at=0;at<6;at++)!Et&&!lt?St[at]=m(R.image[at],!0,s.maxCubemapSize):St[at]=lt?R.image[at].image:R.image[at],St[at]=vt(R,St[at]);let Xt=St[0],kt=r.convert(R.format,R.colorSpace),Tt=r.convert(R.type),re=_(R.internalFormat,kt,Tt,R.colorSpace),H=R.isVideoTexture!==!0,pt=K.__version===void 0||j===!0,Mt=nt.dataReady,Ut=T(R,Xt);ct(n.TEXTURE_CUBE_MAP,R);let ht;if(Et){H&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,re,Xt.width,Xt.height);for(let at=0;at<6;at++){ht=St[at].mipmaps;for(let Ot=0;Ot<ht.length;Ot++){let ne=ht[Ot];R.format!==mn?kt!==null?H?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,ne.width,ne.height,kt,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,re,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,ne.width,ne.height,kt,Tt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,re,ne.width,ne.height,0,kt,Tt,ne.data)}}}else{if(ht=R.mipmaps,H&&pt){ht.length>0&&Ut++;let at=ft(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,re,at.width,at.height)}for(let at=0;at<6;at++)if(lt){H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,St[at].width,St[at].height,kt,Tt,St[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,St[at].width,St[at].height,0,kt,Tt,St[at].data);for(let Ot=0;Ot<ht.length;Ot++){let Pe=ht[Ot].image[at].image;H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Pe.width,Pe.height,kt,Tt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,re,Pe.width,Pe.height,0,kt,Tt,Pe.data)}}else{H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,kt,Tt,St[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,kt,Tt,St[at]);for(let Ot=0;Ot<ht.length;Ot++){let ne=ht[Ot];H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,kt,Tt,ne.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,re,kt,Tt,ne.image[at])}}}x(R)&&g(n.TEXTURE_CUBE_MAP),K.__version=nt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ot(U,R,W,j,nt,K){let Ht=r.convert(W.format,W.colorSpace),mt=r.convert(W.type),yt=_(W.internalFormat,Ht,mt,W.colorSpace),Et=i.get(R),lt=i.get(W);if(lt.__renderTarget=R,!Et.__hasExternalTextures){let St=Math.max(1,R.width>>K),Xt=Math.max(1,R.height>>K);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,yt,St,Xt,R.depth,0,Ht,mt,null):e.texImage2D(nt,K,yt,St,Xt,0,Ht,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),$(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,lt.__webglTexture,0,B(R)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,lt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(U,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let j=R.depthTexture,nt=j&&j.isDepthTexture?j.type:null,K=M(R.stencilBuffer,nt),Ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=B(R);$(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,K,R.width,R.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,K,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,K,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,U)}else{let j=R.textures;for(let nt=0;nt<j.length;nt++){let K=j[nt],Ht=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),yt=_(K.internalFormat,Ht,mt,K.colorSpace),Et=B(R);W&&$(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,yt,R.width,R.height):$(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,yt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,yt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(R.depthTexture);j.__renderTarget=R,(!j.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let nt=j.__webglTexture,K=B(R);if(R.depthTexture.format===_r)$(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(R.depthTexture.format===kr)$(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function $t(U){let R=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let j=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),j){let nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=j}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=U.texture.mipmaps;j&&j.length>0?xt(R.__webglFramebuffer[0],U):xt(R.__webglFramebuffer,U)}else if(W){R.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[j]),R.__webglDepthbuffer[j]===void 0)R.__webglDepthbuffer[j]=n.createRenderbuffer(),dt(R.__webglDepthbuffer[j],U,!1);else{let nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,K)}}else{let j=U.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),dt(R.__webglDepthbuffer,U,!1);else{let nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(U,R,W){let j=i.get(U);R!==void 0&&ot(j.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&$t(U)}function O(U){let R=U.texture,W=i.get(U),j=i.get(R);U.addEventListener("dispose",v);let nt=U.textures,K=U.isWebGLCubeRenderTarget===!0,Ht=nt.length>1;if(Ht||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=R.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let yt=0;yt<R.mipmaps.length;yt++)W.__webglFramebuffer[mt][yt]=n.createFramebuffer()}else W.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)W.__webglFramebuffer[mt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let mt=0,yt=nt.length;mt<yt;mt++){let Et=i.get(nt[mt]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&$(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){let yt=nt[mt];W.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);let Et=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),St=_(yt.internalFormat,Et,lt,yt.colorSpace,U.isXRRenderTarget===!0),Xt=B(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,St,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ct(n.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ot(W.__webglFramebuffer[mt][yt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else ot(W.__webglFramebuffer[mt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(R)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let mt=0,yt=nt.length;mt<yt;mt++){let Et=nt[mt],lt=i.get(Et),St=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,lt.__webglTexture),ct(St,Et),ot(W.__webglFramebuffer,U,Et,n.COLOR_ATTACHMENT0+mt,St,0),x(Et)&&g(St)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),ct(mt,R),R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ot(W.__webglFramebuffer[yt],U,R,n.COLOR_ATTACHMENT0,mt,yt);else ot(W.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,mt,0);x(R)&&g(mt),e.unbindTexture()}U.depthBuffer&&$t(U)}function qt(U){let R=U.textures;for(let W=0,j=R.length;W<j;W++){let nt=R[W];if(x(nt)){let K=y(U),Ht=i.get(nt).__webglTexture;e.bindTexture(K,Ht),g(K),e.unbindTexture()}}}let Pt=[],Lt=[];function wt(U){if(U.samples>0){if($(U)===!1){let R=U.textures,W=U.width,j=U.height,nt=n.COLOR_BUFFER_BIT,K=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(U),mt=R.length>1;if(mt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let yt=U.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Et]);let lt=i.get(R[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,W,j,0,0,W,j,nt,n.NEAREST),c===!0&&(Pt.length=0,Lt.length=0,Pt.push(n.COLOR_ATTACHMENT0+Et),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Pt.push(K),Lt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Et]);let lt=i.get(R[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function B(U){return Math.min(s.maxSamples,U.samples)}function $(U){let R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function it(U){let R=a.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function vt(U,R){let W=U.colorSpace,j=U.format,nt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==gs&&W!==Li&&(ve.getTransfer(W)===we?(j!==mn||nt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=L,this.setTexture3D=P,this.setTextureCube=k,this.rebindTextures=Bt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=$}function w_(n,t){function e(i,s=Li){let r,a=ve.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Ki)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===mn)return n.RGBA;if(i===_r)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===ui)return n.RED;if(i===Cl)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===La||i===Da||i===Fa||i===Ua)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Fl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===zl||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kl||i===zl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===Ol||i===Vl||i===Gl||i===Hl||i===Wl||i===ql||i===Xl||i===Yl||i===Zl||i===$l||i===jl||i===Jl||i===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===tc||i===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding<"u",x=new mu,g={},y=e.getContextAttributes(),_=null,M=null,T=[],A=[],v=new Vt,E=null,w=new nn;w.viewport=new pe;let S=new nn;S.viewport=new pe;let b=[w,S],C=new dl,D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=T[q];return Q===void 0&&(Q=new Ar,T[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=T[q];return Q===void 0&&(Q=new Ar,T[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=T[q];return Q===void 0&&(Q=new Ar,T[q]=Q),Q.getHandSpace()};function z(q){let Q=A.indexOf(q.inputSource);if(Q===-1)return;let ot=T[Q];ot!==void 0&&(ot.update(q.inputSource,q.frame,l||a),ot.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",P);for(let q=0;q<T.length;q++){let Q=A[q];Q!==null&&(A[q]=null,T[q].disconnect(Q))}D=null,I=null,x.reset();for(let q in g)delete g[q];t.setRenderTarget(_),u=null,p=null,f=null,s=null,M=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,dt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?kr:_r,dt=y.stencil?Ur:Qi);let $t={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer($t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Un(p.textureWidth,p.textureHeight,{format:mn,type:jn,depthTexture:new ba(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Un(u.framebufferWidth,u.framebufferHeight,{format:mn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(q){for(let Q=0;Q<q.removed.length;Q++){let ot=q.removed[Q],dt=A.indexOf(ot);dt>=0&&(A[dt]=null,T[dt].disconnect(ot))}for(let Q=0;Q<q.added.length;Q++){let ot=q.added[Q],dt=A.indexOf(ot);if(dt===-1){for(let $t=0;$t<T.length;$t++)if($t>=A.length){A.push(ot),dt=$t;break}else if(A[$t]===null){A[$t]=ot,dt=$t;break}if(dt===-1)break}let xt=T[dt];xt&&xt.connect(ot)}}let k=new G,V=new G;function N(q,Q,ot){k.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(ot.matrixWorld);let dt=k.distanceTo(V),xt=Q.projectionMatrix.elements,$t=ot.projectionMatrix.elements,Bt=xt[14]/(xt[10]-1),O=xt[14]/(xt[10]+1),qt=(xt[9]+1)/xt[5],Pt=(xt[9]-1)/xt[5],Lt=(xt[8]-1)/xt[0],wt=($t[8]+1)/$t[0],B=Bt*Lt,$=Bt*wt,it=dt/(-Lt+wt),vt=it*-Lt;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(it),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ft=Bt+it,U=O+it,R=B-vt,W=$+(dt-vt),j=qt*O/U*ft,nt=Pt*O/U*ft;q.projectionMatrix.makePerspective(R,W,j,nt,ft,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,ot=q.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),C.near=S.near=w.near=Q,C.far=S.far=w.far=ot,(D!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,I=C.far),C.layers.mask=q.layers.mask|6,w.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let dt=q.parent,xt=C.cameras;J(C,dt);for(let $t=0;$t<xt.length;$t++)J(xt[$t],dt);xt.length===2?N(C,w,S):C.projectionMatrix.copy(w.projectionMatrix),ct(q,C,dt)};function ct(q,Q,ot){ot===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ot.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(q){return g[q]};let _t=null;function Gt(q,Q){if(h=Q.getViewerPose(l||a),d=Q,h!==null){let ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let dt=!1;ot.length!==C.cameras.length&&(C.cameras.length=0,dt=!0);for(let O=0;O<ot.length;O++){let qt=ot[O],Pt=null;if(u!==null)Pt=u.getViewport(qt);else{let wt=f.getViewSubImage(p,qt);Pt=wt.viewport,O===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let Lt=b[O];Lt===void 0&&(Lt=new nn,Lt.layers.enable(O),Lt.viewport=new pe,b[O]=Lt),Lt.matrix.fromArray(qt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(qt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),O===0&&(C.matrix.copy(Lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),dt===!0&&C.cameras.push(Lt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let O=f.getDepthInformation(ot[0]);O&&O.isValid&&O.texture&&x.init(O,s.renderState)}if(xt&&xt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let O=0;O<ot.length;O++){let qt=ot[O].camera;if(qt){let Pt=g[qt];Pt||(Pt=new Sa,g[qt]=Pt);let Lt=f.getCameraImage(qt);Pt.sourceTexture=Lt}}}}for(let ot=0;ot<T.length;ot++){let dt=A[ot],xt=T[ot];dt!==null&&xt!==void 0&&xt.update(dt,Q,l||a)}_t&&_t(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),d=null}let rt=new Mp;rt.setAnimationLoop(Gt),this.setAnimationLoop=function(q){_t=q},this.dispose=function(){}}},Ps=new le,E_=new Wt;function R_(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Qh(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&u(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,y,_):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===$e&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===$e&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(x.envMap.value=_,Ps.copy(M),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),x.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Ps)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,y,_){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=_*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,y){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let M=_.program;i.uniformBlockBinding(y,M)}function l(y,_){let M=s[y.id];M===void 0&&(d(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",x));let T=_.program;i.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(p(y),r[y.id]=A)}function h(y){let _=f();y.__bindingPointIndex=_;let M=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,v=M.length;A<v;A++){let E=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,S=E.length;w<S;w++){let b=E[w];if(u(b,A,w,T)===!0){let C=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],I=0;for(let z=0;z<D.length;z++){let L=D[z],P=m(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,C+I,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,I),I+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,_,M,T){let A=y.value,v=_+"_"+M;if(T[v]===void 0)return typeof A=="number"||typeof A=="boolean"?T[v]=A:T[v]=A.clone(),!0;{let E=T[v];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return T[v]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function d(y){let _=y.uniforms,M=0,T=16;for(let v=0,E=_.length;v<E;v++){let w=Array.isArray(_[v])?_[v]:[_[v]];for(let S=0,b=w.length;S<b;S++){let C=w[S],D=Array.isArray(C.value)?C.value:[C.value];for(let I=0,z=D.length;I<z;I++){let L=D[I],P=m(L),k=M%T,V=k%P.boundary,N=k+V;M+=V,N!==0&&T-N<P.storage&&(M+=T-N),C.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=P.storage}}}let A=M%T;return A>0&&(M+=T-A),y.__size=M,y.__cache={},this}function m(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var uc=class{constructor(t={}){let{canvas:e=Xd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=Oe;let A=0,v=0,E=null,w=-1,S=null,b=new pe,C=new pe,D=null,I=new Jt(0),z=0,L=e.width,P=e.height,k=1,V=null,N=null,J=new pe(0,0,L,P),ct=new pe(0,0,L,P),_t=!1,Gt=new Pr,rt=!1,q=!1,Q=new Wt,ot=new G,dt=new pe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Bt(){return E===null?k:1}let O=i;function qt(F,X){return e.getContext(F,X)}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),O===null){let X="webgl2";if(O=qt(X,F),O===null)throw qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Pt,Lt,wt,B,$,it,vt,ft,U,R,W,j,nt,K,Ht,mt,yt,Et,lt,St,Xt,kt,Tt,re;function H(){Pt=new Yy(O),Pt.init(),kt=new w_(O,Pt),Lt=new Oy(O,Pt,t,kt),wt=new b_(O,Pt),Lt.reversedDepthBuffer&&p&&wt.buffers.depth.setReversed(!0),B=new jy(O),$=new c_,it=new S_(O,Pt,wt,$,Lt,kt,B),vt=new Gy(M),ft=new Xy(M),U=new n1(O),Tt=new Ny(O,U),R=new Zy(O,U,B,Tt),W=new Qy(O,R,U,B),lt=new Jy(O,Lt,it),mt=new Vy($),j=new l_(M,vt,ft,Pt,Lt,Tt,mt),nt=new R_(M,$),K=new u_,Ht=new x_(Pt),Et=new zy(M,vt,ft,wt,W,u,c),yt=new __(M,W,Lt),re=new C_(O,B,Lt,wt),St=new By(O,Pt,B),Xt=new $y(O,Pt,B),B.programs=j.programs,M.capabilities=Lt,M.extensions=Pt,M.properties=$,M.renderLists=K,M.shadowMap=yt,M.state=wt,M.info=B}H();let pt=new gu(M,O);this.xr=pt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let F=Pt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Pt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(F){F!==void 0&&(k=F,this.setSize(L,P,!1))},this.getSize=function(F){return F.set(L,P)},this.setSize=function(F,X,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=F,P=X,e.width=Math.floor(F*k),e.height=Math.floor(X*k),tt===!0&&(e.style.width=F+"px",e.style.height=X+"px"),this.setViewport(0,0,F,X)},this.getDrawingBufferSize=function(F){return F.set(L*k,P*k).floor()},this.setDrawingBufferSize=function(F,X,tt){L=F,P=X,k=tt,e.width=Math.floor(F*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,F,X)},this.getCurrentViewport=function(F){return F.copy(b)},this.getViewport=function(F){return F.copy(J)},this.setViewport=function(F,X,tt,et){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,X,tt,et),wt.viewport(b.copy(J).multiplyScalar(k).round())},this.getScissor=function(F){return F.copy(ct)},this.setScissor=function(F,X,tt,et){F.isVector4?ct.set(F.x,F.y,F.z,F.w):ct.set(F,X,tt,et),wt.scissor(C.copy(ct).multiplyScalar(k).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(F){wt.setScissorTest(_t=F)},this.setOpaqueSort=function(F){V=F},this.setTransparentSort=function(F){N=F},this.getClearColor=function(F){return F.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(F=!0,X=!0,tt=!0){let et=0;if(F){let Y=!1;if(E!==null){let ut=E.texture.format;Y=ut===Il||ut===Pl||ut===Cl}if(Y){let ut=E.texture.type,At=ut===jn||ut===Qi||ut===Fr||ut===Ur||ut===El||ut===Rl,zt=Et.getClearColor(),Dt=Et.getClearAlpha(),Qt=zt.r,Kt=zt.g,Zt=zt.b;At?(d[0]=Qt,d[1]=Kt,d[2]=Zt,d[3]=Dt,O.clearBufferuiv(O.COLOR,0,d)):(m[0]=Qt,m[1]=Kt,m[2]=Zt,m[3]=Dt,O.clearBufferiv(O.COLOR,0,m))}else et|=O.COLOR_BUFFER_BIT}X&&(et|=O.DEPTH_BUFFER_BIT),tt&&(et|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Et.dispose(),K.dispose(),Ht.dispose(),$.dispose(),vt.dispose(),ft.dispose(),W.dispose(),Tt.dispose(),re.dispose(),j.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ri),pt.removeEventListener("sessionend",yf),os.stop()};function Mt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let F=B.autoReset,X=yt.enabled,tt=yt.autoUpdate,et=yt.needsUpdate,Y=yt.type;H(),B.autoReset=F,yt.enabled=X,yt.autoUpdate=tt,yt.needsUpdate=et,yt.type=Y}function ht(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function at(F){let X=F.target;X.removeEventListener("dispose",at),Ot(X)}function Ot(F){ne(F),$.remove(F)}function ne(F){let X=$.get(F).programs;X!==void 0&&(X.forEach(function(tt){j.releaseProgram(tt)}),F.isShaderMaterial&&j.releaseShaderCache(F))}this.renderBufferDirect=function(F,X,tt,et,Y,ut){X===null&&(X=xt);let At=Y.isMesh&&Y.matrixWorld.determinant()<0,zt=j0(F,X,tt,et,Y);wt.setMaterial(et,At);let Dt=tt.index,Qt=1;if(et.wireframe===!0){if(Dt=R.getWireframeAttribute(tt),Dt===void 0)return;Qt=2}let Kt=tt.drawRange,Zt=tt.attributes.position,de=Kt.start*Qt,Ae=(Kt.start+Kt.count)*Qt;ut!==null&&(de=Math.max(de,ut.start*Qt),Ae=Math.min(Ae,(ut.start+ut.count)*Qt)),Dt!==null?(de=Math.max(de,0),Ae=Math.min(Ae,Dt.count)):Zt!=null&&(de=Math.max(de,0),Ae=Math.min(Ae,Zt.count));let Be=Ae-de;if(Be<0||Be===1/0)return;Tt.setup(Y,et,zt,tt,Dt);let De,Ee=St;if(Dt!==null&&(De=U.get(Dt),Ee=Xt,Ee.setIndex(De)),Y.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*Bt()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(Y.isLine){let jt=et.linewidth;jt===void 0&&(jt=1),wt.setLineWidth(jt*Bt()),Y.isLineSegments?Ee.setMode(O.LINES):Y.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else Y.isPoints?Ee.setMode(O.POINTS):Y.isSprite&&Ee.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let jt=Y._multiDrawStarts,ze=Y._multiDrawCounts,_e=Y._multiDrawCount,bn=Dt?U.get(Dt).bytesPerElement:1,tr=$.get(et).currentProgram.getUniforms();for(let Sn=0;Sn<_e;Sn++)tr.setValue(O,"_gl_DrawID",Sn),Ee.render(jt[Sn]/bn,ze[Sn])}else if(Y.isInstancedMesh)Ee.renderInstances(de,Be,Y.count);else if(tt.isInstancedBufferGeometry){let jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ze=Math.min(tt.instanceCount,jt);Ee.renderInstances(de,Be,ze)}else Ee.render(de,Be)};function Pe(F,X,tt){F.transparent===!0&&F.side===Ue&&F.forceSinglePass===!1?(F.side=$e,F.needsUpdate=!0,fo(F,X,tt),F.side=Ei,F.needsUpdate=!0,fo(F,X,tt),F.side=Ue):fo(F,X,tt)}this.compile=function(F,X,tt=null){tt===null&&(tt=F),g=Ht.get(tt),g.init(X),_.push(g),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),F!==tt&&F.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let et=new Set;return F.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ut=Y.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let zt=ut[At];Pe(zt,tt,Y),et.add(zt)}else Pe(ut,tt,Y),et.add(ut)}),g=_.pop(),et},this.compileAsync=function(F,X,tt=null){let et=this.compile(F,X,tt);return new Promise(Y=>{function ut(){if(et.forEach(function(At){$.get(At).currentProgram.isReady()&&et.delete(At)}),et.size===0){Y(F);return}setTimeout(ut,10)}Pt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let be=null;function vi(F){be&&be(F)}function ri(){os.stop()}function yf(){os.start()}let os=new Mp;os.setAnimationLoop(vi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(F){be=F,pt.setAnimationLoop(F),F===null?os.stop():os.start()},pt.addEventListener("sessionstart",ri),pt.addEventListener("sessionend",yf),this.render=function(F,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(X),X=pt.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,X,E),g=Ht.get(F,_.length),g.init(X),_.push(g),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Gt.setFromProjectionMatrix(Q,qn,X.reversedDepth),q=this.localClippingEnabled,rt=mt.init(this.clippingPlanes,q),x=K.get(F,y.length),x.init(),y.push(x),pt.enabled===!0&&pt.isPresenting===!0){let ut=M.xr.getDepthSensingMesh();ut!==null&&Jc(ut,X,-1/0,M.sortObjects)}Jc(F,X,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(V,N),$t=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,$t&&Et.addToRenderList(x,F),this.info.render.frame++,rt===!0&&mt.beginShadows();let tt=g.state.shadowsArray;yt.render(tt,F,X),rt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,Y=x.transmissive;if(g.setupLights(),X.isArrayCamera){let ut=X.cameras;if(Y.length>0)for(let At=0,zt=ut.length;At<zt;At++){let Dt=ut[At];_f(et,Y,F,Dt)}$t&&Et.render(F);for(let At=0,zt=ut.length;At<zt;At++){let Dt=ut[At];vf(x,F,Dt,Dt.viewport)}}else Y.length>0&&_f(et,Y,F,X),$t&&Et.render(F),vf(x,F,X);E!==null&&v===0&&(it.updateMultisampleRenderTarget(E),it.updateRenderTargetMipmap(E)),F.isScene===!0&&F.onAfterRender(M,F,X),Tt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(g=_[_.length-1],rt===!0&&mt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function Jc(F,X,tt,et){if(F.visible===!1)return;if(F.layers.test(X.layers)){if(F.isGroup)tt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(X);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Gt.intersectsSprite(F)){et&&dt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Q);let At=W.update(F),zt=F.material;zt.visible&&x.push(F,At,zt,tt,dt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Gt.intersectsObject(F))){let At=W.update(F),zt=F.material;if(et&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),dt.copy(F.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),dt.copy(At.boundingSphere.center)),dt.applyMatrix4(F.matrixWorld).applyMatrix4(Q)),Array.isArray(zt)){let Dt=At.groups;for(let Qt=0,Kt=Dt.length;Qt<Kt;Qt++){let Zt=Dt[Qt],de=zt[Zt.materialIndex];de&&de.visible&&x.push(F,At,de,tt,dt.z,Zt)}}else zt.visible&&x.push(F,At,zt,tt,dt.z,null)}}let ut=F.children;for(let At=0,zt=ut.length;At<zt;At++)Jc(ut[At],X,tt,et)}function vf(F,X,tt,et){let Y=F.opaque,ut=F.transmissive,At=F.transparent;g.setupLightsView(tt),rt===!0&&mt.setGlobalState(M.clippingPlanes,tt),et&&wt.viewport(b.copy(et)),Y.length>0&&uo(Y,X,tt),ut.length>0&&uo(ut,X,tt),At.length>0&&uo(At,X,tt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function _f(F,X,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new Un(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Ki:jn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let ut=g.state.transmissionRenderTarget[et.id],At=et.viewport||b;ut.setSize(At.z*M.transmissionResolutionScale,At.w*M.transmissionResolutionScale);let zt=M.getRenderTarget(),Dt=M.getActiveCubeFace(),Qt=M.getActiveMipmapLevel();M.setRenderTarget(ut),M.getClearColor(I),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),$t&&Et.render(tt);let Kt=M.toneMapping;M.toneMapping=Ii;let Zt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),rt===!0&&mt.setGlobalState(M.clippingPlanes,et),uo(F,tt,et),it.updateMultisampleRenderTarget(ut),it.updateRenderTargetMipmap(ut),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ae=0,Be=X.length;Ae<Be;Ae++){let De=X[Ae],Ee=De.object,jt=De.geometry,ze=De.material,_e=De.group;if(ze.side===Ue&&Ee.layers.test(et.layers)){let bn=ze.side;ze.side=$e,ze.needsUpdate=!0,Mf(Ee,tt,et,jt,ze,_e),ze.side=bn,ze.needsUpdate=!0,de=!0}}de===!0&&(it.updateMultisampleRenderTarget(ut),it.updateRenderTargetMipmap(ut))}M.setRenderTarget(zt,Dt,Qt),M.setClearColor(I,z),Zt!==void 0&&(et.viewport=Zt),M.toneMapping=Kt}function uo(F,X,tt){let et=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,ut=F.length;Y<ut;Y++){let At=F[Y],zt=At.object,Dt=At.geometry,Qt=At.group,Kt=At.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),zt.layers.test(tt.layers)&&Mf(zt,X,tt,Dt,Kt,Qt)}}function Mf(F,X,tt,et,Y,ut){F.onBeforeRender(M,X,tt,et,Y,ut),F.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Y.onBeforeRender(M,X,tt,et,F,ut),Y.transparent===!0&&Y.side===Ue&&Y.forceSinglePass===!1?(Y.side=$e,Y.needsUpdate=!0,M.renderBufferDirect(tt,X,et,Y,F,ut),Y.side=Ei,Y.needsUpdate=!0,M.renderBufferDirect(tt,X,et,Y,F,ut),Y.side=Ue):M.renderBufferDirect(tt,X,et,Y,F,ut),F.onAfterRender(M,X,tt,et,Y,ut)}function fo(F,X,tt){X.isScene!==!0&&(X=xt);let et=$.get(F),Y=g.state.lights,ut=g.state.shadowsArray,At=Y.state.version,zt=j.getParameters(F,Y.state,ut,X,tt),Dt=j.getProgramCacheKey(zt),Qt=et.programs;et.environment=F.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(F.isMeshStandardMaterial?ft:vt).get(F.envMap||et.environment),et.envMapRotation=et.environment!==null&&F.envMap===null?X.environmentRotation:F.envMapRotation,Qt===void 0&&(F.addEventListener("dispose",at),Qt=new Map,et.programs=Qt);let Kt=Qt.get(Dt);if(Kt!==void 0){if(et.currentProgram===Kt&&et.lightsStateVersion===At)return Sf(F,zt),Kt}else zt.uniforms=j.getUniforms(F),F.onBeforeCompile(zt,M),Kt=j.acquireProgram(zt,Dt),Qt.set(Dt,Kt),et.uniforms=zt.uniforms;let Zt=et.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Zt.clippingPlanes=mt.uniform),Sf(F,zt),et.needsLights=Q0(F),et.lightsStateVersion=At,et.needsLights&&(Zt.ambientLightColor.value=Y.state.ambient,Zt.lightProbe.value=Y.state.probe,Zt.directionalLights.value=Y.state.directional,Zt.directionalLightShadows.value=Y.state.directionalShadow,Zt.spotLights.value=Y.state.spot,Zt.spotLightShadows.value=Y.state.spotShadow,Zt.rectAreaLights.value=Y.state.rectArea,Zt.ltc_1.value=Y.state.rectAreaLTC1,Zt.ltc_2.value=Y.state.rectAreaLTC2,Zt.pointLights.value=Y.state.point,Zt.pointLightShadows.value=Y.state.pointShadow,Zt.hemisphereLights.value=Y.state.hemi,Zt.directionalShadowMap.value=Y.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Zt.spotShadowMap.value=Y.state.spotShadowMap,Zt.spotLightMatrix.value=Y.state.spotLightMatrix,Zt.spotLightMap.value=Y.state.spotLightMap,Zt.pointShadowMap.value=Y.state.pointShadowMap,Zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=Kt,et.uniformsList=null,Kt}function bf(F){if(F.uniformsList===null){let X=F.currentProgram.getUniforms();F.uniformsList=Br.seqWithValue(X.seq,F.uniforms)}return F.uniformsList}function Sf(F,X){let tt=$.get(F);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function j0(F,X,tt,et,Y){X.isScene!==!0&&(X=xt),it.resetTextureUnits();let ut=X.fog,At=et.isMeshStandardMaterial?X.environment:null,zt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gs,Dt=(et.isMeshStandardMaterial?ft:vt).get(et.envMap||At),Qt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Kt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!tt.morphAttributes.position,de=!!tt.morphAttributes.normal,Ae=!!tt.morphAttributes.color,Be=Ii;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Be=M.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ee=De!==void 0?De.length:0,jt=$.get(et),ze=g.state.lights;if(rt===!0&&(q===!0||F!==S)){let dn=F===S&&et.id===w;mt.setState(et,F,dn)}let _e=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ze.state.version||jt.outputColorSpace!==zt||Y.isBatchedMesh&&jt.batching===!1||!Y.isBatchedMesh&&jt.batching===!0||Y.isBatchedMesh&&jt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&jt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&jt.instancing===!1||!Y.isInstancedMesh&&jt.instancing===!0||Y.isSkinnedMesh&&jt.skinning===!1||!Y.isSkinnedMesh&&jt.skinning===!0||Y.isInstancedMesh&&jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&jt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&jt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&jt.instancingMorph===!1&&Y.morphTexture!==null||jt.envMap!==Dt||et.fog===!0&&jt.fog!==ut||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==mt.numPlanes||jt.numIntersection!==mt.numIntersection)||jt.vertexAlphas!==Qt||jt.vertexTangents!==Kt||jt.morphTargets!==Zt||jt.morphNormals!==de||jt.morphColors!==Ae||jt.toneMapping!==Be||jt.morphTargetsCount!==Ee)&&(_e=!0):(_e=!0,jt.__version=et.version);let bn=jt.currentProgram;_e===!0&&(bn=fo(et,X,Y));let tr=!1,Sn=!1,Qr=!1,Ne=bn.getUniforms(),Ln=jt.uniforms;if(wt.useProgram(bn.program)&&(tr=!0,Sn=!0,Qr=!0),et.id!==w&&(w=et.id,Sn=!0),tr||S!==F){wt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ne.setValue(O,"projectionMatrix",F.projectionMatrix),Ne.setValue(O,"viewMatrix",F.matrixWorldInverse);let xn=Ne.map.cameraPosition;xn!==void 0&&xn.setValue(O,ot.setFromMatrixPosition(F.matrixWorld)),Lt.logarithmicDepthBuffer&&Ne.setValue(O,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ne.setValue(O,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,Sn=!0,Qr=!0)}if(Y.isSkinnedMesh){Ne.setOptional(O,Y,"bindMatrix"),Ne.setOptional(O,Y,"bindMatrixInverse");let dn=Y.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ne.setValue(O,"boneTexture",dn.boneTexture,it))}Y.isBatchedMesh&&(Ne.setOptional(O,Y,"batchingTexture"),Ne.setValue(O,"batchingTexture",Y._matricesTexture,it),Ne.setOptional(O,Y,"batchingIdTexture"),Ne.setValue(O,"batchingIdTexture",Y._indirectTexture,it),Ne.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ne.setValue(O,"batchingColorTexture",Y._colorsTexture,it));let Dn=tt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&lt.update(Y,tt,bn),(Sn||jt.receiveShadow!==Y.receiveShadow)&&(jt.receiveShadow=Y.receiveShadow,Ne.setValue(O,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ln.envMap.value=Dt,Ln.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Ln.envMapIntensity.value=X.environmentIntensity),Sn&&(Ne.setValue(O,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&J0(Ln,Qr),ut&&et.fog===!0&&nt.refreshFogUniforms(Ln,ut),nt.refreshMaterialUniforms(Ln,et,k,P,g.state.transmissionRenderTarget[F.id]),Br.upload(O,bf(jt),Ln,it)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Br.upload(O,bf(jt),Ln,it),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ne.setValue(O,"center",Y.center),Ne.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Ne.setValue(O,"normalMatrix",Y.normalMatrix),Ne.setValue(O,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let dn=et.uniformsGroups;for(let xn=0,Qc=dn.length;xn<Qc;xn++){let ls=dn[xn];re.update(ls,bn),re.bind(ls,bn)}}return bn}function J0(F,X){F.ambientLightColor.needsUpdate=X,F.lightProbe.needsUpdate=X,F.directionalLights.needsUpdate=X,F.directionalLightShadows.needsUpdate=X,F.pointLights.needsUpdate=X,F.pointLightShadows.needsUpdate=X,F.spotLights.needsUpdate=X,F.spotLightShadows.needsUpdate=X,F.rectAreaLights.needsUpdate=X,F.hemisphereLights.needsUpdate=X}function Q0(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,X,tt){let et=$.get(F);et.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),$.get(F.texture).__webglTexture=X,$.get(F.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,X){let tt=$.get(F);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0};let K0=O.createFramebuffer();this.setRenderTarget=function(F,X=0,tt=0){E=F,A=X,v=tt;let et=!0,Y=null,ut=!1,At=!1;if(F){let Dt=$.get(F);if(Dt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(O.FRAMEBUFFER,null),et=!1;else if(Dt.__webglFramebuffer===void 0)it.setupRenderTarget(F);else if(Dt.__hasExternalTextures)it.rebindTextures(F,$.get(F.texture).__webglTexture,$.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Zt=F.depthTexture;if(Dt.__boundDepthTexture!==Zt){if(Zt!==null&&$.has(Zt)&&(F.width!==Zt.image.width||F.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(F)}}let Qt=F.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);let Kt=$.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Kt[X])?Y=Kt[X][tt]:Y=Kt[X],ut=!0):F.samples>0&&it.useMultisampledRTT(F)===!1?Y=$.get(F).__webglMultisampledFramebuffer:Array.isArray(Kt)?Y=Kt[tt]:Y=Kt,b.copy(F.viewport),C.copy(F.scissor),D=F.scissorTest}else b.copy(J).multiplyScalar(k).floor(),C.copy(ct).multiplyScalar(k).floor(),D=_t;if(tt!==0&&(Y=K0),wt.bindFramebuffer(O.FRAMEBUFFER,Y)&&et&&wt.drawBuffers(F,Y),wt.viewport(b),wt.scissor(C),wt.setScissorTest(D),ut){let Dt=$.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,tt)}else if(At){let Dt=X;for(let Qt=0;Qt<F.textures.length;Qt++){let Kt=$.get(F.textures[Qt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Qt,Kt.__webglTexture,tt,Dt)}}else if(F!==null&&tt!==0){let Dt=$.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,tt)}w=-1},this.readRenderTargetPixels=function(F,X,tt,et,Y,ut,At,zt=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){wt.bindFramebuffer(O.FRAMEBUFFER,Dt);try{let Qt=F.textures[zt],Kt=Qt.format,Zt=Qt.type;if(!Lt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=F.width-et&&tt>=0&&tt<=F.height-Y&&(F.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+zt),O.readPixels(X,tt,et,Y,kt.convert(Kt),kt.convert(Zt),ut))}finally{let Qt=E!==null?$.get(E).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(F,X,tt,et,Y,ut,At,zt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt)if(X>=0&&X<=F.width-et&&tt>=0&&tt<=F.height-Y){wt.bindFramebuffer(O.FRAMEBUFFER,Dt);let Qt=F.textures[zt],Kt=Qt.format,Zt=Qt.type;if(!Lt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),F.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+zt),O.readPixels(X,tt,et,Y,kt.convert(Kt),kt.convert(Zt),0);let Ae=E!==null?$.get(E).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,Ae);let Be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yd(O,Be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.deleteBuffer(de),O.deleteSync(Be),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,X=null,tt=0){let et=Math.pow(2,-tt),Y=Math.floor(F.image.width*et),ut=Math.floor(F.image.height*et),At=X!==null?X.x:0,zt=X!==null?X.y:0;it.setTexture2D(F,0),O.copyTexSubImage2D(O.TEXTURE_2D,tt,0,0,At,zt,Y,ut),wt.unbindTexture()};let tg=O.createFramebuffer(),eg=O.createFramebuffer();this.copyTextureToTexture=function(F,X,tt=null,et=null,Y=0,ut=null){ut===null&&(Y!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=Y,Y=0):ut=0);let At,zt,Dt,Qt,Kt,Zt,de,Ae,Be,De=F.isCompressedTexture?F.mipmaps[ut]:F.image;if(tt!==null)At=tt.max.x-tt.min.x,zt=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,Qt=tt.min.x,Kt=tt.min.y,Zt=tt.isBox3?tt.min.z:0;else{let Dn=Math.pow(2,-Y);At=Math.floor(De.width*Dn),zt=Math.floor(De.height*Dn),F.isDataArrayTexture?Dt=De.depth:F.isData3DTexture?Dt=Math.floor(De.depth*Dn):Dt=1,Qt=0,Kt=0,Zt=0}et!==null?(de=et.x,Ae=et.y,Be=et.z):(de=0,Ae=0,Be=0);let Ee=kt.convert(X.format),jt=kt.convert(X.type),ze;X.isData3DTexture?(it.setTexture3D(X,0),ze=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(it.setTexture2DArray(X,0),ze=O.TEXTURE_2D_ARRAY):(it.setTexture2D(X,0),ze=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let _e=O.getParameter(O.UNPACK_ROW_LENGTH),bn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),tr=O.getParameter(O.UNPACK_SKIP_PIXELS),Sn=O.getParameter(O.UNPACK_SKIP_ROWS),Qr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,De.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,De.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Ne=F.isDataArrayTexture||F.isData3DTexture,Ln=X.isDataArrayTexture||X.isData3DTexture;if(F.isDepthTexture){let Dn=$.get(F),dn=$.get(X),xn=$.get(Dn.__renderTarget),Qc=$.get(dn.__renderTarget);wt.bindFramebuffer(O.READ_FRAMEBUFFER,xn.__webglFramebuffer),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qc.__webglFramebuffer);for(let ls=0;ls<Dt;ls++)Ne&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(F).__webglTexture,Y,Zt+ls),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(X).__webglTexture,ut,Be+ls)),O.blitFramebuffer(Qt,Kt,At,zt,de,Ae,At,zt,O.DEPTH_BUFFER_BIT,O.NEAREST);wt.bindFramebuffer(O.READ_FRAMEBUFFER,null),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||F.isRenderTargetTexture||$.has(F)){let Dn=$.get(F),dn=$.get(X);wt.bindFramebuffer(O.READ_FRAMEBUFFER,tg),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,eg);for(let xn=0;xn<Dt;xn++)Ne?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,Y,Zt+xn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,Y),Ln?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,ut,Be+xn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,ut),Y!==0?O.blitFramebuffer(Qt,Kt,At,zt,de,Ae,At,zt,O.COLOR_BUFFER_BIT,O.NEAREST):Ln?O.copyTexSubImage3D(ze,ut,de,Ae,Be+xn,Qt,Kt,At,zt):O.copyTexSubImage2D(ze,ut,de,Ae,Qt,Kt,At,zt);wt.bindFramebuffer(O.READ_FRAMEBUFFER,null),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ln?F.isDataTexture||F.isData3DTexture?O.texSubImage3D(ze,ut,de,Ae,Be,At,zt,Dt,Ee,jt,De.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,ut,de,Ae,Be,At,zt,Dt,Ee,De.data):O.texSubImage3D(ze,ut,de,Ae,Be,At,zt,Dt,Ee,jt,De):F.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,de,Ae,At,zt,Ee,jt,De.data):F.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,de,Ae,De.width,De.height,Ee,De.data):O.texSubImage2D(O.TEXTURE_2D,ut,de,Ae,At,zt,Ee,jt,De);O.pixelStorei(O.UNPACK_ROW_LENGTH,_e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,tr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Sn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qr),ut===0&&X.generateMipmaps&&O.generateMipmap(ze),wt.unbindTexture()},this.initRenderTarget=function(F){$.get(F).__webglFramebuffer===void 0&&it.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?it.setTextureCube(F,0):F.isData3DTexture?it.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?it.setTexture2DArray(F,0):it.setTexture2D(F,0),wt.unbindTexture()},this.resetState=function(){A=0,v=0,E=null,wt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var He=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,dc;function pc(){return dc||(dc=new li().load(He("stars.webp")),dc.wrapS=en),dc}var me={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},a={};for(let h in r)s[h]!==void 0&&(a[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:a});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},P_={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function yu(n){let t=P_[n];if(!t)throw new Error("Unknown texture format "+n);return t}function Ap(n){let t=yu(n).sample;return t==="unfilterable-float"&&me.hasFloat32Filterable?"float":t}var I_=0,Ds=class{constructor(t={}){this.id=I_++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return Ap(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=me.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;me.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:a=null,x:o=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=yu(this.format).bytes,h=r||Math.max(1,this.width>>e),f=a||Math.max(1,this.height>>e),p=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),u=t instanceof ArrayBuffer?t:t.buffer,d=t instanceof ArrayBuffer?0:t.byteOffset;me.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:o,y:c,z:i}},u,{offset:d,bytesPerRow:h*l,rowsPerImage:f},{width:h,height:f,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var Ep={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function L_(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!Ep[t[1]])throw new Error("Unsupported uniform type "+n);let e=Ep[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function Rp(n,t,e,i,s,r){let{base:a}=s,o=a.int?e:a.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){o[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(a.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){o[i]=r.r,o[i+1]=r.g,o[i+2]=r.b,a.n===4&&(o[i+3]=1);return}if(r.isVector2){o[i]=r.x,o[i+1]=r.y;return}if(r.isVector3){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){o[i]=r.x,o[i+1]=r.y,o[i+2]=r.z,o[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,a.n);c++)o[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var D_=0,ts=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=D_++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let o in e){let c=e[o],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,f=L_(l),p=f.base.align;r=Math.max(r,p),s=Math.ceil(s/p)*p;let u=f.count?Math.ceil(f.base.size/16)*16:f.base.size,d=f.count?u*f.count:f.base.size;this.layout[o]={offset:s,type:f,typeStr:l,stride:u,size:d},this.order.push(o),this.fields[o]={value:h!==void 0?h:F_(f)},s+=d}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(o,c)=>a.fields[c]&&a.fields[c].value,set:(o,c,l)=>(a.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let a=0;a<r.length;a++){let{name:o,o:c,type:l,stride:h,count:f,n:p}=r[a],u=s[o].value;if(typeof u=="number"){(l.base.int?i:l.base.uint?e:t)[c]=u;continue}if(f){if(!u)continue;if(typeof u[0]=="number"){let d=l.base.int?i:l.base.uint?e:t,m=Math.min(f,u.length/p);for(let x=0;x<m;x++){let g=c+x*h,y=x*p,_=Math.min(p,u.length-y);for(let M=0;M<_;M++)d[g+M]=u[y+M]}}else{let d=Math.min(f,u.length);for(let m=0;m<d;m++)Rp(t,e,i,c+m*h,l,u[m])}}else Rp(t,e,i,c,l,u)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=me.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let a=0;a<i.length;a++)if(i[a]!==s[a]){r=!0;break}return r&&(s.set(i),me.queue.writeBuffer(e,0,this.data)),e}};function F_(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var Up=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],U_=0,mc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:a=null}){this.id=U_++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[a||k_(r.structName)]={uniform:r}),this.isShaderModule=!0}};function k_(n){return n[0].toLowerCase()+n.slice(1)}function z_(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function Cp(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,a=o=>{o=o.trim();let c;if(c=/^!\s*(\w+)$/.exec(o))return!Pp(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(o)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(o)?o.split("||").some(l=>a(l)):/&&/.test(o)?o.split("&&").every(l=>a(l)):Pp(t[o])};for(let o of e){let c=o.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),f;l[1]==="ifdef"?f=t[l[2].trim()]!==void 0:l[1]==="ifndef"?f=t[l[2].trim()]===void 0:f=a(l[2]),s.push({active:h&&f,taken:f,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],f=!h.taken&&a(l[1]);h.active=h.parent&&f,h.taken=h.taken||f;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(o)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function Pp(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function Jn(n){return typeof n=="function"?n():n}function N_(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=Jn(t.storage),a=t.access||"read",o=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:a==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:a==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${a==="read"?"read":"read_write"}> ${n}: ${o};`}}if(t.storageTexture){let r=Jn(t.storageTexture),a=t.access||"write",o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:a==="write"?"write-only":a==="read"?"read-only":"read-write",format:r.format,viewDimension:o}},decl:`var ${n}: texture_storage_${o.replace("-","_")}<${r.format}, ${a}>;`}}if(t.texture){let r=Jn(t.texture),a=t.viewDimension||t.view?.dimension||r.defaultViewDimension,o=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(a);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${a.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:o,viewDimension:a,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function B_(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:Jn(n.uniformBuffer)};if(n.storage){let t=Jn(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return Jn(n.storageTexture).view(n.view||{dimension:n.viewDimension||Jn(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=Jn(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?me.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var kp=0,zp=1,Np=2,Bp=3,O_=4;function V_(n){return n.uniform?kp:n.uniformBuffer?zp:n.storage?Np:n.storageTexture||n.texture?Bp:O_}var G_=4,Ip=new Map;function H_(n,t){let e=JSON.stringify(n),i=Ip.get(e);return i||(i=me.device.createBindGroupLayout({label:t,entries:n}),Ip.set(e,i)),i}var Na=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(o=>N_(o,t[o],e)),s)for(let o=0;o<this.names.length;o++){let c=this.described[o].layout,l=s[this.names[o]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let o=0;o<this.names.length;o++){let c=this.described[o];r.has(this.names[o])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=H_(this.described.map((o,c)=>({binding:c,...o.layout})),i),this.group=null;let a=this.names.length;this._specs=this.names.map(o=>t[o]),this._kinds=this._specs.map(V_),this._blocks=this._specs.filter(o=>o.uniform).map(o=>o.uniform),this._objs=new Array(a).fill(null),this._vers=new Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,a=e.length;for(let h=0;h<a;h++){let f=e[h],p=null,u=0;switch(i[h]){case kp:p=f.uniform;break;case zp:p=Jn(f.uniformBuffer);break;case Np:p=Jn(f.storage),p.getGPU&&(p.getGPU(),u=p.version);break;case Bp:p=Jn(f.storageTexture||f.texture),p&&p.getGPU&&(p.getGPU(),u=p.version);break;default:p=f.sampler}s[h]=p,r[h]=u}let o=this._blocks;for(let h=0;h<o.length;h++)o[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let f=c[h];if(!(f===this._entry||!this._matches(f)))return this._entry=f,this.group=f.group,this.group}let l=new Array(a);for(let h=0;h<a;h++)l[h]={binding:h,resource:B_(e[h])};return this.group=me.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>G_&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let a=0;a<e.length;a++)if(e[a]!==s[a]||i[a]!==r[a])return!1;return!0}},vu=null,Vr=null;function Op(n){vu=n,Vr=null}function Vp(n){if(Vr||(Vr={}),!Vr[n]){let t={frame:{uniform:vu}};for(let[e,i,s]of Up)t[e]={sampler:i,samplerType:s};Vr[n]=new Na(t,n,"group0-"+n)}return Vr[n]}var Lp=new WeakMap;function Gp(n,t="render"){if(n===vu)return Vp(t);let e=Lp.get(n);if(e||Lp.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,a]of Up)i[s]={sampler:r,samplerType:a};e[t]=new Na(i,t,"group0-"+n.label)}return e[t]}function Hp({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:a=""}){let o=z_(n),c={};for(let m of o)for(let x in m.bindings){if(c[x]&&c[x]!==m.bindings[x]&&!W_(c[x],m.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${m.name})`);c[x]=m.bindings[x]}for(let m in t)c[m]=t[m];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let m="";for(let v of o)m+=v.code+`
`;let x=Cp(m+e,i),g=Dp(x,"vs"),y=/@fragment\s+fn\s+fs\b/.test(x)?Dp(x,"fs"):null;l={};for(let v in c)!g.has(v)&&(!y||y.has(v))?l[v]="fragment":y&&!y.has(v)&&g.has(v)&&(l[v]="vertex");h=new Set;let _=me.limits||{},M=(_.maxUniformBuffersPerShaderStage||12)-2,T={vertex:_.maxStorageBuffersInVertexStage??4,fragment:_.maxStorageBuffersInFragmentStage??_.maxStorageBuffersPerShaderStage??8},A=(v,E)=>!l[v]||l[v]===E;for(let v of["fragment","vertex"]){let E=Object.keys(c).filter(b=>c[b].uniform&&A(b,v)&&!h.has(b)),w=Object.keys(c).filter(b=>(c[b].storage||h.has(b))&&A(b,v)).length;E.sort((b,C)=>(l[b]===v?0:1)-(l[C]===v?0:1));let S=E.length;for(let b of E){if(S<=M||w>=T[v])break;h.add(b),w++,S--}}}let f=new Na(c,s,r+".g1",l,h),p=Vp(s),u=[...new Set([...p.structs(),...f.structs()])],d="";me.features.has("shader-f16")&&i.F16&&(d+=`enable f16;
`),i.CLIP_DISTANCES&&(d+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(a)||(d+=`diagnostic( off, derivative_uniformity );
`),d+=a,d+=u.map(m=>m.wgsl).join(`
`)+`
`,d+=p.declarations(0)+`
`,d+=f.declarations(1)+`
`;for(let m of o)d+=`// ---- ${m.name}
${m.code}
`;return d+=e,{code:Cp(d,i),bindings:f,group0:p,modules:o}}function Dp(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let p=n[h];if(p==="{")l++;else if(p==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,a=[t],o=new Set;for(;a.length;){let c=a.pop();if(!(o.has(c)||!e.has(c))){o.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!o.has(l)&&a.push(l)}}return r}function W_(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var Fp=new Map;function Wp(n,t){let e=Fp.get(n);return e||(e=me.device.createShaderModule({label:t,code:n}),Fp.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(a=>a.type==="error");if(!s.length)return;let r=n.split(`
`);for(let a of s){let o=Math.max(0,a.lineNum-4),c=Math.min(r.length,a.lineNum+2),l=r.slice(o,c).map((h,f)=>`${o+f+1}${o+f+1===a.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${a.lineNum}:${a.linePos}): ${a.message}
${l}`)}}),e)}var dw=Math.PI/180,pw=180/Math.PI,q_=[];for(let n=0;n<256;n++)q_[n]=(n<16?"0":"")+n.toString(16);var Bn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bn.prototype.isVector2=!0;var di=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=X_}static slerpFlat(t,e,i,s,r,a,o){let c=new n().fromArray(i,s),l=new n().fromArray(r,a);c.slerp(l,o).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),f=Math.sin(s/2),p=Math.sin(r/2);switch(a){case"XYZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"YXZ":this._x=h*c*l+o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"ZXY":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l-h*f*p;break;case"ZYX":this._x=h*c*l-o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l+h*f*p;break;case"YZX":this._x=h*c*l+o*f*p,this._y=o*f*l+h*c*p,this._z=o*c*p-h*f*l,this._w=o*c*l-h*f*p;break;case"XZY":this._x=h*c*l-o*f*p,this._y=o*f*l-h*c*p,this._z=o*c*p+h*f*l,this._w=o*c*l+h*f*p;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+a)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,f=t._w;if(o<0&&(c=-c,l=-l,h=-h,f=-f,o=-o),o>=1)return this;let p=1-o*o;if(p<=Number.EPSILON){let g=1-e;return this._w=g*a+e*f,this._x=g*i+e*c,this._y=g*s+e*l,this._z=g*r+e*h,this.normalize()}let u=Math.sqrt(p),d=Math.atan2(u,o),m=Math.sin((1-e)*d)/u,x=Math.sin(e*d)/u;return this._w=a*m+f*x,this._x=i*m+c*x,this._y=s*m+l*x,this._z=r*m+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function X_(){}di.prototype.isQuaternion=!0;var qp=new di,se=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion(qp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};se.prototype.isVector3=!0;var Fs=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fs.prototype.isVector4=!0;var Us=2001,_u=new se,es=new se,gc=new se,En=new se,Y_=new di,Xp=new se(1,1,1),Yp=new se,Qn=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x)}set(t,e,i,s,r,a,o,c,l,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/_u.setFromMatrixColumn(t,0).length(),r=1/_u.setFromMatrixColumn(t,1).length(),a=1/_u.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(Yp,Y_.setFromEuler(t,!1),Xp)}makeRotationFromQuaternion(t){return this.compose(Yp,t,Xp)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),es.crossVectors(i,En),es.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),es.crossVectors(i,En)),es.normalize(),gc.crossVectors(En,es),s[0]=es.x,s[4]=gc.x,s[8]=En.x,s[1]=es.y,s[5]=gc.y,s[9]=En.y,s[2]=es.z,s[6]=gc.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],m=i[6],x=i[10],g=i[14],y=i[3],_=i[7],M=i[11],T=i[15],A=s[0],v=s[4],E=s[8],w=s[12],S=s[1],b=s[5],C=s[9],D=s[13],I=s[2],z=s[6],L=s[10],P=s[14],k=s[3],V=s[7],N=s[11],J=s[15];return r[0]=a*A+o*S+c*I+l*k,r[4]=a*v+o*b+c*z+l*V,r[8]=a*E+o*C+c*L+l*N,r[12]=a*w+o*D+c*P+l*J,r[1]=h*A+f*S+p*I+u*k,r[5]=h*v+f*b+p*z+u*V,r[9]=h*E+f*C+p*L+u*N,r[13]=h*w+f*D+p*P+u*J,r[2]=d*A+m*S+x*I+g*k,r[6]=d*v+m*b+x*z+g*V,r[10]=d*E+m*C+x*L+g*N,r[14]=d*w+m*D+x*P+g*J,r[3]=y*A+_*S+M*I+T*k,r[7]=y*v+_*b+M*z+T*V,r[11]=y*E+_*C+M*L+T*N,r[15]=y*w+_*D+M*P+T*J,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15],y=p*g-u*x,_=f*g-u*m,M=f*x-p*m,T=h*g-u*d,A=h*x-p*d,v=h*m-f*d;return e*(o*y-c*_+l*M)-i*(a*y-c*T+l*A)+s*(a*_-o*T+l*v)-r*(a*M-o*A+c*v)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],y=e*o-i*a,_=e*c-s*a,M=e*l-r*a,T=i*c-s*o,A=i*l-r*o,v=s*l-r*c,E=h*m-f*d,w=h*x-p*d,S=h*g-u*d,b=f*x-p*m,C=f*g-u*m,D=p*g-u*x,I=y*D-_*C+M*b+T*S-A*w+v*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(o*D-c*C+l*b)*z,t[1]=(s*C-i*D-r*b)*z,t[2]=(m*v-x*A+g*T)*z,t[3]=(p*A-f*v-u*T)*z,t[4]=(c*S-a*D-l*w)*z,t[5]=(e*D-s*S+r*w)*z,t[6]=(x*M-d*v-g*_)*z,t[7]=(h*v-p*M+u*_)*z,t[8]=(a*C-o*S+l*E)*z,t[9]=(i*S-e*C-r*E)*z,t[10]=(d*A-m*M+g*y)*z,t[11]=(f*M-h*A-u*y)*z,t[12]=(o*w-a*b-c*E)*z,t[13]=(e*b-i*w+s*E)*z,t[14]=(m*_-d*T-x*y)*z,t[15]=(h*T-f*_+p*y)*z,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,u=r*h,d=r*f,m=a*h,x=a*f,g=o*f,y=c*l,_=c*h,M=c*f,T=i.x,A=i.y,v=i.z;return s[0]=(1-(m+g))*T,s[1]=(u+M)*T,s[2]=(d-_)*T,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(p+g))*A,s[6]=(x+y)*A,s[7]=0,s[8]=(d+_)*v,s[9]=(x-y)*v,s[10]=(1-(p+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),a=Math.hypot(s[4],s[5],s[6]),o=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=Z_.copy(this),l=c.elements,h=1/r,f=1/a,p=1/o;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=f,l[5]*=f,l[6]*=f,l[8]*=p,l[9]*=p,l[10]*=p,e.setFromRotationMatrix(c),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Us,c=!0){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,m,x=a===1/0;if(c){if(o!==Us)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");d=x?0:r/(a-r),m=x?r:a*r/(a-r)}else o===Us?(d=x?-1:-a/(a-r),m=x?-r:-a*r/(a-r)):(d=x?-1:-(a+r)/(a-r),m=x?-2*r:-2*a*r/(a-r));return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Us,c=!0){let l=this.elements,h=1/(e-t),f=1/(i-s),p=1/(a-r),u=(e+t)*h,d=(i+s)*f,m,x;return c?(m=a*p,x=p):o===Us?(m=-r*p,x=-p):(m=-(a+r)*p,x=-2*p),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};Qn.prototype.isMatrix4=!0;var Z_=new Qn;var Zp=new Qn,$p=new di,Gr=n=>Math.max(-1,Math.min(1,n)),Ba=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=$_}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10],d=.9999999;switch(e){case"XYZ":this._y=Math.asin(Gr(o)),Math.abs(o)<d?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gr(h)),Math.abs(h)<d?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gr(p)),Math.abs(p)<d?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gr(f)),Math.abs(f)<d?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gr(c)),Math.abs(c)<d?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Gr(a)),Math.abs(a)<d?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $p.setFromEuler(this),this.setFromQuaternion($p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function $_(){}Ba.DEFAULT_ORDER="XYZ";Ba.prototype.isEuler=!0;var ks=class n{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],m=s[0],x=s[3],g=s[6],y=s[1],_=s[4],M=s[7],T=s[2],A=s[5],v=s[8];return r[0]=a*m+o*y+c*T,r[3]=a*x+o*_+c*A,r[6]=a*g+o*M+c*v,r[1]=l*m+h*y+f*T,r[4]=l*x+h*_+f*A,r[7]=l*g+h*M+f*v,r[2]=p*m+u*y+d*T,r[5]=p*x+u*_+d*A,r[8]=p*g+u*M+d*v,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,u=l*r-a*c,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(s*l-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(i*c-l*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1)}scale(t,e){return this.premultiply(Mu.makeScale(t,e))}rotate(t){return this.premultiply(Mu.makeRotation(-t))}translate(t,e){return this.premultiply(Mu.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};ks.prototype.isMatrix3=!0;var Mu=new ks;var pi="srgb",Va="srgb-linear",zs=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Rn=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,Oa=n=>Math.max(0,Math.min(1,n)),j_=(n,t)=>(n%t+t)%t;function bu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xc={h:0,s:0,l:0},mi=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=Va){return s===pi&&(t=zs(t),e=zs(e),i=zs(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=Va){if(t=j_(t,1),e=Oa(e),i=Oa(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;return this.setRGB(bu(a,r,t+1/3),bu(a,r,t),bu(a,r,t-1/3),s)}setStyle(t,e=pi){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(Su[t.toLowerCase()]!==void 0)return this.setHex(Su[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=pi){let e=this.r,i=this.g,s=this.b;return t===pi&&(e=Rn(e),i=Rn(i),s=Rn(s)),Math.round(Oa(e)*255)*65536+Math.round(Oa(i)*255)*256+Math.round(Oa(s)*255)}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Va){let i=this.r,s=this.g,r=this.b;e===pi&&(i=Rn(i),s=Rn(s),r=Rn(r));let a=Math.max(i,s,r),o=Math.min(i,s,r),c=0,l=0,h=(o+a)/2;if(o!==a){let f=a-o;l=h<=.5?f/(a+o):f/(2-a-o),a===i?c=(s-r)/f+(s<r?6:0):a===s?c=(r-i)/f+2:c=(i-s)/f+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Va){return t.r=this.r,t.g=this.g,t.b=this.b,e===pi&&(t.r=Rn(t.r),t.g=Rn(t.g),t.b=Rn(t.b)),t}getStyle(t=pi){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(xc),this.setHSL(xc.h+t,xc.s+e,xc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};mi.prototype.isColor=!0;var Su={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};mi.NAMES=Su;var gi=new se,Di=Array.from({length:8},()=>new se),Ns=class n{constructor(t=new se(1/0,1/0,1/0),e=new se(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return gi.copy(e).multiplyScalar(.5),this.min.copy(t).sub(gi),this.max.copy(t).add(gi),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(gi.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),jp.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(jp)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return Di[0].set(e.x,e.y,e.z).applyMatrix4(t),Di[1].set(e.x,e.y,i.z).applyMatrix4(t),Di[2].set(e.x,i.y,e.z).applyMatrix4(t),Di[3].set(e.x,i.y,i.z).applyMatrix4(t),Di[4].set(i.x,e.y,e.z).applyMatrix4(t),Di[5].set(i.x,e.y,i.z).applyMatrix4(t),Di[6].set(i.x,i.y,e.z).applyMatrix4(t),Di[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(Di)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};Ns.prototype.isBox3=!0;var jp=new Ns;var J_=new Ns,wu=new se,Ga=class n{constructor(t=new se,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):J_.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wu.subVectors(t,this.center);let e=wu.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wu,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};Ga.prototype.isSphere=!0;var Jp=new se,Q_=new se,K_=new ks,Ha=class n{constructor(t=new se(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=Jp.subVectors(i,e).cross(Q_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||K_.getNormalMatrix(t),s=this.coplanarPoint(Jp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};Ha.prototype.isPlane=!0;var yc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let a=this.getPoint(r/t);s+=a.distanceTo(i),e.push(s),i=a}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],a=0,o=s-1;for(;a<=o;){let f=Math.floor(a+(o-a)/2),p=i[f]-r;if(p<0)a=f+1;else if(p>0)o=f-1;else{o=f;break}}let c=o;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new se){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),a=this.getPoint(s),o=this.getPoint(r);return e.copy(o).sub(a).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new se,s=[],r=[],a=[],o=new se,c=new Qn;for(let u=0;u<=t;u++)s[u]=this.getTangentAt(u/t,new se);r[0]=new se,a[0]=new se;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Math.max(-1,Math.min(1,s[u-1].dot(s[u]))));r[u].applyMatrix4(c.makeRotationAxis(o,d))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}};function Qp(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function Tu(n,t,e,i,s,r){Qp(n,e,i,r*(i-t),r*(s-e))}function Au(n,t,e,i,s,r,a,o){let c=(e-t)/r-(i-t)/(r+a)+(i-e)/a,l=(i-e)/a-(s-e)/(a+o)+(s-i)/o;c*=a,l*=a,Qp(n,e,i,c,l)}var Eu=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),Ru=[0,0,0,0],Cu=[0,0,0,0],Pu=[0,0,0,0],e2=new se,n2=new se,vc=class n extends yc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new se){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:c=e2.subVectors(i[0],i[1]).add(i[0]);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:l=n2.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);d<1e-4&&(d=1),u<1e-4&&(u=d),m<1e-4&&(m=d),Au(Ru,c.x,h.x,f.x,l.x,u,d,m),Au(Cu,c.y,h.y,f.y,l.y,u,d,m),Au(Pu,c.z,h.z,f.z,l.z,u,d,m)}else Tu(Ru,c.x,h.x,f.x,l.x,this.tension),Tu(Cu,c.y,h.y,f.y,l.y,this.tension),Tu(Pu,c.z,h.z,f.z,l.z,this.tension);return e.set(Eu(Ru,o),Eu(Cu,o),Eu(Pu,o))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};vc.prototype.isCatmullRomCurve3=!0;var i2=new Float32Array(1),jw=new Uint32Array(i2.buffer);var s2={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new se],near:["f32",.1],prevCameraPos:["vec3f",new se],far:["f32",6e4],resolution:["vec2f",new Bn(1,1)],invResolution:["vec2f",new Bn(1,1)],outputResolution:["vec2f",new Bn(1,1)],jitter:["vec2f",new Bn],prevJitter:["vec2f",new Bn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new se(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new mi(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new mi(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new mi(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new se(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new se(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Bn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new Fs]};var Wa=new ts("Frame",s2,{label:"frame"});Op(Wa);var fn=Wa.fields,C3={time:fn.time,dt:fn.dt,seaLevel:fn.seaLevel,sunDir:fn.sunDir,sunColor:fn.sunColor,skyIrradiance:fn.skyIrradiance,horizonColor:fn.horizonColor,waterAbsorption:fn.waterAbsorption,waterScattering:fn.waterScattering,cameraUnderwater:fn.cameraUnderwater,cameraWaterHeight:fn.cameraWaterHeight,exposure:fn.exposure,windDir:fn.windDir,windSpeed:fn.windSpeed,night:fn.night,envIntensity:fn.envIntensity};var P3=new Qn;var Kp=new mc({name:"common",code:`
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
`});function tm(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var r2=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Bs=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:a="none",defines:o={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:f=0,writeMasks:p=null,blends:u=null}){this.label=t,this.colorFormats=r;let d=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,m=Hp({modules:[Kp,...e],bindings:i,code:r2.replace("FS_DEPTH",f.toFixed(6))+d,defines:o,stage:"render",label:t});this.source=m.code,this.bindings=m.bindings;let x=Wp(m.code,t),g={label:t,layout:me.device.createPipelineLayout({bindGroupLayouts:[m.group0.layout,m.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((y,_)=>({format:y,blend:tm(u?u[_]:_===0?a:"none"),writeMask:p?p[_]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(g.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=me.renderPipeline(g),this.timestampWrites=null}get pipeline(){return me.ready(this.handle)}draw(t,e=Wa){t.setPipeline(me.ready(this.handle)),t.setBindGroup(0,Gp(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=Wa,depthView:r=null,encoder:a=me.getEncoder()}={}){let o=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:o.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=a.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var em=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
`;var qa=[0,0,0,1],nm=async n=>{let t=await createImageBitmap(await(await fetch(He(n))).blob()),{width:e,height:i}=t,s=new Ds({width:e,height:i,usage:["sample","copyDst","render"]});return me.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function im(n=!1){let t=document.createElement("canvas");t.id="starfield",await me.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(me.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new Ds({format:me.format,usage:["render","copySrc"]}));let[a,o]=await Promise.all([nm("milkyway.jpg"),nm("stars.webp")]),c=new Ds({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new ts("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32"}),h=new Bs({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:a},points:{texture:o},grain:{texture:c}},code:em}),f=()=>new Ds({format:"rgba16float",usage:["sample","render"]}),p=f(),u=f(),d=f(),m=Array.from({length:6},f),x=new Bs({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:p},prev:{texture:()=>u}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),g=m.map((E,w)=>new Bs({label:"Bloom "+w,bindings:{src:{texture:()=>w?m[w-1]:d}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),y={hole:{uniform:l},hdr:{texture:()=>d},grain:{texture:c}};m.forEach((E,w)=>y["mip"+w]={texture:E});let _=new Bs({label:"Filmic response",bindings:y,colorFormats:[me.format],code:`
 fn fragment(input: FSIn)->vec4f{
  let p=input.uv;
  var x=textureSampleLevel(hdr,smpLinearClamp,p,0.).rgb;
  let m=textureSampleLevel(mip0,smpLinearClamp,p,0.).rgb;
  let haze=.09*m+.08*textureSampleLevel(mip1,smpLinearClamp,p,0.).rgb+
   .1*textureSampleLevel(mip2,smpLinearClamp,p,0.).rgb+.12*textureSampleLevel(mip3,smpLinearClamp,p,0.).rgb+
   .14*textureSampleLevel(mip4,smpLinearClamp,p,0.).rgb+.17*textureSampleLevel(mip5,smpLinearClamp,p,0.).rgb;
  x=max(x+.2*(x-m),vec3f(0.))+max(haze-vec3f(.006),vec3f(0.))*vec3f(.53,.43,.33)*smoothstep(.018,.125,haze.r);
  x=vec3f(1.)-exp(-x*hole.exposure);
  x=pow(x,vec3f(.58))*vec3f(1.,.995,.98)+vec3f(.012,.019,.036);
  let noise=textureSampleLevel(grain,smpLinearRepeat,input.pos.xy/512.,0.).r-.5;
  return vec4f(x*(1.-.56*dot(p-.5,p-.5))+vec3f(noise*.016),1.);
 }`});if(await me.pipelinesReady(),[h,x,...g,_].some(E=>!E.pipeline))throw new Error("starfield pipeline unavailable");let M="",T=0,A=!1;me.device.lost.then(()=>A=!0),me.device.addEventListener("uncapturederror",()=>A=!0);let v=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let E of[p,u,d,...m])E.destroy();M="",T=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(E,w,S,b,C,D,I,z,L,P,k,V){if(A)throw new Error("WebGPU device lost");if(e)return;(E!==t.width||w!==t.height)&&(t.width=E,t.height=w);let N=Math.max(2,Math.round(E*k)),J=Math.max(2,Math.round(w*k)),ct=V+[...S.elements,E,w,N,C,D,I].map(rt=>rt.toFixed(5)).join(",");T=M===ct?T+1:0,M=ct,p.resize(N,J),d.resize(E,w),u.resize(E,w);let[_t,Gt]=v[T%8];Object.assign(l.values,{camera:S,span:[b.x,-b.y],jitter:[_t/N,Gt/J],spin:D,radius:C,latitude:I,inner:z,delta:V==="ultra"?.057:V==="economy"?.16:T>2?.069:k<.88?.146:.102,t:L,history:Math.min(.84,T/(T+1)),exposure:P}),me.beginFrame(),h.render({colorViews:[p],clear:qa}),x.render({colorViews:[d],clear:qa});for(let rt=0;rt<m.length;rt++){let q=m[rt];q.resize(Math.max(E>>rt+1,2),Math.max(w>>rt+1,2)),g[rt].render({colorViews:[q],clear:qa})}if(n){s.resize(E,w)&&(i?.destroy(),i=null);let rt=Math.ceil(E/64)*256;i??=me.device.createBuffer({size:rt*w,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),_.render({colorViews:[s],clear:qa}),me.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:rt},[E,w])}else _.render({colorViews:[me.context.getCurrentTexture().createView()],clear:qa});me.submit(),[u,d]=[d,u],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let rt=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(rt,rt.length/(w*4),w),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{A=!0})):t.dataset.ready||(t.dataset.ready="pending",me.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{A=!0}))}}}var sm=`in vec2 uv0;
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
`;var rm=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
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
`;var am=`precision highp float;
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
`;var Z=(...n)=>new G(...n),st=It.clamp,ke=n=>1+Math.sqrt(1-n*n);function Cn(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var h2="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function om(n){let t=new uc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),a=null,o=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(o=!0,im(!!s).then(q=>{a=q,n.before(q.canvas)}).catch(q=>console.warn("Using WebGL 2",q)).finally(()=>o=!1)),c==="webgl"&&(s=!1);let l=new vs,h=new nn(54,1,.025,1e5),f=new li,p=f.load(He("orbit.webp")),u=pc(),d=null,m=new cn(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,ui);m.wrapS=m.wrapT=en,m.magFilter=m.minFilter=Ve,m.needsUpdate=!0;let x=(q=1)=>new Un(1,1,{count:q,type:Ki,depthBuffer:!1}),g=x(2),y=x(),_=Array.from({length:6},()=>[x(),x()]),M={basis:{value:new te},size:{value:new Vt},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function T(q,Q){let ot={...M};for(let $t in Q)ot[$t]={value:Q[$t]};let dt=new Re({glslVersion:ka,vertexShader:h2,fragmentShader:q,uniforms:ot,depthWrite:!1,depthTest:!1}),xt=new ee(new hn(2,2),dt);return xt.frustumCulled=!1,xt}let A=T(rm),v=T(am,{disks:g.textures[0],skies:g.textures[1],galaxy:d,stars:u,grit:m}),E=new te().setFromMatrix4(new Wt().makeRotationFromEuler(new le(-.114,.072,-.145,"ZXY"))).transpose(),w=T(sm,{home:E,wide:p,field:u,exposure:1}),S=T(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new Vt}),b=T(`in vec2 uv0;out vec4 color;
 uniform sampler2D src,b0,b1,b2,b3,b4,b5,grit;
 uniform float exposure;
 void main(){
  vec3 x=texture(src,uv0).rgb;
  vec3 sharp=x-texture(b0,uv0).rgb;
  vec3 haze=texture(b0,uv0).rgb*.09+texture(b1,uv0).rgb*.08+texture(b2,uv0).rgb*.1+texture(b3,uv0).rgb*.12+texture(b4,uv0).rgb*.14+texture(b5,uv0).rgb*.17;
  x=max(x+.15*sharp,0.)+max(haze-vec3(.006),vec3(0.))*vec3(.53,.43,.33)*smoothstep(.018,.125,haze.r);
  x=1.-exp(-x*exposure);
  x=pow(x,vec3(.58))*vec3(1.,.995,.98)+vec3(.012,.019,.036);
  x*=1.-.56*dot(uv0-.5,uv0-.5);
  color=vec4(x+(texture(grit,gl_FragCoord.xy/512.).r-.5)*.016,1.);
 }`,{src:y.texture,grit:m,exposure:1.04,...Object.fromEntries(_.map((q,Q)=>["b"+Q,q[1].texture]))}),C="adaptive",D="Initializing",I,z,L="",P=0,k=s?.34:.95;function V(){let q=C==="ultra",Q=C==="economy",ot=q?s?235e4:6e6:Q?11e5:s?145e4:34e5,dt=q?1.42:Q?.74:1,xt=q?2.75:Q?1.1:s?1.35:2,$t=Math.min(devicePixelRatio*dt,xt,Math.sqrt(ot/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));I=Math.round(innerWidth*$t),z=Math.round(innerHeight*$t),t.setSize(I,z,!1),h.aspect=I/z,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Bt=2*Math.tan(h.fov*Math.PI/360);M.size.value.set(Bt*h.aspect,Bt),L=""}t.autoClear=!1,V(),window.addEventListener("resize",V);function N(q,Q){t.setRenderTarget(Q),t.render(q,h)}let J=0;function ct(q,Q,ot,dt,xt,$t=1,Bt=!1,O=!1){let qt=M.basis.value;qt.setFromMatrix4(new Wt().makeRotationFromQuaternion(xt)),M.r0.value=Q,M.elev.value=dt,M.a.value=ot;let Pt=C==="ultra",Lt=C==="economy",wt=Pt?1:Lt?.48:s?.66:k;if(O){D="WebGL 2 \xB7 Solar System",w.material.uniforms.exposure.value=-1,N(w,null),t.clearDepth(),t.render(l,h),L="";return}if(a)try{if(a.render(I,z,qt,M.size.value,Q,ot,dt,Cn(ot),q,$t,wt,C),a.canvas.dataset.ready==="yes"){D="starfield \xB7 WebGPU",t.setRenderTarget(null),t.clear(),t.render(l,h);return}}catch(ft){a.canvas.remove(),a=null,console.warn("WebGL 2 fallback",ft)}if(!r||o||a||s&&!Bt&&!Pt&&Math.abs(ot-.94)<.001){D=o?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",w.material.uniforms.exposure.value=$t,N(w,null),t.clearDepth(),t.render(l,h),L="";return}D="WebGL 2 \xB7 Kerr tracer",d||(d=f.load(He("milkyway.jpg")),d.wrapS=en,v.material.uniforms.galaxy.value=d);let B=[...qt.elements,Q,ot,dt,I,z].map(ft=>ft.toFixed(5)).join(","),$=B!==L;J=$?0:J+1;let it=J===2&&!Lt&&!Pt,vt=M;if(vt.a.value=ot,vt.inner.value=Cn(ot),vt.r0.value=Q,vt.time.value=q,vt.elev.value=dt,$||it||Bt){let ft=it||Bt?Math.min(1,(s?900:2300)/I):Pt?1:s?Math.min(.4,k):wt,U=Math.round(I*ft),R=Math.round(z*ft);g.setSize(U,R),y.setSize(U,R),vt.stepAngle.value=it||Bt||Pt?.052:s||Lt||k<.89?.154:.102,N(A,g),L=B}if($||it||Bt||!s||q-P>.5){N(v,y),P=q;let ft=y,U=S.material.uniforms;_.forEach(([R,W],j)=>{let nt=Math.max(2,y.width>>j+1),K=Math.max(2,y.height>>j+1);R.setSize(nt,K),W.setSize(nt,K),U.src.value=ft.texture,U.shift.value.set(.82/nt,0),N(S,R),U.src.value=R.texture,U.shift.value.set(0,.82/K),N(S,W),ft=W})}b.material.uniforms.exposure.value=$t,N(b,null),t.clearDepth(),t.render(l,h)}function _t(q){let Q=!q||C==="ultra"?1:C==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(k*10)/10)),ot=Math.round(I*Q),dt=Math.round(z*Q);(n.width!==ot||n.height!==dt)&&t.setSize(ot,dt,!1)}function Gt(){for(let q of[g,y,..._.flat()])q.dispose();a?.suspend(),d&&(d.dispose(),v.material.uniforms.galaxy.value=null,d=null),u.dispose(),p.dispose(),m.dispose(),t.renderLists.dispose(),L="",J=0,D="Local atmosphere \xB7 WebGL 2"}function rt(){a?.canvas.remove(),a=null,L="",V()}return{renderer:t,camera:h,scene:l,render:ct,suspend:Gt,surfaceSize:_t,slow:s,restore:rt,profile:q=>{C=q,V()},ultra:()=>C==="ultra",backend:()=>D+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>p.image?.width,quality:q=>k=q}}var Kn={z:5.56,radius:.65,rim:.775,outerY:-1.062},Iu=.86,Lu=.483,Hr=[-Iu,1.304,Lu-.032],Du=[0,1.438,-26.19],lm=3.194,ns=8.205;function Fu(n){return n?-.82:-.988}var cm=18.5/178.39099;var Uu=(n,t=!1)=>(t?.017:.005)*n;var Os=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*.24+e.seconds*18e-5,.12);function Xa(n,t,e,i,s=!1,r=null,a=null,o=100){let c=n.clone(),l=[],h=0,f=null,p=r?.clone()||n.clone().setScalar(0);function u(L,P,k={}){l.push({start:c,end:c,length:0,time:h,seconds:L,rate0:0,rate1:0,label:P,...k}),h+=L}p.length()*i>.001&&(u(2,"Arresting drift",{brake:!0}),l[0].rate0=p.length()*i,c=c.clone().addScaledVector(p,1/4.4));let d=c.clone().sub(t).multiplyScalar(i),m=d.dot(e),x=d.clone().addScaledVector(e,-m);function g(L,P,k,V){let N=L.distanceTo(c)*i;if(N<1e-5)return;let J=2*N/(P+k),ct=L.clone().sub(c).normalize().multiplyScalar((k-P)/J);l.push({start:c,end:L,length:N,time:h,seconds:J,rate0:P,rate1:k,label:V,accel:ct}),h+=J,c=L}function y(L,P,k){let V=Math.min(P,Math.sqrt(L.distanceTo(c)*i*.022)),N=c.clone();g(N.clone().lerp(L,.15),0,V,k),g(N.clone().lerp(L,.85),V,V,k),g(L,V,0,k)}let _=L=>t.clone().addScaledVector(e,L/i),M=c.distanceTo(t)*i,T=s?86:Math.max(15,Math.min(105,M)),A=_(T),v=A.clone().sub(c).multiplyScalar(i),E=d.clone().addScaledVector(v,Math.max(0,Math.min(1,-d.dot(v)/Math.max(v.lengthSq(),1e-10)))),w=(m<0||m<46&&x.length()>3)&&E.length()<45;if(w){let L=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),P=55;if(M<65)y(_(m).addScaledVector(L,55/i),1.5,"Ring clearance");else for(;P<400;P+=5){let k=v.clone().addScaledVector(L,P);if(d.clone().addScaledVector(k,Math.max(0,Math.min(1,-d.dot(k)/k.lengthSq()))).length()>45)break}A.addScaledVector(L,P/i)}let S=c.distanceTo(A)*i,b=Math.max(0,o-Os({legs:l})-1.6),C=Uu(i,!0),D=Math.min(.12*i,Math.sqrt(S*C),b/(2*.24));if(S>=36&&M>105&&D>.5){let rt=function(q,Q,ot,dt,xt){g(q,Q,ot,xt),Object.assign(l.at(-1),{drive:dt,boost:!0})},L=D/C,P=c.clone(),k=A.clone().sub(P).normalize(),V=.5*D*L,N=q=>P.clone().addScaledVector(k,q/i),J=h,ct=a?k.clone().set(0,0,-1).applyQuaternion(a):null,_t=ct?a.clone().setFromUnitVectors(ct,k).multiply(a):null,Gt=ct?Math.max(1.5,.9+ct.angleTo(k)*6):21;u(Gt,"Aligning for burn"),rt(N(V),0,D,1,"Main burn"),S-2*V>1e-5&&rt(N(S-V),D,D,0,"Rendezvous"),rt(A,D,0,-1,"Braking"),u(2.6,"Settling",{drive:0,boost:!0}),f={dir:k,turnStart:J,turnSeconds:Gt,pointing:_t,finish:h,peak:D}}else S>1e-5&&y(A,2.4,"Rendezvous");let I=f?.finish||0;h-I<21&&u(21-(h-I),"Turning aft"),w&&y(_(T),2.4,"Port alignment");let z=h;if(!s){let L=T-15,P=.074,k=.115,V=L-.75;if(V>k*k/(2*P)){let N=Math.sqrt(P*V+.5*k*k),J=30-((2*N-k)/P+.75/k);J>0&&u(J,"Holding clear"),g(_(T-.5*N*N/P),0,N,"Closing"),g(_(15+.75),N,k,"Braking for contact"),g(_(15),k,k,"Soft capture")}else u(30,"Holding clear"),y(_(15),k,"Soft capture")}return{legs:l,cruise:f,entryVelocity:p,spinStart:z,contact:h,duration:s?h:h+12}}function hm(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function ku(n,t=!1){let e=[],i=new Me,s=[];for(let o=0;o<88;o++){let c=o*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new he(s,3));for(let o of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=Z(l?o*.37:o,l,.07*c).normalize(),f=c>0?Z(o*30,l<0?4:14,-98):Z(o*20,l<0?5:16,-198);t&&f.set(o*29,l*3.3,c*3.65);let p={strength:{value:0},phase:{value:0}},u=new Re({transparent:!0,depthWrite:!1,blending:ws,uniforms:p,vertexShader:`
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
    }`}),d=new Yi(i,u);d.name=t?"Endurance RCS":"Ranger RCS",t&&d.scale.setScalar(.23),d.position.copy(f),d.quaternion.setFromUnitVectors(Z(0,0,1),h),d.frustumCulled=!1,d.visible=!1,n.add(d),e.push({puff:d,side:o,aft:c,vertical:l,uniforms:p})}let r=Z(),a=0;return(o,c,l,h=0,f=!1)=>{let p=Math.max(.001,o-a),u=c?c.clone().sub(r).divideScalar(p):Z();c?r.copy(c):r.set(0,0,0),t&&u.set(-u.x,u.y,-u.z).applyAxisAngle(Z(0,0,1),-h),a=o;for(let{puff:d,side:m,aft:x,vertical:g,uniforms:y}of e){let _=g?g*(x*u.x-m*u.z):-x*m*u.y,M=l?g?-g*l.y:-m*l.x:0,T=l&&!g&&(f||x<0)?Math.max(0,-x*l.z):0,A=Math.max(_>55e-6?Math.sqrt(_*65):0,Math.sqrt(Math.max(0,M+T)*3)),v=o*1.63%1<Math.min(1,.24+A*.58)||A>=1,E=A>.005&&v?Math.min(1,.41+A*.62):0;if(!t&&!g){let w=Z(m,0,x*(T>1e-4?1.5:.07)).normalize();d.quaternion.setFromUnitVectors(Z(0,0,1),w)}y.strength.value=c?Math.max(E,y.strength.value*Math.exp(-p*7)):0,y.phase.value=o%100*4.8,d.visible=y.strength.value>.04}}}function fm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Me,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=um(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][p]);let d=um(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}return c}function um(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ie(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);o.setComponent(p+f,d,m)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ya=new G;function On(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let l=.5*a/(a+o),h=1-Ya.angleTo(n)/c;return Math.sign(Ya[e])===1?h*l:o/(a+o)+l+l*(1-h)}var _c=class n extends kn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,l=new G,h=new G(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,m=new G,x=.5/a;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,p[g+0]=l.x,p[g+1]=l.y,p[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[y+0]=On(m,l,"z","y",r,i),u[y+1]=1-On(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[y+0]=1-On(m,l,"z","y",r,i),u[y+1]=1-On(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[y+0]=1-On(m,l,"x","z",r,t),u[y+1]=On(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[y+0]=1-On(m,l,"x","z",r,t),u[y+1]=1-On(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[y+0]=1-On(m,l,"x","y",r,t),u[y+1]=1-On(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[y+0]=On(m,l,"x","y",r,t),u[y+1]=1-On(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Mc(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let a=0;a<i.length;a+=2)i[a]=t()*255,i[a+1]=t()*105;for(let a=0;a<700;a++){let o=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let f=Math.floor(o+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*f+1]=174+t()*80}}let s=new cn(i,e,e,Es);s.magFilter=Ve,s.minFilter=hi,s.generateMipmaps=!0,s.wrapS=s.wrapT=en,s.needsUpdate=!0;let r=new Ci({vertexColors:!0,side:Ue,shininess:27,specular:3552308});return r.onBeforeCompile=a=>{a.uniforms.finishGrain={value:s},a.vertexShader=`varying vec3 panelPosition;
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
  `)},r}var ie=1777705,Ft=5726059,_n=15131094,We=15767866,Ct=461586,u2=[Mc(),new ln({vertexColors:!0,side:Ue})];function fe(n,t=0,e=0,i=0){let s=new an;return n.add(s),s.position.set(t,e,i),s}function ge(n){let t=[[],[]];function e(l,h,f,p,u,d=0,m=0,x=0,g=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(d),l.rotateY(m),l.rotateZ(x),l.translate(f,p,u),n.userData.solid?.(l);let y=new Jt(h),_=l.attributes.position.count,M=new Float32Array(3*_);for(let T=0;T<_;T++)y.toArray(M,T*3);l.setAttribute("color",new Ie(M,3)),t[+g].push(l)}function i(l,h,f,p,u,d,m,x=0,g=0,y=0,_=0,M=0){e(_?new _c(u,d,m,1,_):new kn(u,d,m),l,h,f,p,x,g,y,M)}function s(l,h,f,p,u,d,m=Math.PI/2,x=0,g=0,y=16,_=u,M=0){e(new Ir(u,_,d,y),l,h,f,p,m,x,g,M)}function r(l,h,f,p,u,d,m=0,x=0,g=0,y=64,_=0){e(new Aa(u,d,6,y),l,h,f,p,m,x,g,_)}function a(l,h,f,p=.04,u=6){let d=Z(...h),m=Z(...f),x=d.clone().lerp(m,.5),g=new Ir(p,p,d.distanceTo(m),u);g.applyQuaternion(new ue().setFromUnitVectors(Z(0,1,0),m.sub(d).normalize())),e(g,l,...x.toArray())}function o(l,h,f,p,u){let d=new Me;d.setAttribute("position",new he([...h,...f,...p,...p,...u,...h],3)),d.computeVertexNormals(),e(d,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let f=new ee(fm(l),u2[h]);f.geometry.userData.pieces=l.map(p=>p.attributes.position.count),f.castShadow=f.receiveShadow=!h,n.add(f)}}),t=[[],[]],n}return{box:i,cyl:s,rod:a,patch:o,tor:r,finish:c,add:e}}var zu;function ti(n,t,e,i,s,r,a,o=1){if(!zu){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),f=h.createRadialGradient(64,64,0,64,64,64);for(let[p,u]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+u+")");h.fillStyle=f,h.fillRect(0,0,128,128),zu=new zn(l)}let c=new ya(new Er({map:zu,color:a,opacity:o,depthWrite:!1,blending:ws,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function dm(n){let t=fe(n),e=fe(t),i=cm,s=!1,r=[],a={value:Z(-.54,.88,.53).normalize()},o=fetch(He("ship.bin")).then(D=>D.arrayBuffer()).then(D=>{let I=new Float32Array(D);if(I.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let z=new Me,L=new _s(I,8);for(let[V,N,J]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])z.setAttribute(V,new Xi(L,N,J));let P=new Re({side:Ue,uniforms:{sun:a},vertexShader:`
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
    // Cut through all printed aft bulkheads, including the recessed port.
    if(y<95.&&x<8.15&&h>1.63&&h<19.76)discard;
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
   }`});z.userData.shell=!0;let k=new ee(z,P);k.scale.setScalar(i),k.rotation.x=-Math.PI/2,k.position.set(0,-10*i,8.212+39.69*i),e.add(k),f2(k,I),s=!0}),c=fe(e),{box:l,cyl:h,tor:f,finish:p}=ge(c),u=fe(c),d=ge(u),m=ku(c);c.scale.setScalar(i),c.position.set(0,-10*i,8.212+39.69*i);for(let D of[-1,1]){let I=17.87*D;l(Ct,I,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let P=0;P<5;P++){let k=I+(P-2)*2.56;l(Ft,k,9.3,-46.2,2.27,5.63,.93),l(730163,k,9.3,-45.67,2.04,5.18,.44);for(let V=0;V<3;V++)d.box(12185087,k,7.92+1.39*V,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(ti(c,I,9.2,-44.97,27,15,4896767,.88)),r.push(ti(c,I,9.2,-44.84,16,6.4,14154495,.86));let z=ti(c,I,9.2,-42.85,22,12,7786239,.2);z.userData.jet=!0,r.push(z);let L=D<0?16733748:7208908;l(L,D*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),ti(c,D*45.78,3,-113,6.8,6.8,L,.94);for(let P of[6.8,12.41])l(16764294,D*9.36,P,-40.63,.38,.42,.3,0,0,0,0,1)}d.finish();let x=u.children[0].material=u.children[0].material.clone();l(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let D of[-1,1])l(2369584,D*8.46,4.2,-71.8,.89,7.42,64.7),l(Ft,D*7.57,.26,-72,.32,.13,62);l(ie,0,3,-102,17.56,5.61,7),l(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let D=0;D<4;D++){l(1514016,0,.29,-48-D*15,14.95,.11,.17);for(let I of[-1,1])h(Ft,I*2.35,-.52,-113-D*2,.156,.125,0,0,0,8)}Bu(e,!1);let g=ge(e);g.cyl(2369584,0,-.94,Kn.z,Kn.rim,.236,0,0,0,64),g.finish();let y=fe(e,0,-.87,ns),_=fe(y,0,.87,-8.205),M=fe(_);M.scale.setScalar(i),M.position.copy(c.position);let T=ge(M);T.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),T.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let D=0;D<12;D++){let I=D*Math.PI/6;T.box(Ft,7.6*Math.cos(I),9.71+7.6*Math.sin(I),-39.8,1.8,1.38,.54,0,0,I)}T.cyl(Ct,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[D,I]of[[7.52,Ft],[6.88,10063484],[4.82,Ft],[4.14,ie]])T.tor(I,0,9.71,-39.69,D,.32,0,0,0,32);for(let D=0;D<12;D++){let I=D*Math.PI/6;T.box(Ft,5.78*Math.cos(I),9.71+5.78*Math.sin(I),-39.7,.76,1.43,.41,0,0,I)}T.finish();let A=fe(_,0,0,9.21-1),v=ge(A),E=10265767,w=13289145;v.cyl(ie,0,0,.085,.855,.155,Math.PI/2,0,0,64),v.cyl(Ft,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),v.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let D=0;D<6;D++)v.tor(D%2?ie:Ft,0,0,.357+D*.051,.619,.023);v.cyl(E,0,0,.83,.917,.124,Math.PI/2,0,0,64),v.cyl(Ct,0,0,.905,.832,.042,Math.PI/2,0,0,64),v.cyl(Ft,0,0,.918,.635,.019,Math.PI/2,0,0,64),v.cyl(ie,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[D,I,z,L]of[[.153,.82,.039,w],[.77,.873,.023,Ft],[.892,.878,.023,w],[.942,.753,.018,E],[.956,.69,.044,Ct],[.939,.598,.021,w],[.949,.186,.018,Ft]])v.tor(L,0,0,D,I,z);for(let D=0;D<48;D++){let I=D*Math.PI/24,z=Math.cos(I),L=Math.sin(I);if(v.cyl(D%2?ie:w,.812*z,.812*L,.927,.019,.016,Math.PI/2,0,0,6),D%4===0&&(v.box(Ft,.369*z,.369*L,.945,.345,.013,.01,0,0,I),v.box(E,.708*z,.708*L,.272,.059,.13,.265,0,0,I,.013)),D%8===0){v.box(4540756,.89*z,.89*L,.82,.073,.314,.087,0,0,I,.015);for(let P of[-1,1])v.box(We,.91*z-P*.181*L,.91*L+P*.181*z,.828,.036,.034,.101,0,0,I,.005)}}v.finish();let S=fe(y),b=ge(S);b.box(ie,0,.88,-.124,1.62,1.78,.086);for(let D=0;D<13;D++)b.box(Ft,0,.078+D*.133,-.172,1.43,.088,.024);for(let D of[-1,1]){b.box(12433838,D*.786,.89,-.18,.064,1.77,.093);for(let I=0;I<5;I++)b.box(We,D*.734,.126+I*.36,-.201,.037,.162,.024,0,0,0,0,1)}b.finish();let C=[];for(let D of[-1,1])for(let I of[78,136]){let z=D*(I===78?24:18),L=fe(c,z,-1.6,-I);for(let P=0;P<10;P++){let k=ti(L,0,-1-P*6.4,0,12+P*1.75,16+P*2.15,P?9030125:14285567,0);k.userData.strength=1.42*Math.exp(-P*.255),k.renderOrder=3}C.push(L),h(2633528,z,2.1,-I,5.92,6.41,0,0,0,32,5.54),h(Ct,z,-1.18,-I,5.47,.46,0,0,0,32);for(let P=0;P<3;P++)f(P?ie:Ft,z,-1.52,-I,5.41-P*1.16,.27,Math.PI/2,0,0,24)}return p(),{ship:t,body:e,loaded:o,ready:()=>s,update(D,I,z,L,P,k,V,N=1/0,J=0,ct=!1){let _t=Math.sqrt(J);for(let dt of C)if(dt.visible=_t>.001,dt.visible){dt.scale.y=.57+.49*_t;for(let xt of dt.children)xt.material.opacity=xt.userData.strength*_t*(.96+.04*Math.sin(D*21))}let Gt=I>.001;x.color.setScalar(I*I*1.35),u.visible=Gt;let rt=P?.id===2?.48:.42+(P?.gearHeight||0),q=It.smootherstep(P?.hatch||0,0,1);A.scale.z=(1-.79*It.smoothstep(N,5,45))*(1-It.smoothstep(q,0,.08)),A.visible=A.scale.z>.001,y.rotation.x=q*(Math.PI/2+Math.atan2(rt,3.53)),S.position.z=.121*q,_.position.z=-8.205+.121*q,S.scale.y=1+q*(Math.hypot(3.53,rt)/1.77-1),e.scale.z=L;let Q=(k||t.position).clone().negate().normalize().add(Z(-.57,.96,.46)).normalize();P&&(Q.applyQuaternion(P.local.basis.clone().invert()),Q.lerp(Z(-.43,.34,-.88).normalize(),1-It.smoothstep(P.h,370,1800)).normalize()),Q.applyQuaternion(t.quaternion.clone().invert()),a.value.set(Q.x,-Q.z,Q.y);let ot=Math.abs(I);for(let dt of r)dt.visible=Gt,dt.userData.jet?(dt.position.z=-42.85+ot*7.8,dt.scale.y=11+ot*14,dt.material.opacity=ot*.86):dt.material.opacity=ot*(.98+Math.sin(42*D)*.045);m(D,z,V,0,ct)}}}function bc(n){let t=fe(n),{box:e,cyl:i,tor:s,rod:r,finish:a}=ge(t),o=[],c=ku(t,!0),l=3290426,h=14078663,f=8750471;for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(b,C,D)=>[b*m-C*x,b*x+C*m,D],y=(b,C,D,I,z,L,P,k=0,V=0)=>e(b,...g(C,D,I),z,L,P,0,0,d,k,V),_=[1,5,7,11].includes(u),M=u%3===0,T=u===0||u===6,A=_?11.74:T?11.68:6.78,v=_?5.95:T?3.84:4.83,E=Math.sqrt(32**2-(A*.5)**2)-v;if(y(l,24,0,0,3.8,7.36,6.31,.45),y(h,E,0,0,v*2,A,6.74,.34),_||T)for(let b of[-1,1]){for(let C=0;C<4;C++){let D=E-v+(.5+C)*v*.5;y(C%2?f:h,D,b*4.54,3.39,v*.48,2.25,.16,.031),y(l,D,b*4.54,-3.39,v*.48,2.21,.16);for(let I=0;I<4;I++)y(7829884,D,b*(3.74+.51*I),-3.51,v*.39,.36,.15)}for(let C=0;C<10;C++)y(C%3?h:f,E-v+v*(C+.5)/5,b*A*.5,0,v*.188,.18,6.21);i(l,...g(E,b*4.66,3.56),.75,.53),s(9864567,...g(E,b*4.66,3.89),.59,.094,0,0,0,24)}for(let b of[-1,1]){y(f,E-v+1.4,0,b*3.35,.27,6.31,.19),y(15460057,E-v+2.25,0,b*3.39,1.12,6.36,.16),y(l,E-v+2.18,b*2.35,b*3.5,.57,.58,.13),y(M||_?ie:12105649,E+(T?0:1.1),0,b*3.398,T?6.7:7.34,6.22,.13);for(let C=-1;C<2;C++)if(y(M||_?4742514:_n,E+(T?0:1.09),C*2.036,b*3.499,T?6.44:7.07,1.83,.12),M||_)for(let D=0;D<8;D++)y(8492193,E-(T?3.12:1.96)+D*.87,C*2.036,b*3.584,.04,1.72,.035);for(let C=0;C<4;C++)y(C===2&&u%2?10979936:12764352,E+v*(C-1.5)*.49,b*3.403,0,2.2,.15,5.75),y(l,E+v*(C-1.5)*.49,b*3.51,1.86,.52,.18,.72);for(let C=0;C<4;C++)y(16768942,E-v+.18,(C-1.5)*1.13,b*2.98,.32,.5,.31,0,1)}if(_){y(l,E+2,0,-3.97,3.54,6.43,1.32,.16);for(let b of[-1,0,1]){i(10380867,...g(E+2,b*2.08,-4.89),.81,1.44,Math.PI/2,0,d,24,1),i(Ct,...g(E+2,b*2.08,-5.62),.93,.11);for(let C=0;C<3;C++)s(C?9588268:12747860,...g(E+2,b*2.08,-5.69),.93-C*.18,.042,0,0,0,24);o.push(ti(t,...g(E+2,b*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let b of[-1,1]){for(let C=0;C<8;C++)y(C%3?f:l,E-v+(.5+C)*v*.25,b*3.47,0,1.14,.14,3.32),y(l,E-v+(.5+C)*v*.25,b*3.55,-.49,.18,.04,1.1);for(let C=0;C<7;C++)y(C%3?h:11645354,E+v+.04,b*(.26+.44*C),0,.1,.414,5.87);y(7960693,E-v+.23,b*1.65,-3.55,1.65,2.95,.32,.05);for(let C=0;C<6;C++)y(l,E-v-.4+.23*C,b*1.65,-3.73,.11,2.39,.085)}let w=d+Math.PI/12,S=(b,C,D)=>[b*Math.cos(w)-C*Math.sin(w),b*Math.sin(w)+C*Math.cos(w),D];r(Ft,S(23.6,-4.3,0),S(23.6,4.3,0),1.33,12);for(let b of[-1,1])r(h,S(23.6,b*1.15,0),S(23.6,b*2.57,0),1.52,12),r(l,S(23.6,b*1.83,0),S(23.6,b*2.14,0),1.65,12),r(Ft,S(22.65,-4,b*.9),S(22.65,4,b*.9),.121);i(h,...S(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(l,...S(23.6,0,2.25),1.58,.22),s(f,...S(23.6,0,2.46),1.12,.17),i(l,...S(23.6,0,-2.16),1.56,.36),i(f,...S(23.6,0,-2.37),1.34,.12),s(h,...S(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let b=0;b<6;b++)e(l,...S(23.6-.61+b*.237,0,-2.46),.13,1.12,.09,0,0,w);u%3===0&&r(h,S(23.6,0,0),S(27.5,0,0),1.17,12)}r(f,[3,0,0],[22.5,0,0],1.53,12);for(let u=0;u<5;u++)r(u===1?l:h,[3.2+u*3.78,0,0],[6.76+u*3.78,0,0],1.78,16),r(l,[4+u*3.78,0,0],[4.32+u*3.78,0,0],1.81,16);for(let u of[-1,1]){e(l,0,u*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(h,0,u*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let d=0;d<6;d++)e(f,-2.62+d*1.04,u*4.3,1.98,.88,3.77,.3);r(Ft,[3,u*1.51,1],[21,u*1.51,1],.17)}for(let u=0;u<10;u++)i([_n,ie,_n,Ft,ie,h,Ft,h,l,Ct][u],0,0,u-4,4.63-u*.296,1.05,Math.PI/2,0,0,16);for(let[u,d,m,x]of[[1.94,5.1,f,.087],[1.68,5.49,Ft,.095],[1.55,5.56,h,.057],[1.32,5.53,l,.095],[1.16,5.55,f,.096],[.91,5.59,h,.06],[.69,5.72,Ct,.07]])s(m,0,0,d,u,x,0,0,0,56);i(l,0,0,5.6,.88,.18),i(Ct,0,0,5.71,.66,.054);let p=[];for(let u=0;u<36;u++){let d=u*Math.PI/18,m=Math.cos(d),x=Math.sin(d);if(i(Ft,m*1.43,x*1.43,5.56,.056,.15,Math.PI/2,0,0,8),u%3===0&&(e(u%6?f:h,m*1.85,x*1.85,5.37,.51,.5,.32,0,0,d,.04),e(u%6?16760411:12774652,m*1.85,x*1.85,5.54,.063,.24,.048,0,0,d,0,1)),u%6!==0)continue;let g=fe(t,1.14*m,1.14*x,5.57);g.rotation.z=d;let y=fe(g),_=ge(y);e(l,1.18*m,1.18*x,5.58,.47,.42,.2,0,0,d,.026),_.cyl(f,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let M of[-1,1])_.box(12237231,0,M*.126,.321,.146,.094,.706,0,0,0,.022),_.box(5067608,-.157,M*.126,.684,.426,.11,.162,0,.14,0,.025),_.cyl(l,.002,M*.182,.653,.062,.025,0,0,0,10);_.box(We,-.293,0,.689,.14,.369,.171,0,0,0,.02),_.box(Ct,-.31,0,.562,.127,.31,.084),_.finish(),p.push(y)}return t.userData.actuate=u=>{let d=u.docked||u.carrier?12:u.seal;for(let m=0;m<6;m++){let x=p[m],g=It.smoothstep(d,.5*m,.5*m+.62);x.rotation.y=1.1*(1-g),x.position.z=-.07*It.smoothstep(d,3.4,6.6)}for(let m of o)m.material.opacity=u.carrier?Math.abs(u.thrust)*.99:0;c(u.t,u.carrier&&!u.fall?u.omega:null,null,u.roll)},e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),a()}function f2(n,t){let e=new Map,i=[],s=[];for(let a=0;a<t.length;a+=24)if(!(t[a+7]<.5||t[a+15]<.5||t[a+23]<.5))for(let o=0;o<3;o++){let c=Z().fromArray(t,a+8*o),l=Z().fromArray(t,a+8*((o+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,Z().fromArray(t,a+3)])}for(let[a,o,c]of e.values()){let l=o.clone().sub(a).normalize(),h=c.clone().cross(l).normalize(),f=l.clone().cross(h),p=i.length/3;for(let u=0;u<6;u++){let d=Math.PI*u/3,m=h.clone().multiplyScalar(.195*Math.cos(d)).addScaledVector(f,.085+.15*Math.sin(d));for(let y of[a,o])i.push(y.x+m.x,y.y+m.y,y.z+m.z);let x=p+2*u,g=p+2*((u+1)%6);s.push(x,g,x+1,g,g+1,x+1)}}let r=new Me;r.setAttribute("position",new he(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new ee(r,new $n({color:3751491,metalness:.5,roughness:.48,side:Ue})))}function Za(n,t,e=!1){let i=fe(n),s=ge(i),{tor:r,box:a,rod:o,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,f=Kn.radius,p=(u,d,m,x,g,y,_=16)=>c(u,d,m,x,g,y,Math.PI/2,0,0,_);p(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(Ct,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),p(2106155,0,0,.006,f,.012,64);for(let u=0;u<12;u++){let d=u*Math.PI/6,m=Math.cos(d),x=Math.sin(d),g=(M,T,A)=>[M*Math.cos(T),M*Math.sin(T),A],y=d+.013,_=d+Math.PI/6-.013;s.patch(u%3?l:h,g(.195,y,.014),g(.639,y,.014),g(.639,_,.014),g(.195,_,.014)),o(h,g(.196,d,.013),g(.639,d,.013),.009);for(let M of[.246,.575,.719])p(M===.719?Ct:h,M*m,M*x,.018,.012,.008,6);u%2===0&&(a(Ct,.701*m,.701*x,.019,.082,.141,.019,0,0,d,.006),a(h,.699*m,.699*x,.029,.053,.115,.008,0,0,d),a(We,.695*m,.695*x,.035,.038,.033,.005,0,0,d))}p(Ct,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),p(858146,0,0,.028,.132,.007,48);for(let u=0;u<20;u++)p(Ft,.165*Math.sin(u*Math.PI/10),.165*Math.cos(u*Math.PI/10),.031,.007,.008,6);if(t){let u=e?.115:.034;p(Ct,.34,-.24,.018,.116,.01,32),p(h,.34,-.24,.023,.091,.012,32),r(Ft,.34,-.24,u,.084,.013),o(ie,[.18,-.045,.032],[.34,-.24,u],.019),p(We,.34,-.24,u,.026,.014,8)}return s.finish(),i}function Bu(n,t){let e=Za(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:Kn.outerY,Kn.z),e}function is(n,t,e,i,s){let r=new Rr;return r.name=t,r.position.set(e,i,s),n.add(r),r}function pm(n,t,e,i,s,r,a){let o=[],c=[],l=[],h=[],f=[],d=r?.309:.408;for(let g=0;g<=56;g++){let y=g/56,_=y*s,M=It.smoothstep(_,d-.094,d+.083),T=It.smoothstep(y,.87,1),A=r?.088+.021*Math.cos(y*2.7):.112+.01*Math.cos(y*3.3);for(let v=0;v<28;v++){let E=v*Math.PI*2/28,w=Math.sin(_*125+2*Math.cos(E*2)+Math.sin(E+12*_)),S=.044*Math.cos(54*_+2.3*Math.sin(E)*Math.sin(17*_))+.047*w,b=v===7||v===21,C=A*(1+S-(b?.034:0))*(1-.09*Math.exp(-((_-d)**2)/.003));o.push(e+C*Math.cos(E),i-_,C*(r?1.03:1.13)*Math.sin(E)),l.push(0,1,2,0),h.push(1-M,M-T,T,0);let D=(b?.49:.9)+S*1.65;if(f.push(D,D*.979,D*.92),g===0)continue;let I=g*28+v,z=g*28+(v+1)%28;c.push(I-28,z-28,I,I,z-28,z)}}let m=new Me;m.setAttribute("position",new he(o,3)),m.setAttribute("skinIndex",new ys(l,4)),m.setAttribute("skinWeight",new he(h,4)),m.setAttribute("color",new he(f,3)),m.setIndex(c),m.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new va(m,a);return n.add(x),x.bind(new _a(t)),x.frustumCulled=!1,x}function Sc(n){let r=fe(n),a=is(r,"pelvis",0,.905,0),o=is(a,"spine",0,.015,0),c=ge(o),l=new $n({color:14802903,roughness:.91,vertexColors:!0,side:Ue});function h(u,d,m,x,g,y,_,M){let T=new vn(1,24,24);if(d===14078663&&x<.49){let A=T.attributes.position;for(let v=0;v<A.count;v++){let E=A.getX(v),w=A.getY(v),S=A.getZ(v),b=1+.046*Math.sin(24*w+E*5+2*S)+.025*Math.cos(12*w-7*S);A.setXYZ(v,E*b,w,S*b)}T.computeVertexNormals()}u.add(T.scale(y,_,M),d,m,x,g)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let u=0;u<6;u++)c.tor(u%2?14078663:9934994,0,.087+u*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let u=0;u<9;u++)c.box(12368303,0,.184+u*.011,.281,.317,.005,.009);for(let u of[-1,1]){c.rod(6315866,[0,.36,.289],[u*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[u*.158,.493,.311],.034,8),c.cyl(5856348,u*.117,.459,.339,.014,.019),c.cyl(4738126,u*.061,.389,.339,.01,.014),c.box(14998986,u*.164,.362,-.156,.128,.213,.053,0,0,-u*.2,.016);for(let d=0;d<9;d++){let m=-1.24+d*.33;c.box(d%3?11118754:1909286,u*.176,.441+.103*Math.cos(m),.177*Math.sin(m),.092,.039,.061,-m,0,0,.007),c.box(3422267,u*.176,.459+.103*Math.cos(m),.178*Math.sin(m),.027,.023,.063,-m)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Ft,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let u=0;u<3;u++)for(let d of[-1,1])c.cyl(Ct,.021*d,.197+.026*u,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let u=0;u<5;u++)c.box(u===2?10897960:1909286,(u-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let u=0;u<5;u++)c.tor(u%2?3422267:1909286,0,.517+.013*u,0,.155,.01,Math.PI/2);c.box(Ct,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let u of[-.023,.023])c.rod(2238251,[u,.456,.194],[u,.848,.133],.015,10);for(let u=0;u<6;u++)c.box(Ft,0,.594+.033*u,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(Ct,0,.689,0,.171,.091,0,0,0,36);let f=new ee(new vn(1,32,20),new Ci({color:1518386,specular:11322575,shininess:56}));f.scale.set(.164,.129,.15),f.position.set(0,.708,-.071),o.add(f);let p=[];for(let u of[-1,1]){let d=u*.128;c.rod(9934994,[d*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[d*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[u*.051,.57,.135],[u*.041,.858,.117],.011),c.rod(9934994,[u*.055,.191,.28],[u*.055,.313,.281],.01),c.box(8797219,d,.124,.297,.056,.018,.021,0,0,u*.16),c.box(9934994,d,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,u*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,u*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let m=is(o,"shoulder"+u,u*.248,.435,0),x=is(m,"elbow"+u,0,-.309,0),g=is(x,"wrist"+u,0,-.26,0),y=is(a,"hip"+u,d,0,0),_=is(y,"knee"+u,0,-.408,0),M=is(_,"ankle"+u,0,-.399,0);pm(r,[m,x,g],u*.248,1.355,.569,!0,l),pm(r,[y,_,M],d,.905,.807,!1,l);let T=ge(m),A=ge(x),v=ge(y),E=ge(_);h(T,14078663,0,0,0,.109,.106,.112),T.box(9934994,u*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let S=0;S<5;S++)T.box(S%2?14078663:10503222,u*.112,-.09-S*.013,0,.006,.012,.086);A.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),A.cyl(1909286,0,-.261,0,.084,.084,0),h(A,3422267,0,-.338,0,.065,.098,.08),h(A,Ct,-u*.044,-.326,-.062,.032,.069,.032),v.box(14078663,u*.107,-.217,.006,.034,.174,.165,0,0,0,.021),E.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let S=0;S<7;S++)v.tor(S%2?14078663:11907239,0,-.303-S*.017,0,.094,.019,Math.PI/2+.065*Math.sin(S),0,0,20),E.tor(14078663,0,-.093-S*.022,0,.101,.016,Math.PI/2+.11*Math.cos(S),0,0,20),T.tor(14078663,0,-.202-S*.014,0,.077,.012,Math.PI/2,0,0,16);let w=ge(M);w.cyl(3422267,0,.038,0,.102,.127,0),w.tor(9934994,0,.087,0,.097,.012,Math.PI/2),w.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),w.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let S=0;S<9;S++)w.box(Ct,0,-.093,-.194+S*.035,.183,.017,.024);for(let S=0;S<3;S++)w.box(9934994,0,.02+S*.029,.111,.139,.013,.012);for(let S of[T,A,v,E,w])S.finish();p.push({arm:m,elbow:x,leg:y,knee:_,ankle:M,side:u})}return c.finish(),{root:r,pose(u,d,m,x){if(r.visible=u.out&&d.view!==1,!r.visible)return;let g=d.yaw+(u.walkAngle||0),y=Math.sin(g),_=Math.cos(g),M=st(u.jumpHeight*4,0,1),T=u.gait||0,A=(u.effort||0)*(1-M),v=st((u.move-2)/1.7,0,1);r.position.set(u.x,m+u.jumpHeight,u.z),r.rotation.y=g,a.position.y=.905-.105*u.landFlex-A*(.044+.022*Math.cos(T*4*Math.PI)),a.position.x=.027*A*Math.sin(T*Math.PI*2),o.rotation.y=.097*Math.sin(T*2*Math.PI)*A,o.rotation.x=-.044*u.move,o.position.y=.015+.003*Math.sin(u.t*2);for(let{arm:E,elbow:w,leg:S,knee:b,ankle:C,side:D}of p){let I=(T+(D===1?.5:0))%1,z=.59-v*.18,L=st((I-z)/(1-z),0,1),P=u.stepLength||1.42,V=(u.reverse?-1:1)*A*P*(I<z?I-z*.5:z*(.5-It.smoothstep(L,0,1))),N=(D>0?.148:.088)*M+Math.sin(L*Math.PI)*A*(.128+v*.12),J=D*.128,ct=q=>x(u.x+J*_+q*y,u.z+q*_-J*y),_t=ct(V)-m,Gt=a.position.y-.101-_t-N,rt=st(Math.hypot(V,Gt),.22,.8068);S.rotation.x=Math.atan2(-V,Gt)+Math.acos(st((rt*rt+.408**2-.399**2)/(.816*rt),-1,1)),b.rotation.x=-Math.acos(st((rt*rt-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=st(Math.atan2(ct(V-.1)-ct(V+.1),.2),-.47,.47)-S.rotation.x-b.rotation.x-.28*N,E.rotation.z=D*(.14+.034*A+.36*M),E.rotation.x=1.05*V+.04,w.rotation.x=.18+.28*A+.54*v}}}}function mm(n,t,e,i,s,r,a){let o=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],f=Z(),p=Z();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=i.get(x)?.original||x.geometry;if(!g.userData.pieces&&!g.userData.shell)return;let y=o.clone().multiply(x.matrixWorld),_=g.attributes.position,M=i.get(x)?.missing;function T(A,v){let E=v.distanceTo(c);E<3.6+t.strength*2.7&&h.push({obj:x,mesh:g,mat:y,ids:A,p:v,distance:E})}if(g.userData.shell){let A=new Map;for(let v=0;v<_.count;v+=3){if(M?.has(v))continue;f.set(0,0,0);for(let w=v;w<v+3;w++)f.add(p.fromBufferAttribute(_,w));if(f.divideScalar(3).applyMatrix4(y),f.distanceToSquared(c)>25)continue;let E=[f.x,f.y,f.z].map(w=>Math.floor(w/.72)).join();A.has(E)||A.set(E,{ids:[],p:f.clone()}),A.get(E).ids.push(v,v+1,v+2)}for(let{ids:v,p:E}of A.values())T(v,E)}else{let A=0;for(let v of g.userData.pieces){if(!M?.has(A)){f.set(0,0,0);for(let E=A;E<A+v;E+=3)f.add(p.fromBufferAttribute(_,E));f.multiplyScalar(3/v).applyMatrix4(y),f.distanceToSquared(c)<42&&T([A],f.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===A&&(h.at(-1).count=v)}A+=v}}}),h.sort((x,g)=>x.distance-g.distance);let u=new Set,d=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),m=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:g,mesh:y,p:_,mat:M,count:T}=x,A=T?Array.from({length:T},(I,z)=>z+x.ids[0]):x.ids;i.has(g)||i.set(g,{original:y,missing:new Set});let v=i.get(g);for(let I of A)v.missing.add(I);if(u.add(g),a>22)continue;let E=new Me;for(let[I,z]of Object.entries(y.attributes)){let L=new Float32Array(A.length*z.itemSize),P=0;for(let k of A)for(let V=0;V<z.itemSize;V++)L[P++]=z.getComponent(k,V);E.setAttribute(I,new Ie(L,z.itemSize))}let w=new ee(E,g.material),S=new an;S.add(w),r.add(S),w.matrixAutoUpdate=!1,w.matrix.makeTranslation(-_.x,-_.y,-_.z).multiply(M);let b=_.clone().sub(c).applyQuaternion(l).add(t.origin),C=Z(m()-.5,m()-.5,m()-.5).normalize(),D=Z(m()-.5,m()-.5,m()-.5).normalize().addScaledVector(t.n,.55);D.multiplyScalar((2+m()*18)*(.3+t.strength)),e==="station"&&D.add(t.velocity),s.push({event:t,pivot:S,geom:E,pos:b,speed:D,axis:C,rotation:l,rate:1+m()*7})}for(let x of u){let{original:g,missing:y}=i.get(x),_=[];for(let M=0;M<g.attributes.position.count;M++)y.has(M)||_.push(M);x.geometry===g?x.geometry=g.clone():x.geometry.dispose(),x.geometry.setIndex(_)}}function gm(n){let t=new Map,e=[],i=null,s=0,r=null,a,o=new an;n.add(o);let c=new an;n.add(c);let l=new ji(16752466,0,32);c.add(l);let h=new Map;function f(d,m,x){for(let[g,y]of Object.entries(d.sections)){let _=y.area>0&&y.pressure>.8,M=h.get(g);if(!M&&!_)continue;if(!M){M=new an,n.add(M),h.set(g,M);for(let v=0;v<12;v++)ti(M,0,0,0,1,1,12640764,0)}let T=g[0]==="R"?x:m;if(M.visible=_&&T.visible,!M.visible)continue;M.position.copy(y.arm).applyQuaternion(T.quaternion).add(T.position),M.quaternion.setFromUnitVectors(Z(0,0,1),y.normal.clone().applyQuaternion(T.quaternion));let A=Math.min(1,Math.sqrt(y.area/.028))*y.pressure/101.325;M.children.forEach((v,E)=>{let w=(d.t*2.7+E/12)%1;v.position.set(.56*w*Math.sin(E*31),.48*w*Math.cos(E*17),.12+w*6.5),v.scale.setScalar(.68+w*3.1),v.material.opacity=A*.55*(1-w)**1.4})}}let p=[];for(let d=0;d<14;d++){let m=ti(c,0,0,0,1,1,d%3?16745004:16774594,1),x=Z(Math.cos(d*2.4),Math.sin(d*2.4),Math.sin(d*5.7)).multiplyScalar(d?.45+d%4*.26:0);p.push({dir:x,p:m})}function u(){for(let[d,{original:m}]of t)d.geometry.dispose(),d.geometry=m;for(let d of e)d.geom.dispose();for(let d of h.values()){n.remove(d);for(let m of d.children)m.material.dispose()}h.clear(),e=[],s=0,t.clear(),o.clear()}return(d,m,x,g,y)=>{if((d.damage!==i||x!==r)&&(u(),i=d.damage,r=x),c.visible=!1,a&&(a.root.visible=!1),!i.length)return;if(f(d,x,m),y&&s<i.length)for(x.updateMatrixWorld(!0),m.updateMatrixWorld(!0);s<i.length;s++){let S=i[s];mm(x,S,"station",t,e,o,d.t-S.t),mm(m,S,"ship",t,e,o,d.t-S.t)}for(let S=e.length-1;S>=0;S--){let b=e[S],C=d.t-b.event.t;if(C>22){o.remove(b.pivot),b.geom.dispose(),e.splice(S,1);continue}b.pivot.position.copy(b.pos).addScaledVector(b.speed,C),b.pivot.quaternion.setFromAxisAngle(b.axis,C*b.rate).multiply(b.rotation)}let _=i.at(-1),M=d.t-_.t;if(M<1.46){c.visible=!0,c.position.copy(_.origin);let S=(.16+_.strength)*Math.exp(-M*3.9);l.intensity=3200*S;for(let{p:b,dir:C}of p)b.position.copy(C).multiplyScalar(M*11),b.scale.setScalar((9+M*28)*(1.26-.44*C.length())*(.32+_.strength)),b.material.opacity=Math.min(1,S*2.7)}if(!d.eva)return;a??=Sc(n);let{pos:T,orientation:A}=d.eva;a.pose({out:!0,move:0,t:d.t,x:0,z:0,jumpHeight:.2,landFlex:0},d,0,()=>0),a.root.quaternion.copy(A).multiply(new ue().setFromEuler(new le(.25*Math.sin(M*.8),0,.38*Math.cos(M*.46)))),a.root.position.copy(T).addScaledVector(Z(0,1,0).applyQuaternion(A),-1);let v=It.smoothstep(M,1,5),E=_.origin.clone().add(Z(14,7,21).applyQuaternion(_.shipQ)),w=T.clone().add(Z(1.3,1.3,5.1).applyQuaternion(A));g.position.copy(E.lerp(w,v)),g.up.set(0,1,0).applyQuaternion(A),g.lookAt(_.origin.clone().lerp(T,v)),g.up.set(0,1,0),g.updateMatrixWorld()}}function xm(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,a=new Map,o=new Set,c=0,l=0,h=null,f="",p=!1,u=!1,d=matchMedia("(any-pointer:coarse),(max-width:600px)");function m(v){for(let E of a.values())if(E.keys.includes(v))return!0;return o.has(v)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function g(v){v===h&&x();let E=a.get(v);if(E){a.delete(v);for(let w of E.keys)m(w)||i.querySelector('[data-hold="'+w+'"]')?.classList.remove("held");m(E.button.dataset.hold)||E.button.classList.remove("held")}}function y(){o.clear();for(let v of a.keys())g(v);x(),i.querySelectorAll(".held").forEach(v=>v.classList.remove("held"))}function _(v){if(h!==v.pointerId)return;let E=s.getBoundingClientRect(),w=v.clientX-E.left-E.width/2,S=v.clientY-E.top-E.height/2,b=E.width*.33,C=Math.hypot(w,S),D=Math.max(0,Math.min(1,(C/b-.14)/.86));c=w/(C||1)*D,l=-S/(C||1)*D,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*b+"px,"+-l*b+"px)"}s.onpointerdown=v=>{h==null&&(v.preventDefault(),h=v.pointerId,s.setPointerCapture(h),s.classList.add("held"),_(v))},s.onpointermove=_,i.oncontextmenu=v=>v.preventDefault();for(let v of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(v,E=>g(E.pointerId));function M(v,E,w,S=w){let b=document.createElement("button");return b.type="button",b.dataset.hold=E,b.textContent=w,b.setAttribute("aria-label",S),v.append(b),["gear","fine","rcs"].includes(E)?(b.onclick=()=>{E==="gear"&&e(),E==="fine"&&(p=!p),E==="rcs"&&(u=!u),T()},b):(b.onpointerdown=C=>{if(C.preventDefault(),E==="Space"&&f==="air"&&t()){o.delete(E);return}b.setPointerCapture(C.pointerId),a.set(C.pointerId,{keys:[E],button:b}),E==="Space"&&f==="foot"&&o.add(E),b.classList.add("held")},(E==="KeyW"||E==="Space")&&(b.onpointermove=C=>{let D=a.get(C.pointerId);if(!D||f!=="air")return;let I=E==="KeyW"?"Space":"KeyW",z=i.querySelector('[data-hold="'+I+'"]'),L=z.getBoundingClientRect();C.clientX>=L.left&&C.clientX<=L.right&&C.clientY>=L.top&&C.clientY<=L.bottom?(D.keys.length===1&&D.keys.push(I),z.classList.add("held")):D.keys.length>1&&(D.keys.pop(),m(I)||z.classList.remove("held"))}),b)}function T(){if(!d.matches)return;let v=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",E=i.children[1],w=i.children[2];if(f!==v){let b=D=>D==="dock"||D==="space"||D==="air",C=b(v)&&b(f);if(C){for(let[D,I]of a)["KeyW","KeyS","KeyA","KeyD"].includes(I.keys[0])?I.keys.length=1:g(D);for(let D of[...E.children,...w.children])["KeyW","KeyS","KeyA","KeyD"].includes(D.dataset.hold)?D.classList.toggle("held",m(D.dataset.hold)):D.remove()}else y();f=v,u=p=!1,i.dataset.mode=f,C||(E.replaceChildren(),w.replaceChildren()),v==="foot"||v==="camera"?(n.surface?.out&&M(w,"Space","Jump"),M(w,"ShiftLeft",v==="foot"?"Run":"Fast")):v!=="linked"&&(C||(M(E,"KeyA","\u21B6","Roll left"),M(E,"KeyD","\u21B7","Roll right")),f==="air"?(M(E,"gear","Gear","Toggle landing gear"),M(E,"KeyZ","Drag","Air brake")):f==="dock"&&(M(E,"fine","Fine","Precision thrust"),M(E,"rcs","RCS","Translate with joystick")),C||M(w,"KeyW","Main","Main thrust"),f==="air"?M(w,"Space","Lift","Lift or double tap to hold altitude"):M(w,"ShiftLeft","Boost"),C||M(w,"KeyS","Reverse"),M(w,f==="air"?"KeyB":"Space","Brake"))}i.hidden=v==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let S=u?"Move":f==="foot"?"Walk":f==="camera"?"Move":"Steer";s.lastChild.textContent!==S&&(s.lastChild.textContent=S,s.setAttribute("aria-label",S));for(let[b,C]of[["fine",p],["rcs",u],["gear",n.gear],["Space",f==="air"&&(n.surface||n.entry)?.hold!=null]]){let D=i.querySelector('[data-hold="'+b+'"]');D&&D.getAttribute("aria-pressed")!==String(C)&&D.setAttribute("aria-pressed",String(C))}}function A(){if(!d.matches)return null;let v=f==="foot"||f==="camera";return{x:v||u?0:l,y:v||u?0:-c,drive:v?l:0,side:v?c:0,strafe:u?c:0,lift:u?l:0,precision:p}}return d.onchange=()=>{y(),f="",T()},T(),{enabled:d,down:m,reset:y,axes:A,sync:T,consume:()=>o.clear()}}function Ou(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function ym(n){let t=n.surface;if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2)}function vm(n,t){n.engine==="start"?(n.spool=st(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=st(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function wc(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*st((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function Wr(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",a=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:a}}var Tc=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var _m=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],qr=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Ac(n,t){let e=0,i=1;for(let[s,r,a]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let o=t[s]-n[s];if(Math.abs(o)<1e-8){if(n[s]<r||n[s]>a)return!0;continue}let c=(r-n[s])/o,l=(a-n[s])/o;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function Vu(n,t){if(Ac(n,t))return[t];let e=1/0,i=[];for(let s of _m)for(let r of _m){if(!Ac(n,s)||!Ac(s,r)||!Ac(r,t))continue;let a=qr(n,s)+qr(s,r)+qr(r,t);a<e&&(e=a,i=s===r?[s,t]:[s,r,t])}return i}function Ec(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var Mm=[0,11.8],d2=[1.055,2.72],bm=[0,2.72],Sm=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function wm(n,t,e,i){let[s,r]=i,[a,o]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[bm,Mm],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(o<11.75&&o>1.5&&Math.abs(a)<1.18?[]:Vu(e,Mm)).concat([bm,d2]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let m=Sm[n.jobIndex++%Sm.length];c.push(...Vu(e,m)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(qr(e,i)>(n.order==="call"?3.2:7)){let m=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(m[0]=Math.sign(s||1)*5.75),c.push(...Vu(e,m))}n.nextJob=n.t+1.6}c.length===1&&qr(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=qr(e,l),u=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(a)<1.55&&o<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+st(Math.min(u,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let d=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return d===1&&(c.shift(),c.length||(n.leaving=!1)),[a+(l[0]-a)*d,o+(l[1]-o)*d]}var Ke=[0,0,12.748645,7.84532,9.80665];var $a=ns,Rc=11.74;function ss(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return Z(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function gn(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var Gu=n=>ss(n,0,10).distanceTo(Z(n.x,0,n.z))<4.8,p2=n=>n.id===2?-.34:0,Tm=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,Em=(n,t,e,i)=>{let[s,r]=gn(n,t,e);return r<.31||r>=Rc||Math.abs(s)>(r>$a?.94:1.65)?i:Tm(n)+(p2(n)-Tm(n))*st((r-$a)/(Rc-$a),0,1)};function ja(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=gn(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function Rm(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=gn(t,t.x,t.z);if(!ja(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(ss(t,1.055,2.72)),Ec(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=ss(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=Z(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&Cm(n,0)}}function Cm(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=It.smoothstep(e.seatTime-s,0,1.42),a=i?r:1-r,[o,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),f=s?It.smoothstep(h,0,Math.min(.33,s)):0,p=ss(e,-.86+(o*(1-f)+.86)*It.smoothstep(a,0,.68),.451+(c-h*1.56-.451)*It.smoothstep(a,.55,1));e.x=p.x,e.z=p.z,e.depth=gn(e,e.x,e.z)[1],e.eye=Hr[1]+.324*a,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*a,n.pitch=-.052-.08*a,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function Am(n,t,e){let[i,s]=gn(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function m2(n,t){let e=gn(n,n.bot.x,n.bot.z),i=wm(n,t,e,gn(n,n.x,n.z)),s=ss(n,...i).sub(n.bot);n.bot.add(s);let[r,a]=gn(n,n.bot.x,n.bot.z);if(n.crewInside=a<7.3&&a>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=st((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let o=Math.atan2(s.x,s.z)-n.heading;n.heading+=st(Math.atan2(Math.sin(o),Math.cos(o)),-t*4,t*4)}}function Pm(n,t,e,i){if(t.seatMotion)Cm(n,e);else if(t.out){let{drive:a=0,side:o=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=st(n.pitch+c*e*1.25,-1.25,1.25);let p=t.depth<Rc&&t.depth>0&&Math.abs(gn(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),u=Z(o,0,-a).applyAxisAngle(Z(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(p),[d,m]=gn(t,t.x,t.z);if(a&&!o&&m>0&&m<10.7&&Math.abs(d)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let v=Z(Math.cos(t.yaw),0,-Math.sin(t.yaw));u.addScaledVector(v,-u.dot(v)-d*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*Ke[t.id]*e*e,t.jumpSpeed-=Ke[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=Z(),t.strideVel.add(u.sub(t.strideVel).clampLength(0,x));let g=t.strideVel.clone().multiplyScalar(e),y=t.x,_=t.z;Am(t,y+g.x,_)&&(t.x=st(y+g.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),Am(t,t.x,_+g.z)&&(t.z=st(_+g.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[M,T]=gn(t,t.x,t.z);t.depth=T,t.inPassage=Math.abs(M)<1.1&&T>.5&&T<Rc,t.reverse=a<0;let A=o||a?Math.atan2(o*(t.reverse?1:-1),Math.abs(a)):0;t.walkAngle=(t.walkAngle||0)+(A-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-y,t.z-_)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*st((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&m2(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=st(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=Z(),t.move=0)}var Wu=1.04,Im=3.24;function Lm(n,t=1){let e=Math.abs(n)/(t*(n<0?Im:Wu));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var Yr=460,Cc=1130,g2=(8.376238-3.663366)/5,rs=g2*Math.sqrt(Ke[2]*Yr),Pc=250,Fi=rs*Pc,Ja=Yr*Wu*Math.sqrt(Math.log(Cc/.86)),Hu=1650,Dm=2950;function qu(n){let t=Math.min(1,Math.max(0,(n-Hu)/(Dm-Hu)));return(1-t*t*(3-2*t))**2}var Fm=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${Fi.toFixed(5)}*floor(q/${Fi.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(Im*Yr).toFixed(4)}:${(Wu*Yr).toFixed(4)});
  float h=${Cc.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${Hu}.0,${Dm}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(Fi*.29).toFixed(1)},${(Fi*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var Gs=n=>n.waveFront;function Xu(n,t,e=0){let i=(s,r,a)=>((s-t+a)%r+r)%r-a;return n===2?i(120+e/rs,Pc,0):1/0}function Yu(n,t){let e=Xu(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=rs*((n.t-120)%Pc)-Ja;t.waveFront=i+Fi*Math.round((t.shipZ-i)/Fi)}e>t.left+60&&(t.warning=0),t.left=e}var Um=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(Ke[2]*s*Math.tanh(s*.46)),e,i*2.39]}),km=Um.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function Vs(n,t,e){let i=n.weatherTime??n.t,s=Gs(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-Fi*Math.round((e-s)/Fi),o=(Cc+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*Lm(r,Yr)*qu(e-r);for(let[c,l,h,f,p]of Um)o+=f*Math.sin(c*t+l*e-i*h+p);return o}function zm(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,a=Math.sin(r),o=Math.cos(r),c=Vs(t,i-7*a,s-7*o),l=Vs(t,i+7*a,s+7*o),h=Vs(t,i-4*o,s+4*a),f=Vs(t,i+4*o,s-4*a),p=Vs(t,i,s),u=(c+l+h+f+p*2)/6;t.swell=u;let d=st(u/85,0,1);if(t.phase!=="landed"&&p>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=p),t.phase!=="landed")return;u>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let m=(l-c)/14,x=(f-h)/8,g=o*x+a*m,y=o*m-a*x,_=1+g*g+y*y,M=st((u-850)/350,0,1),T=rs*d*(.31+1.02*M*M*(3-2*M)),A=t.sliding&&y<0,v=Math.hypot(t.vx,t.vz-T),E=A?.009+26e-5*v:.036+.009*v,w=(1-d)*.92+d*E;t.vx+=e*(-Ke[2]*g/_*d-t.vx*w),t.vz+=e*(-Ke[2]*y/_*d+(T-t.vz)*w),u>650&&t.vz>rs&&y<0&&(t.sliding=!0);let S=Math.atan2(-t.vx,-t.vz),b=Math.atan2(Math.sin(S-t.yaw),Math.cos(S-t.yaw)),C=d*st((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(st(b*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let D=(u-(t.lastLevel??u))/e;t.lastLevel=u,t.heaveRate+=e*(64*(u-t.heave)+12*(D-t.heaveRate)),t.heave=Math.max(p-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(m)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,m))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,u),t.surfing=(t.sliding||y>0)&&t.crest>u+1,t.surfSpeed=Math.hypot(t.vx,t.vz,D),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),u<.42&&(t.sliding||Gs(t)>t.shipZ||qu(Gs(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function Zu(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function Nm(n,t,e){if(!(!e||e!==Zu(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function Qa(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=gn(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=$a?i<3?"Ranger cabin":"Airlock":"Outside"}function Bm(n){let t=n.surface||n.entry,e=n.surface,i=Qa(n),s=e?.flood==="riding",r=s?0:t?Xu(t.id,n.t,e?.shipZ||0):1/0,a=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",o=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=Wr(n);return{crew:i,hatch:a,state:o,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}function Ic(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?Qa(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","fuel","empty","stress","fall","warn"].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function Hs(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,a=t*.008,o=0,c=1;for(let l=0;l<7;l++){o+=c*Math.abs(Math.sin(r+Math.sin(a*.83))*Math.cos(a-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-a*1.22,a=a*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*st((i-36)/11,0,1)+Math.min(s*.296,149)*o**(e===3?1.8:1.42)}function Ui(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new le().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function Om(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),Ui(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function $u(n,t,e,i,s,r,a){return r&&(n.hold=null),r?s:n.hold!=null?st(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):a?st(e-i+n.sink*2.35,0,s):0}function ju(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function Vm(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:a=!1,x:o=0,y:c=0,side:l=0,boost:h=!1}=i,f=Ke[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,p=Math.exp(-t.h/4200),u=Ke[t.id]+17,d=n.fuel>0&&n.engine==="ready",m=(N,J,ct)=>N+st(J-N,-ct*e,ct*e);t.pitchRate=m(t.pitchRate,st(o,-1,1)*.27,.35),t.yawRate=m(t.yawRate,st(c,-1,1)*.41,.49),t.pitch=st(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(st(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),g=Math.cos(t.yaw),y=-x*t.vx-g*t.vz,_=g*t.vx-x*t.vz,M=Math.hypot(t.vx,t.vz);n.thrust=d?m(n.thrust,a?0:s,3.8):0;let T=(h?25:16)*n.thrust;t.transition=Math.sqrt(f/(.0046*p));let A=Math.max(0,y)**2*.0046*p,v=st(Math.max(0,n.thrust)*2,0,1),E=st(A/f,0,1)*v,w=E*st(f+1.32*t.sink,-3,f*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),S=w+T*Math.sin(t.pitch)+51e-5*p*t.sink*Math.abs(t.sink),b=d?$u(t,t.h,f,S,u,r,a):0,C=d&&t.hold!=null&&!s&&!l?ju(M,u,b):0;n.liftPower=Math.hypot(b,C)/u,t.hover=!!a||t.hold!=null,t.airspeed=Math.max(0,y),t.support=E,t.sink+=e*(f-S-b),t.h+=e*-t.sink;let D=T*Math.cos(t.pitch),I=l*9-_*(.22+.025*M)-w*Math.sin(t.bank),z=t.pitch+Math.atan2(t.sink,Math.max(1,y)),L=C/Math.max(.001,M)+p*M*(57e-5+.0034*Math.sin(z)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(a?1.27:0);t.vx+=e*(-x*D+g*I-L*t.vx),t.vz+=e*(-g*D-x*I-L*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",d||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let P=Hs(t.shipX,t.shipZ,t.id),k=t.h-P;t.clearance=k;let V=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&k<V+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),k<=0&&(t.h=P,t.sink>(n.gearTravel>.96?5:2.4)||M>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=P,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var Gm=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],Hm=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],Wm=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?Hm:Gm)[n.view-4]?.[0];function Lc(n,t,e){let[,i,s]=(t.carrier?Hm:Gm)[t.view-4],r=Z(...i),a=Z(...s),o=Z(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new Wt().lookAt(r,a,o)).premultiply(e.quaternion)}function qm(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),a=s?e:i,o=s?Z(2.28,.53,6.42):Z(-3.74,1.42,12.12),c=s?Z(.46,.13,5.91+Math.min(3,r*.46)):Z(0,0,8.52);n.position.copy(o).applyQuaternion(a.quaternion).add(a.position),n.quaternion.setFromRotationMatrix(new Wt().lookAt(o,c,Z(0,1,0))).premultiply(a.quaternion)}function Xm(n,t){let e=Z(1.34,-4.59,7.88),i=Z(0,Kn.outerY,Kn.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new Wt().lookAt(e,i,Z(0,0,-1))).premultiply(t.quaternion)}function Ym(){let n=new cn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,ui);n.wrapS=n.wrapT=en,n.magFilter=n.minFilter=Ve,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new Jt},opacity:{value:0}},e=new ee(new vn(31,32,20),new Re({transparent:!0,depthWrite:!1,side:$e,uniforms:t,vertexShader:`varying vec3 dir;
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
   }`}));return e.renderOrder=-1,(i,s,r)=>{let a=r.surface,o=r.entry,c=a?a.h:o?.alt??1e6,l=a?It.smoothstep(c,a.id===3?900:370,1720):1-It.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][a?.id??o.id]))}}var Zm="periapsis.transfer.v1";function x2(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=Z().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function y2(n,t){let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function v2(n,t){return!t||typeof t!="object"?t:t.v3?Z().fromArray(t.v3):t.quat?new ue().fromArray(t.quat):t.v2?new Vt().fromArray(t.v2):t.v4?new pe().fromArray(t.v4):t.euler?new le().fromArray(t.euler):Array.isArray(t.path)?new Ms(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function $m(n,t={}){let e=0,i=!1;function s(r=!1){let a=Date.now();if(!(!r&&a-e<1e3)){e=a;try{let o={version:2,at:a,flight:n,prefs:t.read?.()};localStorage.setItem(Zm,JSON.stringify(o,y2))}catch(o){i||console.warn("Flight save unavailable",o),i=!0}}}try{let r=JSON.parse(localStorage.getItem(Zm)||"null",v2);if(r?.version===2){let a=r.flight;if(!a.pos?.isVector3||!a.q?.isQuaternion||!Number.isFinite(a.t)||!a.vel?.isVector3)throw Error("Invalid flight");for(let[o,c]of Object.entries(a))!(o in Object.getPrototypeOf(n))&&o!=="say"&&(n[o]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(o=>!o.hits)&&(n.damage=n.damage.filter(o=>o.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let o=(Date.now()-r.at)/1e3;o>5&&n.sleep(o)}}else r&&x2(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var Dc=[{h:945,x:16},{h:405,x:-15}],jm=14,Fc=24;function Ju(n){if(n.id===3){if(n.phase==="down")return Dc.find(t=>n.h>=t.h-Fc-10);if(n.phase==="up")return Dc.findLast(t=>n.h<=t.h+Fc+10)}}function Uc(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return jm-e-Math.abs(n.shipX-t.x)}function Qu(n){let t=Ju(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&Uc(n,t)<2.5,s=st(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function Jm(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of Dc)Math.abs(n.h-e.h)<=Fc+8&&Uc(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function Qm(){let n=new an,t=new $n({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of Dc)for(let s of[-1,1]){let r=new kn(1,1,1,28,10,64),a=r.attributes.position,o=[];for(let c=0;c<a.count;c++){let l=a.getX(c)*s+.5,h=a.getY(c),p=a.getZ(c)*620,u=Math.max(0,Math.abs(p)-38),d=Math.sin(p*.095+l*26)*.55+Math.sin(p*.021-l*14)*.3+Math.cos(l*52+p*.37)*.15,m=st(u/56+l*9,0,1),x=jm+Math.min(1,u/45)*(10+d*13)+Math.abs(h)*1.2,g=e+h*(Fc*2+m*d*31)+d*m*13+Math.sin(p*.1)*m*3;a.setXYZ(c,i+s*(x+l**1.7*375),g,p);let y=st(.24+(h+.5)*.49+.12*d+.105*Math.cos(h*71+p*.018)+.09*Math.sin(p*.43),.06,1);o.push(.052+.79*y*y,.14+.72*y,.225+.73*y)}r.setAttribute("color",new he(o,3)),r.computeVertexNormals(),n.add(new ee(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var _2=2/139.6,Ku;function M2(){return Ku||(Ku=fetch(He("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let o=0;o<i;o++,e+=2)s[o]=t.getInt16(e,!0)*_2/400;let r=new Me;r.setAttribute("position",new Ie(s,3)),r.computeVertexNormals();let a=new Float32Array(i);for(let o=0;o<i;o+=9){let c=Math.abs(s[o+1]),h=Math.abs(s[o+2])<.121&&Math.abs(s[o])<.121?.145:c>.97?.27:.36;for(let f=o;f<o+9;f+=3)a[f]=h,a[f+1]=h*.99,a[f+2]=h*.94}return r.setAttribute("color",new Ie(a,3)),r})})),Ku}var Km=Mc();Km.shininess=48;function kc(n){let t=fe(n),e=[],i=[],s=new Ci({color:1053721,shininess:85}),r=-1;for(let o=0;o<4;o++){let c=fe(t,(o-1.5)*.251,1,0);e.push(c);let l=ge(c);for(let h of[-1,1]){for(let f of[-.745,-.497,0,.497,.745])o>0&&o<3&&f<0||l.box(Ct,0,f,h*.1229,.244,.004,.002);for(let f of[-.103,.103])for(let p of[-.972,-.475,.475,.972])l.cyl(2631973,f,p,h*.124,.004,.003,1.57,0,0,8)}if(o===1||o===2){for(let d of[-.627,.627])l.box(10197911,0,d,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=fe(c,0,.405,.124),f=document.createElement("canvas");f.width=f.height=256;let p=new zn(f);p.colorSpace=Oe;let u=new ee(new hn(.219,.255),new ln({map:p}));if(u.position.z=.01,h.add(u),i.push({panel:h,map:p,c:f.getContext("2d"),i:o}),o===1){let d=document.createElement("canvas");d.width=256,d.height=384;let m=d.getContext("2d");m.fillStyle="#cc562c",m.save(),m.translate(103,354),m.rotate(-Math.PI/2),m.font="bold 114px sans-serif",m.fillText("TARS",0,0),m.restore();for(let y=0;y<12;y++)m.beginPath(),m.arc(143+37*(y%3),51+42*Math.floor(y/3),y%3===0?12:9,0,Math.PI*2),m.fill();let x=new zn(d);x.colorSpace=Oe;let g=new ee(new hn(.233,.33),new ln({map:x,transparent:!0,depthWrite:!1}));g.position.set(0,.063,.13),c.add(g)}}l.finish()}M2().then(o=>{o.forEach((c,l)=>{let h=new ee(c,l<4?Km:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function a(o,c){if(t.scale.setScalar(o.propScale?.76:1),!(o.t>=r&&o.t-r<.12)){r=o.t;for(let{map:l,c:h,i:f}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=f===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let p=o.surface;h.fillText(f===1?"TARS":p?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let u=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);f===1?u.slice(0,5).forEach((d,m)=>h.fillText(d,14,91+m*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(p&&p.id!==2?String(p.readings||0):p?Math.max(0,Math.ceil(p.left))+" S":o.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(p?.id===3?"ICE READINGS":p?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let d=0;d<21;d++)h.fillRect(13+d*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(d*.7+o.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:a,pose(o,c,l,h=!1,f=0,p=0){let u=Math.sin(o),d=Math.cos(o),m=Math.pow(Math.abs(d),6),x=.066*c*u;for(let g=0;g<4;g++){let y=e[g],_=g===0?-1:g===3?1:0;if(h){let S=(g<2?-1:1)*.224*d;y.rotation.set(S,0,.024*u),y.position.set((g-1.5)*.251,Math.cos(S)+.126*Math.abs(Math.sin(S))+.118*Math.max(0,u*(g<2?-1:1)),-.92*Math.sin(S));continue}let M=_*u,T=c*Math.max(0,M),A=c*(_?.335*_*d:-.044*d);y.rotation.x=A,y.rotation.z=x+(_?.13*_*T:0);let v=Math.cos(y.rotation.z),E=Math.cos(A)*v+.123*(Math.abs(Math.sin(A))+Math.abs(Math.sin(y.rotation.z))),w=_?.204*T+.047*c*m:.127*c*(1-m);if(y.position.y=E+w,y.position.x=(g-1.5)*.251+.095*_*T,y.position.z=-.84*Math.sin(A)+.006*l,f>0){let S=p+g*Math.PI/4;y.rotation.x+=f*Math.atan2(Math.sin(S-A),Math.cos(S-A)),y.rotation.z*=1-f,y.position.y+=(1.012-y.position.y)*f,y.position.z*=1-f}}}}}var xe=128,ki=.25,zc=1/40,b2=.46,S2=Ke[2]*b2,w2=S2*zc*zc/(ki*ki),t0=xe*ki;function e0(){let n=new Float32Array(xe*xe),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(xe*xe*4),r=0,a=0,o=0,c=0,l=0,h=-1;for(let d=0;d<xe;d++)for(let m=0;m<xe;m++){let x=Math.min(m,d,xe-1-m,xe-1-d);i[d*xe+m]=.984-.49*Math.max(0,1-x/12)**2}function f(d,m,x){if(d=Math.round(d/ki)-r,m=Math.round(m/ki)-a,!(d<3||m<3||d>=xe-3||m>=xe-3))for(let g=-2;g<=2;g++)for(let y=-2;y<=2;y++){let _=y*y+g*g;t[(m+g)*xe+d+y]+=x*(_===0?1:_<=2?.31:-.2175)}}function p(){for(let m=1;m<xe-1;m++)for(let x=m*xe+1;x<(m+1)*xe-1;x++){let g=n[x],y=n[x-1]+n[x+1]+n[x-xe]+n[x+xe]-4*g;e[x]=(g+(g-t[x])*i[x]+w2*y)*(.999-.04*(1-i[x]))}let d=t;t=n,n=e,e=d}function u(d,m){let x=Math.floor((d.out?d.x:d.shipX)/ki)-xe/2,g=Math.floor((d.out?d.z:d.shipZ)/ki)-xe/2;if(Math.abs(x-r)>8||Math.abs(g-a)>8){for(let y of[n,t]){e.fill(0);for(let _=1;_<xe-1;_++){let M=_+g-a,T=Math.max(1,1+r-x),A=Math.min(xe-1,xe-1+r-x);M>0&&M<xe-1&&A>T&&e.set(y.subarray(M*xe+T+x-r,M*xe+A+x-r),_*xe+T)}y.set(e)}r=x,a=g}if(d.touch>=0&&d.touch!==h){h=d.touch;for(let y=0;y<36;y++)f(d.shipX+3.9*Math.sin(y*.17453),d.shipZ+7.6*Math.cos(y*.17453),.046)}if(d.out&&!d.inPassage&&!d.jumpHeight){let y=Math.floor(d.pace/.52),_=Math.floor(d.stride/.61);(y!==c||d.landFlex>.94)&&f(d.x+(y%2?.13:-.13),d.z,d.landFlex>.94?.096:.04),_!==l&&f(d.bot.x,d.bot.z,.067),c=y,l=_}for(o+=Math.min(.25,m);o>=zc;)p(),o-=zc;for(let y=xe;y<xe*xe-xe;y++)s[4*y]=128.5+Math.max(-127,Math.min(127,n[y]*680)),s[4*y+1]=128.5+Math.max(-127,Math.min(127,(n[y+1]-n[y-1])*740)),s[4*y+2]=128.5+Math.max(-127,Math.min(127,(n[y+xe]-n[y-xe])*740)),s[4*y+3]=Math.min(255,Math.abs(n[y]-t[y])*12e3);return[r*ki,a*ki]}return s.fill(128),{pixels:s,update:u,N:xe}}var n0=`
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
`,i0=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${t0.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,T2=i0+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${Fm}
  vec2 p=P.xz;
  float height=swell*h;
  ${km}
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
}`,A2=i0+n0+`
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
}`;function E2(n,t){let e=n===2,i=new hn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=o=>o*94+o**3*1950+o**15*12500;for(let o=0;o<s.count;o++){let c=s.getX(o)*2,l=-s.getY(o)*2,h=r(c),f=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(o,h,Hs(h,f,n),f)}i.computeVertexNormals();let a=new ee(i,new Re({uniforms:t,vertexShader:T2,fragmentShader:A2,side:Ue}));return a.frustumCulled=!1,a}function s0(n,t,e,i){let{renderer:s,camera:r,scene:a}=n,o=new vs,c=kc(o),l=Sc(o),h=new ee(new vn(18e3,40,28),new Re({side:$e,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:n0+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,o.add(h);let f=new cn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,ui);f.wrapS=f.wrapT=en,f.magFilter=f.minFilter=Ve,f.needsUpdate=!0;let p={};for(let[P,k]of Object.entries({detail:0,randomField:f,hullPlane:new pe,wake:f,wakeOrigin:new Vt,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new Vt,craft:new Vt,boots:new Vt,sun:Z(),air:new Jt,lightColor:new Jt,deep:new Jt}))p[P]={value:k};h.material.uniforms=p;let u=new Ji(16772825,2.4);o.add(u,new Ss(14872063,9007717,1.65));let d=fe(o,13,0,-22),m=ge(d);m.cyl(Ft,0,.7,0,.11,1.7,0),m.box(Ct,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let P of[-1,1])m.rod(Ft,[0,1.18,0],[P*.54,.05,0],.057);m.cyl(We,0,1.886,0,.126,.31,0,0,0,12,.126,1),m.finish();let x=ti(d,0,1.98,0,3.8,3.8,16750132,1),g=fe(o),y=ge(g);for(let P of[-1,1])for(let k of[-1,1]){let V=P*2.35,N=k*4;y.rod(Ft,[P*1.66,.14,N-.64],[V,-1.42,N],.145),y.rod(10921893,[V,-1.42,N],[P*2.05,-.36,N+.78],.073),y.cyl(Ct,V,-1.36,N,.147,.46,0,0,Math.PI/2),y.box(Ct,V,-1.48,N,.69,.19,2.1,0,0,0,.075),y.box(Ft,V,-1.38,N-1.11,.69,.13,.49,.43,0,0,.034);for(let J=0;J<7;J++)y.box(Ft,V,-1.375,N-.81+J*.28,.51,.027,.05)}y.finish();let _=1400,M=new Float32Array(_*3),T=new Me;for(let P=0;P<M.length;P++)M[P]=Math.random();T.setAttribute("position",new Ie(M,3));let A=new Yi(T,new Re({transparent:!0,depthWrite:!1,uniforms:p,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));A.frustumCulled=!1,o.add(A);let v=new Yi(T,new Re({transparent:!0,depthWrite:!1,uniforms:{...p,vent:{value:0},lift:{value:0},origin:{value:Z()},pose:{value:new te}},vertexShader:`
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
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));v.frustumCulled=!1,o.add(v);let E,w,S,b,C,D;function I(){E&&(b&&(o.remove(b),b.userData.release(),b=null),D&&(D.dispose(),C=D=null,p.wake.value=f),o.remove(E,w),E.geometry.dispose(),E.material.dispose(),w.dispose(),w.geometry.dispose(),w.material.dispose(),E=w=S=null)}function z(P){I(),P===2&&(C=e0(),D=new cn(C.pixels,C.N,C.N,mn),D.magFilter=D.minFilter=Ve,D.needsUpdate=!0,p.wake.value=D),S=P,E=E2(S,p),o.add(E);let k=S===3;k&&(b=Qm(),o.add(b)),p.air.value.set([0,0,12632249,11914714,15119238][S]),p.deep.value.set([0,0,4410712,3164518,4728885][S]),p.lightColor.value.set(k?13430271:16770758),p.sun.value.set(-.43,k?.34:.24,-.88).normalize(),u.position.copy(p.sun.value),w=new Ma(new wa(1,0),new $n({color:k?8562875:8802619,roughness:.86,flatShading:!0}),S===2?0:1e3);let V=new Ge;for(let N=0;N<w.count;N++){let J=14+Math.random()**2*102,ct=Math.random()*6.28,_t=J*Math.sin(ct),Gt=J*Math.cos(ct),rt=.05+Math.random()**3*J*.055;J<50&&(rt*=.29),V.position.set(_t,Hs(_t,Gt,S)-rt*.51,Gt),V.rotation.set(.34,ct,.21),V.scale.set(rt,rt*(k?1.66:.73),rt*1.14),V.updateMatrix(),w.setMatrixAt(N,V.matrix)}o.add(w)}function L(P,k,V){p.detail.value=+n.ultra();let N=P.surface;N.id!==S&&z(N.id);let J=S===2,ct=N.h,_t=N.t,Gt=N.impact;if(J&&ct<30&&(p.wakeOrigin.value.set(...C.update(N,V)),D.needsUpdate=!0),p.planing.value=N.flood==="riding"?It.smoothstep(Math.hypot(N.vx,N.vz),26,100):0,p.hullYaw.value=N.yaw,p.stepRate.value=Math.min(1,N.move),p.t.value=N.weatherTime??_t,p.storm.value=N.wind,p.front.value=J?Gs(N):0,p.world.value=S,p.alt.value=ct,p.craft.value.set(N.shipX,N.shipZ),J){let Bt=Z(0,1,0).applyQuaternion(N.attitude);p.hullPlane.value.set(-Bt.x/Bt.y,-Bt.z/Bt.y,N.heave+.03,N.flood==="riding"?1:0)}p.touch.value=N.touch<0?-1:_t-N.touch,p.robot.value.set(N.out?N.bot.x:400,N.out?N.bot.z:400),p.boots.value.set(N.out?N.x:400,N.out?N.z:400);let rt=t.ship;o.add(rt,e.room),rt.visible=P.view!==1||N.out&&(!N.inPassage||N.depth>6.8);let q=It.smoothstep(ct,410,1800);rt.position.set(N.shipX,ct+(J?.96:1.24+.32*P.gearTravel)+N.heave+Gt*2,N.shipZ),rt.quaternion.copy(N.attitude),t.body.rotation.set(-.023*q,0,-.057*q),t.update(P.t,Math.max(wc(P),N.spark||0),0,1,N,P.pos,null,1/0,P.liftPower);let Q=v.material.uniforms;Q.origin.value.copy(rt.position),Q.pose.value.setFromMatrix4(new Wt().makeRotationFromQuaternion(rt.quaternion)),Q.vent.value=N.vent||(N.flood==="draining"?.31:0),Q.lift.value=Math.min(1,P.liftPower*2)*Math.exp(-ct*.2)+Math.exp(-Math.abs(_t-N.touch))+.5*Math.min(1,N.heave/20),v.visible=J&&(Q.vent.value>0||Q.lift.value>.02),g.visible=rt.visible&&P.gearTravel>.001,g.scale.y=P.gearTravel,g.position.copy(rt.position),g.quaternion.copy(rt.quaternion),e.update(P,k,V),e.room.visible=!rt.visible||N.out||N.hatch>0,e.room.position.copy(rt.position).add(Z(0,-.82,0).applyQuaternion(rt.quaternion)),e.room.quaternion.copy(rt.quaternion);let ot=(Bt,O)=>Em(N,Bt,O,Hs(Bt,O,S)-(J?.34:0)),dt=ot(N.x,N.z);l.pose(N,P,dt,ot),c.bot.visible=N.out||N.hatch>0,c.bot.position.copy(N.bot),c.bot.position.y=ot(N.bot.x,N.bot.z),c.bot.scale.setScalar(N.inPassage?.87:1),c.bot.rotation.y=N.heading;let xt=/Sampling|Testing/.test(N.botActivity||"");if(c.bot.rotation.x=xt?-.16*Math.sin(Math.PI*st((N.nextJob-N.t)/10,0,1)):0,N.out&&c.pose(N.stride*3.13,Math.min(1,N.robotSpeed*.48),k.level,!1,N.roll,N.stride),N.out&&c.refresh(P,k),c.bot.visible&&!P.propScale&&c.bot.scale.setScalar(.9+.1*It.smoothstep(gn(N,N.bot.x,N.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(_t*6),d.visible=!N.sample,N.out){if(r.position.set(N.x,dt+(N.jumpHeight||0)-.071*(N.landFlex||0)+(N.eye||1.628)+Math.sin(N.pace*4)*.027,N.z),r.rotation.set(P.pitch,P.yaw,.017*Math.sin(N.pace*2),"YXZ"),P.view!==1){let Bt=l.root.position.clone().add(Z(0,1.13,0)),O=P.view===2?Z(.46,.79,3.54).applyEuler(new le(st(P.pitch,-.88,.17),P.yaw,0,"YXZ")):Z(0,0,5).applyEuler(new le(-N.orbitPitch,N.orbitYaw,0,"YXZ"));for(let qt=1;qt<=16;qt++){let Pt=Bt.clone().addScaledVector(O,qt/16).sub(rt.position).applyQuaternion(rt.quaternion.clone().invert());if(!(Math.abs(Pt.x)<.65&&Pt.z>.25&&Pt.z<9.5&&Pt.y<.97)&&Math.abs(Pt.x)<4.96&&Math.abs(Pt.y)<1.55&&Pt.z>-10.35&&Pt.z<8.65){O.multiplyScalar((qt-1)/16);break}}r.position.copy(Bt).add(O),r.position.y=Math.max(r.position.y,.6+Hs(r.position.x,r.position.z,S)),r.lookAt(Bt),O.length()<.66&&(l.root.visible=!1,r.position.copy(Bt).add(Z(0,.488,0)),r.rotation.set(P.pitch,P.yaw,0,"YXZ"))}}else if(P.view>=4)Lc(r,P,rt);else if(P.view===1)e.eye(r.position,P).applyQuaternion(rt.quaternion).add(e.room.position),r.rotation.set(P.walk?P.pitch:P.pitch-.052-.15*(1-q)*Math.min(1,ct/150),P.yaw,0,"YXZ"),r.quaternion.premultiply(rt.quaternion);else{let Bt=Z(5,6.6-3.6*P.liftPower*It.smoothstep(ct,1,7),29).applyAxisAngle(Z(0,1,0),N.yaw);if(P.view===3&&(Bt=Z(0,0,26).applyEuler(new le(-N.orbitPitch,N.orbitYaw,0,"YXZ"))),J&&ct<1250){if(P.view===2&&N.phase==="landed"){let Lt=It.smoothstep(Gs(N)-N.shipZ,-Ja-460,-Ja+115)*(1-It.smoothstep(Gs(N)-N.shipZ,2850,4500));Bt.applyAxisAngle(Z(0,1,0),Lt*(1.53-N.yaw)),Bt.multiplyScalar(1+Lt*.27),Bt.y+=Lt*Math.min(6,N.heave*.15)}let O=rt.position.y+1.8,qt=Bt.y+Math.min(3,N.heave*.21);for(let Lt=2;Lt<=16;Lt++){let wt=Lt/16,B=Vs(N,N.shipX+Bt.x*wt,N.shipZ+Bt.z*wt);qt=Math.max(qt,1.8+(B-O+wt*7)/wt)}let Pt=N.cameraLift??qt;Bt.y=N.cameraLift=Math.max(qt,Pt+(qt-Pt)*(1-Math.exp(-V*3.1)))}if(r.position.copy(rt.position).add(Bt),r.lookAt(rt.position.clone().add(Z(0,1.8,-1))),P.view===3&&q>0){let O=Bt.clone().applyQuaternion(rt.quaternion),qt=new ue().setFromRotationMatrix(new Wt().lookAt(O,Z(),Z(0,1,0).applyQuaternion(rt.quaternion)));r.position.lerp(rt.position.clone().add(O),q),r.quaternion.slerp(qt,q)}if(P.view===2&&q>0){let O=Z(0,(5.57-3.1*P.liftPower+Math.sin(P.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(rt.quaternion);r.position.lerp(rt.position.clone().add(O),q),r.quaternion.slerp(rt.quaternion,q)}}if(P.view===2&&N.phase==="down"&&S===3&&!N.out&&!N.free){let Bt=It.smoothstep(ct,150,355)*(1-It.smoothstep(ct,1210,1770)),O=Z(0,31,11).applyAxisAngle(Z(0,1,0),N.yaw),qt=new ue().setFromRotationMatrix(new Wt().lookAt(O,Z(),Z(0,1,0)));r.position.lerp(O.add(rt.position),Bt),r.quaternion.slerp(qt,Bt)}if(N.out&&c.bot.visible){let Bt=r.position,O=Z(N.x,dt+1.23,N.z).sub(Bt),qt=c.bot.position.clone().add(Z(0,1.12,0)).sub(Bt),Pt=st(qt.dot(O)/Math.max(O.lengthSq(),.001),0,1);qt.addScaledVector(O,-Pt).length()<.83&&(c.bot.visible=!1)}let $t=.001*N.wind+91e-6*Math.abs(N.heaveRate)+.028*Math.exp(-Math.abs(_t-N.touch)*2)+.087*Gt;r.rotateZ(Math.sin(_t*19)*$t+Gt*.42),r.rotateX(Math.sin(_t*41)*$t),r.updateMatrixWorld(),h.position.copy(r.position),i(o,r,P),s.setRenderTarget(null),s.clear(),s.render(o,r),a.add(rt,e.room)}return L.prepare=P=>{S!==P&&z(P)},L.release=I,L}var Ws=(...n)=>new G(...n),Nc=Ws(0,0,1),R2=.4,tf=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;tf.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}tf.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var C2=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function r0(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,a,o,c]of C2){let l=Ws(r,a,o).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,f,p,u,d]of tf){if(Math.abs(l.z)>d+c)continue;let m=Math.cos(h),x=Math.sin(h),g=l.x*m+l.y*x-f,y=-l.x*x+l.y*m;if(Math.abs(g)>p+c||Math.abs(y)>u+c)continue;let _=Ws(g,y,l.z);_.sub(_.clone().clamp(Ws(-p,-u,-d),Ws(p,u,d)));let M=c-_.length();if(M<=0||M<=s?.pen)continue;_.lengthSq()||_.set(0,0,l.z>=0?1:-1),_.normalize().applyAxisAngle(Nc,h),s={point:l.clone().addScaledVector(_,-c).applyQuaternion(n.stationQ),pen:M,normal:_.applyQuaternion(n.stationQ)}}}return s}function ef(n,t,e,i){let s=i.normal,r=i.point,a=n.dockAxis.clone().cross(r).multiplyScalar(e),o=n.vel.clone().multiplyScalar(t).sub(a),c=Math.max(0,-o.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<R2||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*o.length()),h=Math.min(1,l/18),f=n.body[1].clone().multiplyScalar(t).add(r),p={t:n.t,n:s,velocity:a,origin:f,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:f.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};if(L2(n,p,l,o,t,e),n.damage.push(p),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector(Ws(.17,.3,-.25),h),n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let u=Ws(0,1,0).applyQuaternion(n.q),d=n.pos.clone().multiplyScalar(t).addScaledVector(u,2.5).addScaledVector(s,2),m=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(s,1.1).addScaledVector(u,2.2);n.eva={pos:d,drift:m,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message("Rapid decompression \xB7 Suit on emergency oxygen",5)}function a0(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new ue().setFromEuler(new le((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new ue().setFromEuler(new le(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var o0=12e5,Ka=25e3,Bc=o0*24**2,P2=Bc*.56,I2=101.325;function l0(n,t,e,i){let s=e.clone().divideScalar(o0);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/Bc}function L2(n,t,e,i,s,r){let a=t.station,o=t.ship,c=Math.hypot(a.x,a.y)>17?(Math.round(Math.atan2(a.y,a.x)*6/Math.PI)+12)%12:a.x>5?13:12,l=o.z>4.5?Math.abs(o.x)>1.55?o.x>0?3:2:1:Math.abs(o.x)>3.6?o.x>0?5:4:0,h="E"+c,f="R"+l;t.hits=[h,f],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(Bc*r));for(let x of t.hits){let g=x[0]==="R",y=n.sections[x]??={integrity:100,pressure:g&&l>1?null:I2,area:0,volume:g?l===0?78:13:c===12?65:c===13?100:350},_=y.integrity;y.integrity=Math.max(0,_-(g?100:83)*Math.min(1,e/18)**1.35),y.integrity<=82&&y.pressure!==null&&(y.area+=6e-4+.18*((100-y.integrity)/100)**3,y.arm=(g?o:a).clone(),y.normal=t.n.clone().multiplyScalar(g?-1:1).applyQuaternion((g?t.shipQ:t.stationQ).clone().invert()))}let p=a.clone().applyQuaternion(t.stationQ),d=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(d,-1/s);let m=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(d).multiplyScalar(Ka);if(n.sections[h].area>0){let x=Ka*.9*t.strength;m.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/Ka/s)}l0(n,p,m,s)}function nf(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let a=r.pressure;r.pressure=a*Math.exp(-t*196*r.area/r.volume);let o=(a-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-o*318),f=r.arm.clone().applyQuaternion(l);c||n.linked?l0(n,f,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(Ka*e)),n.omega.addScaledVector(f.cross(h).applyQuaternion(n.q.clone().invert()),1/(Ka*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),a=n.momentum.length()/P2,o=new ue().setFromAxisAngle(r,a*t);n.mount.premultiply(o).multiply(new ue().setFromAxisAngle(Nc,-a*t)).normalize();let c=Nc.clone().applyQuaternion(n.mount),l=new ue().setFromUnitVectors(c,r);n.mount.premultiply(new ue().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot(Nc.clone().applyQuaternion(n.mount))/Bc}n.spinBias+=t*(n.stationSpin-i)}}var sf=.08,c0=n=>Z(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),h0=(n,t)=>1-Math.exp(-t*(n.carrier?1.12:3.1));function qs(n,t,e){let i=n.q.clone().invert().multiply(e),s=Z(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),o=s.setLength((i.w<0?-r:r)/t).sub(n.omega).divideScalar(h0(n,t)).add(n.omega).divide(c0(n));return{x:o.x,y:o.y,z:o.z}}function u0(n,t,e,i,s){if(e.drive!=null||e.brake)return{...qs(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||Z(),a=e.velocity||Z(),o=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(o).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=a.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(sf).clampLength(0,1);return{...qs(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function to(n,t,e,i){let{x:s=0,y:r=0,z:a=0,brake:o=!1,precision:c=!1}=e,l=Z(st(s,-1,1),st(r,-1,1),st(a,-1,1)).multiply(c0(n));n.omega.lerp(l,h0(n,t)),n.q.multiply(new ue().setFromEuler(new le(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let h=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!o,f=n.sections?.R2?.integrity??100,p=n.sections?.R3?.integrity??100,u=n.carrier?1:(f+p)/200,d=h?st(e.drive||0,-1,1)*u:0;f!==p&&!n.carrier&&(n.omega.y+=t*d*(p-f)*8e-4),n.previousDrive=n.thrust,n.commandDrive=d,n.precision=!!c,n.thrust=c?0:n.thrust+(d-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(h&&e.strafe||0,h&&e.lift||0,c?-d:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function rf(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:a=!1}=e,o=n.translation.clone().multiplyScalar(sf),c=0;if(!s){let h=Uu(i,r),f=n.previousDrive-n.commandDrive,p=-Math.expm1(-6*t)/6;o.z=-h*(n.commandDrive+f*p/t),c=-h*f*((t-p)/6-.5*t*p)}o.applyQuaternion(n.q),a&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,o.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(o).applyQuaternion(n.q.clone().invert()).divideScalar(sf).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(Z(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(o,.5*t*t/i),n.vel.addScaledVector(o,t/i).clampLength(0,.12),a&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(o.length()*.24+18e-5))}var af=n=>Math.hypot(n.x-13,n.z+22),f0=n=>n.id===2?"Wave":"";function Xs(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:Z(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},Yu(n,n.surface),n.omega.set(0,0,0)}function Oc(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):(Ui(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),Nm(n,e,t);return}if(t==="exit"||t==="board")Rm(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&af(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function d0(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,Yu(n,i),i.phase==="landed"&&(Pm(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,Oc(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:a=0,side:o=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let f=i.phase!=="landed";if(f&&(s||h||r||a||o||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&Ui(n),f&&i.free)Vm(n,i,t,e);else if(i.phase==="down"){let y=Ke[i.id];(s||r||a||o||l)&&(i.guided=!1);let _=i.id===3&&i.guided?Qu(i):null,M=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),T=s<-.05,A=l||_?.hold?0:T?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,M*(1+Math.max(0,s)*.36)),v=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),E=y/(1+i.h/(i.local.radius*i.local.scale))**2,w=st(E-v+(i.sink-A)*3.2,0,y+17);i.sink+=t*(E-v-w),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||_?.hold;let S=st(i.h/8,0,1);i.yawRate+=(a*.37*S-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let b=Math.sin(i.yaw),C=Math.cos(i.yaw),D=st(-1.6*i.shipZ-1.6*i.vz,-14,14),I=st(_?(_.lateral*C-D*b)/7:o-a,-1,1)*S*7,z=st(_?(_.lateral*b+D*C)/8:r,-1,1)*S*8;i.vx+=t*(I*C+z*b-i.vx*1.1),i.vz+=t*(z*C-I*b-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let L=i.shipX-13,P=i.shipZ+22,k=Math.hypot(L,P);if(k<14&&i.h<24&&(i.shipX=13+14*L/Math.max(.001,k),i.shipZ=-22+14*P/Math.max(.001,k)),i.waveOrigin=i.shipZ,i.id!==2){let N=Math.hypot(i.shipX,i.shipZ),J=31+Math.min(90,i.h*.22);N>J&&(i.shipX*=J/N,i.shipZ*=J/N)}i.bank+=(st(-I*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let V=It.smoothstep(i.h,65,1800);i.pitch+=(-1.32*V-.095*S+z*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=w/(y+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let y=Qu(i);i.vx+=t*(y.lateral-i.vx*1.1),i.shipX+=i.vx*t,y.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*It.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&zm(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let y=i.id===2&&i.out?i.left+(i.z-i.shipZ)/rs:i.left;y<48&&!i.warning&&(i.warning=1,n.say("wave")),y<22&&i.warning===1&&(i.warning=2,Qa(n)==="Outside"&&n.say("backnow")),y<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(Qa(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}f&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,Ui(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=st((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,Jm(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:st(1-i.left/78,0,1)*st((i.left+34)/22,0,1);let{basis:p,normal:u,radius:d,scale:m,attitude:x}=i.local;i.attitude.setFromEuler(new le(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,It.smoothstep(i.h,1110,1800)),n.q.copy(p).multiply(i.attitude);let g=Z(i.shipX,d*m,i.shipZ).applyQuaternion(p).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(g,d+(i.h+i.heave)/m),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let y=g.clone().multiplyScalar(-i.sink);i.manualLift&&y.add(Z(i.vx,0,i.vz).applyQuaternion(p).projectOnPlane(g)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:y,departing:!i.manualLift,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(m),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var Zr=[0,0,12e3,13500,14700],eo=1800;function Ys(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*Zr[t]}function Vc(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=Z(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(Z(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),a=new ue().setFromRotationMatrix(new Wt().makeBasis(s,i,r)),o=a.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:a,attitude:o,scale:Zr[t]/e}}function p0(n,t){let e=st((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function k2(n,t,e,i,s){let r=Math.asin(st(i,-1,1))*180/Math.PI,a=90-p0(e,t.alt)*180/Math.PI,o=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<o?"lowentry":r>a+10?"steep":r<a-10?"shallow":"";t.band={pitch:r,desired:a,min:o,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function m0(n,t,e,i){let s=Ys(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),a=Z(0,0,-1).applyQuaternion(n.q),c=Z(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=p0(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),f=new ue().setFromUnitVectors(a,h),p=n.q.clone().rotateTowards(f.multiply(n.q),i*.21);return{...qs(n,i,p),drive:st(a.dot(r)*1.6,0,1)}}function g0(n,t,e,i,s,r,a,o,c=!1,l=!1){let h=n.body[t],f=Zr[t]/e,p=n.pos.clone().sub(h).normalize(),u=p.clone().negate(),d=Ys(n,t,e),m=n.entry;if(!m){if(d>eo&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&d>eo&&!n.manualEntry&&!(r>0&&s.dot(u)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;m=n.entry={id:t,alt:d,velocity:n.vel.clone().multiplyScalar(n.range<130?840:f).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(m.band=null,c&&(m.manualLift=!0),m.departing)if(o||r)m.departing=!1,n.thrust=0;else{let b=2.26*Zr[t]-d,C=Math.min(340,Math.sqrt(Math.max(0,b)*16)),D=-m.sink+st(C+.3+m.sink,-10*i,7*i),I=m.velocity.clone().projectOnPlane(p).multiplyScalar(Math.exp(-i*.38));if(m.velocity.copy(p).multiplyScalar(D).add(I),n.pos.addScaledVector(m.velocity,i/f),n.vel.copy(m.velocity).divideScalar(f),m.alt=Ys(n,t,e),m.sink=-D,n.thrust=.86,m.alt<=eo&&D<0){let z=Vc(n,t,e),L=m.velocity.clone().applyQuaternion(z.basis.clone().invert());Xs(n,{...z,height:m.alt,sink:-D,lateral:L.x,longitudinal:L.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=z.attitude.clone()}else b<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"));return!0}(o||r)&&(n.guided=!1);let x=m.velocity,g=Ke[t]/(1+d/Zr[t])**2,y=x.dot(u),_=Math.exp(-Math.max(0,d)/4200),M=Math.sqrt(Math.max(0,d-eo)*16+86**2),T=n.guided&&n.fuel>0?st((y-M)*2,0,45):0,A=c&&n.fuel>0&&n.engine==="ready",v=(a?19.61:9.80665)*n.thrust,E=Math.min(.48,_*(l?.0018:16e-5)*x.length()),w=Ke[t]+17,S=n.fuel>0?$u(m,d,g,v*s.dot(p)-E*y,w,A,!1):0;if(m.hold!=null&&!r&&n.fuel>0){let b=x.clone().projectOnPlane(p),C=ju(b.length(),w,S);x.addScaledVector(b.normalize(),-C*i),n.liftPower=Math.hypot(S,C)/w}else n.liftPower=Math.min(1,(S+T)/w);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(m.hold=null),o)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(u,i*(g-T)),x.addScaledVector(s,i*v),x.addScaledVector(p,i*S),x.multiplyScalar(Math.exp(-i*E)),n.guided||d<9e3){let b=x.clone().addScaledVector(u,-x.dot(u));x.addScaledVector(b,-Math.min(1,i*(n.guided?.025+.25*_:.14*_)))}if(m.heat=st(_*x.lengthSq()/39e3,0,1),m.sink=x.dot(u),m.braking=T>0,n.pos.addScaledVector(x,i/f),n.vel.copy(x).divideScalar(f),m.alt=Ys(n,t,e),m.sink>0&&!A&&(m.manualLift=!1),m.alt<11e3&&m.sink>=0&&!m.manualLift&&!A&&m.hold==null&&k2(n,m,t,s.dot(u),M),m.alt<=eo){let b=Vc(n,t,e),C=x.clone().applyQuaternion(b.basis.clone().invert());Xs(n,{...b,guided:n.guided,height:m.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=m.hold,A?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=b.attitude.clone()):t===3&&n.say("icepath")}else m.alt>4.4*Zr[t]&&m.sink<0&&(n.liftAxis=c?p.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var $s=n=>9.80665*(n?2:1),Pn=299792458,Zs=$s(!0),z2=14766e7;function Mn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function Gc(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,It.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let a=new Ms(i),o=a.getLength()*z2,c=2*Pn/Zs*Math.acosh(1+o*Zs/(2*Pn*Pn));return{curve:a,duration:c,meters:o}}function of(n){if(n.first){let f=n.elapsed<n.first.duration,p=f?n.first:n.last;p.elapsed=f?n.elapsed:n.elapsed-n.first.duration;let u=of(p);return n.kps=p.kps,n.braking=p.braking,n.passed=!f,n.remaining=p.remaining+(f?n.last.meters/1e3:0),u}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),a=r?Math.max(0,t-e):e,o=(r?n.endRapidity:n.startRapidity)||0,c=o+a*Zs/Pn,l=2*Pn*Pn*(Math.sinh(c*.5)**2-Math.sinh(o*.5)**2)/Zs/Math.max(1,s),h=r?1-l:l;return n.kps=Pn*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(It.clamp(h,0,1))}var N2=185e6,no=(n,t,e=!0)=>(100+n)*-Math.expm1(-$s(e)*t/N2);function x0(n,t,e){let i=Math.atanh(t/Pn),s=Math.atanh(e/Pn),r=Math.acosh((n.meters*Zs/(Pn*Pn)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Pn/Zs,duration:(2*r-i-s)*Pn/Zs}}function y0(n,t,e,i,s,r){let a=i[r],o=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,f=2*Math.asin(1/(1+l*h**2/c)),p=e.clone().cross(a).setLength([0,0,42800,29100,21100][r]),u=p.clone().normalize(),d=t.clone().sub(a).normalize(),m=d.clone().addScaledVector(u,-d.dot(u)).normalize(),x=Math.acos(It.clamp(u.dot(d),-1,1)),g=Math.min(Math.PI-f,x),y=C=>p.clone().addScaledVector(u,h*Math.cos(C)).addScaledVector(m,h*Math.sin(C)),_=y(g+f),M=y(g),T=_.length(),A=M.length();if(A<=T||n.distanceTo(a)<o*2.7)return null;let v=a.clone().addScaledVector(e,o*1.46),E=x0(Gc(n,v,e),0,T),w=x0(Gc(v,t,e),A,0),S=E.duration+w.duration,b=E.meters+w.meters;return{via:r,turn:f,gain:A-T,vi:T,vo:A,first:E,last:w,curve:E.curve,meters:b,duration:S}}var lf=1/492.55,cf=(n,t)=>lf/(n**1.5+t);function Hc(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:cf(n.length(),e),spin:e}}function _0(n,t,e){return Z().crossVectors(e.axis,n).multiplyScalar(e.omega).add(t)}function M0(n,t,e){let i=Z().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/lf),r=t.clone().divideScalar(Math.hypot(lf,t.length())),a=r.dot(i.normalize()),o=Math.max(0,r.lengthSq()-a*a);return 299792.458*Math.sqrt((s+a)**2+o*(1-s*s))/(1+s*a)}function v0(n,t,e,i){let s=cf(n.length(),e);t.addScaledVector(n,-i*s*s)}function b0(n,t,e,i){v0(n,t,e,i*.5),n.addScaledVector(t,i),v0(n,t,e,i*.5)}function S0(n,t,e,i){let{axis:s,omega:r,spin:a}=e,o=_0(n,t,e);b0(n,o,a,i),n.applyAxisAngle(s,-r*i),t.copy(o.applyAxisAngle(s,-r*i)).addScaledVector(Z().crossVectors(s,n),-r)}function w0(n,t,e){let i=n.clone(),s=_0(i,t,e),r=[i.clone()];for(let a=0;a<180;a++){let o=Math.min(.018/e.omega,.027/cf(i.length(),e.spin),.06*i.length()/Math.max(s.length(),1e-6));if(b0(i,s,e.spin,o),i.length()<ke(e.spin)||i.length()>94)break;r.push(i.clone())}return r}var ei=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],T0=Array.from({length:12},(n,t)=>Z(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),xi=T0.concat([Z()]),B2=[...T0.map((n,t)=>[t,(t+1)%12]),[12,0]],A0=B2.map(([n,t])=>{let e=xi[t].clone().sub(xi[n]),i=e.length(),s=xi[n],r=xi[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function E0(n){let t=xi.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var jr=Math.PI*2,ni=()=>new ue,Ze=(n,t,e,i="YXZ")=>ni().setFromEuler(new le(n,t,e,i)),$r=(n,t=Z(0,1,0))=>ni().setFromRotationMatrix(new Wt().lookAt(Z(),n,t)),js=Ze(0,Math.PI,0),P0=Ze(-.125,.072,-.145,"ZXY"),Xc=Ze(-.09,0,0).multiply(P0),zi=Z(0,1,0).applyQuaternion(Xc.clone().invert()),hf=Z(0,0,29).applyQuaternion(P0.clone().invert()),Yt=840,Wc=jr*5.6/60,ff=Z(466,-44,-810).divideScalar(Yt),I0=$r(ff),V2=Z(0,0,1).applyQuaternion(I0),Zc=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],Xe=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],Js=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),qc=(n,t,e)=>Z(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(Xc.clone().invert()),In=[0,26/Yt,.34,.82,1.14,1e3/Yt];function G2(n,t){return[Z(),hf.clone().add(ff),qc(10.3,-1.11,.34),qc(20,1.45,-.08),qc(40,-.85,.13),qc(61,1.78,-.04)]}var C0=7*365.25*24;function uf(n,t){let e=Math.max(Cn(t),n),i=(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5));return Math.min(61362,i*(e-ke(t))/Math.max(1e-6,Math.min(e,n)-ke(t)))}function as(n,t){return{speed:299792.458*n/(n**1.5+t),period:jr*492.55*(n**1.5+t),rate:uf(n,t)}}var Yc=class{constructor(t=()=>{}){this.say=t,this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:Wc,stationVelocity:Z(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:Z(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:hf.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:ni(),vel:Z(),omega:Z(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:I0.clone(),dockAxis:V2.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:Z(0,8,35),freeQ:ni(),view:2,walk:!1,walkPos:Z(...Hr),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto||this.docked||this.vel.lengthSq()===0&&this.r>Cn(this.spin))&&(this.frame=Hc(this.pos,zi,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*Yt/1e3:M0(this.pos,this.vel,this.frame),this.body=G2(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(js),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*Wc+this.spinBias,this.stationQ=this.mount.clone().multiply(Ze(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<In[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*Yt<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?Ys(this,this.arrival,In[this.arrival]):null,this.rate=this.sol?1:uf(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=It.lerp(C0,this.rate,It.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*Yt,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*Yt,this.closing=-t.normalize().dot(this.vel)*Yt,this.alignment=Z(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(st(Z(0,1,0).applyQuaternion(this.q).dot(Z(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(Xc).normalize(),s=Math.asin(st(i.y,-.998,.998)),r=Ze(s,0,0).multiply(Ze(0,-Math.atan2(i.x,i.z),0)).multiply(Xc).multiply(t);return[Math.max(ke(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...Hr)}viewAs(t){this.fall||(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&(this.freePos.copy((this.carrier?Z(32,26,82):Z(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,Yt),this.freeQ.copy(this.q).multiply(this.carrier?Ze(-.28,.37,0):Ze(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1))}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(js),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(xi[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...Du))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/Yt),this.q.copy(this.stationQ).multiply(js))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked?It.smoothstep(this.t-this.securedAt,.12,1.81):0}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,a=o=>o<2.34?.28:o<2.84?.53:o<7.56?.451:.32;i.x=st(i.x+t.x*e*1.56,-a(i.z),a(i.z)),Math.abs(i.x)<=a(s)&&(i.z=st(s,.88,r?9.5:this.innerDoor>=.6?ns-.36:2.79)),i.z>=9.21&&this.crossPort()}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?Z(...Hr):Z(...Du),s=e?Z(0,1.575,1.47):Z(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=It.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=It.lerp(e.chair.x,e.aisle.x,It.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=E0(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?hf:s.clone().addScaledVector(i.clone().sub(s).normalize(),In[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let a=e?y0(i,r,zi,this.body,In,e):Gc(i,r,zi);if(!a)return null;let o=this.carrier||this.docked?null:Xa(this.pos,this.body[1],this.dockAxis,Yt,!1,this.vel,this.q,this.fuel);return a.rangerCost=o?Os(o):0,a.dockingTime=o?.duration||0,a.cost=no(this.endFuel,a.duration),a.allowed=this.endFuel>=a.cost&&this.fuel>=a.rangerCost,a}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/jr))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return Vc(this,this.arrival,In[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(Z(0,.15,1).normalize(),In[t]*3.26),this.anchor=this.pos.clone().add(ff),this.q.copy($r(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||Xs(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",a=r?this.plan(t,i):null;if(r&&!a){this.message("No transfer needed or flyby unavailable");return}if(a&&!a.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||a)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let o=a;if(!o&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=o?.duration??(e==="tour"?as(Math.max(this.r,Cn(this.spin)),this.spin).period:e==="dive"?14:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!o&&(Object.assign(l,Xa(this.pos,this.body[1],this.dockAxis,Yt,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=Os(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(o){Object.assign(l,o),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=jr,l.center=Z(),h>=2&&h<=4){let f=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=jr*Math.sqrt(f**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=Hc(l.fromV,zi,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+Xe[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/Yt),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/Yt),this.updateEnvironment(),t||this.message("Ranger released")}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*Yt,r=i.normalize().multiplyScalar(e.through?-1:1),a=Z(0,0,-1).applyQuaternion(this.q),o=ni().setFromUnitVectors(a,r).multiply(this.q),c=a.dot(r)>.998,l=this.vel.length()*Yt,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let f=!c&&l>.18||e.through&&s>3100,p=!c||f||e.through?0:l<96?1:0;e.stage=f?"Braking":c?e.through?"Clearing throat":p?"Accelerating":"Coasting":"Aligning",to(this,t,{...qs(this,t,o),drive:p,boost:!0,brake:f},!1),this.vel.addScaledVector(a,t*this.thrust*$s(!0)/Yt),f&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-no(h,t*(Math.abs(this.thrust)+Number(f)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(f))*1.38),e.through&&f&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=In[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),a=s.dot(r),o=r.lengthSq();if(a>=0||!o||s.lengthSq()<i*i-1e-8)return;let c=a*a-o*(s.lengthSq()-i*i);if(c<=0)return;let l=(-a-Math.sqrt(c))/o;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*Yt),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=Z(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:a,fromQ:o}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=st(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),f=this.body[s],p=ni();if(e.curve)this.pos.copy(of(e)),this.endFuel=Math.max(0,e.startFuel-no(e.startFuel,e.elapsed)),p=s===1?this.mount.clone():s===0?ni():$r(f.clone().sub(this.pos),zi).multiply(Ze(-.09,-.06,0));else if(i==="tour"){let m=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(m).add(e.center),p=$r(m.clone().negate(),e.axis).multiply(Ze(-.13,.08,-.14*Math.sin(jr*c))),!e.world)for(let[x,g]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(g)}else if(i==="dive")this.pos.copy(a).setLength(It.lerp(a.length(),.45,Math.pow(c,1.65))),p=$r(this.pos.clone().negate(),zi);else if(s===1){if(e.goal=hm(e),this.momentum&&e.center){let m=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=It.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(ni().slerp(m,x)).add(this.body[1]),e.velocity.applyQuaternion(ni().slerp(m,x))}if(p.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let m=st((e.elapsed-e.spinStart)/24,0,1),g=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,y=24*this.stationSpin*m**3*(1-.5*m)+Math.atan2(Math.sin(g),Math.cos(g))*m**3*(10+m*(-15+6*m));p.multiply(Ze(0,0,m===1?this.roll:y)),m<1&&(e.stage="Matching spin")}p.multiply(js)}let u=st(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,o.angleTo(p)*38):6),0,1),d=ni().slerpQuaternions(o,p,u*u*(3-2*u));if(e.legs){let m=e.cruise;if(m&&e.elapsed<=e.spinStart){let g=m.pointing||$r(m.dir,Math.abs(m.dir.dot(zi))>.97?Z(1,0,0):zi),y=o;e.elapsed<=m.finish?d.slerpQuaternions(y,g,It.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):d.slerpQuaternions(g,p,It.smoothstep(e.elapsed-m.finish,0,Math.min(21,e.spinStart-m.finish)))}let x=u0(this,t,e,d,Yt);if(to(this,t,x,!0),rf(this,t,x,Yt),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else t<=.4?to(this,t,{...qs(this,t,d),drive:e.curve?1:0,boost:!!e.curve},!1):(this.q.copy(d),this.omega.set(0,0,0),this.thrust=e.curve?1:0),this.vel.subVectors(this.pos,h).multiplyScalar(1/t);c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message(Xe[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/Yt),this.q.copy(this.stationQ).multiply(js),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5)}captureHorizon(t){if(this.sol||this.fall)return!1;let e=ke(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),a=t.lengthSq()-e*e;if(a>0){let o=r*r-s*a;if(s===0||o<0||r>=0)return!1;let c=a/(-r+Math.sqrt(o));if(c>1)return!1;this.pos.copy(t).addScaledVector(i,c)}else this.pos.copy(t);return this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001),this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=Z(0,0,-1).applyQuaternion(this.q),r=ni().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:a=0,boost:o=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=st(this.pitch+i*t*1.5,-1.28,1.28);let c=Z(a,0,-r).applyQuaternion(Ze(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,o&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=st(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",nf(this,t,Yt,Wc),a0(this,t,e,Yt),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let d=Math.ceil(t*60);for(let m=0;m<d;m++)this.step(t/d,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let d=Math.ceil(t/.125);for(let m=0;m<d;m++)this.step(t/d,e);return}let i=this.auto;if(i?.legs&&!this.seal){let d=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),m=d?d.time+d.seconds-i.elapsed:1/0;if(t>m+1e-8){this.step(m,e),this.step(t-m,e);return}}let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=st(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=st(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?C0:uf(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",nf(this,t,Yt,Wc),vm(this,t),this.surface){d0(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/Yt),this.q.copy(this.stationQ).multiply(js),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let d=this.auto?.next;this.stopAuto(!0),this.lock(),d&&this.go(d.id,d.type,d.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(Math.max(.001,this.r*Math.exp(-t*.5))),this.faceInward(t,3.8),this.updateEnvironment(),this.fall>4.2&&this.warn("stress"),this.fall>=8&&(this.dead=!0);return}let a=this.pos.clone();if(!this.sol&&this.r<=ke(this.spin)){this.captureHorizon(a);return}let{x:o=0,y:c=0,z:l=0,drive:h=0,boost:f=!1,brake:p=!1,side:u=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=Hc(this.pos,zi,this.spin),this.entry=null,this.guided=!1),this.view===3){this.freeQ.multiply(Ze(o*t,c*t,l*t));let d=Z(u,0,-h).applyQuaternion(this.freeQ);this.freePos.addScaledVector(d,t*(f?270:12)),(h||u||f)&&(this.freeMoved=!0),!this.sol&&this.freePos.length()<Yt*ke(this.spin)+.5&&this.freePos.setLength(Yt*ke(this.spin)+.5)}else this.auto&&(o||c||l||h||p||e.lift||e.strafe)&&this.interrupt();if(this.interrupted){let d=this.interrupted;d.released=o||c||l||h||p||e.lift||e.strafe?0:d.released+t,d.released>.45&&(d.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(js),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/Yt);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let d=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,p=!1),d||(o=c=l=h=0,p=!1),d&&(o||c||l||h||p||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&d&&!p&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*$s(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let m=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:o,y:c,z:l,drive:h,boost:f,brake:p,precision:m&&e.precision,strafe:d?e.strafe:0,lift:d?e.lift:0},g=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;g&&this.guided&&Object.assign(x,m0(this,this.arrival,In[this.arrival],t)),to(this,t,x,m),this.carrier?this.endFuel=Math.max(0,this.endFuel-no(this.endFuel,t*Math.abs(this.thrust),f)):(!m||g)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(g?f?.16:.065:f?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let y=Z(0,0,-1).applyQuaternion(this.q);if(g&&g0(this,this.arrival,In[this.arrival],t,y,h,f,p,d&&e.vtol,d&&e.precision)){if(this.surface)return;this.updateEnvironment()}else(this.gateZone||this.sol)&&!m?(this.vel.addScaledVector(y,t*this.thrust*$s(f)/Yt),p&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t)):m?rf(this,t,x,Yt):(this.vel.addScaledVector(y,t*this.thrust*$s(f)/14766e7),p&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.vel.clampLength(0,m?.12:.0019),this.sol||m?this.pos.addScaledVector(this.vel,t):(this.r<Cn(this.spin)&&this.vel.addScaledVector(this.pos,-t*.29/this.r**3),this.vel.lengthSq()>0&&S0(this.pos,this.vel,this.frame,t)),p&&this.vel.length()<(m?12e-5:1e-12)&&this.vel.set(0,0,0));if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let _=r0(this,Yt);if(_){ef(this,Yt,this.stationSpin,_);return}if(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin")),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0);else{let M=this.pos.clone().sub(this.body[1]).normalize();ef(this,Yt,this.stationSpin,{point:M.clone().multiplyScalar(5.79),normal:M,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let _=this.arrival,M=this.pos.clone().sub(this.body[_]);Ys(this,_,In[_])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[_]).add(M.setLength(In[_]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(a),!this.captureHorizon(a)){if(this.r=this.pos.length(),!this.sol&&this.r<Cn(this.spin)&&!this.auto&&!this.docked){let d=st((Cn(this.spin)-this.r)/(Cn(this.spin)-ke(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*d)}this.carrier&&this.updateEnvironment(),this.r<ke(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var H2={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},Ce=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+H2[n]+"</svg>";function pf(n){let t=+n.slice(1);return n[0]==="E"?ei[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var gt=n=>document.getElementById(n),Le=n=>"<kbd>"+n+"</kbd>",ye=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",L0=(n,t,e)=>ye(n,Ce(t,20),e,"tool"),df=(n,t)=>Ce(n,15)+"<span>"+t+"</span>",so=(n,t)=>"<span>"+n.split(" ").map(Le).join("")+"<em>"+t+"</em></span>",ro=(n,t,e,i="")=>ye(n,Ce(t,18)+"<span>"+e+"</span>"+(i?Le(i):Ce("arrow",15)),e,"quick");function k0(){gt("hud").innerHTML=`
 <header>
 <div class="brand">${Ce("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>ye("view"+(t+1),Ce(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${ye("mounts",Ce("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${Ce("menu",18)}<span>Flight menu</span>${Ce("down",15)}</button>
  ${L0("full","full","Enter fullscreen")}${L0("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${ro("settings","settings","Flight settings")}${ro("help","keys","Controls","?")}
   ${ro("sound","sound","Sound","M")}${ro("hideHud","eye","Hide HUD","H")}
   ${ro("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${Ce("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${df("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${df("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${df("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${Ce("time",17)}<span id="timeValue">1\xD7</span>${Ce("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>ye("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${Ce("cockpit",18)} Leave seat ${Le("F")}</button>
 <button id="seatPrompt" hidden data-do="stand" aria-keyshortcuts="F">${Le("F")} Sit in pilot seat</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button data-do="land">TARS landing ${Le("X")}</button>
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
 ${ye("copilot",'<span class="vox">'+Ce("wave",23)+"</span><span>TARS</span><i></i>"+Le("E"),"Talk to TARS (E)","copilot")}
 <div class="legend">${so("W S","Thrust")+so("A D","Roll")+so("\u2190 \u2191 \u2193 \u2192","Steer")+so("Shift","Boost")+so("Space","Brake")}</div>
 ${ye("map",Ce("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+Le("G"),"Open system map (G)","map")}
 </footer>
`}function Nt(n,t){let e=gt(n);e.textContent!=t&&(e.textContent=t)}function W2(n){let t=gt("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(f,p,u,d,m=1){t.beginPath(),t.arc(0,0,f,p,u),t.strokeStyle=d,t.lineWidth=m,t.stroke()}function i(f,p,u,d,m,x=1){t.beginPath(),t.moveTo(f,p),t.lineTo(u,d),t.strokeStyle=m,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:a}=new le().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),o="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(a);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let f=-4;f<=4;f++){let p=h+f*10;i(-44,p,44,p,f===0?"#edf0efba":"#ddeeff2e",.7),f&&i(-8,p,8,p,"#e1eaff94",1)}for(let f=-3;f<=3;f++){let p=Math.sin(f*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(p*56,-26,p*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let f=0;f<60;f++)t.save(),t.rotate(f*Math.PI/30),i(0,-47,0,f%5?-49:-53,f%5?l:c,f%5?.84:1.3),t.restore();for(let f of[-1,1]){i(f*56,0,f*78,0,c),i(f*22,0,f*8,0,o,1.8),i(f*8,0,f*5,4,o,1.8);for(let p of[-2,-1,1,2])i(f*58,p*7,f*(p%2?61:64),p*7,l)}e(2,0,Math.PI*2,o,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=o,t.fill()}var D0="",F0,U0=0;function q2(n){let t=n.interrupted,e=gt("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===F0&&n.t<U0))return;F0=t,U0=n.t+3;let i=t.type==="tour"?"scenic orbit":Xe[t.id][0];Nt("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Nt("courseEstimate",s?Mn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function mf(n,t,e){let{speed:i,period:s}=as(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((I,z)=>{if(I.classList.toggle("active",z===3?n.view>=4:n.view===z+1),z===3){I.hidden=!!n.surface?.out;let L=I.querySelector("span"),P=Wm(n)||"Mounts";L.textContent!==P&&(L.textContent=P)}if(z<2){let L=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[z],P=I.querySelector("span");P.textContent!==L&&(P.textContent=L,I.title=L,I.setAttribute("aria-label",L))}});let a=gt("damageAlert");if(a.hidden=!n.damage.length,!a.hidden){let I=Object.entries(n.sections).filter(([,P])=>P.area>0).sort((P,k)=>P[1].pressure-k[1].pressure)[0],L=(I?pf(I[0])+" \xB7 "+I[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";a.textContent!==L&&(a.textContent=L)}let o=Tc(n);Nt("speedLabel",o?"Relative":"Velocity"),Nt("speedUnit",o?"m/s":"km/s"),Nt("speed",o?(n.docked?0:n.vel.length()*Yt).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Nt("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:f}=Wr(n),p=n.auto?.legs&&l<5e-4&&n.vel.length()*Yt>.02,u=n.liftAxis&&n.liftPower&&!l?"Lift":p?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Nt("propulsionLabel",u),Nt("thrust",u==="Lift"?"100%":f),gt("burn").style.width=(u==="Lift"?n.liftPower:l)*100+"%",Nt("shiptime",Js(n.local)),Nt("earth",Js(n.far)),Nt("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),gt("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Nt("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Nt("name",n.carrier?"Endurance":n.sol?"Saturn":Xe[n.docked||n.auto?.legs?1:r][0]);let d=(n.r-ke(n.spin))*147.66;Nt("class",n.carrier?n.walk?ei[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?Xe[r][1]:(d>1e3?(d/1e3).toFixed(2)+"B":Math.max(0,d).toFixed(1)+"M")+" km to horizon");let m=n.body[1].clone().multiplyScalar(Yt).project(t);gt("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||m.z<0||m.z>1||Math.abs(m.x)>.91||Math.abs(m.y)>.68||n.range>3700,gt("marker").style.left=(m.x+1)*50+"%",gt("marker").style.top=(1-m.y)*50+"%",Nt("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x="Horizon crossed    /    Signal loss in "+(8-n.fall).toFixed(1)+" s"),n.view===8&&Nt("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Nt("class","Airlock \xB7 Floor port sealed"),Nt("notice",x),gt("notice").className=n.alarm||n.fall?"warning":"",gt("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let g=Math.max(0,n.range-15),y=g<5?Math.round(g*100)+" cm":g.toFixed(1)+" m",_=ja(n);gt("seatPrompt").hidden=!_;let M=n.view===1&&(n.assisting||n.seal)&&n.canStand;gt("leaveSeat").hidden=!M;let T=()=>ye("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+Le("T"),n.assisting?"Take manual control":"Engage TARS"),A="";if(n.auto?A=T():n.walk?A="":n.docked&&n.inRanger&&!n.aboardWalk?A=ye("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?A=ye("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+Xe[r][0]+" "+Le(r===5?"X":"Q")):r===5?A=ye("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+Le("X")):n.view===1&&!n.linked&&!n.entry&&!M&&(A=ye("stand","Leave seat "+Le("F"))),n.linked&&(n.carrier&&!n.auto&&n.inRanger&&!n.aboardWalk&&(A+=ye("undock","Undock Ranger")),n.view===1&&(Nt("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Nt("name",n.inRanger?"Ranger":"Endurance"),Nt("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?ei[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!M&&(A+=ye("stand","Leave seat "+Le("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(A='<div class="guidance">Port '+y+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?A:ye("dock","Auto dock "+Le("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let I=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(A+=ye("entryOptions","Enter "+Xe[r][0]+" "+Le("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||I||n.manualEntry||n.guided)){Nt("status",I?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Nt("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Nt("speedLabel","Local speed"),Nt("speedUnit","m/s"),Nt("speed",(I?.velocity.length()||0).toFixed(1));let L=I?Math.abs(I.sink).toFixed(1)+" m/s "+(I.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",P=I?I.departing?"Ascent to orbit":I.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":I.braking?"Entry braking":I.alt<11e3?"Atmospheric entry":"Orbital approach":Xe[r][0],k="";if(I?.band){let{rate:V,min:N,max:J,pitch:ct,desired:_t,warning:Gt}=I.band,rt={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[Gt]||"On profile",q=(Q,ot,dt,xt)=>'<div class="band"><i style="left:'+100*ot/xt+"%;width:"+100*(dt-ot)/xt+'%"></i><b style="left:'+st(Q/xt*100,1,99)+'%"></b></div>';k=q(V,N,J,J*1.25)+"Nose down "+ct.toFixed(0)+"\xB0 \xB7 Aim "+_t.toFixed(0)+"\xB0"+q(ct,_t-10,_t+10,90)+'<strong class="'+(Gt?"caution":"nominal")+'">TARS \xB7 '+rt+"</strong>"}A='<div class="guidance">'+P+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+L+k+"</div>"+T()+(!I&&n.range>=125?A:"")}}if(n.auto?.legs){let I=n.auto,z=I.drive===0&&I.stage==="Rendezvous"&&I.peakThrust>0,L=I.spinLocked||I.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":z?"<br>Peak "+Math.round(100*I.peakThrust)+"% \xB7 Brake in "+Mn(I.legs.find(P=>P.drive===-1).time-I.elapsed):"";A='<div class="guidance">TARS \xB7 '+(I.stage||"Rendezvous")+" \xB7 "+(c?f+" RCS":l<5e-4?p?"Coasting":"Idle":h==="Reverse"?f+" reverse":f+(I.boost?" boost":" thrust"))+"<br>"+y+" to port \xB7 "+(g<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*Yt).toFixed(2)+" m/s")+L+"<br>"+Mn(I.duration-I.elapsed)+" remaining</div>"+T()}if(n.auto?.curve){let I=n.auto;A='<div class="guidance">'+(I.via?(I.passed?"Flyby complete":"Flyby \xB7 "+Xe[I.via][0])+"<br>":"")+"Endurance \xB7 "+(I.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Mn(I.duration-I.elapsed)+" to arrival</div>"+ye("sleep","Crew sleep")+T()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(A='<div class="guidance">'+Ou(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),gt("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,gt("warp").hidden)gt("timeChoices").hidden||(gt("timeChoices").hidden=!0,gt("timeToggle").setAttribute("aria-expanded","false"));else{Nt("timeValue",n.warp+"\xD7");for(let I of gt("timeChoices").children){let z=I.dataset.do==="warp"+n.warp;z!==I.classList.contains("chosen")&&(I.classList.toggle("chosen",z),I.setAttribute("aria-pressed",String(z)))}}n.auto?.next&&(A='<div class="guidance">Next \xB7 '+Xe[n.auto.next.id][0]+"</div>"+A),n.auto?.type==="tour"&&(A='<div class="guidance">Scenic orbit \xB7 '+Mn(n.auto.duration-n.auto.elapsed)+"</div>"+T()),q2(n),gt("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let v=n.surface,E=gt("engineControl"),w=n.engine==="off",S=v?v.phase==="landed"&&!v.launchQueued&&!v.out&&!v.hatch&&!v.impact&&(!v.flood||v.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(E.hidden=!S||!(w||n.engine==="ready"),!E.hidden){E.classList.toggle("offline",w);let I=w?"Start engines":"Shut down engines";E.children[1].textContent!==I&&(E.children[1].textContent=I)}if(document.body.classList.toggle("atmo",!!n.entry||!!v&&!v.out&&v.phase!=="landed"),document.body.classList.toggle("surface",!!v),document.body.classList.toggle("outside",!!v?.out),document.body.classList.toggle("recovery",!!v?.flood&&v.flood!=="ready"&&v.phase==="landed"),document.body.classList.toggle("descending",v?.phase==="down"),gt("impact").style.opacity=v?.impact?Math.min(1,v.impact*.91):0,gt("waypoint").hidden=!v?.out,v){let I=v.phase==="down",z=v.phase==="up",L=v.left<30;if(Nt("status",I?v.h>680?"Cloud deck":v.hover?"Hover":v.h<10?"Touchdown assist":"Final approach":z?"Climbing":v.out?"EVA":v.id===2?"Water landing":"Landed"),Nt("name",Xe[v.id][0]),Nt("class",I||z?Math.round(v.h)+" m \xB7 "+Math.abs(v.sink).toFixed(1)+" m/s "+(v.sink<0?"\u2191":"\u2193"):v.out?"TARS \xB7 "+(v.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),gt("marker").hidden=!0,A="",gt("expedition").className=L?"danger":"",Nt("expedition",I?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":z&&v.h>60?"POWERED ASCENT":v.id===3?"MANN  /  0.80 g":v.id===4?"EDMUNDS  /  1.00 g":f0(v)+" arrival   "+Mn(v.left)),v.id===2&&v.left<=0&&!I&&Nt("expedition",v.phase==="up"?"Powered ascent":"Swell passing"),(I||z)&&!v.impact){let P=Ju(v);if(P){let k=P.x-v.shipX,V=Uc(v,P)>1,N=k*Math.cos(v.yaw)>0?"Right \u2192":"\u2190 Left",J=V?"Gap aligned":(v.guided?"Correcting":N)+" \xB7 "+Math.ceil(Math.abs(k))+" m";A='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(v.h-P.h)-24))+" m<br>"+J+"</div>",gt("expedition").classList.toggle("danger",!V&&Math.abs(v.h-P.h)<245)}A+=T(),z&&Nt("expedition",v.manualLift?n.thrust>.01?v.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(v.phase==="landed"&&!v.impact)if(v.out&&v.inPassage){gt("waypoint").hidden=!0;let P=v.hatch<1;Nt("status",v.depth<3?"Ranger cabin":v.depth<8.21?"Airlock":"Ramp"),Nt("class",v.seatMotion?"Harness":v.closing?"Sealing":P?"Opening hatch":"Hatch open"),!v.seatMotion&&(!_||!v.crossed&&Math.cos(n.yaw-v.yaw)<0)&&(A='<div class="guidance">'+(P?"Opening ramp":v.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(v.out){let P=v.sample||L||v.manualHome,k=Gu(v),V=af(v);P&&k&&(gt("waypoint").hidden=!0);let N=P?ss(v,0,10).setY(1.6):Z(13,2.38,-22),J=N.distanceTo(t.position),ct=N.clone().project(t),_t=N.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),Gt=gt("waypoint"),rt=_t.z>=0;Gt.style.left=(rt?_t.x>0?82:18:st(50+ct.x*50,18,82))+"%",Gt.style.top=(rt?52:st(50-ct.y*50,34,64))+"%",Nt("waypoint",(rt&&_t.x<0?"\u25C0 ":"")+(P?"Hatch":"Sensor")+" \xB7 "+Math.round(J)+" m"+(rt&&_t.x>0?" \u25B6":"")),!v.sample&&V<3&&(A=ye("collect","Recover sample "+Le("X"))),k&&(A+='<div class="guidance">Walk up the ramp</div>'),!k&&!A&&!v.sample&&!L&&(A=ye("guideHome",P?"Locate sensor":"Locate Ranger"))}else if(v.flood&&v.flood!=="ready"){let P=Math.ceil(100*v.water)+"%",k=v.flood==="riding",V=Math.round(v.charge*100)+"%",N={riding:(v.surfing?"Sliding":Math.abs(v.heaveRate)<4&&v.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(v.heave)+" m  /  "+Math.round(v.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+P,purge:"Water "+P+"  /  Pressure "+V,ignite:"Dry  /  Pressure "+V,starting:"Ignition \xB7 "+Math.round(v.spool*100)+"%"};Nt("status",k?"Wave contact":"Engine recovery"),Nt("class",k?v.surfing?Math.round(v.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Nt("expedition",N[v.flood]);let J={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[Zu(n)],ct=n.aboardWalk?"Return to the Ranger pilot seat":v.flood==="ignite"?J?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":v.flood==="purge"?n.fuel<.75?"Insufficient propellant":v.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";A=(ct?'<div class="guidance">'+ct+"</div>":"")+(J?ye(v.flood,J+" "+Le("X"),J):"")}else Nt("class",v.hatch?v.crewInside?"Sealing airlock":"Waiting for TARS":Ou(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!v.hatch&&!v.launchQueued?n.aboardWalk?(Nt("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(A=ye("exit","Open hatch "+Le("X")))):A=ye("exit","Leave seat "+Le("F"))+T():v.launchQueued&&(A=T())}let b=v||n.entry,C=gt("flightData");if(C.hidden=!b||v?.out||v?.impact||v?.flood&&v.flood!=="ready",!C.hidden){let I=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",z=v?Math.hypot(v.vx,v.vz):b.velocity.length(),L=b.hold!=null?"HOLD  "+b.hold.toFixed(1)+" m":n.assisting?"TARS":v?.phase==="landed"?"ON SURFACE":v?.support>.97?"FORWARD FLIGHT":v?.support>.03?"TRANSITION":"MANUAL",P=v?.unsafe?"PULL UP \xB7 BRAKE":L;C.classList.toggle("unsafe",!!v?.unsafe),Nt("flightData",P+`
`+Math.round(z)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+I),v?.free&&!v.impact&&v.phase!=="landed"&&(Nt("status",b.hold!=null?"Altitude hold":v.sink<0?"Climbing":"Descending"),Nt("expedition",v.unsafe?"SINK RATE HIGH":b.hold!=null?"HOLD   /   "+b.hold.toFixed(1)+" m":v.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(A='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(A+=ye("deck","Deck plan "+Le("B")));let D=gt("arrivalPrompt");if(D.hidden=!n.offerEntry,!D.hidden){let I=n.inRanger&&!n.aboardWalk;Nt("arrivalPlace","In orbit \xB7 "+Xe[r][0]),Nt("entryQuestion",I?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),D.classList.toggle("away",!I)}if(n.aboardWalk&&n.view===1&&!v&&!n.entry&&(Nt("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Nt("name",n.inRanger?"Ranger":"Endurance"),Nt("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":ei[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let I=n.pos.distanceTo(n.body[5])*Yt-1e3;Nt("name",n.sol?"Saturn":"Wormhole"),Nt("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let z=I>1e3?(I/1e3).toFixed(2)+" km":Math.max(0,Math.round(I))+" m";A='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+z+" to surface")+"<br>"+(n.auto?z+" \xB7 ":"")+(n.vel.length()*Yt).toFixed(1)+" m/s</div>"+(n.auto?T():ye("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+Le("X"))),n.sol&&!n.auto?A+=ye("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(A+=ye("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+Le("Q"))),n.carrier&&!n.auto&&n.inRanger&&!n.aboardWalk&&(A+=ye("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(A+=ye("stand","Leave seat "+Le("F"))),n.scope>=0&&(Nt("name",Zc[n.scope]),Nt("class","Telescope \xB7 Drag to rotate"),A=ye("solMap","Choose planet")+ye("scopeOff","Exit telescope"))}if(n.eva){Nt("status","Hull breach"),Nt("name","Emergency EVA"),Nt("class","Free drift \xB7 Arrows to look"),Nt("speedLabel","Drift"),Nt("speedUnit","m/s"),Nt("speed",n.eva.drift.length().toFixed(2)),Nt("propulsionLabel","Suit O\u2082"),Nt("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),gt("burn").style.width=n.eva.oxygen/1.8+"%",A='<div class="guidance oxygen">Emergency oxygen<br><b>'+Js(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let I of["marker","dockCam","seatPrompt","leaveSeat"])gt(I).hidden=!0}if(gt("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(A=""),document.body.classList.toggle("walking",n.walk),A!==D0){let I=gt("actions"),z=document.createElement("template");z.innerHTML=A;let L=z.content.children;if(I.children.length===L.length&&[...L].every((P,k)=>P.tagName===I.children[k].tagName&&P.dataset.do===I.children[k].dataset.do))for(let P=0;P<L.length;P++){let k=I.children[P];k.className=L[P].className,k.innerHTML!==L[P].innerHTML&&(k.innerHTML=L[P].innerHTML)}else I.replaceChildren(z.content);D0=A}document.body.classList.toggle("interior",n.view===1),gt("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",gt("hud").classList.toggle("talking",!!e.caption),W2(n)}var z0=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function X2(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&z0(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function N0(){let n=new Map,t=(r,a)=>r+a*256;function e(r){r.updateMatrix();let a=r.matrix.elements;r.userData.solid=o=>{o.computeBoundingBox();let{min:c,max:l}=o.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=o.attributes.position.array,f=[];function p(x,g){f.push({x:a[0]*x+a[8]*g+a[12],z:a[2]*x+a[10]*g+a[14]})}for(let x=0;x<h.length;x+=3){let g=h[x+1],y=x%9===6?x-6:x+3,_=h[y+1];if(g>=.145&&g<=1.79&&p(h[x],h[x+2]),g!==_)for(let M of[.145,1.79]){let T=(M-g)/(_-g);T>0&&T<1&&p(h[x]+T*(h[y]-h[x]),h[x+2]+T*(h[y+2]-h[x+2]))}}let u=X2(f);if(u.length<3)return;let d=u.map(x=>x.x),m=u.map(x=>x.z);for(let x=Math.floor(Math.min(...d)-.235);x<=Math.max(...d)+.235;x++)for(let g=Math.floor(Math.min(...m)-.235);g<=Math.max(...m)+.235;g++){let y=t(x,g);n.has(y)||n.set(y,[]),n.get(y).push(u)}}}function i(r,a){let o=!0,c=1/0,l,h;for(let p=0;p<a.length;p++){let u=a[p],d=a[(p+1)%a.length];z0(u,d,r)<0&&(o=!1);let m=d.x-u.x,x=d.z-u.z,g=Math.min(1,Math.max(0,((r.x-u.x)*m+(r.z-u.z)*x)/(m*m+x*x))),y=r.x-u.x-g*m,_=r.z-u.z-g*x,M=y*y+_*_;M<c&&(c=M,l=y,h=_)}if(!o&&c>=.235*.235-1e-10||c<1e-16)return!1;let f=(o?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*f,r.z+=h*f,!0}function s(r,a,o){let c=Math.ceil(Math.hypot(a,o)/.065);for(let l=0;l<c;l++){r.x+=a/c,r.z+=o/c;for(let h=0;h<4;h++){let f=n.get(t(Math.floor(r.x),Math.floor(r.z))),p=!1;if(f)for(let u of f)i(r,u)&&(p=!0);if(!p)break}}}return{attach:e,move:s}}var Y2=2106155,ao=8093569,B0=14276808,Z2=4277322,$c=16755777;function O0(){let n=Array.from({length:6},()=>{let s=document.createElement("canvas");s.width=448,s.height=332;let r=new zn(s);return r.colorSpace=Oe,r.anisotropy=4,{mat:new ln({map:r}),t:r,c:s.getContext("2d")}}),t=-1;function e(s){if(s.view!==1||s.t>t&&s.t-t<.12)return;t=s.t;let r=as(s.r,s.spin),a=s.sol?9.69:s.speed??r.speed,o=[["PROPULSION",(s.carrier?s.endFuel:s.fuel).toFixed(1)+" %","FUEL","THR",Math.round(s.thrust*100)+" %"],["VELOCITY",Math.round(a).toLocaleString("en-US"),"KM / S","ORBIT",(r.period/3600).toFixed(2)+" H"],["CHRONO",Js(s.local),"SHIP","EARTH",Js(s.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(s.r-ke(s.spin)))+" M KM"],["ATTITUDE","","","ROLL",(s.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",s.auto?"AUTO":"MANUAL","NAV","SPIN",s.spin.toFixed(3)]],c=Tc(s);if(c){let{label:l,percent:h}=Wr(s);o[0][3]=l==="Reverse"?"REV":l==="RCS"?"RCS":"THR",o[0][4]=h,o[1]=["RELATIVE",s.vel.length()?(s.vel.length()*Yt).toFixed(2):"0.00","M/S","PORT",Math.max(0,s.range-15).toFixed(2)+" M"],o[3]=["AFT GUIDANCE","","","OFFSET",s.offset.toFixed(2)+" M"],o[5]=["ROLL ERROR",s.phase.toFixed(1),"DEG","SPIN ERR",s.spinError.toFixed(2)+" DEG/S"]}if(s.entry||s.surface){let l=s.entry||s.surface,h=s.entry?l.alt:l.h;o[0]=["THRUST",Math.round(s.thrust*100)+" %","MAIN","LIFT",Math.round(s.liftPower*100)+" %"],o[1]=["VERTICAL SPEED",Math.abs(l.sink).toFixed(1),"M/S",l.sink<0?"UP":"DOWN",Math.ceil(h)+" M"],l.flood&&l.flood!=="ready"&&(o[0]=["INTAKE",Math.ceil(l.water*100)+" %","WATER","PRESS",Math.round(l.charge*100)+" %"],o[1]=["SEA STATE",Math.round(l.heave)+" M","SWELL","PITCH",Math.round(l.pitch*57.3)+" DEG"]),o[5]=l.flood&&l.flood!=="ready"?["ENGINE",l.flood.toUpperCase(),"","RPM",Math.round(l.spool*100)+" %"]:["APPROACH",s.gearTravel>.99?"LOCKED":s.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(h)+" M"]}n.forEach(({c:l,t:h},f)=>{let[p,u,d,m,x]=o[f],g=f===0||f===2?"#a2edbf":"#8de1fc";l.fillStyle="#061116",l.fillRect(0,0,448,332),l.strokeStyle="#1b3947",l.lineWidth=1;for(let M=0;M<20;M++)l.beginPath(),l.moveTo(24*M,0),l.lineTo(24*M,332),l.moveTo(0,24*M),l.lineTo(448,24*M),l.stroke();function y(M,T,A,v,E=g){l.font="bold "+v+"px monospace",l.fillStyle=E,l.fillText(M,T,A)}function _(M,T,A,v,E=2,w=g){l.strokeStyle=w,l.lineWidth=E,l.beginPath(),l.moveTo(M,T),l.lineTo(A,v),l.stroke()}if(y(p,16,34,25),y("0"+(f+1),394,34,23),_(14,48,432,48,3),_(14,272,432,272,2),y(m,16,313,26),y(x,199,313,28,"#e1faff"),f===3&&c){let M=s.body[1].clone().sub(s.pos).multiplyScalar(Yt).applyQuaternion(s.q.clone().invert()),T=76/Math.max(3,Math.hypot(M.x,M.y));l.save(),l.translate(224,160),_(-140,0,140,0),_(0,-95,0,95),l.translate(-M.x*T,-M.y*T);let A=new G(0,1,0).applyQuaternion(s.stationQ).applyQuaternion(s.q.clone().invert());l.rotate(Math.atan2(-A.x,A.y)),l.strokeStyle=s.phase<3&&s.offset<1?"#87f6c0":"#ffb964",l.lineWidth=6,l.beginPath(),l.arc(0,0,39,0,6.29),l.stroke(),_(0,-39,0,-62,9,l.strokeStyle),l.restore()}else if(f===3){l.save(),l.translate(226,156),l.rotate(-.29);for(let M=0;M<5;M++)l.strokeStyle=M===2?"#ffcd79":g,l.beginPath(),l.ellipse(0,0,33+35*M,11+14*M,0,0,Math.PI*2),l.stroke();l.fillStyle="#ffbc74",l.beginPath(),l.arc(0,0,13,0,6.29),l.fill(),l.fillStyle="white",l.fillRect(105*Math.sin(s.t*.06)-6,40*Math.cos(s.t*.06)-6,12,12),l.restore()}else if(f===4){l.save(),l.translate(224,160),l.rotate(new le().setFromQuaternion(s.q,"YXZ").z);for(let M=-3;M<=3;M++)_(-40-M%2*20,M*21,40+M%2*20,M*21,2.4);_(-173,0,-15,0,3.8),_(15,0,173,0,3.8),l.beginPath(),l.arc(0,0,97,0,6.29),l.stroke(),l.restore(),_(158,160,287,160,5,"#ffb964"),_(223,145,223,174,4,"#ffb964")}else{y(u,14,115,53,"#dbfaff"),y(d,311,111,25);for(let M=0;M<12;M++){let T=.67+.19*Math.sin(s.t*.9+M)+.08*Math.sin(M*3.71);_(184+M*21,244,184+M*21,244-111*T,12,M%4?g:"#ffca79")}y(s.surface?.water?"IGN  LOCK":"RCS   OK",16,172,23),y("PWR   ON",16,205,23),y("SYS  "+(s.alarm?"WRN":"NOM"),16,238,23)}for(let M=0;M<332;M+=4)l.fillStyle="#04080f44",l.fillRect(0,M,448,1);h.needsUpdate=!0})}function i(s,r,a,o,c,l=.26,h=.195,f=0){let p=fe(s,r,a,o);p.rotation.x=f;let{box:u,cyl:d,finish:m}=ge(p);u(1185049,0,0,-.045,l+.084,h+.078,.078,0,0,0,.013),u(3553596,0,0,-.014,l+.023,h+.026,.024);for(let g of[-1,1]){for(let y=0;y<6;y++)u(1448476,(y-2.5)*l/6,g*(h/2+.022),0,l*.135,.018,.021),u(y===3?$c:11187374,(y-2.5)*l/6,g*(h/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let y=0;y<5;y++)u(y===1?ao:Z2,g*(l/2+.025),(y-2)*h/5,.002,.023,h*.152,.017);for(let y of[-1,1])d(ao,g*(l/2+.024),y*(h/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}m();let x=new ee(new hn(l,h),n[c].mat);return p.add(x),p}return{update:e,array:i}}function yi(n,t,e,i,s,r=0){let{box:a,cyl:o,rod:c}=n;a(Y2,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let l=0;l<s;l++){let h=t+(l-(s-1)/2)*.056;a((l+r)%3?$c:11983057,h,e+.036,i+.022,.028,.012,.006,0,0,0,0,1),o(ao,h,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),o(Ct,h,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),c(B0,[h,e-.009,i+.044],[h,e+((l+r)%4?.01:-.03),i+.069],.006),a(12433319,h,e-.042,i+.022,.023,.004,.002)}}function oo(n,t,e,i,s,r,a){let{box:o,cyl:c,tor:l,rod:h}=t;c(ao,e,i,s,r,.038,Math.PI/2,0,0,24),c(Ct,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let f=-12;f<=12;f++){let p=f*.185;o(f<-9?$c:16182993,e+Math.sin(p)*r*.711,i+Math.cos(p)*r*.711,s+.028,r*.032,f%3===0?r*.17:r*.071,.003,0,0,-p,0,1)}h($c,[e,i,s+.033],[e+Math.sin(a)*r*.58,i+Math.cos(a)*r*.58,s+.033],r*.033),c(Ft,e,i,s+.034,r*.124,.01)}function lo(n,t,e,i){let{box:s,cyl:r,rod:a}=n;for(let o of[-1,1]){s(1645601,t+o*.271,e+1.141,i+.197,.106,.461,.195,.112,-o*.17,-o*.067,.043),a(7828328,[t+o*.284,e+.954,i+.09],[t+o*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+o*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);a(6316382,[t+o*.226,e+.25,i+.325],[t+o*.096,e+.579,i+.393],.026),r(9013375,t+o*.226,e+.25,i+.359,.047,.03),r(Ct,t+o*.226,e+.25,i+.379,.023,.013),s(2763046,t+o*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+o*.138,e+.957,i+.124,.078,.933,.025,.096,0,-o*.134,.009),s(10394770,t+o*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-o*.134,.012),s(Ct,t+o*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-o*.134),s(3487289,t+o*.144,e+.517,i-.021,.29,.037,.087,0,-o*.41),s(10720386,t+o*.083,e+.543,i-.061,.036,.027,.083),a(9738133,[t+o*.248,e+.07,i+.21],[t+o*.248,e+.452,i-.15],.043),s(Ct,t+o*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+o*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+o*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+o*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+o*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+o*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(Ct,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let o=0;o<7;o++)s(1645860,t,e+.62+o*.094,i+.368+(o-3)*.009,.448,.081,.064,.094,0,0,.022);s(Ct,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let o=0;o<5;o++)s(11315358,t-.051+o*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let o=0;o<22;o++)s(9868428,t-.164+.0155*o,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*o,e+1.389,i+.436,.008,.005,.006);for(let o of[-1,1])s(ao,t+o*.146,e+.32,i+.33,.046,.183,.043)}function Jr(n,t,e,i,s){for(let r=0;r<s;r++){let a=t+(r-(s-1)/2)*.074;n.cyl(9078658,a,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(Ct,a,e,i+.019,.025,.048,Math.PI/2,0,0,12),n.box(B0,a,e,i+.045,.004,.035,.005,0,0,Math.sin(r*4)*1.3)}}var ii=12368299,j2=15921639,si=7698812,ho=15131091,gf=3159360,co=16768161,jc=9168093,V0=n=>n===12?"HUB":String(n+1).padStart(2,"0");function Qs(n,t,e,i,s,r,a,o="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=o,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let f=new zn(l);f.colorSpace=Oe,f.anisotropy=4;let p=new ee(new hn(r,a),new ln({map:f}));p.userData.sign=!0,n.add(p),p.position.set(e,i,s),p.rotation.y=c}function J2(n,t,e,i){let s=xi[t],r=fe(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let a=ge(r),{box:o,cyl:c,rod:l,tor:h,finish:f}=a,p=(d,m,x,g,y,_,M)=>o(d,m,x,g,y,_,M,0,0,0,0,1),u=ei[t];for(let d of[0,1]){c(d?Ft:si,0,d?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let g=x*1.14,y=2*Math.sqrt(12.1-g*g);if(o(d?ii:gf,g,d?3.06:.004,0,1.08,.04,y),d)p(16773078,g,3.031,0,.148,.02,y*.84);else for(let _=0;_<8;_++)o(ie,g,.028,(_-3.5)*y/8,1.018,.012,y/8-.047)}}for(let d=0;d<24;d++){let m=d*Math.PI/12,x=t!==12&&(Math.abs(d-7)<2||Math.abs(d-17)<2)||t===0&&Math.abs(d-12)<2||t===12&&(d<2||d>22||Math.abs(d-12)<2),g=t===0&&(d<=3||d>=21)||[3,9,1,11].includes(t)&&(d<2||d>=23),y=(_,M)=>[Math.sin(m)*_,M,-Math.cos(m)*_];if(!x){if(g)o(ie,...y(3.56,.38),1.04,.76,.27,0,-m),o(ie,...y(3.56,2.822),1.06,.5,.26,0,-m);else{o(ho,...y(3.69,1.53),1.01,3.19,.15,0,-m);for(let M=0;M<3;M++)o((d+M)%4===0?ii:j2,...y(3.56,.54+M*.98),.893,.878,.122,0,-m,0,.041);for(let M=0;M<2;M++)o(si,...y(3.489,.78+M*.98),.21,.073,.043,0,-m)}let _=[3.56*Math.sin(m+.131),0,-3.56*Math.cos(m+.131)];l(g?ie:si,_,[_[0],3.08,_[2]],g?.035:.045),o(Ct,...y(3.44,2.975),1.01,.22,.33,0,-m),o(16770756,...y(3.26,2.93),.76,.062,.032,0,-m,0,0,1)}}if(t!==12)for(let d of[-1,1]){let m=-d*7*Math.PI/12;Qs(r,V0((t+d+12)%12)+" / "+ei[(t+d+12)%12],d*3.1,2.73,.832,2.25,.285,"#94ebd3",m)}if(t===12){Qs(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),Qs(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),Qs(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){o(si,x*1.131,1.47,3.35,.96,3.18,.5),o(ii,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),o(Ft,x*.737,1,5.08,.196,2.02,3.52);for(let g=0;g<4;g++)p(g===2?8060867:co,x*1.29,1.08+g*.102,2.997,.113,.039,.03)}let d=fe(r),m=ge(d);m.box(ii,0,2.437,3.32,1.57,1.62,.55),m.box(ie,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let g=x*Math.PI/12,y=Math.sin(g),_=Math.cos(g);m.box(x%3?ho:ii,y*.639,.988+_*.639,4.963,.177,.083,3.79,0,0,-g),m.box(Ft,y*.922,.988+_*.922,3.102,.263,.69,.113,0,0,-g),m.cyl(ie,y*.819,.988+_*.819,3.029,.029,.048),x%6===3&&m.box(x===3||x===21?16773071:16759383,y*.591,.988+_*.591,4.971,.045,.02,3.511,0,0,-g,0,1)}for(let[x,g,y]of[[.913,.048,Ft],[.781,.052,Ct],[.69,.062,_n]])m.tor(y,0,.988,3.012,x,g);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])m.tor(x===5.79?We:Ft,0,.988,x,.599,.031),m.tor(Ct,0,.988,x+.05,.596,.018);for(let x of[-1,1])m.rod(We,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);m.finish();for(let x of[-1,1]){for(let g=0;g<3;g++)o(ii,x*2.08,.476+g*.792,-1.34,.775,.742,1.14,0,0,0,.095),o(ie,x*2.08,.53+g*.792,-.755,.34,.1,.047),o(We,x*2.32,.65+g*.792,-.758,.098,.2,.04);o(Ft,x*2.97,1.38,0,.63,2.76,1.18),o(Ct,x*2.632,1.35,0,.07,2.1,1);for(let g=0;g<8;g++)p(g%2?jc:co,x*2.575,.61+g*.17,.08,.04,.031,.75)}}else if(t===0){Qs(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),Qs(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),o(ie,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),o(Ct,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),lo(a,0,.105,-.18);for(let d of[-1,1]){lo(a,d*1.48,.105,-.417),o(ie,d*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let m=0;m<3;m++)e.array(r,d*.79,1.027+m*.271,-1.394,[2,0,5][m],.207,.167);for(let m=0;m<2;m++)yi(a,d*.79,1.753+m*.132,-1.427,5,m),oo(r,a,d*(.725+m*.128),2.042,-1.43,.059,d*(m+.45));o(Ft,d*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let m=0;m<4;m++)l(Ct,[d*(.68+m*.066),.81,-.733],[d*(.68+m*.066),1.064,-.856],.016),c(m===3?We:ie,d*(.68+m*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,d*1.476,.928,-1.776,d>0?0:3,.482,.328,-.14),yi(a,d*1.48,.648,-1.813,9),o(ie,d*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,d*.211,2.141,-1.55,d>0?3:5,.272,.18,.269),yi(a,d*.551,2.163,-1.566,5)}o(Ct,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let d=-1;d<2;d++)e.array(r,d*.413,.943,-1.552,[1,4,3][d+1],.314,.229,-.199),yi(a,d*.413,.702,-1.589,6,d),Jr(a,d*.413,.591,-1.582,5);for(let d=0;d<18;d++){let m=-.568+d*.067;o(5330266,m,1.091,-1.825,.06,.05,.22),p(d%4?jc:co,m,1.092,-1.707,.039,.011,.01)}}else{Qs(r,V0(t)+"  /  "+u,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let d of[-1,1]){if(u.includes("Main")){c(Ft,d*1.59,1.37,-2.4,.74,2.68,0);for(let m=0;m<7;m++)c(m%2?ie:si,d*1.59,.37+m*.34,-2.4,.82,.22,0),c(10479103,d*1.59,.5+m*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let m=0;m<3;m++)l(We,[d*(.22+m*.14),.12,-2.67],[d*(.22+m*.14),2.97,-2.67],.044)}else if(t===6){let m=d*1.22,x=-1.574;o(Ct,m,.233,x,1.09,.412,2.36,0,0,0,.108),o(si,m,.448,x,1.025,.144,2.185,0,0,0,.065),o(ho,m,.567,x,1.145,.192,2.316,0,0,0,.071),o(gf,m,.673,x,1.089,.061,2.267,0,0,0,.03),o(_n,m,.814,x,1.135,.268,2.285,0,0,0,.117),o(ii,m,.937,x-.039,.967,.068,1.875,0,0,0,.03);for(let g of[-1,1])for(let y of[-1,1])o(Ct,m+.559*g,.687,x+.706*y,.062,.234,.226,0,0,0,.029),h(si,m+.603*g,.68,x+.706*y,.079,.014,0,Math.PI/2,0,24);for(let g=0;g<6;g++)for(let y=0;y<5;y++)o(ho,d*(.259+g*.525),.294+y*.562,-2.962,.518,.55,.084,0,0,0,.026),y===3&&p(14477801,d*(.259+g*.525),2.032,-2.91,.488,.128,.021);e.array(r,m,1.205,-2.703,2,.39,.256);for(let g=0;g<9;g++)p(g%3?jc:co,m-.301+g*.076,.559,x+1.163,.044,.024,.016)}else if(u.includes("Cargo"))for(let m=0;m<2;m++)for(let x=0;x<3;x++)o(m===1?si:ii,d*(.51+m),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),o(ie,d*(.51+m),.58+x*.83,-1.792,.29,.097,.047),o(We,d*(.81+m),.46+x*.83,-1.782,.065,.75,.052);else if(u.includes("Habitat"))for(let m=0;m<2;m++)o(ie,d*1.63,.32+m*1.07,-2.12,1.62,.25,.89),o(_n,d*1.63,.547+m*1.07,-2.1,1.59,.24,.87,0,0,0,.078),o(ii,d*2.12,.748+m*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Ft,[d*.827,.75+m*1.07,-1.63],[d*2.42,.75+m*1.07,-1.63],.033);else{o(_n,d*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let m=0;m<4;m++)o(ie,d*1.8,.47+m*.514,-1.86,.812,.37,.09)}o(Ft,d*1.39,.71,2.47,1.11,1.35,.76),o(Ct,d*1.39,1.54,2.425,1.15,.68,.412);for(let m=0;m<6;m++)p(m%2?jc:co,d*1.39,1.45+m*.057,2.206,.241+.064*m,.018,.042)}}f()}function Q2(n,t,e){let i=fe(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:a}=ge(i),o=t.l-6.46,c=Math.round(o/1.26);s(Ft,0,-.061,0,2.95,.162,o),s(si,0,2.88,0,2.94,.18,o);for(let l of[-1,1]){s(ii,l*1.46,1.44,0,.16,2.83,o),r(ie,[l*1.16,.933,-o/2],[l*1.16,.933,o/2],.062),r(Ft,[l*1.11,2.52,-o/2],[l*1.11,2.52,o/2],.118);for(let h=0;h<c;h++){let f=o*((h+.5)/c-.5),p=o/c;s(h%3?ho:ii,l*1.33,1.4,f,.15,2.17,p-.047,0,0,0,.065),s(si,l*1.238,1.62,f,.035,.817,p*.73),s(_n,l*1.208,1.62,f,.036,.721,p*.64),s(ie,l*1.179,1.68,f,.033,.062,p*.251),s(gf,l*.53,.027,f,.986,.036,p-.042);for(let u=0;u<5;u++)s(Ct,l*.53,.05,f+(u-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,f,.076,.073,p*.92,0,0,0,0,1),s(ie,l*.76,2.781,f,.405,.071,p-.08),s(16774877,l*.76,2.735,f,.204,.04,p-.177,0,0,0,0,1),h%3===0&&(s(si,l*1.173,1.431,f,.09,2.78,.111),s(ie,l*.61,2.659,f,1.14,.093,.132),s(We,l*1.098,1.877,f,.049,.35,.095))}}a()}function G0(n,t){let e=fe(n),i=!1,s;function r(a){e.visible=a.linked&&a.view===1,e.visible&&(i||(s=N0(),xi.forEach((o,c)=>J2(e,c,t,s)),A0.forEach(o=>Q2(e,o,s)),a.deckMove=s.move,i=!0),e.position.copy(a.body[1]).multiplyScalar(Yt),e.quaternion.copy(a.stationQ),e.position.add(Z(0,-.988,0).applyQuaternion(a.stationQ)))}return r.release=a=>{i&&(e.traverse(o=>{o.geometry?.dispose(),o.userData.sign&&(o.material.map.dispose(),o.material.dispose())}),e.clear(),s=null,i=!1,a.deckMove=null)},r}function H0(n,t){let e=fe(n),i=ge(e),{box:s,rod:r,tor:a,cyl:o,finish:c}=i,l=[];function h(b,C){let D=fe(e,b,.34,C),I=ge(D);lo(I,0,-.34,0),I.finish(),l.push(D),s(Ct,b,.082,C,.645,.11,.563,0,0,0,.033),o(Ft,b,.173,C,.23,.118,0,0,0,24);for(let z of[-1,1])o(10921893,b+.281*z,.268,C,.084,.093,0,0,Math.PI/2)}let f=(b,C,D,I,z,L)=>s(16772566,b,C,D,I,z,L,0,0,0,0,1),p=11118751,u=3290688;s(ie,0,-.08,.32,4,.16,6.1),s(u,0,2.26,1.947,4,.15,2.86);for(let b of[-1,1])s(ie,b*1.43,1.11,3.3,1.27,2.38,.2);s(ie,0,2.11,3.3,1.61,.26,.23),s(Ct,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let b=0;b<4;b++)t.array(e,0,.975+b*.273,-.724,[0,3,2,5][b],.267,.186);yi(i,0,1.995,-.749,8),Jr(i,0,.777,-.732,6),s(ie,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let b=0;b<7;b++){s(Ct,0,.793,-.61+b*.139,.4,.023,.12);for(let C=0;C<5;C++){let D=(C-2)*.07,I=-.607+b*.139;o(C%2?Ft:u,D,.825,I,.022,.04,0,0,0,10),s((C+b)%3?_n:We,D,.848,I,.006,.003,.022,0,.3*b,0,0,1)}}for(let b of[-1,1]){let C=b*Iu;for(let[L,P]of[[-2.35,-.06],[1.36,3.27]])s(Ct,b*1.94,1.04,(L+P)/2,.225,2.44,P-L);for(let L of[.812,1.482,2.152])s(10262670,b*1.826,L,.65,.23,.123,1.42,0,0,0,.027);for(let L of[1.147,1.817]){for(let[P,k,V]of[[.135,.045,1381911],[.112,.022,14144453]]){let N=[];for(let J=0;J<4;J++)for(let ct=0;ct<=5;ct++){let _t=(J+ct/5)*Math.PI/2;N.push([b*(1.81+k),L+(J<2?.166:-.166)+P*Math.sin(_t),.65+(J===0||J===3?.53:-.53)+P*Math.cos(_t)])}for(let J=0;J<N.length;J++)r(V,N[J],N[(J+1)%N.length],k)}for(let P of[-1,1]){s(12237231,b*1.843,L,.65+P*.684,.228,.61,.112,0,0,0,.027);for(let k=-1;k<=1;k++)o(Ft,b*1.719,L+.21*k,.65+P*.685,.011,.022,0,0,Math.PI/2)}}s(Ft,b*1.83,.41,.26,.23,.82,5.42);for(let L=0;L<8;L++){let P=-1.52+L*.62;L>4&&(s(12303026,b*1.766,1.503,P,.14,1.21,.606,0,0,0,.041),s(6711395,b*1.692,1.567,P,.034,.782,.457,0,0,0,.012),s(2369330,b*1.665,1.567,P,.028,.659,.398),s(Ft,b*1.633,1.726,P,.058,.055,.23),r(_n,[b*1.575,1.067,P-.229],[b*1.575,1.067,P+.229],.019)),s(8489107,b*.968,.011,P,.994,.021,.587),s(Ct,b*.968,.024,P,.86,.021,.481,0,0,0,.01),L>2&&f(C,2.17,P,.18,.051,.47)}for(let L of[-1,1]){let P=C+L*.543;r(Ct,[P,.67,-1.494],[P,2.16,-.945],.052),r(7566193,[P,.748,-1.441],[P,2.16,-.912],.017),r(ie,[P,2.133,-1.12],[P,2.133,2.67],.071);for(let k=0;k<7;k++)o(Ft,P,.982+k*.146,-1.309+.055*k,.009,.031);if(L===1)for(let k of[-1.12,-.586,-.056,.474])s(Ct,C,2.148,k,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,k,1.015,.031,.11),f(C,2.063,k,.741,.01,.026);if(L===1)for(let k=0;k<4;k++)oo(e,i,b*.211,1.008+k*.259,-.758,.036,k-1)}for(let L=0;L<3;L++){let P=-.94+L*.56;s(Ft,b*1.633,1.78,P,.102,.946,.095,0,0,b*.389,.024),r(6645605,[b*1.443,2.023,P],[b*1.443,2.023,P+.436],.026)}s(ie,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let L of[-1,1]){let P=C+L*.493;r(5592147,[P,1.025,-1.207],[P,1.098,-1.111],.012),r(6052696,[P,1.098,-1.111],[P-L*.143,1.098,-1.111],.012),r(5592147,[P-L*.143,1.098,-1.111],[P-L*.143,1.025,-1.207],.012)}for(let L=-4;L<=4;L++){s(Ct,C+L*.075,.968,-1.124,.069,.021,.203);for(let P=0;P<6;P++)s(5066835,C+L*.075,.98,-1.206+P*.032,.064,.007,.012)}s(Ct,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let L=0;L<3;L++)t.array(e,C+(L-1)*.349,.841,-.66,[1,4,3,2,4,0][L+(b>0?3:0)],.256,.19,-.148);for(let L=0;L<3;L++)yi(i,C+(L-1)*.345,.628,-.693,5,L),Jr(i,C+(L-1)*.345,.503,-.685,4);s(u,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let L=-6;L<=6;L++){let P=C+L*.077;s(Ct,P,1.011,-.787,.068,.046,.017),s(L%5?13292490:We,P,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(ie,b*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let L=0;L<2;L++)for(let P=0;P<2;P++)oo(e,i,b*(1.558+L*.156),1.112+P*.176,-.565,.074,L*2.7-P*1.63);t.array(e,b*1.633,1.562,-.554,2,.26,.182);for(let L=0;L<3;L++)yi(i,b*1.63,.66+L*.127,-.58,5,L);t.array(e,C+b*.388,1.92,-.872,5,.181,.122,.29),h(C,Lu),h(C,1.76);for(let L=0;L<7;L++){let P=-.57+.352*L;s(Ct,b*.169,2.04,P,.292,.05,.314,0,0,0,.013);for(let k=0;k<4;k++){let V=P+(k-1.5)*.069;o(Ft,b*.118,2.003,V,.023,.042,0,0,0,8),r(_n,[b*.118,1.985,V],[b*.14,1.954,V+.01],.008),s(k===1?We:k===2?10955298:10144441,b*.248,2.01,V,.052,.016,.028,0,0,0,0,1)}}for(let L=0;L<12;L++){let P=.176+L*.235;s(Ct,b*.184,.017,P,.333,.028,.213);for(let k=0;k<5;k++)s(6447197,b*.184,.038,P+(k-2)*.038,.311,.014,.017)}for(let L=0;L<4;L++)for(let P=0;P<7;P++){let k=b*(.892+L*.235),V=.22+.272*P;s((L+P)%3?9339249:10260609,k,V,3.051,.235,.268,.086,0,0,0,.041),o(6971736,k,V,3.004,.012,.007)}if(b<0){let L=fe(e,-1.23,1.38,2.968);L.rotation.y=Math.PI,t.array(L,0,0,0,2,.427,.309);let P=ge(L);yi(P,0,-.266,0,8),Jr(P,0,-.412,0,6),P.finish()}for(let L=0;L<5;L++){let P=1.029+L*.212;s(2434858,b*1.548,P,3.006,.061,.16,.053),f(b*1.548,P,2.974,.025,.052,.01)}let D=fe(e,b*1.384,.914,-.542);D.rotation.set(-.21,-b*.32,0,"YXZ");let I=ge(D);I.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),I.box(Ct,0,0,.026,.153,.277,.01);for(let L=-1;L<=1;L++)for(let P=-2;P<=2;P++){let k=L*.046,V=P*.049;I.box(3946804,k,V,.041,.041,.043,.017,0,0,0,.004),I.box(P===2||P===-2&&L===1?We:15330258,k,V,.05,.028,.017,.002,0,0,0,0,1);for(let N=0;N<2;N++)I.box(Ct,k-.006+N*.011,V,.052,.003,.009,.001,0,0,(P+L)*.3)}I.finish();let z=C+.285;r(Ft,[z,.39,-.144],[z,.786,-.197],.032);for(let L=0;L<5;L++)o(Ct,z,.573+.026*L,-.168,.069-.007*L,.03,0);s(Ct,z,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,z,.902,-.187,.04,.027,.039),o(Ft,z,.849,-.106,.02,.031),s(3751235,b*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let L=0;L<8;L++)s(Ct,b*1.17,1.8-L*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let b of[-1,1]){s(9934220,b*.884,.952,5.67,.132,1.91,5),r(Ft,[b*.718,.913,3.33],[b*.718,.913,8.11],.026);for(let C=0;C<8;C++){let D=3.41+C*.635;s(4474434,b*.794,.953,D,.08,1.91,.083),s(12828592,b*.808,1.359,D+.302,.035,.507,.505,0,0,0,.017),s(Ct,b*.799,.442,D+.302,.052,.377,.505,0,0,0,.026);for(let I=0;I<5;I++)s(Ft,b*.769,.306+I*.067,D+.302,.022,.028,.433);s(12434353,b*.667,1.792,D+.32,.37,.09,.59,0,0,-b*.75),f(b*.434,1.883,D+.32,.08,.066,.5);for(let I=0;I<5;I++)Math.abs(D+I*.125-.041-Kn.z)>.815&&s(Ft,b*.378,.007,D+I*.125-.041,.706,.021,.081);s(We,b*.682,.027,D+.14,.042,.021,.222,0,0,0,0,1)}s(ie,b*.845,.935,8.17,.119,1.989,.193),s(_n,b*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)o(Ft,b*.831,.113+.2*C,8.297,.018,.024)}s(ie,0,1.906,8.17,1.73,.107,.166),f(0,1.84,8.117,.612,.048,.095),c();let d=Bu(e,!0),m=fe(e),x=ge(m);x.box(ie,0,1.02,lm,1.665,2.051,.111,0,0,0,.042),x.tor(Ct,0,1.032,3.126,.815,.066),x.tor(Ft,0,1.032,3.08,.788,.032),x.finish();let g=Za(m,!0,!0);g.rotation.y=Math.PI,g.position.set(0,1.032,3.071),Za(m,!0,!0).position.set(0,1.032,3.265);let _=fe(e,0,0,ns),M=ge(_);M.box(3356733,0,.937,0,1.655,1.95,.083);for(let b of[-1,1]){M.box(6711138,b*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)M.box(16760417,b*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}M.finish();let T=Za(_,!0,!0);T.rotation.y=Math.PI,T.position.set(0,.82,-.091);let A=kc(e),v=A.bot;v.position.set(1.055,0,2.754),v.rotation.y=Math.PI;let E=0;function w(b,C,D){if(m.position.x=1.86*It.smootherstep(Math.max(b.surface?.hatch||0,b.openPort,b.innerDoor||0),0,.61),_.visible=b.openPort<.01&&!(b.surface?.hatch>0),v.visible=!b.surface?.out&&!b.surface?.hatch,e.visible=b.view===1||!!b.surface?.out,!!e.visible){e.position.copy(b.pos).multiplyScalar(840),e.quaternion.copy(b.q),b.linked&&(e.position.copy(b.body[1]).multiplyScalar(840).addScaledVector(b.dockAxis,15),e.quaternion.copy(b.stationQ),e.rotateY(Math.PI)),e.position.add(Z(0,-.82,0).applyQuaternion(e.quaternion));{let I=st(-b.omega.x*.35-(b.surface?.pitch||0)*.18+b.thrust*.041,-.16,.22),z=st(-b.omega.z*.29-(b.surface?.bank||0)*.44,-.15,.15);for(let N of l){let J=1-Math.exp(-D*3.2);N.rotation.z+=(z-N.rotation.z)*J,N.rotation.x+=(I-N.rotation.x)*J}let L=v.position,P=b.called?Z(.02,0,1.29):Z(1.055,0,2.754);(b.called&&L.x>.055||!b.called&&L.z<2.71)&&(P=Z(.02,0,2.754)),L.distanceTo(P)>.015&&P.distanceTo(Z(b.walkPos.x,0,b.walkPos.z))>.45&&(L.addScaledVector(P.clone().sub(L).normalize(),Math.min(.5*D,L.distanceTo(P))),E+=D*1.795,A.pose(E,1,C.level,!0),E>Math.PI*2&&(E-=Math.PI*2,C.clunk(.32)));let V=(L.distanceTo(P)>.015?Math.atan2(P.x-L.x,P.z-L.z):Math.PI)-v.rotation.y;v.rotation.y+=st(Math.atan2(Math.sin(V),Math.cos(V)),-D*2,D*2),L.distanceTo(P)<=.016&&A.pose(0,0,C.level)}A.refresh(b,C)}}function S(b,C){if(b.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let D=l[0];b.sub(D.position).applyQuaternion(D.quaternion).add(D.position)}return b}return{room:e,update:w,bot:v,floor:d,iris:m,rear:_,seats:l,eye:S}}var K2=`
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
}`,tM=`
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
}`;function W0(n){let t=new Uint8Array(131072);for(let u=0;u<65536;u++)t[2*u]=Math.random()*256;for(let u=0;u<65536;u++)t[u*2+1]=t[2*((u+37+256*113)%65536)];let e=new cn(t,256,256,Es);e.wrapS=e.wrapT=en,e.magFilter=e.minFilter=Ve,e.needsUpdate=!0;let i=[],s={value:0},r=pc(),a=null,o=new vn(1,96,64);for(let u=2;u<=6;u++){let d=new Re({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:u!==5?"uniform mat4 modelMatrix;"+K2:"uniform mat4 modelMatrix;"+tM,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:u},noiseMap:{value:e},time:s,stars:{value:r}}}),m=new ee(o,d);i[u]=m,n.add(m),m.scale.setScalar((In[u]||.85)*Yt)}let c=new Map,l=new li;function h(u){if(!c.has(u)){let d=l.load(He(u));d.wrapS=en,d.colorSpace=Oe,d.anisotropy=4,c.set(u,d)}return c.get(u)}let f=new ee(new Ta(1.11,2.32,256,1),new Re({uniforms:{band:{value:r},light:{value:Z()}},side:Ue,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(f),f.rotation.x=Math.PI/2;let p=-1;return(u,d)=>{s.value=u.t;let m=u.sol?u.scope>=0?u.scope:5:-1;if(m!==p){let x=i[6].material.uniforms,g=new Set,y=_=>(g.add(_),h(_));x.albedo.value=m>=0?y("planet"+m+".jpg"):r,x.cityMap.value=m===2?y("nights.jpg"):r,x.cloudMap.value=m===2?y("clouds.jpg"):m===1?y("venus-clouds.jpg"):r,x.ringMap.value=f.material.uniforms.band.value=m===5?y("rings.png"):r;for(let[_,M]of c)g.has(_)||(M.dispose(),c.delete(_));p=m}for(let x=2;x<=6;x++){let g=i[x];if(g.visible=!u.fall&&(u.sol?x===6||x===5&&u.scope<0:x!==6),x===5&&(u.arrival===5||u.sol?(a||(a=new li().load(He("milkyway.jpg"))),g.material.uniforms.galaxy.value=a):a&&(a.dispose(),a=null,g.material.uniforms.galaxy.value=r),g.material.uniforms.reverseSide.value=+u.sol),x!==6)g.position.copy(u.body[x]).multiplyScalar(Yt),g.rotation.y=u.t*.008;else if(u.sol){let y=u.scope>=0,_=y?u.scope:5;f.visible=_===5,g.material.uniforms.scope.value=_;let M=y?d.getWorldDirection(Z()):u.solarAxis||Z(0,0,-1);g.position.copy(d.position).addScaledVector(M,47e3),g.scale.setScalar(47e3*(y?.316*Math.min(1,d.aspect/(_===5?1.55:.8)):58232/18e4)),g.quaternion.copy(y?d.quaternion:new ue().setFromRotationMatrix(new Wt().lookAt(Z(),M,u.solarUp||Z(0,1,0)))),g.rotateZ(_===5?.27:.14),_===5&&g.rotateX(.275),(_===5||_===4)&&(g.scale.y*=_===5?.902:.935),g.material.uniforms.angle.value=(y&&u.scopeTurn||0)+u.t*25e-5%1,f.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(g.quaternion.clone().multiply(f.quaternion).invert())}}}}var q0=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],X0={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Rt=(n,t,e=!1)=>ye(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Te=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",ae=(...n)=>'<div class="row">'+n.join("")+"</div>",Ks=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function Y0(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=gt("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function a(){let y=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=y?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(y))}document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a),a();let o=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function c(y=!1){let _=!1;for(let[M,T]of o)gt(T).hidden||(gt(T).hidden=!0,gt(M).setAttribute("aria-expanded","false"),_=!0,y&&gt(M).focus({preventScroll:!0}));return _}for(let[y,_]of o)gt(y).onclick=()=>{let M=gt(_).hidden;c(),M&&(gt(_).hidden=!1,gt(y).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",y=>{y.target.closest("#optionsToggle,#flightOptions,#warp")||c()}),document.addEventListener("focusin",y=>{y.target.closest("#optionsToggle,#flightOptions,#warp")||c()});function l(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function h(y){if(n.dead&&y!=="end")return;i.panel=y;let _=y==="location";y==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=_?"lab":"";let M="",T="",A=!1;if(y==="damage"){M="Impact report";let v=n.stationSpin*60/(2*Math.PI);T="<small>Endurance \xB7 Motion</small>"+Te("Rotation",v.toFixed(4)+" rpm")+Te("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let E of["E","R"]){T+="<hr><small>"+(E==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[w,S]of Object.entries(n.sections))w[0]===E&&(T+=Te(pf(w),Math.round(S.integrity)+"% integrity")+Te(S.area?"Breach \xB7 Isolated":S.pressure===null?"Exterior":"Sealed",S.pressure===null?"Unpressurized":S.pressure.toFixed(2)+" kPa"))}T+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+ae(Rt("close","Back to flight",!0))}else if(y==="map"&&n.sol)M="Solar System",T='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+Zc.map((v,E)=>Rt("scope"+E,v,n.scope===E)).join("")+"</div><hr>"+ae(Rt("scopeOff","Flight view"),n.auto?Rt("autopilot","Autopilot off"):Rt("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(T+=ae(Rt("go1","Dock to Endurance")));else if(y==="map"&&n.surface)M="Surface operations",T="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+ae(Rt("close","Continue",!0),Rt("help","Controls"));else if(y==="itinerary"){let v=i.id,E=n.options(v),w=E[0];M="TARS \xB7 Flight plan";let S=w?.dockingTime>0;if(T="<small>"+Xe[v][0]+" / Endurance</small>",!w)T+="<p>Already at the requested orbit.</p>";else{T+="<p>"+(S?"I\u2019ll dock the Ranger first. Allow "+Mn(w.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",T+=Te("Ranger \xB7 docking",w.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),T+=Te("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let b of E){let C=b.via||0,D=C?"Scenic flyby \xB7 "+Xe[C][0]:"Direct",I=b.cost+.04*b.rangerCost;T+='<div class="routeOpt"><b>'+(C?D:"Direct \xB7 fastest")+"</b><strong>"+I.toFixed(2)+" t total</strong><span>"+Mn(b.dockingTime+b.duration)+"</span><span>Endurance "+b.cost.toFixed(2)+"%</span>",C&&(T+="<div>Flyby \xB7 +"+(b.gain/1e3).toFixed(2)+" km/s \xB7 "+(b.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),T+=b.allowed?Rt("depart"+C,(S?"Dock & depart":"Depart")+" \xB7 "+D,!C):"<div>Insufficient propellant</div>",T+="</div>"}T+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}T+=ae(Rt("map","Back to map"))}else if(y==="sleep")M="Crew sleep",T="<p>TARS will hold the 2g course. Skip the remaining "+Mn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+ae(Rt("rest","Sleep to arrival",!0),Rt("close","Stay awake"));else if(y==="landing")M=Xe[n.arrival][0],T="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(T+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),T+=ae(Rt("land","TARS \xB7 Guide landing",!0),Rt("manualEntry","Fly manually"))+ae(Rt("close",n.entry?"Continue flight":"Stay in orbit"));else if(y==="end"&&n.eva)M="Oxygen depleted",T="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+ae(Rt("confirm","Restart flight",!0));else if(y==="end"&&n.surface)M=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],T="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+ae(Rt("retrySurface","Retry approach",!0),Rt("confirm","Restart flight"));else if(y==="deck"&&n.linked)M="Endurance",T="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":ei[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+ei.slice(0,12).map((E,w)=>'<div class="choice '+(!n.inRanger&&w===n.deck?"selected":"")+'">'+String(w+1).padStart(2,"0")+"  "+E+"</div>").join("")+"</div>"+ae(Rt("close","Back",!0));else if(y==="pause")M="Flight paused",T="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+ae(Rt("close",Ce("play")+"Resume flight",!0))+ae(Rt("map","System map"),Rt("help","Flight controls"))+ae(Rt("settings","Settings"),Rt("reset","Restart flight"));else if(y==="map"){M="System map",A=!0;let v=i.id,E=Xe[v],w=v>1&&v<5,S=w&&n.arrival===v&&!n.auto&&!n.sol,b=n.plan(v),C=v===1&&!b&&!n.carrier&&!n.docked?Xa(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,I=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([P,k],V)=>'<button class="pin '+(v===V?"selected":"")+'" data-do="select'+V+'" style="left:'+P+"%;top:"+k+"%;--tone:"+q0[V]+'">'+Xe[V][0]+"</button>").join(""),z=[19,30,39,45].map((P,k)=>'<ellipse cx="50" cy="50" rx="'+P+'" ry="'+P*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),L=Xe.map((P,k)=>ye("select"+k,'<div class="spot" style="--tone:'+q0[k]+'"></div>'+P[0]+(n.scans.includes(k)?" \u2713":""),P[0],"choice "+(v===k?"selected":""))).join("");T=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${z}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${I}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(as(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${L}</div>
   <h3>${E[0]}</h3><small>${E[1]}</small><p>${E[2]}</p>
   ${C?'<div class="trip">Docking \xB7 '+Mn(C.duration)+" \xB7 "+Os(C).toFixed(2)+"% fuel</div>":""}
   ${b&&!S&&!(n.carrier&&v===1)?'<div class="trip">2g transfer \xB7 '+Mn(b.duration+b.dockingTime)+" \xB7 "+(b.cost+.04*b.rangerCost).toFixed(2)+" t direct</div>":""}
   ${v===5&&n.arrival===5&&!n.auto?ae(Rt("transit","TARS \xB7 Cross wormhole",!0)):ae(S?Rt("landing","Plan descent to "+E[0],!0):Rt("go"+v,(v===1?n.linked?"View deck plan":"Auto dock":v===0?"Return to orbit":"Plan flight to "+E[0])+" "+Ce("arrow",17),!0))}

   ${v===1&&!n.carrier&&!n.docked?ae(Rt("approach","Start manual approach")):""}
   ${v===0?ae(Rt("location","Spin controls"),Rt("dive","Cross horizon")):""}
   ${ae(Rt("tour",Ce("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(y==="location")M="Gargantua",T="<small>Rotating Kerr black hole</small>"+Te("Mass","100M M\u2609")+Te("Altitude",Math.max(0,(n.r-ke(n.spin))*147.66).toFixed(1)+"M km")+Te("Orbital period",(as(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+Ks("Black hole spin","spin",n.spin,.998,.001)+Te("Horizon radius",'<span id="event">'+ke(n.spin).toFixed(3)+"</span> GM/c\xB2")+Te("Innermost orbit",'<span id="isco">'+Cn(n.spin).toFixed(3)+"</span> GM/c\xB2")+ae(Rt("tour","Scenic tour",!0),Rt("dive","Cross horizon"))+ae(Rt("close","Back to flight"));else if(y==="settings")M="Flight settings",T=Te("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+ae(...["Economy","Adaptive","Ultra"].map(v=>Rt("profile-"+v.toLowerCase(),v,e.profile===v.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+X0[e.profile]+"</p>"+Ks("Master volume","volume",Math.round(t.volume*100))+Ks("Music","music",Math.round(t.music*100))+Ks("Steering sensitivity","sense",e.sense,150)+Ks("Black hole spin","spin",n.spin,.998,.001)+Te("TARS height",ae(Rt("tall","2.00 m",!n.propScale),Rt("prop","1.52 m",!!n.propScale)))+ae(Rt("location","Black hole data"),Rt("full",Ce("full")+"Fullscreen"))+ae(Rt("hideHud","Hide HUD \xB7 H"),Rt("credits","Credits"),Rt("reset","Restart flight"))+ae(Rt("close","Back to flight",!0));else if(y==="credits"){M="Credits";let v=!!globalThis.gargantuaFiles,E=document.documentElement.hasAttribute("data-local");T='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>starfield WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",T+='<a class="source" href="'+(v?He("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',T='<div class="downloads">'+(v?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+Ce("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+Ce("download",16)+" Save offline game</a>")+(!v&&!E?'<a download href="Gargantua.zip">'+Ce("download",16)+" Download source</a>":"")+"</div>"+T,T+=ae(Rt("settings","Settings"))}else if(y==="help")M="Flight controls",T="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 Copilot"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([v,E])=>Te(E,v.split(" ").map(Le).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+ae(Rt("map","System map",!0),Rt("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(T="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+T);else if(y==="copilot"){if(M="TARS",T='<small id="link">Copilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+Ce("arrow")+"</button></form>"+ae(Rt("talk","Talk"),Rt("hint","Mission brief"),Rt("tour","Scenic tour"))+ae(Rt("map","Set course"),n.linked?Rt("deck","Deck plan"):Rt("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?ae(Rt("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+Ks("Humor %","humor",i.humor)+Ks("Honesty %","honesty",i.honesty)+ae(Rt("close","Back to flight",!0)),n.surface?.out){let w=n.surface;T="<small>Surface team \xB7 "+(w.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+w.readings+"</p>",T+=w.returning||w.leaving||!w.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":ae(Rt("bot-survey","Survey area",w.order==="survey"),Rt("bot-hold","Hold position",w.order==="hold"))+ae(Rt("bot-follow","Follow me",w.order==="follow"),Rt("bot-call","Call TARS")),T+=ae(Rt("talk","Talk"),Rt("close","Back"))}let v=Bm(n),E=Te("Crew",v.crew)+Te("Vessel",v.state)+Te("Aft hatch",v.hatch)+(n.inRanger?Te("Floor port","Sealed"):"")+Te("Control",v.controls)+Te("Engine",v.engine)+Te("Main / lift",Math.round(v.main*100)+"% / "+Math.round(v.lift*100)+"%")+Te("Translation jets",Math.round(v.rcs*100)+"%")+Te("Propellant",v.fuel.toFixed(2)+"%")+Te("Gear",v.gear)+(v.altitude==null?"":Te("Altitude",Math.round(v.altitude)+" m")+Te("Sink rate",v.sink.toFixed(1)+" m/s"))+(Number.isFinite(v.hazard)?Te("Wave front",v.hazard<=0?"Passing":Mn(v.hazard)):"");if(v.pressure!=null&&(E+=Te("Water remaining",Math.ceil(v.water*100)+"%")+Te("Purge pressure",Math.round(v.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let w=n.surface?.phase==="landed";T=v.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?ae(Rt("autopilot","Autopilot off \xB7 Manual control",!0)):ae(Rt("launch","Fly to orbit"),w?"":Rt(n.surface?"icePilot":"land","Guide landing")),T+=ae(Rt("close","Back"))}T+="<hr><small>Sensor readings</small>"+E}else y==="end"?(M="Signal lost",T="<small>Ship time frozen \xB7 "+p(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+ae(Rt("confirm","Return to orbit "+Le("Space"),!0))):(y==="reset"||y==="dive")&&(M=y==="reset"?"Restart flight?":"Cross the horizon?",T="<p>"+(y==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+ae(Rt("close","Cancel"),y==="reset"?Rt("confirm","Restart",!0):Rt("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+M+'" class="window '+(A?"wide":"")+'"><div class="head"><h2>'+M+"</h2>"+(y==="end"?"":ye("close",Ce("close",21),"Close"))+"</div>"+T+"</section>",y==="settings")for(let v of s.querySelectorAll('[data-do^="profile-"]'))v.setAttribute("aria-pressed",String(v.classList.contains("primary")));y==="map"&&!n.surface&&!n.sol&&f(),y==="copilot"&&gt("command")&&(gt("command").onsubmit=v=>{v.preventDefault(),d(v.target.querySelector("input").value),v.target.reset()})}function f(){let y=[];for(let _ of w0(n.pos,n.vel,n.frame)){let M=st(5.5*Math.sqrt(_.length()),3,49),T=Math.atan2(_.x,_.z)-2.34,A=Math.cos(T)*M,v=Math.sin(T)*M*.76,E=50+A*.891+v*.454,w=50-A*.454+v*.891;y.length||(gt("vessel").setAttribute("cx",E),gt("vessel").setAttribute("cy",w)),y.push((y.length?"L":"M")+E.toFixed(2)+" "+w.toFixed(2))}gt("forecast").setAttribute("d",y.join(" "))}let p=y=>[Math.floor(y/3600),Math.floor(y/60)%60,Math.floor(y)%60].map(_=>("0"+_).slice(-2)).join(":");function u(y){t.say(y),gt("reply")&&(gt("reply").textContent=t.caption)}function d(y){let _=y.toLowerCase(),M=Xe.findIndex(T=>_.includes(T[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(_)&&(M=2),/mann|frozen|ice planet/.test(_)&&(M=3),/edmund/.test(_)&&(M=4),/dock|station|our ship|mother ship|big ship/.test(_)&&(M=1),M<0&&/home|black hole/.test(_)&&(M=0),/land|touch down/.test(_)&&n.arrival>=2&&n.arrival<=4&&(M<0||M===n.arrival)&&!n.auto)m("land");else if(/tour/.test(_))m("tour");else if(M>=0)m("go"+M);else if(/humou?r|honest/.test(_)){let T=/honest/.test(_)?"honesty":"humor",A=parseInt(_.match(/\d+/)?.[0]);isNaN(A)?u(i.honesty<45?"lie":"truth"):(i[T]=st(A,0,100),u(T),h("copilot"))}else/help|mission/.test(_)?u("help"):/come|here/.test(_)&&n.view===1?m("call"):/hello|hi\b/.test(_)?u("hello"):/stop|cancel/.test(_)?m("cancel"):u("no")}function m(y){if(!(!y||n.dead&&y!=="confirm"&&y!=="retrySurface")&&!(n.eva&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(y))&&!((n.fall||n.seal&&y!=="stand"&&!y.startsWith("view")&&y!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(y))){if(y!=="sound"&&c(),y.startsWith("bot-")&&n.surface?.out){Ec(n.surface,y.slice(4)),l();return}if(y.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+y.slice(4))&&(n.warp=+y.slice(4));return}if(y==="foldCourse"||y==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=y==="foldCourse");return}if(y==="resumeCourse"){l(),n.resume();return}if(y==="dropCourse"){n.interrupted=null,l(),n.message("Course cancelled");return}if(y.startsWith("depart")){l(),n.go(i.id,"fly",+y.slice(6));return}if(y==="hideHud"){l(),e.toggleHud();return}if(y==="stayOrbit"){n.entryOffer=0;return}if(y==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(y==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(y==="autopilot"||y==="cancel"){if(n.walk&&!n.assisting)return;if(l(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),Ui(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(y==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?h("copilot"):n.surface||n.entry&&n.resumeClimb?m(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():h("map");return}if(y==="engine"){ym(n);return}if(y==="location"&&n.sol&&(y="map"),(y.startsWith("view")||y==="mounts")&&(n.scope=-1),y==="mounts"&&(y="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((y==="view7"||y==="view8")&&n.surface)&&!(n.surface?.out&&y.startsWith("view")&&+y.slice(-1)>3))if(y==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(y==="manualEntry")l(),n.startDescent(!1);else if(y==="manualFlight")Ui(n),n.message("Manual flight");else if(y==="launch"&&n.entry)l(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(y==="icePilot"&&n.surface){l();let _=n.surface;_.guided&&_.phase==="down"||_.phase==="up"&&!_.manualLift?Ui(n):(_.hold=null,_.free=_.manualLift=!1,_.phase="down",_.guided=!0,_.run=0,_.abortAttitude=_.attitude.clone(),_.local.attitude.copy(_.attitude))}else if(y==="rest")l(),n.sleep();else if(y==="retrySurface"){l(),n.dead=!1;let _=n.surface.entry;n.surface=null,n.updateEnvironment(),Xs(n,_)}else if(y==="land")l(),n.startDescent();else if(y==="flyManual")l(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(y==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){l(),Oc(n,n.surface.out?"board":"exit");return}if(n.walk&&!ja(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}l(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(y))l(),Oc(n,y);else if(n.surface&&(y.startsWith("view")||["tour","dock","deck","station","location"].includes(y)||y.startsWith("go")))l(),y.startsWith("view")?n.surface.out?n.view=+y.slice(-1):n.viewAs(+y.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(y==="close")l();else if(y==="confirm")n.reset(),l();else if(y.startsWith("view"))n.viewAs(+y.slice(-1)),l();else if(y==="prop"||y==="tall")n.propScale=y==="prop",e.refresh=!0,h("settings");else if(y==="sound")t.muted=!t.muted,x();else if(y.startsWith("profile-")){e.profile=y.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let _ of s.querySelectorAll('[data-do^="profile-"]'))_.className=_.dataset.do===y?"primary":"action",_.setAttribute("aria-pressed",String(_.dataset.do===y));s.querySelector(".profileNote").textContent=X0[e.profile]}else if(y==="station")i.id=1,h("map");else if(y.startsWith("select"))i.id=+y.slice(-1),h("map");else if(y.startsWith("go")){let _=+y.slice(-1);_!==1?(i.id=_,h("itinerary")):(l(),n.linked?h("deck"):n.go(1))}else if(y==="deck"&&!n.linked)i.id=1,h("map");else if(y==="tour"||y==="fall"||y==="dock"||y==="approach")l(),n.go(y==="dock"||y==="approach"?1:0,y==="fall"?"dive":y);else if(y==="undock"&&n.linked&&n.inRanger&&!n.aboardWalk&&!n.auto){let _=n.view;n.carrier&&n.ranger(),n.undock(),n.viewAs(_)}else if(y==="transit")l(),n.transit();else if(y.startsWith("scope")&&n.sol)l(),n.scope=y==="scopeOff"?-1:Number(y.slice(5)),n.scope>=0&&n.viewAs(2);else if(y==="solMap")h("map");else if(y==="scan")n.scan||(n.scan=.01);else if(y==="copilot")h("copilot");else if(y==="talk")u(i.honesty<30?"lie":i.humor<33?"calm":"poke"+i.pokes++%25);else if(y==="hint")u("help");else if(y==="call"&&t.ready)n.called=!n.called,u(n.called?"walk":"back"),l();else if(y==="retry")t.retry();else if(y==="full"){let _=document.documentElement,M=!!(document.fullscreenElement||document.webkitFullscreenElement),T=M?document.exitFullscreen||document.webkitExitFullscreen:_.requestFullscreen||_.webkitRequestFullscreen,A=()=>{l(),n.message("This browser blocks fullscreen \xB7 Open the game in its own tab",5)};T?Promise.resolve(T.call(M?document:_)).catch(A):A()}else y!=="stand"&&y!=="call"&&h(y)}}let x=()=>{let y=document.querySelector("[data-do=sound]"),_=t.muted;y.getAttribute("aria-pressed")!==String(!_)&&(y.setAttribute("aria-pressed",String(!_)),y.innerHTML=Ce(_?"mute":"sound",18)+"<span>Sound \xB7 "+(_?"Off":"On")+"</span>"+Le("M"))};s.addEventListener("input",y=>{let _=y.target.dataset.slide;if(!_)return;let M=+y.target.value;gt(_+"-val").textContent=M,(_==="volume"||_==="music")&&(t[_]=M/100,t.muted=!1,x()),_==="spin"&&(n.spin=M,e.refresh=!0,gt("event")&&(gt("event").textContent=ke(M).toFixed(3),gt("isco").textContent=Cn(M).toFixed(3))),_==="sense"&&(e.sense=M),(_==="humor"||_==="honesty")&&(i[_]=M)}),s.addEventListener("change",y=>{["humor","honesty"].includes(y.target.dataset.slide)&&u(y.target.dataset.slide)}),document.addEventListener("click",y=>{let _=y.target.closest("button[data-do]");_&&m(_.dataset.do),y.target===s&&i.panel!=="end"&&l()});function g(){gt("engine")&&gt("engine").textContent!==e.backend()&&(gt("engine").textContent=e.backend()),gt("link")&&(gt("link").textContent=t.failed?"Audio unavailable":t.ready?"Copilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&gt("link").insertAdjacentHTML("afterend",Rt("retry","Retry")))}return{state:i,show:h,close:l,act:m,poll:g,syncSound:x,collapse:c}}var xf={hello:["Ranger flight computer online. Tars reporting.",[.25,2.9731],[.25,2.9731]],ready:["Tars here. What do you need?",[3.4731,1.5813],[3.4731,1.5813]],start:["All systems nominal. We have a stable orbit.",[5.3044,2.7357],[5.3044,2.7357]],tour:["Taking the scenic route. I'll keep the disk in view.",[8.2902,2.9497],[8.2902,2.9497]],cancel:["You have the controls.",[11.4898,1.5977],[11.4898,1.5977]],auto:["Course plotted. I'll handle the approach.",[13.3375,2.3415],[13.3375,2.3415]],station:["I have the Ranger. Approaching Endurance. Matching spin for docking.",[15.929,3.8056],[15.929,3.8056]],dock:["Contact. Hard seal confirmed. Refueling now.",[19.9847,3.0292],[19.9847,3.0292]],undock:["Clamps released. Moving clear.",[23.2638,1.9784],[23.2638,1.9784]],fast:["Closing too fast. Reverse thrust.",[25.4922,2.4206],[25.4922,2.4206]],align:["Correct your alignment before moving in.",[28.1628,2.3862],[28.1628,2.3862]],spin:["Match your roll to the station.",[30.7991,2.1087],[30.7991,2.1087]],fail:["Contact outside tolerance. Backing off for another attempt.",[33.1578,3.6712],[33.1578,3.6712]],water:["Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",[37.079,3.0381],[37.079,3.0381]],ice:["Mann\u2019s planet. Ice crystals suspended above the cloud deck.",[40.3671,3.5396],[40.3671,3.5396]],rock:["Terra Nova. Interesting mineral signatures on the sunlit side.",[44.1567,3.7596],[44.1567,3.7596]],gate:["The passage is stable. Saturn is visible on the other side.",[48.1663,3.6518],[48.1663,3.6518]],home:["Returning to our initial orbit.",[52.0681,1.979],[52.0681,1.979]],endtour:["Circuit complete. Holding position.",[54.2971,2.1852],[54.2971,2.1852]],first:["Light from the far side of the disk bends over both poles.",[56.7323,3.2775],[56.7323,3.2775]],second:["That bright edge is made of photons that nearly stayed in orbit.",[60.2599,3.5348],[60.2599,3.5348]],third:["The blue side of the disk is rotating toward us.",[64.0447,2.7967],[64.0447,2.7967]],fourth:["Our clock is falling behind the one we left at home.",[67.0915,2.9021],[67.0915,2.9021]],fifth:["Change the spin and watch the inner edge of the disk move.",[70.2435,3.1928],[70.2435,3.1928]],warn:["We're approaching the event horizon. I recommend turning back.",[73.6863,3.4073],[73.6863,3.4073]],fall:["Horizon crossed. No outward trajectory remains.",[77.3436,3.336],[77.3436,3.336]],stress:["Tidal forces beyond design limits.",[80.9296,2.5083],[80.9296,2.5083]],fuel:["Fuel reserves low. We can refuel at Endurance.",[83.6879,3.1516],[83.6879,3.1516]],empty:["Propellant depleted. Reserve power is available for automatic flight.",[87.0895,4.1621],[87.0895,4.1621]],observe:["Spectral scan complete. Data stored.",[91.5016,2.5862],[91.5016,2.5862]],done:["All surveys complete. Return to Endurance to deliver the data.",[94.3378,4.0165],[94.3378,4.0165]],win:["Data transferred. Mission accomplished. Excellent flying, Commander.",[98.6043,4.0423],[98.6043,4.0423]],arrive:["Course complete. You have the ship.",[102.8965,2.0209],[102.8965,2.0209]],honesty:["Honesty setting updated.",[105.1674,1.9941],[105.1674,1.9941]],humor:["Humor setting updated.",[107.4115,1.7841],[107.4115,1.7841]],walk:["On my way.",[109.4456,.9675],[109.4456,.9675]],back:["Returning to my post.",[110.6632,1.5775],[110.6632,1.5775]],ok:["Understood.",[112.4907,1.0046],[112.4907,1.0046]],no:["I can take us to any marked destination. Choose one on the chart.",[113.7452,3.7514],[113.7452,3.7514]],truth:["Survival is likely. I'd prefer to keep it that way.",[117.7466,3.2627],[117.7466,3.2627]],lie:["Your piloting is impeccable. You did lower my honesty setting.",[121.2593,3.816],[121.2593,3.816]],calm:["Telemetry steady. I'm monitoring the flight path.",[125.3252,2.845],[125.3252,2.845]],help:["Visit the four survey sites, scan each one, then dock at Endurance.",[128.4202,4.0217],[128.4202,4.0217]],pilot:["Use the chart to select a course. Any flight input returns control to you.",[132.692,4.6298],[132.692,4.6298]],guide:["To dock, keep the port centered. Approach slowly and match the station's spin.",[137.5718,4.3788],[137.5718,4.3788]],pass:["Transit complete. Welcome to the outer Solar System.",[142.2007,3.3445],[142.2007,3.3445]],return:["We're back in the black hole system.",[145.7952,2.0976],[145.7952,2.0976]],board:["Welcome aboard Endurance. Command is straight ahead.",[148.1428,3.0001],[148.1428,3.0001]],helm:["Endurance flight controls are yours. The Ranger is secured.",[151.3929,3.6028],[151.3929,3.6028]],boardback:["Ranger systems online. Ready to separate.",[155.2457,2.6815],[155.2457,2.6815]],stop:["Holding relative velocity at zero.",[158.1772,2.5062],[158.1772,2.5062]],poke0:["Yes, I'm still here.",[160.9334,1.5405],[160.9334,1.5405]],poke1:["We have a whole universe to explore. And you picked me.",[162.7238,2.9947],[162.7238,2.9947]],poke2:["My warranty does cover repeated interruptions.",[165.9685,2.8708],[165.9685,2.8708]],poke3:["That's my good side. They're all my good side.",[169.0893,2.469],[169.0893,2.469]],poke4:["Please don't mistake silence for a malfunction.",[171.8082,2.6449],[171.8082,2.6449]],poke5:["I'm running a diagnostic on your attention span.",[174.7032,3.0187],[174.7032,3.0187]],poke6:["I can feel that. Technically.",[177.9719,1.9986],[177.9719,1.9986]],poke7:["Still traveling faster than your average commuter.",[180.2205,2.8962],[180.2205,2.8962]],poke8:["I'm busy counting stars. Now I have to start over.",[183.3667,3.0938],[183.3667,3.0938]],poke9:["My sensors indicate a high probability of another question.",[186.7105,3.7239],[186.7105,3.7239]],poke10:["Gravity is doing most of the work. We should thank it.",[190.6843,2.949],[190.6843,2.949]],poke11:["There's coffee in the galley. Theoretically.",[193.8834,2.432],[193.8834,2.432]],poke12:["Is this a systems check, or are we bonding?",[196.5654,2.8431],[196.5654,2.8431]],poke13:["I voted for a window seat.",[199.6585,1.9977],[199.6585,1.9977]],poke14:["The universe is expanding. Our fuel tank isn't.",[201.9062,2.8694],[201.9062,2.8694]],poke15:["That button seems to be working.",[205.0255,2.0276],[205.0255,2.0276]],poke16:["For the record, I suggested a quieter orbit.",[207.3031,2.6558],[207.3031,2.6558]],poke17:["I'm not asleep. I'm conserving wit.",[210.2089,2.1674],[210.2089,2.1674]],poke18:["There are no traffic reports. That's probably good.",[212.6263,2.7666],[212.6263,2.7666]],poke19:["I could tell you a time dilation joke. It takes years.",[215.6429,3.0551],[215.6429,3.0551]],poke20:["Mission control will get back to you. Eventually.",[218.948,2.8957],[218.948,2.8957]],poke21:["No new messages. Space is like that.",[222.0937,2.3163],[222.0937,2.3163]],poke22:["I have an excellent view of the back of your chair.",[224.6601,2.5917],[224.6601,2.5917]],poke23:["Your pulse is up. So is my workload.",[227.5018,2.3838],[227.5018,2.3838]],poke24:["I think we're getting to know each other.",[230.1356,2.0561],[230.1356,2.0561]],down:["Approach locked. Landing gear down. Stay with me.",[232.4417,2.9442],[232.4417,2.9442]],wet:["We have water contact. Keep an eye on that horizon.",[235.6359,3.2942],[235.6359,3.2942]],ground:["Touchdown confirmed. Suit seals are green.",[239.1802,2.7593],[239.1802,2.7593]],exit:["I have your back. The amber signal marks the sensor. Stay close.",[242.1895,3.6838],[242.1895,3.6838]],sample:["Data recovered. Let\u2019s get back to the Ranger.",[246.1232,2.7014],[246.1232,2.7014]],wave:["That ridge is moving. We have an incoming wave.",[249.0746,2.6961],[249.0746,2.6961]],backnow:["Get back to the ship. Now!",[252.0207,2.1669],[252.0207,2.1669]],launch:["Launching. Hold on.",[254.4376,1.506],[254.4376,1.506]],seal:["Hatch sealed. Ready for engine start.",[256.1936,2.2003],[256.1936,2.2003]],missed:["Brace for impact!",[258.6439,1.2407],[258.6439,1.2407]],transfer:["Transfer burn started. I will wake you on approach.",[260.1345,2.9953],[260.1345,2.9953]],icewarn:["Whiteout approaching. Get inside before the temperature drops.",[263.3799,3.5125],[263.3799,3.5125]],dustwarn:["Dust front inbound. Shelter in the ship.",[267.1424,2.4889],[267.1424,2.4889]],stay:["Stay close to the aft hatch.",[269.8813,1.9256],[269.8813,1.9256]],hotentry:["Descent rate high. Brake now.",[272.0569,2.0682],[272.0569,2.0682]],lowentry:["Below approach speed. Ease off the brakes.",[274.3751,2.4743],[274.3751,2.4743]],steep:["Nose too low. Pitch up toward the entry band.",[277.0994,2.6884],[277.0994,2.6884]],shallow:["Too shallow. Lower the nose toward the entry band.",[280.0378,3.1498],[280.0378,3.1498]],icepath:["Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",[283.4377,3.2088],[283.4377,3.2088]],vtol:["I have the climb. Taking us to orbit.",[286.8964,2.3461],[286.8964,2.3461]]};var nM={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function Z0(n,t=nM){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let a=n.createDynamicsCompressor();a.threshold.value=t.comp.threshold,a.knee.value=t.comp.knee,a.ratio.value=t.comp.ratio,a.attack.value=t.comp.attack,a.release.value=t.comp.release;let o=n.createGain();return o.gain.value=t.makeup,r.connect(a),a.connect(o),{input:e,output:o}}function $0(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,a,o,c,l,h=0,f=!1,p=0,u,d,m,x,g,y,_,M,T=0,A=0,v,E,w,S=0,b=new Uint8Array(256);async function C(){n.failed=!1;for(let B of["webm","m4a"])try{let $=await fetch(He("tars."+B));if(!$.ok)continue;a=await t.decodeAudioData(await $.arrayBuffer()),n.ready=!0,u&&performance.now()<h&&n.say(u,k);return}catch{}n.failed=!0}function D(B=0,$=e){let it=t.createGain();return it.gain.value=B,it.connect($),it}function I(B,$,it="sine"){let vt=t.createOscillator();return vt.frequency.value=B,vt.type=it,vt.connect($),vt.start(),vt}function z(B,$,it,vt){let ft=t.createBiquadFilter();return ft.type=it,ft.frequency.value=B,ft.Q.value=$,ft.connect(vt),ft}function L(B,$,it,vt){let ft=t.createBuffer(1,t.sampleRate*3,t.sampleRate),U=ft.getChannelData(0);for(let W=0;W<U.length;W++)U[W]=Math.random()*2-1;let R=t.createBufferSource();R.buffer=ft,R.loop=!0,R.connect(z($,it,B,vt)),R.start()}function P(){let B=window.AudioContext||window.webkitAudioContext;if(!B||f)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new B,f=!0,e=D(n.muted?0:n.volume,t.destination),i=D(.036),s=D(.001),r=D(n.music),I(47,i),I(48.4,i),I(83.2,D(.008)),L("lowpass",150,.7,s),I(35,D(.22,s)),d=D(0),m=D(0),x=D(0),g=D(0),y=D(0),_=D(0),L("bandpass",485,.8,d),L("lowpass",118,.7,x),L("bandpass",2170,.52,m),L("bandpass",1030,1.9,y),I(48,_),I(49.2,_),I(69,g),I(61,g),M=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let $=M.getChannelData(0);for(let vt=0;vt<$.length;vt++)$[vt]=Math.random()*2-1;c=t.createAnalyser(),c.fftSize=256,l=t.createStereoPanner(),c.connect(l);let it=Z0(t);l.connect(it.input),it.output.connect(e),C(),Pt()}n.unlock=()=>{P(),t&&t.state!=="running"&&t.resume().catch(()=>{}),q&&!Q&&q.el.paused&&q.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.ready||C()},n.pause=B=>{t&&(Q=!!B,B?(t.suspend(),q?.el.pause()):(t.resume(),q?.el.play().catch(()=>{})))};let k=!1;n.say=(B,$=!1)=>{if(k=$,!xf[B])return;let it=xf[B],vt=it[1+p++%2];h=performance.now()+Math.max(2400,(vt[1]+.5)*1e3),n.caption=it[0],u=B,n.ready&&(o&&o.stop(),o=t.createBufferSource(),o.buffer=a,o.connect(c),o.start(0,vt[0],vt[1]),(B==="dock"||B==="win")&&n.clunk())},n.clunk=(B=0)=>{if(!t)return;let $=t.createStereoPanner();$.pan.value=B,$.connect(e);let it=D(.22,$),vt=t.currentTime;for(let ft of[73,129,310,978]){let U=I(ft,it,ft===73?"triangle":"sine");U.frequency.exponentialRampToValueAtTime(ft*.43,vt+.22),U.stop(vt+.31)}it.gain.exponentialRampToValueAtTime(1e-4,vt+.28)};function V(B,$,it,vt=0){let ft=t.currentTime,U=t.createStereoPanner();U.pan.value=vt,U.connect(e);let R=D(1e-4,U),W=t.createBufferSource();W.buffer=M;let j=z(B,.85,"lowpass",R);j.frequency.exponentialRampToValueAtTime(B*.18,ft+it),W.connect(j),W.start(ft,Math.random()*.32),W.stop(ft+it),R.gain.exponentialRampToValueAtTime($,ft+.021),R.gain.exponentialRampToValueAtTime(1e-4,ft+it)}let N,J,ct;function _t(B,$){v!==B&&(v=B,w=E=!1,T=A=0);let it=B?.out,vt=B?.id===2,ft=B?B.wind:0,U=B?.impact||0,R=B?(it?1:.45)*Math.exp(-U*1.35):0,W=.79+.08*Math.sin($*.53)+.13*Math.sin($*1.92);function j(nt,K){nt.gain.setTargetAtTime(K,$,.092)}if(j(d,R*(.073+.45*ft)*W),j(x,R*(.29+1.24*ft**2+Math.min(B?.h||0,110)*.003)),j(m,R*(vt?.044+.037*Math.sin($*1.3)+ft*.22:.007+ft*.065)),j(_,R*(.008+.063*ft**2)),j(y,it?.046*Math.pow(.5+.5*Math.sin($*(2+ft*2)),2):0),!(!B||U>=3)){if(B.pulses&&B.lastPulse!==B.pulses){B.lastPulse=B.pulses;for(let nt of[-.6,.6])V(5360,.55,.18+.57*B.vent,nt);V(230,.67,.22)}if(B.attempts&&B.lastIgnition!==B.attempts&&(B.lastIgnition=B.attempts,V(1800,.6,.16),V(177,.49,.42)),ct!==B.flood&&(ct=B.flood,B.flood==="riding"&&(V(139,.91,2.4),V(2480,.36,1.7)),B.flood==="draining"&&(V(218,.86,.27),V(720,.55,2)),B.flood==="starting"&&(V(164,1,1.86),V(690,.64,1))),B.touch>=0&&!E&&(E=!0,V(157,.98,1.3),V(vt?2400:860,.44,1.53)),B.landEvent&&it&&(B.landEvent=0,V(vt?2400:440,.62,.36),V(165,.72,.24)),B.pace>T&&it&&!B.jumpHeight&&B.move>.1&&(T=B.pace+.91,V(B.inPassage?1090:vt?3540:B.id===3?2150:1380,.29,B.inPassage?.16:vt?.52:.29,Math.sin(B.pace*3)*.4),V(216,.69,.32)),B.left>0&&B.left<40&&$>A&&!U&&B.h<58){A=$+.4+Math.max(0,B.left)*.012;for(let nt of[$,$+.124])g.gain.setValueAtTime(.001,nt),g.gain.linearRampToValueAtTime(.089,nt+.025),g.gain.exponentialRampToValueAtTime(1e-4,nt+.12);if(B.left<16){let nt=D(1e-4),K=I(874,nt);nt.gain.linearRampToValueAtTime(.043,$+.009),nt.gain.exponentialRampToValueAtTime(1e-4,$+.145),K.stop($+.16)}}U&&!w&&(w=!0,V(3500,.8,.82),V(290,2.1,1.59))}}let Gt=[],rt=[],q,Q=!1,ot=0,dt=0,xt=2;function $t(){return rt.length||(rt=Gt.map((B,$)=>$).sort(()=>Math.random()-.5)),Gt[rt.pop()]}function Bt(B,$,it){B.gain.cancelScheduledValues(it),B.gain.setValueAtTime(B.gain.value,it),B.gain.linearRampToValueAtTime($,it+xt)}function O(){if(!Gt.length||!t)return;let B=new Audio,$=B.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";B.preload="auto",B.src=He("music/"+$t().file+"."+$);let it=D(0,r),vt=t.createMediaElementSource(B),ft=q,U=t.currentTime;vt.connect(it),q={el:B,g:it,src:vt},B.onplaying=()=>{ot=0};let R=q;B.onerror=()=>{qt(R),++ot<=Gt.length*2&&setTimeout(O,600)},B.onended=()=>qt(R),Q||B.play().catch(()=>{}),Bt(it,1,U),ft&&(Bt(ft.g,0,U),setTimeout(()=>qt(ft),xt*1e3+200)),dt=0}function qt(B){if(!(!B||B.dead)){B.dead=!0,B.el.pause(),B.el.removeAttribute("src"),B.el.load();try{B.src.disconnect(),B.g.disconnect()}catch{}}}async function Pt(){try{let B=await fetch(He("music/tracks.json"));if(!B.ok)return;let $=await B.json();Gt=$.tracks||[],n.musicCredit=$.credit||"",O()}catch{}}function Lt(){if(!q||Q||q.dead)return;let B=q.el;B.paused&&!B.ended&&B.readyState>0&&B.play().catch(()=>{}),B.duration>xt*3&&B.currentTime>B.duration-xt&&!dt&&(dt=1,O())}let wt=null;return n.update=(B,$=0)=>{if(k&&u&&!Ic(B,u)&&(u=null,h=0,n.caption="",o&&(o.stop(),o=null)),performance.now()>h&&(n.caption=""),!t)return;let it=t.currentTime,vt=B.damage?.at(-1);vt&&vt!==wt&&B.t-vt.t<1&&(wt=vt,V(122,1.6,.65),V(806,.48,.19),B.eva&&V(2040,.7,1.4)),_t(B.surface,it),N!==B.engine&&(N=B.engine,N==="start"&&(V(580,.19,1.56),V(98,.49,2.8)),N==="stop"&&(V(176,.22,1.38),V(1400,.071,1.1)));let ft=B.surface?.hatch,U=ft>0&&ft<1?1:ft===1?2:0;if(U!==J&&B.surface?.out&&(V(U===1?580:142,.29,U===1?1.84:.44),n.clunk(.23)),J=U,B.entry){let W=B.entry.heat;d.gain.setTargetAtTime(W*.43,it,.15),x.gain.setTargetAtTime(W*.66,it,.13),_.gain.setTargetAtTime(W*.044,it,.1)}let R=B.seal?1+Math.min(6,Math.floor(B.seal*2))+(B.seal>=6?1:0)+(B.seal>=8?1:0):0;R!==S&&R&&(R===9?V(2350,.12,1.5):(V(R===8?125:480,.34,.3),n.clunk(R%2?.42:-.42))),S=R,e.gain.setTargetAtTime(n.muted?0:n.volume,it,.04),s.gain.setTargetAtTime(B.view===1||B.surface?B.spool*.011+Math.max(Math.abs(B.thrust),B.liftPower)*.64:0,it,.15),r.gain.setTargetAtTime((B.surface?.impact?0:B.surface?.32:1)*n.music*(n.caption?.45:1),it,.19),l.pan.setTargetAtTime(st($,-1,1)*.68,it,.06),c.getByteTimeDomainData(b),n.level=b.reduce((W,j)=>W+Math.abs(j-128),0)/2304,Lt()},n}function iM(){gt("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",gt("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+He("orbit.webp")+") center/cover"}function sM(){let n=gt("space"),t;try{t=om(n)}catch(B){return console.error(B),iM()}let{scene:e,camera:i}=t,s=$0(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},a=new Yc(B=>{Ic(a,B)&&s.say(B,!0)});k0();let o=Y0(a,s,r),c=new Ji(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=pl;let l=new ji(10479100,0,2.1,2),h=new ji(16770758,0,4.1,2);e.add(l,h);let f=new Ji(12177385,.82);f.position.set(1,2,5),e.add(f),e.add(new Ss(13162480,5327684,1.34)),o.syncSound();let p=gm(e),u=O0(),d=dm(e),m=bc(e),x=W0(e),g=H0(e,u),y=G0(e,u);d.loaded.catch(B=>{console.error(B);let $=gt("boot");$&&($.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let _=new ee(new vn(1,96,64),new ln({color:0,side:Ue}));_.renderOrder=-100,_.material.colorWrite=!1,e.add(_);let M=new ue,T=new Jt(0),A=!1,v=new Set,E=new Map,w=0,S=0,b=0,C=!1,D=0,I=xm(a,V,()=>N("KeyL")),z=B=>Number(v.has(B)||I.down(B));function L(){I.reset(),P=-1/0,v.clear(),E.clear(),w=S=b=0,document.querySelectorAll(".held").forEach(B=>B.classList.remove("held"))}let P=-1/0,k=!1;function V(){if(!a.surface&&!a.entry)return!1;let B=performance.now();return B-P<=390?(P=-1/0,k?((a.surface||a.entry).hold=null,a.message("Altitude hold off",1.6)):Om(a),!0):(k=(a.surface||a.entry).hold!=null,P=B,!1)}function N(B){if(a.dead){B==="Space"&&o.act("confirm");return}if(B==="Escape"){if(o.collapse(!0))return;o.state.panel?o.close():C?J():o.show("pause");return}if(B==="KeyM"){o.act("sound");return}if(o.state.panel){({KeyG:"map",KeyE:"copilot",KeyP:"pause",Slash:"help"})[B]===o.state.panel&&o.close();return}if(B==="Space"&&!a.aboardWalk&&(a.entry||a.surface&&!a.surface.out)&&V())return!0;if(B==="KeyH"&&J(),B==="KeyV"&&rt(),B==="KeyI"&&o.act("engine"),B==="KeyT"&&o.act("autopilot"),B==="KeyL"&&o.act("gear"),B==="KeyX"&&(a.entry||a.assisting||a.surface&&a.surface.phase!=="landed")){o.act("autopilot");return}if(B==="KeyB"&&(a.entry||a.surface))return;if(B==="KeyX"&&a.offerEntry&&a.inRanger&&!a.aboardWalk){o.act("land");return}if(B==="KeyX"&&a.carrier&&!gt("seatPrompt").hidden){o.act("stand");return}B==="KeyX"&&Array.from(gt("actions").querySelectorAll("button")).find(it=>it.querySelector("kbd")?.textContent==="X")?.click(),B==="KeyQ"&&gt("actions").querySelector('[data-do="scan"]')?.click(),B==="KeyC"&&o.act("view"+(a.view%(a.surface?.out?3:a.surface?6:8)+1));let $={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"copilot",KeyB:"deck",KeyG:"map",Slash:"help"}[B];$&&o.act($)}function J(){o.collapse(),C=!C,gt("hud").hidden=C,gt("showHud").hidden=!C,C&&I.reset()}gt("showHud").onclick=J,r.toggleHud=J,addEventListener("keydown",B=>{B.target.matches("input")&&B.code!=="Escape"||B.altKey||B.ctrlKey||B.metaKey||(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(B.code)&&B.preventDefault(),s.unlock(),o.syncSound(),!B.repeat&&(N(B.code)||o.state.panel||v.add(B.code)))}),addEventListener("keyup",B=>v.delete(B.code)),addEventListener("blur",L),addEventListener("orientationchange",L),document.addEventListener("visibilitychange",()=>{L(),document.hidden?s.pause(!0):s.pause(!1)});for(let B of["pointerdown","pointerup","touchend","click"])addEventListener(B,()=>{s.unlock(),s.initialized||(o.syncSound(),s.initialized=!0)},{capture:!0});function ct(){let[B,$]=E.values();return Math.hypot(B.x-$.x,B.y-$.y)}n.oncontextmenu=B=>B.preventDefault();let _t=null,Gt=$m(a,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:C,panel:o.state.panel,id:o.state.id,humor:o.state.humor,honesty:o.state.honesty}),write:B=>{["economy","adaptive","ultra"].includes(B.profile)&&(r.profile=B.profile,t.profile(B.profile)),B.sense!=null&&(r.sense=B.sense);for(let $ of["volume","music","muted"])B[$]!=null&&(s[$]=B[$]);for(let $ of["id","humor","honesty"])B[$]!=null&&(o.state[$]=B[$]);o.syncSound(),B.hide&&J(),B.panel&&["damage","settings","credits","pause","map","help","copilot","mounts","deck","end"].includes(B.panel)&&o.show(B.panel)}});function rt(){a.view===1&&!a.walk&&(_t={yaw:0,pitch:0})}n.ondblclick=rt,gt("centerHead").onclick=rt,n.onpointerdown=B=>{if(o.state.panel){o.close();return}n.setPointerCapture(B.pointerId),E.set(B.pointerId,{x:B.clientX,y:B.clientY,origin:[B.clientX,B.clientY],look:B.button===2,t:performance.now()}),E.size===2&&(b=ct())},n.onpointermove=B=>{let $=E.get(B.pointerId);if(!$)return;let it=B.clientX-$.x,vt=B.clientY-$.y;if($.x=B.clientX,$.y=B.clientY,a.sol&&a.scope>=0){a.scopeTurn=(a.scopeTurn||0)-it/850;return}if(E.size===1)if(a.view===1&&!a.walk){let ft=.0046*r.sense/100;_t??={yaw:a.yaw,pitch:a.pitch},_t.yaw=st(_t.yaw-it*ft,-2.14,2.14),_t.pitch=st(_t.pitch-vt*ft,-1.23,1.31)}else w+=it,S+=vt},n.onpointerup=B=>{let $=E.get(B.pointerId);if(!$||!a.inRanger||a.view!==1||!a.walk||performance.now()-$.t>290)return;let it=new Ca;it.setFromCamera(new Vt($.x/innerWidth*2-1,-$.y/innerHeight*2+1),i),it.intersectObject(g.bot,!0).length&&o.act("copilot")},n.onlostpointercapture=B=>{E.delete(B.pointerId),E.size<2&&(b=0)};function q(B){let $=I.axes(),it=z("KeyW")-z("KeyS"),vt=z("KeyD")-z("KeyA");E.size===2&&!I.enabled.matches&&(it=st((ct()-b)/64,-1,1));let ft=a.walk||a.view===3?1.6:1,U=z("ArrowUp")-z("ArrowDown"),R=z("ArrowLeft")-z("ArrowRight");$&&(it=st(it+$.drive,-1,1),vt=st(vt+$.side,-1,1),U+=$.x,R+=$.y);let W=a.view===1&&!a.walk;if(!W)_t=null;else if(_t){let nt=1-Math.exp(-13*B);a.yaw+=(_t.yaw-a.yaw)*nt,a.pitch+=(_t.pitch-a.pitch)*nt,Math.hypot(a.yaw-_t.yaw,a.pitch-_t.pitch)<15e-5&&(a.yaw=_t.yaw,a.pitch=_t.pitch,_t=null)}if(E.size===1&&!a.walk&&a.view!==3&&!W){let nt=E.values().next().value,K=r.sense*.01;nt.origin||(nt.origin=[nt.x,nt.y]),U-=st((nt.y-nt.origin[1])*K/72,-1,1),R-=st((nt.x-nt.origin[0])*K/72,-1,1)}if((W||a.walk||a.view===3)&&(w||S)){let nt=.0038*r.sense/100;if((a.surface||a.entry)&&a.view===3){let K=a.surface||a;K.orbitYaw-=w*nt,K.orbitPitch=st(K.orbitPitch+S*nt,-1.25,1.35)}else a.walk?(a.yaw-=w*nt,a.pitch=st(a.pitch-S*nt,-1.23,1.23)):a.freeQ.multiply(Ze(-S*nt,-w*nt,0))}w=S=0;let j=(a.surface&&!a.surface.out||a.entry||a.liftAxis)&&!a.walk&&!a.aboardWalk;return{vtol:!!j&&!!z("Space"),precision:z("KeyZ")||$?.precision,strafe:st(z("KeyK")-z("KeyJ")+($?.strafe||0),-1,1),lift:st(z("KeyU")-z("KeyN")+($?.lift||0),-1,1),x:st(U,-1,1)*ft,y:st(R,-1,1)*ft,z:a.view===3?0:-vt,drive:it,boost:z("ShiftLeft")||z("ShiftRight"),brake:z(j?"KeyB":"Space"),side:vt}}let Q=Ym(),ot=-.058,dt,xt=!1;function $t(B){dt??=s0(t,d,g,Q),dt.prepare(B)}function Bt(B){if(a.surface){d.ready()&&gt("boot")&&gt("boot").remove(),t.surfaceSize(!0),xt||($t(a.surface.id),xt=!0,t.suspend(),y.release(a),e.remove(m),m.traverse(yt=>{yt.geometry?.dispose(),yt.isSprite&&yt.material.dispose()}),m=null),!m&&a.surface.phase==="up"&&a.surface.h>600&&(m=bc(e)),(a.view===1||a.surface.out)&&u.update(a),dt(a,s,B),mf(a,i,s);return}xt&&(xt=!1,t.surfaceSize(!1),dt.release()),m||(m=bc(e)),a.entry&&!a.entry.departing&&a.entry.alt<5100?$t(a.entry.id):dt&&(!a.entry||a.entry.alt>6800)&&dt.release();let $=1+Math.pow(a.fall/8,2.4)*7,it=1/Math.sqrt($);m.scale.set(it,it,$),d.ship.scale.set(it,it,$),m.userData.actuate(a),d.ship.position.copy(a.pos).multiplyScalar(Yt),d.ship.quaternion.copy(a.q),d.ship.visible=a.view!==1,m.visible=(a.sol===a.stationSol||a.carrier)&&!(a.view===1&&a.linked),m.position.copy(a.body[1]).multiplyScalar(Yt),m.quaternion.copy(a.stationQ),(a.carrier||a.docked)&&(a.carrier&&m.position.copy(a.pos).multiplyScalar(Yt),d.ship.position.copy(m.position).add(Z(0,0,15*$).applyQuaternion(a.mount)),d.ship.quaternion.copy(a.stationQ).multiply(Ze(0,Math.PI,0))),g.update(a,s,B);let vt=a.view===3;vt&&a.fromCam&&(!a.surface&&!a.entry?(a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)):a.freeMoved=!0,a.fromCam=!1),i.quaternion.copy(a.q);let ft=Math.max(1,.74/i.aspect);if((!a.carrier||a.view!==2)&&(A=!1),a.view===8)Xm(i,d.ship);else if(a.view===7)qm(i,a,m,d.ship);else if(a.view>=4)Lc(i,a,a.carrier?m:d.ship);else if(a.view===2){let yt=(I.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(a.t*.5)*.077-3.1*a.liftPower;if(a.carrier){A||(M.copy(a.q),A=!0);let Et=Z(0,0,-1).applyQuaternion(M),lt=Z(0,0,-1).applyQuaternion(a.q);M.premultiply(new ue().setFromUnitVectors(Et,lt)).normalize(),i.quaternion.copy(M).multiply(Ze(-.18-.08*a.fall,.51+.081*a.fall,0)),i.position.copy(Z(0,0,(106+a.fall*6)*ft).applyQuaternion(i.quaternion)).add(m.position)}else if(a.fall)i.quaternion.multiply(Ze(-.11-.032*a.fall,.14+.102*a.fall,0)),i.position.copy(Z(0,0,(34+a.fall*8)*ft).applyQuaternion(i.quaternion)).add(d.ship.position);else{let Et=Z(0,0,-1).applyQuaternion(a.q).dot(a.dockAxis),St=(!a.entry&&!a.manualEntry&&a.sol===a.stationSol?a.auto?.legs?It.smoothstep(190-a.range,0,70):It.smoothstep(125-a.range,0,52):0)*(a.auto?.legs||a.docked?1:It.smoothstep(Et,-.6,.7)),Xt=It.smoothstep(54-a.range,0,37)*St;if(i.quaternion.slerp(a.mount,St),i.position.copy(Z(0,yt*ft,31.2).applyQuaternion(i.quaternion)).add(d.ship.position),Xt){let kt=It.smoothstep(18-a.range,0,2.4)*(a.docked?1-It.smoothstep(a.t-a.securedAt,1,7):1);i.quaternion.multiply(Ze(-.18*Xt,(-1.03-.36*kt)*Xt,0)),i.position.copy(Z(0,yt*ft*(1-Xt),(31.2-26.2*kt)*ft).applyQuaternion(i.quaternion)).add(d.ship.position).addScaledVector(a.dockAxis,-(6+2.98*kt)*Xt)}}}else if(vt&&a.entry){let yt=Z(0,0,26).applyEuler(new le(-a.orbitPitch,a.orbitYaw,0,"YXZ")).applyQuaternion(a.q);i.position.copy(d.ship.position).add(yt),i.quaternion.setFromRotationMatrix(new Wt().lookAt(yt,Z(),Z(0,1,0).applyQuaternion(a.q))),a.freePos.copy(i.position),a.freeQ.copy(i.quaternion)}else if(vt){i.position.copy(a.freePos),i.quaternion.copy(a.freeQ);let yt=i.position.clone().sub(d.ship.position);a.freeMoved===!1||yt.length()<9.2&&i.position.copy(d.ship.position).add(yt.setLength(9.2));let Et=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());m.visible&&Math.abs(Et.z)<7&&Math.hypot(Et.x,Et.y)<35&&(Et.z=Math.sign(Et.z||1)*7,i.position.copy(m.position).add(Et.applyQuaternion(m.quaternion)))}else{let yt=a.inRanger?d.ship:m;if(i.quaternion.copy(yt.quaternion),g.eye(i.position,a),i.position.y+=Fu(a.inRanger),a.linked&&a.walk){let Et=a.inRanger?15-a.walkPos.z:a.walkPos.z,lt=It.smoothstep(Et,1.81,3.07)*(1-It.smoothstep(Et,6.81,8.19));i.position.y=It.lerp(i.position.y,0,lt)}i.position.applyQuaternion(yt.quaternion).add(yt.position),i.quaternion.multiply(Ze(a.walk?a.pitch:a.pitch-.052,a.yaw,0))}let U=a.view===1;c.castShadow=r.profile==="ultra"||U&&!t.slow&&r.profile!=="economy";let R=U?3.86:a.carrier?40:12,W=r.profile==="ultra"?2048:1024;if(t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==W&&(c.shadow.mapSize.set(W,W),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==R&&(Object.assign(c.shadow.camera,{left:-R,right:R,top:R,bottom:-R,far:R*5+10}),c.shadow.camera.updateProjectionMatrix()),c.target.position.copy(U?i.position:a.carrier?m.position:d.ship.position),c.position.copy(c.target.position).addScaledVector(Z(-4.3,5.6,-8.1),U?1:R*.2),c.intensity=U?3.14:4.7,l.intensity=U?.084:0,h.intensity=U?.78:a.view===8?3.7:0,a.view===8&&h.position.copy(i.position).add(Z(-1.6,2,-1.7).applyQuaternion(d.ship.quaternion)),U&&(l.position.copy(Z(a.inRanger?-.86:0,1.083+Fu(a.inRanger),a.inRanger?-.326:-27.38).applyQuaternion(a.inRanger?d.ship.quaternion:m.quaternion)).add(a.inRanger?d.ship.position:m.position),h.position.copy(i.position).add(Z(.29,.674,.25).applyQuaternion(a.q))),a.entry){let yt=a.entry.heat;i.rotateX(.007*Math.sin(a.t*18)*yt),i.rotateZ(.012*Math.cos(a.t*15)*yt)}i.updateMatrixWorld(),ot+=(-.057+a.omega.y*.44-ot)*(1-Math.exp(-B*3.1));let j=a.docked||a.carrier?0:It.smoothstep(a.range,50,100);a.view>=4?d.body.rotation.set(0,0,0):d.body.rotation.set(j*(-.023+a.omega.x*.22),0,j*ot),d.update(a.t,wc(a),a.carrier||a.docked||a.seal||a.fall||a.eva?null:a.omega,1,null,null,a.translation,a.carrier||a.docked||a.seal?0:a.range-15,a.liftPower,a.precision),U&&u.update(a),y(a),p(a,d.ship,m,i,d.ready());let[nt,K,Ht,mt]=a.sky(i.quaternion,vt?a.freePos.clone().divideScalar(Yt):a.pos);x(a,i),Q(e,i,a),a.sol&&(nt=110,mt.copy(i.quaternion),a.scope>=0&&(d.ship.visible=!1,m.visible=!1)),_.visible=!a.sol&&!a.fall,_.material.colorWrite=a.r<ke(a.spin)+.36,_.scale.setScalar(Yt*ke(a.spin)),a.fall?(m.visible=a.carrier,c.intensity*=Math.exp(-a.fall*.25),e.background=T,t.renderer.setRenderTarget(null),t.renderer.clear(),t.renderer.render(e,i),e.background=null):t.render(a.t,nt,K,Ht,mt,a.sol?1:It.smoothstep(nt-ke(K),0,1.5),!1,a.sol),n.style.opacity=String(1-It.smoothstep(a.fall,5.6,8));for(let yt of n.parentNode.querySelectorAll("canvas[data-ready]"))yt!==n&&(yt.style.visibility=a.fall?"hidden":"");mf(a,i,s),d.ready()&&t.ready()&&gt("boot")&&gt("boot").remove()}let O=0,qt=.017,Pt=0,Lt=.95;function wt(B){let $=O?(B-O)/1e3:0,it=Math.min(.4,$);O=B,I.sync();let vt=!!gt("boot")||o.state.panel&&o.state.panel!=="location";if(vt)L(),o.poll(),gt("boot")&&(O=0);else{let ft=q(it),U=(ft.x||ft.y||ft.z||ft.drive||ft.brake||ft.lift||ft.strafe)&&!a.walk&&!a.aboardWalk&&a.view!==3;if(a.auto&&!U){let j=a.auto.type==="dive"?1:a.warp;(a.auto.curve||a.auto.legs||a.auto.type==="tour")&&$>it&&a.sleep(($-it)*j),ft.crewRate=1/j,it*=j}let R=Math.ceil(it*60),W=a.walk;for(let j=0;j<R;j++)a.step(it/R,ft),W&&!a.walk&&(W=!1,L(),ft={crewRate:ft.crewRate});R&&I.consume(),a.dead&&o.state.panel!=="end"&&o.show("end")}it=Math.min(.4,$),Gt(),s.update(a,a.walk?Math.sin(a.yaw)*.4:0),(!vt||r.refresh||gt("boot"))&&(Bt(it),r.refresh=!1),!vt&&!t.slow&&(qt+=.06*(it-qt),B-Pt>1600&&(Pt=B,Lt=st(Lt+(qt>.025?-.09:qt<.018?.06:0),.48,1),t.quality(Lt))),requestAnimationFrame(wt)}document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",B=>{B.preventDefault(),o.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(wt)}sM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
