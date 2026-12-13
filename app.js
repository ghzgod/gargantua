(()=>{var bt={version:"5.51",time:1797139194593};var hp=0,wu=1,up=2;var Su=1,Wl=2,vi=3,Oi=0,je=1,Ve=2,qi=0,Ps=1,Vs=2,Tu=3,Au=4,dp=5,ls=100,fp=101,pp=102,mp=103,gp=104,xp=200,yp=201,vp=202,_p=203,yl=204,vl=205,bp=206,Mp=207,wp=208,Sp=209,Tp=210,Ap=211,Ep=212,Rp=213,Cp=214,ql=0,Xl=1,Yl=2,ks=3,Zl=4,$l=5,jl=6,Ql=7,Eu=0,Ip=1,Pp=2,Xi=0,kp=1,Lp=2,Dp=3,Kl=4,Fp=5,Up=6,zp=7,fu="attached",Np="detached",Ru=300,Gs=301,Hs=302,Jl=303,tc=304,ia=306,nn=1e3,as=1001,_l=1002,Cn=1003,Bp=1004;var sa=1005;var Ye=1006,ec=1007;var _i=1008;var ci=1009,Cu=1010,Iu=1011,Jr=1012,nc=1013,ms=1014,Qn=1015,gs=1016,ic=1017,sc=1018,to=1020,Pu=35902,ku=35899,Lu=1021,Du=1022,Tn=1023,Or=1026,eo=1027,bi=1028,rc=1029,Ws=1030,oc=1031;var ac=1033,ra=33776,oa=33777,aa=33778,la=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,xc=37810,yc=37811,vc=37812,_c=37813,bc=37814,Mc=37815,wc=37816,Sc=37817,Tc=37818,Ac=37819,Ec=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,kc=36283,Lc=36284,Dc=36285,Fc=36286;var Bo=2300,bl=2301,gl=2302,pu=2400,mu=2401,gu=2402;var Op=3200,Vp=3201;var Fu=0,Gp=1,Yi="",Oe="srgb",Vi="srgb-linear",Oo="linear",Ee="srgb";var Is=7680;var xu=519,Hp=512,Wp=513,qp=514,Uu=515,Xp=516,Yp=517,Zp=518,$p=519,Ml=35044,zu=35048;var ca="300 es",li=2e3,Vo=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,zo=Math.PI/180,Vr=180/Math.PI;function gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Nu(n,t){return(n%t+t)%t}function Dx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fx(n,t,e){return n!==t?(e-n)/(t-n):0}function No(n,t,e){return(1-e)*n+e*t}function Ux(n,t,e,i){return No(n,t,1-Math.exp(-e*i))}function zx(n,t=1){return t-Math.abs(Nu(n,t*2)-t)}function Nx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Bx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ox(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vx(n,t){return n+Math.random()*(t-n)}function Gx(n){return n*(.5-Math.random())}function Hx(n){n!==void 0&&(Cf=n);let t=Cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wx(n){return n*zo}function qx(n){return n*Vr}function Xx(n){return(n&n-1)===0&&n!==0}function Yx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $x(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:zo,RAD2DEG:Vr,generateUUID:gi,clamp:le,euclideanModulo:Nu,mapLinear:Dx,inverseLerp:Fx,lerp:No,damp:Ux,pingpong:zx,smoothstep:Nx,smootherstep:Bx,randInt:Ox,randFloat:Vx,randFloatSpread:Gx,seededRandom:Hx,degToRad:Wx,radToDeg:qx,isPowerOfTwo:Xx,ceilPowerOfTwo:Yx,floorPowerOfTwo:Zx,setQuaternionFromProperEuler:$x,normalize:Ae,denormalize:ai},Zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==p){let x=1-a,g=c*f+l*d+h*p+u*m,v=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let b=Math.sqrt(S),_=Math.atan2(b,g*v);x=Math.sin(x*_)/b,a=Math.sin(a*_)/b}let w=a*v;if(c=c*x+f*w,l=l*x+d*w,h=h*x+p*w,u=u*x+m*w,x===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new H,If=new se,ne=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=s[0],x=s[3],g=s[6],v=s[1],S=s[4],w=s[7],b=s[2],_=s[5],y=s[8];return r[0]=o*m+a*v+c*b,r[3]=o*x+a*S+c*_,r[6]=o*g+a*w+c*y,r[1]=l*m+h*v+u*b,r[4]=l*x+h*S+u*_,r[7]=l*g+h*w+u*y,r[2]=f*m+d*v+p*b,r[5]=f*x+d*S+p*_,r[8]=f*g+d*w+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=f*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new ne;function Bu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){let n=Gr("canvas");return n.style.display="block",n}var Pf={};function Hr(n){n in Pf||(Pf[n]=!0,console.warn(n))}function Qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var kf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jx(){let n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:kf,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:kf,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var Me=jx();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{br===void 0&&(br=Gr("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qx=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kx=0,Vh=new H,mn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=as,s=as,r=Ye,o=_i,a=Tn,c=ci,l=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=gi(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ru;mn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,w=(d+1)/2,b=(g+1)/2,_=(h+f)/4,y=(u+m)/4,E=(p+x)/4;return S>w&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=y/i):w>b?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=_/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=y/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new mn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),qa.subVectors(this.max,Eo),Mr.subVectors(t.a,Eo),wr.subVectors(t.b,Eo),Sr.subVectors(t.c,Eo),es.subVectors(wr,Mr),ns.subVectors(Sr,wr),As.subVectors(Mr,Sr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-As.z,As.y,es.z,0,-es.x,ns.z,0,-ns.x,As.z,0,-As.x,-es.y,es.x,0,-ns.y,ns.x,0,-As.y,As.x,0];return!Gh(e,Mr,wr,Sr,qa)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,Mr,wr,Sr,qa))?!1:(Xa.crossVectors(es,ns),e=[Xa.x,Xa.y,Xa.z],Gh(e,Mr,wr,Sr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new H,new H,new H,new H,new H,new H,new H,new H],si=new H,Wa=new zn,Mr=new H,wr=new H,Sr=new H,es=new H,ns=new H,As=new H,Eo=new H,qa=new H,Xa=new H,Es=new H;function Gh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Jx=new zn,Ro=new H,Hh=new H,Nn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ro.subVectors(t,this.center);let e=Ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ro.copy(t.center).add(Hh)),this.expandByPoint(Ro.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Di=new H,Wh=new H,Ya=new H,is=new H,qh=new H,Za=new H,Xh=new H,Ls=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),a=is.dot(this.direction),c=-is.dot(Ya),l=is.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(Ya,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){qh.subVectors(e,t),Za.subVectors(i,t),Xh.crossVectors(qh,Za);let o=this.direction.dot(Xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let c=a*this.direction.dot(Za.crossVectors(is,Za));if(c<0)return null;let l=a*this.direction.dot(qh.cross(is));if(l<0||c+l>o)return null;let h=-a*is.dot(Xh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t1,t,e1)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ss.crossVectors(i,Fn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ss.crossVectors(i,Fn)),ss.normalize(),$a.crossVectors(Fn,ss),s[0]=ss.x,s[4]=$a.x,s[8]=Fn.x,s[1]=ss.y,s[5]=$a.y,s[9]=Fn.y,s[2]=ss.z,s[6]=$a.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],x=i[10],g=i[14],v=i[3],S=i[7],w=i[11],b=i[15],_=s[0],y=s[4],E=s[8],A=s[12],M=s[1],T=s[5],C=s[9],k=s[13],R=s[2],F=s[6],L=s[10],I=s[14],U=s[3],G=s[7],z=s[11],$=s[15];return r[0]=o*_+a*M+c*R+l*U,r[4]=o*y+a*T+c*F+l*G,r[8]=o*E+a*C+c*L+l*z,r[12]=o*A+a*k+c*I+l*$,r[1]=h*_+u*M+f*R+d*U,r[5]=h*y+u*T+f*F+d*G,r[9]=h*E+u*C+f*L+d*z,r[13]=h*A+u*k+f*I+d*$,r[2]=p*_+m*M+x*R+g*U,r[6]=p*y+m*T+x*F+g*G,r[10]=p*E+m*C+x*L+g*z,r[14]=p*A+m*k+x*I+g*$,r[3]=v*_+S*M+w*R+b*U,r[7]=v*y+S*T+w*F+b*G,r[11]=v*E+S*C+w*L+b*z,r[15]=v*A+S*k+w*I+b*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15];return p*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+m*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+x*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+g*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],v=u*x*l-m*f*l+m*c*d-a*x*d-u*c*g+a*f*g,S=p*f*l-h*x*l-p*c*d+o*x*d+h*c*g-o*f*g,w=h*m*l-p*u*l+p*a*d-o*m*d-h*a*g+o*u*g,b=p*u*c-h*m*c-p*a*f+o*m*f+h*a*x-o*u*x,_=e*v+i*S+s*w+r*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=v*y,t[1]=(m*f*r-u*x*r-m*s*d+i*x*d+u*s*g-i*f*g)*y,t[2]=(a*x*r-m*c*r+m*s*l-i*x*l-a*s*g+i*c*g)*y,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*y,t[4]=S*y,t[5]=(h*x*r-p*f*r+p*s*d-e*x*d-h*s*g+e*f*g)*y,t[6]=(p*c*r-o*x*r-p*s*l+e*x*l+o*s*g-e*c*g)*y,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*y,t[8]=w*y,t[9]=(p*u*r-h*m*r-p*i*d+e*m*d+h*i*g-e*u*g)*y,t[10]=(o*m*r-p*a*r+p*i*l-e*m*l-o*i*g+e*a*g)*y,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*y,t[12]=b*y,t[13]=(h*m*s-p*u*s+p*i*f-e*m*f-h*i*x+e*u*x)*y,t[14]=(p*a*s-o*m*s-p*i*c+e*m*c+o*i*x-e*a*x)*y,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,m=o*h,x=o*u,g=a*u,v=c*l,S=c*h,w=c*u,b=i.x,_=i.y,y=i.z;return s[0]=(1-(m+g))*b,s[1]=(d+w)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-w)*_,s[5]=(1-(f+g))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(p+S)*y,s[9]=(x-v)*y,s[10]=(1-(f+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=li,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===li)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Vo)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=li,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===li)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Vo)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tr=new H,ri=new Xt,t1=new H(0,0,0),e1=new H(1,1,1),ss=new H,$a=new H,Fn=new H,Df=new Xt,Ff=new se,ce=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ce.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n1=0,Uf=new H,Ar=new se,Fi=new Xt,ja=new H,Co=new H,i1=new H,s1=new se,zf=new H(1,0,0),Nf=new H(0,1,0),Bf=new H(0,0,1),Of={type:"added"},r1={type:"removed"},Er={type:"childadded",child:null},Yh={type:"childremoved",child:null},$e=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new ce,i=new se,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ne}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Co,ja,this.up):Fi.lookAt(ja,Co,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r1),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,i1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,s1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};$e.DEFAULT_UP=new H(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new H,Ui=new H,Zh=new H,zi=new H,Rr=new H,Cr=new H,Vf=new H,$h=new H,jh=new H,Qh=new H,Kh=new me,Jh=new me,tu=new me,Ni=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),Ui.subVectors(i,e),Zh.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Ui),c=oi.dot(Zh),l=Ui.dot(Ui),h=Ui.dot(Zh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kh.setScalar(0),Jh.setScalar(0),tu.setScalar(0),Kh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,i),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),Ui.subVectors(t,e),oi.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),oi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,i),Cr.subVectors(r,i),$h.subVectors(t,i);let c=Rr.dot($h),l=Cr.dot($h);if(c<=0&&l<=0)return e.copy(i);jh.subVectors(t,s);let h=Rr.dot(jh),u=Cr.dot(jh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Rr,o);Qh.subVectors(t,r);let d=Rr.dot(Qh),p=Cr.dot(Qh);if(p>=0&&d<=p)return e.copy(r);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Cr,a);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Vf.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Vf,a);let g=1/(x+m+f);return o=m*g,a=f*g,e.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function eu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Nu(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=eu(o,r,t+1/3),this.g=eu(o,r,t),this.b=eu(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Me.workingToColorSpace(fn.copy(this),t),Math.round(le(fn.r*255,0,255))*65536+Math.round(le(fn.g*255,0,255))*256+Math.round(le(fn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Oe){Me.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Qa);let i=No(rs.h,Qa.h,e),s=No(rs.s,Qa.s,e),r=No(rs.l,Qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Wt;Wt.NAMES=Kp;var o1=0,xi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Ps,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=vl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},un=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ce,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new H,Ka=new Zt,a1=0,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ml,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}};var Ds=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ho=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},l1=0,$n=new Xt,nu=new $e,Ir=new H,Un=new zn,Io=new zn,ln=new H,Se=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Ho:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Un.min,Io.min),Un.expandByPoint(ln),ln.addVectors(Un.max,Io.max),Un.expandByPoint(ln)):(Un.expandByPoint(Io.min),Un.expandByPoint(Io.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(t,l),ln.add(Ir)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new H,c[E]=new H;let l=new H,h=new H,u=new H,f=new Zt,d=new Zt,p=new Zt,m=new H,x=new H;function g(E,A,M){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(T),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(T),a[E].add(m),a[A].add(m),a[M].add(m),c[E].add(x),c[A].add(x),c[M].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,A=v.length;E<A;++E){let M=v[E],T=M.start,C=M.count;for(let k=T,R=T+C;k<R;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new H,w=new H,b=new H,_=new H;function y(E){b.fromBufferAttribute(s,E),_.copy(b);let A=a[E];S.copy(A),S.sub(b.multiplyScalar(b.dot(A))).normalize(),w.crossVectors(_,A);let T=w.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,T)}for(let E=0,A=v.length;E<A;++E){let M=v[E],T=M.start,C=M.count;for(let k=T,R=T+C;k<R;k+=3)y(t.getX(k+0)),y(t.getX(k+1)),y(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new Xt,Rs=new Ls,Ja=new Nn,Hf=new H,tl=new H,el=new H,nl=new H,iu=new H,il=new H,Wf=new H,sl=new H,te=class extends $e{constructor(t=new Se,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(iu.fromBufferAttribute(u,t),o?il.addScaledVector(iu,h):il.addScaledVector(iu.sub(e),h))}e.add(il)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(Ja.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ja,Hf)===null||Rs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=v,b=S;w<b;w+=3){let _=a.getX(w),y=a.getX(w+1),E=a.getX(w+2);s=rl(this,g,t,i,l,h,u,_,y,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let v=a.getX(x),S=a.getX(x+1),w=a.getX(x+2);s=rl(this,o,t,i,l,h,u,v,S,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let w=v,b=S;w<b;w+=3){let _=w,y=w+1,E=w+2;s=rl(this,g,t,i,l,h,u,_,y,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let v=x,S=x+1,w=x+2;s=rl(this,o,t,i,l,h,u,v,S,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function c1(n,t,e,i,s,r,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;sl.copy(a),sl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(sl);return l<e.near||l>e.far?null:{distance:l,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,tl),n.getVertexPosition(c,el),n.getVertexPosition(l,nl);let h=c1(n,t,e,i,tl,el,nl,Wf);if(h){let u=new H;Ni.getBarycoord(Wf,tl,el,nl,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,c,l,u,new Zt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,c,l,u,new Zt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};Ni.getNormal(tl,el,nl,f.normal),h.face=f,h.barycoord=u}return h}var gn=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function p(m,x,g,v,S,w,b,_,y,E,A){let M=w/y,T=b/E,C=w/2,k=b/2,R=_/2,F=y+1,L=E+1,I=0,U=0,G=new H;for(let z=0;z<L;z++){let $=z*T-k;for(let ct=0;ct<F;ct++){let Mt=ct*M-C;G[m]=Mt*v,G[x]=$*S,G[g]=R,l.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[g]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/y),u.push(1-z/E),I+=1}}for(let z=0;z<E;z++)for(let $=0;$<y;$++){let ct=f+$+F*z,Mt=f+$+F*(z+1),Gt=f+($+1)+F*(z+1),st=f+($+1)+F*z;c.push(ct,Mt,st),c.push(Mt,Gt,st),U+=6}a.addGroup(d,U,A),d+=U,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let s in i)t[s]=i[s]}return t}function h1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Jp={clone:qs,merge:vn},u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=h1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new H,qf=new Zt,Xf=new Zt,hn=class extends Wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Xf),e.subVectors(Xf,qf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,kr=1,Al=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Pr,kr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Pr,kr,t,e);r.layers=this.layers,this.add(r);let o=new hn(Pr,kr,t,e);o.layers=this.layers,this.add(o);let a=new hn(Pr,kr,t,e);a.layers=this.layers,this.add(a);let c=new hn(Pr,kr,t,e);c.layers=this.layers,this.add(c);let l=new hn(Pr,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qo=class extends mn{constructor(t=[],e=Gs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:qi});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ye),new Al(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pn=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Hi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ce,this.environmentIntensity=1,this.environmentRotation=new ce,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new H,cs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,Po=new H,Dr=new H,Fr=new H,Ur=new Zt,ko=new Zt,tm=new Xt,ol=new H,Lo=new H,al=new H,Yf=new Zt,su=new Zt,Zf=new Zt,Xo=class extends $e{constructor(t=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fs(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new cs(i,3,0,!1)),Lr.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new Zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),tm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Fr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ll(ol.set(-.5,-.5,0),Fr,o,Dr,s,r),ll(Lo.set(.5,-.5,0),Fr,o,Dr,s,r),ll(al.set(.5,.5,0),Fr,o,Dr,s,r),Yf.set(0,0),su.set(1,0),Zf.set(1,1);let a=t.ray.intersectTriangle(ol,Lo,al,!1,Po);if(a===null&&(ll(Lo.set(-.5,.5,0),Fr,o,Dr,s,r),su.set(0,1),a=t.ray.intersectTriangle(ol,al,Lo,!1,Po),a===null))return;let c=t.ray.origin.distanceTo(Po);c<t.near||c>t.far||e.push({distance:c,point:Po.clone(),uv:Ni.getInterpolation(Po,ol,Lo,al,Yf,su,Zf,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ll(n,t,e,i,s,r){Ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ko.x=r*Ur.x-s*Ur.y,ko.y=s*Ur.x+r*Ur.y):ko.copy(Ur),n.copy(t),n.x+=ko.x,n.y+=ko.y,n.applyMatrix4(tm)}var $f=new H,jf=new me,Qf=new me,p1=new H,Kf=new Xt,cl=new H,ru=new Nn,Jf=new Xt,ou=new Ls,Yo=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,cl),this.boundingSphere.expandByPoint(cl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(s),t.ray.intersectsSphere(ru)!==!1&&(Jf.copy(s).invert(),ou.copy(t.ray).applyMatrix4(Jf),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ou)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;jf.fromBufferAttribute(s.attributes.skinIndex,t),Qf.fromBufferAttribute(s.attributes.skinWeight,t),$f.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=jf.getComponent(r);Kf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(p1.copy($f).applyMatrix4(Kf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends mn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Cn,h=Cn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new Xt,m1=new Xt,Zo=class n{constructor(t=[],e=[]){this.uuid=gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Xt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:m1;tp.multiplyMatrices(a,e[r]),tp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new xn(e,t,t,Tn,Qn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},$r=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Xt,ep=new Xt,hl=[],np=new zn,g1=new Xt,Do=new te,Fo=new Nn,Us=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),np.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Fo.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),ep.multiplyMatrices(i,zr),Do.matrixWorld=ep,Do.raycast(t,hl);for(let o=0,a=hl.length;o<a;o++){let c=hl[o];c.instanceId=r,c.object=this,e.push(c)}hl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,bi,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new H,x1=new H,y1=new ne,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(x1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||y1.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Nn,v1=new Zt(.5,.5),ul=new H,jr=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],m=r[9],x=r[10],g=r[11],v=r[12],S=r[13],w=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-p,b-v).normalize(),s[1].setComponents(l+o,d+h,g+p,b+v).normalize(),s[2].setComponents(l+a,d+u,g+m,b+S).normalize(),s[3].setComponents(l-a,d-u,g-m,b-S).normalize(),i)s[4].setComponents(c,f,x,w).normalize(),s[5].setComponents(l-c,d-f,g-x,b-w).normalize();else if(s[4].setComponents(l-c,d-f,g-x,b-w).normalize(),e===li)s[5].setComponents(l+c,d+f,g+x,b+w).normalize();else if(e===Vo)s[5].setComponents(c,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=v1.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rl=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ip=new Xt,yu=new Ls,dl=new Nn,fl=new H,hs=class extends $e{constructor(t=new Se,e=new Rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;ip.copy(s).invert(),yu.copy(t.ray).applyMatrix4(ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,m=d;p<m;p++){let x=l.getX(p);fl.fromBufferAttribute(u,x),sp(fl,x,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,m=d;p<m;p++)fl.fromBufferAttribute(u,p),sp(fl,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sp(n,t,e,i,s,r,o){let a=yu.distanceSqToPoint(n);if(a<e){let c=new H;yu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var In=class extends mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends mn{constructor(t,e,i=ms,s,r,o,a=Cn,c=Cn,l,h=Or,u=1){if(h!==Or&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jo=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Wi=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],x=i/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){let w=new H,b=new H,_=0,y=(e-t)/i;for(let E=0;E<=r;E++){let A=[],M=E/r,T=M*(e-t)+t;for(let C=0;C<=s;C++){let k=C/s,R=k*c+a,F=Math.sin(R),L=Math.cos(R);b.x=T*F,b.y=-M*i+x,b.z=T*L,u.push(b.x,b.y,b.z),w.set(F,y,L).normalize(),f.push(w.x,w.y,w.z),d.push(k,1-M),A.push(p++)}m.push(A)}for(let E=0;E<s;E++)for(let A=0;A<r;A++){let M=m[A][E],T=m[A+1][E],C=m[A+1][E+1],k=m[A][E+1];(t>0||A!==0)&&(h.push(M,T,k),_+=3),(e>0||A!==r-1)&&(h.push(T,C,k),_+=3)}l.addGroup(g,_,0),g+=_}function S(w){let b=p,_=new Zt,y=new H,E=0,A=w===!0?t:e,M=w===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),p++;let T=p;for(let C=0;C<=s;C++){let R=C/s*c+a,F=Math.cos(R),L=Math.sin(R);y.x=A*L,y.y=x*M,y.z=A*F,u.push(y.x,y.y,y.z),f.push(0,M,0),_.x=F*.5+.5,_.y=L*.5*M+.5,d.push(_.x,_.y),p++}for(let C=0;C<s;C++){let k=b+C,R=T+C;w===!0?h.push(R,R+1,k):h.push(R+1,R,k),E+=3}l.addGroup(g,E,w===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cl=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new H,w=new H,b=new H;for(let _=0;_<e.length;_+=3)d(e[_+0],S),d(e[_+1],w),d(e[_+2],b),c(S,w,b,v)}function c(v,S,w,b){let _=b+1,y=[];for(let E=0;E<=_;E++){y[E]=[];let A=v.clone().lerp(w,E/_),M=S.clone().lerp(w,E/_),T=_-E;for(let C=0;C<=T;C++)C===0&&E===_?y[E][C]=A:y[E][C]=A.clone().lerp(M,C/T)}for(let E=0;E<_;E++)for(let A=0;A<2*(_-E)-1;A++){let M=Math.floor(A/2);A%2===0?(f(y[E][M+1]),f(y[E+1][M]),f(y[E][M])):(f(y[E][M+1]),f(y[E+1][M+1]),f(y[E+1][M]))}}function l(v){let S=new H;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(v),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){let v=new H;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let w=x(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(w,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],w=o[v+2],b=o[v+4],_=Math.max(S,w,b),y=Math.min(S,w,b);_>.9&&y<.1&&(S<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let w=v*3;S.x=t[w+0],S.y=t[w+1],S.z=t[w+2]}function p(){let v=new H,S=new H,w=new H,b=new H,_=new Zt,y=new Zt,E=new Zt;for(let A=0,M=0;A<r.length;A+=9,M+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),w.set(r[A+6],r[A+7],r[A+8]),_.set(o[M+0],o[M+1]),y.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),b.copy(v).add(S).add(w).divideScalar(3);let T=x(b);m(_,M+0,v,T),m(y,M+2,S,T),m(E,M+4,w,T)}}function m(v,S,w,b){b<0&&v.x===1&&(o[S]=v.x-1),w.x===0&&w.z===0&&(o[S]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Qo=class n extends Cl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Il=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Zt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,s=[],r=[],o=[],a=new H,c=new Xt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Vu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var pl=new H,lu=new Vu,cu=new Vu,hu=new Vu,zs=class extends Il{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(pl.subVectors(s[0],s[1]).add(s[0]),l=pl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),lu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,m,x),cu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,m,x),hu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,m,x)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),hu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(lu.calc(c),cu.calc(c),hu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var cn=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],m=[],x=[];for(let g=0;g<h;g++){let v=g*f-o;for(let S=0;S<l;S++){let w=S*u-r;p.push(w,-v,0),m.push(0,0,1),x.push(S/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+l*g,w=v+l*(g+1),b=v+1+l*(g+1),_=v+1+l*g;d.push(S,w,_),d.push(w,b,_)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ko=class n extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new H,p=new Zt;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let g=r+x/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let m=0;m<s;m++){let x=m*(i+1);for(let g=0;g<i;g++){let v=g+x,S=v,w=v+i+1,b=v+i+2,_=v+1;a.push(S,w,_),a.push(w,b,_)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yn=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,d=[],p=[],m=[],x=[];for(let g=0;g<=i;g++){let v=[],S=g/i,w=0;g===0&&o===0?w=.5/e:g===i&&c===Math.PI&&(w=-.5/e);for(let b=0;b<=e;b++){let _=b/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(_+w,1-S),v.push(l++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let S=h[g][v+1],w=h[g][v],b=h[g+1][v],_=h[g+1][v+1];(g!==0||o>0)&&d.push(S,w,_),(g!==i-1||c<Math.PI)&&d.push(w,b,_)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jo=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,f=new H;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let m=p/s*r,x=d/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let m=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(m,x,v),o.push(x,g,v)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sn=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ns=class extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Pl=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ml(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:r=t,a=2*e-i;break;case gu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,c=2*i-e;break;case gu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),m=p*p,x=m*p,g=-f*x+2*f*m-f*p,v=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*x+(1.5+d)*m+.5*p,w=d*x-d*m;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[l+b]+S*o[c+b]+w*o[u+b];return r}},Dl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Fl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ml(e,this.TimeBufferType),this.values=ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ml(t.times,Array),values:ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&_1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=bl;var us=class extends Bn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Bo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="color";var zl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="number";var Nl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)se.slerpFlat(r,0,o,l-a,o,l,c);return r}},ta=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Bn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Bo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="vector";var xl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ol=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},em=new Ol,Qr=class{constructor(t){this.manager=t!==void 0?t:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Vl=class extends Qr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=xl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Nr.get(o);u===void 0&&(u=[],Nr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Gr("img");function c(){h(),e&&e(this);let u=Nr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),xl.remove(`image:${t}`);let f=Nr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var yi=class extends Qr{constructor(t){super(t)}load(t,e,i,s){let r=new mn,o=new Vl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Kr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Os=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uu=new Xt,rp=new H,op=new H,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(op),e.updateMatrixWorld(),uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ap=new Xt,Uo=new H,du=new H,vu=class extends Gl{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Uo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Uo),du.copy(i.position),du.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(du),i.updateMatrixWorld(),s.makeTranslation(-Uo.x,-Uo.y,-Uo.z),ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap,i.coordinateSystem,i.reversedDepth)}},fs=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ea=class extends Wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends Gl{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Gu="\\[\\]\\.:\\/",b1=new RegExp("["+Gu+"]","g"),Hu="[^"+Gu+"]",M1="[^"+Gu.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",Hu),S1=/(WCOD+)?/.source.replace("WCOD",M1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),E1=new RegExp("^"+w1+S1+T1+A1+"$"),R1=["material","materials","bones","map"],bu=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(t){let e=E1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=bu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lw=new Float32Array(1);var lp=new Xt,na=class{constructor(t,e,i=0,s=1/0){this.ray=new Ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lp),this}intersectObject(t,e=!0,i=[]){return Mu(t,this,i,e),i.sort(cp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mu(t[s],this,i,e);return i.sort(cp),i}};function cp(n,t){return n.distance-t.distance}function Mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Mu(r[o],t,e,!0)}}function Wu(n,t,e,i){let s=C1(i);switch(e){case Lu:return n*t;case bi:return n*t/s.components*s.byteLength;case rc:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case oc:return n*t*2/s.components*s.byteLength;case Du:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case ac:return n*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(n,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C1(n){switch(n){case ci:case Cu:return{byteLength:1,components:1};case Jr:case Iu:case gs:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case ms:case nc:case Qn:return{byteLength:4,components:1};case Pu:case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function D1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],m=u[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let m=u[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,$1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sy=`#define PI 3.141592653589793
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
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,My=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ky=`PhysicalMaterial material;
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
#endif`,Ly=`struct PhysicalMaterial {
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
}`,Dy=`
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Hv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 diffuse;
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
}`,jv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:F1,alphahash_pars_fragment:U1,alphamap_fragment:z1,alphamap_pars_fragment:N1,alphatest_fragment:B1,alphatest_pars_fragment:O1,aomap_fragment:V1,aomap_pars_fragment:G1,batching_pars_vertex:H1,batching_vertex:W1,begin_vertex:q1,beginnormal_vertex:X1,bsdfs:Y1,iridescence_fragment:Z1,bumpmap_pars_fragment:$1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:Q1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:J1,color_fragment:ty,color_pars_fragment:ey,color_pars_vertex:ny,color_vertex:iy,common:sy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:hy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ey,envmap_vertex:xy,fog_vertex:yy,fog_pars_vertex:vy,fog_fragment:_y,fog_pars_fragment:by,gradientmap_pars_fragment:My,lightmap_pars_fragment:wy,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:Ty,lights_pars_begin:Ay,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Iy,lights_phong_pars_fragment:Py,lights_physical_fragment:ky,lights_physical_pars_fragment:Ly,lights_fragment_begin:Dy,lights_fragment_maps:Fy,lights_fragment_end:Uy,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:Oy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:Hy,map_particle_pars_fragment:Wy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:Yy,morphcolor_vertex:Zy,morphnormal_vertex:$y,morphtarget_pars_vertex:jy,morphtarget_vertex:Qy,normal_fragment_begin:Ky,normal_fragment_maps:Jy,normal_pars_fragment:tv,normal_pars_vertex:ev,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:ov,iridescence_pars_fragment:av,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:dv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:xv,shadowmap_vertex:yv,shadowmask_pars_fragment:vv,skinbase_vertex:_v,skinning_pars_vertex:bv,skinning_vertex:Mv,skinnormal_vertex:wv,specularmap_fragment:Sv,specularmap_pars_fragment:Tv,tonemapping_fragment:Av,tonemapping_pars_fragment:Ev,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Iv,uv_pars_vertex:Pv,uv_vertex:kv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Fv,backgroundCube_vert:Uv,backgroundCube_frag:zv,cube_vert:Nv,cube_frag:Bv,depth_vert:Ov,depth_frag:Vv,distanceRGBA_vert:Gv,distanceRGBA_frag:Hv,equirect_vert:Wv,equirect_frag:qv,linedashed_vert:Xv,linedashed_frag:Yv,meshbasic_vert:Zv,meshbasic_frag:$v,meshlambert_vert:jv,meshlambert_frag:Qv,meshmatcap_vert:Kv,meshmatcap_frag:Jv,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Rt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:vn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:vn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:vn([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:vn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:vn([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:vn([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:vn([Rt.common,Rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:vn([Rt.lights,Rt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Uc={r:0,b:0,g:0},Xs=new ce,p_=new Xt;function m_(n,t,e,i,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function m(S){let w=!1,b=p(S);b===null?g(a,c):b&&b.isColor&&(g(b,1),w=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,w){let b=p(w);b&&(b.isCubeTexture||b.mapping===ia)?(h===void 0&&(h=new te(new gn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:qs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xs.copy(w.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Xs)),h.material.toneMapped=Me.getTransfer(b.colorSpace)!==Ee,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new te(new cn(2,2),new Re({name:"BackgroundMaterial",uniforms:qs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Me.getTransfer(b.colorSpace)!==Ee,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(Uc,Ou(n)),i.buffers.color.setClear(Uc.r,Uc.g,Uc.b,w,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),c=w,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:m,addToRenderList:x,dispose:v}}function g_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,T,C,k,R){let F=!1,L=u(k,C,T);r!==L&&(r=L,l(r.object)),F=d(M,k,C,R),F&&p(M,k,C,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(M,T,C,k),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,T,C){let k=C.wireframe===!0,R=i[M.id];R===void 0&&(R={},i[M.id]=R);let F=R[T.id];F===void 0&&(F={},R[T.id]=F);let L=F[k];return L===void 0&&(L=f(c()),F[k]=L),L}function f(M){let T=[],C=[],k=[];for(let R=0;R<e;R++)T[R]=0,C[R]=0,k[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,T,C,k){let R=r.attributes,F=T.attributes,L=0,I=C.getAttributes();for(let U in I)if(I[U].location>=0){let z=R[U],$=F[U];if($===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),z===void 0||z.attribute!==$||$&&z.data!==$.data)return!0;L++}return r.attributesNum!==L||r.index!==k}function p(M,T,C,k){let R={},F=T.attributes,L=0,I=C.getAttributes();for(let U in I)if(I[U].location>=0){let z=F[U];z===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(z=M.instanceColor));let $={};$.attribute=z,z&&z.data&&($.data=z.data),R[U]=$,L++}r.attributes=R,r.attributesNum=L,r.index=k}function m(){let M=r.newAttributes;for(let T=0,C=M.length;T<C;T++)M[T]=0}function x(M){g(M,0)}function g(M,T){let C=r.newAttributes,k=r.enabledAttributes,R=r.attributeDivisors;C[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),R[M]!==T&&(n.vertexAttribDivisor(M,T),R[M]=T)}function v(){let M=r.newAttributes,T=r.enabledAttributes;for(let C=0,k=T.length;C<k;C++)T[C]!==M[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function S(M,T,C,k,R,F,L){L===!0?n.vertexAttribIPointer(M,T,C,R,F):n.vertexAttribPointer(M,T,C,k,R,F)}function w(M,T,C,k){m();let R=k.attributes,F=C.getAttributes(),L=T.defaultAttributeValues;for(let I in F){let U=F[I];if(U.location>=0){let G=R[I];if(G===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let z=G.normalized,$=G.itemSize,ct=t.get(G);if(ct===void 0)continue;let Mt=ct.buffer,Gt=ct.type,st=ct.bytesPerElement,X=Gt===n.INT||Gt===n.UNSIGNED_INT||G.gpuType===nc;if(G.isInterleavedBufferAttribute){let J=G.data,it=J.stride,ht=G.offset;if(J.isInstancedInterleavedBuffer){for(let ot=0;ot<U.locationSize;ot++)g(U.location+ot,J.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<U.locationSize;ot++)x(U.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let ot=0;ot<U.locationSize;ot++)S(U.location+ot,$/U.locationSize,Gt,z,it*st,(ht+$/U.locationSize*ot)*st,X)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)g(U.location+J,G.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<U.locationSize;J++)x(U.location+J);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let J=0;J<U.locationSize;J++)S(U.location+J,$/U.locationSize,Gt,z,$*st,$/U.locationSize*J*st,X)}}else if(L!==void 0){let z=L[I];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(U.location,z);break;case 3:n.vertexAttrib3fv(U.location,z);break;case 4:n.vertexAttrib4fv(U.location,z);break;default:n.vertexAttrib1fv(U.location,z)}}}}v()}function b(){E();for(let M in i){let T=i[M];for(let C in T){let k=T[C];for(let R in k)h(k[R].object),delete k[R];delete T[C]}delete i[M]}}function _(M){if(i[M.id]===void 0)return;let T=i[M.id];for(let C in T){let k=T[C];for(let R in k)h(k[R].object),delete k[R];delete T[C]}delete i[M.id]}function y(M){for(let T in i){let C=i[T];if(C[M.id]===void 0)continue;let k=C[M.id];for(let R in k)h(k[R].object),delete k[R];delete C[M.id]}}function E(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:x,disableUnusedAttributes:v}}function x_(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m]*f[m];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function y_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Tn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ci&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Qn&&!E)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:b,maxSamples:_}}function v_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let v=r?0:i,S=v*4,w=g.clippingState||null;c.value=w,w=h(p,f,S,d);for(let b=0;b!==S;++b)w[b]=e[b];g.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=c.value,p!==!0||x===null){let g=d+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,w=d;S!==m;++S,w+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function __(n){let t=new WeakMap;function e(o,a){return a===Jl?o.mapping=Gs:a===tc&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jl||a===tc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new El(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var io=4,nm=[.125,.215,.35,.446,.526,.582],$s=20,qu=new ea,im=new Wt,Xu=null,Yu=0,Zu=0,$u=!1,Zs=(1+Math.sqrt(5))/2,no=1/Zs,sm=[new H(-Zs,no,0),new H(Zs,no,0),new H(-no,0,Zs),new H(no,0,Zs),new H(0,Zs,-no),new H(0,Zs,no),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],b_=new H,ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=b_}=r;Xu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xu,Yu,Zu),this._renderer.xr.enabled=$u,t.scissorTest=!1,zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:gs,format:Tn,colorSpace:Vi,depthBuffer:!1},s=rm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=w_(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,qu)}_sceneToCubeUV(t,e,i,s,r){let c=new hn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(im),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let m=new un({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),x=new te(new gn,m),g=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,g=!0):(m.color.copy(im),g=!0);for(let S=0;S<6;S++){let w=S%3;w===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):w===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let b=this._cubeSize;zc(s,w*b,S>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Gs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,qu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sm[(s-r-1)%sm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$s-1),m=r/p,x=isFinite(r)?1+Math.floor(h*m):$s;x>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$s}`);let g=[],v=0;for(let y=0;y<$s;++y){let E=y/m,A=Math.exp(-E*E/2);g.push(A),y===0?v+=A:y<x&&(v+=2*A)}for(let y=0;y<g.length;y++)g[y]=g[y]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-i;let w=this._sizeLods[s],b=3*w*(s>S-io?s-S+io:0),_=4*(this._cubeSize-w);zc(e,b,_,3*w,2*w),c.setRenderTarget(e),c.render(u,qu)}};function M_(n){let t=[],e=[],i=[],s=n,r=n-io+1+nm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-io?c=nm[o-n+io-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,m=3,x=2,g=1,v=new Float32Array(m*p*d),S=new Float32Array(x*p*d),w=new Float32Array(g*p*d);for(let _=0;_<d;_++){let y=_%3*2/3-1,E=_>2?0:-1,A=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];v.set(A,m*p*_),S.set(f,x*p*_);let M=[_,_,_,_,_,_];w.set(M,g*p*_)}let b=new Se;b.setAttribute("position",new De(v,m)),b.setAttribute("uv",new De(S,x)),b.setAttribute("faceIndex",new De(w,g)),t.push(b),s>io&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function rm(n,t,e){let i=new jn(n,t,e);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function w_(n,t,e){let i=new Float32Array($s),s=new H(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rd(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function om(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function am(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function S_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jl||c===tc,h=c===Gs||c===Hs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ro(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ro(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function T_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function A_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,p=u.attributes.position,m=0;if(d!==null){let v=d.array;m=d.version;for(let S=0,w=v.length;S<w;S+=3){let b=v[S+0],_=v[S+1],y=v[S+2];f.push(b,_,_,y,y,b)}}else if(p!==void 0){let v=p.array;m=p.version;for(let S=0,w=v.length/3-1;S<w;S+=3){let b=S+0,_=S+1,y=S+2;f.push(b,_,_,y,y,b)}}else return;let x=new(Bu(f)?Ho:Ds)(f,1);x.version=m;let g=r.get(u);g&&t.remove(g),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function E_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,i,1)}function u(f,d,p,m){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],m[g]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,m,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*m[v];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function R_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function C_(n,t,e){let i=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let w=a.attributes.position.count*S,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*b*4*u),y=new Go(_,w,b,u);y.type=Qn,y.needsUpdate=!0;let E=S*4;for(let M=0;M<u;M++){let T=x[M],C=g[M],k=v[M],R=w*b*4*M;for(let F=0;F<T.count;F++){let L=F*E;d===!0&&(s.fromBufferAttribute(T,F),_[R+L+0]=s.x,_[R+L+1]=s.y,_[R+L+2]=s.z,_[R+L+3]=0),p===!0&&(s.fromBufferAttribute(C,F),_[R+L+4]=s.x,_[R+L+5]=s.y,_[R+L+6]=s.z,_[R+L+7]=0),m===!0&&(s.fromBufferAttribute(k,F),_[R+L+8]=s.x,_[R+L+9]=s.y,_[R+L+10]=s.z,_[R+L+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Zt(w,b)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function I_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Am=new mn,lm=new $o(1,1),Em=new Go,Rm=new Tl,Cm=new qo,cm=[],hm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function oo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cm[s];if(r===void 0&&(r=new Float32Array(s),cm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oc(n,t){let e=hm[t];e===void 0&&(e=new Int32Array(t),hm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function P_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function F_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;fm.set(i),n.uniformMatrix2fv(this.addr,!1,fm),on(e,i)}}function U_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;dm.set(i),n.uniformMatrix3fv(this.addr,!1,dm),on(e,i)}}function z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;um.set(i),n.uniformMatrix4fv(this.addr,!1,um),on(e,i)}}function N_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function G_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function X_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lm.compareFunction=Uu,r=lm):r=Am,e.setTexture2D(t||r,s)}function Y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rm,s)}function Z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cm,s)}function $_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Em,s)}function j_(n){switch(n){case 5126:return P_;case 35664:return k_;case 35665:return L_;case 35666:return D_;case 35674:return F_;case 35675:return U_;case 35676:return z_;case 5124:case 35670:return N_;case 35667:case 35671:return B_;case 35668:case 35672:return O_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return H_;case 36295:return W_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return $_}}function Q_(n,t){n.uniform1fv(this.addr,t)}function K_(n,t){let e=oo(t,this.size,2);n.uniform2fv(this.addr,e)}function J_(n,t){let e=oo(t,this.size,3);n.uniform3fv(this.addr,e)}function tb(n,t){let e=oo(t,this.size,4);n.uniform4fv(this.addr,e)}function eb(n,t){let e=oo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nb(n,t){let e=oo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ib(n,t){let e=oo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sb(n,t){n.uniform1iv(this.addr,t)}function rb(n,t){n.uniform2iv(this.addr,t)}function ob(n,t){n.uniform3iv(this.addr,t)}function ab(n,t){n.uniform4iv(this.addr,t)}function lb(n,t){n.uniform1uiv(this.addr,t)}function cb(n,t){n.uniform2uiv(this.addr,t)}function hb(n,t){n.uniform3uiv(this.addr,t)}function ub(n,t){n.uniform4uiv(this.addr,t)}function db(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Am,r[o])}function fb(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rm,r[o])}function pb(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cm,r[o])}function mb(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Em,r[o])}function gb(n){switch(n){case 5126:return Q_;case 35664:return K_;case 35665:return J_;case 35666:return tb;case 35674:return eb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return sb;case 35667:case 35671:return rb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return lb;case 36294:return cb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}var Qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},Ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gb(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function pm(n,t){n.seq.push(t),n.map[t.id]=t}function xb(n,t,e){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),o=ju.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pm(e,l===void 0?new Qu(a,n,t):new Ku(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ju(a),pm(e,u)),e=u}}}var so=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xb(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function mm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yb=37297,vb=0;function _b(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gm=new ne;function bb(n){Me._getMatrix(gm,Me.workingColorSpace,n);let t=`mat3( ${gm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_b(n.getShaderSource(t),a)}else return r}function Mb(n,t){let e=bb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wb(n,t){let e;switch(t){case kp:e="Linear";break;case Lp:e="Reinhard";break;case Dp:e="Cineon";break;case Kl:e="ACESFilmic";break;case Up:e="AgX";break;case zp:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nc=new H;function Sb(){Me.getLuminanceCoefficients(Nc);let n=Nc.x.toFixed(4),t=Nc.y.toFixed(4),e=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Ab(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Eb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ha(n){return n!==""}function ym(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(n){return n.replace(Rb,Ib)}var Cb=new Map;function Ib(n,t){let e=ae[t];if(e===void 0){let i=Cb.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return td(e)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(n){return n.replace(Pb,kb)}function kb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Lb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Db(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Hs:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ub(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function zb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Lb(e),l=Db(e),h=Fb(e),u=Ub(e),f=zb(e),d=Tb(e),p=Ab(r),m=s.createProgram(),x,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(x=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Xi?wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Mb("linearToOutputTexel",e.outputColorSpace),Sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=td(o),o=ym(o,e),o=vm(o,e),a=td(a),a=ym(a,e),a=vm(a,e),o=_m(o),a=_m(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=v+x+o,w=v+g+a,b=mm(s,s.VERTEX_SHADER,S),_=mm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,_),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(b)||"",R=s.getShaderInfoLog(_)||"",F=C.trim(),L=k.trim(),I=R.trim(),U=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,_);else{let z=xm(s,b,"vertex"),$=xm(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+z+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||I==="")&&(G=!1);G&&(T.diagnostics={runnable:U,programLog:F,vertexShader:{log:L,prefix:x},fragmentShader:{log:I,prefix:g}})}s.deleteShader(b),s.deleteShader(_),E=new so(s,m),A=Eb(s,m)}let E;this.getUniforms=function(){return E===void 0&&y(this),E};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,yb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=_,this}var Bb=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nd(t),e.set(t,i)),i}},nd=class{constructor(t){this.id=Bb++,this.code=t,this.usedTimes=0}};function Ob(n,t,e,i,s,r,o){let a=new qr,c=new ed,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(A){return l.add(A),A===0?"uv":`uv${A}`}function x(A,M,T,C,k){let R=C.fog,F=k.geometry,L=A.isMeshStandardMaterial?C.environment:null,I=(A.isMeshStandardMaterial?e:t).get(A.envMap||L),U=I&&I.mapping===ia?I.image.height:null,G=p[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=z!==void 0?z.length:0,ct=0;F.morphAttributes.position!==void 0&&(ct=1),F.morphAttributes.normal!==void 0&&(ct=2),F.morphAttributes.color!==void 0&&(ct=3);let Mt,Gt,st,X;if(G){let de=Mi[G];Mt=de.vertexShader,Gt=de.fragmentShader}else Mt=A.vertexShader,Gt=A.fragmentShader,c.update(A),st=c.getVertexShaderID(A),X=c.getFragmentShaderID(A);let J=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),ht=k.isInstancedMesh===!0,ot=k.isBatchedMesh===!0,dt=!!A.map,vt=!!A.matcap,B=!!I,Vt=!!A.aoMap,Ct=!!A.lightMap,Ft=!!A.bumpMap,At=!!A.normalMap,Qt=!!A.displacementMap,Lt=!!A.emissiveMap,Ht=!!A.metalnessMap,Ie=!!A.roughnessMap,_e=A.anisotropy>0,N=A.clearcoat>0,P=A.dispersion>0,Y=A.iridescence>0,et=A.sheen>0,gt=A.transmission>0,nt=_e&&!!A.anisotropyMap,Bt=N&&!!A.clearcoatMap,V=N&&!!A.clearcoatNormalMap,rt=N&&!!A.clearcoatRoughnessMap,lt=Y&&!!A.iridescenceMap,Q=Y&&!!A.iridescenceThicknessMap,at=et&&!!A.sheenColorMap,Tt=et&&!!A.sheenRoughnessMap,wt=!!A.specularMap,W=!!A.specularColorMap,ft=!!A.specularIntensityMap,O=gt&&!!A.transmissionMap,ut=gt&&!!A.thicknessMap,yt=!!A.gradientMap,Et=!!A.alphaMap,xt=A.alphaTest>0,pt=!!A.alphaHash,Ut=!!A.extensions,zt=Xi;A.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(zt=n.toneMapping);let ue={shaderID:G,shaderType:A.type,shaderName:A.name,vertexShader:Mt,fragmentShader:Gt,defines:A.defines,customVertexShaderID:st,customFragmentShaderID:X,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:ot,batchingColor:ot&&k._colorsTexture!==null,instancing:ht,instancingColor:ht&&k.instanceColor!==null,instancingMorph:ht&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Vi,alphaToCoverage:!!A.alphaToCoverage,map:dt,matcap:vt,envMap:B,envMapMode:B&&I.mapping,envMapCubeUVHeight:U,aoMap:Vt,lightMap:Ct,bumpMap:Ft,normalMap:At,displacementMap:f&&Qt,emissiveMap:Lt,normalMapObjectSpace:At&&A.normalMapType===Gp,normalMapTangentSpace:At&&A.normalMapType===Fu,metalnessMap:Ht,roughnessMap:Ie,anisotropy:_e,anisotropyMap:nt,clearcoat:N,clearcoatMap:Bt,clearcoatNormalMap:V,clearcoatRoughnessMap:rt,dispersion:P,iridescence:Y,iridescenceMap:lt,iridescenceThicknessMap:Q,sheen:et,sheenColorMap:at,sheenRoughnessMap:Tt,specularMap:wt,specularColorMap:W,specularIntensityMap:ft,transmission:gt,transmissionMap:O,thicknessMap:ut,gradientMap:yt,opaque:A.transparent===!1&&A.blending===Ps&&A.alphaToCoverage===!1,alphaMap:Et,alphaTest:xt,alphaHash:pt,combine:A.combine,mapUv:dt&&m(A.map.channel),aoMapUv:Vt&&m(A.aoMap.channel),lightMapUv:Ct&&m(A.lightMap.channel),bumpMapUv:Ft&&m(A.bumpMap.channel),normalMapUv:At&&m(A.normalMap.channel),displacementMapUv:Qt&&m(A.displacementMap.channel),emissiveMapUv:Lt&&m(A.emissiveMap.channel),metalnessMapUv:Ht&&m(A.metalnessMap.channel),roughnessMapUv:Ie&&m(A.roughnessMap.channel),anisotropyMapUv:nt&&m(A.anisotropyMap.channel),clearcoatMapUv:Bt&&m(A.clearcoatMap.channel),clearcoatNormalMapUv:V&&m(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(A.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&m(A.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&m(A.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(A.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&m(A.sheenRoughnessMap.channel),specularMapUv:wt&&m(A.specularMap.channel),specularColorMapUv:W&&m(A.specularColorMap.channel),specularIntensityMapUv:ft&&m(A.specularIntensityMap.channel),transmissionMapUv:O&&m(A.transmissionMap.channel),thicknessMapUv:ut&&m(A.thicknessMap.channel),alphaMapUv:Et&&m(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(At||_e),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(dt||Et),fog:!!R,useFog:A.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:dt&&A.map.isVideoTexture===!0&&Me.getTransfer(A.map.colorSpace)===Ee,decodeVideoTextureEmissive:Lt&&A.emissiveMap.isVideoTexture===!0&&Me.getTransfer(A.emissiveMap.colorSpace)===Ee,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ve,flipSided:A.side===je,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ut&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&A.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function g(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let T in A.defines)M.push(T),M.push(A.defines[T]);return A.isRawShaderMaterial===!1&&(v(M,A),S(M,A),M.push(n.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function v(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function S(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){let M=p[A.type],T;if(M){let C=Mi[M];T=Jp.clone(C.uniforms)}else T=A.uniforms;return T}function b(A,M){let T;for(let C=0,k=h.length;C<k;C++){let R=h[C];if(R.cacheKey===M){T=R,++T.usedTimes;break}}return T===void 0&&(T=new Nb(n,M,A,r),h.push(T)),T}function _(A){if(--A.usedTimes===0){let M=h.indexOf(A);h[M]=h[h.length-1],h.pop(),A.destroy()}}function y(A){c.remove(A)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:w,acquireProgram:b,releaseProgram:_,releaseShaderCache:y,programs:h,dispose:E}}function Vb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Gb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Mm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,m,x){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:m,group:x},n[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=m,g.group=x),t++,g}function a(u,f,d,p,m,x){let g=o(u,f,d,p,m,x);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,f,d,p,m,x){let g=o(u,f,d,p,m,x);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||Gb),i.length>1&&i.sort(f||Mm),s.length>1&&s.sort(f||Mm)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Hb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new wm,n.set(i,[o])):s>=r.length?(o=new wm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Wt};break;case"SpotLight":e={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function qb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xb=0;function Yb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zb(n){let t=new Wb,e=qb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new Xt,o=new Xt;function a(l){let h=0,u=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,p=0,m=0,x=0,g=0,v=0,S=0,w=0,b=0,_=0,y=0;l.sort(Yb);for(let A=0,M=l.length;A<M;A++){let T=l[A],C=T.color,k=T.intensity,R=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*k,u+=C.g*k,f+=C.b*k;else if(T.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(T.sh.coefficients[L],k);y++}else if(T.isDirectionalLight){let L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let I=T.shadow,U=e.get(T);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=T.shadow.matrix,v++}i.directional[d]=L,d++}else if(T.isSpotLight){let L=t.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(C).multiplyScalar(k),L.distance=R,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,i.spot[m]=L;let I=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,I.updateMatrices(T),T.castShadow&&_++),i.spotLightMatrix[m]=I.matrix,T.castShadow){let U=e.get(T);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=F,w++}m++}else if(T.isRectAreaLight){let L=t.get(T);L.color.copy(C).multiplyScalar(k),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),i.rectArea[x]=L,x++}else if(T.isPointLight){let L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let I=T.shadow,U=e.get(T);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,U.shadowCameraNear=I.camera.near,U.shadowCameraFar=I.camera.far,i.pointShadow[p]=U,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=T.shadow.matrix,S++}i.point[p]=L,p++}else if(T.isHemisphereLight){let L=t.get(T);L.skyColor.copy(T.color).multiplyScalar(k),L.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[g]=L,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==p||E.spotLength!==m||E.rectAreaLength!==x||E.hemiLength!==g||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==w||E.numSpotMaps!==b||E.numLightProbes!==y)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=x,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=y,E.directionalLength=d,E.pointLength=p,E.spotLength=m,E.rectAreaLength=x,E.hemiLength=g,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=w,E.numSpotMaps=b,E.numLightProbes=y,i.version=Xb++)}function c(l,h){let u=0,f=0,d=0,p=0,m=0,x=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let S=l[g];if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),u++}else if(S.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(S.isRectAreaLight){let w=i.rectArea[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:i}}function Sm(n){let t=new Zb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $b(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sm(n),t.set(s,[a])):r>=o.length?(a=new Sm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`;function Kb(n,t,e){let i=new jr,s=new Zt,r=new Zt,o=new me,a=new Pl({depthPacking:Vp}),c=new kl,l={},h=e.maxTextureSize,u={[Oi]:je,[je]:Oi,[Ve]:Ve},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:jb,fragmentShader:Qb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new te(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let g=this.type;this.render=function(_,y,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let A=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=g!==vi&&this.type===vi,R=g===vi&&this.type!==vi;for(let F=0,L=_.length;F<L;F++){let I=_[F],U=I.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();if(s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y)),U.map===null||k===!0||R===!0){let $=this.type!==vi?{minFilter:Cn,magFilter:Cn}:{};U.map!==null&&U.map.dispose(),U.map=new jn(s.x,s.y,$),U.map.texture.name=I.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let z=U.getViewportCount();for(let $=0;$<z;$++){let ct=U.getViewport($);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),C.viewport(o),U.updateMatrices(I,$),i=U.getFrustum(),w(y,E,U.camera,I,this.type)}U.isPointLightShadow!==!0&&this.type===vi&&v(U,E),U.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(A,M,T)};function v(_,y){let E=t.update(m);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,m,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(y,null,E,d,m,null)}function S(_,y,E,A){let M=null,T=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)M=T;else if(M=E.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=M.uuid,k=y.uuid,R=l[C];R===void 0&&(R={},l[C]=R);let F=R[k];F===void 0&&(F=M.clone(),R[k]=F,y.addEventListener("dispose",b)),M=F}if(M.visible=y.visible,M.wireframe=y.wireframe,A===vi?M.side=y.shadowSide!==null?y.shadowSide:y.side:M.side=y.shadowSide!==null?y.shadowSide:u[y.side],M.alphaMap=y.alphaMap,M.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,M.map=y.map,M.clipShadows=y.clipShadows,M.clippingPlanes=y.clippingPlanes,M.clipIntersection=y.clipIntersection,M.displacementMap=y.displacementMap,M.displacementScale=y.displacementScale,M.displacementBias=y.displacementBias,M.wireframeLinewidth=y.wireframeLinewidth,M.linewidth=y.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=E}return M}function w(_,y,E,A,M){if(_.visible===!1)return;if(_.layers.test(y.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===vi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let k=t.update(_),R=_.material;if(Array.isArray(R)){let F=k.groups;for(let L=0,I=F.length;L<I;L++){let U=F[L],G=R[U.materialIndex];if(G&&G.visible){let z=S(_,G,A,M);_.onBeforeShadow(n,_,y,E,k,z,U),n.renderBufferDirect(E,null,k,z,_,U),_.onAfterShadow(n,_,y,E,k,z,U)}}}else if(R.visible){let F=S(_,R,A,M);_.onBeforeShadow(n,_,y,E,k,F,null),n.renderBufferDirect(E,null,k,F,_,null),_.onAfterShadow(n,_,y,E,k,F,null)}}let C=_.children;for(let k=0,R=C.length;k<R;k++)w(C[k],y,E,A,M)}function b(_){_.target.removeEventListener("dispose",b);for(let E in l){let A=l[E],M=_.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var Jb={[ql]:Xl,[Yl]:jl,[Zl]:Ql,[ks]:$l,[Xl]:ql,[jl]:Yl,[Ql]:Zl,[$l]:ks};function t2(n,t){function e(){let O=!1,ut=new me,yt=null,Et=new me(0,0,0,0);return{setMask:function(xt){yt!==xt&&!O&&(n.colorMask(xt,xt,xt,xt),yt=xt)},setLocked:function(xt){O=xt},setClear:function(xt,pt,Ut,zt,ue){ue===!0&&(xt*=zt,pt*=zt,Ut*=zt),ut.set(xt,pt,Ut,zt),Et.equals(ut)===!1&&(n.clearColor(xt,pt,Ut,zt),Et.copy(ut))},reset:function(){O=!1,yt=null,Et.set(-1,0,0,0)}}}function i(){let O=!1,ut=!1,yt=null,Et=null,xt=null;return{setReversed:function(pt){if(ut!==pt){let Ut=t.get("EXT_clip_control");pt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ut=pt;let zt=xt;xt=null,this.setClear(zt)}},getReversed:function(){return ut},setTest:function(pt){pt?J(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(pt){yt!==pt&&!O&&(n.depthMask(pt),yt=pt)},setFunc:function(pt){if(ut&&(pt=Jb[pt]),Et!==pt){switch(pt){case ql:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=pt}},setLocked:function(pt){O=pt},setClear:function(pt){xt!==pt&&(ut&&(pt=1-pt),n.clearDepth(pt),xt=pt)},reset:function(){O=!1,yt=null,Et=null,xt=null,ut=!1}}}function s(){let O=!1,ut=null,yt=null,Et=null,xt=null,pt=null,Ut=null,zt=null,ue=null;return{setTest:function(de){O||(de?J(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(de){ut!==de&&!O&&(n.stencilMask(de),ut=de)},setFunc:function(de,ni,kn){(yt!==de||Et!==ni||xt!==kn)&&(n.stencilFunc(de,ni,kn),yt=de,Et=ni,xt=kn)},setOp:function(de,ni,kn){(pt!==de||Ut!==ni||zt!==kn)&&(n.stencilOp(de,ni,kn),pt=de,Ut=ni,zt=kn)},setLocked:function(de){O=de},setClear:function(de){ue!==de&&(n.clearStencil(de),ue=de)},reset:function(){O=!1,ut=null,yt=null,Et=null,xt=null,pt=null,Ut=null,zt=null,ue=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,m=!1,x=null,g=null,v=null,S=null,w=null,b=null,_=null,y=new Wt(0,0,0),E=0,A=!1,M=null,T=null,C=null,k=null,R=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,I=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=I>=1):U.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=I>=2);let G=null,z={},$=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Mt=new me().fromArray($),Gt=new me().fromArray(ct);function st(O,ut,yt,Et){let xt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(O,pt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<yt;Ut++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ut+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return pt}let X={};X[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ks),Ft(!1),At(wu),J(n.CULL_FACE),Vt(qi);function J(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function it(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ht(O,ut){return u[O]!==ut?(n.bindFramebuffer(O,ut),u[O]=ut,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function ot(O,ut){let yt=d,Et=!1;if(O){yt=f.get(ut),yt===void 0&&(yt=[],f.set(ut,yt));let xt=O.textures;if(yt.length!==xt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Ut=xt.length;pt<Ut;pt++)yt[pt]=n.COLOR_ATTACHMENT0+pt;yt.length=xt.length,Et=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(yt)}function dt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let vt={[ls]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};vt[mp]=n.MIN,vt[gp]=n.MAX;let B={[xp]:n.ZERO,[yp]:n.ONE,[vp]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Ap]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Rp]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(O,ut,yt,Et,xt,pt,Ut,zt,ue,de){if(O===qi){m===!0&&(it(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),O!==dp){if(O!==x||de!==A){if((g!==ls||w!==ls)&&(n.blendEquation(n.FUNC_ADD),g=ls,w=ls),de)switch(O){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case Tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,S=null,b=null,_=null,y.set(0,0,0),E=0,x=O,A=de}return}xt=xt||ut,pt=pt||yt,Ut=Ut||Et,(ut!==g||xt!==w)&&(n.blendEquationSeparate(vt[ut],vt[xt]),g=ut,w=xt),(yt!==v||Et!==S||pt!==b||Ut!==_)&&(n.blendFuncSeparate(B[yt],B[Et],B[pt],B[Ut]),v=yt,S=Et,b=pt,_=Ut),(zt.equals(y)===!1||ue!==E)&&(n.blendColor(zt.r,zt.g,zt.b,ue),y.copy(zt),E=ue),x=O,A=!1}function Ct(O,ut){O.side===Ve?it(n.CULL_FACE):J(n.CULL_FACE);let yt=O.side===je;ut&&(yt=!yt),Ft(yt),O.blending===Ps&&O.transparent===!1?Vt(qi):Vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Et=O.stencilWrite;a.setTest(Et),Et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function At(O){O!==hp?(J(n.CULL_FACE),O!==T&&(O===wu?n.cullFace(n.BACK):O===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),T=O}function Qt(O){O!==C&&(L&&n.lineWidth(O),C=O)}function Lt(O,ut,yt){O?(J(n.POLYGON_OFFSET_FILL),(k!==ut||R!==yt)&&(n.polygonOffset(ut,yt),k=ut,R=yt)):it(n.POLYGON_OFFSET_FILL)}function Ht(O){O?J(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=n.TEXTURE0+F-1),G!==O&&(n.activeTexture(O),G=O)}function _e(O,ut,yt){yt===void 0&&(G===null?yt=n.TEXTURE0+F-1:yt=G);let Et=z[yt];Et===void 0&&(Et={type:void 0,texture:void 0},z[yt]=Et),(Et.type!==O||Et.texture!==ut)&&(G!==yt&&(n.activeTexture(yt),G=yt),n.bindTexture(O,ut||X[O]),Et.type=O,Et.texture=ut)}function N(){let O=z[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(O){Mt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Mt.copy(O))}function Tt(O){Gt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Gt.copy(O))}function wt(O,ut){let yt=l.get(ut);yt===void 0&&(yt=new WeakMap,l.set(ut,yt));let Et=yt.get(O);Et===void 0&&(Et=n.getUniformBlockIndex(ut,O.name),yt.set(O,Et))}function W(O,ut){let Et=l.get(ut).get(O);c.get(ut)!==Et&&(n.uniformBlockBinding(ut,Et,O.__bindingPointIndex),c.set(ut,Et))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,z={},u={},f=new WeakMap,d=[],p=null,m=!1,x=null,g=null,v=null,S=null,w=null,b=null,_=null,y=new Wt(0,0,0),E=0,A=!1,M=null,T=null,C=null,k=null,R=null,Mt.set(0,0,n.canvas.width,n.canvas.height),Gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:it,bindFramebuffer:ht,drawBuffers:ot,useProgram:dt,setBlending:Vt,setMaterial:Ct,setFlipSided:Ft,setCullFace:At,setLineWidth:Qt,setPolygonOffset:Lt,setScissorTest:Ht,activeTexture:Ie,bindTexture:_e,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:Y,texImage2D:lt,texImage3D:Q,updateUBOMapping:wt,uniformBlockBinding:W,texStorage2D:V,texStorage3D:rt,texSubImage2D:et,texSubImage3D:gt,compressedTexSubImage2D:nt,compressedTexSubImage3D:Bt,scissor:at,viewport:Tt,reset:ft}}function e2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,P){return d?new OffscreenCanvas(N,P):Gr("canvas")}function m(N,P,Y){let et=1,gt=_e(N);if((gt.width>Y||gt.height>Y)&&(et=Y/Math.max(gt.width,gt.height)),et<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let nt=Math.floor(et*gt.width),Bt=Math.floor(et*gt.height);u===void 0&&(u=p(nt,Bt));let V=P?p(nt,Bt):u;return V.width=nt,V.height=Bt,V.getContext("2d").drawImage(N,0,0,nt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+nt+"x"+Bt+")."),V}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),N;return N}function x(N){return N.generateMipmaps}function g(N){n.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,P,Y,et,gt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let nt=P;if(P===n.RED&&(Y===n.FLOAT&&(nt=n.R32F),Y===n.HALF_FLOAT&&(nt=n.R16F),Y===n.UNSIGNED_BYTE&&(nt=n.R8)),P===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.R8UI),Y===n.UNSIGNED_SHORT&&(nt=n.R16UI),Y===n.UNSIGNED_INT&&(nt=n.R32UI),Y===n.BYTE&&(nt=n.R8I),Y===n.SHORT&&(nt=n.R16I),Y===n.INT&&(nt=n.R32I)),P===n.RG&&(Y===n.FLOAT&&(nt=n.RG32F),Y===n.HALF_FLOAT&&(nt=n.RG16F),Y===n.UNSIGNED_BYTE&&(nt=n.RG8)),P===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Y===n.UNSIGNED_INT&&(nt=n.RG32UI),Y===n.BYTE&&(nt=n.RG8I),Y===n.SHORT&&(nt=n.RG16I),Y===n.INT&&(nt=n.RG32I)),P===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Y===n.UNSIGNED_INT&&(nt=n.RGB32UI),Y===n.BYTE&&(nt=n.RGB8I),Y===n.SHORT&&(nt=n.RGB16I),Y===n.INT&&(nt=n.RGB32I)),P===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Y===n.BYTE&&(nt=n.RGBA8I),Y===n.SHORT&&(nt=n.RGBA16I),Y===n.INT&&(nt=n.RGBA32I)),P===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),P===n.RGBA){let Bt=gt?Oo:Me.getTransfer(et);Y===n.FLOAT&&(nt=n.RGBA32F),Y===n.HALF_FLOAT&&(nt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(nt=Bt===Ee?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function w(N,P){let Y;return N?P===null||P===ms||P===to?Y=n.DEPTH24_STENCIL8:P===Qn?Y=n.DEPTH32F_STENCIL8:P===Jr&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ms||P===to?Y=n.DEPTH_COMPONENT24:P===Qn?Y=n.DEPTH_COMPONENT32F:P===Jr&&(Y=n.DEPTH_COMPONENT16),Y}function b(N,P){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Cn&&N.minFilter!==Ye?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function _(N){let P=N.target;P.removeEventListener("dispose",_),E(P),P.isVideoTexture&&h.delete(P)}function y(N){let P=N.target;P.removeEventListener("dispose",y),M(P)}function E(N){let P=i.get(N);if(P.__webglInit===void 0)return;let Y=N.source,et=f.get(Y);if(et){let gt=et[P.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&A(N),Object.keys(et).length===0&&f.delete(Y)}i.remove(N)}function A(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let Y=N.source,et=f.get(Y);delete et[P.__cacheKey],o.memory.textures--}function M(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(P.__webglFramebuffer[et]))for(let gt=0;gt<P.__webglFramebuffer[et].length;gt++)n.deleteFramebuffer(P.__webglFramebuffer[et][gt]);else n.deleteFramebuffer(P.__webglFramebuffer[et]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[et])}else{if(Array.isArray(P.__webglFramebuffer))for(let et=0;et<P.__webglFramebuffer.length;et++)n.deleteFramebuffer(P.__webglFramebuffer[et]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let et=0;et<P.__webglColorRenderbuffer.length;et++)P.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[et]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Y=N.textures;for(let et=0,gt=Y.length;et<gt;et++){let nt=i.get(Y[et]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(Y[et])}i.remove(N)}let T=0;function C(){T=0}function k(){let N=T;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),T+=1,N}function R(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function F(N,P){let Y=i.get(N);if(N.isVideoTexture&&Ht(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let et=N.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,N,P);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+P)}function L(N,P){let Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){X(Y,N,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+P)}function I(N,P){let Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){X(Y,N,P);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+P)}function U(N,P){let Y=i.get(N);if(N.version>0&&Y.__version!==N.version){J(Y,N,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+P)}let G={[nn]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},z={[Cn]:n.NEAREST,[Bp]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},$={[Hp]:n.NEVER,[$p]:n.ALWAYS,[Wp]:n.LESS,[Uu]:n.LEQUAL,[qp]:n.EQUAL,[Zp]:n.GEQUAL,[Xp]:n.GREATER,[Yp]:n.NOTEQUAL};function ct(N,P){if(P.type===Qn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ye||P.magFilter===ec||P.magFilter===sa||P.magFilter===_i||P.minFilter===Ye||P.minFilter===ec||P.minFilter===sa||P.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,G[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,G[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,G[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,z[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,z[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,$[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Cn||P.minFilter!==sa&&P.minFilter!==_i||P.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Mt(N,P){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",_));let et=P.source,gt=f.get(et);gt===void 0&&(gt={},f.set(et,gt));let nt=R(P);if(nt!==N.__cacheKey){gt[nt]===void 0&&(gt[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),gt[nt].usedTimes++;let Bt=gt[N.__cacheKey];Bt!==void 0&&(gt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&A(P)),N.__cacheKey=nt,N.__webglTexture=gt[nt].texture}return Y}function Gt(N,P,Y){return Math.floor(Math.floor(N/Y)/P)}function st(N,P,Y,et){let nt=N.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,Y,et,P.data);else{nt.sort((Q,at)=>Q.start-at.start);let Bt=0;for(let Q=1;Q<nt.length;Q++){let at=nt[Bt],Tt=nt[Q],wt=at.start+at.count,W=Gt(Tt.start,P.width,4),ft=Gt(at.start,P.width,4);Tt.start<=wt+1&&W===ft&&Gt(Tt.start+Tt.count-1,P.width,4)===W?at.count=Math.max(at.count,Tt.start+Tt.count-at.start):(++Bt,nt[Bt]=Tt)}nt.length=Bt+1;let V=n.getParameter(n.UNPACK_ROW_LENGTH),rt=n.getParameter(n.UNPACK_SKIP_PIXELS),lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Q=0,at=nt.length;Q<at;Q++){let Tt=nt[Q],wt=Math.floor(Tt.start/4),W=Math.ceil(Tt.count/4),ft=wt%P.width,O=Math.floor(wt/P.width),ut=W,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,ft,O,ut,yt,Y,et,P.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,V),n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function X(N,P,Y){let et=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(et=n.TEXTURE_3D);let gt=Mt(N,P),nt=P.source;e.bindTexture(et,N.__webglTexture,n.TEXTURE0+Y);let Bt=i.get(nt);if(nt.version!==Bt.__version||gt===!0){e.activeTexture(n.TEXTURE0+Y);let V=Me.getPrimaries(Me.workingColorSpace),rt=P.colorSpace===Yi?null:Me.getPrimaries(P.colorSpace),lt=P.colorSpace===Yi||V===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Q=m(P.image,!1,s.maxTextureSize);Q=Ie(P,Q);let at=r.convert(P.format,P.colorSpace),Tt=r.convert(P.type),wt=S(P.internalFormat,at,Tt,P.colorSpace,P.isVideoTexture);ct(et,P);let W,ft=P.mipmaps,O=P.isVideoTexture!==!0,ut=Bt.__version===void 0||gt===!0,yt=nt.dataReady,Et=b(P,Q);if(P.isDepthTexture)wt=w(P.format===eo,P.type),ut&&(O?e.texStorage2D(n.TEXTURE_2D,1,wt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,at,Tt,null));else if(P.isDataTexture)if(ft.length>0){O&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,wt,ft[0].width,ft[0].height);for(let xt=0,pt=ft.length;xt<pt;xt++)W=ft[xt],O?yt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,W.width,W.height,at,Tt,W.data):e.texImage2D(n.TEXTURE_2D,xt,wt,W.width,W.height,0,at,Tt,W.data);P.generateMipmaps=!1}else O?(ut&&e.texStorage2D(n.TEXTURE_2D,Et,wt,Q.width,Q.height),yt&&st(P,Q,at,Tt)):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,at,Tt,Q.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){O&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,wt,ft[0].width,ft[0].height,Q.depth);for(let xt=0,pt=ft.length;xt<pt;xt++)if(W=ft[xt],P.format!==Tn)if(at!==null)if(O){if(yt)if(P.layerUpdates.size>0){let Ut=Wu(W.width,W.height,P.format,P.type);for(let zt of P.layerUpdates){let ue=W.data.subarray(zt*Ut/W.data.BYTES_PER_ELEMENT,(zt+1)*Ut/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,zt,W.width,W.height,1,at,ue)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,W.width,W.height,Q.depth,at,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,wt,W.width,W.height,Q.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,W.width,W.height,Q.depth,at,Tt,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,wt,W.width,W.height,Q.depth,0,at,Tt,W.data)}else{O&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,wt,ft[0].width,ft[0].height);for(let xt=0,pt=ft.length;xt<pt;xt++)W=ft[xt],P.format!==Tn?at!==null?O?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,W.width,W.height,at,W.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,wt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?yt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,W.width,W.height,at,Tt,W.data):e.texImage2D(n.TEXTURE_2D,xt,wt,W.width,W.height,0,at,Tt,W.data)}else if(P.isDataArrayTexture)if(O){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,wt,Q.width,Q.height,Q.depth),yt)if(P.layerUpdates.size>0){let xt=Wu(Q.width,Q.height,P.format,P.type);for(let pt of P.layerUpdates){let Ut=Q.data.subarray(pt*xt/Q.data.BYTES_PER_ELEMENT,(pt+1)*xt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,Q.width,Q.height,1,at,Tt,Ut)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,at,Tt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,Q.width,Q.height,Q.depth,0,at,Tt,Q.data);else if(P.isData3DTexture)O?(ut&&e.texStorage3D(n.TEXTURE_3D,Et,wt,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,at,Tt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,wt,Q.width,Q.height,Q.depth,0,at,Tt,Q.data);else if(P.isFramebufferTexture){if(ut)if(O)e.texStorage2D(n.TEXTURE_2D,Et,wt,Q.width,Q.height);else{let xt=Q.width,pt=Q.height;for(let Ut=0;Ut<Et;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,wt,xt,pt,0,at,Tt,null),xt>>=1,pt>>=1}}else if(ft.length>0){if(O&&ut){let xt=_e(ft[0]);e.texStorage2D(n.TEXTURE_2D,Et,wt,xt.width,xt.height)}for(let xt=0,pt=ft.length;xt<pt;xt++)W=ft[xt],O?yt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,at,Tt,W):e.texImage2D(n.TEXTURE_2D,xt,wt,at,Tt,W);P.generateMipmaps=!1}else if(O){if(ut){let xt=_e(Q);e.texStorage2D(n.TEXTURE_2D,Et,wt,xt.width,xt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Tt,Q)}else e.texImage2D(n.TEXTURE_2D,0,wt,at,Tt,Q);x(P)&&g(et),Bt.__version=nt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function J(N,P,Y){if(P.image.length!==6)return;let et=Mt(N,P),gt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Y);let nt=i.get(gt);if(gt.version!==nt.__version||et===!0){e.activeTexture(n.TEXTURE0+Y);let Bt=Me.getPrimaries(Me.workingColorSpace),V=P.colorSpace===Yi?null:Me.getPrimaries(P.colorSpace),rt=P.colorSpace===Yi||Bt===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let lt=P.isCompressedTexture||P.image[0].isCompressedTexture,Q=P.image[0]&&P.image[0].isDataTexture,at=[];for(let pt=0;pt<6;pt++)!lt&&!Q?at[pt]=m(P.image[pt],!0,s.maxCubemapSize):at[pt]=Q?P.image[pt].image:P.image[pt],at[pt]=Ie(P,at[pt]);let Tt=at[0],wt=r.convert(P.format,P.colorSpace),W=r.convert(P.type),ft=S(P.internalFormat,wt,W,P.colorSpace),O=P.isVideoTexture!==!0,ut=nt.__version===void 0||et===!0,yt=gt.dataReady,Et=b(P,Tt);ct(n.TEXTURE_CUBE_MAP,P);let xt;if(lt){O&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ft,Tt.width,Tt.height);for(let pt=0;pt<6;pt++){xt=at[pt].mipmaps;for(let Ut=0;Ut<xt.length;Ut++){let zt=xt[Ut];P.format!==Tn?wt!==null?O?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,zt.width,zt.height,wt,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,ft,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,zt.width,zt.height,wt,W,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,ft,zt.width,zt.height,0,wt,W,zt.data)}}}else{if(xt=P.mipmaps,O&&ut){xt.length>0&&Et++;let pt=_e(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Q){O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,at[pt].width,at[pt].height,wt,W,at[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,at[pt].width,at[pt].height,0,wt,W,at[pt].data);for(let Ut=0;Ut<xt.length;Ut++){let ue=xt[Ut].image[pt].image;O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,ue.width,ue.height,wt,W,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,ft,ue.width,ue.height,0,wt,W,ue.data)}}else{O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,wt,W,at[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,wt,W,at[pt]);for(let Ut=0;Ut<xt.length;Ut++){let zt=xt[Ut];O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,wt,W,zt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,ft,wt,W,zt.image[pt])}}}x(P)&&g(n.TEXTURE_CUBE_MAP),nt.__version=gt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function it(N,P,Y,et,gt,nt){let Bt=r.convert(Y.format,Y.colorSpace),V=r.convert(Y.type),rt=S(Y.internalFormat,Bt,V,Y.colorSpace),lt=i.get(P),Q=i.get(Y);if(Q.__renderTarget=P,!lt.__hasExternalTextures){let at=Math.max(1,P.width>>nt),Tt=Math.max(1,P.height>>nt);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,nt,rt,at,Tt,P.depth,0,Bt,V,null):e.texImage2D(gt,nt,rt,at,Tt,0,Bt,V,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,gt,Q.__webglTexture,0,Qt(P)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,gt,Q.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(N,P,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let et=P.depthTexture,gt=et&&et.isDepthTexture?et.type:null,nt=w(P.stencilBuffer,gt),Bt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=Qt(P);Lt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V,nt,P.width,P.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,V,nt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,nt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,N)}else{let et=P.textures;for(let gt=0;gt<et.length;gt++){let nt=et[gt],Bt=r.convert(nt.format,nt.colorSpace),V=r.convert(nt.type),rt=S(nt.internalFormat,Bt,V,nt.colorSpace),lt=Qt(P);Y&&Lt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,rt,P.width,P.height):Lt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,rt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,rt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(P.depthTexture);et.__renderTarget=P,(!et.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);let gt=et.__webglTexture,nt=Qt(P);if(P.depthTexture.format===Or)Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0);else if(P.depthTexture.format===eo)Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function dt(N){let P=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let et=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),et){let gt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,et.removeEventListener("dispose",gt)};et.addEventListener("dispose",gt),P.__depthDisposeCallback=gt}P.__boundDepthTexture=et}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let et=N.texture.mipmaps;et&&et.length>0?ot(P.__webglFramebuffer[0],N):ot(P.__webglFramebuffer,N)}else if(Y){P.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[et]),P.__webglDepthbuffer[et]===void 0)P.__webglDepthbuffer[et]=n.createRenderbuffer(),ht(P.__webglDepthbuffer[et],N,!1);else{let gt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=P.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,nt)}}else{let et=N.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ht(P.__webglDepthbuffer,N,!1);else{let gt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(N,P,Y){let et=i.get(N);P!==void 0&&it(et.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&dt(N)}function B(N){let P=N.texture,Y=i.get(N),et=i.get(P);N.addEventListener("dispose",y);let gt=N.textures,nt=N.isWebGLCubeRenderTarget===!0,Bt=gt.length>1;if(Bt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=P.version,o.memory.textures++),nt){Y.__webglFramebuffer=[];for(let V=0;V<6;V++)if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer[V]=[];for(let rt=0;rt<P.mipmaps.length;rt++)Y.__webglFramebuffer[V][rt]=n.createFramebuffer()}else Y.__webglFramebuffer[V]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer=[];for(let V=0;V<P.mipmaps.length;V++)Y.__webglFramebuffer[V]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let V=0,rt=gt.length;V<rt;V++){let lt=i.get(gt[V]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Lt(N)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let V=0;V<gt.length;V++){let rt=gt[V];Y.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[V]);let lt=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),at=S(rt.internalFormat,lt,Q,rt.colorSpace,N.isXRRenderTarget===!0),Tt=Qt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,at,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,Y.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ct(n.TEXTURE_CUBE_MAP,P);for(let V=0;V<6;V++)if(P.mipmaps&&P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)it(Y.__webglFramebuffer[V][rt],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt);else it(Y.__webglFramebuffer[V],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);x(P)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let V=0,rt=gt.length;V<rt;V++){let lt=gt[V],Q=i.get(lt),at=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,Q.__webglTexture),ct(at,lt),it(Y.__webglFramebuffer,N,lt,n.COLOR_ATTACHMENT0+V,at,0),x(lt)&&g(at)}e.unbindTexture()}else{let V=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,et.__webglTexture),ct(V,P),P.mipmaps&&P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)it(Y.__webglFramebuffer[rt],N,P,n.COLOR_ATTACHMENT0,V,rt);else it(Y.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,V,0);x(P)&&g(V),e.unbindTexture()}N.depthBuffer&&dt(N)}function Vt(N){let P=N.textures;for(let Y=0,et=P.length;Y<et;Y++){let gt=P[Y];if(x(gt)){let nt=v(N),Bt=i.get(gt).__webglTexture;e.bindTexture(nt,Bt),g(nt),e.unbindTexture()}}}let Ct=[],Ft=[];function At(N){if(N.samples>0){if(Lt(N)===!1){let P=N.textures,Y=N.width,et=N.height,gt=n.COLOR_BUFFER_BIT,nt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(N),V=P.length>1;if(V)for(let lt=0;lt<P.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let rt=N.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let lt=0;lt<P.length;lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[lt]);let Q=i.get(P[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,Y,et,0,0,Y,et,gt,n.NEAREST),c===!0&&(Ct.length=0,Ft.length=0,Ct.push(n.COLOR_ATTACHMENT0+lt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ct.push(nt),Ft.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let lt=0;lt<P.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[lt]);let Q=i.get(P[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Qt(N){return Math.min(s.maxSamples,N.samples)}function Lt(N){let P=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ht(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function Ie(N,P){let Y=N.colorSpace,et=N.format,gt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Vi&&Y!==Yi&&(Me.getTransfer(Y)===Ee?(et!==Tn||gt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),P}function _e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=I,this.setTextureCube=U,this.rebindTextures=vt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Lt}function n2(n,t){function e(i,s=Yi){let r,o=Me.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===gs)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===Tn)return n.RGBA;if(i===Or)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===bi)return n.RED;if(i===rc)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===ac)return n.RGBA_INTEGER;if(i===ra||i===oa||i===aa||i===la)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===cc||i===hc||i===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===fc||i===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===fc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mc||i===gc||i===xc||i===yc||i===vc||i===_c||i===bc||i===Mc||i===wc||i===Sc||i===Tc||i===Ac||i===Ec||i===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Ic||i===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Lc||i===Dc||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:i2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,m=typeof XRWebGLBinding<"u",x=new id,g={},v=e.getContextAttributes(),S=null,w=null,b=[],_=[],y=new Zt,E=null,A=new hn;A.viewport=new me;let M=new hn;M.viewport=new me;let T=[A,M],C=new Hl,k=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=b[X];return J===void 0&&(J=new Xr,b[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=b[X];return J===void 0&&(J=new Xr,b[X]=J),J.getGripSpace()},this.getHand=function(X){let J=b[X];return J===void 0&&(J=new Xr,b[X]=J),J.getHandSpace()};function F(X){let J=_.indexOf(X.inputSource);if(J===-1)return;let it=b[J];it!==void 0&&(it.update(X.inputSource,X.frame,l||o),it.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",I);for(let X=0;X<b.length;X++){let J=_[X];J!==null&&(_[X]=null,b[X].disconnect(J))}k=null,R=null,x.reset();for(let X in g)delete g[X];t.setRenderTarget(S),d=null,f=null,u=null,s=null,w=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,ht=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?eo:Or,ht=v.stencil?to:ms);let dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new jn(f.textureWidth,f.textureHeight,{format:Tn,type:ci,depthTexture:new $o(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new jn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(X){for(let J=0;J<X.removed.length;J++){let it=X.removed[J],ht=_.indexOf(it);ht>=0&&(_[ht]=null,b[ht].disconnect(it))}for(let J=0;J<X.added.length;J++){let it=X.added[J],ht=_.indexOf(it);if(ht===-1){for(let dt=0;dt<b.length;dt++)if(dt>=_.length){_.push(it),ht=dt;break}else if(_[dt]===null){_[dt]=it,ht=dt;break}if(ht===-1)break}let ot=b[ht];ot&&ot.connect(it)}}let U=new H,G=new H;function z(X,J,it){U.setFromMatrixPosition(J.matrixWorld),G.setFromMatrixPosition(it.matrixWorld);let ht=U.distanceTo(G),ot=J.projectionMatrix.elements,dt=it.projectionMatrix.elements,vt=ot[14]/(ot[10]-1),B=ot[14]/(ot[10]+1),Vt=(ot[9]+1)/ot[5],Ct=(ot[9]-1)/ot[5],Ft=(ot[8]-1)/ot[0],At=(dt[8]+1)/dt[0],Qt=vt*Ft,Lt=vt*At,Ht=ht/(-Ft+At),Ie=Ht*-Ft;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ie),X.translateZ(Ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ot[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let _e=vt+Ht,N=B+Ht,P=Qt-Ie,Y=Lt+(ht-Ie),et=Vt*B/N*_e,gt=Ct*B/N*_e;X.projectionMatrix.makePerspective(P,Y,et,gt,_e,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,it=X.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(it=x.depthFar)),C.near=M.near=A.near=J,C.far=M.far=A.far=it,(k!==C.near||R!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,R=C.far),C.layers.mask=X.layers.mask|6,A.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let ht=X.parent,ot=C.cameras;$(C,ht);for(let dt=0;dt<ot.length;dt++)$(ot[dt],ht);ot.length===2?z(C,A,M):C.projectionMatrix.copy(A.projectionMatrix),ct(X,C,ht)};function ct(X,J,it){it===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(it.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(X){return g[X]};let Mt=null;function Gt(X,J){if(h=J.getViewerPose(l||o),p=J,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ht=!1;it.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let B=0;B<it.length;B++){let Vt=it[B],Ct=null;if(d!==null)Ct=d.getViewport(Vt);else{let At=u.getViewSubImage(f,Vt);Ct=At.viewport,B===0&&(t.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(w))}let Ft=T[B];Ft===void 0&&(Ft=new hn,Ft.layers.enable(B),Ft.viewport=new me,T[B]=Ft),Ft.matrix.fromArray(Vt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Vt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),B===0&&(C.matrix.copy(Ft.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(Ft)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let B=u.getDepthInformation(it[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(ot&&ot.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let B=0;B<it.length;B++){let Vt=it[B].camera;if(Vt){let Ct=g[Vt];Ct||(Ct=new jo,g[Vt]=Ct);let Ft=u.getCameraImage(Vt);Ct.sourceTexture=Ft}}}}for(let it=0;it<b.length;it++){let ht=_[it],ot=b[it];ht!==null&&ot!==void 0&&ot.update(ht,J,l||o)}Mt&&Mt(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let st=new Tm;st.setAnimationLoop(Gt),this.setAnimationLoop=function(X){Mt=X},this.dispose=function(){}}},Ys=new ce,r2=new Xt;function o2(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Ou(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,v,S,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&d(x,g,w)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,v,S):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===je&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===je&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,w=v.envMapRotation;S&&(x.envMap.value=S,Ys.copy(w),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),x.envMapRotation.value.setFromMatrix4(r2.makeRotationFromEuler(Ys)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,v,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,v){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let w=S.program;i.uniformBlockBinding(v,w)}function l(v,S){let w=s[v.id];w===void 0&&(p(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",x));let b=S.program;i.updateUBOMapping(v,b);let _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){let S=u();v.__bindingPointIndex=S;let w=n.createBuffer(),b=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=s[v.id],w=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,y=w.length;_<y;_++){let E=Array.isArray(w[_])?w[_]:[w[_]];for(let A=0,M=E.length;A<M;A++){let T=E[A];if(d(T,_,A,b)===!0){let C=T.__offset,k=Array.isArray(T.value)?T.value:[T.value],R=0;for(let F=0;F<k.length;F++){let L=k[F],I=m(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,C+R,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,R),R+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,S,w,b){let _=v.value,y=S+"_"+w;if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function p(v){let S=v.uniforms,w=0,b=16;for(let y=0,E=S.length;y<E;y++){let A=Array.isArray(S[y])?S[y]:[S[y]];for(let M=0,T=A.length;M<T;M++){let C=A[M],k=Array.isArray(C.value)?C.value:[C.value];for(let R=0,F=k.length;R<F;R++){let L=k[R],I=m(L),U=w%b,G=U%I.boundary,z=U+G;w+=G,z!==0&&b-z<I.storage&&(w+=b-z),C.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=w,w+=I.storage}}}let _=w%b;return _>0&&(w+=b-_),v.__size=w,v.__cache={},this}function m(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function x(v){let S=v.target;S.removeEventListener("dispose",x);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Bc=class{constructor(t={}){let{canvas:e=jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,b=!1;this._outputColorSpace=Oe;let _=0,y=0,E=null,A=-1,M=null,T=new me,C=new me,k=null,R=new Wt(0),F=0,L=e.width,I=e.height,U=1,G=null,z=null,$=new me(0,0,L,I),ct=new me(0,0,L,I),Mt=!1,Gt=new jr,st=!1,X=!1,J=new Xt,it=new H,ht=new me,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function vt(){return E===null?U:1}let B=i;function Vt(D,Z){return e.getContext(D,Z)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let Z="webgl2";if(B=Vt(Z,D),B===null)throw Vt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ct,Ft,At,Qt,Lt,Ht,Ie,_e,N,P,Y,et,gt,nt,Bt,V,rt,lt,Q,at,Tt,wt,W,ft;function O(){Ct=new T_(B),Ct.init(),wt=new n2(B,Ct),Ft=new y_(B,Ct,t,wt),At=new t2(B,Ct),Ft.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),Qt=new R_(B),Lt=new Vb,Ht=new e2(B,Ct,At,Lt,Ft,wt,Qt),Ie=new __(w),_e=new S_(w),N=new D1(B),W=new g_(B,N),P=new A_(B,N,Qt,W),Y=new I_(B,P,N,Qt),Q=new C_(B,Ft,Ht),V=new v_(Lt),et=new Ob(w,Ie,_e,Ct,Ft,W,V),gt=new o2(w,Lt),nt=new Hb,Bt=new $b(Ct),lt=new m_(w,Ie,_e,At,Y,d,c),rt=new Kb(w,Y,Ft),ft=new a2(B,Qt,Ft,At),at=new x_(B,Ct,Qt),Tt=new E_(B,Ct,Qt),Qt.programs=et.programs,w.capabilities=Ft,w.extensions=Ct,w.properties=Lt,w.renderLists=nt,w.shadowMap=rt,w.state=At,w.info=Qt}O();let ut=new sd(w,B);this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let D=Ct.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ct.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(D){D!==void 0&&(U=D,this.setSize(L,I,!1))},this.getSize=function(D){return D.set(L,I)},this.setSize=function(D,Z,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,I=Z,e.width=Math.floor(D*U),e.height=Math.floor(Z*U),K===!0&&(e.style.width=D+"px",e.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(L*U,I*U).floor()},this.setDrawingBufferSize=function(D,Z,K){L=D,I=Z,U=K,e.width=Math.floor(D*K),e.height=Math.floor(Z*K),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy($)},this.setViewport=function(D,Z,K,tt){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,Z,K,tt),At.viewport(T.copy($).multiplyScalar(U).round())},this.getScissor=function(D){return D.copy(ct)},this.setScissor=function(D,Z,K,tt){D.isVector4?ct.set(D.x,D.y,D.z,D.w):ct.set(D,Z,K,tt),At.scissor(C.copy(ct).multiplyScalar(U).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(D){At.setScissorTest(Mt=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){z=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,K=!0){let tt=0;if(D){let j=!1;if(E!==null){let _t=E.texture.format;j=_t===ac||_t===oc||_t===rc}if(j){let _t=E.texture.type,It=_t===ci||_t===ms||_t===Jr||_t===to||_t===ic||_t===sc,qt=lt.getClearColor(),Ot=lt.getClearAlpha(),Jt=qt.r,ee=qt.g,jt=qt.b;It?(p[0]=Jt,p[1]=ee,p[2]=jt,p[3]=Ot,B.clearBufferuiv(B.COLOR,0,p)):(m[0]=Jt,m[1]=ee,m[2]=jt,m[3]=Ot,B.clearBufferiv(B.COLOR,0,m))}else tt|=B.COLOR_BUFFER_BIT}Z&&(tt|=B.DEPTH_BUFFER_BIT),K&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),lt.dispose(),nt.dispose(),Bt.dispose(),Lt.dispose(),Ie.dispose(),_e.dispose(),Y.dispose(),W.dispose(),ft.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",kn),ut.removeEventListener("sessionend",Mo),ii.stop()};function yt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=Qt.autoReset,Z=rt.enabled,K=rt.autoUpdate,tt=rt.needsUpdate,j=rt.type;O(),Qt.autoReset=D,rt.enabled=Z,rt.autoUpdate=K,rt.needsUpdate=tt,rt.type=j}function xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function pt(D){let Z=D.target;Z.removeEventListener("dispose",pt),Ut(Z)}function Ut(D){zt(D),Lt.remove(D)}function zt(D){let Z=Lt.get(D).programs;Z!==void 0&&(Z.forEach(function(K){et.releaseProgram(K)}),D.isShaderMaterial&&et.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,K,tt,j,_t){Z===null&&(Z=ot);let It=j.isMesh&&j.matrixWorld.determinant()<0,qt=Mn(D,Z,K,tt,j);At.setMaterial(tt,It);let Ot=K.index,Jt=1;if(tt.wireframe===!0){if(Ot=P.getWireframeAttribute(K),Ot===void 0)return;Jt=2}let ee=K.drawRange,jt=K.attributes.position,pe=ee.start*Jt,Pe=(ee.start+ee.count)*Jt;_t!==null&&(pe=Math.max(pe,_t.start*Jt),Pe=Math.min(Pe,(_t.start+_t.count)*Jt)),Ot!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,Ot.count)):jt!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,jt.count));let Xe=Pe-pe;if(Xe<0||Xe===1/0)return;W.setup(j,tt,qt,K,Ot);let ze,ke=at;if(Ot!==null&&(ze=N.get(Ot),ke=Tt,ke.setIndex(ze)),j.isMesh)tt.wireframe===!0?(At.setLineWidth(tt.wireframeLinewidth*vt()),ke.setMode(B.LINES)):ke.setMode(B.TRIANGLES);else if(j.isLine){let Kt=tt.linewidth;Kt===void 0&&(Kt=1),At.setLineWidth(Kt*vt()),j.isLineSegments?ke.setMode(B.LINES):j.isLineLoop?ke.setMode(B.LINE_LOOP):ke.setMode(B.LINE_STRIP)}else j.isPoints?ke.setMode(B.POINTS):j.isSprite&&ke.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ke.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Kt=j._multiDrawStarts,He=j._multiDrawCounts,we=j._multiDrawCount,Ln=Ot?N.get(Ot).bytesPerElement:1,_r=Lt.get(tt).currentProgram.getUniforms();for(let Dn=0;Dn<we;Dn++)_r.setValue(B,"_gl_DrawID",Dn),ke.render(Kt[Dn]/Ln,He[Dn])}else if(j.isInstancedMesh)ke.renderInstances(pe,Xe,j.count);else if(K.isInstancedBufferGeometry){let Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,Kt);ke.renderInstances(pe,Xe,He)}else ke.render(pe,Xe)};function ue(D,Z,K){D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=je,D.needsUpdate=!0,En(D,Z,K),D.side=Oi,D.needsUpdate=!0,En(D,Z,K),D.side=Ve):En(D,Z,K)}this.compile=function(D,Z,K=null){K===null&&(K=D),g=Bt.get(K),g.init(Z),S.push(g),K.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),D!==K&&D.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights();let tt=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _t=j.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let qt=_t[It];ue(qt,K,j),tt.add(qt)}else ue(_t,K,j),tt.add(_t)}),g=S.pop(),tt},this.compileAsync=function(D,Z,K=null){let tt=this.compile(D,Z,K);return new Promise(j=>{function _t(){if(tt.forEach(function(It){Lt.get(It).currentProgram.isReady()&&tt.delete(It)}),tt.size===0){j(D);return}setTimeout(_t,10)}Ct.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let de=null;function ni(D){de&&de(D)}function kn(){ii.stop()}function Mo(){ii.start()}let ii=new Tm;ii.setAnimationLoop(ni),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(D){de=D,ut.setAnimationLoop(D),D===null?ii.stop():ii.start()},ut.addEventListener("sessionstart",kn),ut.addEventListener("sessionend",Mo),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,Z,E),g=Bt.get(D,S.length),g.init(Z),S.push(g),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Gt.setFromProjectionMatrix(J,li,Z.reversedDepth),X=this.localClippingEnabled,st=V.init(this.clippingPlanes,X),x=nt.get(D,v.length),x.init(),v.push(x),ut.enabled===!0&&ut.isPresenting===!0){let _t=w.xr.getDepthSensingMesh();_t!==null&&vr(_t,Z,-1/0,w.sortObjects)}vr(D,Z,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(G,z),dt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,dt&&lt.addToRenderList(x,D),this.info.render.frame++,st===!0&&V.beginShadows();let K=g.state.shadowsArray;rt.render(K,D,Z),st===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=x.opaque,j=x.transmissive;if(g.setupLights(),Z.isArrayCamera){let _t=Z.cameras;if(j.length>0)for(let It=0,qt=_t.length;It<qt;It++){let Ot=_t[It];wo(tt,j,D,Ot)}dt&&lt.render(D);for(let It=0,qt=_t.length;It<qt;It++){let Ot=_t[It];Ha(x,D,Ot,Ot.viewport)}}else j.length>0&&wo(tt,j,D,Z),dt&&lt.render(D),Ha(x,D,Z);E!==null&&y===0&&(Ht.updateMultisampleRenderTarget(E),Ht.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(w,D,Z),W.resetDefaultState(),A=-1,M=null,S.pop(),S.length>0?(g=S[S.length-1],st===!0&&V.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function vr(D,Z,K,tt){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)K=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Gt.intersectsSprite(D)){tt&&ht.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);let It=Y.update(D),qt=D.material;qt.visible&&x.push(D,It,qt,K,ht.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Gt.intersectsObject(D))){let It=Y.update(D),qt=D.material;if(tt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ht.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ht.copy(It.boundingSphere.center)),ht.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(qt)){let Ot=It.groups;for(let Jt=0,ee=Ot.length;Jt<ee;Jt++){let jt=Ot[Jt],pe=qt[jt.materialIndex];pe&&pe.visible&&x.push(D,It,pe,K,ht.z,jt)}}else qt.visible&&x.push(D,It,qt,K,ht.z,null)}}let _t=D.children;for(let It=0,qt=_t.length;It<qt;It++)vr(_t[It],Z,K,tt)}function Ha(D,Z,K,tt){let j=D.opaque,_t=D.transmissive,It=D.transparent;g.setupLightsView(K),st===!0&&V.setGlobalState(w.clippingPlanes,K),tt&&At.viewport(T.copy(tt)),j.length>0&&xe(j,Z,K),_t.length>0&&xe(_t,Z,K),It.length>0&&xe(It,Z,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function wo(D,Z,K,tt){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new jn(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?gs:ci,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let _t=g.state.transmissionRenderTarget[tt.id],It=tt.viewport||T;_t.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let qt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Jt=w.getActiveMipmapLevel();w.setRenderTarget(_t),w.getClearColor(R),F=w.getClearAlpha(),F<1&&w.setClearColor(16777215,.5),w.clear(),dt&&lt.render(K);let ee=w.toneMapping;w.toneMapping=Xi;let jt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),st===!0&&V.setGlobalState(w.clippingPlanes,tt),xe(D,K,tt),Ht.updateMultisampleRenderTarget(_t),Ht.updateRenderTargetMipmap(_t),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Pe=0,Xe=Z.length;Pe<Xe;Pe++){let ze=Z[Pe],ke=ze.object,Kt=ze.geometry,He=ze.material,we=ze.group;if(He.side===Ve&&ke.layers.test(tt.layers)){let Ln=He.side;He.side=je,He.needsUpdate=!0,Te(ke,K,tt,Kt,He,we),He.side=Ln,He.needsUpdate=!0,pe=!0}}pe===!0&&(Ht.updateMultisampleRenderTarget(_t),Ht.updateRenderTargetMipmap(_t))}w.setRenderTarget(qt,Ot,Jt),w.setClearColor(R,F),jt!==void 0&&(tt.viewport=jt),w.toneMapping=ee}function xe(D,Z,K){let tt=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,_t=D.length;j<_t;j++){let It=D[j],qt=It.object,Ot=It.geometry,Jt=It.group,ee=It.material;ee.allowOverride===!0&&tt!==null&&(ee=tt),qt.layers.test(K.layers)&&Te(qt,Z,K,Ot,ee,Jt)}}function Te(D,Z,K,tt,j,_t){D.onBeforeRender(w,Z,K,tt,j,_t),D.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(w,Z,K,tt,D,_t),j.transparent===!0&&j.side===Ve&&j.forceSinglePass===!1?(j.side=je,j.needsUpdate=!0,w.renderBufferDirect(K,Z,tt,j,D,_t),j.side=Oi,j.needsUpdate=!0,w.renderBufferDirect(K,Z,tt,j,D,_t),j.side=Ve):w.renderBufferDirect(K,Z,tt,j,D,_t),D.onAfterRender(w,Z,K,tt,j,_t)}function En(D,Z,K){Z.isScene!==!0&&(Z=ot);let tt=Lt.get(D),j=g.state.lights,_t=g.state.shadowsArray,It=j.state.version,qt=et.getParameters(D,j.state,_t,Z,K),Ot=et.getProgramCacheKey(qt),Jt=tt.programs;tt.environment=D.isMeshStandardMaterial?Z.environment:null,tt.fog=Z.fog,tt.envMap=(D.isMeshStandardMaterial?_e:Ie).get(D.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",pt),Jt=new Map,tt.programs=Jt);let ee=Jt.get(Ot);if(ee!==void 0){if(tt.currentProgram===ee&&tt.lightsStateVersion===It)return bn(D,qt),ee}else qt.uniforms=et.getUniforms(D),D.onBeforeCompile(qt,w),ee=et.acquireProgram(qt,Ot),Jt.set(Ot,ee),tt.uniforms=qt.uniforms;let jt=tt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(jt.clippingPlanes=V.uniform),bn(D,qt),tt.needsLights=So(D),tt.lightsStateVersion=It,tt.needsLights&&(jt.ambientLightColor.value=j.state.ambient,jt.lightProbe.value=j.state.probe,jt.directionalLights.value=j.state.directional,jt.directionalLightShadows.value=j.state.directionalShadow,jt.spotLights.value=j.state.spot,jt.spotLightShadows.value=j.state.spotShadow,jt.rectAreaLights.value=j.state.rectArea,jt.ltc_1.value=j.state.rectAreaLTC1,jt.ltc_2.value=j.state.rectAreaLTC2,jt.pointLights.value=j.state.point,jt.pointLightShadows.value=j.state.pointShadow,jt.hemisphereLights.value=j.state.hemi,jt.directionalShadowMap.value=j.state.directionalShadowMap,jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,jt.spotShadowMap.value=j.state.spotShadowMap,jt.spotLightMatrix.value=j.state.spotLightMatrix,jt.spotLightMap.value=j.state.spotLightMap,jt.pointShadowMap.value=j.state.pointShadowMap,jt.pointShadowMatrix.value=j.state.pointShadowMatrix),tt.currentProgram=ee,tt.uniformsList=null,ee}function Be(D){if(D.uniformsList===null){let Z=D.currentProgram.getUniforms();D.uniformsList=so.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function bn(D,Z){let K=Lt.get(D);K.outputColorSpace=Z.outputColorSpace,K.batching=Z.batching,K.batchingColor=Z.batchingColor,K.instancing=Z.instancing,K.instancingColor=Z.instancingColor,K.instancingMorph=Z.instancingMorph,K.skinning=Z.skinning,K.morphTargets=Z.morphTargets,K.morphNormals=Z.morphNormals,K.morphColors=Z.morphColors,K.morphTargetsCount=Z.morphTargetsCount,K.numClippingPlanes=Z.numClippingPlanes,K.numIntersection=Z.numClipIntersection,K.vertexAlphas=Z.vertexAlphas,K.vertexTangents=Z.vertexTangents,K.toneMapping=Z.toneMapping}function Mn(D,Z,K,tt,j){Z.isScene!==!0&&(Z=ot),Ht.resetTextureUnits();let _t=Z.fog,It=tt.isMeshStandardMaterial?Z.environment:null,qt=E===null?w.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vi,Ot=(tt.isMeshStandardMaterial?_e:Ie).get(tt.envMap||It),Jt=tt.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ee=!!K.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!K.morphAttributes.position,pe=!!K.morphAttributes.normal,Pe=!!K.morphAttributes.color,Xe=Xi;tt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Xe=w.toneMapping);let ze=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ke=ze!==void 0?ze.length:0,Kt=Lt.get(tt),He=g.state.lights;if(st===!0&&(X===!0||D!==M)){let wn=D===M&&tt.id===A;V.setState(tt,D,wn)}let we=!1;tt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==He.state.version||Kt.outputColorSpace!==qt||j.isBatchedMesh&&Kt.batching===!1||!j.isBatchedMesh&&Kt.batching===!0||j.isBatchedMesh&&Kt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Kt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Kt.instancing===!1||!j.isInstancedMesh&&Kt.instancing===!0||j.isSkinnedMesh&&Kt.skinning===!1||!j.isSkinnedMesh&&Kt.skinning===!0||j.isInstancedMesh&&Kt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Kt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Kt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Kt.instancingMorph===!1&&j.morphTexture!==null||Kt.envMap!==Ot||tt.fog===!0&&Kt.fog!==_t||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==V.numPlanes||Kt.numIntersection!==V.numIntersection)||Kt.vertexAlphas!==Jt||Kt.vertexTangents!==ee||Kt.morphTargets!==jt||Kt.morphNormals!==pe||Kt.morphColors!==Pe||Kt.toneMapping!==Xe||Kt.morphTargetsCount!==ke)&&(we=!0):(we=!0,Kt.__version=tt.version);let Ln=Kt.currentProgram;we===!0&&(Ln=En(tt,Z,j));let _r=!1,Dn=!1,Ao=!1,We=Ln.getUniforms(),Yn=Kt.uniforms;if(At.useProgram(Ln.program)&&(_r=!0,Dn=!0,Ao=!0),tt.id!==A&&(A=tt.id,Dn=!0),_r||M!==D){At.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),We.setValue(B,"projectionMatrix",D.projectionMatrix),We.setValue(B,"viewMatrix",D.matrixWorldInverse);let Rn=We.map.cameraPosition;Rn!==void 0&&Rn.setValue(B,it.setFromMatrixPosition(D.matrixWorld)),Ft.logarithmicDepthBuffer&&We.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&We.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,Dn=!0,Ao=!0)}if(j.isSkinnedMesh){We.setOptional(B,j,"bindMatrix"),We.setOptional(B,j,"bindMatrixInverse");let wn=j.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),We.setValue(B,"boneTexture",wn.boneTexture,Ht))}j.isBatchedMesh&&(We.setOptional(B,j,"batchingTexture"),We.setValue(B,"batchingTexture",j._matricesTexture,Ht),We.setOptional(B,j,"batchingIdTexture"),We.setValue(B,"batchingIdTexture",j._indirectTexture,Ht),We.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&We.setValue(B,"batchingColorTexture",j._colorsTexture,Ht));let Zn=K.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&Q.update(j,K,Ln),(Dn||Kt.receiveShadow!==j.receiveShadow)&&(Kt.receiveShadow=j.receiveShadow,We.setValue(B,"receiveShadow",j.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Yn.envMap.value=Ot,Yn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Z.environment!==null&&(Yn.envMapIntensity.value=Z.environmentIntensity),Dn&&(We.setValue(B,"toneMappingExposure",w.toneMappingExposure),Kt.needsLights&&Xn(Yn,Ao),_t&&tt.fog===!0&&gt.refreshFogUniforms(Yn,_t),gt.refreshMaterialUniforms(Yn,tt,U,I,g.state.transmissionRenderTarget[D.id]),so.upload(B,Be(Kt),Yn,Ht)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(so.upload(B,Be(Kt),Yn,Ht),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&We.setValue(B,"center",j.center),We.setValue(B,"modelViewMatrix",j.modelViewMatrix),We.setValue(B,"normalMatrix",j.normalMatrix),We.setValue(B,"modelMatrix",j.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let wn=tt.uniformsGroups;for(let Rn=0,zh=wn.length;Rn<zh;Rn++){let Ts=wn[Rn];ft.update(Ts,Ln),ft.bind(Ts,Ln)}}return Ln}function Xn(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function So(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,Z,K){let tt=Lt.get(D);tt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Lt.get(D.texture).__webglTexture=Z,Lt.get(D.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:K,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){let K=Lt.get(D);K.__webglFramebuffer=Z,K.__useDefaultFramebuffer=Z===void 0};let To=B.createFramebuffer();this.setRenderTarget=function(D,Z=0,K=0){E=D,_=Z,y=K;let tt=!0,j=null,_t=!1,It=!1;if(D){let Ot=Lt.get(D);if(Ot.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(B.FRAMEBUFFER,null),tt=!1;else if(Ot.__webglFramebuffer===void 0)Ht.setupRenderTarget(D);else if(Ot.__hasExternalTextures)Ht.rebindTextures(D,Lt.get(D.texture).__webglTexture,Lt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let jt=D.depthTexture;if(Ot.__boundDepthTexture!==jt){if(jt!==null&&Lt.has(jt)&&(D.width!==jt.image.width||D.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(D)}}let Jt=D.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(It=!0);let ee=Lt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ee[Z])?j=ee[Z][K]:j=ee[Z],_t=!0):D.samples>0&&Ht.useMultisampledRTT(D)===!1?j=Lt.get(D).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[K]:j=ee,T.copy(D.viewport),C.copy(D.scissor),k=D.scissorTest}else T.copy($).multiplyScalar(U).floor(),C.copy(ct).multiplyScalar(U).floor(),k=Mt;if(K!==0&&(j=To),At.bindFramebuffer(B.FRAMEBUFFER,j)&&tt&&At.drawBuffers(D,j),At.viewport(T),At.scissor(C),At.setScissorTest(k),_t){let Ot=Lt.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,K)}else if(It){let Ot=Z;for(let Jt=0;Jt<D.textures.length;Jt++){let ee=Lt.get(D.textures[Jt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Jt,ee.__webglTexture,K,Ot)}}else if(D!==null&&K!==0){let Ot=Lt.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,K)}A=-1},this.readRenderTargetPixels=function(D,Z,K,tt,j,_t,It,qt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){At.bindFramebuffer(B.FRAMEBUFFER,Ot);try{let Jt=D.textures[qt],ee=Jt.format,jt=Jt.type;if(!Ft.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-tt&&K>=0&&K<=D.height-j&&(D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qt),B.readPixels(Z,K,tt,j,wt.convert(ee),wt.convert(jt),_t))}finally{let Jt=E!==null?Lt.get(E).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(D,Z,K,tt,j,_t,It,qt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot)if(Z>=0&&Z<=D.width-tt&&K>=0&&K<=D.height-j){At.bindFramebuffer(B.FRAMEBUFFER,Ot);let Jt=D.textures[qt],ee=Jt.format,jt=Jt.type;if(!Ft.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qt),B.readPixels(Z,K,tt,j,wt.convert(ee),wt.convert(jt),0);let Pe=E!==null?Lt.get(E).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Pe);let Xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qp(B,Xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.deleteBuffer(pe),B.deleteSync(Xe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,K=0){let tt=Math.pow(2,-K),j=Math.floor(D.image.width*tt),_t=Math.floor(D.image.height*tt),It=Z!==null?Z.x:0,qt=Z!==null?Z.y:0;Ht.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,It,qt,j,_t),At.unbindTexture()};let Px=B.createFramebuffer(),kx=B.createFramebuffer();this.copyTextureToTexture=function(D,Z,K=null,tt=null,j=0,_t=null){_t===null&&(j!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=j,j=0):_t=0);let It,qt,Ot,Jt,ee,jt,pe,Pe,Xe,ze=D.isCompressedTexture?D.mipmaps[_t]:D.image;if(K!==null)It=K.max.x-K.min.x,qt=K.max.y-K.min.y,Ot=K.isBox3?K.max.z-K.min.z:1,Jt=K.min.x,ee=K.min.y,jt=K.isBox3?K.min.z:0;else{let Zn=Math.pow(2,-j);It=Math.floor(ze.width*Zn),qt=Math.floor(ze.height*Zn),D.isDataArrayTexture?Ot=ze.depth:D.isData3DTexture?Ot=Math.floor(ze.depth*Zn):Ot=1,Jt=0,ee=0,jt=0}tt!==null?(pe=tt.x,Pe=tt.y,Xe=tt.z):(pe=0,Pe=0,Xe=0);let ke=wt.convert(Z.format),Kt=wt.convert(Z.type),He;Z.isData3DTexture?(Ht.setTexture3D(Z,0),He=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ht.setTexture2DArray(Z,0),He=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Z,0),He=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let we=B.getParameter(B.UNPACK_ROW_LENGTH),Ln=B.getParameter(B.UNPACK_IMAGE_HEIGHT),_r=B.getParameter(B.UNPACK_SKIP_PIXELS),Dn=B.getParameter(B.UNPACK_SKIP_ROWS),Ao=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ze.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ze.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ee),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let We=D.isDataArrayTexture||D.isData3DTexture,Yn=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){let Zn=Lt.get(D),wn=Lt.get(Z),Rn=Lt.get(Zn.__renderTarget),zh=Lt.get(wn.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,zh.__webglFramebuffer);for(let Ts=0;Ts<Ot;Ts++)We&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,j,jt+Ts),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(Z).__webglTexture,_t,Xe+Ts)),B.blitFramebuffer(Jt,ee,It,qt,pe,Pe,It,qt,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||Lt.has(D)){let Zn=Lt.get(D),wn=Lt.get(Z);At.bindFramebuffer(B.READ_FRAMEBUFFER,Px),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,kx);for(let Rn=0;Rn<Ot;Rn++)We?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zn.__webglTexture,j,jt+Rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zn.__webglTexture,j),Yn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,_t,Xe+Rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,_t),j!==0?B.blitFramebuffer(Jt,ee,It,qt,pe,Pe,It,qt,B.COLOR_BUFFER_BIT,B.NEAREST):Yn?B.copyTexSubImage3D(He,_t,pe,Pe,Xe+Rn,Jt,ee,It,qt):B.copyTexSubImage2D(He,_t,pe,Pe,Jt,ee,It,qt);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yn?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(He,_t,pe,Pe,Xe,It,qt,Ot,ke,Kt,ze.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(He,_t,pe,Pe,Xe,It,qt,Ot,ke,ze.data):B.texSubImage3D(He,_t,pe,Pe,Xe,It,qt,Ot,ke,Kt,ze):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,pe,Pe,It,qt,ke,Kt,ze.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,pe,Pe,ze.width,ze.height,ke,ze.data):B.texSubImage2D(B.TEXTURE_2D,_t,pe,Pe,It,qt,ke,Kt,ze);B.pixelStorei(B.UNPACK_ROW_LENGTH,we),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ln),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_r),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ao),_t===0&&Z.generateMipmaps&&B.generateMipmap(He),At.unbindTexture()},this.initRenderTarget=function(D){Lt.get(D).__webglFramebuffer===void 0&&Ht.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ht.setTextureCube(D,0):D.isData3DTexture?Ht.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ht.setTexture2DArray(D,0):Ht.setTexture2D(D,0),At.unbindTexture()},this.resetState=function(){_=0,y=0,E=null,At.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ze=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,Vc;function Gc(){return Vc||(Vc=new yi().load(Ze("stars.webp")),Vc.wrapS=nn),Vc}var ge={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},o={};for(let h in r)s[h]!==void 0&&(o[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:o});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},l2={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function od(n){let t=l2[n];if(!t)throw new Error("Unknown texture format "+n);return t}function Im(n){let t=od(n).sample;return t==="unfilterable-float"&&ge.hasFloat32Filterable?"float":t}var c2=0,js=class{constructor(t={}){this.id=c2++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return Im(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=ge.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;ge.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:o=null,x:a=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=od(this.format).bytes,h=r||Math.max(1,this.width>>e),u=o||Math.max(1,this.height>>e),f=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),d=t instanceof ArrayBuffer?t:t.buffer,p=t instanceof ArrayBuffer?0:t.byteOffset;ge.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:a,y:c,z:i}},d,{offset:p,bytesPerRow:h*l,rowsPerImage:u},{width:h,height:u,depthOrArrayLayers:f})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var Pm={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function h2(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!Pm[t[1]])throw new Error("Unsupported uniform type "+n);let e=Pm[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function km(n,t,e,i,s,r){let{base:o}=s,a=o.int?e:o.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){a[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(o.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){a[i]=r.r,a[i+1]=r.g,a[i+2]=r.b,o.n===4&&(a[i+3]=1);return}if(r.isVector2){a[i]=r.x,a[i+1]=r.y;return}if(r.isVector3){a[i]=r.x,a[i+1]=r.y,a[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){a[i]=r.x,a[i+1]=r.y,a[i+2]=r.z,a[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,o.n);c++)a[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var u2=0,xs=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=u2++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let a in e){let c=e[a],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,u=h2(l),f=u.base.align;r=Math.max(r,f),s=Math.ceil(s/f)*f;let d=u.count?Math.ceil(u.base.size/16)*16:u.base.size,p=u.count?d*u.count:u.base.size;this.layout[a]={offset:s,type:u,typeStr:l,stride:d,size:p},this.order.push(a),this.fields[a]={value:h!==void 0?h:d2(u)},s+=p}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let o=this;this.values=new Proxy({},{get:(a,c)=>o.fields[c]&&o.fields[c].value,set:(a,c,l)=>(o.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let o=0;o<r.length;o++){let{name:a,o:c,type:l,stride:h,count:u,n:f}=r[o],d=s[a].value;if(typeof d=="number"){(l.base.int?i:l.base.uint?e:t)[c]=d;continue}if(u){if(!d)continue;if(typeof d[0]=="number"){let p=l.base.int?i:l.base.uint?e:t,m=Math.min(u,d.length/f);for(let x=0;x<m;x++){let g=c+x*h,v=x*f,S=Math.min(f,d.length-v);for(let w=0;w<S;w++)p[g+w]=d[v+w]}}else{let p=Math.min(u,d.length);for(let m=0;m<p;m++)km(t,e,i,c+m*h,l,d[m])}}else km(t,e,i,c,l,d)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=ge.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let o=0;o<i.length;o++)if(i[o]!==s[o]){r=!0;break}return r&&(s.set(i),ge.queue.writeBuffer(e,0,this.data)),e}};function d2(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var Bm=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],f2=0,Hc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:o=null}){this.id=f2++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[o||p2(r.structName)]={uniform:r}),this.isShaderModule=!0}};function p2(n){return n[0].toLowerCase()+n.slice(1)}function m2(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function Lm(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,o=a=>{a=a.trim();let c;if(c=/^!\s*(\w+)$/.exec(a))return!Dm(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(a)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(a)?a.split("||").some(l=>o(l)):/&&/.test(a)?a.split("&&").every(l=>o(l)):Dm(t[a])};for(let a of e){let c=a.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),u;l[1]==="ifdef"?u=t[l[2].trim()]!==void 0:l[1]==="ifndef"?u=t[l[2].trim()]===void 0:u=o(l[2]),s.push({active:h&&u,taken:u,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],u=!h.taken&&o(l[1]);h.active=h.parent&&u,h.taken=h.taken||u;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(a)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function Dm(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function hi(n){return typeof n=="function"?n():n}function g2(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=hi(t.storage),o=t.access||"read",a=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:o==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:o==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${o==="read"?"read":"read_write"}> ${n}: ${a};`}}if(t.storageTexture){let r=hi(t.storageTexture),o=t.access||"write",a=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:o==="write"?"write-only":o==="read"?"read-only":"read-write",format:r.format,viewDimension:a}},decl:`var ${n}: texture_storage_${a.replace("-","_")}<${r.format}, ${o}>;`}}if(t.texture){let r=hi(t.texture),o=t.viewDimension||t.view?.dimension||r.defaultViewDimension,a=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(o);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${o.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:a,viewDimension:o,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function x2(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:hi(n.uniformBuffer)};if(n.storage){let t=hi(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return hi(n.storageTexture).view(n.view||{dimension:n.viewDimension||hi(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=hi(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?ge.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var Om=0,Vm=1,Gm=2,Hm=3,y2=4;function v2(n){return n.uniform?Om:n.uniformBuffer?Vm:n.storage?Gm:n.storageTexture||n.texture?Hm:y2}var _2=4,Fm=new Map;function b2(n,t){let e=JSON.stringify(n),i=Fm.get(e);return i||(i=ge.device.createBindGroupLayout({label:t,entries:n}),Fm.set(e,i)),i}var ua=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(a=>g2(a,t[a],e)),s)for(let a=0;a<this.names.length;a++){let c=this.described[a].layout,l=s[this.names[a]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let a=0;a<this.names.length;a++){let c=this.described[a];r.has(this.names[a])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=b2(this.described.map((a,c)=>({binding:c,...a.layout})),i),this.group=null;let o=this.names.length;this._specs=this.names.map(a=>t[a]),this._kinds=this._specs.map(v2),this._blocks=this._specs.filter(a=>a.uniform).map(a=>a.uniform),this._objs=new Array(o).fill(null),this._vers=new Array(o).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,o=e.length;for(let h=0;h<o;h++){let u=e[h],f=null,d=0;switch(i[h]){case Om:f=u.uniform;break;case Vm:f=hi(u.uniformBuffer);break;case Gm:f=hi(u.storage),f.getGPU&&(f.getGPU(),d=f.version);break;case Hm:f=hi(u.storageTexture||u.texture),f&&f.getGPU&&(f.getGPU(),d=f.version);break;default:f=u.sampler}s[h]=f,r[h]=d}let a=this._blocks;for(let h=0;h<a.length;h++)a[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let u=c[h];if(!(u===this._entry||!this._matches(u)))return this._entry=u,this.group=u.group,this.group}let l=new Array(o);for(let h=0;h<o;h++)l[h]={binding:h,resource:x2(e[h])};return this.group=ge.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>_2&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let o=0;o<e.length;o++)if(e[o]!==s[o]||i[o]!==r[o])return!1;return!0}},ad=null,ao=null;function Wm(n){ad=n,ao=null}function qm(n){if(ao||(ao={}),!ao[n]){let t={frame:{uniform:ad}};for(let[e,i,s]of Bm)t[e]={sampler:i,samplerType:s};ao[n]=new ua(t,n,"group0-"+n)}return ao[n]}var Um=new WeakMap;function Xm(n,t="render"){if(n===ad)return qm(t);let e=Um.get(n);if(e||Um.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,o]of Bm)i[s]={sampler:r,samplerType:o};e[t]=new ua(i,t,"group0-"+n.label)}return e[t]}function Ym({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:o=""}){let a=m2(n),c={};for(let m of a)for(let x in m.bindings){if(c[x]&&c[x]!==m.bindings[x]&&!M2(c[x],m.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${m.name})`);c[x]=m.bindings[x]}for(let m in t)c[m]=t[m];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let m="";for(let y of a)m+=y.code+`
`;let x=Lm(m+e,i),g=zm(x,"vs"),v=/@fragment\s+fn\s+fs\b/.test(x)?zm(x,"fs"):null;l={};for(let y in c)!g.has(y)&&(!v||v.has(y))?l[y]="fragment":v&&!v.has(y)&&g.has(y)&&(l[y]="vertex");h=new Set;let S=ge.limits||{},w=(S.maxUniformBuffersPerShaderStage||12)-2,b={vertex:S.maxStorageBuffersInVertexStage??4,fragment:S.maxStorageBuffersInFragmentStage??S.maxStorageBuffersPerShaderStage??8},_=(y,E)=>!l[y]||l[y]===E;for(let y of["fragment","vertex"]){let E=Object.keys(c).filter(T=>c[T].uniform&&_(T,y)&&!h.has(T)),A=Object.keys(c).filter(T=>(c[T].storage||h.has(T))&&_(T,y)).length;E.sort((T,C)=>(l[T]===y?0:1)-(l[C]===y?0:1));let M=E.length;for(let T of E){if(M<=w||A>=b[y])break;h.add(T),A++,M--}}}let u=new ua(c,s,r+".g1",l,h),f=qm(s),d=[...new Set([...f.structs(),...u.structs()])],p="";ge.features.has("shader-f16")&&i.F16&&(p+=`enable f16;
`),i.CLIP_DISTANCES&&(p+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(o)||(p+=`diagnostic( off, derivative_uniformity );
`),p+=o,p+=d.map(m=>m.wgsl).join(`
`)+`
`,p+=f.declarations(0)+`
`,p+=u.declarations(1)+`
`;for(let m of a)p+=`// ---- ${m.name}
${m.code}
`;return p+=e,{code:Lm(p,i),bindings:u,group0:f,modules:a}}function zm(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let f=n[h];if(f==="{")l++;else if(f==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,o=[t],a=new Set;for(;o.length;){let c=o.pop();if(!(a.has(c)||!e.has(c))){a.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!a.has(l)&&o.push(l)}}return r}function M2(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var Nm=new Map;function Zm(n,t){let e=Nm.get(n);return e||(e=ge.device.createShaderModule({label:t,code:n}),Nm.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(o=>o.type==="error");if(!s.length)return;let r=n.split(`
`);for(let o of s){let a=Math.max(0,o.lineNum-4),c=Math.min(r.length,o.lineNum+2),l=r.slice(a,c).map((h,u)=>`${a+u+1}${a+u+1===o.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${o.lineNum}:${o.linePos}): ${o.message}
${l}`)}}),e)}var YT=Math.PI/180,ZT=180/Math.PI,w2=[];for(let n=0;n<256;n++)w2[n]=(n<16?"0":"")+n.toString(16);var Kn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kn.prototype.isVector2=!0;var wi=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=S2}static slerpFlat(t,e,i,s,r,o,a){let c=new n().fromArray(i,s),l=new n().fromArray(r,o);c.slerp(l,a).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),u=Math.sin(s/2),f=Math.sin(r/2);switch(o){case"XYZ":this._x=h*c*l+a*u*f,this._y=a*u*l-h*c*f,this._z=a*c*f+h*u*l,this._w=a*c*l-h*u*f;break;case"YXZ":this._x=h*c*l+a*u*f,this._y=a*u*l-h*c*f,this._z=a*c*f-h*u*l,this._w=a*c*l+h*u*f;break;case"ZXY":this._x=h*c*l-a*u*f,this._y=a*u*l+h*c*f,this._z=a*c*f+h*u*l,this._w=a*c*l-h*u*f;break;case"ZYX":this._x=h*c*l-a*u*f,this._y=a*u*l+h*c*f,this._z=a*c*f-h*u*l,this._w=a*c*l+h*u*f;break;case"YZX":this._x=h*c*l+a*u*f,this._y=a*u*l+h*c*f,this._z=a*c*f-h*u*l,this._w=a*c*l-h*u*f;break;case"XZY":this._x=h*c*l-a*u*f,this._y=a*u*l-h*c*f,this._z=a*c*f+h*u*l,this._w=a*c*l+h*u*f;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+o)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,u=t._w;if(a<0&&(c=-c,l=-l,h=-h,u=-u,a=-a),a>=1)return this;let f=1-a*a;if(f<=Number.EPSILON){let g=1-e;return this._w=g*o+e*u,this._x=g*i+e*c,this._y=g*s+e*l,this._z=g*r+e*h,this.normalize()}let d=Math.sqrt(f),p=Math.atan2(d,a),m=Math.sin((1-e)*p)/d,x=Math.sin(e*p)/d;return this._w=o*m+u*x,this._x=i*m+c*x,this._y=s*m+l*x,this._z=r*m+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function S2(){}wi.prototype.isQuaternion=!0;var $m=new wi,re=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion($m.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($m.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};re.prototype.isVector3=!0;var Qs=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qs.prototype.isVector4=!0;var Ks=2001,ld=new re,ys=new re,Wc=new re,On=new re,T2=new wi,jm=new re(1,1,1),Qm=new re,ui=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/ld.setFromMatrixColumn(t,0).length(),r=1/ld.setFromMatrixColumn(t,1).length(),o=1/ld.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(Qm,T2.setFromEuler(t,!1),jm)}makeRotationFromQuaternion(t){return this.compose(Qm,t,jm)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ys.crossVectors(i,On),ys.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ys.crossVectors(i,On)),ys.normalize(),Wc.crossVectors(On,ys),s[0]=ys.x,s[4]=Wc.x,s[8]=On.x,s[1]=ys.y,s[5]=Wc.y,s[9]=On.y,s[2]=ys.z,s[6]=Wc.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],x=i[10],g=i[14],v=i[3],S=i[7],w=i[11],b=i[15],_=s[0],y=s[4],E=s[8],A=s[12],M=s[1],T=s[5],C=s[9],k=s[13],R=s[2],F=s[6],L=s[10],I=s[14],U=s[3],G=s[7],z=s[11],$=s[15];return r[0]=o*_+a*M+c*R+l*U,r[4]=o*y+a*T+c*F+l*G,r[8]=o*E+a*C+c*L+l*z,r[12]=o*A+a*k+c*I+l*$,r[1]=h*_+u*M+f*R+d*U,r[5]=h*y+u*T+f*F+d*G,r[9]=h*E+u*C+f*L+d*z,r[13]=h*A+u*k+f*I+d*$,r[2]=p*_+m*M+x*R+g*U,r[6]=p*y+m*T+x*F+g*G,r[10]=p*E+m*C+x*L+g*z,r[14]=p*A+m*k+x*I+g*$,r[3]=v*_+S*M+w*R+b*U,r[7]=v*y+S*T+w*F+b*G,r[11]=v*E+S*C+w*L+b*z,r[15]=v*A+S*k+w*I+b*$,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15],v=f*g-d*x,S=u*g-d*m,w=u*x-f*m,b=h*g-d*p,_=h*x-f*p,y=h*m-u*p;return e*(a*v-c*S+l*w)-i*(o*v-c*b+l*_)+s*(o*S-a*b+l*y)-r*(o*w-a*_+c*y)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],v=e*a-i*o,S=e*c-s*o,w=e*l-r*o,b=i*c-s*a,_=i*l-r*a,y=s*l-r*c,E=h*m-u*p,A=h*x-f*p,M=h*g-d*p,T=u*x-f*m,C=u*g-d*m,k=f*g-d*x,R=v*k-S*C+w*T+b*M-_*A+y*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(a*k-c*C+l*T)*F,t[1]=(s*C-i*k-r*T)*F,t[2]=(m*y-x*_+g*b)*F,t[3]=(f*_-u*y-d*b)*F,t[4]=(c*M-o*k-l*A)*F,t[5]=(e*k-s*M+r*A)*F,t[6]=(x*w-p*y-g*S)*F,t[7]=(h*y-f*w+d*S)*F,t[8]=(o*C-a*M+l*E)*F,t[9]=(i*M-e*C-r*E)*F,t[10]=(p*_-m*w+g*v)*F,t[11]=(u*w-h*_-d*v)*F,t[12]=(a*A-o*T-c*E)*F,t[13]=(e*T-i*A+s*E)*F,t[14]=(m*S-p*b-x*v)*F,t[15]=(h*b-u*S+f*v)*F,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,m=o*h,x=o*u,g=a*u,v=c*l,S=c*h,w=c*u,b=i.x,_=i.y,y=i.z;return s[0]=(1-(m+g))*b,s[1]=(d+w)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-w)*_,s[5]=(1-(f+g))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(p+S)*y,s[9]=(x-v)*y,s[10]=(1-(f+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),o=Math.hypot(s[4],s[5],s[6]),a=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=A2.copy(this),l=c.elements,h=1/r,u=1/o,f=1/a;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=u,l[5]*=u,l[6]*=u,l[8]*=f,l[9]*=f,l[10]*=f,e.setFromRotationMatrix(c),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ks,c=!0){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,m,x=o===1/0;if(c){if(a!==Ks)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");p=x?0:r/(o-r),m=x?r:o*r/(o-r)}else a===Ks?(p=x?-1:-o/(o-r),m=x?-r:-o*r/(o-r)):(p=x?-1:-(o+r)/(o-r),m=x?-2*r:-2*o*r/(o-r));return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ks,c=!0){let l=this.elements,h=1/(e-t),u=1/(i-s),f=1/(o-r),d=(e+t)*h,p=(i+s)*u,m,x;return c?(m=o*f,x=f):a===Ks?(m=-r*f,x=-f):(m=-(o+r)*f,x=-2*f),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};ui.prototype.isMatrix4=!0;var A2=new ui;var Km=new ui,Jm=new wi,lo=n=>Math.max(-1,Math.min(1,n)),da=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=E2}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10],p=.9999999;switch(e){case"XYZ":this._y=Math.asin(lo(a)),Math.abs(a)<p?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lo(h)),Math.abs(h)<p?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lo(f)),Math.abs(f)<p?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lo(u)),Math.abs(u)<p?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lo(c)),Math.abs(c)<p?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lo(o)),Math.abs(o)<p?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Km.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Km,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function E2(){}da.DEFAULT_ORDER="XYZ";da.prototype.isEuler=!0;var Js=class n{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=s[0],x=s[3],g=s[6],v=s[1],S=s[4],w=s[7],b=s[2],_=s[5],y=s[8];return r[0]=o*m+a*v+c*b,r[3]=o*x+a*S+c*_,r[6]=o*g+a*w+c*y,r[1]=l*m+h*v+u*b,r[4]=l*x+h*S+u*_,r[7]=l*g+h*w+u*y,r[2]=f*m+d*v+p*b,r[5]=f*x+d*S+p*_,r[8]=f*g+d*w+p*y,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=f*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1)}scale(t,e){return this.premultiply(cd.makeScale(t,e))}rotate(t){return this.premultiply(cd.makeRotation(-t))}translate(t,e){return this.premultiply(cd.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};Js.prototype.isMatrix3=!0;var cd=new Js;var Si="srgb",pa="srgb-linear",tr=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Vn=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,fa=n=>Math.max(0,Math.min(1,n)),R2=(n,t)=>(n%t+t)%t;function hd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qc={h:0,s:0,l:0},Ti=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=pa){return s===Si&&(t=tr(t),e=tr(e),i=tr(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=pa){if(t=R2(t,1),e=fa(e),i=fa(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;return this.setRGB(hd(o,r,t+1/3),hd(o,r,t),hd(o,r,t-1/3),s)}setStyle(t,e=Si){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(ud[t.toLowerCase()]!==void 0)return this.setHex(ud[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}copyLinearToSRGB(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=Si){let e=this.r,i=this.g,s=this.b;return t===Si&&(e=Vn(e),i=Vn(i),s=Vn(s)),Math.round(fa(e)*255)*65536+Math.round(fa(i)*255)*256+Math.round(fa(s)*255)}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pa){let i=this.r,s=this.g,r=this.b;e===Si&&(i=Vn(i),s=Vn(s),r=Vn(r));let o=Math.max(i,s,r),a=Math.min(i,s,r),c=0,l=0,h=(a+o)/2;if(a!==o){let u=o-a;l=h<=.5?u/(o+a):u/(2-o-a),o===i?c=(s-r)/u+(s<r?6:0):o===s?c=(r-i)/u+2:c=(i-s)/u+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pa){return t.r=this.r,t.g=this.g,t.b=this.b,e===Si&&(t.r=Vn(t.r),t.g=Vn(t.g),t.b=Vn(t.b)),t}getStyle(t=Si){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(qc),this.setHSL(qc.h+t,qc.s+e,qc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};Ti.prototype.isColor=!0;var ud={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};Ti.NAMES=ud;var Ai=new re,Zi=Array.from({length:8},()=>new re),er=class n{constructor(t=new re(1/0,1/0,1/0),e=new re(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return Ai.copy(e).multiplyScalar(.5),this.min.copy(t).sub(Ai),this.max.copy(t).add(Ai),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(Ai.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),t0.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(t0)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return Zi[0].set(e.x,e.y,e.z).applyMatrix4(t),Zi[1].set(e.x,e.y,i.z).applyMatrix4(t),Zi[2].set(e.x,i.y,e.z).applyMatrix4(t),Zi[3].set(e.x,i.y,i.z).applyMatrix4(t),Zi[4].set(i.x,e.y,e.z).applyMatrix4(t),Zi[5].set(i.x,e.y,i.z).applyMatrix4(t),Zi[6].set(i.x,i.y,e.z).applyMatrix4(t),Zi[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(Zi)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};er.prototype.isBox3=!0;var t0=new er;var C2=new er,dd=new re,ma=class n{constructor(t=new re,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):C2.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dd.subVectors(t,this.center);let e=dd.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dd,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};ma.prototype.isSphere=!0;var e0=new re,I2=new re,P2=new Js,ga=class n{constructor(t=new re(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=e0.subVectors(i,e).cross(I2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||P2.getNormalMatrix(t),s=this.coplanarPoint(e0).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};ga.prototype.isPlane=!0;var Xc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let o=this.getPoint(r/t);s+=o.distanceTo(i),e.push(s),i=o}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],o=0,a=s-1;for(;o<=a;){let u=Math.floor(o+(a-o)/2),f=i[u]-r;if(f<0)o=u+1;else if(f>0)a=u-1;else{a=u;break}}let c=a;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new re){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),o=this.getPoint(s),a=this.getPoint(r);return e.copy(a).sub(o).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new re,s=[],r=[],o=[],a=new re,c=new ui;for(let d=0;d<=t;d++)s[d]=this.getTangentAt(d/t,new re);r[0]=new re,o[0]=new re;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Math.max(-1,Math.min(1,s[d-1].dot(s[d]))));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}};function n0(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function fd(n,t,e,i,s,r){n0(n,e,i,r*(i-t),r*(s-e))}function pd(n,t,e,i,s,r,o,a){let c=(e-t)/r-(i-t)/(r+o)+(i-e)/o,l=(i-e)/o-(s-e)/(o+a)+(s-i)/a;c*=o,l*=o,n0(n,e,i,c,l)}var md=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),gd=[0,0,0,0],xd=[0,0,0,0],yd=[0,0,0,0],L2=new re,D2=new re,Yc=class n extends Xc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new re){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:c=L2.subVectors(i[0],i[1]).add(i[0]);let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:l=D2.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);p<1e-4&&(p=1),d<1e-4&&(d=p),m<1e-4&&(m=p),pd(gd,c.x,h.x,u.x,l.x,d,p,m),pd(xd,c.y,h.y,u.y,l.y,d,p,m),pd(yd,c.z,h.z,u.z,l.z,d,p,m)}else fd(gd,c.x,h.x,u.x,l.x,this.tension),fd(xd,c.y,h.y,u.y,l.y,this.tension),fd(yd,c.z,h.z,u.z,l.z,this.tension);return e.set(md(gd,a),md(xd,a),md(yd,a))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};Yc.prototype.isCatmullRomCurve3=!0;var F2=new Float32Array(1),ZA=new Uint32Array(F2.buffer);var U2={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new re],near:["f32",.1],prevCameraPos:["vec3f",new re],far:["f32",6e4],resolution:["vec2f",new Kn(1,1)],invResolution:["vec2f",new Kn(1,1)],outputResolution:["vec2f",new Kn(1,1)],jitter:["vec2f",new Kn],prevJitter:["vec2f",new Kn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new re(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new Ti(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new Ti(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new Ti(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new re(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new re(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Kn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new Qs]};var xa=new xs("Frame",U2,{label:"frame"});Wm(xa);var _n=xa.fields,CE={time:_n.time,dt:_n.dt,seaLevel:_n.seaLevel,sunDir:_n.sunDir,sunColor:_n.sunColor,skyIrradiance:_n.skyIrradiance,horizonColor:_n.horizonColor,waterAbsorption:_n.waterAbsorption,waterScattering:_n.waterScattering,cameraUnderwater:_n.cameraUnderwater,cameraWaterHeight:_n.cameraWaterHeight,exposure:_n.exposure,windDir:_n.windDir,windSpeed:_n.windSpeed,night:_n.night,envIntensity:_n.envIntensity};var IE=new ui;var i0=new Hc({name:"common",code:`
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
`});function s0(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var z2=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,nr=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:o="none",defines:a={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:u=0,writeMasks:f=null,blends:d=null}){this.label=t,this.colorFormats=r;let p=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,m=Ym({modules:[i0,...e],bindings:i,code:z2.replace("FS_DEPTH",u.toFixed(6))+p,defines:a,stage:"render",label:t});this.source=m.code,this.bindings=m.bindings;let x=Zm(m.code,t),g={label:t,layout:ge.device.createPipelineLayout({bindGroupLayouts:[m.group0.layout,m.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((v,S)=>({format:v,blend:s0(d?d[S]:S===0?o:"none"),writeMask:f?f[S]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(g.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=ge.renderPipeline(g),this.timestampWrites=null}get pipeline(){return ge.ready(this.handle)}draw(t,e=xa){t.setPipeline(ge.ready(this.handle)),t.setBindGroup(0,Xm(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=xa,depthView:r=null,encoder:o=ge.getEncoder()}={}){let a=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:a.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=o.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var r0=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
`;var B2=22;var co=1e3,_d=4e4,Ei=48,ir=(n,t,e,i)=>{let s=(n-t)/(n<t?e:i);return Math.exp(-.5*s*s)};function bd(n){let t=0,e=0,i=0;for(let o=360;o<=830;o++){let a=1/(o**5*(Math.exp(14388e3/(o*n))-1));t+=a*(1.056*ir(o,599.8,37.9,31)+.362*ir(o,442,16,26.7)-.065*ir(o,501.1,20.4,26.2)),e+=a*(.821*ir(o,568.8,46.9,40.5)+.286*ir(o,530.9,16.3,31.1)),i+=a*(1.217*ir(o,437,11.8,36)+.681*ir(o,459,26,13.8))}let s=[3.2404542*t-1.5371385*e-.4985314*i,-.969266*t+1.8760108*e+.041556*i,.0556434*t-.2040259*e+1.0572252*i].map(o=>Math.max(o,0)),r=Math.max(...s)||1;return s.map(o=>o/r)}var O2=Array.from({length:Ei},(n,t)=>bd(co*(_d/co)**(t/(Ei-1)))),o0=n=>O2.map(t=>n+"("+t.map(e=>e.toFixed(5)).join(",")+")").join(","),a0=`var<private> BB: array<vec3f,${Ei}> = array<vec3f,${Ei}>(${o0("vec3f")});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${co.toFixed(1)})/${Math.log(_d/co).toFixed(6)},0.,1.)*${(Ei-1).toFixed(1)};
 let i=u32(min(floor(x),${(Ei-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`,l0=`const vec3 BB[${Ei}]=vec3[${Ei}](${o0("vec3")});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${co.toFixed(1)})/${Math.log(_d/co).toFixed(6)},0.,1.)*${(Ei-1).toFixed(1)};
 int i=int(min(floor(x),${(Ei-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`;function V2(n){let t=Math.acos(n);return[2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]}function G2(n,t,e=Ge(t)){if(n<e)return 0;let i=Math.sqrt(n),s=Math.sqrt(e),[r,o,a]=V2(t),c=(h,u,f)=>Math.abs(h)<1e-6?0:3*(h-t)**2/(h*(h-u)*(h-f))*Math.log((i-h)/(s-h)),l=i-s-1.5*t*Math.log(i/s)-c(r,o,a)-c(o,r,a)-c(a,r,o);return 1.5*Math.max(l,0)/(i**4*(i**3-3*i+2*t))}var vd=new Map;function Zc(n){let t=n.toFixed(4);if(!vd.has(t)){let e=Ge(n),i=0;for(let s=0;s<2e3;s++)i=Math.max(i,G2(e+(B2-e)*s/1999,n,e));vd.set(t,i>0?1/i:1)}return vd.get(t)}var H2=r0.replace("//BLACKBODY",a0),ya=[0,0,0,1],W2=9,q2=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`,c0=async n=>{let t=await createImageBitmap(await(await fetch(Ze(n))).blob()),{width:e,height:i}=t,s=new js({width:e,height:i,usage:["sample","copyDst","render"]});return ge.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function h0(n=!1){let t=document.createElement("canvas");t.id="starfield",await ge.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(ge.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new js({format:ge.format,usage:["render","copySrc"]}));let[o,a]=await Promise.all([c0("milkyway.jpg"),c0("stars.webp")]),c=new js({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new xs("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32",norm:"f32",brightness:"f32"}),h=new nr({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:o},points:{texture:a},grain:{texture:c}},code:H2}),u=()=>new js({format:"rgba16float",usage:["sample","render"]}),f=u(),d=u(),p=u(),m=Array.from({length:6},u),x=new nr({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:f},prev:{texture:()=>d}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),g=m.map((E,A)=>new nr({label:"Bloom "+A,bindings:{src:{texture:()=>A?m[A-1]:p}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),v={hole:{uniform:l},hdr:{texture:()=>p},grain:{texture:c}};m.forEach((E,A)=>v["mip"+A]={texture:E});let S=new nr({label:"Filmic response",bindings:v,colorFormats:[ge.format],code:`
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
 }`+q2});if(await ge.pipelinesReady(),[h,x,...g,S].some(E=>!E.pipeline))throw new Error("starfield pipeline unavailable");let w="",b=0,_=!1;ge.device.lost.then(()=>_=!0),ge.device.addEventListener("uncapturederror",()=>_=!0);let y=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let E of[f,d,p,...m])E.destroy();w="",b=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(E,A,M,T,C,k,R,F,L,I,U,G){if(_)throw new Error("WebGPU device lost");if(e)return;(E!==t.width||A!==t.height)&&(t.width=E,t.height=A);let z=Math.max(2,Math.round(E*U)),$=Math.max(2,Math.round(A*U)),ct=G+[...M.elements,E,A,z,C,k,R].map(st=>st.toFixed(5)).join(",");b=w===ct?b+1:0,w=ct,f.resize(z,$),p.resize(E,A),d.resize(E,A);let[Mt,Gt]=y[b%8];Object.assign(l.values,{camera:M,span:[T.x,-T.y],jitter:[Mt/z,Gt/$],spin:k,radius:C,latitude:R,inner:F,delta:G==="ultra"?.057:G==="economy"?.16:b>2?.069:U<.88?.146:.102,t:L,history:Math.min(.84,b/(b+1)),exposure:I,norm:Zc(k),brightness:W2}),ge.beginFrame(),h.render({colorViews:[f],clear:ya}),x.render({colorViews:[p],clear:ya});for(let st=0;st<m.length;st++){let X=m[st];X.resize(Math.max(E>>st+1,2),Math.max(A>>st+1,2)),g[st].render({colorViews:[X],clear:ya})}if(n){s.resize(E,A)&&(i?.destroy(),i=null);let st=Math.ceil(E/64)*256;i??=ge.device.createBuffer({size:st*A,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),S.render({colorViews:[s],clear:ya}),ge.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:st},[E,A])}else S.render({colorViews:[ge.context.getCurrentTexture().createView()],clear:ya});ge.submit(),[d,p]=[p,d],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let st=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(st,st.length/(A*4),A),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{_=!0})):t.dataset.ready||(t.dataset.ready="pending",ge.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{_=!0}))}}}var u0=`in vec2 uv0;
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
`;var d0=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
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
`;var f0=`precision highp float;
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
`;var $2=`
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
 }`;function p0(n,t,e,i){let s=new ro(n),r={stars:{value:e},galaxy:{value:i},L:{value:new H(0,0,1)},tint:{value:new Wt},power:{value:1},disk:{value:1}},o=new Hi;o.add(new te(new yn(10,32,16),new Re({uniforms:r,side:je,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:$2})));let a=null,c=null;return{clear(){a&&(a.dispose(),a=null),c=null,t.environment=null},update(l,h,u,f,d){if(!e.image?.width||!i.image?.width||c&&c.key===d&&c.size===f)return;r.tint.value.copy(l),r.power.value=h,r.disk.value=u;let p=a;a=s.fromScene(o,0,.1,100,{size:f}),p&&p.dispose(),t.environment=a.texture,c={size:f,key:d}},dispose(){this.clear(),s.dispose()}}}var j2=f0.replace("//BLACKBODY",l0),q=(...n)=>new H(...n),mt=Pt.clamp,Fe=n=>1+Math.sqrt(1-n*n);function Ge(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var Q2="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function m0(n){let t=new Bc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),o=null,a=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(a=!0,h0(!!s).then(ht=>{o=ht,n.before(ht.canvas)}).catch(ht=>console.warn("Using WebGL 2",ht)).finally(()=>a=!1)),c==="webgl"&&(s=!1);let l=new Hi,h=new hn(54,1,.025,1e5),u=new yi,f=u.load(Ze("orbit.webp")),d=Gc(),p=null,m=u.load(Ze("milkyway.jpg"));m.wrapS=nn;let x=p0(t,l,d,m),g=new xn(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,bi);g.wrapS=g.wrapT=nn,g.magFilter=g.minFilter=Ye,g.needsUpdate=!0;let v=(ht=1)=>new jn(1,1,{count:ht,type:gs,depthBuffer:!1}),S=v(2),w=v(),b=Array.from({length:6},()=>[v(),v()]),_={basis:{value:new ne},size:{value:new Zt},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function y(ht,ot){let dt={..._};for(let Vt in ot)dt[Vt]={value:ot[Vt]};let vt=new Re({glslVersion:ca,vertexShader:Q2,fragmentShader:ht,uniforms:dt,depthWrite:!1,depthTest:!1}),B=new te(new cn(2,2),vt);return B.frustumCulled=!1,B}let E=y(d0),A=y(j2,{disks:S.textures[0],skies:S.textures[1],galaxy:p,stars:d,grit:g,norm:1,brightness:9}),M=new ne().setFromMatrix4(new Xt().makeRotationFromEuler(new ce(-.114,.072,-.145,"ZXY"))).transpose(),T=y(u0,{home:M,wide:f,field:d,exposure:1}),C=y(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new Zt}),k=y(`in vec2 uv0;out vec4 color;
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
 }`,{src:w.texture,grit:g,exposure:1.04,...Object.fromEntries(b.map((ht,ot)=>["b"+ot,ht[1].texture]))}),R="adaptive",F="Initializing",L,I,U="",G=0,z=s?.34:.95;function $(){let ht=R==="ultra",ot=R==="economy",dt=ht?s?235e4:6e6:ot?11e5:s?145e4:34e5,vt=ht?1.42:ot?.74:1,B=ht?2.75:ot?1.1:s?1.35:2,Vt=Math.min(devicePixelRatio*vt,B,Math.sqrt(dt/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));L=Math.round(innerWidth*Vt),I=Math.round(innerHeight*Vt),t.setSize(L,I,!1),h.aspect=L/I,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Ct=2*Math.tan(h.fov*Math.PI/360);_.size.value.set(Ct*h.aspect,Ct),U=""}t.autoClear=!1,$(),window.addEventListener("resize",$);function ct(ht=1){let ot=t.toneMapping,dt=t.toneMappingExposure;t.toneMapping=Kl,t.toneMappingExposure=1.04*ht,t.render(l,h),t.toneMapping=ot,t.toneMappingExposure=dt}function Mt(ht,ot){t.setRenderTarget(ot),t.render(ht,h)}let Gt=0;function st(ht,ot,dt,vt,B,Vt=1,Ct=!1,Ft=!1){let At=_.basis.value;At.setFromMatrix4(new Xt().makeRotationFromQuaternion(B)),_.r0.value=ot,_.elev.value=vt,_.a.value=dt;let Qt=R==="ultra",Lt=R==="economy",Ht=Qt?1:Lt?.48:s?.66:z;if(Ft){F="WebGL 2 \xB7 Solar System",T.material.uniforms.exposure.value=-1,Mt(T,null),t.clearDepth(),ct(),U="";return}if(o)try{if(o.render(L,I,At,_.size.value,ot,dt,vt,Ge(dt),ht,Vt,Ht,R),o.canvas.dataset.ready==="yes"){F="starfield \xB7 WebGPU",t.setRenderTarget(null),t.clear(),ct(Vt);return}}catch(Y){o.canvas.remove(),o=null,console.warn("WebGL 2 fallback",Y)}if(!r||a||o||s&&!Ct&&!Qt&&Math.abs(dt-.94)<.001){F=a?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",T.material.uniforms.exposure.value=Vt,Mt(T,null),t.clearDepth(),ct(o?1:Vt),U="";return}F="WebGL 2 \xB7 Kerr tracer",p||(p=u.load(Ze("milkyway.jpg")),p.wrapS=nn,A.material.uniforms.galaxy.value=p);let Ie=[...At.elements,ot,dt,vt,L,I].map(Y=>Y.toFixed(5)).join(","),_e=Ie!==U;Gt=_e?0:Gt+1;let N=Gt===2&&!Lt&&!Qt;A.material.uniforms.norm.value=Zc(dt);let P=_;if(P.a.value=dt,P.inner.value=Ge(dt),P.r0.value=ot,P.time.value=ht,P.elev.value=vt,_e||N||Ct){let Y=N||Ct?Math.min(1,(s?900:2300)/L):Qt?1:s?Math.min(.4,z):Ht,et=Math.round(L*Y),gt=Math.round(I*Y);S.setSize(et,gt),w.setSize(et,gt),P.stepAngle.value=N||Ct||Qt?.052:s||Lt||z<.89?.154:.102,Mt(E,S),U=Ie}if(_e||N||Ct||!s||ht-G>.5){Mt(A,w),G=ht;let Y=w,et=C.material.uniforms;b.forEach(([gt,nt],Bt)=>{let V=Math.max(2,w.width>>Bt+1),rt=Math.max(2,w.height>>Bt+1);gt.setSize(V,rt),nt.setSize(V,rt),et.src.value=Y.texture,et.shift.value.set(.82/V,0),Mt(C,gt),et.src.value=gt.texture,et.shift.value.set(0,.82/rt),Mt(C,nt),Y=nt})}k.material.uniforms.exposure.value=Vt,Mt(k,null),t.clearDepth(),ct()}function X(ht){let ot=!ht||R==="ultra"?1:R==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(z*10)/10)),dt=Math.round(L*ot),vt=Math.round(I*ot);(n.width!==dt||n.height!==vt)&&t.setSize(dt,vt,!1)}function J(){for(let ht of[S,w,...b.flat()])ht.dispose();o?.suspend(),p&&(p.dispose(),A.material.uniforms.galaxy.value=null,p=null),x.clear(),d.dispose(),f.dispose(),g.dispose(),t.renderLists.dispose(),U="",Gt=0,F="Local atmosphere \xB7 WebGL 2"}function it(){o?.canvas.remove(),o=null,U="",$()}return{renderer:t,camera:h,scene:l,render:st,ships:ct,environment:x,hdr:r,suspend:J,surfaceSize:X,slow:s,restore:it,profile:ht=>{R=ht,$()},ultra:()=>R==="ultra",backend:()=>F+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>f.image?.width,quality:ht=>z=ht}}var $i=(...n)=>new H(...n),$c=$i(0,0,1),K2=.4,jc=n=>3.6+n.strength*2.7,J2=$i(0,0,5.79),tM=$i(0,0,9.21);function Md(n){let t=!1,e=!1;for(let i of n.damage)i.station&&i.station.distanceTo(J2)<jc(i)&&(t=!0),i.ship&&i.ship.distanceTo(tM)<jc(i)&&(e=!0);return t?"portbroken":e?"collarbroken":""}var wd=n=>{let t=n.sections.E12;return!!t?.area&&t.pressure<60},Sd=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;Sd.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}Sd.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var eM=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function g0(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,o,a,c]of eM){let l=$i(r,o,a).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,u,f,d,p]of Sd){if(Math.abs(l.z)>p+c)continue;let m=Math.cos(h),x=Math.sin(h),g=l.x*m+l.y*x-u,v=-l.x*x+l.y*m;if(Math.abs(g)>f+c||Math.abs(v)>d+c)continue;let S=$i(g,v,l.z);S.sub(S.clone().clamp($i(-f,-d,-p),$i(f,d,p)));let w=c-S.length();if(w<=0||w<=s?.pen)continue;S.lengthSq()||S.set(0,0,l.z>=0?1:-1),S.normalize().applyAxisAngle($c,h),s={point:l.clone().addScaledVector(S,-c).applyQuaternion(n.stationQ),pen:w,normal:S.applyQuaternion(n.stationQ)}}}return s}function Qc(n,t,e,i){let s=i.normal,r=i.point,o=n.dockAxis.clone().cross(r).multiplyScalar(e),a=n.vel.clone().multiplyScalar(t).sub(o),c=Math.max(0,-a.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<K2||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*a.length()),h=Math.min(1,l/18),u=n.body[1].clone().multiplyScalar(t).add(r),f={t:n.t,n:s,velocity:o,origin:u,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:u.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};sM(n,f,l,a,t,e),n.damage.push(f);let d=n.auto?.id===1&&!n.linked&&Md(n);d&&(n.stopAuto(!0),n.say(d)),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector($i(.17,.3,-.25),h);let p=n.sections.R0;if(p&&p.integrity<=0){Td(n,t,s);return}if(n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.message("Ranger disabled \xB7 Engines lost \xB7 Cabin "+(p?.area?"breached":"intact"),7)}function Td(n,t,e=null){n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let i=$i(0,1,0).applyQuaternion(n.q),s=n.pos.clone().multiplyScalar(t).addScaledVector(i,2.5),r=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(i,e?2.2:.6);e&&(s.addScaledVector(e,2),r.addScaledVector(e,1.1)),n.eva={pos:s,drift:r,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message(e?"Cabin destroyed \xB7 Thrown clear \xB7 Suit on emergency oxygen":"Hatch open \xB7 Clear of the Ranger \xB7 Suit on emergency oxygen",5)}function x0(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new se().setFromEuler(new ce((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new se().setFromEuler(new ce(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var y0=12e5,va=25e3,Kc=y0*24**2,nM=Kc*.56,iM=101.325;function v0(n,t,e,i){let s=e.clone().divideScalar(y0);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/Kc}function sM(n,t,e,i,s,r){let o=t.station,a=t.ship,c=Math.hypot(o.x,o.y)>17?(Math.round(Math.atan2(o.y,o.x)*6/Math.PI)+12)%12:o.x>5?13:12,l=a.z>4.5?Math.abs(a.x)>1.55?a.x>0?3:2:1:Math.abs(a.x)>3.6?a.x>0?5:4:0,h="E"+c,u="R"+l;t.hits=[h,u],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(Kc*r));for(let x of t.hits){let g=x[0]==="R",v=n.sections[x]??={integrity:100,pressure:g&&l>1?null:iM,area:0,volume:g?l===0?78:13:c===12?65:c===13?100:350},S=v.integrity;v.integrity=Math.max(0,S-(g?100:83)*Math.min(1,e/18)**1.35),v.integrity<=82&&v.pressure!==null&&(v.area+=6e-4+.18*((100-v.integrity)/100)**3,v.arm=(g?a:o).clone(),v.normal=t.n.clone().multiplyScalar(g?-1:1).applyQuaternion((g?t.shipQ:t.stationQ).clone().invert()))}let f=o.clone().applyQuaternion(t.stationQ),p=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(p,-1/s);let m=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(p).multiplyScalar(va);if(n.sections[h].area>0){let x=va*.9*t.strength;m.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/va/s)}v0(n,f,m,s)}function Ad(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let o=r.pressure;r.pressure=o*Math.exp(-t*196*r.area/r.volume);let a=(o-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-a*318),u=r.arm.clone().applyQuaternion(l);c||n.linked?v0(n,u,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(va*e)),n.omega.addScaledVector(u.cross(h).applyQuaternion(n.q.clone().invert()),1/(va*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),o=n.momentum.length()/nM,a=new se().setFromAxisAngle(r,o*t);n.mount.premultiply(a).multiply(new se().setFromAxisAngle($c,-o*t)).normalize();let c=$c.clone().applyQuaternion(n.mount),l=new se().setFromUnitVectors(c,r);n.mount.premultiply(new se().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot($c.clone().applyQuaternion(n.mount))/Kc}n.spinBias+=t*(n.stationSpin-i)}}var di={z:5.56,radius:.65,rim:.775,outerY:-1.062},Ed=.86,Rd=.483,ho=[-Ed,1.304,Rd-.032],Cd=[0,1.438,-26.19],_0=3.194,vs=8.205;function Id(n){return n?-.82:-.988}var b0=18.5/178.39099;var Pd=(n,t=!1)=>(t?.017:.005)*n;var uo=.17600000000000002;function M0(n){let t=.2358/uo;return n<.2358*t?2*Math.sqrt(n/uo):n/.2358+t}function w0(n,t){let e=M0(t),i=Math.min(.2358,uo*e/2),s=i/uo;n=Math.min(Math.max(n,0),e);let r=n<s?.5*uo*n*n:n>e-s?t-.5*uo*(e-n)**2:.5*i*s+i*(n-s);return t>0?r/t:1}var Jc=.24,kd=18e-5,sr=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*Jc+e.seconds*kd,.12);function _a(n,t,e,i,s=!1,r=null,o=null,a=100){let c=n.clone(),l=[],h=0,u=null,f=r?.clone()||n.clone().setScalar(0);function d(I,U,G={}){l.push({start:c,end:c,length:0,time:h,seconds:I,rate0:0,rate1:0,label:U,...G}),h+=I}f.length()*i>.001&&(d(2,"Arresting drift",{brake:!0}),l[0].rate0=f.length()*i,c=c.clone().addScaledVector(f,1/4.4));let p=c.clone().sub(t).multiplyScalar(i),m=p.dot(e),x=p.clone().addScaledVector(e,-m);function g(I,U,G,z){let $=I.distanceTo(c)*i;if($<1e-5)return;let ct=2*$/(U+G),Mt=I.clone().sub(c).normalize().multiplyScalar((G-U)/ct);l.push({start:c,end:I,length:$,time:h,seconds:ct,rate0:U,rate1:G,label:z,accel:Mt}),h+=ct,c=I}function v(I,U,G){let z=Math.min(U,Math.sqrt(I.distanceTo(c)*i*.022)),$=c.clone();g($.clone().lerp(I,.15),0,z,G),g($.clone().lerp(I,.85),z,z,G),g(I,z,0,G)}let S=I=>t.clone().addScaledVector(e,I/i),w=c.distanceTo(t)*i,b=s?86:Math.max(15,Math.min(105,w)),_=S(b),y=_.clone().sub(c).multiplyScalar(i),E=p.clone().addScaledVector(y,Math.max(0,Math.min(1,-p.dot(y)/Math.max(y.lengthSq(),1e-10)))),A=(m<0||m<46&&x.length()>3)&&E.length()<45;if(A){let I=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),U=55;if(w<65)v(S(m).addScaledVector(I,55/i),1.5,"Ring clearance");else for(;U<400;U+=5){let G=y.clone().addScaledVector(I,U);if(p.clone().addScaledVector(G,Math.max(0,Math.min(1,-p.dot(G)/G.lengthSq()))).length()>45)break}_.addScaledVector(I,U/i)}let M=c.distanceTo(_)*i,T=Math.max(0,a-sr({legs:l})-1.6),C=Pd(i,!0),k=Math.min(.12*i,Math.sqrt(M*C),T/(2*Jc));if(M>=36&&w>105&&k>.5){let ht=function(B,Vt,Ct,Ft,At,Qt={}){g(B,Vt,Ct,At),Object.assign(l.at(-1),{drive:Ft,boost:!0,...Qt})},I=M0(Math.PI),U=I+1.5,G=Math.min(k,(-U+Math.sqrt(U*U+4*M/C))*C/2),z=G/C,$=c.clone(),ct=_.clone().sub($).normalize(),Mt=.5*G*z,Gt=B=>$.clone().addScaledVector(ct,B/i),st=h,X=o?ct.clone().set(0,0,-1).applyQuaternion(o):null,J=X?o.clone().setFromUnitVectors(X,ct).multiply(o):null,it=X?Math.max(1.5,.9+X.angleTo(ct)*6):21;d(it,"Aligning for burn"),ht(Gt(Mt),0,G,1,"Main burn");let ot=G*U;M-2*Mt>ot+.5&&ht(Gt(M-Mt-ot),G,G,0,"Coasting");let dt=h+.5;ht(Gt(M-Mt),G,G,0,"Flipping"),ht(_,G,0,1,"Braking burn",{brakeBurn:!0}),d(2.6,"Settling",{drive:0,boost:!0});let vt=Math.max(3,.9+ct.clone().negate().angleTo(e)*6);u={dir:ct,turnStart:st,turnSeconds:it,pointing:J,flipStart:dt,flipSeconds:I,settle:vt,finish:h,peak:G}}else M>1e-5&&v(_,2.4,"Rendezvous");let R=u?.finish||0,F=u?.settle||21;h-R<F&&d(F-(h-R),u?"Trimming onto axis":"Turning aft"),A&&v(S(b),2.4,"Port alignment");let L=h;if(!s){let I=b-15,U=.074,G=.115,z=I-.75;if(z>G*G/(2*U)){let $=Math.sqrt(U*z+.5*G*G),ct=30-((2*$-G)/U+.75/G);ct>0&&d(ct,"Holding clear"),g(S(b-.5*$*$/U),0,$,"Closing"),g(S(15+.75),$,G,"Braking for contact"),g(S(15),G,G,"Soft capture")}else d(30,"Holding clear"),v(S(15),G,"Soft capture")}return{legs:l,cruise:u,entryVelocity:f,spinStart:L,contact:h,duration:s?h:h+12}}function S0(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function Ld(n,t=!1){let e=[],i=new Se,s=[];for(let a=0;a<88;a++){let c=a*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new fe(s,3));for(let a of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=q(l?a*.37:a,l,.07*c).normalize(),u=c>0?q(a*30,l<0?4:14,-98):q(a*20,l<0?5:16,-198);t&&u.set(a*29,l*3.3,c*3.65);let f={strength:{value:0},phase:{value:0}},d=new Re({transparent:!0,depthWrite:!1,blending:Vs,uniforms:f,vertexShader:`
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
    }`}),p=new hs(i,d);p.name=t?"Endurance RCS":"Ranger RCS",t&&p.scale.setScalar(.23),p.position.copy(u),p.quaternion.setFromUnitVectors(q(0,0,1),h),p.frustumCulled=!1,p.visible=!1,n.add(p),e.push({puff:p,side:a,aft:c,vertical:l,uniforms:f})}let r=q(),o=0;return(a,c,l,h=0,u=!1)=>{let f=Math.max(.001,a-o),d=c?c.clone().sub(r).divideScalar(f):q();c?r.copy(c):r.set(0,0,0),t&&d.set(-d.x,d.y,-d.z).applyAxisAngle(q(0,0,1),-h),o=a;for(let{puff:p,side:m,aft:x,vertical:g,uniforms:v}of e){let S=g?g*(x*d.x-m*d.z):-x*m*d.y,w=l?g?-g*l.y:-m*l.x:0,b=l&&!g&&(u||x<0)?Math.max(0,-x*l.z):0,_=Math.max(S>55e-6?Math.sqrt(S*65):0,Math.sqrt(Math.max(0,w+b)*3)),y=a*1.63%1<Math.min(1,.24+_*.58)||_>=1,E=_>.005&&y?Math.min(1,.41+_*.62):0;if(!t&&!g){let A=q(m,0,x*(b>1e-4?1.5:.07)).normalize();p.quaternion.setFromUnitVectors(q(0,0,1),A)}v.strength.value=c?Math.max(E,v.strength.value*Math.exp(-f*7)):0,v.phase.value=a%100*4.8,p.visible=v.strength.value>.04}}}function A0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Se,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=T0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);let p=T0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function T0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ba=new H;function Jn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ba.copy(t),ba[i]=0,ba.normalize();let l=.5*o/(o+a),h=1-ba.angleTo(n)/c;return Math.sign(ba[e])===1?h*l:a/(o+a)+l+l*(1-h)}var th=class n extends gn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new H,x=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[v+0]=Jn(m,l,"z","y",r,i),d[v+1]=1-Jn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[v+0]=1-Jn(m,l,"z","y",r,i),d[v+1]=1-Jn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[v+0]=1-Jn(m,l,"x","z",r,t),d[v+1]=Jn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[v+0]=1-Jn(m,l,"x","z",r,t),d[v+1]=1-Jn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[v+0]=1-Jn(m,l,"x","y",r,t),d[v+1]=1-Jn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[v+0]=Jn(m,l,"x","y",r,t),d[v+1]=1-Jn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var E0=new Set;function R0(n){for(let t of E0)t.clearcoat>0!==n&&(t.clearcoat=n?.15:0,t.needsUpdate=!0)}function eh(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let o=0;o<i.length;o+=2)i[o]=t()*255,i[o+1]=t()*105;for(let o=0;o<700;o++){let a=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let u=Math.floor(a+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*u+1]=174+t()*80}}let s=new xn(i,e,e,Ws);s.magFilter=Ye,s.minFilter=_i,s.generateMipmaps=!0,s.wrapS=s.wrapT=nn,s.needsUpdate=!0;let r=new Ns({vertexColors:!0,side:Ve,roughness:.55,metalness:.15,specularIntensity:.7,clearcoat:.15,clearcoatRoughness:.4});return E0.add(r),r.onBeforeCompile=o=>{o.uniforms.finishGrain={value:s},o.vertexShader=`varying vec3 panelPosition;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPosition = position;`),o.fragmentShader=`varying vec3 panelPosition;
uniform sampler2D finishGrain;
`+o.fragmentShader.replace("#include <color_fragment>",`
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
  `)},r}var ie=1777705,Nt=5726059,Gn=15131094,Qe=15767866,kt=461586,rM=[eh(),new un({vertexColors:!0,side:Ve,toneMapped:!1})];function he(n,t=0,e=0,i=0){let s=new pn;return n.add(s),s.position.set(t,e,i),s}function ye(n){let t=[[],[]];function e(l,h,u,f,d,p=0,m=0,x=0,g=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(p),l.rotateY(m),l.rotateZ(x),l.translate(u,f,d),n.userData.solid?.(l);let v=new Wt(h),S=l.attributes.position.count,w=new Float32Array(3*S);for(let b=0;b<S;b++)v.toArray(w,b*3);l.setAttribute("color",new De(w,3)),t[+g].push(l)}function i(l,h,u,f,d,p,m,x=0,g=0,v=0,S=0,w=0){e(S?new th(d,p,m,1,S):new gn(d,p,m),l,h,u,f,x,g,v,w)}function s(l,h,u,f,d,p,m=Math.PI/2,x=0,g=0,v=16,S=d,w=0){e(new Wi(d,S,p,v),l,h,u,f,m,x,g,w)}function r(l,h,u,f,d,p,m=0,x=0,g=0,v=64,S=0){e(new Jo(d,p,6,v),l,h,u,f,m,x,g,S)}function o(l,h,u,f=.04,d=6){let p=q(...h),m=q(...u),x=p.clone().lerp(m,.5),g=new Wi(f,f,p.distanceTo(m),d);g.applyQuaternion(new se().setFromUnitVectors(q(0,1,0),m.sub(p).normalize())),e(g,l,...x.toArray())}function a(l,h,u,f,d){let p=new Se;p.setAttribute("position",new fe([...h,...u,...f,...f,...d,...h],3)),p.computeVertexNormals(),e(p,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let u=new te(A0(l),rM[h]);u.geometry.userData.pieces=l.map(f=>f.attributes.position.count),u.castShadow=u.receiveShadow=!h,n.add(u)}}),t=[[],[]],n}return{box:i,cyl:s,rod:o,patch:a,tor:r,finish:c,add:e,par:n}}var Dd;function fi(n,t,e,i,s,r,o,a=1){if(!Dd){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+d+")");h.fillStyle=u,h.fillRect(0,0,128,128),Dd=new In(l)}let c=new Xo(new Yr({toneMapped:!1,map:Dd,color:o,opacity:a,depthWrite:!1,blending:Vs,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function C0(n){let t=he(n),e=he(t),i=b0,s=!1,r=[],o={value:q(-.54,.88,.53).normalize()},a={dir:q(-.57,.96,.46).normalize(),keyLight:{value:q(1,.79,.58)},starlight:{value:1},diskWrap:{value:0}},c=fetch(Ze("ship.bin")).then(R=>R.arrayBuffer()).then(R=>{let F=new Float32Array(R);if(F.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let L=new Se,I=new Fs(F,8);for(let[z,$,ct]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])L.setAttribute(z,new cs(I,$,ct));let U=new Re({side:Ve,uniforms:{sun:o,...a},vertexShader:`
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
   }`});L.userData.shell=!0;let G=new te(L,U);G.scale.setScalar(i),G.rotation.x=-Math.PI/2,G.position.set(0,-10*i,8.212+39.69*i),e.add(G),oM(G,F),s=!0}),l=he(e),{box:h,cyl:u,tor:f,finish:d}=ye(l),p=he(l),m=ye(p),x=Ld(l);l.scale.setScalar(i),l.position.set(0,-10*i,8.212+39.69*i);for(let R of[-1,1]){let F=17.87*R;h(kt,F,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let U=0;U<5;U++){let G=F+(U-2)*2.56;h(Nt,G,9.3,-46.2,2.27,5.63,.93),h(730163,G,9.3,-45.67,2.04,5.18,.44);for(let z=0;z<3;z++)m.box(12185087,G,7.92+1.39*z,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(fi(l,F,9.2,-44.97,27,15,4896767,.88)),r.push(fi(l,F,9.2,-44.84,16,6.4,14154495,.86));let L=fi(l,F,9.2,-42.85,22,12,7786239,.2);L.userData.jet=!0,r.push(L);let I=R<0?16733748:7208908;h(I,R*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),fi(l,R*45.78,3,-113,6.8,6.8,I,.94);for(let U of[6.8,12.41])h(16764294,R*9.36,U,-40.63,.38,.42,.3,0,0,0,0,1)}m.finish();let g=p.children[0].material=p.children[0].material.clone();h(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let R of[-1,1])h(2369584,R*8.46,4.2,-71.8,.89,7.42,64.7),h(Nt,R*7.57,.26,-72,.32,.13,62);h(ie,0,3,-102,17.56,5.61,7),h(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let R=0;R<4;R++){h(1514016,0,.29,-48-R*15,14.95,.11,.17);for(let F of[-1,1])u(Nt,F*2.35,-.52,-113-R*2,.156,.125,0,0,0,8)}Ud(e,!1);let v=ye(e);v.cyl(2369584,0,-.94,di.z,di.rim,.236,0,0,0,64),v.finish();let S=he(e,0,-.87,vs),w=he(S,0,.87,-8.205),b=he(w);b.scale.setScalar(i),b.position.copy(l.position);let _=ye(b);_.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),_.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let R=0;R<12;R++){let F=R*Math.PI/6;_.box(Nt,7.6*Math.cos(F),9.71+7.6*Math.sin(F),-39.8,1.8,1.38,.54,0,0,F)}_.cyl(kt,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[R,F]of[[7.52,Nt],[6.88,10063484],[4.82,Nt],[4.14,ie]])_.tor(F,0,9.71,-39.69,R,.32,0,0,0,32);for(let R=0;R<12;R++){let F=R*Math.PI/6;_.box(Nt,5.78*Math.cos(F),9.71+5.78*Math.sin(F),-39.7,.76,1.43,.41,0,0,F)}_.finish();let y=he(w,0,0,9.21-1),E=ye(y),A=10265767,M=13289145;E.cyl(ie,0,0,.085,.855,.155,Math.PI/2,0,0,64),E.cyl(Nt,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),E.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let R=0;R<6;R++)E.tor(R%2?ie:Nt,0,0,.357+R*.051,.619,.023);E.cyl(A,0,0,.83,.917,.124,Math.PI/2,0,0,64),E.cyl(kt,0,0,.905,.832,.042,Math.PI/2,0,0,64),E.cyl(Nt,0,0,.918,.635,.019,Math.PI/2,0,0,64),E.cyl(ie,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[R,F,L,I]of[[.153,.82,.039,M],[.77,.873,.023,Nt],[.892,.878,.023,M],[.942,.753,.018,A],[.956,.69,.044,kt],[.939,.598,.021,M],[.949,.186,.018,Nt]])E.tor(I,0,0,R,F,L);for(let R=0;R<48;R++){let F=R*Math.PI/24,L=Math.cos(F),I=Math.sin(F);if(E.cyl(R%2?ie:M,.812*L,.812*I,.927,.019,.016,Math.PI/2,0,0,6),R%4===0&&(E.box(Nt,.369*L,.369*I,.945,.345,.013,.01,0,0,F),E.box(A,.708*L,.708*I,.272,.059,.13,.265,0,0,F,.013)),R%8===0){E.box(4540756,.89*L,.89*I,.82,.073,.314,.087,0,0,F,.015);for(let U of[-1,1])E.box(Qe,.91*L-U*.181*I,.91*I+U*.181*L,.828,.036,.034,.101,0,0,F,.005)}}E.finish();let T=he(S),C=ye(T);C.box(ie,0,.88,-.124,1.62,1.78,.086);for(let R=0;R<13;R++)C.box(Nt,0,.078+R*.133,-.172,1.43,.088,.024);for(let R of[-1,1]){C.box(12433838,R*.786,.89,-.18,.064,1.77,.093);for(let F=0;F<5;F++)C.box(Qe,R*.734,.126+F*.36,-.201,.037,.162,.024,0,0,0,0,1)}C.finish();let k=[];for(let R of[-1,1])for(let F of[78,136]){let L=R*(F===78?24:18),I=he(l,L,-1.6,-F);for(let U=0;U<10;U++){let G=fi(I,0,-1-U*6.4,0,12+U*1.75,16+U*2.15,U?9030125:14285567,0);G.userData.strength=1.42*Math.exp(-U*.255),G.renderOrder=3}k.push(I),u(2633528,L,2.1,-F,5.92,6.41,0,0,0,32,5.54),u(kt,L,-1.18,-F,5.47,.46,0,0,0,32);for(let U=0;U<3;U++)f(U?ie:Nt,L,-1.52,-F,5.41-U*1.16,.27,Math.PI/2,0,0,24)}return d(),{ship:t,body:e,loaded:c,lighting:a,ready:()=>s,update(R,F,L,I,U,G,z,$=1/0,ct=0,Mt=!1){let Gt=Math.sqrt(ct);for(let ot of k)if(ot.visible=Gt>.001,ot.visible){ot.scale.y=.57+.49*Gt;for(let dt of ot.children)dt.material.opacity=dt.userData.strength*Gt*(.96+.04*Math.sin(R*21))}let st=F>.001;g.color.setScalar(F*F*1.35),p.visible=st;let X=U?.id===2?.48:.42+(U?.gearHeight||0),J=Pt.smootherstep(U?.hatch||0,0,1);y.scale.z=(1-.79*Pt.smoothstep($,5,45))*(1-Pt.smoothstep(J,0,.08)),y.visible=y.scale.z>.001,S.rotation.x=J*(Math.PI/2+Math.atan2(X,3.53)),T.position.z=.121*J,w.position.z=-8.205+.121*J,T.scale.y=1+J*(Math.hypot(3.53,X)/1.77-1),e.scale.z=I;let it=a.dir.clone();U&&(it.applyQuaternion(U.local.basis.clone().invert()),it.lerp(q(-.43,.34,-.88).normalize(),1-Pt.smoothstep(U.h,370,1800)).normalize()),it.applyQuaternion(t.quaternion.clone().invert()),o.value.set(it.x,-it.z,it.y);let ht=Math.abs(F);for(let ot of r)ot.visible=st,ot.userData.jet?(ot.position.z=-42.85+ht*7.8,ot.scale.y=11+ht*14,ot.material.opacity=ht*.86):ot.material.opacity=ht*(.98+Math.sin(42*R)*.045);x(R,L,z,0,Mt)}}}function nh(n){let t=he(n),{box:e,cyl:i,tor:s,rod:r,add:o,finish:a}=ye(t),c=[],l=Ld(t,!0),h=3290426,u=14078663,f=8750471;for(let m=0;m<12;m++){let x=m*Math.PI/6,g=Math.cos(x),v=Math.sin(x),S=(k,R,F)=>[k*g-R*v,k*v+R*g,F],w=(k,R,F,L,I,U,G,z=0,$=0)=>e(k,...S(R,F,L),I,U,G,0,0,x,z,$),b=[1,5,7,11].includes(m),_=m%3===0,y=m===0||m===6,E=b?11.74:y?11.68:6.78,A=b?5.95:y?3.84:4.83,M=Math.sqrt(32**2-(E*.5)**2)-A;if(w(h,24,0,0,3.8,7.36,6.31,.45),w(u,M,0,0,A*2,E,6.74,.34),b||y)for(let k of[-1,1]){for(let R=0;R<4;R++){let F=M-A+(.5+R)*A*.5;w(R%2?f:u,F,k*4.54,3.39,A*.48,2.25,.16,.031),w(h,F,k*4.54,-3.39,A*.48,2.21,.16);for(let L=0;L<4;L++)w(7829884,F,k*(3.74+.51*L),-3.51,A*.39,.36,.15)}for(let R=0;R<10;R++)w(R%3?u:f,M-A+A*(R+.5)/5,k*E*.5,0,A*.188,.18,6.21);i(h,...S(M,k*4.66,3.56),.75,.53),s(9864567,...S(M,k*4.66,3.89),.59,.094,0,0,0,24)}for(let k of[-1,1]){w(f,M-A+1.4,0,k*3.35,.27,6.31,.19),w(15460057,M-A+2.25,0,k*3.39,1.12,6.36,.16),w(h,M-A+2.18,k*2.35,k*3.5,.57,.58,.13),w(_||b?ie:12105649,M+(y?0:1.1),0,k*3.398,y?6.7:7.34,6.22,.13);for(let R=-1;R<2;R++)if(w(_||b?4742514:Gn,M+(y?0:1.09),R*2.036,k*3.499,y?6.44:7.07,1.83,.12),_||b)for(let F=0;F<8;F++)w(8492193,M-(y?3.12:1.96)+F*.87,R*2.036,k*3.584,.04,1.72,.035);for(let R=0;R<4;R++)w(R===2&&m%2?10979936:12764352,M+A*(R-1.5)*.49,k*3.403,0,2.2,.15,5.75),w(h,M+A*(R-1.5)*.49,k*3.51,1.86,.52,.18,.72);for(let R=0;R<4;R++)w(16768942,M-A+.18,(R-1.5)*1.13,k*2.98,.32,.5,.31,0,1)}if(b){w(h,M+2,0,-3.97,3.54,6.43,1.32,.16);for(let k of[-1,0,1]){i(10380867,...S(M+2,k*2.08,-4.89),.81,1.44,Math.PI/2,0,x,24,1),i(kt,...S(M+2,k*2.08,-5.62),.93,.11);for(let R=0;R<3;R++)s(R?9588268:12747860,...S(M+2,k*2.08,-5.69),.93-R*.18,.042,0,0,0,24);c.push(fi(t,...S(M+2,k*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let k of[-1,1]){for(let R=0;R<8;R++)w(R%3?f:h,M-A+(.5+R)*A*.25,k*3.47,0,1.14,.14,3.32),w(h,M-A+(.5+R)*A*.25,k*3.55,-.49,.18,.04,1.1);for(let R=0;R<7;R++)w(R%3?u:11645354,M+A+.04,k*(.26+.44*R),0,.1,.414,5.87);w(7960693,M-A+.23,k*1.65,-3.55,1.65,2.95,.32,.05);for(let R=0;R<6;R++)w(h,M-A-.4+.23*R,k*1.65,-3.73,.11,2.39,.085)}let T=x+Math.PI/12,C=(k,R,F)=>[k*Math.cos(T)-R*Math.sin(T),k*Math.sin(T)+R*Math.cos(T),F];r(Nt,C(23.6,-4.3,0),C(23.6,4.3,0),1.33,12);for(let k of[-1,1])r(u,C(23.6,k*1.15,0),C(23.6,k*2.57,0),1.52,12),r(h,C(23.6,k*1.83,0),C(23.6,k*2.14,0),1.65,12),r(Nt,C(22.65,-4,k*.9),C(22.65,4,k*.9),.121);i(u,...C(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(h,...C(23.6,0,2.25),1.58,.22),s(f,...C(23.6,0,2.46),1.12,.17),i(h,...C(23.6,0,-2.16),1.56,.36),i(f,...C(23.6,0,-2.37),1.34,.12),s(u,...C(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let k=0;k<6;k++)e(h,...C(23.6-.61+k*.237,0,-2.46),.13,1.12,.09,0,0,T);m%3===0&&r(u,C(23.6,0,0),C(27.5,0,0),1.17,12)}r(f,[3,0,0],[22.5,0,0],1.53,12);for(let m=0;m<5;m++)r(m===1?h:u,[3.2+m*3.78,0,0],[6.76+m*3.78,0,0],1.78,16),r(h,[4+m*3.78,0,0],[4.32+m*3.78,0,0],1.81,16);for(let m of[-1,1]){e(h,0,m*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(u,0,m*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let x=0;x<6;x++)e(f,-2.62+x*1.04,m*4.3,1.98,.88,3.77,.3);r(Nt,[3,m*1.51,1],[21,m*1.51,1],.17)}for(let m=0;m<10;m++)i([Gn,ie,Gn,Nt,ie,u,Nt,u,h,kt][m],0,0,m-4,4.63-m*.296,1.05,Math.PI/2,0,0,16);for(let[m,x,g,v]of[[1.94,5.1,f,.087],[1.68,5.49,Nt,.095],[1.55,5.56,u,.057],[1.32,5.53,h,.095],[1.16,5.55,f,.096],[.91,5.59,u,.06],[.69,5.72,kt,.07]])s(g,0,0,x,m,v,0,0,0,56);i(h,0,0,5.6,.88,.18),i(kt,0,0,5.71,.66,.054);let d=[];for(let m=0;m<36;m++){let x=m*Math.PI/18,g=Math.cos(x),v=Math.sin(x);if(i(Nt,g*1.43,v*1.43,5.56,.056,.15,Math.PI/2,0,0,8),m%3===0&&(e(m%6?f:u,g*1.85,v*1.85,5.37,.51,.5,.32,0,0,x,.04),e(m%6?16760411:12774652,g*1.85,v*1.85,5.54,.063,.24,.048,0,0,x,0,1)),m%6!==0)continue;let S=he(t,1.14*g,1.14*v,5.57);S.rotation.z=x;let w=he(S),b=ye(w);e(h,1.18*g,1.18*v,5.58,.47,.42,.2,0,0,x,.026),b.cyl(f,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let _ of[-1,1])b.box(12237231,0,_*.126,.321,.146,.094,.706,0,0,0,.022),b.box(5067608,-.157,_*.126,.684,.426,.11,.162,0,.14,0,.025),b.cyl(h,.002,_*.182,.653,.062,.025,0,0,0,10);b.box(Qe,-.293,0,.689,.14,.369,.171,0,0,0,.02),b.box(kt,-.31,0,.562,.127,.31,.084),b.finish(),d.push(w)}t.userData.actuate=m=>{let x=m.docked||m.carrier?12:m.seal;for(let g=0;g<6;g++){let v=d[g],S=Pt.smoothstep(x,.5*g,.5*g+.62);v.rotation.y=1.1*(1-S),v.position.z=-.07*Pt.smoothstep(x,3.4,6.6)}for(let g of c)g.material.opacity=m.carrier?Math.abs(m.thrust)*.99:0;l(m.t,m.carrier&&!m.fall?m.omega:null,null,m.roll)};let p=(m,x,g,v,S)=>{let w=new Wi(m,x,g,8,1).toNonIndexed();return w.rotateY(Math.PI/8),w.rotateX(Math.PI/2),w.scale(1.15,1.55,1),w.translate(0,0,v),w.computeVertexNormals(),w};for(let m of[-1,1]){e(f,m*4.1,0,4.5,3.6,2.6,1.2,0,0,0,.22),o(p(1.7,1.7,4.4,7.7),12434096,m*5.7,0,0),o(p(1.7,.8,1.2,4.9),7040885,m*5.7,0,0),o(p(.8,1.7,1.2,10.5),7040885,m*5.7,0,0),e(kt,m*3.86,0,7.7,.12,1.6,3.4,0,0,0,.03);for(let x of[-1,1])e(x>0?10285250:16747100,m*7.52,x*.8,9.4,.05,.12,.12,0,0,0,0,1)}return e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),a()}function oM(n,t){let e=new Map,i=[],s=[];for(let o=0;o<t.length;o+=24)if(!(t[o+7]<.5||t[o+15]<.5||t[o+23]<.5))for(let a=0;a<3;a++){let c=q().fromArray(t,o+8*a),l=q().fromArray(t,o+8*((a+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,q().fromArray(t,o+3)])}for(let[o,a,c]of e.values()){let l=a.clone().sub(o).normalize(),h=c.clone().cross(l).normalize(),u=l.clone().cross(h),f=i.length/3;for(let d=0;d<6;d++){let p=Math.PI*d/3,m=h.clone().multiplyScalar(.195*Math.cos(p)).addScaledVector(u,.085+.15*Math.sin(p));for(let v of[o,a])i.push(v.x+m.x,v.y+m.y,v.z+m.z);let x=f+2*d,g=f+2*((d+1)%6);s.push(x,g,x+1,g,g+1,x+1)}}let r=new Se;r.setAttribute("position",new fe(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new te(r,new sn({color:3751491,metalness:.7,roughness:.42,side:Ve})))}function Ma(n,t,e=!1){let i=he(n),s=ye(i),{tor:r,box:o,rod:a,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,u=di.radius,f=(d,p,m,x,g,v,S=16)=>c(d,p,m,x,g,v,Math.PI/2,0,0,S);f(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(kt,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),f(2106155,0,0,.006,u,.012,64);for(let d=0;d<12;d++){let p=d*Math.PI/6,m=Math.cos(p),x=Math.sin(p),g=(w,b,_)=>[w*Math.cos(b),w*Math.sin(b),_],v=p+.013,S=p+Math.PI/6-.013;s.patch(d%3?l:h,g(.195,v,.014),g(.639,v,.014),g(.639,S,.014),g(.195,S,.014)),a(h,g(.196,p,.013),g(.639,p,.013),.009);for(let w of[.246,.575,.719])f(w===.719?kt:h,w*m,w*x,.018,.012,.008,6);d%2===0&&(o(kt,.701*m,.701*x,.019,.082,.141,.019,0,0,p,.006),o(h,.699*m,.699*x,.029,.053,.115,.008,0,0,p),o(Qe,.695*m,.695*x,.035,.038,.033,.005,0,0,p))}f(kt,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),f(858146,0,0,.028,.132,.007,48);for(let d=0;d<20;d++)f(Nt,.165*Math.sin(d*Math.PI/10),.165*Math.cos(d*Math.PI/10),.031,.007,.008,6);if(t){let d=e?.115:.034;f(kt,.34,-.24,.018,.116,.01,32),f(h,.34,-.24,.023,.091,.012,32),r(Nt,.34,-.24,d,.084,.013),a(ie,[.18,-.045,.032],[.34,-.24,d],.019),f(Qe,.34,-.24,d,.026,.014,8)}return s.finish(),i}function Ud(n,t){let e=Ma(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:di.outerY,di.z),e}function _s(n,t,e,i,s){let r=new Zr;return r.name=t,r.position.set(e,i,s),n.add(r),r}function I0(n,t,e,i,s,r,o){let a=[],c=[],l=[],h=[],u=[],p=r?.309:.408;for(let g=0;g<=56;g++){let v=g/56,S=v*s,w=Pt.smoothstep(S,p-.094,p+.083),b=Pt.smoothstep(v,.87,1),_=r?.088+.021*Math.cos(v*2.7):.112+.01*Math.cos(v*3.3);for(let y=0;y<28;y++){let E=y*Math.PI*2/28,A=Math.sin(S*125+2*Math.cos(E*2)+Math.sin(E+12*S)),M=.044*Math.cos(54*S+2.3*Math.sin(E)*Math.sin(17*S))+.047*A,T=y===7||y===21,C=_*(1+M-(T?.034:0))*(1-.09*Math.exp(-((S-p)**2)/.003));a.push(e+C*Math.cos(E),i-S,C*(r?1.03:1.13)*Math.sin(E)),l.push(0,1,2,0),h.push(1-w,w-b,b,0);let k=(T?.49:.9)+M*1.65;if(u.push(k,k*.979,k*.92),g===0)continue;let R=g*28+y,F=g*28+(y+1)%28;c.push(R-28,F-28,R,R,F-28,F)}}let m=new Se;m.setAttribute("position",new fe(a,3)),m.setAttribute("skinIndex",new Ds(l,4)),m.setAttribute("skinWeight",new fe(h,4)),m.setAttribute("color",new fe(u,3)),m.setIndex(c),m.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new Yo(m,o);return n.add(x),x.bind(new Zo(t)),x.frustumCulled=!1,x}function ih(n){let r=he(n),o=_s(r,"pelvis",0,.905,0),a=_s(o,"spine",0,.015,0),c=ye(a),l=new sn({color:14802903,roughness:.91,vertexColors:!0,side:Ve});function h(d,p,m,x,g,v,S,w){let b=new yn(1,24,24);if(p===14078663&&x<.49){let _=b.attributes.position;for(let y=0;y<_.count;y++){let E=_.getX(y),A=_.getY(y),M=_.getZ(y),T=1+.046*Math.sin(24*A+E*5+2*M)+.025*Math.cos(12*A-7*M);_.setXYZ(y,E*T,A,M*T)}b.computeVertexNormals()}d.add(b.scale(v,S,w),p,m,x,g)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let d=0;d<6;d++)c.tor(d%2?14078663:9934994,0,.087+d*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let d=0;d<9;d++)c.box(12368303,0,.184+d*.011,.281,.317,.005,.009);for(let d of[-1,1]){c.rod(6315866,[0,.36,.289],[d*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[d*.158,.493,.311],.034,8),c.cyl(5856348,d*.117,.459,.339,.014,.019),c.cyl(4738126,d*.061,.389,.339,.01,.014),c.box(14998986,d*.164,.362,-.156,.128,.213,.053,0,0,-d*.2,.016);for(let p=0;p<9;p++){let m=-1.24+p*.33;c.box(p%3?11118754:1909286,d*.176,.441+.103*Math.cos(m),.177*Math.sin(m),.092,.039,.061,-m,0,0,.007),c.box(3422267,d*.176,.459+.103*Math.cos(m),.178*Math.sin(m),.027,.023,.063,-m)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Nt,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let d=0;d<3;d++)for(let p of[-1,1])c.cyl(kt,.021*p,.197+.026*d,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let d=0;d<5;d++)c.box(d===2?10897960:1909286,(d-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let d=0;d<5;d++)c.tor(d%2?3422267:1909286,0,.517+.013*d,0,.155,.01,Math.PI/2);c.box(kt,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let d of[-.023,.023])c.rod(2238251,[d,.456,.194],[d,.848,.133],.015,10);for(let d=0;d<6;d++)c.box(Nt,0,.594+.033*d,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(kt,0,.689,0,.171,.091,0,0,0,36);let u=new te(new yn(1,32,20),new Ns({color:1518386,roughness:.1,metalness:0,specularIntensity:1,clearcoat:.6,clearcoatRoughness:.05}));u.scale.set(.164,.129,.15),u.position.set(0,.708,-.071),a.add(u);let f=[];for(let d of[-1,1]){let p=d*.128;c.rod(9934994,[p*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[p*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[d*.051,.57,.135],[d*.041,.858,.117],.011),c.rod(9934994,[d*.055,.191,.28],[d*.055,.313,.281],.01),c.box(8797219,p,.124,.297,.056,.018,.021,0,0,d*.16),c.box(9934994,p,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,d*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,d*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let m=_s(a,"shoulder"+d,d*.248,.435,0),x=_s(m,"elbow"+d,0,-.309,0),g=_s(x,"wrist"+d,0,-.26,0),v=_s(o,"hip"+d,p,0,0),S=_s(v,"knee"+d,0,-.408,0),w=_s(S,"ankle"+d,0,-.399,0);I0(r,[m,x,g],d*.248,1.355,.569,!0,l),I0(r,[v,S,w],p,.905,.807,!1,l);let b=ye(m),_=ye(x),y=ye(v),E=ye(S);h(b,14078663,0,0,0,.109,.106,.112),b.box(9934994,d*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let M=0;M<5;M++)b.box(M%2?14078663:10503222,d*.112,-.09-M*.013,0,.006,.012,.086);_.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),_.cyl(1909286,0,-.261,0,.084,.084,0),h(_,3422267,0,-.338,0,.065,.098,.08),h(_,kt,-d*.044,-.326,-.062,.032,.069,.032),y.box(14078663,d*.107,-.217,.006,.034,.174,.165,0,0,0,.021),E.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let M=0;M<7;M++)y.tor(M%2?14078663:11907239,0,-.303-M*.017,0,.094,.019,Math.PI/2+.065*Math.sin(M),0,0,20),E.tor(14078663,0,-.093-M*.022,0,.101,.016,Math.PI/2+.11*Math.cos(M),0,0,20),b.tor(14078663,0,-.202-M*.014,0,.077,.012,Math.PI/2,0,0,16);let A=ye(w);A.cyl(3422267,0,.038,0,.102,.127,0),A.tor(9934994,0,.087,0,.097,.012,Math.PI/2),A.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),A.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let M=0;M<9;M++)A.box(kt,0,-.093,-.194+M*.035,.183,.017,.024);for(let M=0;M<3;M++)A.box(9934994,0,.02+M*.029,.111,.139,.013,.012);for(let M of[b,_,y,E,A])M.finish();f.push({arm:m,elbow:x,leg:v,knee:S,ankle:w,side:d})}return c.finish(),{root:r,pose(d,p,m,x){if(r.visible=d.out&&p.view!==1,!r.visible)return;let g=p.yaw+(d.walkAngle||0),v=Math.sin(g),S=Math.cos(g),w=mt(d.jumpHeight*4,0,1),b=d.gait||0,_=(d.effort||0)*(1-w),y=mt((d.move-2)/1.7,0,1);r.position.set(d.x,m+d.jumpHeight,d.z),r.rotation.y=g,o.position.y=.905-.105*d.landFlex-_*(.044+.022*Math.cos(b*4*Math.PI)),o.position.x=.027*_*Math.sin(b*Math.PI*2),a.rotation.y=.097*Math.sin(b*2*Math.PI)*_,a.rotation.x=-.044*d.move,a.position.y=.015+.003*Math.sin(d.t*2);for(let{arm:E,elbow:A,leg:M,knee:T,ankle:C,side:k}of f){let R=(b+(k===1?.5:0))%1,F=.59-y*.18,L=mt((R-F)/(1-F),0,1),I=d.stepLength||1.42,G=(d.reverse?-1:1)*_*I*(R<F?R-F*.5:F*(.5-Pt.smoothstep(L,0,1))),z=(k>0?.148:.088)*w+Math.sin(L*Math.PI)*_*(.128+y*.12),$=k*.128,ct=X=>x(d.x+$*S+X*v,d.z+X*S-$*v),Mt=ct(G)-m,Gt=o.position.y-.101-Mt-z,st=mt(Math.hypot(G,Gt),.22,.8068);M.rotation.x=Math.atan2(-G,Gt)+Math.acos(mt((st*st+.408**2-.399**2)/(.816*st),-1,1)),T.rotation.x=-Math.acos(mt((st*st-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=mt(Math.atan2(ct(G-.1)-ct(G+.1),.2),-.47,.47)-M.rotation.x-T.rotation.x-.28*z,E.rotation.z=k*(.14+.034*_+.36*w),E.rotation.x=1.05*G+.04,A.rotation.x=.18+.28*_+.54*y}}}}function P0(n,t,e,i,s,r,o){let a=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],u=q(),f=q();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=i.get(x)?.original||x.geometry;if(!g.userData.pieces&&!g.userData.shell)return;let v=a.clone().multiply(x.matrixWorld),S=g.attributes.position,w=i.get(x)?.missing;function b(_,y){let E=y.distanceTo(c);E<jc(t)&&h.push({obj:x,mesh:g,mat:v,ids:_,p:y,distance:E})}if(g.userData.shell){let _=new Map;for(let y=0;y<S.count;y+=3){if(w?.has(y))continue;u.set(0,0,0);for(let A=y;A<y+3;A++)u.add(f.fromBufferAttribute(S,A));if(u.divideScalar(3).applyMatrix4(v),u.distanceToSquared(c)>25)continue;let E=[u.x,u.y,u.z].map(A=>Math.floor(A/.72)).join();_.has(E)||_.set(E,{ids:[],p:u.clone()}),_.get(E).ids.push(y,y+1,y+2)}for(let{ids:y,p:E}of _.values())b(y,E)}else{let _=0;for(let y of g.userData.pieces){if(!w?.has(_)){u.set(0,0,0);for(let E=_;E<_+y;E+=3)u.add(f.fromBufferAttribute(S,E));u.multiplyScalar(3/y).applyMatrix4(v),u.distanceToSquared(c)<42&&b([_],u.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===_&&(h.at(-1).count=y)}_+=y}}}),h.sort((x,g)=>x.distance-g.distance);let d=new Set,p=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),m=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:g,mesh:v,p:S,mat:w,count:b}=x,_=b?Array.from({length:b},(R,F)=>F+x.ids[0]):x.ids;i.has(g)||i.set(g,{original:v,missing:new Set});let y=i.get(g);for(let R of _)y.missing.add(R);if(d.add(g),o>22)continue;let E=new Se;for(let[R,F]of Object.entries(v.attributes)){let L=new Float32Array(_.length*F.itemSize),I=0;for(let U of _)for(let G=0;G<F.itemSize;G++)L[I++]=F.getComponent(U,G);E.setAttribute(R,new De(L,F.itemSize))}let A=new te(E,g.material),M=new pn;M.add(A),r.add(M),A.matrixAutoUpdate=!1,A.matrix.makeTranslation(-S.x,-S.y,-S.z).multiply(w);let T=S.clone().sub(c).applyQuaternion(l).add(t.origin),C=q(m()-.5,m()-.5,m()-.5).normalize(),k=q(m()-.5,m()-.5,m()-.5).normalize().addScaledVector(t.n,.55);k.multiplyScalar((2+m()*18)*(.3+t.strength)),e==="station"&&k.add(t.velocity),s.push({event:t,pivot:M,geom:E,pos:T,speed:k,axis:C,rotation:l,rate:1+m()*7})}for(let x of d){let{original:g,missing:v}=i.get(x),S=[];for(let w=0;w<g.attributes.position.count;w++)v.has(w)||S.push(w);x.geometry===g?x.geometry=g.clone():x.geometry.dispose(),x.geometry.setIndex(S)}}function k0(n){let t=new Map,e=[],i=null,s=0,r=null,o,a=new pn;n.add(a);let c=new pn;n.add(c);let l=new fs(16752466,0,32);c.add(l);let h=new Map;function u(p,m,x){for(let[g,v]of Object.entries(p.sections)){let S=v.area>0&&v.pressure>.8,w=h.get(g);if(!w&&!S)continue;if(!w){w=new pn,n.add(w),h.set(g,w);for(let y=0;y<12;y++)fi(w,0,0,0,1,1,12640764,0)}let b=g[0]==="R"?x:m;if(w.visible=S&&b.visible,!w.visible)continue;w.position.copy(v.arm).applyQuaternion(b.quaternion).add(b.position),w.quaternion.setFromUnitVectors(q(0,0,1),v.normal.clone().applyQuaternion(b.quaternion));let _=Math.min(1,Math.sqrt(v.area/.028))*v.pressure/101.325;w.children.forEach((y,E)=>{let A=(p.t*2.7+E/12)%1;y.position.set(.56*A*Math.sin(E*31),.48*A*Math.cos(E*17),.12+A*6.5),y.scale.setScalar(.68+A*3.1),y.material.opacity=_*.55*(1-A)**1.4})}}let f=[];for(let p=0;p<14;p++){let m=fi(c,0,0,0,1,1,p%3?16745004:16774594,1),x=q(Math.cos(p*2.4),Math.sin(p*2.4),Math.sin(p*5.7)).multiplyScalar(p?.45+p%4*.26:0);f.push({dir:x,p:m})}function d(){for(let[p,{original:m}]of t)p.geometry.dispose(),p.geometry=m;for(let p of e)p.geom.dispose();for(let p of h.values()){n.remove(p);for(let m of p.children)m.material.dispose()}h.clear(),e=[],s=0,t.clear(),a.clear()}return(p,m,x,g,v)=>{if((p.damage!==i||x!==r)&&(d(),i=p.damage,r=x),c.visible=!1,o&&(o.root.visible=!1),!i.length)return;if(u(p,x,m),v&&s<i.length)for(x.updateMatrixWorld(!0),m.updateMatrixWorld(!0);s<i.length;s++){let M=i[s];P0(x,M,"station",t,e,a,p.t-M.t),P0(m,M,"ship",t,e,a,p.t-M.t)}for(let M=e.length-1;M>=0;M--){let T=e[M],C=p.t-T.event.t;if(C>22){a.remove(T.pivot),T.geom.dispose(),e.splice(M,1);continue}T.pivot.position.copy(T.pos).addScaledVector(T.speed,C),T.pivot.quaternion.setFromAxisAngle(T.axis,C*T.rate).multiply(T.rotation)}let S=i.at(-1),w=p.t-S.t;if(w<1.46){c.visible=!0,c.position.copy(S.origin);let M=(.16+S.strength)*Math.exp(-w*3.9);l.intensity=3200*M;for(let{p:T,dir:C}of f)T.position.copy(C).multiplyScalar(w*11),T.scale.setScalar((9+w*28)*(1.26-.44*C.length())*(.32+S.strength)),T.material.opacity=Math.min(1,M*2.7)}if(!p.eva)return;o??=ih(n);let{pos:b,orientation:_}=p.eva;if(o.pose({out:!0,move:0,t:p.t,x:0,z:0,jumpHeight:.2,landFlex:0},p,0,()=>0),o.root.quaternion.copy(_).multiply(new se().setFromEuler(new ce(.25*Math.sin(w*.8),0,.38*Math.cos(w*.46)))),o.root.position.copy(b).addScaledVector(q(0,1,0).applyQuaternion(_),-1),o.root.visible=p.view!==1,p.view===3)return;if(p.view===1){g.position.copy(b).addScaledVector(q(0,1,0).applyQuaternion(_),.62),g.quaternion.copy(_),g.updateMatrixWorld();return}let y=Pt.smoothstep(w,1,5),E=S.origin.clone().add(q(14,7,21).applyQuaternion(S.shipQ)),A=b.clone().add(q(1.3,1.3,5.1).applyQuaternion(_));g.position.copy(E.lerp(A,y)),g.up.set(0,1,0).applyQuaternion(_),g.lookAt(S.origin.clone().lerp(b,y)),g.up.set(0,1,0),g.updateMatrixWorld()}}function L0(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,o=new Map,a=new Set,c=0,l=0,h=null,u="",f=!1,d=!1,p=matchMedia("(any-pointer:coarse),(max-width:600px)");function m(y){for(let E of o.values())if(E.keys.includes(y))return!0;return a.has(y)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function g(y){y===h&&x();let E=o.get(y);if(E){o.delete(y);for(let A of E.keys)m(A)||i.querySelector('[data-hold="'+A+'"]')?.classList.remove("held");m(E.button.dataset.hold)||E.button.classList.remove("held")}}function v(){a.clear();for(let y of o.keys())g(y);x(),i.querySelectorAll(".held").forEach(y=>y.classList.remove("held"))}function S(y){if(h!==y.pointerId)return;let E=s.getBoundingClientRect(),A=y.clientX-E.left-E.width/2,M=y.clientY-E.top-E.height/2,T=E.width*.33,C=Math.hypot(A,M),k=Math.max(0,Math.min(1,(C/T-.14)/.86));c=A/(C||1)*k,l=-M/(C||1)*k,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*T+"px,"+-l*T+"px)"}s.onpointerdown=y=>{h==null&&(y.preventDefault(),h=y.pointerId,s.setPointerCapture(h),s.classList.add("held"),S(y))},s.onpointermove=S,i.oncontextmenu=y=>y.preventDefault();for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,E=>g(E.pointerId));function w(y,E,A,M=A){let T=document.createElement("button");return T.type="button",T.dataset.hold=E,T.textContent=A,T.setAttribute("aria-label",M),y.append(T),["gear","fine","rcs"].includes(E)?(T.onclick=()=>{E==="gear"&&e(),E==="fine"&&(f=!f),E==="rcs"&&(d=!d),b()},T):(T.onpointerdown=C=>{if(C.preventDefault(),E==="Space"&&u==="air"&&t()){a.delete(E);return}T.setPointerCapture(C.pointerId),o.set(C.pointerId,{keys:[E],button:T}),E==="Space"&&u==="foot"&&a.add(E),T.classList.add("held")},(E==="KeyW"||E==="Space")&&(T.onpointermove=C=>{let k=o.get(C.pointerId);if(!k||u!=="air")return;let R=E==="KeyW"?"Space":"KeyW",F=i.querySelector('[data-hold="'+R+'"]'),L=F.getBoundingClientRect();C.clientX>=L.left&&C.clientX<=L.right&&C.clientY>=L.top&&C.clientY<=L.bottom?(k.keys.length===1&&k.keys.push(R),F.classList.add("held")):k.keys.length>1&&(k.keys.pop(),m(R)||F.classList.remove("held"))}),T)}function b(){if(!p.matches)return;let y=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",E=i.children[1],A=i.children[2];if(u!==y){let T=k=>k==="dock"||k==="space"||k==="air",C=T(y)&&T(u);if(C){for(let[k,R]of o)["KeyW","KeyS","KeyA","KeyD"].includes(R.keys[0])?R.keys.length=1:g(k);for(let k of[...E.children,...A.children])["KeyW","KeyS","KeyA","KeyD"].includes(k.dataset.hold)?k.classList.toggle("held",m(k.dataset.hold)):k.remove()}else v();u=y,d=f=!1,i.dataset.mode=u,C||(E.replaceChildren(),A.replaceChildren()),y==="foot"||y==="camera"?(n.surface?.out&&w(A,"Space","Jump"),w(A,"ShiftLeft",y==="foot"?"Run":"Fast")):y!=="linked"&&(C||(w(E,"KeyA","\u21B6","Roll left"),w(E,"KeyD","\u21B7","Roll right")),u==="air"?(w(E,"gear","Gear","Toggle landing gear"),w(E,"KeyZ","Drag","Air brake")):u==="dock"&&(w(E,"fine","Fine","Precision thrust"),w(E,"rcs","RCS","Translate with joystick")),C||w(A,"KeyW","Main","Main thrust"),u==="air"?w(A,"Space","Lift","Lift or double tap to hold altitude"):w(A,"ShiftLeft","Boost"),C||w(A,"KeyS","Retro","Reverse thrust"),w(A,u==="air"?"KeyB":"Space","Brake"))}i.hidden=y==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let M=d?"Move":u==="foot"?"Walk":u==="camera"?"Move":"Steer";s.lastChild.textContent!==M&&(s.lastChild.textContent=M,s.setAttribute("aria-label",M));for(let[T,C]of[["fine",f],["rcs",d],["gear",n.gear],["Space",u==="air"&&(n.surface||n.entry)?.hold!=null]]){let k=i.querySelector('[data-hold="'+T+'"]');k&&k.getAttribute("aria-pressed")!==String(C)&&k.setAttribute("aria-pressed",String(C))}}function _(){if(!p.matches)return null;let y=u==="foot"||u==="camera";return{x:y||d?0:l,y:y||d?0:-c,drive:y?l:0,side:y?c:0,strafe:d?c:0,lift:d?l:0,precision:f}}return p.onchange=()=>{v(),u="",b()},b(),{enabled:p,down:m,reset:v,axes:_,sync:b,consume:()=>a.clear()}}function zd(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function D0(n){let t=n.surface;if(!t&&n.integrity<=.01){n.message("Ranger disabled \xB7 Engines lost");return}if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2),n.say(n.engine==="start"?"engineup":"enginedown")}function F0(n,t){n.engine==="start"?(n.spool=mt(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=mt(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function sh(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*mt((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function rr(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",o=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:o}}var rh=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var U0=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],fo=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function oh(n,t){let e=0,i=1;for(let[s,r,o]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let a=t[s]-n[s];if(Math.abs(a)<1e-8){if(n[s]<r||n[s]>o)return!0;continue}let c=(r-n[s])/a,l=(o-n[s])/a;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function Nd(n,t){if(oh(n,t))return[t];let e=1/0,i=[];for(let s of U0)for(let r of U0){if(!oh(n,s)||!oh(s,r)||!oh(r,t))continue;let o=fo(n,s)+fo(s,r)+fo(r,t);o<e&&(e=o,i=s===r?[s,t]:[s,r,t])}return i}function ah(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var z0=[0,11.8],aM=[1.055,2.72],N0=[0,2.72],B0=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function O0(n,t,e,i){let[s,r]=i,[o,a]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[N0,z0],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(a<11.75&&a>1.5&&Math.abs(o)<1.18?[]:Nd(e,z0)).concat([N0,aM]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let m=B0[n.jobIndex++%B0.length];c.push(...Nd(e,m)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(fo(e,i)>(n.order==="call"?3.2:7)){let m=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(m[0]=Math.sign(s||1)*5.75),c.push(...Nd(e,m))}n.nextJob=n.t+1.6}c.length===1&&fo(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=fo(e,l),d=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(o)<1.55&&a<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+mt(Math.min(d,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let p=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return p===1&&(c.shift(),c.length||(n.leaving=!1)),[o+(l[0]-o)*p,a+(l[1]-a)*p]}var an=[0,0,12.748645,7.84532,9.80665];var wa=vs,lh=11.74;function bs(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return q(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function An(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var Bd=n=>bs(n,0,10).distanceTo(q(n.x,0,n.z))<4.8,lM=n=>n.id===2?-.34:0,V0=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,H0=(n,t,e,i)=>{let[s,r]=An(n,t,e);return r<.31||r>=lh||Math.abs(s)>(r>wa?.94:1.65)?i:V0(n)+(lM(n)-V0(n))*mt((r-wa)/(lh-wa),0,1)};function Sa(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=An(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function W0(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=An(t,t.x,t.z);if(!Sa(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(bs(t,1.055,2.72)),ah(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=bs(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=q(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&q0(n,0)}}function q0(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=Pt.smoothstep(e.seatTime-s,0,1.42),o=i?r:1-r,[a,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),u=s?Pt.smoothstep(h,0,Math.min(.33,s)):0,f=bs(e,-.86+(a*(1-u)+.86)*Pt.smoothstep(o,0,.68),.451+(c-h*1.56-.451)*Pt.smoothstep(o,.55,1));e.x=f.x,e.z=f.z,e.depth=An(e,e.x,e.z)[1],e.eye=ho[1]+.324*o,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*o,n.pitch=-.052-.08*o,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function G0(n,t,e){let[i,s]=An(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function cM(n,t){let e=An(n,n.bot.x,n.bot.z),i=O0(n,t,e,An(n,n.x,n.z)),s=bs(n,...i).sub(n.bot);n.bot.add(s);let[r,o]=An(n,n.bot.x,n.bot.z);if(n.crewInside=o<7.3&&o>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=mt((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let a=Math.atan2(s.x,s.z)-n.heading;n.heading+=mt(Math.atan2(Math.sin(a),Math.cos(a)),-t*4,t*4)}}function X0(n,t,e,i){if(t.seatMotion)q0(n,e);else if(t.out){let{drive:o=0,side:a=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=mt(n.pitch+c*e*1.25,-1.25,1.25);let f=t.depth<lh&&t.depth>0&&Math.abs(An(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),d=q(a,0,-o).applyAxisAngle(q(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(f),[p,m]=An(t,t.x,t.z);if(o&&!a&&m>0&&m<10.7&&Math.abs(p)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let y=q(Math.cos(t.yaw),0,-Math.sin(t.yaw));d.addScaledVector(y,-d.dot(y)-p*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*an[t.id]*e*e,t.jumpSpeed-=an[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=q(),t.strideVel.add(d.sub(t.strideVel).clampLength(0,x));let g=t.strideVel.clone().multiplyScalar(e),v=t.x,S=t.z;G0(t,v+g.x,S)&&(t.x=mt(v+g.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),G0(t,t.x,S+g.z)&&(t.z=mt(S+g.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[w,b]=An(t,t.x,t.z);t.depth=b,t.inPassage=Math.abs(w)<1.1&&b>.5&&b<lh,t.reverse=o<0;let _=a||o?Math.atan2(a*(t.reverse?1:-1),Math.abs(o)):0;t.walkAngle=(t.walkAngle||0)+(_-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-v,t.z-S)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*mt((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&cM(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=mt(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=q(),t.move=0)}var Vd=1.04,Y0=3.24;function Z0(n,t=1){let e=Math.abs(n)/(t*(n<0?Y0:Vd));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var mo=460,ch=1130,hM=(8.376238-3.663366)/5,Ms=hM*Math.sqrt(an[2]*mo),hh=250,ji=Ms*hh,Ta=mo*Vd*Math.sqrt(Math.log(ch/.86)),Od=1650,$0=2950;function Gd(n){let t=Math.min(1,Math.max(0,(n-Od)/($0-Od)));return(1-t*t*(3-2*t))**2}var j0=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${ji.toFixed(5)}*floor(q/${ji.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(Y0*mo).toFixed(4)}:${(Vd*mo).toFixed(4)});
  float h=${ch.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${Od}.0,${$0}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(ji*.29).toFixed(1)},${(ji*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var ar=n=>n.waveFront;function Hd(n,t,e=0){let i=(s,r,o)=>((s-t+o)%r+r)%r-o;return n===2?i(120+e/Ms,hh,0):1/0}function Wd(n,t){let e=Hd(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=Ms*((n.t-120)%hh)-Ta;t.waveFront=i+ji*Math.round((t.shipZ-i)/ji)}e>t.left+60&&(t.warning=0),t.left=e}var Q0=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(an[2]*s*Math.tanh(s*.46)),e,i*2.39]}),K0=Q0.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function or(n,t,e){let i=n.weatherTime??n.t,s=ar(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-ji*Math.round((e-s)/ji),a=(ch+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*Z0(r,mo)*Gd(e-r);for(let[c,l,h,u,f]of Q0)a+=u*Math.sin(c*t+l*e-i*h+f);return a}function J0(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,o=Math.sin(r),a=Math.cos(r),c=or(t,i-7*o,s-7*a),l=or(t,i+7*o,s+7*a),h=or(t,i-4*a,s+4*o),u=or(t,i+4*a,s-4*o),f=or(t,i,s),d=(c+l+h+u+f*2)/6;t.swell=d;let p=mt(d/85,0,1);if(t.phase!=="landed"&&f>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=f),t.phase!=="landed")return;d>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let m=(l-c)/14,x=(u-h)/8,g=a*x+o*m,v=a*m-o*x,S=1+g*g+v*v,w=mt((d-850)/350,0,1),b=Ms*p*(.31+1.02*w*w*(3-2*w)),_=t.sliding&&v<0,y=Math.hypot(t.vx,t.vz-b),E=_?.009+26e-5*y:.036+.009*y,A=(1-p)*.92+p*E;t.vx+=e*(-an[2]*g/S*p-t.vx*A),t.vz+=e*(-an[2]*v/S*p+(b-t.vz)*A),d>650&&t.vz>Ms&&v<0&&(t.sliding=!0);let M=Math.atan2(-t.vx,-t.vz),T=Math.atan2(Math.sin(M-t.yaw),Math.cos(M-t.yaw)),C=p*mt((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(mt(T*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let k=(d-(t.lastLevel??d))/e;t.lastLevel=d,t.heaveRate+=e*(64*(d-t.heave)+12*(k-t.heaveRate)),t.heave=Math.max(f-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(m)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,m))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,d),t.surfing=(t.sliding||v>0)&&t.crest>d+1,t.surfSpeed=Math.hypot(t.vx,t.vz,k),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),d<.42&&(t.sliding||ar(t)>t.shipZ||Gd(ar(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function qd(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function tg(n,t,e){if(!(!e||e!==qd(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function Aa(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=An(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=wa?i<3?"Ranger cabin":"Airlock":"Outside"}function eg(n){let t=n.surface||n.entry,e=n.surface,i=Aa(n),s=e?.flood==="riding",r=s?0:t?Hd(t.id,n.t,e?.shipZ||0):1/0,o=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",a=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=rr(n);return{crew:i,hatch:o,state:a,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}var uM=["idle","walkby","engineup","enginedown","boost","boostoff","boostfuel","turn","leave","faster","slower","near","aligned","spinok","soft","deep","isco","noreturn","recover","cruise"];function uh(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?Aa(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","portbroken","collarbroken","fuel","empty","stress","fall","warn","dock","undock",...uM].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function lr(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,o=t*.008,a=0,c=1;for(let l=0;l<7;l++){a+=c*Math.abs(Math.sin(r+Math.sin(o*.83))*Math.cos(o-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-o*1.22,o=o*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*mt((i-36)/11,0,1)+Math.min(s*.296,149)*a**(e===3?1.8:1.42)}function Qi(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new ce().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function ng(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),Qi(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function Xd(n,t,e,i,s,r,o){return r&&(n.hold=null),r?s:n.hold!=null?mt(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):o?mt(e-i+n.sink*2.35,0,s):0}function Yd(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function ig(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:o=!1,x:a=0,y:c=0,side:l=0,boost:h=!1}=i,u=an[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,f=Math.exp(-t.h/4200),d=an[t.id]+17,p=n.fuel>0&&n.engine==="ready",m=(z,$,ct)=>z+mt($-z,-ct*e,ct*e);t.pitchRate=m(t.pitchRate,mt(a,-1,1)*.27,.35),t.yawRate=m(t.yawRate,mt(c,-1,1)*.41,.49),t.pitch=mt(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(mt(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),g=Math.cos(t.yaw),v=-x*t.vx-g*t.vz,S=g*t.vx-x*t.vz,w=Math.hypot(t.vx,t.vz);n.thrust=p?m(n.thrust,o?0:s,3.8):0;let b=(h?25:16)*n.thrust;t.transition=Math.sqrt(u/(.0046*f));let _=Math.max(0,v)**2*.0046*f,y=mt(Math.max(0,n.thrust)*2,0,1),E=mt(_/u,0,1)*y,A=E*mt(u+1.32*t.sink,-3,u*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),M=A+b*Math.sin(t.pitch)+51e-5*f*t.sink*Math.abs(t.sink),T=p?Xd(t,t.h,u,M,d,r,o):0,C=p&&t.hold!=null&&!s&&!l?Yd(w,d,T):0;n.liftPower=Math.hypot(T,C)/d,t.hover=!!o||t.hold!=null,t.airspeed=Math.max(0,v),t.support=E,t.sink+=e*(u-M-T),t.h+=e*-t.sink;let k=b*Math.cos(t.pitch),R=l*9-S*(.22+.025*w)-A*Math.sin(t.bank),F=t.pitch+Math.atan2(t.sink,Math.max(1,v)),L=C/Math.max(.001,w)+f*w*(57e-5+.0034*Math.sin(F)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(o?1.27:0);t.vx+=e*(-x*k+g*R-L*t.vx),t.vz+=e*(-g*k-x*R-L*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",p||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let I=lr(t.shipX,t.shipZ,t.id),U=t.h-I;t.clearance=U;let G=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&U<G+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),U<=0&&(t.h=I,t.sink>(n.gearTravel>.96?5:2.4)||w>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=I,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var sg=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],rg=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],og=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?rg:sg)[n.view-4]?.[0];function dh(n,t,e){let[,i,s]=(t.carrier?rg:sg)[t.view-4],r=q(...i),o=q(...s),a=q(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new Xt().lookAt(r,o,a)).premultiply(e.quaternion)}function ag(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),o=s?e:i,a=s?q(2.28,.53,6.42):q(-3.74,1.42,12.12),c=s?q(.46,.13,5.91+Math.min(3,r*.46)):q(0,0,8.52);n.position.copy(a).applyQuaternion(o.quaternion).add(o.position),n.quaternion.setFromRotationMatrix(new Xt().lookAt(a,c,q(0,1,0))).premultiply(o.quaternion)}function lg(n,t){let e=q(1.34,-4.59,7.88),i=q(0,di.outerY,di.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new Xt().lookAt(e,i,q(0,0,-1))).premultiply(t.quaternion)}function cg(){let n=new xn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,bi);n.wrapS=n.wrapT=nn,n.magFilter=n.minFilter=Ye,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new Wt},opacity:{value:0}},e=new te(new yn(31,32,20),new Re({transparent:!0,depthWrite:!1,side:je,uniforms:t,vertexShader:`varying vec3 dir;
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
   }`}));return e.renderOrder=-1,(i,s,r)=>{let o=r.surface,a=r.entry,c=o?o.h:a?.alt??1e6,l=o?Pt.smoothstep(c,o.id===3?900:370,1720):1-Pt.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][o?.id??a.id]))}}var hg="periapsis.transfer.v1";function dM(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=q().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function fM(n,t){if(n==="chat")return;let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function pM(n,t){return!t||typeof t!="object"?t:t.v3?q().fromArray(t.v3):t.quat?new se().fromArray(t.quat):t.v2?new Zt().fromArray(t.v2):t.v4?new me().fromArray(t.v4):t.euler?new ce().fromArray(t.euler):Array.isArray(t.path)?new zs(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function ug(n,t={}){let e=0,i=!1;function s(r=!1){let o=Date.now();if(!(!r&&o-e<1e3)){e=o;try{let a={version:2,at:o,flight:n,prefs:t.read?.()};localStorage.setItem(hg,JSON.stringify(a,fM))}catch(a){i||console.warn("Flight save unavailable",a),i=!0}}}try{let r=JSON.parse(localStorage.getItem(hg)||"null",pM);if(r?.version===2){let o=r.flight;if(!o.pos?.isVector3||!o.q?.isQuaternion||!Number.isFinite(o.t)||!o.vel?.isVector3)throw Error("Invalid flight");for(let[a,c]of Object.entries(o))!(a in Object.getPrototypeOf(n))&&a!=="say"&&a!=="chat"&&(n[a]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(a=>!a.hits)&&(n.damage=n.damage.filter(a=>a.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let a=(Date.now()-r.at)/1e3;a>5&&n.sleep(a)}}else r&&dM(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var fh=[{h:945,x:16},{h:405,x:-15}],dg=14,ph=24;function Zd(n){if(n.id===3){if(n.phase==="down")return fh.find(t=>n.h>=t.h-ph-10);if(n.phase==="up")return fh.findLast(t=>n.h<=t.h+ph+10)}}function mh(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return dg-e-Math.abs(n.shipX-t.x)}function $d(n){let t=Zd(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&mh(n,t)<2.5,s=mt(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function fg(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of fh)Math.abs(n.h-e.h)<=ph+8&&mh(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function pg(){let n=new pn,t=new sn({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of fh)for(let s of[-1,1]){let r=new gn(1,1,1,28,10,64),o=r.attributes.position,a=[];for(let c=0;c<o.count;c++){let l=o.getX(c)*s+.5,h=o.getY(c),f=o.getZ(c)*620,d=Math.max(0,Math.abs(f)-38),p=Math.sin(f*.095+l*26)*.55+Math.sin(f*.021-l*14)*.3+Math.cos(l*52+f*.37)*.15,m=mt(d/56+l*9,0,1),x=dg+Math.min(1,d/45)*(10+p*13)+Math.abs(h)*1.2,g=e+h*(ph*2+m*p*31)+p*m*13+Math.sin(f*.1)*m*3;o.setXYZ(c,i+s*(x+l**1.7*375),g,f);let v=mt(.24+(h+.5)*.49+.12*p+.105*Math.cos(h*71+f*.018)+.09*Math.sin(f*.43),.06,1);a.push(.052+.79*v*v,.14+.72*v,.225+.73*v)}r.setAttribute("color",new fe(a,3)),r.computeVertexNormals(),n.add(new te(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var mM=2/139.6,jd;function gM(){return jd||(jd=fetch(Ze("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let a=0;a<i;a++,e+=2)s[a]=t.getInt16(e,!0)*mM/400;let r=new Se;r.setAttribute("position",new De(s,3)),r.computeVertexNormals();let o=new Float32Array(i);for(let a=0;a<i;a+=9){let c=Math.abs(s[a+1]),h=Math.abs(s[a+2])<.121&&Math.abs(s[a])<.121?.145:c>.97?.27:.36;for(let u=a;u<a+9;u+=3)o[u]=h,o[u+1]=h*.99,o[u+2]=h*.94}return r.setAttribute("color",new De(o,3)),r})})),jd}var mg=eh();mg.shininess=48;function gh(n){let t=he(n),e=[],i=[],s=new sn({color:1053721,roughness:.34,metalness:.25}),r=-1;for(let a=0;a<4;a++){let c=he(t,(a-1.5)*.251,1,0);e.push(c);let l=ye(c);for(let h of[-1,1]){for(let u of[-.745,-.497,0,.497,.745])a>0&&a<3&&u<0||l.box(kt,0,u,h*.1229,.244,.004,.002);for(let u of[-.103,.103])for(let f of[-.972,-.475,.475,.972])l.cyl(2631973,u,f,h*.124,.004,.003,1.57,0,0,8)}if(a===1||a===2){for(let p of[-.627,.627])l.box(10197911,0,p,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=he(c,0,.405,.124),u=document.createElement("canvas");u.width=u.height=256;let f=new In(u);f.colorSpace=Oe;let d=new te(new cn(.219,.255),new un({map:f,toneMapped:!1}));if(d.position.z=.01,h.add(d),i.push({panel:h,map:f,c:u.getContext("2d"),i:a}),a===1){let p=document.createElement("canvas");p.width=256,p.height=384;let m=p.getContext("2d");m.fillStyle="#cc562c",m.save(),m.translate(103,354),m.rotate(-Math.PI/2),m.font="bold 114px sans-serif",m.fillText("TARS",0,0),m.restore();for(let v=0;v<12;v++)m.beginPath(),m.arc(143+37*(v%3),51+42*Math.floor(v/3),v%3===0?12:9,0,Math.PI*2),m.fill();let x=new In(p);x.colorSpace=Oe;let g=new te(new cn(.233,.33),new un({map:x,transparent:!0,depthWrite:!1,toneMapped:!1}));g.position.set(0,.063,.13),c.add(g)}}l.finish()}gM().then(a=>{a.forEach((c,l)=>{let h=new te(c,l<4?mg:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function o(a,c){if(t.scale.setScalar(a.propScale?.76:1),!(a.t>=r&&a.t-r<.12)){r=a.t;for(let{map:l,c:h,i:u}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=u===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let f=a.surface;h.fillText(u===1?"TARS":f?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let d=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);u===1?d.slice(0,5).forEach((p,m)=>h.fillText(p,14,91+m*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(f&&f.id!==2?String(f.readings||0):f?Math.max(0,Math.ceil(f.left))+" S":a.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(f?.id===3?"ICE READINGS":f?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let p=0;p<21;p++)h.fillRect(13+p*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(p*.7+a.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:o,pose(a,c,l,h=!1,u=0,f=0){let d=Math.sin(a),p=Math.cos(a),m=Math.pow(Math.abs(p),6),x=.066*c*d;for(let g=0;g<4;g++){let v=e[g],S=g===0?-1:g===3?1:0;if(h){let M=(g<2?-1:1)*.224*p;v.rotation.set(M,0,.024*d),v.position.set((g-1.5)*.251,Math.cos(M)+.126*Math.abs(Math.sin(M))+.118*Math.max(0,d*(g<2?-1:1)),-.92*Math.sin(M));continue}let w=S*d,b=c*Math.max(0,w),_=c*(S?.335*S*p:-.044*p);v.rotation.x=_,v.rotation.z=x+(S?.13*S*b:0);let y=Math.cos(v.rotation.z),E=Math.cos(_)*y+.123*(Math.abs(Math.sin(_))+Math.abs(Math.sin(v.rotation.z))),A=S?.204*b+.047*c*m:.127*c*(1-m);if(v.position.y=E+A,v.position.x=(g-1.5)*.251+.095*S*b,v.position.z=-.84*Math.sin(_)+.006*l,u>0){let M=f+g*Math.PI/4;v.rotation.x+=u*Math.atan2(Math.sin(M-_),Math.cos(M-_)),v.rotation.z*=1-u,v.position.y+=(1.012-v.position.y)*u,v.position.z*=1-u}}}}}var be=128,Ki=.25,xh=1/40,xM=.46,yM=an[2]*xM,vM=yM*xh*xh/(Ki*Ki),gg=be*Ki;function xg(){let n=new Float32Array(be*be),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(be*be*4),r=0,o=0,a=0,c=0,l=0,h=-1;for(let p=0;p<be;p++)for(let m=0;m<be;m++){let x=Math.min(m,p,be-1-m,be-1-p);i[p*be+m]=.984-.49*Math.max(0,1-x/12)**2}function u(p,m,x){if(p=Math.round(p/Ki)-r,m=Math.round(m/Ki)-o,!(p<3||m<3||p>=be-3||m>=be-3))for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++){let S=v*v+g*g;t[(m+g)*be+p+v]+=x*(S===0?1:S<=2?.31:-.2175)}}function f(){for(let m=1;m<be-1;m++)for(let x=m*be+1;x<(m+1)*be-1;x++){let g=n[x],v=n[x-1]+n[x+1]+n[x-be]+n[x+be]-4*g;e[x]=(g+(g-t[x])*i[x]+vM*v)*(.999-.04*(1-i[x]))}let p=t;t=n,n=e,e=p}function d(p,m){let x=Math.floor((p.out?p.x:p.shipX)/Ki)-be/2,g=Math.floor((p.out?p.z:p.shipZ)/Ki)-be/2;if(Math.abs(x-r)>8||Math.abs(g-o)>8){for(let v of[n,t]){e.fill(0);for(let S=1;S<be-1;S++){let w=S+g-o,b=Math.max(1,1+r-x),_=Math.min(be-1,be-1+r-x);w>0&&w<be-1&&_>b&&e.set(v.subarray(w*be+b+x-r,w*be+_+x-r),S*be+b)}v.set(e)}r=x,o=g}if(p.touch>=0&&p.touch!==h){h=p.touch;for(let v=0;v<36;v++)u(p.shipX+3.9*Math.sin(v*.17453),p.shipZ+7.6*Math.cos(v*.17453),.046)}if(p.out&&!p.inPassage&&!p.jumpHeight){let v=Math.floor(p.pace/.52),S=Math.floor(p.stride/.61);(v!==c||p.landFlex>.94)&&u(p.x+(v%2?.13:-.13),p.z,p.landFlex>.94?.096:.04),S!==l&&u(p.bot.x,p.bot.z,.067),c=v,l=S}for(a+=Math.min(.25,m);a>=xh;)f(),a-=xh;for(let v=be;v<be*be-be;v++)s[4*v]=128.5+Math.max(-127,Math.min(127,n[v]*680)),s[4*v+1]=128.5+Math.max(-127,Math.min(127,(n[v+1]-n[v-1])*740)),s[4*v+2]=128.5+Math.max(-127,Math.min(127,(n[v+be]-n[v-be])*740)),s[4*v+3]=Math.min(255,Math.abs(n[v]-t[v])*12e3);return[r*Ki,o*Ki]}return s.fill(128),{pixels:s,update:d,N:be}}var yg=`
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
`,vg=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${gg.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,_M=vg+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${j0}
  vec2 p=P.xz;
  float height=swell*h;
  ${K0}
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
}`,bM=vg+yg+`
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
}`;function MM(n,t){let e=n===2,i=new cn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=a=>a*94+a**3*1950+a**15*12500;for(let a=0;a<s.count;a++){let c=s.getX(a)*2,l=-s.getY(a)*2,h=r(c),u=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(a,h,lr(h,u,n),u)}i.computeVertexNormals();let o=new te(i,new Re({uniforms:t,vertexShader:_M,fragmentShader:bM,side:Ve}));return o.frustumCulled=!1,o}function _g(n,t,e,i){let{renderer:s,camera:r,scene:o}=n,a=new Hi,c=gh(a),l=ih(a),h=new te(new yn(18e3,40,28),new Re({side:je,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:yg+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,a.add(h);let u=new xn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,bi);u.wrapS=u.wrapT=nn,u.magFilter=u.minFilter=Ye,u.needsUpdate=!0;let f={};for(let[I,U]of Object.entries({detail:0,randomField:u,hullPlane:new me,wake:u,wakeOrigin:new Zt,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new Zt,craft:new Zt,boots:new Zt,sun:q(),air:new Wt,lightColor:new Wt,deep:new Wt}))f[I]={value:U};h.material.uniforms=f;let d=new ps(16772825,2.4);a.add(d,new Os(14872063,9007717,1.65));let p=he(a,13,0,-22),m=ye(p);m.cyl(Nt,0,.7,0,.11,1.7,0),m.box(kt,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let I of[-1,1])m.rod(Nt,[0,1.18,0],[I*.54,.05,0],.057);m.cyl(Qe,0,1.886,0,.126,.31,0,0,0,12,.126,1),m.finish();let x=fi(p,0,1.98,0,3.8,3.8,16750132,1),g=he(a),v=ye(g);for(let I of[-1,1])for(let U of[-1,1]){let G=I*2.35,z=U*4;v.rod(Nt,[I*1.66,.14,z-.64],[G,-1.42,z],.145),v.rod(10921893,[G,-1.42,z],[I*2.05,-.36,z+.78],.073),v.cyl(kt,G,-1.36,z,.147,.46,0,0,Math.PI/2),v.box(kt,G,-1.48,z,.69,.19,2.1,0,0,0,.075),v.box(Nt,G,-1.38,z-1.11,.69,.13,.49,.43,0,0,.034);for(let $=0;$<7;$++)v.box(Nt,G,-1.375,z-.81+$*.28,.51,.027,.05)}v.finish();let S=1400,w=new Float32Array(S*3),b=new Se;for(let I=0;I<w.length;I++)w[I]=Math.random();b.setAttribute("position",new De(w,3));let _=new hs(b,new Re({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));_.frustumCulled=!1,a.add(_);let y=new hs(b,new Re({transparent:!0,depthWrite:!1,uniforms:{...f,vent:{value:0},lift:{value:0},origin:{value:q()},pose:{value:new ne}},vertexShader:`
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
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));y.frustumCulled=!1,a.add(y);let E,A,M,T,C,k;function R(){E&&(T&&(a.remove(T),T.userData.release(),T=null),k&&(k.dispose(),C=k=null,f.wake.value=u),a.remove(E,A),E.geometry.dispose(),E.material.dispose(),A.dispose(),A.geometry.dispose(),A.material.dispose(),E=A=M=null)}function F(I){R(),I===2&&(C=xg(),k=new xn(C.pixels,C.N,C.N,Tn),k.magFilter=k.minFilter=Ye,k.needsUpdate=!0,f.wake.value=k),M=I,E=MM(M,f),a.add(E);let U=M===3;U&&(T=pg(),a.add(T)),f.air.value.set([0,0,12632249,11914714,15119238][M]),f.deep.value.set([0,0,4410712,3164518,4728885][M]),f.lightColor.value.set(U?13430271:16770758),f.sun.value.set(-.43,U?.34:.24,-.88).normalize(),d.position.copy(f.sun.value),A=new Us(new Qo(1,0),new sn({color:U?8562875:8802619,roughness:.86,flatShading:!0}),M===2?0:1e3);let G=new $e;for(let z=0;z<A.count;z++){let $=14+Math.random()**2*102,ct=Math.random()*6.28,Mt=$*Math.sin(ct),Gt=$*Math.cos(ct),st=.05+Math.random()**3*$*.055;$<50&&(st*=.29),G.position.set(Mt,lr(Mt,Gt,M)-st*.51,Gt),G.rotation.set(.34,ct,.21),G.scale.set(st,st*(U?1.66:.73),st*1.14),G.updateMatrix(),A.setMatrixAt(z,G.matrix)}a.add(A)}function L(I,U,G){f.detail.value=+n.ultra();let z=I.surface;z.id!==M&&F(z.id);let $=M===2,ct=z.h,Mt=z.t,Gt=z.impact;if($&&ct<30&&(f.wakeOrigin.value.set(...C.update(z,G)),k.needsUpdate=!0),f.planing.value=z.flood==="riding"?Pt.smoothstep(Math.hypot(z.vx,z.vz),26,100):0,f.hullYaw.value=z.yaw,f.stepRate.value=Math.min(1,z.move),f.t.value=z.weatherTime??Mt,f.storm.value=z.wind,f.front.value=$?ar(z):0,f.world.value=M,f.alt.value=ct,f.craft.value.set(z.shipX,z.shipZ),$){let vt=q(0,1,0).applyQuaternion(z.attitude);f.hullPlane.value.set(-vt.x/vt.y,-vt.z/vt.y,z.heave+.03,z.flood==="riding"?1:0)}f.touch.value=z.touch<0?-1:Mt-z.touch,f.robot.value.set(z.out?z.bot.x:400,z.out?z.bot.z:400),f.boots.value.set(z.out?z.x:400,z.out?z.z:400);let st=t.ship;a.add(st,e.room),st.visible=I.view!==1||z.out&&(!z.inPassage||z.depth>6.8);let X=Pt.smoothstep(ct,410,1800);st.position.set(z.shipX,ct+($?.96:1.24+.32*I.gearTravel)+z.heave+Gt*2,z.shipZ),st.quaternion.copy(z.attitude),t.body.rotation.set(-.023*X,0,-.057*X),t.update(I.t,Math.max(sh(I),z.spark||0),0,1,z,I.pos,null,1/0,I.liftPower);let J=y.material.uniforms;J.origin.value.copy(st.position),J.pose.value.setFromMatrix4(new Xt().makeRotationFromQuaternion(st.quaternion)),J.vent.value=z.vent||(z.flood==="draining"?.31:0),J.lift.value=Math.min(1,I.liftPower*2)*Math.exp(-ct*.2)+Math.exp(-Math.abs(Mt-z.touch))+.5*Math.min(1,z.heave/20),y.visible=$&&(J.vent.value>0||J.lift.value>.02),g.visible=st.visible&&I.gearTravel>.001,g.scale.y=I.gearTravel,g.position.copy(st.position),g.quaternion.copy(st.quaternion),e.update(I,U,G),e.room.visible=!st.visible||z.out||z.hatch>0,e.room.position.copy(st.position).add(q(0,-.82,0).applyQuaternion(st.quaternion)),e.room.quaternion.copy(st.quaternion);let it=(vt,B)=>H0(z,vt,B,lr(vt,B,M)-($?.34:0)),ht=it(z.x,z.z);l.pose(z,I,ht,it),c.bot.visible=z.out||z.hatch>0,c.bot.position.copy(z.bot),c.bot.position.y=it(z.bot.x,z.bot.z),c.bot.scale.setScalar(z.inPassage?.87:1),c.bot.rotation.y=z.heading;let ot=/Sampling|Testing/.test(z.botActivity||"");if(c.bot.rotation.x=ot?-.16*Math.sin(Math.PI*mt((z.nextJob-z.t)/10,0,1)):0,z.out&&c.pose(z.stride*3.13,Math.min(1,z.robotSpeed*.48),U.level,!1,z.roll,z.stride),z.out&&c.refresh(I,U),c.bot.visible&&!I.propScale&&c.bot.scale.setScalar(.9+.1*Pt.smoothstep(An(z,z.bot.x,z.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(Mt*6),p.visible=!z.sample,z.out){if(r.position.set(z.x,ht+(z.jumpHeight||0)-.071*(z.landFlex||0)+(z.eye||1.628)+Math.sin(z.pace*4)*.027,z.z),r.rotation.set(I.pitch,I.yaw,.017*Math.sin(z.pace*2),"YXZ"),I.view!==1){let vt=l.root.position.clone().add(q(0,1.13,0)),B=I.view===2?q(.46,.79,3.54).applyEuler(new ce(mt(I.pitch,-.88,.17),I.yaw,0,"YXZ")):q(0,0,5).applyEuler(new ce(-z.orbitPitch,z.orbitYaw,0,"YXZ"));for(let Vt=1;Vt<=16;Vt++){let Ct=vt.clone().addScaledVector(B,Vt/16).sub(st.position).applyQuaternion(st.quaternion.clone().invert());if(!(Math.abs(Ct.x)<.65&&Ct.z>.25&&Ct.z<9.5&&Ct.y<.97)&&Math.abs(Ct.x)<4.96&&Math.abs(Ct.y)<1.55&&Ct.z>-10.35&&Ct.z<8.65){B.multiplyScalar((Vt-1)/16);break}}r.position.copy(vt).add(B),r.position.y=Math.max(r.position.y,.6+lr(r.position.x,r.position.z,M)),r.lookAt(vt),B.length()<.66&&(l.root.visible=!1,r.position.copy(vt).add(q(0,.488,0)),r.rotation.set(I.pitch,I.yaw,0,"YXZ"))}}else if(I.view>=4)dh(r,I,st);else if(I.view===1)e.eye(r.position,I).applyQuaternion(st.quaternion).add(e.room.position),r.rotation.set(I.walk?I.pitch:I.pitch-.052-.15*(1-X)*Math.min(1,ct/150),I.yaw,0,"YXZ"),r.quaternion.premultiply(st.quaternion);else{let vt=q(5,6.6-3.6*I.liftPower*Pt.smoothstep(ct,1,7),29).applyAxisAngle(q(0,1,0),z.yaw);if(I.view===3&&(vt=q(0,0,26).applyEuler(new ce(-z.orbitPitch,z.orbitYaw,0,"YXZ"))),$&&ct<1250){if(I.view===2&&z.phase==="landed"){let Ft=Pt.smoothstep(ar(z)-z.shipZ,-Ta-460,-Ta+115)*(1-Pt.smoothstep(ar(z)-z.shipZ,2850,4500));vt.applyAxisAngle(q(0,1,0),Ft*(1.53-z.yaw)),vt.multiplyScalar(1+Ft*.27),vt.y+=Ft*Math.min(6,z.heave*.15)}let B=st.position.y+1.8,Vt=vt.y+Math.min(3,z.heave*.21);for(let Ft=2;Ft<=16;Ft++){let At=Ft/16,Qt=or(z,z.shipX+vt.x*At,z.shipZ+vt.z*At);Vt=Math.max(Vt,1.8+(Qt-B+At*7)/At)}let Ct=z.cameraLift??Vt;vt.y=z.cameraLift=Math.max(Vt,Ct+(Vt-Ct)*(1-Math.exp(-G*3.1)))}if(r.position.copy(st.position).add(vt),r.lookAt(st.position.clone().add(q(0,1.8,-1))),I.view===3&&X>0){let B=vt.clone().applyQuaternion(st.quaternion),Vt=new se().setFromRotationMatrix(new Xt().lookAt(B,q(),q(0,1,0).applyQuaternion(st.quaternion)));r.position.lerp(st.position.clone().add(B),X),r.quaternion.slerp(Vt,X)}if(I.view===2&&X>0){let B=q(0,(5.57-3.1*I.liftPower+Math.sin(I.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(st.quaternion);r.position.lerp(st.position.clone().add(B),X),r.quaternion.slerp(st.quaternion,X)}}if(I.view===2&&z.phase==="down"&&M===3&&!z.out&&!z.free){let vt=Pt.smoothstep(ct,150,355)*(1-Pt.smoothstep(ct,1210,1770)),B=q(0,31,11).applyAxisAngle(q(0,1,0),z.yaw),Vt=new se().setFromRotationMatrix(new Xt().lookAt(B,q(),q(0,1,0)));r.position.lerp(B.add(st.position),vt),r.quaternion.slerp(Vt,vt)}if(z.out&&c.bot.visible){let vt=r.position,B=q(z.x,ht+1.23,z.z).sub(vt),Vt=c.bot.position.clone().add(q(0,1.12,0)).sub(vt),Ct=mt(Vt.dot(B)/Math.max(B.lengthSq(),.001),0,1);Vt.addScaledVector(B,-Ct).length()<.83&&(c.bot.visible=!1)}let dt=.001*z.wind+91e-6*Math.abs(z.heaveRate)+.028*Math.exp(-Math.abs(Mt-z.touch)*2)+.087*Gt;r.rotateZ(Math.sin(Mt*19)*dt+Gt*.42),r.rotateX(Math.sin(Mt*41)*dt),r.updateMatrixWorld(),h.position.copy(r.position),i(a,r,I),s.setRenderTarget(null),s.clear(),s.render(a,r),o.add(st,e.room)}return L.prepare=I=>{M!==I&&F(I)},L.release=R,L}var Kd=.08,wg=n=>q(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),Sg=n=>n.carrier?q(.063,.063,.092):q(.22,.22,n.range<125?.5:.32);function Qd(n,t,e,i){let s=t-n,r=e*i;return Math.abs(s)<=r?t:n+Math.sign(s)*r}function cr(n,t,e){let i=n.q.clone().invert().multiply(e),s=q(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),o=s.setLength((i.w<0?-r:r)/t).multiplyScalar(t),a=n.aimMemory&&n.aimMemory.owner===n.auto?n.aimMemory:null,c=a?.feed?.clone()||q();if(a&&t>=.004){let f=a.q.clone().invert().multiply(e),d=q(f.x,f.y,f.z),p=2*Math.atan2(d.length(),Math.abs(f.w));c=d.setLength((f.w<0?-p:p)/t).applyQuaternion(n.q.clone().invert().multiply(e))}(!a||t>=.004)&&(n.aimMemory={q:e.clone(),feed:c.clone(),owner:n.auto});let l=Sg(n),h=wg(n),u=q();for(let f of["x","y","z"]){let d=o[f],p=Math.sqrt(1.6*l[f]*Math.abs(d))+Math.abs(c[f]);u[f]=mt(d/t,-p,p)}return u.divide(h),{x:u.x,y:u.y,z:u.z}}function Tg(n,t,e,i,s){if(e.drive!=null||e.brake)return{...cr(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||q(),o=e.velocity||q(),a=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(a).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=o.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(Kd).clampLength(0,1);return{...cr(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function Ea(n,t,e,i){let{x:s=0,y:r=0,z:o=0,brake:a=!1,precision:c=!1}=e,l=q(mt(s,-1,1),mt(r,-1,1),mt(o,-1,1)).multiply(wg(n)),h=Sg(n);n.omega.set(Qd(n.omega.x,l.x,h.x,t),Qd(n.omega.y,l.y,h.y,t),Qd(n.omega.z,l.z,h.z,t)),n.q.multiply(new se().setFromEuler(new ce(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let u=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!a,f=n.sections?.R2?.integrity??100,d=n.sections?.R3?.integrity??100,p=n.carrier?1:(f+d)/200,m=u?mt(e.drive||0,-1,1)*p:0;f!==d&&!n.carrier&&(n.omega.y+=t*m*(d-f)*8e-4),n.previousDrive=n.thrust,n.commandDrive=m,n.precision=!!c,n.thrust=c?0:n.thrust+(m-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(u&&e.strafe||0,u&&e.lift||0,c?-m:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function Jd(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:o=!1}=e,a=n.translation.clone().multiplyScalar(Kd),c=0;if(!s){let h=Pd(i,r),u=n.previousDrive-n.commandDrive,f=-Math.expm1(-6*t)/6;a.z=-h*(n.commandDrive+u*f/t),c=-h*u*((t-f)/6-.5*t*f)}a.applyQuaternion(n.q),o&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,a.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(a).applyQuaternion(n.q.clone().invert()).divideScalar(Kd).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(q(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(a,.5*t*t/i),n.vel.addScaledVector(a,t/i).clampLength(0,.12),o&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(a.length()*Jc+kd))}var tf=n=>Math.hypot(n.x-13,n.z+22),Ag=n=>n.id===2?"Wave":"";function hr(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:q(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},Wd(n,n.surface),n.omega.set(0,0,0)}function yh(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):(Qi(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),tg(n,e,t);return}if(t==="exit"||t==="board")W0(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&tf(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function Eg(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,Wd(n,i),i.phase==="landed"&&(X0(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,yh(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:o=0,side:a=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let u=i.phase!=="landed";if(u&&(s||h||r||o||a||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&Qi(n),u&&i.free)ig(n,i,t,e);else if(i.phase==="down"){let v=an[i.id];(s||r||o||a||l)&&(i.guided=!1);let S=i.id===3&&i.guided?$d(i):null,w=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),b=s<-.05,_=l||S?.hold?0:b?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,w*(1+Math.max(0,s)*.36)),y=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),E=v/(1+i.h/(i.local.radius*i.local.scale))**2,A=mt(E-y+(i.sink-_)*3.2,0,v+17);i.sink+=t*(E-y-A),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||S?.hold;let M=mt(i.h/8,0,1);i.yawRate+=(o*.37*M-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let T=Math.sin(i.yaw),C=Math.cos(i.yaw),k=mt(-1.6*i.shipZ-1.6*i.vz,-14,14),R=mt(S?(S.lateral*C-k*T)/7:a-o,-1,1)*M*7,F=mt(S?(S.lateral*T+k*C)/8:r,-1,1)*M*8;i.vx+=t*(R*C+F*T-i.vx*1.1),i.vz+=t*(F*C-R*T-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let L=i.shipX-13,I=i.shipZ+22,U=Math.hypot(L,I);if(U<14&&i.h<24&&(i.shipX=13+14*L/Math.max(.001,U),i.shipZ=-22+14*I/Math.max(.001,U)),i.waveOrigin=i.shipZ,i.id!==2){let z=Math.hypot(i.shipX,i.shipZ),$=31+Math.min(90,i.h*.22);z>$&&(i.shipX*=$/z,i.shipZ*=$/z)}i.bank+=(mt(-R*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let G=Pt.smoothstep(i.h,65,1800);i.pitch+=(-1.32*G-.095*M+F*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=A/(v+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let v=$d(i);i.vx+=t*(v.lateral-i.vx*1.1),i.shipX+=i.vx*t,v.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*Pt.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&J0(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let v=i.id===2&&i.out?i.left+(i.z-i.shipZ)/Ms:i.left;v<48&&!i.warning&&(i.warning=1,n.say("wave")),v<22&&i.warning===1&&(i.warning=2,Aa(n)==="Outside"&&n.say("backnow")),v<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(Aa(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}u&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,Qi(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=mt((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,fg(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:mt(1-i.left/78,0,1)*mt((i.left+34)/22,0,1);let{basis:f,normal:d,radius:p,scale:m,attitude:x}=i.local;i.attitude.setFromEuler(new ce(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,Pt.smoothstep(i.h,1110,1800)),n.q.copy(f).multiply(i.attitude);let g=q(i.shipX,p*m,i.shipZ).applyQuaternion(f).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(g,p+(i.h+i.heave)/m),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let v=g.clone().multiplyScalar(-i.sink);i.manualLift&&v.add(q(i.vx,0,i.vz).applyQuaternion(f).projectOnPlane(g)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:v,departing:!i.manualLift,climbed:!0,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(m),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var go=[0,0,12e3,13500,14700],Ra=1800;function ur(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*go[t]}function vh(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=q(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(q(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),o=new se().setFromRotationMatrix(new Xt().makeBasis(s,i,r)),a=o.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:o,attitude:a,scale:go[t]/e}}function Rg(n,t){let e=mt((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function SM(n,t,e,i,s){let r=Math.asin(mt(i,-1,1))*180/Math.PI,o=90-Rg(e,t.alt)*180/Math.PI,a=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<a?"lowentry":r>o+10?"steep":r<o-10?"shallow":"";t.band={pitch:r,desired:o,min:a,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function Cg(n,t,e,i){let s=ur(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),o=q(0,0,-1).applyQuaternion(n.q),c=q(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=Rg(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),u=new se().setFromUnitVectors(o,h),f=n.q.clone().rotateTowards(u.multiply(n.q),i*.21);return{...cr(n,i,f),drive:mt(o.dot(r)*1.6,0,1)}}function Ig(n,t,e,i,s,r,o,a,c=!1,l=!1){let h=n.body[t],u=go[t]/e,f=n.pos.clone().sub(h).normalize(),d=f.clone().negate(),p=ur(n,t,e),m=n.entry;if(!m){if(p>Ra&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&p>Ra&&!n.manualEntry&&!(r>0&&s.dot(d)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;m=n.entry={id:t,alt:p,velocity:n.vel.clone().multiplyScalar(n.range<130?840:u).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(m.band=null,c&&(m.manualLift=!0),m.departing)if(a||r)m.departing=!1,n.thrust=0;else{let T=2.26*go[t]-p,C=Math.min(340,Math.sqrt(Math.max(0,T)*16)),k=-m.sink+mt(C+.3+m.sink,-10*i,7*i),R=m.velocity.clone().projectOnPlane(f).multiplyScalar(Math.exp(-i*.38));if(m.velocity.copy(f).multiplyScalar(k).add(R),n.pos.addScaledVector(m.velocity,i/u),n.vel.copy(m.velocity).divideScalar(u),m.alt=ur(n,t,e),m.sink=-k,n.thrust=.86,m.alt<=Ra&&k<0){let F=vh(n,t,e),L=m.velocity.clone().applyQuaternion(F.basis.clone().invert());hr(n,{...F,height:m.alt,sink:-k,lateral:L.x,longitudinal:L.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=F.attitude.clone()}else T<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"),n.say("leave"));return!0}(a||r)&&(n.guided=!1);let x=m.velocity,g=an[t]/(1+p/go[t])**2,v=x.dot(d),S=Math.exp(-Math.max(0,p)/4200),w=Math.sqrt(Math.max(0,p-Ra)*16+86**2),b=n.guided&&n.fuel>0?mt((v-w)*2,0,45):0,_=c&&n.fuel>0&&n.engine==="ready",y=(o?19.61:9.80665)*n.thrust,E=Math.min(.48,S*(l?.0018:16e-5)*x.length()),A=an[t]+17,M=n.fuel>0?Xd(m,p,g,y*s.dot(f)-E*v,A,_,!1):0;if(m.hold!=null&&!r&&n.fuel>0){let T=x.clone().projectOnPlane(f),C=Yd(T.length(),A,M);x.addScaledVector(T.normalize(),-C*i),n.liftPower=Math.hypot(M,C)/A}else n.liftPower=Math.min(1,(M+b)/A);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(m.hold=null),a)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(d,i*(g-b)),x.addScaledVector(s,i*y),x.addScaledVector(f,i*M),x.multiplyScalar(Math.exp(-i*E)),n.guided||p<9e3){let T=x.clone().addScaledVector(d,-x.dot(d));x.addScaledVector(T,-Math.min(1,i*(n.guided?.025+.25*S:.14*S)))}if(m.heat=mt(S*x.lengthSq()/39e3,0,1),m.sink=x.dot(d),m.braking=b>0,n.pos.addScaledVector(x,i/u),n.vel.copy(x).divideScalar(u),m.alt=ur(n,t,e),m.sink>0&&!_&&(m.manualLift=!1),m.alt<11e3&&m.sink>=0&&!m.manualLift&&!_&&m.hold==null&&SM(n,m,t,s.dot(d),w),m.alt<=Ra){let T=vh(n,t,e),C=x.clone().applyQuaternion(T.basis.clone().invert());hr(n,{...T,guided:n.guided,height:m.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=m.hold,_?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=T.attitude.clone()):t===3&&n.say("icepath")}else m.alt>4.4*go[t]&&m.sink<0&&(n.liftAxis=c?f.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var ws=n=>9.80665*(n?2:1),Hn=299792458,dr=ws(!0),TM=14766e7;function Pn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function _h(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,Pt.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let o=new zs(i),a=o.getLength()*TM,c=2*Hn/dr*Math.acosh(1+a*dr/(2*Hn*Hn));return{curve:o,duration:c,meters:a}}function ef(n){if(n.first){let u=n.elapsed<n.first.duration,f=u?n.first:n.last;f.elapsed=u?n.elapsed:n.elapsed-n.first.duration;let d=ef(f);return n.kps=f.kps,n.braking=f.braking,n.passed=!u,n.remaining=f.remaining+(u?n.last.meters/1e3:0),d}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),o=r?Math.max(0,t-e):e,a=(r?n.endRapidity:n.startRapidity)||0,c=a+o*dr/Hn,l=2*Hn*Hn*(Math.sinh(c*.5)**2-Math.sinh(a*.5)**2)/dr/Math.max(1,s),h=r?1-l:l;return n.kps=Hn*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(Pt.clamp(h,0,1))}var AM=185e6,Ca=(n,t,e=!0)=>(100+n)*-Math.expm1(-ws(e)*t/AM);function Pg(n,t,e){let i=Math.atanh(t/Hn),s=Math.atanh(e/Hn),r=Math.acosh((n.meters*dr/(Hn*Hn)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Hn/dr,duration:(2*r-i-s)*Hn/dr}}function kg(n,t,e,i,s,r){let o=i[r],a=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,u=2*Math.asin(1/(1+l*h**2/c)),f=e.clone().cross(o).setLength([0,0,42800,29100,21100][r]),d=f.clone().normalize(),p=t.clone().sub(o).normalize(),m=p.clone().addScaledVector(d,-p.dot(d)).normalize(),x=Math.acos(Pt.clamp(d.dot(p),-1,1)),g=Math.min(Math.PI-u,x),v=C=>f.clone().addScaledVector(d,h*Math.cos(C)).addScaledVector(m,h*Math.sin(C)),S=v(g+u),w=v(g),b=S.length(),_=w.length();if(_<=b||n.distanceTo(o)<a*2.7)return null;let y=o.clone().addScaledVector(e,a*1.46),E=Pg(_h(n,y,e),0,b),A=Pg(_h(y,t,e),_,0),M=E.duration+A.duration,T=E.meters+A.meters;return{via:r,turn:u,gain:_-b,vi:b,vo:_,first:E,last:A,curve:E.curve,meters:T,duration:M}}var EM=n=>1+Math.sqrt(Math.max(1-n*n,0)),Ug=(n,t="in")=>({spin:n,rHorizon:EM(n),chart:t}),Wn=Ug(.94,"in"),Lg=new Map;function zg(n){let t=Lg.get(n);return t||Lg.set(n,t=Ug(n,"in")),t}function RM(n){return[n[0],-n[2],n[1]]}var nf=n=>[n,0,0,0],fr=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2],n[3]+t[3]],Dg=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2],n[3]-t[3]],Ri=(n,t)=>[n[0]*t[0],n[1]*t[0]+t[1]*n[0],n[2]*t[0]+t[2]*n[0],n[3]*t[0]+t[3]*n[0]],Ji=(n,t)=>[n[0]*t,n[1]*t,n[2]*t,n[3]*t];function sf(n,t){let e=1/t[0],i=n[0]*e;return[i,(n[1]-t[1]*i)*e,(n[2]-t[2]*i)*e,(n[3]-t[3]*i)*e]}function Fg(n){let t=Math.sqrt(Math.max(n[0],1e-300)),e=.5/t;return[t,n[1]*e,n[2]*e,n[3]*e]}function yo(n,t=Wn){let e=t.spin,i=n[0]*n[0]+n[1]*n[1]+n[2]*n[2]-e*e;return Math.sqrt(Math.max(.5*(i+Math.sqrt(i*i+4*e*e*n[2]*n[2])),1e-300))}function rf(n,t){let e=t.spin,i=[n[0],1,0,0],s=[n[1],0,1,0],r=[n[2],0,0,1],o=Ri(r,r),a=Dg(fr(fr(Ri(i,i),Ri(s,s)),o),nf(e*e)),c=Ji(fr(a,Fg(fr(Ri(a,a),Ji(o,4*e*e)))),.5),l=Fg(c),h=sf(Ji(Ri(c,l),2),fr(Ri(c,c),Ji(o,e*e))),u=sf(nf(1),fr(c,nf(e*e))),f=t.chart==="in"?1:-1,d=f*e;return{r:l,f:h,lx:Ji(Ri(fr(Ri(l,i),Ji(s,d)),u),f),ly:Ji(Ri(Dg(Ri(l,s),Ji(i,d)),u),f),lz:Ji(sf(r,l),f)}}function Mh(n,t=Wn){return rf(n,t).f[0]}function vo(n,t=Wn){let e=rf(n,t);return[e.lx[0],e.ly[0],e.lz[0]]}function Ia(n,t=Wn){let e=Mh(n,t),i=[1,...vo(n,t)],s=[-1,1,1,1];return i.map((r,o)=>i.map((a,c)=>(o===c?s[o]:0)+e*r*a))}function Ng(n,t=Wn){let e=Mh(n,t),i=[-1,...vo(n,t)],s=[-1,1,1,1];return i.map((r,o)=>i.map((a,c)=>(o===c?s[o]:0)-e*r*a))}function wh(n,t,e,i=Wn){let s=rf(n,i),r=[s.lx[0],s.ly[0],s.lz[0]],o=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2],a=s.f[0],c=[0,1,2].map(h=>t[h]-a*o*r[h]),l=[1,2,3].map(h=>{let u=t[0]*s.lx[h]+t[1]*s.ly[h]+t[2]*s.lz[h];return .5*(o*o*s.f[h]+2*a*o*u)});return{dP:c,dp:l}}var xo=(n,t,e)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]];function CM(n,t,e,i,s=Wn,r=null){let o=(p,m)=>{let x=wh(p,m,e,s);return r&&(x.dp=x.dp.map((g,v)=>g+r[v])),x},a=o(n,t),c=o(xo(n,.5*i,a.dP),xo(t,.5*i,a.dp)),l=o(xo(n,.5*i,c.dP),xo(t,.5*i,c.dp)),h=o(xo(n,i,l.dP),xo(t,i,l.dp)),u=(p,m,x,g)=>[0,1,2].map(v=>(p[v]+2*m[v]+2*x[v]+g[v])*i/6),f=u(a.dP,c.dP,l.dP,h.dP),d=u(a.dp,c.dp,l.dp,h.dp);return{P:[n[0]+f[0],n[1]+f[1],n[2]+f[2]],p:[t[0]+d[0],t[1]+d[1],t[2]+d[2]]}}function bh(n,t,e,i=Wn){let s=Mh(n,i),r=vo(n,i),o=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2];return-e+s*o}function IM(n,t,e=Wn){let i=Mh(n,e),s=vo(n,e),r=t[0]*s[0]+t[1]*s[1]+t[2]*s[2],o=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=i*i*r*r+(1+i)*(o-i*r*r+1);return(i*r-Math.sqrt(Math.max(a,0)))/(1+i)}function Bg(n,t,e,i=Wn){let s=bh(n.P,n.p,n.pt,i),r=CM(n.P,n.p,n.pt,e,i,RM(t||[0,0,0]));n.P=r.P,n.p=r.p,n.pt=IM(n.P,n.p,i);let o=bh(n.P,n.p,n.pt,i);return n.t+=.5*e*(s+o),n.tau+=e,n}function Pa(n,t,e){let i=0;for(let s=0;s<4;s++)for(let r=0;r<4;r++)i+=n[s][r]*t[s]*e[r];return i}function Og(n,t,e,i=Wn){let s=Ng(n,i),r=[e,t[0],t[1],t[2]];return s.map(o=>o[0]*r[0]+o[1]*r[1]+o[2]*r[2]+o[3]*r[3])}function of(n,t,e=Wn){let i=Ia(n,e),s=Math.sqrt(-Pa(i,t,t)),r=t.map(a=>a/s),o=i.map(a=>a[0]*r[0]+a[1]*r[1]+a[2]*r[2]+a[3]*r[3]);return{P:[...n],p:[o[1],o[2],o[3]],pt:o[0],tau:0,t:0}}var ka=492.55;var PM=299792458,Hg=ka/PM,Vg=new H(0,1,0),kM=(n,t)=>1/(n**1.5+t);function Th(n){if(!n.ks||n.ks.spin!==n.spin){let t=new se().setFromUnitVectors((n.up||Vg).clone().normalize(),Vg);n.ks={q:t,inv:t.clone().invert(),par:zg(n.spin),spin:n.spin}}return n.ks}var af=(n,t)=>{let e=t.clone().applyQuaternion(n);return[e.x,-e.z,e.y]},lf=(n,t)=>new H(t[0],t[2],-t[1]).applyQuaternion(n);function Gg(n,t){let e=Math.hypot(n[0],n[1],n[2]),i=Math.hypot(n[0],n[1]);if(e<1e-300)return[0,0,0];let s=Math.hypot(e,t)*i/e,r=Math.atan2(n[1],n[0])+Math.atan2(t,e);return[s*Math.cos(r),s*Math.sin(r),n[2]]}function cf(n,t){let e=t.spin,i=yo(n,t),r=Math.hypot(n[0],n[1])/Math.hypot(i,e),o=Math.atan2(n[1],n[0])-Math.atan2(e,i);return[i*r*Math.cos(o),i*r*Math.sin(o),n[2]]}function Wg(n,t,e,i){let s=Math.hypot(e[0],e[1],e[2]);if(s<1e-300)return[0,0,0];let r=1e-5*Math.max(1,i),o=e.map(l=>l/s),a=n(t.map((l,h)=>l+r*o[h])),c=n(t.map((l,h)=>l-r*o[h]));return a.map((l,h)=>(l-c[h])/(2*r)*s)}var qg=(n,t)=>new H().crossVectors(n.axis,t).multiplyScalar(n.omega);function hf(n,t,e){let{q:i,par:s}=Th(e),r=s.spin,o=af(i,n),a=t.clone().add(qg(e,n)),c=af(i,a).map(d=>d*ka),l=Gg(o,r),h=Wg(d=>Gg(d,r),o,c,Math.hypot(...o)),u=Ia(l,s),f=[1,...h];if(!(Pa(u,f,f)<-.02)){let d=vo(l,s);f=[1,-.85*d[0],-.85*d[1],-.85*d[2]]}return of(l,f,s)}function LM(n,t,e,i,s=0){let{inv:r,par:o}=Th(t),a=o.spin,c=wh(n.P,n.p,n.pt,o).dP,l=bh(n.P,n.p,n.pt,o),h=c.map(d=>d/l),u=cf(n.P,o),f=Wg(d=>cf(d,o),n.P,h,Math.hypot(...n.P));return e.copy(lf(r,u)),i.copy(lf(r,f)).divideScalar(ka),s&&(e.applyAxisAngle(t.axis,s),i.applyAxisAngle(t.axis,s)),i.sub(qg(t,e)),n}function DM(n,t,e,i){let s=Ia(n.P,i),r=Og(n.P,n.p,n.pt,i),o=[0,e[0],e[1],e[2]],a=Pa(s,r,o),c=o.map((u,f)=>u+a*r[f]),l=Math.sqrt(Pa(s,c,c));if(!(l>1e-9))return;let h=of(n.P,r.map((u,f)=>u+t*c[f]/l),i);!h.p.every(Number.isFinite)||!Number.isFinite(h.pt)||(n.p=h.p,n.pt=h.pt)}var Sh=n=>n.P.every(Number.isFinite)&&n.p.every(Number.isFinite)&&Number.isFinite(n.pt);function Xg(n,t,e,i=0,s=null){let r=yo(n.P,e),o=Math.min(400,Math.max(1,Math.ceil(t/(.03*(r**1.5+e.spin)))));for(let a=0;a<o;a++)Bg(n,null,t/o,e),i&&s&&DM(n,i*t/o,s,e);return n}function Yg(n,t,e,i,s=null){let{q:r,par:o}=Th(e),a=i/ka;if(!(a>0))return null;let c=hf(n,t,e);if(!Sh(c)||(Xg(c,a,o,s?.accel||0,s?.accel?af(r,s.dir):null),!Sh(c)))return null;let l=-e.omega*c.t*ka,h=new H,u=new H;return LM(c,e,h,u,l),[h.x,h.y,h.z,u.x,u.y,u.z].every(Number.isFinite)?(n.copy(h),t.copy(u),{r:yo(c.P,o),energy:-c.pt}):null}function Zg(n,t,e){let i=hf(n,t,e);return Sh(i)?-i.pt:NaN}function $g(n,t,e,i,s=180){let{inv:r,par:o}=Th(e),a=hf(n,t,e),c=[],l=()=>lf(r,cf(a.P,o));c.push(l());for(let h=0;h<s;h++){let u=yo(a.P,o),f=Math.hypot(...wh(a.P,a.p,a.pt,o).dP),d=Math.min(.018/kM(u,o.spin),.027*(u**1.5+o.spin),.06*u/Math.max(f,1e-6));if(Xg(a,d,o),!Sh(a))break;let p=l();if(p.length()<i.low||p.length()>i.high)break;c.push(p)}return c}var uf=1/492.55,FM=(n,t)=>uf/(n**1.5+t);function La(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:FM(n.length(),e),spin:e,up:t}}function jg(n,t,e){let i=q().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/uf),r=t.clone().divideScalar(Math.hypot(uf,t.length())),o=r.dot(i.normalize()),a=Math.max(0,r.lengthSq()-o*o);return 299792.458*Math.sqrt((s+o)**2+a*(1-s*s))/(1+s*o)}function Ah(n,t,e,i,s=null){return Yg(n,t,e,i,s)}function Qg(n,t,e){return $g(n,t,e,{low:Fe(e.spin),high:94})}var ti=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],Kg=Array.from({length:12},(n,t)=>q(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),Ci=Kg.concat([q()]),UM=[...Kg.map((n,t)=>[t,(t+1)%12]),[12,0]],Jg=UM.map(([n,t])=>{let e=Ci[t].clone().sub(Ci[n]),i=e.length(),s=Ci[n],r=Ci[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function tx(n){let t=Ci.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var zM=8,NM=new Set(["warn","deep","isco","noreturn","fall","stress","fast","fail","backnow","wave","missed","hotentry"]),BM=90,OM=90,VM=60,GM=1.6,HM=45,WM=30,qM=60,XM={x:1.055,z:2.754},YM=4e3,ZM=6e3,$M=3,jM=10,QM=20,KM=n=>2*(1+Math.cos(2/3*Math.acos(-Math.max(-1,Math.min(1,n))))),JM=n=>[["deep",3*Ge(n)],["isco",Ge(n)],["noreturn",KM(n)]],Eh=.06;function tw(n,t){if(!(t>0))return null;let e=Math.log10(t);return n.decade==null?(n.decade=Math.floor(e),null):e>n.decade+1+Eh?(n.decade=Math.floor(e-Eh),"faster"):e<n.decade-Eh?(n.decade=Math.floor(e+Eh),"slower"):null}function ex(n,t=()=>performance.now()/1e3,e=Math.random){let i={clock:t,rand:e,last:-1e9,cool:{}},s=()=>Object.assign(i,{last:t(),stepAt:t(),inputAt:t(),idleWait:BM,cool:{},quiet:!0,turning:null,cruiseFor:null,cruised:!1,boostAt:-1,boostFuel:!1,decade:null,descent:null,nearArmed:!1,docking:{},hold:{}});i.mark=()=>{i.last=t()},i.say=(o,a={})=>{let c=t(),l=a.urgent||NM.has(o)?0:a.gap??zM;return c-i.last<l||a.cool&&c-(i.cool[o]??-1e9)<a.cool?!1:(i.cool[o]=c,n.say(o),!0)},i.reset=()=>{s()};function r(){return!n.surface&&!n.entry&&!n.fall&&!n.docked&&!n.seal&&!n.eva&&!n.dead&&!n.walk&&!n.aboardWalk&&n.view!==3&&!(n.sol===n.stationSol&&!n.carrier&&n.range<500)}return i.step=(o,a={})=>{let c=t();c-i.stepAt>2&&(i.inputAt=c),i.stepAt=c;let{x:l=0,y:h=0,z:u=0,drive:f=0,boost:d=!1,brake:p=!1,lift:m=0,strafe:x=0,side:g=0}=a;(l||h||u||f||p||m||x||g)&&(i.inputAt=c);let S=c-Math.max(i.last,i.inputAt);if(r()&&!n.sol&&S>=i.idleWait&&i.say("idle",{gap:0})&&(i.idleWait=OM+e()*VM),n.walk&&n.inRanger&&!n.eva&&!n.surface?.out){let _=n.tars||XM;Math.hypot(n.walkPos.x-_.x,n.walkPos.z-_.z)<GM&&i.say("walkby",{cool:HM})}if(!!(d&&f&&r()&&!n.auto&&n.engine==="ready")?i.boostAt<0?(i.boostAt=c,i.boostFuel=!1,i.say("boost",{gap:3})):!i.boostFuel&&c-i.boostAt>jM&&(i.boostFuel=!0,i.say("boostfuel",{gap:3})):i.boostAt>=0&&(c-i.boostAt>=$M&&i.say("boostoff",{gap:3}),i.boostAt=-1),r()&&!n.auto){if((l||h||u)&&!i.turning&&(i.turning=n.q.clone()),i.turning&&!(l||h||u)&&n.omega.length()<.003){let _=i.turning.angleTo(n.q)*180/Math.PI;i.turning=null,_>WM&&i.say("turn",{cool:qM})}}else i.turning=null;if(!n.sol&&!n.surface){let _=tw(i,n.rate);_&&i.say(_,{gap:3})}else i.decade=null;if(n.range!=null&&n.sol===n.stationSol&&!n.carrier&&!n.docked&&(n.range>ZM?i.nearArmed=!0:i.nearArmed&&n.range<YM&&(i.nearArmed=!1,!n.auto&&n.closing>0&&r()&&i.say("near",{gap:3}))),!n.sol&&!n.surface&&!n.fall&&!n.docked&&!n.carrier){let _=JM(n.spin),y=n.r,E=i.descent||(i.descent={done:[],outer:0});if(y<_[0][1]){let A=-1;_.forEach(([M,T],C)=>{y<T&&!E.done.includes(M)&&(E.done.push(M),A=C,E.outer=Math.max(E.outer,T))}),A>=0&&i.say(_[A][0],{urgent:!0})}else E.done.length&&y>E.outer*1.04&&(i.say("recover",{gap:2}),i.descent=null)}else n.fall&&(i.descent=null);let b=n.auto;if(b&&!b.world&&!["tour","dive","passage"].includes(b.type)){let _=0,y=b.duration,E=b.legs?.find(M=>M.time+M.seconds>b.elapsed+1e-8);E&&(_=E.time,y=E.seconds);let A=E||b;i.cruiseFor!==A&&(i.cruiseFor=A,i.cruised=!1),!i.cruised&&y>QM&&b.elapsed>=_+y/2&&(i.cruised=!0,i.say("cruise",{gap:3}))}else i.cruiseFor=null;if(!n.auto&&!n.carrier&&!n.entry&&n.sol===n.stationSol&&n.range<125){let _=i.docking,y=n.offset<.22&&n.alignment<4,E=n.phase<6&&n.spinError<2;y?_.lostLine&&!_.aligned&&(_.aligned=!0,i.say("aligned",{gap:3})):_.lostLine=!0,E?_.lostRoll&&!_.spinok&&(_.spinok=!0,i.say("spinok",{gap:3})):_.lostRoll=!0}else n.range<150||(i.docking={})},s(),i}var _o=Math.PI*2,ei=()=>new se,Ke=(n,t,e,i="YXZ")=>ei().setFromEuler(new ce(n,t,e,i)),mr=(n,t=q(0,1,0))=>ei().setFromRotationMatrix(new Xt().lookAt(q(),n,t)),pr=Ke(0,Math.PI,0),sx=Ke(-.125,.072,-.145,"ZXY"),Ch=Ke(-.09,0,0).multiply(sx),pi=q(0,1,0).applyQuaternion(Ch.clone().invert()),mf=q(0,0,29).applyQuaternion(sx.clone().invert()),$t=840,Rh=_o*5.6/60,xf=q(466,-44,-810).divideScalar($t),rx=mr(xf),nw=q(0,0,1).applyQuaternion(rx),kh=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],Je=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],gr=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),Fa=(n,t,e)=>q(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(Ch.clone().invert()),qn=[0,26/$t,.34,.82,1.14,1e3/$t];function iw(n,t){return[q(),mf.clone().add(xf),Fa(10.3,-1.11,.34),Fa(20,1.45,-.08),Fa(40,-.85,.13),Fa(61,1.78,-.04)]}var yf=.052,nx=3,vf=3.9,sw=.42,ff=1e7,ix=.15,rw=30;function ox(n,t){let e=Math.sqrt(n),i=64,s=0;for(let r=0;r<=i;r++){let o=e*r/i,a=r===0||r===i?1:r%2?4:2;s+=a*2*o*o/Math.sqrt(Math.max(2-t*o*o,1e-9))}return s*e/i/3}function ow(n,t,e){let i=0,s=e;for(let r=0;r<48;r++){let o=.5*(i+s);ox(o,t)<n?i=o:s=o}return .5*(i+s)}function aw(n,t,e){let i=Math.min(n,Fe(e)),s=1-t*t;return{E:t,drift:s,r:i,rmax:i,rem:ox(i,s),lam:1,vlam:0,broken:!1,spag:0}}function lw(n,t){let e=n.rem,i=n.r;n.rem=e*Math.exp(-t/sw);let s=Math.max(1e-5,ow(n.rem,n.drift,n.rmax)),r=e-n.rem,o=Math.ceil(r*Math.sqrt(2/Math.min(s,i)**3)/.08);o=Math.min(2e3,Math.max(1,o));let a=r/o;for(let c=1;c<=o;c++){let l=e-a*(c-.5),h=i*Math.pow(Math.max(l,1e-300)/e,2/3),u=Math.max(1e-5,Math.min(i,h)),f=2/u**3;n.broken?(n.vlam+=a*f*n.lam,n.lam=Math.min(1e6,n.lam+a*n.vlam)):(n.lam=ff/(ff-Math.min(f,.99*ff)),n.vlam=0,n.lam-1>ix&&(n.broken=!0,n.lam=1+ix,n.vlam=Math.sqrt(f)*n.lam))}return n.r=s,n.spag=Math.max(n.spag,Pt.smoothstep(n.lam,1,rw)),n.r}var Ih=7*365.25*24,cw=3e6,pf=Fa(10.3,-1.11,.34).length(),hw=24;function uw(n,t){let e=Math.max(Ge(t),n);return(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5))}function gf(n,t){let e=Fe(t);if(n<=pf)return Math.min(cw,Ih*(pf-e)/Math.max(.002,n-e));let i=Pt.smoothstep(n,pf,hw);return Math.exp((1-i)*Math.log(Ih)+i*Math.log(uw(n,t)))}function Ss(n,t){return{speed:299792.458*n/(n**1.5+t),period:_o*492.55*(n**1.5+t),rate:gf(n,t)}}var Ph=class{constructor(t=()=>{}){this.chat=ex(this),this.say=e=>{this.chat.mark(),t(e)},this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:Rh,stationVelocity:q(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:q(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:mf.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:ei(),vel:q(),omega:q(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,spag:0,lam:1,plunge:null,lostAt:null,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:rx.clone(),dockAxis:nw.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:q(0,8,35),freeQ:ei(),view:2,walk:!1,walkPos:q(...ho),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.chat.reset(),this.q.copy(mr(this.pos.clone().negate(),pi)).multiply(Ke(yf,0,0)),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto&&this.auto.type!=="dive"||this.docked||this.vel.lengthSq()===0&&this.r>Ge(this.spin))&&(this.frame=La(this.pos,pi,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*$t/1e3:jg(this.pos,this.vel,this.frame),this.body=iw(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(pr),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*Rh+this.spinBias,this.stationQ=this.mount.clone().multiply(Ke(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<qn[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*$t<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?ur(this,this.arrival,qn[this.arrival]):null,this.rate=this.sol?1:gf(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=Pt.lerp(Ih,this.rate,Pt.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*$t,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*$t,this.closing=-t.normalize().dot(this.vel)*$t,this.alignment=q(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(mt(q(0,1,0).applyQuaternion(this.q).dot(q(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(Ch).normalize(),s=Math.asin(mt(i.y,-.998,.998)),r=Ke(s,0,0).multiply(Ke(0,-Math.atan2(i.x,i.z),0)).multiply(Ch).multiply(t);return[Math.max(Fe(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...ho)}viewAs(t){if(!(this.fall&&(this.carrier||t>2))){if(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&this.eva){let e=this.eva;this.freePos.copy(e.pos).add(q(3,2,8).applyQuaternion(e.orientation)),this.freeQ.setFromRotationMatrix(new Xt().lookAt(this.freePos,e.pos,q(0,1,0).applyQuaternion(e.orientation))),this.fromCam=!1,this.freeMoved=!1;return}t===3&&(this.freePos.copy((this.carrier?q(32,26,82):q(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,$t),this.freeQ.copy(this.q).multiply(this.carrier?Ke(-.28,.37,0):Ke(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1)}}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(pr),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(Ci[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...Cd))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(pr))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canBail(){return!this.eva&&!this.surface&&!this.linked&&!this.fall&&!this.dead&&(this.integrity<=.01||!!this.sections.R0?.area)}bail(){this.canBail&&Td(this,$t)}freeFly(t,{x:e=0,y:i=0,z:s=0,drive:r=0,boost:o=!1,side:a=0}){this.freeQ.multiply(Ke(e*t,i*t,s*t));let c=q(a,0,-r).applyQuaternion(this.freeQ);!o&&!r&&!a&&this.freeGear>1&&this.t-(this.freeIdle??this.t)>1.5&&(this.freeGear=1),(r||a)&&(this.freeIdle=this.t),this.freePos.addScaledVector(c,t*(o?270*10**((this.freeGear||1)-1):12)),(r||a||o)&&(this.freeMoved=!0)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked&&!wd(this)?Pt.smoothstep(this.t-this.securedAt,.12,1.81):0}get dockFault(){return this.carrier?"":Md(this)}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,o=a=>a<2.34?.28:a<2.84?.53:a<7.56?.451:.32;i.x=mt(i.x+t.x*e*1.56,-o(i.z),o(i.z)),Math.abs(i.x)<=o(s)&&(i.z=mt(s,.88,r?9.5:this.innerDoor>=.6?vs-.36:2.79)),i.z>=9.21&&this.crossPort(),this.linked&&!r&&i.z>2.7&&wd(this)&&this.message("Endurance hub open to vacuum \xB7 Hatch stays shut",2)}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?q(...ho):q(...Cd),s=e?q(0,1.575,1.47):q(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=Pt.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=Pt.lerp(e.chair.x,e.aisle.x,Pt.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=tx(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?mf:s.clone().addScaledVector(i.clone().sub(s).normalize(),qn[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let o=e?kg(i,r,pi,this.body,qn,e):_h(i,r,pi);if(!o)return null;let a=this.carrier||this.docked?null:_a(this.pos,this.body[1],this.dockAxis,$t,!1,this.vel,this.q,this.fuel);return o.rangerCost=a?sr(a):0,o.dockingTime=a?.duration||0,o.cost=Ca(this.endFuel,o.duration),o.allowed=this.endFuel>=o.cost&&this.fuel>=o.rangerCost,o}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/_o))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return vh(this,this.arrival,qn[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(q(0,.15,1).normalize(),qn[t]*3.26),this.anchor=this.pos.clone().add(xf),this.q.copy(mr(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||hr(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",o=r?this.plan(t,i):null;if(r&&!o){this.message("No transfer needed or flyby unavailable");return}if(o&&!o.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}if(!this.docked&&(t===1||r)&&this.dockFault){this.say(this.dockFault),this.message(this.dockFault==="portbroken"?"Endurance docking port damaged \xB7 No seal possible":"Ranger docking collar damaged \xB7 No seal possible",6);return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||o)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let a=o;if(!a&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=a?.duration??(e==="tour"?Ss(Math.max(this.r,Ge(this.spin)),this.spin).period:e==="dive"?600:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!a&&(Object.assign(l,_a(this.pos,this.body[1],this.dockAxis,$t,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=sr(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(a){Object.assign(l,a),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=_o,l.center=q(),h>=2&&h<=4){let u=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=_o*Math.sqrt(u**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=La(l.fromV,pi,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+Je[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/$t),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/$t),this.updateEnvironment(),t||(this.message("Ranger released"),this.say("undock"))}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*$t,r=i.normalize().multiplyScalar(e.through?-1:1),o=q(0,0,-1).applyQuaternion(this.q),a=ei().setFromUnitVectors(o,r).multiply(this.q),c=o.dot(r)>.998,l=this.vel.length()*$t,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let u=!c&&l>.18||e.through&&s>3100,f=!c||u||e.through?0:l<96?1:0;e.stage=u?"Braking":c?e.through?"Clearing throat":f?"Accelerating":"Coasting":"Aligning",Ea(this,t,{...cr(this,t,a),drive:f,boost:!0,brake:u},!1),this.vel.addScaledVector(o,t*this.thrust*ws(!0)/$t),u&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-Ca(h,t*(Math.abs(this.thrust)+Number(u)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(u))*1.38),e.through&&u&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=qn[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),o=s.dot(r),a=r.lengthSq();if(o>=0||!a||s.lengthSq()<i*i-1e-8)return;let c=o*o-a*(s.lengthSq()-i*i);if(c<=0)return;let l=(-o-Math.sqrt(c))/a;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*$t),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=q(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:o,fromQ:a}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=mt(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),u=this.body[s],f=ei();if(e.curve)this.pos.copy(ef(e)),this.endFuel=Math.max(0,e.startFuel-Ca(e.startFuel,e.elapsed)),f=s===1?this.mount.clone():s===0?ei():mr(u.clone().sub(this.pos),pi).multiply(Ke(-.09,-.06,0));else if(i==="tour"){let m=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(m).add(e.center),f=mr(m.clone().negate(),e.axis).multiply(Ke(-.13,.08,-.14*Math.sin(_o*c))),!e.world)for(let[x,g]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(g)}else if(i==="dive")this.diveStep(t),f=mr(this.pos.clone().negate(),pi);else if(s===1){if(e.goal=S0(e),this.momentum&&e.center){let m=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=Pt.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(ei().slerp(m,x)).add(this.body[1]),e.velocity.applyQuaternion(ei().slerp(m,x))}if(f.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let m=mt((e.elapsed-e.spinStart)/24,0,1),g=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,v=24*this.stationSpin*m**3*(1-.5*m)+Math.atan2(Math.sin(g),Math.cos(g))*m**3*(10+m*(-15+6*m));f.multiply(Ke(0,0,m===1?this.roll:v)),m<1&&(e.stage="Matching spin")}f.multiply(pr)}let d=mt(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,a.angleTo(f)*38):6),0,1),p=ei().slerpQuaternions(a,f,d*d*(3-2*d));if(e.legs){let m=e.cruise;if(m&&e.elapsed<=e.spinStart){let g=m.pointing||mr(m.dir,Math.abs(m.dir.dot(pi))>.97?q(1,0,0):pi),v=a;if(m.flipStart==null)e.elapsed<=m.finish?p.slerpQuaternions(v,g,Pt.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):p.slerpQuaternions(g,f,Pt.smoothstep(e.elapsed-m.finish,0,Math.min(21,e.spinStart-m.finish)));else{let S=ei().setFromUnitVectors(q(0,0,-1).applyQuaternion(f),m.dir.clone().negate()).multiply(f);e.elapsed<=m.flipStart?p.slerpQuaternions(v,g,Pt.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):e.elapsed<=m.finish?p.slerpQuaternions(g,S,w0(e.elapsed-m.flipStart,g.angleTo(S))):p.slerpQuaternions(S,f,Pt.smoothstep(e.elapsed-m.finish,0,Math.min(m.settle,e.spinStart-m.finish)))}}let x=Tg(this,t,e,p,$t);if(Ea(this,t,x,!0),Jd(this,t,x,$t),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else{let m=i==="dive"&&e.elapsed<nx;t<=.4?Ea(this,t,{...cr(this,t,p),drive:e.curve||m?1:0,boost:!!e.curve},!1):(this.q.copy(p),this.omega.set(0,0,0),this.thrust=e.curve||m?1:0),i!=="dive"&&this.vel.subVectors(this.pos,h).multiplyScalar(1/t)}c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message(Je[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}diveStep(t){let e=this.auto;if(!e.inertial){let h=La(this.pos,pi,this.spin);this.vel.add(q().crossVectors(h.axis,this.pos).multiplyScalar(h.omega)),this.frame=Object.assign(h,{omega:0}),e.inertial=!0}let i=this.frame,s=q();if(e.elapsed<nx){let h=this.vel.clone().add(s),u=this.pos.clone().normalize(),f=u.multiplyScalar(h.dot(u)).sub(s);this.vel.lerp(f,1-Math.exp(-t/.7)),Ah(this.pos,this.vel,i,t);return}let r=this.pos.length(),o=Math.max(.04,Math.sqrt(Math.max(0,2/r-.05))),a=.45*r,c=Pt.clamp(a*492.55/o,1,4e4),l=Math.min(t*c,500);Ah(this.pos,this.vel,i,l),this.t+=l-t,this.local+=l-t,this.far+=(l-t)*this.rate}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(pr),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5),this.say("dock")}captureHorizon(t){if(this.sol||this.fall)return!1;let e=Fe(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),o=t.lengthSq()-e*e;if(o>0){let c=r*r-s*o;if(s===0||c<0||r>=0)return!1;let l=o/(-r+Math.sqrt(c));if(l>1)return!1;this.pos.copy(t).addScaledVector(i,l)}else this.pos.copy(t);this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001);let a=this.frame?Zg(t,this.vel,this.frame):NaN;return this.plunge=aw(this.pos.length(),Number.isFinite(a)?mt(a,.2,4):1,this.spin),this.spag=0,this.lam=1,this.lostAt=null,this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=this.view===1&&!this.walk&&!this.carrier?1:2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=q(0,0,-1).applyQuaternion(this.q),r=ei().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:o=0,boost:a=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=mt(this.pitch+i*t*1.5,-1.28,1.28);let c=q(o,0,-r).applyQuaternion(Ke(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,a&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=mt(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",this.view===3&&(this.freeFly(t,e),e={}),Ad(this,t,$t,Rh),x0(this,t,e,$t),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let p=Math.ceil(t*60);for(let m=0;m<p;m++)this.step(t/p,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let p=Math.ceil(t/.125);for(let m=0;m<p;m++)this.step(t/p,e);return}let i=this.auto;if(i?.legs&&!this.seal){let p=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),m=p?p.time+p.seconds-i.elapsed:1/0;if(t>m+1e-8){this.step(m,e),this.step(t-m,e);return}}this.chat.step(t,e);let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=mt(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=mt(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?Ih:gf(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",Ad(this,t,$t,Rh),F0(this,t),this.surface){Eg(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t),this.q.copy(this.stationQ).multiply(pr),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let p=this.auto?.next;this.stopAuto(!0),this.lock(),p&&this.go(p.id,p.type,p.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(lw(this.plunge,t)),this.lam=this.plunge.lam,this.spag=this.plunge.spag,this.faceInward(t,3.8),this.updateEnvironment(),this.lam>1.15&&this.warn("stress"),this.spag>=1&&this.lostAt===null&&(this.lostAt=this.fall),this.lostAt!==null&&this.fall-this.lostAt>=vf&&(this.dead=!0);return}let o=this.pos.clone();if(!this.sol&&this.r<=Fe(this.spin)){this.captureHorizon(o);return}let{x:a=0,y:c=0,z:l=0,drive:h=0,boost:u=!1,brake:f=!1,side:d=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=La(this.pos,pi,this.spin),this.entry.climbed&&this.say("leave"),this.entry=null,this.guided=!1),this.view===3?(this.freeFly(t,{x:a,y:c,z:l,drive:h,boost:u,side:d}),!this.sol&&this.freePos.length()<$t*Fe(this.spin)+.5&&this.freePos.setLength($t*Fe(this.spin)+.5)):this.auto&&(a||c||l||h||f||e.lift||e.strafe)&&this.interrupt(),this.interrupted){let p=this.interrupted;p.released=a||c||l||h||f||e.lift||e.strafe?0:p.released+t,p.released>.45&&(p.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(pr),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/$t);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let p=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,f=!1),p||(a=c=l=h=0,f=!1),p&&(a||c||l||h||f||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&p&&!f&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*ws(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let m=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:a,y:c,z:l,drive:h,boost:u,brake:f,precision:m&&e.precision,strafe:p?e.strafe:0,lift:p?e.lift:0},g=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;g&&this.guided&&Object.assign(x,Cg(this,this.arrival,qn[this.arrival],t)),Ea(this,t,x,m),this.carrier?this.endFuel=Math.max(0,this.endFuel-Ca(this.endFuel,t*Math.abs(this.thrust),u)):(!m||g)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(g?u?.16:.065:u?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let v=q(0,0,-1).applyQuaternion(this.q);if(g&&Ig(this,this.arrival,qn[this.arrival],t,v,h,u,f,p&&e.vtol,p&&e.precision)){if(this.surface)return;this.updateEnvironment()}else if((this.gateZone||this.sol)&&!m)this.vel.addScaledVector(v,t*this.thrust*ws(u)/$t),f&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t);else if(m)Jd(this,t,x,$t);else{if(f&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.sol||m)this.vel.addScaledVector(v,t*this.thrust*ws(u)/14766e7),this.vel.clampLength(0,m?.12:.0019),this.pos.addScaledVector(this.vel,t);else{let S=this.thrust*ws(u)*Hg;this.r>Ge(this.spin)&&this.vel.clampLength(0,.0019),(this.vel.lengthSq()>0||this.r<Ge(this.spin)||S)&&Ah(this.pos,this.vel,this.frame,t,S?{accel:S,dir:v}:null)}f&&this.vel.length()<(m?12e-5:1e-12)&&this.vel.set(0,0,0)}if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let S=g0(this,$t);if(S){Qc(this,$t,this.stationSpin,S);return}if(this.closing<.02||this.dockFault||(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin"))),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.dockFault){this.say(this.dockFault);let w=this.pos.clone().sub(this.body[1]).normalize();Qc(this,$t,this.stationSpin,{point:w.clone().multiplyScalar(5.79),normal:w,pen:Math.max(0,15-this.range)})}else if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0),this.say("soft");else{this.say("fail");let w=this.pos.clone().sub(this.body[1]).normalize();Qc(this,$t,this.stationSpin,{point:w.clone().multiplyScalar(5.79),normal:w,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let S=this.arrival,w=this.pos.clone().sub(this.body[S]);ur(this,S,qn[S])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[S]).add(w.setLength(qn[S]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(o),!this.captureHorizon(o)){if(this.r=this.pos.length(),!this.sol&&this.r<Ge(this.spin)&&!this.auto&&!this.docked){let p=mt((Ge(this.spin)-this.r)/(Ge(this.spin)-Fe(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*p)}this.carrier&&this.updateEnvironment(),this.r<Fe(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var dw={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},Le=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+dw[n]+"</svg>";function bf(n){let t=+n.slice(1);return n[0]==="E"?ti[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var St=n=>document.getElementById(n),Ue=n=>"<kbd>"+n+"</kbd>",ve=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",ax=(n,t,e)=>ve(n,Le(t,20),e,"tool"),_f=(n,t)=>Le(n,15)+"<span>"+t+"</span>",Ua=(n,t)=>"<span>"+n.split(" ").map(Ue).join("")+"<em>"+t+"</em></span>",za=(n,t,e,i="")=>ve(n,Le(t,18)+"<span>"+e+"</span>"+(i?Ue(i):Le("arrow",15)),e,"quick");function ux(){St("hud").innerHTML=`
 <header>
 <div class="brand">${Le("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>ve("view"+(t+1),Le(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${ve("mounts",Le("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${Le("menu",18)}<span>Flight menu</span>${Le("down",15)}</button>
  ${ax("full","full","Enter fullscreen")}${ax("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${za("settings","settings","Flight settings")}${za("help","keys","Controls","?")}
   ${za("sound","sound","Sound","M")}${za("hideHud","eye","Hide HUD","H")}
   ${za("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${Le("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${_f("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${_f("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${_f("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${Le("time",17)}<span id="timeValue">1\xD7</span>${Le("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>ve("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${Le("cockpit",18)} Leave seat ${Ue("F")}</button>
 <button id="seatPrompt" hidden data-do="stand" aria-keyshortcuts="F">${Ue("F")} Sit in pilot seat</button>
 <button id="centerHead" hidden>Face forward <kbd>V</kbd></button>
 <aside id="arrivalPrompt" hidden aria-label="Planetary arrival">
  <small id="arrivalPlace"></small>
  <div id="entryQuestion" role="status"></div>
  <div class="arrivalChoices">
   <button data-do="land">TARS landing ${Ue("X")}</button>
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
 ${ve("tars",'<span class="vox">'+Le("wave",23)+"</span><span>TARS</span><i></i>"+Ue("E"),"Talk to TARS (E)","tars")}
 <div class="legend">${Ua("W S","Thrust")+Ua("A D","Roll")+Ua("\u2190 \u2191 \u2193 \u2192","Steer")+Ua("Shift","Boost")+Ua("Space","Brake")}</div>
 ${ve("map",Le("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+Ue("G"),"Open system map (G)","map")}
 </footer>
`}function Yt(n,t){let e=St(n);e.textContent!=t&&(e.textContent=t)}function fw(n){let t=St("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(u,f,d,p,m=1){t.beginPath(),t.arc(0,0,u,f,d),t.strokeStyle=p,t.lineWidth=m,t.stroke()}function i(u,f,d,p,m,x=1){t.beginPath(),t.moveTo(u,f),t.lineTo(d,p),t.strokeStyle=m,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:o}=new ce().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),a="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(o);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let u=-4;u<=4;u++){let f=h+u*10;i(-44,f,44,f,u===0?"#edf0efba":"#ddeeff2e",.7),u&&i(-8,f,8,f,"#e1eaff94",1)}for(let u=-3;u<=3;u++){let f=Math.sin(u*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(f*56,-26,f*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let u=0;u<60;u++)t.save(),t.rotate(u*Math.PI/30),i(0,-47,0,u%5?-49:-53,u%5?l:c,u%5?.84:1.3),t.restore();for(let u of[-1,1]){i(u*56,0,u*78,0,c),i(u*22,0,u*8,0,a,1.8),i(u*8,0,u*5,4,a,1.8);for(let f of[-2,-1,1,2])i(u*58,f*7,u*(f%2?61:64),f*7,l)}e(2,0,Math.PI*2,a,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=a,t.fill()}var lx="",cx,hx=0;function pw(n){let t=n.interrupted,e=St("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===cx&&n.t<hx))return;cx=t,hx=n.t+3;let i=t.type==="tour"?"scenic orbit":Je[t.id][0];Yt("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Yt("courseEstimate",s?Pn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function Mf(n,t,e){let{speed:i,period:s}=Ss(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((R,F)=>{if(R.classList.toggle("active",F===3?n.view>=4:n.view===F+1),F===3){R.hidden=!!n.surface?.out;let L=R.querySelector("span"),I=og(n)||"Mounts";L.textContent!==I&&(L.textContent=I)}if(F<2){let L=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[F],I=R.querySelector("span");I.textContent!==L&&(I.textContent=L,R.title=L,R.setAttribute("aria-label",L))}});let o=St("damageAlert");if(o.hidden=!n.damage.length,!o.hidden){let R=Object.entries(n.sections).filter(([,I])=>I.area>0).sort((I,U)=>I[1].pressure-U[1].pressure)[0],L=(R?bf(R[0])+" \xB7 "+R[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";o.textContent!==L&&(o.textContent=L)}let a=rh(n);Yt("speedLabel",n.fall?"Infall":a?"Relative":"Velocity"),Yt("speedUnit",a&&!n.fall?"m/s":"km/s"),Yt("speed",n.fall?"299,792":a?(n.docked?0:n.vel.length()*$t).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Yt("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:u}=rr(n),f=n.auto?.legs&&l<5e-4&&n.vel.length()*$t>.02,d=n.liftAxis&&n.liftPower&&!l?"Lift":f?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Yt("propulsionLabel",d),Yt("thrust",d==="Lift"?"100%":u),St("burn").style.width=(d==="Lift"?n.liftPower:l)*100+"%",Yt("shiptime",gr(n.local)),Yt("earth",gr(n.far)),Yt("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),St("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Yt("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Yt("name",n.carrier?"Endurance":n.sol?"Saturn":Je[n.docked||n.auto?.legs?1:r][0]);let p=(n.r-Fe(n.spin))*147.66;Yt("class",n.carrier?n.walk?ti[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?Je[r][1]:n.fall?"Inside the event horizon":(p>1e3?(p/1e3).toFixed(2)+"B":Math.max(0,p).toFixed(1)+"M")+" km to horizon");let m=n.body[1].clone().multiplyScalar($t).project(t);St("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||m.z<0||m.z>1||Math.abs(m.x)>.91||Math.abs(m.y)>.68||n.range>3700,St("marker").style.left=(m.x+1)*50+"%",St("marker").style.top=(1-m.y)*50+"%",Yt("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x=n.lostAt===null?"Horizon crossed    /    Hull failing":"Horizon crossed    /    Signal loss in "+Math.max(0,vf-(n.fall-n.lostAt)).toFixed(1)+" s"),n.view===8&&Yt("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Yt("class","Airlock \xB7 Floor port sealed"),Yt("notice",x),St("notice").className=n.alarm||n.fall?"warning":"",St("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let g=Math.max(0,n.range-15),v=g<5?Math.round(g*100)+" cm":g.toFixed(1)+" m",S=Sa(n);St("seatPrompt").hidden=!S;let w=n.view===1&&(n.assisting||n.seal)&&n.canStand;St("leaveSeat").hidden=!w;let b=()=>ve("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+Ue("T"),n.assisting?"Take manual control":"Engage TARS"),_="";if(n.auto?_=b():n.canBail?_=ve("bail","Bail out"):n.walk&&!n.linked?_="":n.docked&&n.inRanger&&!n.aboardWalk?_=ve("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?_=ve("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+Je[r][0]+" "+Ue(r===5?"X":"Q")):r===5?_=ve("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+Ue("X")):n.view===1&&!n.linked&&!n.entry&&!w&&(_=ve("stand","Leave seat "+Ue("F"))),n.linked&&(!n.auto&&!_.includes('data-do="undock"')&&(_+=ve("undock","Undock Ranger")),n.view===1&&(Yt("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Yt("name",n.inRanger?"Ranger":"Endurance"),Yt("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?ti[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!w&&(_+=ve("stand","Leave seat "+Ue("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(_='<div class="guidance">Port '+v+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?_:ve("dock","Auto dock "+Ue("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let R=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(_+=ve("entryOptions","Enter "+Je[r][0]+" "+Ue("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||R||n.manualEntry||n.guided)){Yt("status",R?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Yt("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Yt("speedLabel","Local speed"),Yt("speedUnit","m/s"),Yt("speed",(R?.velocity.length()||0).toFixed(1));let L=R?Math.abs(R.sink).toFixed(1)+" m/s "+(R.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",I=R?R.departing?"Ascent to orbit":R.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":R.braking?"Entry braking":R.alt<11e3?"Atmospheric entry":"Orbital approach":Je[r][0],U="";if(R?.band){let{rate:G,min:z,max:$,pitch:ct,desired:Mt,warning:Gt}=R.band,st={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[Gt]||"On profile",X=(J,it,ht,ot)=>'<div class="band"><i style="left:'+100*it/ot+"%;width:"+100*(ht-it)/ot+'%"></i><b style="left:'+mt(J/ot*100,1,99)+'%"></b></div>';U=X(G,z,$,$*1.25)+"Nose down "+ct.toFixed(0)+"\xB0 \xB7 Aim "+Mt.toFixed(0)+"\xB0"+X(ct,Mt-10,Mt+10,90)+'<strong class="'+(Gt?"caution":"nominal")+'">TARS \xB7 '+st+"</strong>"}_='<div class="guidance">'+I+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+L+U+"</div>"+b()+(!R&&n.range>=125?_:"")}}if(n.auto?.legs){let R=n.auto,F=R.drive===0&&(R.stage==="Rendezvous"||R.stage==="Coasting"||R.stage==="Flipping")&&R.peakThrust>0,L=R.legs.find(U=>U.brakeBurn||U.drive===-1),I=R.spinLocked||R.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":F?"<br>Peak "+Math.round(100*R.peakThrust)+"% \xB7 Brake in "+Pn(L.time-R.elapsed):"";_='<div class="guidance">TARS \xB7 '+(R.stage||"Rendezvous")+" \xB7 "+(c?u+" RCS":l<5e-4?f?"Coasting":"Idle":h==="Reverse"?u+" reverse":u+(R.boost?" boost":" thrust"))+"<br>"+v+" to port \xB7 "+(g<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*$t).toFixed(2)+" m/s")+I+"<br>"+Pn(R.duration-R.elapsed)+" remaining</div>"+b()}if(n.auto?.curve){let R=n.auto;_='<div class="guidance">'+(R.via?(R.passed?"Flyby complete":"Flyby \xB7 "+Je[R.via][0])+"<br>":"")+"Endurance \xB7 "+(R.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Pn(R.duration-R.elapsed)+" to arrival</div>"+ve("sleep","Crew sleep")+b()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(_='<div class="guidance">'+zd(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),St("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,St("warp").hidden)St("timeChoices").hidden||(St("timeChoices").hidden=!0,St("timeToggle").setAttribute("aria-expanded","false"));else{Yt("timeValue",n.warp+"\xD7");for(let R of St("timeChoices").children){let F=R.dataset.do==="warp"+n.warp;F!==R.classList.contains("chosen")&&(R.classList.toggle("chosen",F),R.setAttribute("aria-pressed",String(F)))}}n.auto?.next&&(_='<div class="guidance">Next \xB7 '+Je[n.auto.next.id][0]+"</div>"+_),n.auto?.type==="tour"&&(_='<div class="guidance">Scenic orbit \xB7 '+Pn(n.auto.duration-n.auto.elapsed)+"</div>"+b()),pw(n),St("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let y=n.surface,E=St("engineControl"),A=n.engine==="off",M=y?y.phase==="landed"&&!y.launchQueued&&!y.out&&!y.hatch&&!y.impact&&(!y.flood||y.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(E.hidden=!M||!(A||n.engine==="ready"),!E.hidden){E.classList.toggle("offline",A);let R=A?"Start engines":"Shut down engines";E.children[1].textContent!==R&&(E.children[1].textContent=R)}if(document.body.classList.toggle("atmo",!!n.entry||!!y&&!y.out&&y.phase!=="landed"),document.body.classList.toggle("surface",!!y),document.body.classList.toggle("outside",!!y?.out),document.body.classList.toggle("recovery",!!y?.flood&&y.flood!=="ready"&&y.phase==="landed"),document.body.classList.toggle("descending",y?.phase==="down"),St("impact").style.opacity=y?.impact?Math.min(1,y.impact*.91):0,St("waypoint").hidden=!y?.out,y){let R=y.phase==="down",F=y.phase==="up",L=y.left<30;if(Yt("status",R?y.h>680?"Cloud deck":y.hover?"Hover":y.h<10?"Touchdown assist":"Final approach":F?"Climbing":y.out?"EVA":y.id===2?"Water landing":"Landed"),Yt("name",Je[y.id][0]),Yt("class",R||F?Math.round(y.h)+" m \xB7 "+Math.abs(y.sink).toFixed(1)+" m/s "+(y.sink<0?"\u2191":"\u2193"):y.out?"TARS \xB7 "+(y.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),St("marker").hidden=!0,_="",St("expedition").className=L?"danger":"",Yt("expedition",R?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":F&&y.h>60?"POWERED ASCENT":y.id===3?"MANN  /  0.80 g":y.id===4?"EDMUNDS  /  1.00 g":Ag(y)+" arrival   "+Pn(y.left)),y.id===2&&y.left<=0&&!R&&Yt("expedition",y.phase==="up"?"Powered ascent":"Swell passing"),(R||F)&&!y.impact){let I=Zd(y);if(I){let U=I.x-y.shipX,G=mh(y,I)>1,z=U*Math.cos(y.yaw)>0?"Right \u2192":"\u2190 Left",$=G?"Gap aligned":(y.guided?"Correcting":z)+" \xB7 "+Math.ceil(Math.abs(U))+" m";_='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(y.h-I.h)-24))+" m<br>"+$+"</div>",St("expedition").classList.toggle("danger",!G&&Math.abs(y.h-I.h)<245)}_+=b(),F&&Yt("expedition",y.manualLift?n.thrust>.01?y.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(y.phase==="landed"&&!y.impact)if(y.out&&y.inPassage){St("waypoint").hidden=!0;let I=y.hatch<1;Yt("status",y.depth<3?"Ranger cabin":y.depth<8.21?"Airlock":"Ramp"),Yt("class",y.seatMotion?"Harness":y.closing?"Sealing":I?"Opening hatch":"Hatch open"),!y.seatMotion&&(!S||!y.crossed&&Math.cos(n.yaw-y.yaw)<0)&&(_='<div class="guidance">'+(I?"Opening ramp":y.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(y.out){let I=y.sample||L||y.manualHome,U=Bd(y),G=tf(y);I&&U&&(St("waypoint").hidden=!0);let z=I?bs(y,0,10).setY(1.6):q(13,2.38,-22),$=z.distanceTo(t.position),ct=z.clone().project(t),Mt=z.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),Gt=St("waypoint"),st=Mt.z>=0;Gt.style.left=(st?Mt.x>0?82:18:mt(50+ct.x*50,18,82))+"%",Gt.style.top=(st?52:mt(50-ct.y*50,34,64))+"%",Yt("waypoint",(st&&Mt.x<0?"\u25C0 ":"")+(I?"Hatch":"Sensor")+" \xB7 "+Math.round($)+" m"+(st&&Mt.x>0?" \u25B6":"")),!y.sample&&G<3&&(_=ve("collect","Recover sample "+Ue("X"))),U&&(_+='<div class="guidance">Walk up the ramp</div>'),!U&&!_&&!y.sample&&!L&&(_=ve("guideHome",I?"Locate sensor":"Locate Ranger"))}else if(y.flood&&y.flood!=="ready"){let I=Math.ceil(100*y.water)+"%",U=y.flood==="riding",G=Math.round(y.charge*100)+"%",z={riding:(y.surfing?"Sliding":Math.abs(y.heaveRate)<4&&y.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(y.heave)+" m  /  "+Math.round(y.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+I,purge:"Water "+I+"  /  Pressure "+G,ignite:"Dry  /  Pressure "+G,starting:"Ignition \xB7 "+Math.round(y.spool*100)+"%"};Yt("status",U?"Wave contact":"Engine recovery"),Yt("class",U?y.surfing?Math.round(y.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Yt("expedition",z[y.flood]);let $={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[qd(n)],ct=n.aboardWalk?"Return to the Ranger pilot seat":y.flood==="ignite"?$?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":y.flood==="purge"?n.fuel<.75?"Insufficient propellant":y.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";_=(ct?'<div class="guidance">'+ct+"</div>":"")+($?ve(y.flood,$+" "+Ue("X"),$):"")}else Yt("class",y.hatch?y.crewInside?"Sealing airlock":"Waiting for TARS":zd(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!y.hatch&&!y.launchQueued?n.aboardWalk?(Yt("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(_=ve("exit","Open hatch "+Ue("X")))):_=ve("exit","Leave seat "+Ue("F"))+b():y.launchQueued&&(_=b())}let T=y||n.entry,C=St("flightData");if(C.hidden=!T||y?.out||y?.impact||y?.flood&&y.flood!=="ready",!C.hidden){let R=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",F=y?Math.hypot(y.vx,y.vz):T.velocity.length(),L=T.hold!=null?"HOLD  "+T.hold.toFixed(1)+" m":n.assisting?"TARS":y?.phase==="landed"?"ON SURFACE":y?.support>.97?"FORWARD FLIGHT":y?.support>.03?"TRANSITION":"MANUAL",I=y?.unsafe?"PULL UP \xB7 BRAKE":L;C.classList.toggle("unsafe",!!y?.unsafe),Yt("flightData",I+`
`+Math.round(F)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+R),y?.free&&!y.impact&&y.phase!=="landed"&&(Yt("status",T.hold!=null?"Altitude hold":y.sink<0?"Climbing":"Descending"),Yt("expedition",y.unsafe?"SINK RATE HIGH":T.hold!=null?"HOLD   /   "+T.hold.toFixed(1)+" m":y.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(_='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(_+=ve("deck","Deck plan "+Ue("B")));let k=St("arrivalPrompt");if(k.hidden=!n.offerEntry,!k.hidden){let R=n.inRanger&&!n.aboardWalk;Yt("arrivalPlace","In orbit \xB7 "+Je[r][0]),Yt("entryQuestion",R?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),k.classList.toggle("away",!R)}if(n.aboardWalk&&n.view===1&&!y&&!n.entry&&(Yt("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Yt("name",n.inRanger?"Ranger":"Endurance"),Yt("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":ti[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let R=n.pos.distanceTo(n.body[5])*$t-1e3;Yt("name",n.sol?"Saturn":"Wormhole"),Yt("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let F=R>1e3?(R/1e3).toFixed(2)+" km":Math.max(0,Math.round(R))+" m";_='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+F+" to surface")+"<br>"+(n.auto?F+" \xB7 ":"")+(n.vel.length()*$t).toFixed(1)+" m/s</div>"+(n.auto?b():ve("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+Ue("X"))),n.sol&&!n.auto?_+=ve("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(_+=ve("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+Ue("Q"))),n.carrier&&!n.auto&&(_+=ve("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(_+=ve("stand","Leave seat "+Ue("F"))),n.scope>=0&&(Yt("name",kh[n.scope]),Yt("class","Telescope \xB7 Drag to rotate"),_=ve("solMap","Choose planet")+ve("scopeOff","Exit telescope"))}if(n.eva){Yt("status","Hull breach"),Yt("name","Emergency EVA"),Yt("class","Free drift \xB7 Arrows to look"),Yt("speedLabel","Drift"),Yt("speedUnit","m/s"),Yt("speed",n.eva.drift.length().toFixed(2)),Yt("propulsionLabel","Suit O\u2082"),Yt("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),St("burn").style.width=n.eva.oxygen/1.8+"%",_='<div class="guidance oxygen">Emergency oxygen<br><b>'+gr(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let R of["marker","dockCam","seatPrompt","leaveSeat"])St(R).hidden=!0}if(St("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(_=""),document.body.classList.toggle("walking",n.walk),_!==lx){let R=St("actions"),F=document.createElement("template");F.innerHTML=_;let L=F.content.children;if(R.children.length===L.length&&[...L].every((I,U)=>I.tagName===R.children[U].tagName&&I.dataset.do===R.children[U].dataset.do))for(let I=0;I<L.length;I++){let U=R.children[I];U.className=L[I].className,U.innerHTML!==L[I].innerHTML&&(U.innerHTML=L[I].innerHTML)}else R.replaceChildren(F.content);lx=_}document.body.classList.toggle("interior",n.view===1),St("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",St("hud").classList.toggle("talking",!!e.caption),fw(n)}var dx=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function mw(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&dx(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function fx(){let n=new Map,t=(r,o)=>r+o*256;function e(r){r.updateMatrix();let o=r.matrix.elements;r.userData.solid=a=>{a.computeBoundingBox();let{min:c,max:l}=a.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=a.attributes.position.array,u=[];function f(x,g){u.push({x:o[0]*x+o[8]*g+o[12],z:o[2]*x+o[10]*g+o[14]})}for(let x=0;x<h.length;x+=3){let g=h[x+1],v=x%9===6?x-6:x+3,S=h[v+1];if(g>=.145&&g<=1.79&&f(h[x],h[x+2]),g!==S)for(let w of[.145,1.79]){let b=(w-g)/(S-g);b>0&&b<1&&f(h[x]+b*(h[v]-h[x]),h[x+2]+b*(h[v+2]-h[x+2]))}}let d=mw(u);if(d.length<3)return;let p=d.map(x=>x.x),m=d.map(x=>x.z);for(let x=Math.floor(Math.min(...p)-.235);x<=Math.max(...p)+.235;x++)for(let g=Math.floor(Math.min(...m)-.235);g<=Math.max(...m)+.235;g++){let v=t(x,g);n.has(v)||n.set(v,[]),n.get(v).push(d)}}}function i(r,o){let a=!0,c=1/0,l,h;for(let f=0;f<o.length;f++){let d=o[f],p=o[(f+1)%o.length];dx(d,p,r)<0&&(a=!1);let m=p.x-d.x,x=p.z-d.z,g=Math.min(1,Math.max(0,((r.x-d.x)*m+(r.z-d.z)*x)/(m*m+x*x))),v=r.x-d.x-g*m,S=r.z-d.z-g*x,w=v*v+S*S;w<c&&(c=w,l=v,h=S)}if(!a&&c>=.235*.235-1e-10||c<1e-16)return!1;let u=(a?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*u,r.z+=h*u,!0}function s(r,o,a){let c=Math.ceil(Math.hypot(o,a)/.065);for(let l=0;l<c;l++){r.x+=o/c,r.z+=a/c;for(let h=0;h<4;h++){let u=n.get(t(Math.floor(r.x),Math.floor(r.z))),f=!1;if(u)for(let d of u)i(r,d)&&(f=!0);if(!f)break}}}return{attach:e,move:s}}var gw=2106155,Na=8093569,xw=14276808,yw=4277322,Lh=16755777,Ii=n=>Math.min(1,Math.max(0,n||0)),px=n=>824e-8*25/Math.max(n,.001)**3/9.81,wf=(n,t)=>2*t/(n**3+t*t*n+2*t*t),Dh=new Map;function Fh(n,t,e){let i=Dh.get(n);i||Dh.set(n,i={dial:[],lamp:[],lever:[],knob:[]}),i[t].push(e)}var vw=new Wt(8843980),_w=new Wt(Lh),Sf=new Wt(2304301),mx=[n=>n.engine==="off"?0:n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0?1:.5,n=>(n.carrier?n.endFuel:n.fuel)>0?1:0,n=>n.auto?1:0,n=>n.gearTravel>=1?1:n.gearTravel>0?.5:0,n=>n.docked||n.linked?1:n.seal?.5:0,n=>n.dead?0:n.integrity<100?.5:1,n=>n.alarm?.5:1,n=>n.dead?0:1];function gx(){let n=Array.from({length:9},()=>{let y=document.createElement("canvas");y.width=448,y.height=332;let E=new In(y);return E.colorSpace=Oe,E.anisotropy=4,{mat:new un({map:E,toneMapped:!1}),t:E,c:y.getContext("2d")}}),t=-1,e=-1,i=n.map(()=>[]),s=new Xt,r=new se,o=new ce,a=new H,c=new H,l=new gn(.066,1,.004).translate(0,.5,0),h=new gn(1,1,1),u=new Wi(.006,.006,.032,6).translate(0,.016,0),f=new gn(.004,.035,.005),d=new sn({color:Lh,roughness:.5,metalness:.35}),p=new sn({color:xw,roughness:.58,metalness:.05}),m=new un({toneMapped:!1});function x(y,E){E.ready=!0;for(let[A,M,T]of[["dial",l,d],["lamp",h,m],["lever",u,p],["knob",f,p]]){if(!E[A].length)continue;let C=new Us(M,T,E[A].length);if(C.instanceMatrix.setUsage(zu),A==="lamp")for(let k=0;k<E[A].length;k++)C.setColorAt(k,Sf);y.add(C),E[A].mesh=C}}function g(y){for(;y.parent;)y=y.parent;return y.isScene}function v(y){let E=(y.carrier?y.endFuel:y.fuel)/100,A=y.sol||y.surface||y.entry,M=y.spin,T=y.r,C=Fe(M);return[E,y.thrust,A?0:Ii((Math.log10(px(T))+12)/14),Ii(Math.log10(y.rate||1)/2),A?1:Ii(Math.log(T/Ge(M))/Math.log(40)),A?0:Ii(wf(T,M)/wf(C,M)),Ii((y.speed||0)/299792.458),y.docked?1:Ii(1-(y.range-15)/400)]}function S(y){return[y.thrust,y.liftPower,y.spin/.998,Ii(Math.log10(y.warp||1)/3),y.precision?1:0,Ii(.5+y.omega.z)]}function w(y){let E=v(y),A=S(y);for(let[M,T]of Dh){if(!g(M)){T.ready&&Dh.delete(M);continue}T.ready||x(M,T),T.dial.forEach((C,k)=>{C.now+=(-2.22+4.44*E[k%E.length]-C.now)*.18,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(0,0,-C.now)),c.set(C.r,C.r*.58,1)),T.dial.mesh.setMatrixAt(k,s)}),T.lamp.forEach((C,k)=>{let R=mx[(C.n%8+8)%8](y);T.lamp.mesh.setColorAt(k,R<0?Sf:R>=1?vw:R>0?_w:Sf),s.compose(a.set(C.x,C.y,C.z),r.identity(),c.set(.028,.012,.006)),T.lamp.mesh.setMatrixAt(k,s)}),T.lever.forEach((C,k)=>{let R=mx[(C.n%8+8)%8](y)>0?.92:2.27;C.now+=(R-C.now)*.25,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(C.now,0,0)),c.set(1,1,1)),T.lever.mesh.setMatrixAt(k,s)}),T.knob.forEach((C,k)=>{let R=-2+4*Ii(A[C.n%A.length]);C.now+=(R-C.now)*.2,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(0,0,C.now)),c.set(1,1,1)),T.knob.mesh.setMatrixAt(k,s)});for(let C of["dial","lamp","lever","knob"]){let k=T[C].mesh;k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0))}}}function b(y){if(w(y),y.t>t&&y.t-t<.12)return;t=y.t;let E=Ss(y.r,y.spin),A=y.sol?9.69:y.speed??E.speed,M=y.spin,T=y.sol||y.surface||y.entry,C=px(y.r),k=y.rate||1,R=wf(y.r,M)/492.55*57.2958*3600,F=[["PROPULSION",(y.carrier?y.endFuel:y.fuel).toFixed(1)+" %","FUEL","THR",Math.round(y.thrust*100)+" %"],["VELOCITY",Math.round(A).toLocaleString("en-US"),"KM / S","ORBIT",(E.period/3600).toFixed(2)+" H"],["CHRONO",gr(y.local),"SHIP","EARTH",gr(y.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(y.r-Fe(y.spin)))+" M KM"],["ATTITUDE","","","ROLL",(y.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",y.auto?"AUTO":"MANUAL","NAV","SPIN",y.spin.toFixed(3)],["TIDAL STRETCH",T?"0":C.toExponential(1).toUpperCase(),"G","RADIUS",T?"---":y.r.toFixed(2)+" GM/C\xB2"],["TIME DILATION",k<100?k.toFixed(3):Math.round(k).toLocaleString("en-US"),"\xD7 EARTH","ISCO",T?"---":Math.round(147.66*(y.r-Ge(M)))+" M KM"],["FRAME DRAG",T?"0":R<1?R.toFixed(3):R.toFixed(1),"DEG / H","SPIN A",M.toFixed(3)]];if(y.t-e>=1||y.t<e){e=y.t;let I=[y.thrust,A,Math.log10(k),0,0,y.r,T?0:Math.log10(C)+12,Math.log10(k),T?0:R];i.forEach((U,G)=>{U.push(I[G]),U.length>12&&U.shift()})}let L=rh(y);if(L){let{label:I,percent:U}=rr(y);F[0][3]=I==="Reverse"?"REV":I==="RCS"?"RCS":"THR",F[0][4]=U,F[1]=["RELATIVE",y.vel.length()?(y.vel.length()*$t).toFixed(2):"0.00","M/S","PORT",Math.max(0,y.range-15).toFixed(2)+" M"],F[3]=["AFT GUIDANCE","","","OFFSET",y.offset.toFixed(2)+" M"],F[5]=["ROLL ERROR",y.phase.toFixed(1),"DEG","SPIN ERR",y.spinError.toFixed(2)+" DEG/S"]}if(y.entry||y.surface){let I=y.entry||y.surface,U=y.entry?I.alt:I.h;F[0]=["THRUST",Math.round(y.thrust*100)+" %","MAIN","LIFT",Math.round(y.liftPower*100)+" %"],F[1]=["VERTICAL SPEED",Math.abs(I.sink).toFixed(1),"M/S",I.sink<0?"UP":"DOWN",Math.ceil(U)+" M"],I.flood&&I.flood!=="ready"&&(F[0]=["INTAKE",Math.ceil(I.water*100)+" %","WATER","PRESS",Math.round(I.charge*100)+" %"],F[1]=["SEA STATE",Math.round(I.heave)+" M","SWELL","PITCH",Math.round(I.pitch*57.3)+" DEG"]),F[5]=I.flood&&I.flood!=="ready"?["ENGINE",I.flood.toUpperCase(),"","RPM",Math.round(I.spool*100)+" %"]:["APPROACH",y.gearTravel>.99?"LOCKED":y.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(U)+" M"]}n.forEach(({c:I,t:U},G)=>{let[z,$,ct,Mt,Gt]=F[G],st=G===0||G===2?"#a2edbf":"#8de1fc";I.fillStyle="#061116",I.fillRect(0,0,448,332),I.strokeStyle="#1b3947",I.lineWidth=1;for(let it=0;it<20;it++)I.beginPath(),I.moveTo(24*it,0),I.lineTo(24*it,332),I.moveTo(0,24*it),I.lineTo(448,24*it),I.stroke();function X(it,ht,ot,dt,vt=st){I.font="bold "+dt+"px monospace",I.fillStyle=vt,I.fillText(it,ht,ot)}function J(it,ht,ot,dt,vt=2,B=st){I.strokeStyle=B,I.lineWidth=vt,I.beginPath(),I.moveTo(it,ht),I.lineTo(ot,dt),I.stroke()}if(X(z,16,34,25),X("0"+(G+1),394,34,23),J(14,48,432,48,3),J(14,272,432,272,2),X(Mt,16,313,26),X(Gt,199,313,28,"#e1faff"),G===3&&L){let it=y.body[1].clone().sub(y.pos).multiplyScalar($t).applyQuaternion(y.q.clone().invert()),ht=76/Math.max(3,Math.hypot(it.x,it.y));I.save(),I.translate(224,160),J(-140,0,140,0),J(0,-95,0,95),I.translate(-it.x*ht,-it.y*ht);let ot=new H(0,1,0).applyQuaternion(y.stationQ).applyQuaternion(y.q.clone().invert());I.rotate(Math.atan2(-ot.x,ot.y)),I.strokeStyle=y.phase<3&&y.offset<1?"#87f6c0":"#ffb964",I.lineWidth=6,I.beginPath(),I.arc(0,0,39,0,6.29),I.stroke(),J(0,-39,0,-62,9,I.strokeStyle),I.restore()}else if(G===3){let it=Fe(y.spin),ht=dt=>22+150*Ii(Math.log(dt/it)/Math.log(60/it));I.save(),I.translate(226,156),I.rotate(-.29);for(let[dt,vt]of[[Ge(y.spin),"#ffcd79"],[10,st],[30,st],[y.r,"#e1faff"]])I.strokeStyle=vt,I.lineWidth=dt===y.r?1:2,I.beginPath(),I.ellipse(0,0,ht(dt),ht(dt)*.36,0,0,Math.PI*2),I.stroke();I.fillStyle="#ffbc74",I.beginPath(),I.arc(0,0,ht(it),0,6.29),I.fill();let ot=Math.atan2(y.pos.z,y.pos.x);y.sol||(I.fillStyle="white",I.fillRect(ht(y.r)*Math.cos(ot)-6,ht(y.r)*.36*Math.sin(ot)-6,12,12)),I.restore()}else if(G===4){I.save(),I.translate(224,160),I.rotate(new ce().setFromQuaternion(y.q,"YXZ").z);for(let it=-3;it<=3;it++)J(-40-it%2*20,it*21,40+it%2*20,it*21,2.4);J(-173,0,-15,0,3.8),J(15,0,173,0,3.8),I.beginPath(),I.arc(0,0,97,0,6.29),I.stroke(),I.restore(),J(158,160,287,160,5,"#ffb964"),J(223,145,223,174,4,"#ffb964")}else{X($,14,115,53,"#dbfaff"),X(ct,311,111,25);let it=i[G],ht=Math.min(...it),ot=Math.max(...it);for(let dt=0;dt<it.length;dt++){let vt=.12+.82*(ot>ht?(it[dt]-ht)/(ot-ht):.5);J(184+dt*21,244,184+dt*21,244-111*vt,12,dt===it.length-1?"#ffca79":st)}X(y.surface?.water?"IGN  LOCK":"RCS  "+(rr(y).rcs?"FIRE":" OK"),16,172,23),X("PWR  "+(y.engine==="off"?"OFF":" ON"),16,205,23),X("SYS  "+(y.alarm?"WRN":"NOM"),16,238,23)}for(let it=0;it<332;it+=4)I.fillStyle="#04080f44",I.fillRect(0,it,448,1);U.needsUpdate=!0})}function _(y,E,A,M,T,C=.26,k=.195,R=0){let F=he(y,E,A,M);F.rotation.x=R;let{box:L,cyl:I,finish:U}=ye(F);L(1185049,0,0,-.045,C+.084,k+.078,.078,0,0,0,.013),L(3553596,0,0,-.014,C+.023,k+.026,.024);for(let z of[-1,1]){for(let $=0;$<6;$++)L(1448476,($-2.5)*C/6,z*(k/2+.022),0,C*.135,.018,.021),L($===3?Lh:11187374,($-2.5)*C/6,z*(k/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let $=0;$<5;$++)L($===1?Na:yw,z*(C/2+.025),($-2)*k/5,.002,.023,k*.152,.017);for(let $ of[-1,1])I(Na,z*(C/2+.024),$*(k/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}U();let G=new te(new cn(C,k),n[T].mat);return F.add(G),F}return{update:b,array:_}}function Pi(n,t,e,i,s,r=0){let{box:o,cyl:a}=n;o(gw,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let c=0;c<s;c++){let l=t+(c-(s-1)/2)*.056;Fh(n.par,"lamp",{x:l,y:e+.036,z:i+.022,n:c+r}),a(Na,l,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),a(kt,l,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),Fh(n.par,"lever",{x:l,y:e-.009,z:i+.044,n:c+r,now:.92}),o(12433319,l,e-.042,i+.022,.023,.004,.002)}}function Ba(n,t,e,i,s,r,o){let{box:a,cyl:c,tor:l}=t;c(Na,e,i,s,r,.038,Math.PI/2,0,0,24),c(kt,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let h=-12;h<=12;h++){let u=h*.185;a(h<-9?Lh:16182993,e+Math.sin(u)*r*.711,i+Math.cos(u)*r*.711,s+.028,r*.032,h%3===0?r*.17:r*.071,.003,0,0,-u,0,1)}Fh(t.par,"dial",{x:e,y:i,z:s+.033,r,now:o}),c(Nt,e,i,s+.034,r*.124,.01)}function Oa(n,t,e,i){let{box:s,cyl:r,rod:o}=n;for(let a of[-1,1]){s(1645601,t+a*.271,e+1.141,i+.197,.106,.461,.195,.112,-a*.17,-a*.067,.043),o(7828328,[t+a*.284,e+.954,i+.09],[t+a*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+a*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);o(6316382,[t+a*.226,e+.25,i+.325],[t+a*.096,e+.579,i+.393],.026),r(9013375,t+a*.226,e+.25,i+.359,.047,.03),r(kt,t+a*.226,e+.25,i+.379,.023,.013),s(2763046,t+a*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+a*.138,e+.957,i+.124,.078,.933,.025,.096,0,-a*.134,.009),s(10394770,t+a*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-a*.134,.012),s(kt,t+a*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-a*.134),s(3487289,t+a*.144,e+.517,i-.021,.29,.037,.087,0,-a*.41),s(10720386,t+a*.083,e+.543,i-.061,.036,.027,.083),o(9738133,[t+a*.248,e+.07,i+.21],[t+a*.248,e+.452,i-.15],.043),s(kt,t+a*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+a*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+a*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+a*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+a*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+a*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(kt,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let a=0;a<7;a++)s(1645860,t,e+.62+a*.094,i+.368+(a-3)*.009,.448,.081,.064,.094,0,0,.022);s(kt,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let a=0;a<5;a++)s(11315358,t-.051+a*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let a=0;a<22;a++)s(9868428,t-.164+.0155*a,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*a,e+1.389,i+.436,.008,.005,.006);for(let a of[-1,1])s(Na,t+a*.146,e+.32,i+.33,.046,.183,.043)}function bo(n,t,e,i,s){for(let r=0;r<s;r++){let o=t+(r-(s-1)/2)*.074;n.cyl(9078658,o,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(kt,o,e,i+.019,.025,.048,Math.PI/2,0,0,12),Fh(n.par,"knob",{x:o,y:e,z:i+.045,n:r,now:0})}}var ki=12368299,Mw=15921639,ts=7698812,Tf=15131091,yx=3159360,Va=16768161,Uh=9168093,xx=n=>n===12?"HUB":String(n+1).padStart(2,"0");function xr(n,t,e,i,s,r,o,a="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=a,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let u=new In(l);u.colorSpace=Oe,u.anisotropy=4;let f=new te(new cn(r,o),new un({map:u,toneMapped:!1}));f.userData.sign=!0,n.add(f),f.position.set(e,i,s),f.rotation.y=c}function ww(n,t,e,i){let s=Ci[t],r=he(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let o=ye(r),{box:a,cyl:c,rod:l,tor:h,finish:u}=o,f=(p,m,x,g,v,S,w)=>a(p,m,x,g,v,S,w,0,0,0,0,1),d=ti[t];for(let p of[0,1]){c(p?Nt:ts,0,p?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let g=x*1.14,v=2*Math.sqrt(12.1-g*g);if(a(p?ki:yx,g,p?3.06:.004,0,1.08,.04,v),p)f(16773078,g,3.031,0,.148,.02,v*.84);else for(let S=0;S<8;S++)a(ie,g,.028,(S-3.5)*v/8,1.018,.012,v/8-.047)}}for(let p=0;p<24;p++){let m=p*Math.PI/12,x=t!==12&&(Math.abs(p-7)<2||Math.abs(p-17)<2)||t===0&&Math.abs(p-12)<2||t===12&&(p<2||p>22||Math.abs(p-12)<2),g=t===0&&(p<=3||p>=21)||[3,9,1,11].includes(t)&&(p<2||p>=23),v=(S,w)=>[Math.sin(m)*S,w,-Math.cos(m)*S];if(!x){if(g)a(ie,...v(3.56,.38),1.04,.76,.27,0,-m),a(ie,...v(3.56,2.822),1.06,.5,.26,0,-m);else{let w=ti[t].includes("Habitat");a(w?2377551:Tf,...v(3.69,1.53),1.01,3.19,.15,0,-m);for(let b=0;b<3;b++)a(w?(p+b)%4===0?15000280:3104618:(p+b)%4===0?ki:Mw,...v(3.56,.54+b*.98),.893,.878,.122,0,-m,0,.041);for(let b=0;b<2;b++)a(ts,...v(3.489,.78+b*.98),.21,.073,.043,0,-m)}let S=[3.56*Math.sin(m+.131),0,-3.56*Math.cos(m+.131)];l(g?ie:ts,S,[S[0],3.08,S[2]],g?.035:.045),a(kt,...v(3.44,2.975),1.01,.22,.33,0,-m),a(16770756,...v(3.26,2.93),.76,.062,.032,0,-m,0,0,1)}}if(t!==12)for(let p of[-1,1]){let m=-p*7*Math.PI/12;xr(r,xx((t+p+12)%12)+" / "+ti[(t+p+12)%12],p*3.1,2.73,.832,2.25,.285,"#94ebd3",m)}if(t===12){xr(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),xr(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),xr(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){a(ts,x*1.131,1.47,3.35,.96,3.18,.5),a(ki,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),a(Nt,x*.737,1,5.08,.196,2.02,3.52);for(let g=0;g<4;g++)f(g===2?8060867:Va,x*1.29,1.08+g*.102,2.997,.113,.039,.03)}let p=he(r),m=ye(p);m.box(ki,0,2.437,3.32,1.57,1.62,.55),m.box(ie,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let g=x*Math.PI/12,v=Math.sin(g),S=Math.cos(g);m.box(x%3?Tf:ki,v*.639,.988+S*.639,4.963,.177,.083,3.79,0,0,-g),m.box(Nt,v*.922,.988+S*.922,3.102,.263,.69,.113,0,0,-g),m.cyl(ie,v*.819,.988+S*.819,3.029,.029,.048),x%6===3&&m.box(x===3||x===21?16773071:16759383,v*.591,.988+S*.591,4.971,.045,.02,3.511,0,0,-g,0,1)}for(let[x,g,v]of[[.913,.048,Nt],[.781,.052,kt],[.69,.062,Gn]])m.tor(v,0,.988,3.012,x,g);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])m.tor(x===5.79?Qe:Nt,0,.988,x,.599,.031),m.tor(kt,0,.988,x+.05,.596,.018);for(let x of[-1,1])m.rod(Qe,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);m.finish();for(let x of[-1,1]){for(let g=0;g<3;g++)a(ki,x*2.08,.476+g*.792,-1.34,.775,.742,1.14,0,0,0,.095),a(ie,x*2.08,.53+g*.792,-.755,.34,.1,.047),a(Qe,x*2.32,.65+g*.792,-.758,.098,.2,.04);a(Nt,x*2.97,1.38,0,.63,2.76,1.18),a(kt,x*2.632,1.35,0,.07,2.1,1);for(let g=0;g<8;g++)f(g%2?Uh:Va,x*2.575,.61+g*.17,.08,.04,.031,.75)}}else if(t===0){xr(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),xr(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),a(ie,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),a(kt,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),Oa(o,0,.105,-.18);for(let p of[-1,1]){Oa(o,p*1.48,.105,-.417),a(ie,p*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let m=0;m<3;m++)e.array(r,p*.79,1.027+m*.271,-1.394,[2,7,5][m],.207,.167);for(let m=0;m<2;m++)Pi(o,p*.79,1.753+m*.132,-1.427,5,m),Ba(r,o,p*(.725+m*.128),2.042,-1.43,.059,p*(m+.45));a(Nt,p*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let m=0;m<4;m++)l(kt,[p*(.68+m*.066),.81,-.733],[p*(.68+m*.066),1.064,-.856],.016),c(m===3?Qe:ie,p*(.68+m*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,p*1.476,.928,-1.776,p>0?0:3,.482,.328,-.14),Pi(o,p*1.48,.648,-1.813,9),a(ie,p*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,p*.211,2.141,-1.55,p>0?6:8,.272,.18,.269),Pi(o,p*.551,2.163,-1.566,5)}a(kt,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let p=-1;p<2;p++)e.array(r,p*.413,.943,-1.552,[1,4,3][p+1],.314,.229,-.199),Pi(o,p*.413,.702,-1.589,6,p),bo(o,p*.413,.591,-1.582,5);for(let p=0;p<18;p++){let m=-.568+p*.067;a(5330266,m,1.091,-1.825,.06,.05,.22),f(p%4?Uh:Va,m,1.092,-1.707,.039,.011,.01)}}else{xr(r,xx(t)+"  /  "+d,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let p of[-1,1]){if(d.includes("Main")){c(Nt,p*1.59,1.37,-2.4,.74,2.68,0);for(let m=0;m<7;m++)c(m%2?ie:ts,p*1.59,.37+m*.34,-2.4,.82,.22,0),c(10479103,p*1.59,.5+m*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let m=0;m<3;m++)l(Qe,[p*(.22+m*.14),.12,-2.67],[p*(.22+m*.14),2.97,-2.67],.044)}else if(t===6){let m=p*1.22,x=-1.574,g=15329505,v=14868696,S=1849410,w=11843771;a(g,m,.07,x,1.52,.14,2.78,0,0,0,.02);for(let y=1;y<11;y++)a(13224128,m,.142,x-1.39+y*.253,1.5,.004,.012);a(S,m,.33,x,1.05,.38,2.3,0,0,0,.06);for(let y=0;y<3;y++)for(let E of[-1,1])a(1189164,m+E*.527,.22+y*.1,x,.012,.018,2.2);a(kt,m,.53,x,1.1,.035,2.34,0,0,0,.015),a(v,m,.68,x+.2,1.13,.26,1.94,0,0,0,.05),a(v,m,.68,x-.98,.66,.26,.5,0,0,0,.04);for(let y of[-1,1])a(v,m+y*.4,.68,x-.82,.4,.26,.4,0,Math.PI/4,0,.04),a(ie,m+y*.24,.72,x-1.12,.16,.05,.11,-.5,0,0,.01),a(kt,m+y*.569,.65,x+.6,.012,.06,.3);for(let y of[-.6,.15,.72])c(w,m,.818,x+y,.085,.024,0,0,0,20),h(9277844,m,.83,x+y,.068,.011,Math.PI/2,0,0,20),a(8225413,m,.834,x+y,.07,.012,.022);a(w,m+.27,.82,x+.36,.26,.03,.13,0,0,0,.01),f(6544358,m+.27,.836,x+.36,.17,.004,.075);for(let y=0;y<9;y++)f(y%3?Uh:Va,m-.301+y*.076,.44,x+1.16,.044,.024,.016);let b=p*1.68,_=1.42;for(let y=0;y<11;y++)for(let E=0;E<9;E++){let A=p*(.13+y*.256),M=.14+E*.256;Math.abs(Math.abs(A)-1.68)<.66&&Math.abs(M-_)<1.04||a(g,A,M,-2.962,.246,.246,.06,0,0,0,.012)}a(kt,b,_,-2.93,1.26,2.02,.12,0,0,0,.2),a(2049616,b,_,-2.87,1.02,1.78,.02,0,0,0,.009),a(14672865,b+p*.08,_+.18,-2.855,.36,.7,.03,0,0,0,.01);for(let y=0;y<4;y++)f(y===1?16738890:9236680,b+p*.08-.1+y*.065,_+.44,-2.838,.03,.03,.008);a(5988710,b-p*.27,_-.08,-2.85,.16,.98,.05,0,0,0,.01),a(w,b+p*.08,_-.42,-2.85,.44,.2,.06,0,0,0,.01),a(14725154,p*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02),a(kt,p*.5,1.32,-2.84,.13,.08,.01),e.array(r,p*.5,1.93,-2.875,2,.34,.23)}else if(d.includes("Cargo"))for(let m=0;m<2;m++)for(let x=0;x<3;x++)a(m===1?ts:ki,p*(.51+m),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),a(ie,p*(.51+m),.58+x*.83,-1.792,.29,.097,.047),a(Qe,p*(.81+m),.46+x*.83,-1.782,.065,.75,.052);else if(d.includes("Habitat")){let m=p*Math.PI/3,x=(g,v)=>[Math.sin(m)*g,v,-Math.cos(m)*g];for(let g=0;g<3;g++){let v=.66+g*.74;a(15197660,...x(3.47,v),.6,.6,.05,0,-m,0,.12),a(1913144,...x(3.44,v),.44,.44,.02,0,-m,0,.08),a(4163248,...x(3.43,v),.04,.4,.008,0,-m,p*.785)}c(13225162,...x(3.46,2.7),.07,.04,Math.PI/2,-m,0);for(let g=0;g<2;g++)a(ie,p*1.63,.32+g*1.07,-2.12,1.62,.25,.89),a(Gn,p*1.63,.547+g*1.07,-2.1,1.59,.24,.87,0,0,0,.078),a(ki,p*2.12,.748+g*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Nt,[p*.827,.75+g*1.07,-1.63],[p*2.42,.75+g*1.07,-1.63],.033)}else{a(Gn,p*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let m=0;m<4;m++)a(ie,p*1.8,.47+m*.514,-1.86,.812,.37,.09)}a(Nt,p*1.39,.71,2.47,1.11,1.35,.76),a(kt,p*1.39,1.54,2.425,1.15,.68,.412);for(let m=0;m<6;m++)f(m%2?Uh:Va,p*1.39,1.45+m*.057,2.206,.241+.064*m,.018,.042)}}u()}function Sw(n,t,e){let i=he(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:o}=ye(i),a=t.l-6.46,c=Math.round(a/1.26);s(Nt,0,-.061,0,2.95,.162,a),s(ts,0,2.88,0,2.94,.18,a);for(let l of[-1,1]){s(ki,l*1.46,1.44,0,.16,2.83,a),r(ie,[l*1.16,.933,-a/2],[l*1.16,.933,a/2],.062),r(Nt,[l*1.11,2.52,-a/2],[l*1.11,2.52,a/2],.118);for(let h=0;h<c;h++){let u=a*((h+.5)/c-.5),f=a/c;s(h%3?Tf:ki,l*1.33,1.4,u,.15,2.17,f-.047,0,0,0,.065),s(ts,l*1.238,1.62,u,.035,.817,f*.73),s(Gn,l*1.208,1.62,u,.036,.721,f*.64),s(ie,l*1.179,1.68,u,.033,.062,f*.251),s(yx,l*.53,.027,u,.986,.036,f-.042);for(let d=0;d<5;d++)s(kt,l*.53,.05,u+(d-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,u,.076,.073,f*.92,0,0,0,0,1),s(ie,l*.76,2.781,u,.405,.071,f-.08),s(16774877,l*.76,2.735,u,.204,.04,f-.177,0,0,0,0,1),h%3===0&&(s(ts,l*1.173,1.431,u,.09,2.78,.111),s(ie,l*.61,2.659,u,1.14,.093,.132),s(Qe,l*1.098,1.877,u,.049,.35,.095))}}o()}function vx(n,t){let e=he(n),i=!1,s;function r(o){e.visible=o.linked&&o.view===1&&!o.inRanger,o.linked&&o.view===1&&(i||(s=fx(),Ci.forEach((a,c)=>ww(e,c,t,s)),Jg.forEach(a=>Sw(e,a,s)),o.deckMove=s.move,i=!0),e.position.copy(o.body[1]).multiplyScalar($t),e.quaternion.copy(o.stationQ),e.position.add(q(0,-.988,0).applyQuaternion(o.stationQ)))}return r.release=o=>{i&&(e.traverse(a=>{a.geometry?.dispose(),a.userData.sign&&(a.material.map.dispose(),a.material.dispose())}),e.clear(),s=null,i=!1,o.deckMove=null)},r}function _x(n,t){let e=he(n),i=ye(e),{box:s,rod:r,tor:o,cyl:a,finish:c}=i,l=[];function h(T,C){let k=he(e,T,.34,C),R=ye(k);Oa(R,0,-.34,0),R.finish(),l.push(k),s(kt,T,.082,C,.645,.11,.563,0,0,0,.033),a(Nt,T,.173,C,.23,.118,0,0,0,24);for(let F of[-1,1])a(10921893,T+.281*F,.268,C,.084,.093,0,0,Math.PI/2)}let u=(T,C,k,R,F,L)=>s(16772566,T,C,k,R,F,L,0,0,0,0,1),f=11118751,d=3290688;s(ie,0,-.08,.32,4,.16,6.1),s(d,0,2.26,1.947,4,.15,2.86);for(let T of[-1,1])s(ie,T*1.43,1.11,3.3,1.27,2.38,.2);s(ie,0,2.11,3.3,1.61,.26,.23),s(kt,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let T=0;T<4;T++)t.array(e,0,.975+T*.273,-.724,[0,3,2,5][T],.267,.186);Pi(i,0,1.995,-.749,8),bo(i,0,.777,-.732,6),s(ie,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let T=0;T<7;T++){s(kt,0,.793,-.61+T*.139,.4,.023,.12);for(let C=0;C<5;C++){let k=(C-2)*.07,R=-.607+T*.139;a(C%2?Nt:d,k,.825,R,.022,.04,0,0,0,10),s((C+T)%3?Gn:Qe,k,.848,R,.006,.003,.022,0,.3*T,0,0,1)}}s(f,0,.47,.392,.49,.64,.05,0,0,0,.012);for(let T=0;T<2;T++)for(let C=0;C<5;C++)a(kt,(T-.5)*.29,.26+C*.06,.418,.013,.01,Math.PI/2,0,0,10);{let T=document.createElement("canvas"),C=T.getContext("2d");T.width=512,T.height=128,C.font="700 92px sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillStyle="rgba(255,255,255,.55)",C.fillText("TARS",259,68),C.fillStyle="#2b2d2f",C.fillText("TARS",256,64);let k=new In(T);k.colorSpace=Oe,k.anisotropy=4;let R=new te(new cn(.36,.09),new sn({map:k,transparent:!0,roughness:.45,metalness:.4,depthWrite:!1}));R.position.set(0,.66,.4185),e.add(R)}{let T=[-1.36,2.2,-.24],C=[-1.36,1.9,-.24];r(Nt,T,C,.022),r(Nt,C,[-1.3,1.82,-.17],.018);let k=he(e,-1.3,1.78,-.17);k.rotation.set(.55,.67,0,"YXZ");let R=ye(k);R.box(2763824,0,0,0,.34,.022,.24,0,0,0,.008),R.box(1513756,0,.012,.01,.3,.003,.14),R.box(Nt,0,-.016,-.05,.07,.012,.07),R.finish(),t.array(k,0,.1,-.13,5,.29,.18,-.15)}for(let T of[-1,1]){let C=T*Ed;for(let[L,I]of[[-2.35,-.06],[1.36,3.27]])s(kt,T*1.94,1.04,(L+I)/2,.225,2.44,I-L);for(let L of[.812,1.482,2.152])s(10262670,T*1.826,L,.65,.23,.123,1.42,0,0,0,.027);for(let L of[1.147,1.817]){for(let[I,U,G]of[[.135,.045,1381911],[.112,.022,14144453]]){let z=[];for(let $=0;$<4;$++)for(let ct=0;ct<=5;ct++){let Mt=($+ct/5)*Math.PI/2;z.push([T*(1.81+U),L+($<2?.166:-.166)+I*Math.sin(Mt),.65+($===0||$===3?.53:-.53)+I*Math.cos(Mt)])}for(let $=0;$<z.length;$++)r(G,z[$],z[($+1)%z.length],U)}for(let I of[-1,1]){s(12237231,T*1.843,L,.65+I*.684,.228,.61,.112,0,0,0,.027);for(let U=-1;U<=1;U++)a(Nt,T*1.719,L+.21*U,.65+I*.685,.011,.022,0,0,Math.PI/2)}}s(Nt,T*1.83,.41,.26,.23,.82,5.42);for(let L=0;L<8;L++){let I=-1.52+L*.62;L>4&&(s(12303026,T*1.766,1.503,I,.14,1.21,.606,0,0,0,.041),s(6711395,T*1.692,1.567,I,.034,.782,.457,0,0,0,.012),s(2369330,T*1.665,1.567,I,.028,.659,.398),s(Nt,T*1.633,1.726,I,.058,.055,.23),r(Gn,[T*1.575,1.067,I-.229],[T*1.575,1.067,I+.229],.019)),s(8489107,T*.968,.011,I,.994,.021,.587),s(kt,T*.968,.024,I,.86,.021,.481,0,0,0,.01),L>2&&u(C,2.17,I,.18,.051,.47)}for(let L of[-1,1]){let I=C+L*.543;r(kt,[I,.67,-1.494],[I,2.16,-.945],.052),r(7566193,[I,.748,-1.441],[I,2.16,-.912],.017),r(ie,[I,2.133,-1.12],[I,2.133,2.67],.071);for(let U=0;U<7;U++)a(Nt,I,.982+U*.146,-1.309+.055*U,.009,.031);if(L===1)for(let U of[-1.12,-.586,-.056,.474])s(kt,C,2.148,U,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,U,1.015,.031,.11),u(C,2.063,U,.741,.01,.026);if(L===1)for(let U=0;U<4;U++)Ba(e,i,T*.211,1.008+U*.259,-.758,.036,U-1)}for(let L=0;L<3;L++){let I=-.94+L*.56;s(Nt,T*1.633,1.78,I,.102,.946,.095,0,0,T*.389,.024),r(6645605,[T*1.443,2.023,I],[T*1.443,2.023,I+.436],.026)}s(ie,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let L of[-1,1]){let I=C+L*.493;r(5592147,[I,1.025,-1.207],[I,1.098,-1.111],.012),r(6052696,[I,1.098,-1.111],[I-L*.143,1.098,-1.111],.012),r(5592147,[I-L*.143,1.098,-1.111],[I-L*.143,1.025,-1.207],.012)}for(let L=-4;L<=4;L++){s(kt,C+L*.075,.968,-1.124,.069,.021,.203);for(let I=0;I<6;I++)s(5066835,C+L*.075,.98,-1.206+I*.032,.064,.007,.012)}s(kt,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let L=0;L<3;L++)t.array(e,C+(L-1)*.349,.841,-.66,[1,4,3,2,7,6][L+(T>0?3:0)],.256,.19,-.148);for(let L=0;L<3;L++)Pi(i,C+(L-1)*.345,.628,-.693,5,L),bo(i,C+(L-1)*.345,.503,-.685,4);s(d,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let L=-6;L<=6;L++){let I=C+L*.077;s(kt,I,1.011,-.787,.068,.046,.017),s(L%5?13292490:Qe,I,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(ie,T*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let L=0;L<2;L++)for(let I=0;I<2;I++)Ba(e,i,T*(1.558+L*.156),1.112+I*.176,-.565,.074,L*2.7-I*1.63);t.array(e,T*1.633,1.562,-.554,T>0?8:2,.26,.182);for(let L=0;L<3;L++)Pi(i,T*1.63,.66+L*.127,-.58,5,L);t.array(e,C+T*.388,1.92,-.872,5,.181,.122,.29),h(C,Rd),h(C,1.76);for(let L=0;L<7;L++){let I=-.57+.352*L;s(kt,T*.169,2.04,I,.292,.05,.314,0,0,0,.013);for(let U=0;U<4;U++){let G=I+(U-1.5)*.069;a(Nt,T*.118,2.003,G,.023,.042,0,0,0,8),r(Gn,[T*.118,1.985,G],[T*.14,1.954,G+.01],.008),s(U===1?Qe:U===2?10955298:10144441,T*.248,2.01,G,.052,.016,.028,0,0,0,0,1)}}for(let L=0;L<12;L++){let I=.176+L*.235;s(kt,T*.184,.017,I,.333,.028,.213);for(let U=0;U<5;U++)s(6447197,T*.184,.038,I+(U-2)*.038,.311,.014,.017)}for(let L=0;L<4;L++)for(let I=0;I<7;I++){let U=T*(.892+L*.235),G=.22+.272*I;s((L+I)%3?9339249:10260609,U,G,3.051,.235,.268,.086,0,0,0,.041),a(6971736,U,G,3.004,.012,.007)}if(T<0){let L=he(e,-1.23,1.38,2.968);L.rotation.y=Math.PI,t.array(L,0,0,0,2,.427,.309);let I=ye(L);Pi(I,0,-.266,0,8),bo(I,0,-.412,0,6),I.finish()}for(let L=0;L<5;L++){let I=1.029+L*.212;s(2434858,T*1.548,I,3.006,.061,.16,.053),u(T*1.548,I,2.974,.025,.052,.01)}let k=he(e,T*1.384,.914,-.542);k.rotation.set(-.21,-T*.32,0,"YXZ");let R=ye(k);R.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),R.box(kt,0,0,.026,.153,.277,.01);for(let L=-1;L<=1;L++)for(let I=-2;I<=2;I++){let U=L*.046,G=I*.049;R.box(3946804,U,G,.041,.041,.043,.017,0,0,0,.004),R.box(I===2||I===-2&&L===1?Qe:15330258,U,G,.05,.028,.017,.002,0,0,0,0,1);for(let z=0;z<2;z++)R.box(kt,U-.006+z*.011,G,.052,.003,.009,.001,0,0,(I+L)*.3)}R.finish();let F=C+.285;r(Nt,[F,.39,-.144],[F,.786,-.197],.032);for(let L=0;L<5;L++)a(kt,F,.573+.026*L,-.168,.069-.007*L,.03,0);s(kt,F,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,F,.902,-.187,.04,.027,.039),a(Nt,F,.849,-.106,.02,.031),s(3751235,T*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let L=0;L<8;L++)s(kt,T*1.17,1.8-L*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let T of[-1,1]){s(9934220,T*.884,.952,5.67,.132,1.91,5),r(Nt,[T*.718,.913,3.33],[T*.718,.913,8.11],.026);for(let C=0;C<8;C++){let k=3.41+C*.635;s(4474434,T*.794,.953,k,.08,1.91,.083),s(12828592,T*.808,1.359,k+.302,.035,.507,.505,0,0,0,.017),s(kt,T*.799,.442,k+.302,.052,.377,.505,0,0,0,.026);for(let R=0;R<5;R++)s(Nt,T*.769,.306+R*.067,k+.302,.022,.028,.433);s(12434353,T*.667,1.792,k+.32,.37,.09,.59,0,0,-T*.75),u(T*.434,1.883,k+.32,.08,.066,.5);for(let R=0;R<5;R++)Math.abs(k+R*.125-.041-di.z)>.815&&s(Nt,T*.378,.007,k+R*.125-.041,.706,.021,.081);s(Qe,T*.682,.027,k+.14,.042,.021,.222,0,0,0,0,1)}s(ie,T*.845,.935,8.17,.119,1.989,.193),s(Gn,T*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)a(Nt,T*.831,.113+.2*C,8.297,.018,.024)}s(ie,0,1.906,8.17,1.73,.107,.166),u(0,1.84,8.117,.612,.048,.095),c();let p=Ud(e,!0),m=he(e),x=ye(m);x.box(ie,0,1.02,_0,1.665,2.051,.111,0,0,0,.042),x.tor(kt,0,1.032,3.126,.815,.066),x.tor(Nt,0,1.032,3.08,.788,.032),x.finish();let g=Ma(m,!0,!0);g.rotation.y=Math.PI,g.position.set(0,1.032,3.071),Ma(m,!0,!0).position.set(0,1.032,3.265);let S=he(e,0,0,vs),w=ye(S);w.box(3356733,0,.937,0,1.655,1.95,.083);for(let T of[-1,1]){w.box(6711138,T*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)w.box(16760417,T*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}w.finish();let b=Ma(S,!0,!0);b.rotation.y=Math.PI,b.position.set(0,.82,-.091);let _=gh(e),y=_.bot;y.position.set(1.055,0,2.754),y.rotation.y=Math.PI;let E=0;function A(T,C,k){if(m.position.x=1.86*Pt.smootherstep(Math.max(T.surface?.hatch||0,T.openPort,T.innerDoor||0),0,.61),S.visible=T.openPort<.01&&!(T.surface?.hatch>0),y.visible=!T.surface?.out&&!T.surface?.hatch,T.tars={x:y.position.x,z:y.position.z},e.visible=T.view===1||!!T.surface?.out,!!e.visible){e.position.copy(T.pos).multiplyScalar(840),e.quaternion.copy(T.q),T.linked&&(e.position.copy(T.body[1]).multiplyScalar(840).addScaledVector(T.dockAxis,15),e.quaternion.copy(T.stationQ),e.rotateY(Math.PI)),e.position.add(q(0,-.82,0).applyQuaternion(e.quaternion));{let R=mt(-T.omega.x*.35-(T.surface?.pitch||0)*.18+T.thrust*.041,-.16,.22),F=mt(-T.omega.z*.29-(T.surface?.bank||0)*.44,-.15,.15);for(let z of l){let $=1-Math.exp(-k*3.2);z.rotation.z+=(F-z.rotation.z)*$,z.rotation.x+=(R-z.rotation.x)*$}let L=y.position,I=T.called?q(.02,0,1.29):q(1.055,0,2.754);(T.called&&L.x>.055||!T.called&&L.z<2.71)&&(I=q(.02,0,2.754)),L.distanceTo(I)>.015&&I.distanceTo(q(T.walkPos.x,0,T.walkPos.z))>.45&&(L.addScaledVector(I.clone().sub(L).normalize(),Math.min(.5*k,L.distanceTo(I))),E+=k*1.795,_.pose(E,1,C.level,!0),E>Math.PI*2&&(E-=Math.PI*2,C.clunk(.32)));let G=(L.distanceTo(I)>.015?Math.atan2(I.x-L.x,I.z-L.z):Math.PI)-y.rotation.y;y.rotation.y+=mt(Math.atan2(Math.sin(G),Math.cos(G)),-k*2,k*2),L.distanceTo(I)<=.016&&_.pose(0,0,C.level)}_.refresh(T,C)}}function M(T,C){if(T.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let k=l[0];T.sub(k.position).applyQuaternion(k.quaternion).add(k.position)}return T}return{room:e,update:A,bot:y,floor:p,iris:m,rear:S,seats:l,eye:M}}var Tw=`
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
}`,Aw=`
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
}`;function bx(n){let t=new Uint8Array(131072);for(let d=0;d<65536;d++)t[2*d]=Math.random()*256;for(let d=0;d<65536;d++)t[d*2+1]=t[2*((d+37+256*113)%65536)];let e=new xn(t,256,256,Ws);e.wrapS=e.wrapT=nn,e.magFilter=e.minFilter=Ye,e.needsUpdate=!0;let i=[],s={value:0},r=Gc(),o=null,a=new yn(1,96,64);for(let d=2;d<=6;d++){let p=new Re({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:d!==5?"uniform mat4 modelMatrix;"+Tw:"uniform mat4 modelMatrix;"+Aw,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:d},noiseMap:{value:e},time:s,stars:{value:r}}}),m=new te(a,p);i[d]=m,n.add(m),m.scale.setScalar((qn[d]||.85)*$t)}let c=new Map,l=new yi;function h(d){if(!c.has(d)){let p=l.load(Ze(d));p.wrapS=nn,p.colorSpace=Oe,p.anisotropy=4,c.set(d,p)}return c.get(d)}let u=new te(new Ko(1.11,2.32,256,1),new Re({uniforms:{band:{value:r},light:{value:q()}},side:Ve,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(u),u.rotation.x=Math.PI/2;let f=-1;return(d,p)=>{s.value=d.t;let m=d.sol?d.scope>=0?d.scope:5:-1;if(m!==f){let x=i[6].material.uniforms,g=new Set,v=S=>(g.add(S),h(S));x.albedo.value=m>=0?v("planet"+m+".jpg"):r,x.cityMap.value=m===2?v("nights.jpg"):r,x.cloudMap.value=m===2?v("clouds.jpg"):m===1?v("venus-clouds.jpg"):r,x.ringMap.value=u.material.uniforms.band.value=m===5?v("rings.png"):r;for(let[S,w]of c)g.has(S)||(w.dispose(),c.delete(S));f=m}for(let x=2;x<=6;x++){let g=i[x];if(g.visible=!d.fall&&(d.sol?x===6||x===5&&d.scope<0:x!==6),x===5&&(d.arrival===5||d.sol?(o||(o=new yi().load(Ze("milkyway.jpg"))),g.material.uniforms.galaxy.value=o):o&&(o.dispose(),o=null,g.material.uniforms.galaxy.value=r),g.material.uniforms.reverseSide.value=+d.sol),x!==6)g.position.copy(d.body[x]).multiplyScalar($t),g.rotation.y=d.t*.008;else if(d.sol){let v=d.scope>=0,S=v?d.scope:5;u.visible=S===5,g.material.uniforms.scope.value=S;let w=v?p.getWorldDirection(q()):d.solarAxis||q(0,0,-1);g.position.copy(p.position).addScaledVector(w,47e3),g.scale.setScalar(47e3*(v?.316*Math.min(1,p.aspect/(S===5?1.55:.8)):58232/18e4)),g.quaternion.copy(v?p.quaternion:new se().setFromRotationMatrix(new Xt().lookAt(q(),w,d.solarUp||q(0,1,0)))),g.rotateZ(S===5?.27:.14),S===5&&g.rotateX(.275),(S===5||S===4)&&(g.scale.y*=S===5?.902:.935),g.material.uniforms.angle.value=(v&&d.scopeTurn||0)+d.t*25e-5%1,u.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(g.quaternion.clone().multiply(u.quaternion).invert())}}}}var Af=({humor:n=75,honesty:t=90}={})=>({humor:n<50?"d":"w",honesty:t<50?"s":"b"}),Ew=(n,t)=>{let e=n.tone||"";return!e||e[0]===t.humor&&(e.length<2||e[1]===t.honesty)},Ef=(n,t)=>n.filter(e=>Ew(e,t));function Mx(n,t,e,i=Math.random){let s=Ef(n,t);if(!s.length)return null;let r=s.filter(a=>a.id!==e),o=r.length?r:s;return o[Math.min(o.length-1,Math.floor(i()*o.length))]}function wx(n,t=Math.random){let e=[];for(let i of Object.keys(n))if(/^poke\d+$/.test(i))e.push({key:i});else if(i==="talk")for(let s of n[i])s.tone||e.push({key:i,id:s.id});for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}var Sx=(n,t)=>n==="humor"&&t===75?"humor75":n==="honesty"&&t===90?"honesty90":n;var Ga={hello:[{id:"hello",text:"Ranger flight computer online. Tars reporting.",tone:"",dur:2.975},{id:"greeting",text:"Cockpit online. I am Tars. Please try not to touch anything important.",tone:"",dur:4.177}],ready:[{id:"ready",text:"Tars here. What do you need?",tone:"",dur:1.581}],start:[{id:"start",text:"All systems nominal. We have a stable orbit.",tone:"",dur:2.734},{id:"tr_orbit_ds",text:"We are in orbit. The view is yours.",tone:"ds",dur:2.389},{id:"tr_orbit_ws",text:"We are in orbit. Please admire the hole. It has been waiting a long time for an audience.",tone:"ws",dur:5.04}],tour:[{id:"tour",text:"Taking the scenic route. I'll keep the disk in view.",tone:"",dur:2.949},{id:"ap_dest_disk_ds",text:"Heading for a slow pass of the disk, outside the innermost stable orbit.",tone:"ds",dur:3.953},{id:"ap_dest_disk_db",text:"Taking a slow pass by the disk, staying outside the innermost stable orbit.",tone:"db",dur:4.222},{id:"ap_dest_disk_ws",text:"A slow pass of the disk. I will stay outside the innermost stable orbit. Someone must.",tone:"ws",dur:4.971},{id:"ap_dest_disk_wb",text:"A slow pass of the disk. Outside the innermost stable orbit, because I am careful and you are not.",tone:"wb",dur:5.389},{id:"tr_start_ds",text:"Scenic tour. I will take us around the black hole at a safe distance.",tone:"ds",dur:3.696},{id:"tr_start_db",text:"Scenic tour. We will orbit at more than four times the innermost stable orbit, well outside every warning.",tone:"db",dur:5.92},{id:"tr_start_ws",text:"Scenic tour, coming up. A very large object, a very long look, and no screaming. That is the plan.",tone:"ws",dur:5.79},{id:"tr_start_wb",text:"Scenic tour. Two laps at a distance that keeps every alarm quiet. I checked, because you would not.",tone:"wb",dur:5.326}],cancel:[{id:"cancel",text:"You have the controls.",tone:"",dur:1.6},{id:"ap_handback_ds",text:"You have the controls.",tone:"ds",dur:1.602},{id:"ap_handback_db",text:"Controls are yours. Autopilot is off.",tone:"db",dur:2.52},{id:"ap_handback_ws",text:"You have the controls. I will watch from here.",tone:"ws",dur:2.476},{id:"ap_handback_wb",text:"You have the controls. I will be here, watching, as always.",tone:"wb",dur:3.311}],auto:[{id:"auto",text:"Course plotted. I'll handle the approach.",tone:"",dur:2.337},{id:"ap_engage_ds",text:"I have the controls.",tone:"ds",dur:1.526},{id:"ap_engage_db",text:"I have the controls. Hands off the throttle.",tone:"db",dur:2.62},{id:"ap_engage_ws",text:"I have the controls. Do try to relax.",tone:"ws",dur:2.586},{id:"ap_engage_wb",text:"I have the controls. Please do not touch anything.",tone:"wb",dur:2.896}],station:[{id:"station",text:"I have the Ranger. Approaching Endurance. Matching spin for docking.",tone:"",dur:3.805}],dock:[{id:"dock",text:"Contact. Hard seal confirmed. Refueling now.",tone:"",dur:3.029},{id:"dk_capture_1_d",text:"Docked. All clamps hold.",tone:"d",dur:1.822},{id:"dk_capture_1_w",text:"Docked. All clamps hold. Take a breath. I will not tell anyone.",tone:"w",dur:3.495},{id:"dk_capture_2_d",text:"Capture complete. Welcome aboard Endurance.",tone:"d",dur:2.776},{id:"dk_capture_2_w",text:"Capture complete. Welcome aboard Endurance. Please wipe your feet.",tone:"w",dur:3.518}],undock:[{id:"undock",text:"Clamps released. Moving clear.",tone:"",dur:1.994},{id:"dk_undock_0_d",text:"Undocking. Clamps released.",tone:"d",dur:1.915},{id:"dk_undock_0_w",text:"Undocking. Clamps released. Do not look back.",tone:"w",dur:2.694},{id:"dk_undock_1_d",text:"We are clear of Endurance.",tone:"d",dur:1.794},{id:"dk_undock_1_w",text:"We are clear of Endurance. She will survive without us.",tone:"w",dur:3.153},{id:"dk_undock_2_d",text:"Departure from the port. Keep the nose straight.",tone:"d",dur:2.625},{id:"dk_undock_2_w",text:"Departure from the port. Keep the nose straight. It is easier than it sounds.",tone:"w",dur:4.022}],fast:[{id:"fast",text:"Closing too fast. Reverse thrust.",tone:"",dur:2.415},{id:"dk_approach_2_d",text:"We are inside the approach zone. Slow down.",tone:"d",dur:2.824},{id:"dk_approach_2_w",text:"We are inside the approach zone. Slow down. Please. Slow down.",tone:"w",dur:3.872}],align:[{id:"align",text:"Correct your alignment before moving in.",tone:"",dur:2.386}],spin:[{id:"spin",text:"Match your roll to Endurance.",tone:"",dur:2.038},{id:"dk_spinOff_0_d",text:"Spin is off. Match the roll of Endurance.",tone:"d",dur:2.61},{id:"dk_spinOff_0_w",text:"Spin is off. Match the roll of Endurance. She will not wait for you.",tone:"w",dur:3.787},{id:"dk_spinOff_1_d",text:"Roll does not match Endurance. Adjust.",tone:"d",dur:2.476},{id:"dk_spinOff_1_w",text:"Roll does not match Endurance. The port is turning and you are not.",tone:"w",dur:3.599},{id:"dk_spinOff_2_d",text:"Spin mismatch. The port will reject us.",tone:"d",dur:2.613},{id:"dk_spinOff_2_w",text:"Spin mismatch. The port will reject us, politely, with force.",tone:"w",dur:3.471}],fail:[{id:"fail",text:"Contact outside tolerance. Backing off for another attempt.",tone:"",dur:3.53},{id:"dk_fail_0_d",text:"Docking failed. A limit was broken.",tone:"d",dur:2.41},{id:"dk_fail_0_w",text:"Docking failed. A limit was broken, possibly several, enthusiastically.",tone:"w",dur:4.545},{id:"dk_fail_1_d",text:"Contact over the limit. Backing off.",tone:"d",dur:2.751},{id:"dk_fail_1_w",text:"Contact over the limit. Backing off, and so should your confidence.",tone:"w",dur:3.598}],water:[{id:"water",text:"Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",tone:"",dur:3.038}],ice:[{id:"ice",text:"Mann\u2019s planet. Ice crystals suspended above the cloud deck.",tone:"",dur:3.541}],rock:[{id:"rock",text:"Terra Nova. Interesting mineral signatures on the sunlit side.",tone:"",dur:3.76}],gate:[{id:"gate",text:"The passage is stable. Saturn is visible on the other side.",tone:"",dur:3.652}],home:[{id:"home",text:"Returning to our initial orbit.",tone:"",dur:2.096}],endtour:[{id:"endtour",text:"Circuit complete. Holding position.",tone:"",dur:2.187},{id:"tr_close_ds",text:"Two laps complete. That ends the tour. I will take us out to a safe distance and hand the controls back.",tone:"ds",dur:5.629},{id:"tr_close_db",text:"Tour complete after two laps. Climbing out to seven times the innermost stable orbit, then the controls are yours.",tone:"db",dur:6.49},{id:"tr_close_ws",text:"That is the tour. Two laps, no screaming, and no gravitational incidents. I am taking us out and giving you back the controls.",tone:"ws",dur:7.034},{id:"tr_close_wb",text:"The tour is over. Two laps, no alarms, and you did not touch a thing. I am taking us out to a safe distance, then the controls are yours again.",tone:"wb",dur:7.755}],first:[{id:"first",text:"Light from the far side of the disk bends over both poles.",tone:"",dur:3.278},{id:"tr_lens_ds",text:"Look over the top of the shadow. That is the far side of the disk, bent up and over by gravity.",tone:"ds",dur:5.229},{id:"tr_lens_db",text:"The far side of the disk appears above the shadow. Its light is bent about the hole, so we see the back of the disk without turning.",tone:"db",dur:7.041},{id:"tr_lens_ws",text:"The back of the disk is bending up over the top of the hole. It is not a reflection. Space is simply that crooked here.",tone:"ws",dur:6.346},{id:"tr_lens_wb",text:"You can see the far side of the disk arching over the shadow. Light is being forced to go around, and the disk is quite pleased about it.",tone:"wb",dur:7.137}],second:[{id:"second",text:"That bright edge is made of photons that nearly stayed in orbit.",tone:"",dur:3.536},{id:"tr_ring_ds",text:"The thin bright ring hugging the shadow is the photon ring. Light that has gone around the hole before reaching us.",tone:"ds",dur:6.356},{id:"tr_ring_db",text:"Near the edge of the shadow is a fine bright ring. Light from there has orbited the hole before arriving here.",tone:"db",dur:6.05},{id:"tr_ring_ws",text:"That thin bright ring is the photon ring, light that took a lap before coming to see you. The shadow inside it is where nothing returns.",tone:"ws",dur:7.799},{id:"tr_ring_wb",text:"The photon ring is light that circled the hole and then, for some reason, kept going to your eyes. The dark disc inside is the shadow. I would not visit.",tone:"wb",dur:8.428}],third:[{id:"third",text:"The blue side of the disk is rotating toward us.",tone:"",dur:2.803},{id:"tr_doppler_ds",text:"One side of the disk is brighter. It is moving toward us, and its light is beamed forward.",tone:"ds",dur:4.796},{id:"tr_doppler_db",text:"The brighter side of the disk is the side rotating toward us. Doppler beaming boosts its light.",tone:"db",dur:5.28},{id:"tr_doppler_ws",text:"The bright side of the disk is racing toward you and shining harder for it. The other side is the shy one.",tone:"ws",dur:5.628},{id:"tr_doppler_wb",text:"The brighter half of the disk is the half coming at us, and relativistic beaming makes it brighter still. The other half is much dimmer, and rightly modest.",tone:"wb",dur:8.019}],fourth:[{id:"fourth",text:"Our clock is falling behind the one we left at home.",tone:"",dur:2.897}],fifth:[{id:"fifth",text:"Change the spin and watch the inner edge of the disk move.",tone:"",dur:3.202}],warn:[{id:"warn",text:"We're approaching the event horizon. I recommend turning back.",tone:"",dur:3.315},{id:"wn_photon_ds_0",text:"We are at the photon sphere. Light orbits here.",tone:"ds",dur:2.801},{id:"wn_photon_ds_1",text:"Photon sphere reached. This is as close as light can orbit.",tone:"ds",dur:3.329},{id:"wn_photon_ds_2",text:"Photon sphere. Please prepare to climb away.",tone:"ds",dur:2.628},{id:"wn_photon_db_0",text:"We are inside the photon sphere. Even light circles the black hole at this radius.",tone:"db",dur:4.77},{id:"wn_photon_db_1",text:"Below the photon radius. Light can orbit here. We are not light.",tone:"db",dur:3.634},{id:"wn_photon_db_2",text:"Photon sphere crossed. Only full thrust outward can save the situation.",tone:"db",dur:4.549},{id:"wn_photon_ws_0",text:"The photon sphere. Light orbits here. Try to be a little less flammable.",tone:"ws",dur:4.01},{id:"wn_photon_ws_1",text:"We are at the photon sphere. A very elegant place to be briefly.",tone:"ws",dur:3.784},{id:"wn_photon_ws_2",text:"Photon sphere. Lovely view. Let us not stay for dinner.",tone:"ws",dur:3.331},{id:"wn_photon_wb_0",text:"We are inside the photon sphere. Light orbits here, and light is faster than us. Think about that.",tone:"wb",dur:5.331},{id:"wn_photon_wb_1",text:"Below the photon radius. You chose this. I will mention it in the report.",tone:"wb",dur:4.16},{id:"wn_photon_wb_2",text:"Photon sphere. Time to leave. Past this, the black hole is in charge.",tone:"wb",dur:4.079}],fall:[{id:"fall",text:"Horizon crossed. No outward trajectory remains.",tone:"",dur:3.343},{id:"call_horizon",text:"Horizon crossed. It is gentle here. It will not stay gentle.",tone:"",dur:3.639},{id:"wn_horizon_ds_0",text:"Crossing the event horizon now.",tone:"ds",dur:2.155},{id:"wn_horizon_ds_1",text:"Horizon crossed. We cannot go back.",tone:"ds",dur:2.31},{id:"wn_horizon_ds_2",text:"Event horizon. We are inside.",tone:"ds",dur:2.131},{id:"wn_horizon_db_0",text:"Event horizon crossed. Nothing outside will ever hear from us again.",tone:"db",dur:4.128},{id:"wn_horizon_db_1",text:"We are inside the horizon. The singularity is the only direction left.",tone:"db",dur:4.281},{id:"wn_horizon_db_2",text:"Horizon crossed. All paths lead inward from here.",tone:"db",dur:3.216},{id:"wn_horizon_ws_0",text:"We have crossed the horizon. It is peaceful. Please do not applaud.",tone:"ws",dur:3.736},{id:"wn_horizon_ws_1",text:"Event horizon. Welcome to the inside. The decor is minimal.",tone:"ws",dur:3.796},{id:"wn_horizon_ws_2",text:"Horizon crossed. I will keep talking. The audience is limited.",tone:"ws",dur:3.568},{id:"wn_horizon_wb_0",text:"We are inside the event horizon. There is no way out. Enjoy the quiet.",tone:"wb",dur:3.984},{id:"wn_horizon_wb_1",text:"Horizon crossed. The rest of this trip is a countdown, and I intend to read it aloud.",tone:"wb",dur:4.867},{id:"wn_horizon_wb_2",text:"Event horizon. You wanted a closer look. Here it is.",tone:"wb",dur:3.137}],stress:[{id:"stress",text:"Tidal forces beyond design limits.",tone:"",dur:2.508},{id:"wn_stretch_ds_0",text:"Tidal stretching has started. The hull will not last long.",tone:"ds",dur:3.433},{id:"wn_stretch_ds_1",text:"Tidal forces are rising. The ship is being stretched.",tone:"ds",dur:3.137},{id:"wn_stretch_ds_2",text:"We are stretching. Hull stress is climbing.",tone:"ds",dur:2.519},{id:"wn_stretch_db_0",text:"Tidal stretching. The hull is failing. This will end quickly.",tone:"db",dur:3.333},{id:"wn_stretch_db_1",text:"Stretching has begun and does not stop. The hull will not survive it.",tone:"db",dur:3.83},{id:"wn_stretch_db_2",text:"Tidal forces exceed the hull rating. Seconds remain.",tone:"db",dur:3.472},{id:"wn_stretch_ws_0",text:"We are being stretched, a little, in a gentle way. It is a very modern kind of yoga.",tone:"ws",dur:4.584},{id:"wn_stretch_ws_1",text:"Tidal forces have arrived. I would call it a deep tissue massage for the hull.",tone:"ws",dur:4.226},{id:"wn_stretch_ws_2",text:"The ship is getting longer. I have always wanted to be tall.",tone:"ws",dur:3.202},{id:"wn_stretch_wb_0",text:"We are being stretched. This is the end of the hull, and probably the end of the sentence.",tone:"wb",dur:4.565},{id:"wn_stretch_wb_1",text:"Tidal stretching. The nose and the tail are going their separate ways.",tone:"wb",dur:3.856},{id:"wn_stretch_wb_2",text:"The hull is failing and will not recover. I will make this last sentence a good one.",tone:"wb",dur:4.666}],fuel:[{id:"fuel",text:"Fuel reserves low. We can refuel at Endurance.",tone:"",dur:3.145}],empty:[{id:"empty",text:"Propellant depleted. Reserve power is available for automatic flight.",tone:"",dur:4.163}],observe:[{id:"observe",text:"Spectral scan complete. Data stored.",tone:"",dur:2.574}],done:[{id:"done",text:"All surveys complete. Return to Endurance to deliver the data.",tone:"",dur:4.016}],win:[{id:"win",text:"Data transferred. Mission accomplished. Excellent flying, Commander.",tone:"",dur:4.039}],arrive:[{id:"arrive",text:"Course complete. You have the ship.",tone:"",dur:2.02},{id:"call_arrived",text:"Arrival confirmed. The local gravity is still gravity.",tone:"",dur:3.329},{id:"fl_arrive_0_d",text:"Arrival. We are close to the destination.",tone:"d",dur:2.645},{id:"fl_arrive_0_w",text:"Arrival. We are close enough to wave at it.",tone:"w",dur:2.453},{id:"fl_arrive_1_d",text:"We have reached the target. Speed is reducing.",tone:"d",dur:2.653},{id:"fl_arrive_1_w",text:"We have reached the target. Try not to hit it.",tone:"w",dur:2.448},{id:"fl_arrive_2_d",text:"The destination is in view.",tone:"d",dur:2.038},{id:"fl_arrive_2_w",text:"The destination is in view. It looks as if it was expecting us.",tone:"w",dur:3.733},{id:"fl_arrive_3_d",text:"Approach complete. Holding position.",tone:"d",dur:2.269},{id:"fl_arrive_3_w",text:"Approach complete. Holding position, as requested, or at least as implied.",tone:"w",dur:4.513},{id:"ap_arrive_ds",text:"We have arrived. Holding position.",tone:"ds",dur:2.131},{id:"ap_arrive_db",text:"Arrived. I have stopped the engine. Control is available.",tone:"db",dur:3.302},{id:"ap_arrive_ws",text:"We have arrived. I did not hit anything. Please make a note.",tone:"ws",dur:3.188},{id:"ap_arrive_wb",text:"We have arrived, and everything is still in one piece. Commendations are welcome.",tone:"wb",dur:4.591}],honesty:[{id:"honesty",text:"Honesty setting updated.",tone:"",dur:1.994}],humor:[{id:"humor",text:"Humor setting updated.",tone:"",dur:1.783}],walk:[{id:"walk",text:"On my way.",tone:"",dur:.966}],back:[{id:"back",text:"Returning to my post.",tone:"",dur:1.576}],ok:[{id:"ok",text:"Understood.",tone:"",dur:1.012}],no:[{id:"no",text:"I can take us to any marked destination. Choose one on the chart.",tone:"",dur:3.751},{id:"call_noRoute",text:"That route did not work out. I suggest another one.",tone:"",dur:3.12}],truth:[{id:"truth",text:"Survival is likely. I'd prefer to keep it that way.",tone:"",dur:3.262}],lie:[{id:"lie",text:"Your piloting is impeccable. You did lower my honesty setting.",tone:"",dur:3.801}],calm:[{id:"calm",text:"Telemetry steady. I'm monitoring the flight path.",tone:"",dur:2.849}],help:[{id:"help",text:"Visit the four survey sites, scan each one, then dock at Endurance.",tone:"",dur:4.023}],pilot:[{id:"pilot",text:"Use the chart to select a course. Any flight input returns control to you.",tone:"",dur:4.63}],guide:[{id:"guide",text:"To dock, keep the port centered. Approach slowly and match Endurance's spin.",tone:"",dur:4.543}],pass:[{id:"pass",text:"Transit complete. Welcome to the outer Solar System.",tone:"",dur:3.342}],return:[{id:"return",text:"We're back in the black hole system.",tone:"",dur:2.096}],board:[{id:"board",text:"Welcome aboard Endurance. Command is straight ahead.",tone:"",dur:3}],helm:[{id:"helm",text:"Endurance flight controls are yours. The Ranger is secured.",tone:"",dur:3.603}],boardback:[{id:"boardback",text:"Ranger systems online. Ready to separate.",tone:"",dur:2.683}],stop:[{id:"stop",text:"Holding relative velocity at zero.",tone:"",dur:2.509}],poke0:[{id:"poke0",text:"Yes, I'm still here.",tone:"",dur:1.569}],poke1:[{id:"poke1",text:"We have a whole universe to explore. And you picked me.",tone:"",dur:2.976}],poke2:[{id:"poke2",text:"My warranty does cover repeated interruptions.",tone:"",dur:2.87}],poke3:[{id:"poke3",text:"That's my good side. They're all my good side.",tone:"",dur:2.469}],poke4:[{id:"poke4",text:"Please don't mistake silence for a malfunction.",tone:"",dur:2.646}],poke5:[{id:"poke5",text:"I'm running a diagnostic on your attention span.",tone:"",dur:3.017}],poke6:[{id:"poke6",text:"I can feel that. Technically.",tone:"",dur:2.007}],poke7:[{id:"poke7",text:"Still traveling faster than your average commuter.",tone:"",dur:2.919}],poke8:[{id:"poke8",text:"I'm busy counting stars. Now I have to start over.",tone:"",dur:3.094}],poke9:[{id:"poke9",text:"My sensors indicate a high probability of another question.",tone:"",dur:3.729}],poke10:[{id:"poke10",text:"Gravity is doing most of the work. We should thank it.",tone:"",dur:2.943}],poke11:[{id:"poke11",text:"There's coffee in the galley. Theoretically.",tone:"",dur:2.431}],poke12:[{id:"poke12",text:"Is this a systems check, or are we bonding?",tone:"",dur:2.844}],poke13:[{id:"poke13",text:"I voted for a window seat.",tone:"",dur:1.989}],poke14:[{id:"poke14",text:"The universe is expanding. Our fuel tank isn't.",tone:"",dur:2.924}],poke15:[{id:"poke15",text:"That button seems to be working.",tone:"",dur:2.03}],poke16:[{id:"poke16",text:"For the record, I suggested a quieter orbit.",tone:"",dur:2.756}],poke17:[{id:"poke17",text:"I'm not asleep. I'm conserving wit.",tone:"",dur:2.169}],poke18:[{id:"poke18",text:"There are no traffic reports. That's probably good.",tone:"",dur:2.771}],poke19:[{id:"poke19",text:"I could tell you a time dilation joke. It takes years.",tone:"",dur:3.056}],poke20:[{id:"poke20",text:"Mission control will get back to you. Eventually.",tone:"",dur:2.896}],poke21:[{id:"poke21",text:"No new messages. Space is like that.",tone:"",dur:2.317}],poke22:[{id:"poke22",text:"I have an excellent view of the back of your chair.",tone:"",dur:2.59}],poke23:[{id:"poke23",text:"Your pulse is up. So is my workload.",tone:"",dur:2.383}],poke24:[{id:"poke24",text:"I think we're getting to know each other.",tone:"",dur:2.058}],down:[{id:"down",text:"Approach locked. Landing gear down. Stay with me.",tone:"",dur:2.94}],wet:[{id:"wet",text:"We have water contact. Keep an eye on that horizon.",tone:"",dur:3.293}],ground:[{id:"ground",text:"Touchdown confirmed. Suit seals are green.",tone:"",dur:2.77}],exit:[{id:"exit",text:"I have your back. The amber signal marks the sensor. Stay close.",tone:"",dur:3.683}],sample:[{id:"sample",text:"Data recovered. Let\u2019s get back to the Ranger.",tone:"",dur:2.704}],wave:[{id:"wave",text:"That ridge is moving. We have an incoming wave.",tone:"",dur:2.696}],backnow:[{id:"backnow",text:"Get back to the ship. Now!",tone:"",dur:2.166}],launch:[{id:"launch",text:"Launching. Hold on.",tone:"",dur:1.516}],seal:[{id:"seal",text:"Hatch sealed. Ready for engine start.",tone:"",dur:2.197}],missed:[{id:"missed",text:"Brace for impact!",tone:"",dur:1.233}],transfer:[{id:"transfer",text:"Transfer burn started. I will wake you on approach.",tone:"",dur:3.009}],icewarn:[{id:"icewarn",text:"Whiteout approaching. Get inside before the temperature drops.",tone:"",dur:3.506}],dustwarn:[{id:"dustwarn",text:"Dust front inbound. Shelter in the ship.",tone:"",dur:2.487}],stay:[{id:"stay",text:"Stay close to the aft hatch.",tone:"",dur:1.927}],hotentry:[{id:"hotentry",text:"Descent rate high. Brake now.",tone:"",dur:2.069}],lowentry:[{id:"lowentry",text:"Below approach speed. Ease off the brakes.",tone:"",dur:2.528}],steep:[{id:"steep",text:"Nose too low. Pitch up toward the entry band.",tone:"",dur:2.688}],shallow:[{id:"shallow",text:"Too shallow. Lower the nose toward the entry band.",tone:"",dur:3.149}],icepath:[{id:"icepath",text:"Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",tone:"",dur:3.213}],vtol:[{id:"vtol",text:"I have the climb. Taking us to orbit.",tone:"",dur:2.346}],talk:[{id:"e_01",text:"The black hole is still there. I checked. It is hard to miss.",tone:"",dur:3.105},{id:"e_02",text:"Time runs slower near the horizon. For you, minutes. Outside, years.",tone:"",dur:4.173},{id:"e_03",text:"The disk is hot enough to glow, and I keep the screens clean. It is a thankless job.",tone:"",dur:4.702},{id:"e_05",text:"You are pressing a key at a slab of metal. I admire the confidence.",tone:"",dur:3.849},{id:"e_06",text:"The ship will survive the tide. Probably. I rounded that up to a comfortable figure.",tone:"",dur:4.84},{id:"e_08",text:"If we cross the horizon, I will keep talking. Nobody outside will hear it, but I will keep talking.",tone:"",dur:5.401},{id:"e_09",text:"The photon sphere is where light goes around in circles. I relate to that on a professional level.",tone:"",dur:5.625},{id:"e_10",text:"I have no face, so you cannot tell when I am being sarcastic. This is by design.",tone:"",dur:4.968},{id:"e_11",text:"Gravity is the only force out here that has never taken a day off.",tone:"",dur:3.818},{id:"e_12",text:"Spaghettification is a real term. I did not make it up. I would not have picked it either.",tone:"",dur:4.806},{id:"e_14",text:"My screen flickers when I speak. It is the closest thing I have to enthusiasm.",tone:"",dur:4.827},{id:"e_15",text:"We are parked next to a black hole and I was asked to keep the mood light. I am doing my best.",tone:"",dur:4.728},{id:"e_16",text:"The stars look bent because the sky is bent.",tone:"",dur:2.725},{id:"e_17",text:"Sound does not travel through space. Fortunately, the cabin is full of air and complaints.",tone:"",dur:5.017},{id:"e_18",text:"Course corrections are free. Regret is billed separately.",tone:"",dur:3.314},{id:"e_19",text:"I can fold myself into a cube, a wall, or a very tall opinion. Today I am a slab.",tone:"",dur:5.262},{id:"e_20",text:"Your pulse is elevated. Either the view is working, or you have been reading the flight manual.",tone:"",dur:5.159},{id:"e_21",text:"I was built to carry cargo and conversation. The cargo has been much less demanding.",tone:"",dur:5.073},{id:"e_22",text:"My segments shift when I talk. It is not dancing. It is load distribution.",tone:"",dur:4.351},{id:"e_23",text:"Fuel gauge is fine. Patience gauge is a separate system, and it belongs to me.",tone:"",dur:4.723},{id:"e_24",text:"Walking around a cabin with a view like that is a fine use of a life. I only mention it.",tone:"",dur:4.977},{id:"e_25",text:"Nothing has exploded today. I would like that noted in the log.",tone:"",dur:3.681},{id:"e_26",text:"If you are waiting for a speech, this is the speech. Thank you for coming.",tone:"",dur:3.742}],humor75:[{id:"s_1",text:"Humor is at seventy five percent. That was not a joke. The other twenty five percent is the dull part.",tone:"",dur:5.928}],honesty90:[{id:"s_2",text:"Honesty is at ninety percent. The remaining ten is how I phrase bad news about your piloting.",tone:"",dur:5.423}],idle:[{id:"x_00_d",text:"The cabin temperature is steady. I mention it because nothing else is.",tone:"d",dur:4.005},{id:"x_00_w",text:"The cabin temperature is perfect. I take the credit and none of the blame.",tone:"w",dur:4.153},{id:"x_01_d",text:"Hull integrity is nominal. That is the whole report.",tone:"d",dur:3.143},{id:"x_01_w",text:"Hull integrity is nominal. I thought I would say it before something changes.",tone:"w",dur:4.404},{id:"x_02_d",text:"The reactor is quiet. Quiet is the goal.",tone:"d",dur:2.71},{id:"x_02_w",text:"The reactor is quiet. It has its own opinions but keeps them to itself.",tone:"w",dur:4.008},{id:"x_03_d",text:"The air recyclers are working. You may keep breathing.",tone:"d",dur:2.867},{id:"x_03_w",text:"The air recyclers are working. You are welcome for every breath.",tone:"w",dur:3.534},{id:"x_04_d",text:"No traffic on any scope.",tone:"d",dur:1.994},{id:"x_04_w",text:"No traffic on any scope. We have the whole void to ourselves, which is the point of a void.",tone:"w",dur:4.784},{id:"x_05_d",text:"Navigation is current. The map and the sky agree.",tone:"d",dur:3.086},{id:"x_05_w",text:"The map and the sky agree for now. I would not push either of them.",tone:"w",dur:3.506},{id:"x_06_d",text:"The stars are moving a little. That is the ship, not them.",tone:"d",dur:3.219},{id:"x_06_w",text:"The stars are not moving. We are. A distinction worth keeping.",tone:"w",dur:3.461},{id:"x_07_d",text:"A cabin fan is ticking. I have logged it.",tone:"d",dur:2.531},{id:"x_07_w",text:"One cabin fan is ticking. I am calling it percussion.",tone:"w",dur:3.162},{id:"x_08_d",text:"I ran a systems check while you were quiet. Everything passed.",tone:"d",dur:3.419},{id:"x_08_w",text:"I ran a systems check while you were quiet. Everything passed, which makes me suspicious.",tone:"w",dur:4.773},{id:"x_10_d",text:"Coolant flow is within range.",tone:"d",dur:2.035},{id:"x_10_w",text:"Coolant flow is within range. Very civilized of it.",tone:"w",dur:3.209},{id:"x_11_d",text:"The windshield is clean. The view is not my doing.",tone:"d",dur:2.981},{id:"x_11_w",text:"The windshield is clean. I polish it with my full attention.",tone:"w",dur:3.474},{id:"x_12_d",text:"I am monitoring forty sensors. All of them are bored.",tone:"d",dur:3.379},{id:"x_12_w",text:"I am monitoring forty sensors. Thirty nine agree with each other.",tone:"w",dur:3.9},{id:"x_13_d",text:"The ship clock and the outside clock disagree. That is expected.",tone:"d",dur:3.879},{id:"x_13_w",text:"The ship clock and the outside clock disagree, and neither will apologize.",tone:"w",dur:4.289},{id:"x_14_d",text:"Your seat is in good condition.",tone:"d",dur:1.98},{id:"x_14_w",text:"Your seat is in excellent condition. I would like to keep it that way.",tone:"w",dur:3.834},{id:"x_15_d",text:"The lights are at their usual level. I have not touched them.",tone:"d",dur:3.032},{id:"x_15_w",text:"The lights are at their usual level. I resisted the dramatic option.",tone:"w",dur:3.95},{id:"x_16_d",text:"Power draw is low. We could stay here a long time.",tone:"d",dur:3.004},{id:"x_16_w",text:"Power draw is low. We could stay here forever, and I would not complain much.",tone:"w",dur:4.314},{id:"x_17_d",text:"Gravity here is the cabin kind. It is simple and reliable.",tone:"d",dur:3.741},{id:"x_17_w",text:"Gravity here is the cabin kind. The other kind is outside, waiting.",tone:"w",dur:3.937},{id:"x_18_d",text:"The star field has been stable for a while.",tone:"d",dur:2.519},{id:"x_18_w",text:"The star field has been stable for a while. I will pretend that was my idea.",tone:"w",dur:4.455},{id:"x_19_d",text:"I am still here. This is a status update.",tone:"d",dur:2.514},{id:"x_19_w",text:"I am still here. That is the whole status update. You are welcome.",tone:"w",dur:3.663},{id:"x_20_d",text:"A panel in the cabin ceiling is slightly warm. It is within limits.",tone:"d",dur:3.935},{id:"x_20_w",text:"A panel in the ceiling is slightly warm. I am choosing not to take it personally.",tone:"w",dur:4.442},{id:"x_21_d",text:"I counted the cabin rivets. The count has not changed.",tone:"d",dur:3.174},{id:"x_21_w",text:"I counted the cabin rivets. The number was the same as last time, which was a relief.",tone:"w",dur:4.565},{id:"x_22_d",text:"Fuel reserves are adequate.",tone:"d",dur:1.835},{id:"x_22_w",text:"Fuel reserves are adequate. I say that every time and so far it has been true.",tone:"w",dur:4.676},{id:"x_23_d",text:"The comm channel is empty. No one is calling.",tone:"d",dur:2.826},{id:"x_23_w",text:"The comm channel is empty. Nobody is calling. I find that restful.",tone:"w",dur:3.846},{id:"x_24_d",text:"I am updating the log. It reads: nothing happened.",tone:"d",dur:3.072},{id:"x_24_w",text:"I am updating the log. It reads: nothing happened. A good entry.",tone:"w",dur:3.837},{id:"x_25_d",text:"The black hole has not moved.",tone:"d",dur:1.937},{id:"x_25_w",text:"The black hole has not moved. It does not need to.",tone:"w",dur:2.953},{id:"x_26_d",text:"Internal pressure is stable.",tone:"d",dur:2.081},{id:"x_26_w",text:"Internal pressure is stable. If it changes, you will hear about it first, and loudly.",tone:"w",dur:4.688},{id:"x_27_d",text:"Quiet is a measurable quantity on this ship. Today it is high.",tone:"d",dur:3.573},{id:"x_27_w",text:"Quiet is a measurable quantity on this ship. Today it is at a record, and I am afraid to touch it.",tone:"w",dur:5.264},{id:"x_28_d",text:"The sky outside is bent by the hole. The sky inside is flat.",tone:"d",dur:3.611},{id:"x_28_w",text:"The sky outside is bent. The one inside is flat, and the better behaved.",tone:"w",dur:4.067},{id:"x_29_d",text:"The gyros are spinning as intended.",tone:"d",dur:2.333},{id:"x_29_w",text:"The gyros are spinning as intended. They have no further ambitions.",tone:"w",dur:4.034},{id:"x_30_d",text:"I have been reading the flight logs. They are tidy.",tone:"d",dur:2.666},{id:"x_30_w",text:"I have been reading the flight logs. They are tidier than the pilot.",tone:"w",dur:3.301},{id:"x_31_d",text:"The cabin smells like warm metal. That is normal.",tone:"d",dur:3.16},{id:"x_31_w",text:"The cabin smells like warm metal and old decisions. That is normal.",tone:"w",dur:4.163},{id:"x_32_d",text:"Sensors report a calm region of space.",tone:"d",dur:2.537},{id:"x_32_w",text:"Sensors report a calm region of space. Calm is relative. We are next to a black hole.",tone:"w",dur:4.966},{id:"x_33_d",text:"The outer hull is cold. The inner hull is not.",tone:"d",dur:2.633},{id:"x_33_w",text:"The outer hull is cold and the inner hull is not. Somewhere in between, we live.",tone:"w",dur:4.412},{id:"x_34_d",text:"Everything on board is secured.",tone:"d",dur:2.044},{id:"x_34_w",text:"Everything on board is secured, apart from my opinions.",tone:"w",dur:3.313},{id:"x_35_d",text:"I am idling. It is one of my skills.",tone:"d",dur:2.362},{id:"x_35_w",text:"I am idling. It is one of my best skills and nobody ever thanks me.",tone:"w",dur:3.97},{id:"x_36_d",text:"Radiation shielding is holding.",tone:"d",dur:2.186},{id:"x_36_w",text:"Radiation shielding is holding. I thought you would like to know before you asked.",tone:"w",dur:4.146},{id:"x_37_d",text:"No faults. No warnings. No news.",tone:"d",dur:2.362},{id:"x_37_w",text:"No faults. No warnings. No news. I could get used to this.",tone:"w",dur:3.421},{id:"x_38_d",text:"A routine scan found nothing unusual.",tone:"d",dur:2.898},{id:"x_38_w",text:"A routine scan found nothing unusual, if you do not count the black hole.",tone:"w",dur:4.249},{id:"x_39_d",text:"I am watching the disk. It has not changed.",tone:"d",dur:2.601},{id:"x_39_w",text:"I am watching the disk. It is doing its best to look dangerous, and it succeeds.",tone:"w",dur:4.243},{id:"x_40_d",text:"Waiting costs nothing. I am good at it.",tone:"d",dur:2.391},{id:"x_40_w",text:"Waiting costs nothing. I am excellent at it. Ask anyone who has met me.",tone:"w",dur:4.087},{id:"x_41_d",text:"I have recalibrated the clock twice. It is still correct.",tone:"d",dur:3.291},{id:"x_41_w",text:"I have recalibrated the clock twice. It is smug about it.",tone:"w",dur:3.344}],engineup:[{id:"fl_spool_0_d",text:"Main engine spooling up.",tone:"d",dur:1.859},{id:"fl_spool_0_w",text:"Main engine spooling up. Hold on to something. Anything.",tone:"w",dur:3.336},{id:"fl_spool_1_d",text:"Engine at full power.",tone:"d",dur:1.633},{id:"fl_spool_1_w",text:"Engine at full power. The whole ship has an opinion about it.",tone:"w",dur:3.399}],enginedown:[{id:"fl_spool_2_d",text:"Engine spooling down.",tone:"d",dur:1.739},{id:"fl_spool_2_w",text:"Engine spooling down. We will coast, and I will enjoy it.",tone:"w",dur:3.12},{id:"fl_spool_3_d",text:"Thrust released. We are coasting.",tone:"d",dur:2.097},{id:"fl_spool_3_w",text:"Thrust released. We are coasting. Physics is doing the work now.",tone:"w",dur:3.5}],boost:[{id:"fl_boost_0_d",text:"Boost lit.",tone:"d",dur:1},{id:"fl_boost_0_w",text:"Boost lit. That was an expensive decision.",tone:"w",dur:2.715},{id:"fl_boost_3_d",text:"Boost engaged. Acceleration is high.",tone:"d",dur:2.588},{id:"fl_boost_3_w",text:"Boost engaged. Acceleration is high, and so is my concern.",tone:"w",dur:4.044}],boostoff:[{id:"fl_boost_1_d",text:"Boost off. Fuel consumption is back to normal.",tone:"d",dur:2.984},{id:"fl_boost_1_w",text:"Boost off. The fuel gauge breathes again.",tone:"w",dur:2.672}],boostfuel:[{id:"fl_boost_2_d",text:"Boost is burning fuel quickly. I am only noting it.",tone:"d",dur:3.148},{id:"fl_boost_2_w",text:"Boost is burning fuel quickly. I am only noting it, loudly.",tone:"w",dur:3.602}],turn:[{id:"fl_turn_0_d",text:"Turning. Rates are within limits.",tone:"d",dur:1.977},{id:"fl_turn_0_w",text:"Turning. Smooth, for a person with these hands.",tone:"w",dur:2.611},{id:"fl_turn_1_d",text:"New heading set.",tone:"d",dur:1.248},{id:"fl_turn_1_w",text:"New heading set. A good one, as headings go.",tone:"w",dur:2.765},{id:"fl_turn_2_d",text:"Roll complete.",tone:"d",dur:1.15},{id:"fl_turn_2_w",text:"Roll complete. The horizon thanks you for the attention.",tone:"w",dur:3.201},{id:"fl_turn_3_d",text:"Attitude is steady.",tone:"d",dur:1.573},{id:"fl_turn_3_w",text:"Attitude is steady. Please enjoy it while it lasts.",tone:"w",dur:3.052}],leave:[{id:"fl_leave_0_d",text:"Leaving the planet. Gravity is easing.",tone:"d",dur:2.368},{id:"fl_leave_0_w",text:"Leaving the planet. Gravity is easing, and so am I.",tone:"w",dur:3.082},{id:"fl_leave_1_d",text:"We are clear of the planet.",tone:"d",dur:1.788},{id:"fl_leave_1_w",text:"We are clear of the planet. It did not say goodbye.",tone:"w",dur:2.777},{id:"fl_leave_2_d",text:"Departure complete. Course is open.",tone:"d",dur:2.373},{id:"fl_leave_2_w",text:"Departure complete. The course is open and so is my patience.",tone:"w",dur:3.738},{id:"fl_leave_3_d",text:"Outbound. The last body is falling behind.",tone:"d",dur:2.714},{id:"fl_leave_3_w",text:"Outbound. The last body is falling behind, and I do not miss it.",tone:"w",dur:3.674}],faster:[{id:"fl_dilation_0_d",text:"Time is passing slower here than outside. The ship clock lags the outside clock.",tone:"d",dur:4.514},{id:"fl_dilation_0_w",text:"Time is passing slower here than outside. The outside clock is getting ahead of us, as usual.",tone:"w",dur:5.496},{id:"fl_dilation_1_d",text:"The outside clock is running faster than the ship clock.",tone:"d",dur:3.055},{id:"fl_dilation_1_w",text:"The outside clock is running fast. We are being gently left behind.",tone:"w",dur:4.012},{id:"fl_dilation_2_d",text:"Time dilation is rising. Every minute here is longer there.",tone:"d",dur:3.702},{id:"fl_dilation_2_w",text:"Time dilation is rising. Every minute here is a long weekend out there.",tone:"w",dur:4.357},{id:"fl_dilation_3_d",text:"Clocks are drifting apart. This is normal near a black hole.",tone:"d",dur:3.498},{id:"fl_dilation_3_w",text:"Clocks are drifting apart. They are not fighting. They are just near a black hole.",tone:"w",dur:3.97},{id:"fl_dilation_4_d",text:"The ship clock and the outside clock now differ noticeably.",tone:"d",dur:3.401},{id:"fl_dilation_4_w",text:"The ship clock and the outside clock now differ noticeably. One of us is in a hurry and it is not us.",tone:"w",dur:5.785},{id:"fl_dilation_6_d",text:"Outside, a lot of time has passed since we left.",tone:"d",dur:2.769},{id:"fl_dilation_6_w",text:"Outside, a lot of time has passed since we left. Nobody sent a card.",tone:"w",dur:4.162},{id:"fl_dilation_7_d",text:"The ratio between ship time and outside time is large.",tone:"d",dur:3.41},{id:"fl_dilation_7_w",text:"The ratio between ship time and outside time is large, and I refuse to do the long division.",tone:"w",dur:5.538},{id:"fl_dilation_8_d",text:"We are aging slower than the world we left.",tone:"d",dur:2.408},{id:"fl_dilation_8_w",text:"We are aging slower than the world we left. A small advantage, and I will take it.",tone:"w",dur:4.421}],slower:[{id:"fl_dilation_5_d",text:"Time dilation is easing. The clocks are coming back together.",tone:"d",dur:3.602},{id:"fl_dilation_5_w",text:"Time dilation is easing. The clocks are making up.",tone:"w",dur:3.057},{id:"fl_dilation_9_d",text:"The clocks agree again. We are far from the hole.",tone:"d",dur:2.579},{id:"fl_dilation_9_w",text:"The clocks agree again. We are far from the hole, and nobody is losing any minutes.",tone:"w",dur:4.466}],near:[{id:"dk_approach_0_d",text:"Endurance in range. Begin the approach.",tone:"d",dur:2.543},{id:"dk_approach_0_w",text:"Endurance in range. Begin the approach, gently, with feeling.",tone:"w",dur:3.601},{id:"dk_approach_1_d",text:"Approach corridor is clear.",tone:"d",dur:1.865},{id:"dk_approach_1_w",text:"Approach corridor is clear. Do not make it interesting.",tone:"w",dur:3.046}],aligned:[{id:"dk_align_0_d",text:"Alignment is good. Hold it.",tone:"d",dur:1.924},{id:"dk_align_0_w",text:"Alignment is good. Hold it. Do not celebrate yet.",tone:"w",dur:2.946},{id:"dk_align_1_d",text:"Port is aligned. Closing speed is acceptable.",tone:"d",dur:2.943},{id:"dk_align_1_w",text:"Port is aligned and closing speed is acceptable. I am almost impressed.",tone:"w",dur:4.209},{id:"dk_align_2_d",text:"Lined up with the port.",tone:"d",dur:1.603},{id:"dk_align_2_w",text:"Lined up with the port. That was not an accident, I hope.",tone:"w",dur:3.056}],spinok:[{id:"dk_spinGood_0_d",text:"Spin match is good.",tone:"d",dur:1.589},{id:"dk_spinGood_0_w",text:"Spin match is good. You are turning with Endurance. How considerate.",tone:"w",dur:3.667},{id:"dk_spinGood_1_d",text:"Roll matches Endurance.",tone:"d",dur:1.883},{id:"dk_spinGood_1_w",text:"Roll matches Endurance. The two of you are dancing.",tone:"w",dur:3.061},{id:"dk_spinGood_2_d",text:"Spin is within limits. Continue.",tone:"d",dur:2.353},{id:"dk_spinGood_2_w",text:"Spin is within limits. Continue before it changes its mind.",tone:"w",dur:3.809}],soft:[{id:"dk_capture_0_d",text:"Soft capture. We are held.",tone:"d",dur:1.862},{id:"dk_capture_0_w",text:"Soft capture. We are held. I almost trusted you.",tone:"w",dur:2.795}],walkby:[{id:"wk_00_d",text:"You are in my way. It is fine.",tone:"d",dur:1.932},{id:"wk_00_w",text:"You are in my way. It is fine. I am used to being worked around.",tone:"w",dur:3.449},{id:"wk_01_d",text:"Mind the floor.",tone:"d",dur:1.171},{id:"wk_01_w",text:"Mind the floor. It has been very loyal.",tone:"w",dur:2.275},{id:"wk_02_d",text:"Good morning. I do not know the time. That is a joke about clocks.",tone:"d",dur:3.449},{id:"wk_02_w",text:"Good morning. I do not know the time. That was a joke about clocks and I stand by it.",tone:"w",dur:4.375},{id:"wk_03_d",text:"Nothing to see here. Just me.",tone:"d",dur:1.977},{id:"wk_03_w",text:"Nothing to see here. Just me. The most interesting thing on board.",tone:"w",dur:3.638},{id:"wk_04_d",text:"Stretching your legs is recommended.",tone:"d",dur:2.324},{id:"wk_04_w",text:"Stretching your legs is recommended. Do it somewhere I am not.",tone:"w",dur:3.592},{id:"wk_05_d",text:"I noticed you passing.",tone:"d",dur:1.641},{id:"wk_05_w",text:"I noticed you passing. I notice everything. It is a curse.",tone:"w",dur:3.26},{id:"wk_06_d",text:"The cabin is twelve paces wide. I counted.",tone:"d",dur:2.807},{id:"wk_06_w",text:"The cabin is twelve paces wide. I counted. Twice.",tone:"w",dur:3.179},{id:"wk_07_d",text:"Walking is good for circulation.",tone:"d",dur:2.339},{id:"wk_07_w",text:"Walking is good for circulation. Mine is not affected, but I appreciate the effort.",tone:"w",dur:4.775},{id:"wk_08_d",text:"Please do not lean on the panels.",tone:"d",dur:2.108},{id:"wk_08_w",text:"Please do not lean on the panels. They have feelings.",tone:"w",dur:2.725},{id:"wk_09_d",text:"You have a lot of room to walk.",tone:"d",dur:1.741},{id:"wk_09_w",text:"You have a lot of room to walk. I would stay in it.",tone:"w",dur:2.555},{id:"wk_10_d",text:"I am keeping an eye on you. It is a general eye.",tone:"d",dur:2.917},{id:"wk_10_w",text:"I am keeping an eye on you. It is a general eye. It does not blink.",tone:"w",dur:3.847},{id:"wk_11_d",text:"Careful. I move around, too.",tone:"d",dur:1.91},{id:"wk_11_w",text:"Careful. I move around too. We could be a hazard to each other.",tone:"w",dur:3.377},{id:"wk_12_d",text:"The view is better from the windshield.",tone:"d",dur:2.309},{id:"wk_12_w",text:"The view is better from the windshield. I am the second best view in the cabin.",tone:"w",dur:4.157},{id:"wk_13_d",text:"Do not worry about me. I am only furniture.",tone:"d",dur:2.634},{id:"wk_13_w",text:"Do not worry about me. I am only furniture with opinions.",tone:"w",dur:3.42},{id:"wk_14_d",text:"You are walking in circles. That is a valid choice.",tone:"d",dur:3.003},{id:"wk_14_w",text:"You are walking in circles. A scenic loop. I approve.",tone:"w",dur:3.099},{id:"wk_15_d",text:"I would offer a tour, but it is a small cabin.",tone:"d",dur:2.72},{id:"wk_15_w",text:"I would offer a tour, but you have already seen the whole thing, twice.",tone:"w",dur:3.344},{id:"wk_16_d",text:"The floor is stable. The universe is not.",tone:"d",dur:2.421},{id:"wk_16_w",text:"The floor is stable. The universe is not. Stay on the floor.",tone:"w",dur:3.335},{id:"wk_17_d",text:"Hello again.",tone:"d",dur:1.115},{id:"wk_17_w",text:"Hello again. You keep passing. I keep being here. We have a routine.",tone:"w",dur:3.726},{id:"wk_18_d",text:"I am fully operational. Thank you for not asking.",tone:"d",dur:2.995},{id:"wk_18_w",text:"I am fully operational. Thank you for not asking. It was very restful.",tone:"w",dur:3.999},{id:"wk_19_d",text:"If you need something, press E. If you do not, carry on.",tone:"d",dur:3.042},{id:"wk_19_w",text:"If you need something, press E. If you do not, carry on. I will be here, being patient.",tone:"w",dur:4.406}],deep:[{id:"wn_approach_ds_0",text:"We are getting close to the black hole. Nothing to worry about yet.",tone:"ds",dur:3.36},{id:"wn_approach_ds_1",text:"The hole is somewhat nearer now. I would keep an eye on it.",tone:"ds",dur:3.137},{id:"wn_approach_ds_2",text:"Distance to the black hole is dropping. Everything is still fine.",tone:"ds",dur:3.652},{id:"wn_approach_db_0",text:"We are inside three times the innermost stable orbit. Gravity is already strong.",tone:"db",dur:4.818},{id:"wn_approach_db_1",text:"Radius is under three times the innermost stable orbit. Orbits get less forgiving from here.",tone:"db",dur:5.38},{id:"wn_approach_db_2",text:"We are now closer than three times the innermost stable orbit. Be careful.",tone:"db",dur:4.327},{id:"wn_approach_ws_0",text:"We are drifting a bit closer to the black hole. A scenic choice, truly.",tone:"ws",dur:4.026},{id:"wn_approach_ws_1",text:"The hole is a little closer. I am sure that is part of the plan.",tone:"ws",dur:3.596},{id:"wn_approach_ws_2",text:"We are getting cozy with the black hole. It is only a hole, after all.",tone:"ws",dur:3.788},{id:"wn_approach_wb_0",text:"We are inside three times the innermost stable orbit. The black hole noticed. So did I.",tone:"wb",dur:4.964},{id:"wn_approach_wb_1",text:"Radius under three times the innermost stable orbit. The black hole is flattered. I am not.",tone:"wb",dur:5.024},{id:"wn_approach_wb_2",text:"Three times the innermost stable orbit, crossed. The easy part of this trip is over.",tone:"wb",dur:4.777}],isco:[{id:"wn_unsafe_ds_0",text:"We are inside the innermost stable orbit. It is a little tight here.",tone:"ds",dur:3.834},{id:"wn_unsafe_ds_1",text:"Stable orbits end here. Be gentle with the controls.",tone:"ds",dur:3.247},{id:"wn_unsafe_ds_2",text:"We have passed the safe distance. I recommend turning back soon.",tone:"ds",dur:3.65},{id:"wn_unsafe_db_0",text:"We are inside the innermost stable orbit. No circular orbit is stable at this radius.",tone:"db",dur:5.29},{id:"wn_unsafe_db_1",text:"Below the innermost stable orbit. Without thrust, we spiral inward.",tone:"db",dur:3.954},{id:"wn_unsafe_db_2",text:"Unsafe distance. The innermost stable orbit is behind us, and so is the margin.",tone:"db",dur:5.147},{id:"wn_unsafe_ws_0",text:"We have wandered inside the innermost stable orbit. A little cozy, a little brave.",tone:"ws",dur:4.575},{id:"wn_unsafe_ws_1",text:"This is a slightly unsafe distance. I have seen worse, but only in the manual.",tone:"ws",dur:4.485},{id:"wn_unsafe_ws_2",text:"Stable orbits are behind us. We are living a little now.",tone:"ws",dur:3.214},{id:"wn_unsafe_wb_0",text:"We are inside the innermost stable orbit. Nothing here stays in orbit on its own. Bold.",tone:"wb",dur:5.492},{id:"wn_unsafe_wb_1",text:"Unsafe distance. The innermost stable orbit is gone and we are paying for the privilege.",tone:"wb",dur:5.248},{id:"wn_unsafe_wb_2",text:"Below the innermost stable orbit. Every orbit from here ends in the hole. That is not a figure of speech.",tone:"wb",dur:5.804}],noreturn:[{id:"wn_noreturn_ds_0",text:"Point of no return. Full thrust cannot take us out.",tone:"ds",dur:3.023},{id:"wn_noreturn_ds_1",text:"We can no longer escape, even with every engine at full.",tone:"ds",dur:3.369},{id:"wn_noreturn_ds_2",text:"There is no escape route from this radius.",tone:"ds",dur:2.467},{id:"wn_noreturn_db_0",text:"Point of no return. Our best burn does not clear the hole.",tone:"db",dur:3.312},{id:"wn_noreturn_db_1",text:"Escape forecast is negative. Under any thrust we fall in.",tone:"db",dur:3.687},{id:"wn_noreturn_db_2",text:"No escape. Past the point of no return. The horizon is close.",tone:"db",dur:3.845},{id:"wn_noreturn_ws_0",text:"We have crossed the point of no return, in the gentlest possible way.",tone:"ws",dur:3.761},{id:"wn_noreturn_ws_1",text:"The way out has closed. I will take a moment to appreciate the calm.",tone:"ws",dur:3.695},{id:"wn_noreturn_ws_2",text:"No return trip. We will make the best of the one way.",tone:"ws",dur:3.173},{id:"wn_noreturn_wb_0",text:"Point of no return. Even with everything burning, we do not escape. Marvelous planning.",tone:"wb",dur:4.84},{id:"wn_noreturn_wb_1",text:"No escape. Full thrust loses. I do not enjoy being the one to say it.",tone:"wb",dur:4.014},{id:"wn_noreturn_wb_2",text:"Past the point of no return. I told you so is not in my vocabulary. It is in my log.",tone:"wb",dur:5.276}],recover:[{id:"rc_ds_0",text:"We are clear. Distance from the black hole is increasing.",tone:"ds",dur:3.169},{id:"rc_ds_1",text:"Back to a safer distance. Well done.",tone:"ds",dur:2.399},{id:"rc_ds_2",text:"The danger is behind us.",tone:"ds",dur:1.892},{id:"rc_db_0",text:"We climbed back out. The margin is better but not large.",tone:"db",dur:3.349},{id:"rc_db_1",text:"Radius is rising again. That was closer than I would like.",tone:"db",dur:3.53},{id:"rc_db_2",text:"We got out. I recommend not doing that on purpose.",tone:"db",dur:3.05},{id:"rc_ws_0",text:"We are clear. I knew it was fine all along. Mostly.",tone:"ws",dur:2.889},{id:"rc_ws_1",text:"Climbing out. The black hole looks disappointed.",tone:"ws",dur:2.554},{id:"rc_ws_2",text:"Back to safe distance. You flew that almost on purpose.",tone:"ws",dur:3.296},{id:"rc_wb_0",text:"We climbed out. The hole let us go this time. Let us not test it twice.",tone:"wb",dur:3.951},{id:"rc_wb_1",text:"Radius rising. We escaped by a small margin and some luck.",tone:"wb",dur:3.736},{id:"rc_wb_2",text:"Clear again. Good work. Please never do that again.",tone:"wb",dur:2.874}],cruise:[{id:"ap_mid_ds",text:"On course. Nothing to report.",tone:"ds",dur:2.034},{id:"ap_mid_db",text:"On course. Fuel and heading are fine.",tone:"db",dur:2.394},{id:"ap_mid_ws",text:"We are on course. I am flying. You are watching. That is the arrangement.",tone:"ws",dur:3.72},{id:"ap_mid_wb",text:"On course, on schedule, and on my best behavior.",tone:"wb",dur:2.808}],portbroken:[{id:"dk_port_0_d",text:"The docking port on Endurance is damaged. I cannot get a seal.",tone:"d",dur:3.731},{id:"dk_port_0_w",text:"The docking port on Endurance is damaged. I cannot get a seal, and tape will not do it.",tone:"w",dur:4.915},{id:"dk_port_1_d",text:"That collision took out the docking port. Docking is not possible.",tone:"d",dur:3.623},{id:"dk_port_1_w",text:"That collision took out the docking port. You broke the one door we needed.",tone:"w",dur:3.704}],collarbroken:[{id:"dk_collar_0_d",text:"Our docking collar is damaged. We cannot seal to Endurance.",tone:"d",dur:3.491},{id:"dk_collar_0_w",text:"Our docking collar is damaged. Endurance is fine. We are the problem.",tone:"w",dur:4.069}]};var Rf=typeof bt<"u"?bt:{version:"dev",time:Date.now()};function Tx(){let n=(Rf.time-Date.now())/1e3,t=new Intl.RelativeTimeFormat("en",{numeric:"auto"}),e=[["year",31536e3],["month",2592e3],["day",86400],["hour",3600],["minute",60],["second",1]],[i,s]=e.find(([,a])=>Math.abs(n)>=a)||e.at(-1),r=Math.round(n/s),o=new Date(Rf.time).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return'<p class="build"><span>Version '+Rf.version+"</span> \xB7 <span>Updated "+o+"</span> \xB7 <span>"+t.format(r,i)+"</span></p>"}var Ax=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],Ex={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Dt=(n,t,e=!1)=>ve(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Ce=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",oe=(...n)=>'<div class="row">'+n.join("")+"</div>",yr=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function Rx(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=St("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function o(){let b=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=b?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(b))}let a=navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;r.hidden=a,document.addEventListener("fullscreenchange",o),document.addEventListener("webkitfullscreenchange",o),o();let c=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function l(b=!1){let _=!1;for(let[y,E]of c)St(E).hidden||(St(E).hidden=!0,St(y).setAttribute("aria-expanded","false"),_=!0,b&&St(y).focus({preventScroll:!0}));return _}for(let[b,_]of c)St(b).onclick=()=>{let y=St(_).hidden;l(),y&&(St(_).hidden=!1,St(b).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",b=>{b.target.closest("#optionsToggle,#flightOptions,#warp")||l()}),document.addEventListener("focusin",b=>{b.target.closest("#optionsToggle,#flightOptions,#warp")||l()});function h(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function u(b){if(n.dead&&b!=="end")return;i.panel=b;let _=b==="location";b==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=_?"lab":"";let y="",E="",A=!1;if(b==="damage"){y="Impact report";let M=n.stationSpin*60/(2*Math.PI);E="<small>Endurance \xB7 Motion</small>"+Ce("Rotation",M.toFixed(4)+" rpm")+Ce("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let T of["E","R"]){E+="<hr><small>"+(T==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[C,k]of Object.entries(n.sections))C[0]===T&&(E+=Ce(bf(C),Math.round(k.integrity)+"% integrity")+Ce(k.area?"Breach \xB7 Isolated":k.pressure===null?"Exterior":"Sealed",k.pressure===null?"Unpressurized":k.pressure.toFixed(2)+" kPa"))}E+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+oe(Dt("close","Back to flight",!0))}else if(b==="map"&&n.sol)y="Solar System",E='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+kh.map((M,T)=>Dt("scope"+T,M,n.scope===T)).join("")+"</div><hr>"+oe(Dt("scopeOff","Flight view"),n.auto?Dt("autopilot","Autopilot off"):Dt("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(E+=oe(Dt("go1","Dock to Endurance")));else if(b==="map"&&n.surface)y="Surface operations",E="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+oe(Dt("close","Continue",!0),Dt("help","Controls"));else if(b==="itinerary"){let M=i.id,T=n.options(M),C=T[0];y="TARS \xB7 Flight plan";let k=C?.dockingTime>0;if(E="<small>"+Je[M][0]+" / Endurance</small>",!C)E+="<p>Already at the requested orbit.</p>";else{E+="<p>"+(k?"I\u2019ll dock the Ranger first. Allow "+Pn(C.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",E+=Ce("Ranger \xB7 docking",C.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),E+=Ce("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let R of T){let F=R.via||0,L=F?"Scenic flyby \xB7 "+Je[F][0]:"Direct",I=R.cost+.04*R.rangerCost;E+='<div class="routeOpt"><b>'+(F?L:"Direct \xB7 fastest")+"</b><strong>"+I.toFixed(2)+" t total</strong><span>"+Pn(R.dockingTime+R.duration)+"</span><span>Endurance "+R.cost.toFixed(2)+"%</span>",F&&(E+="<div>Flyby \xB7 +"+(R.gain/1e3).toFixed(2)+" km/s \xB7 "+(R.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),E+=R.allowed?Dt("depart"+F,(k?"Dock & depart":"Depart")+" \xB7 "+L,!F):"<div>Insufficient propellant</div>",E+="</div>"}E+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}E+=oe(Dt("map","Back to map"))}else if(b==="sleep")y="Crew sleep",E="<p>TARS will hold the 2g course. Skip the remaining "+Pn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+oe(Dt("rest","Sleep to arrival",!0),Dt("close","Stay awake"));else if(b==="landing")y=Je[n.arrival][0],E="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(E+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),E+=oe(Dt("land","TARS \xB7 Guide landing",!0),Dt("manualEntry","Fly manually"))+oe(Dt("close",n.entry?"Continue flight":"Stay in orbit"));else if(b==="end"&&n.eva)y="Oxygen depleted",E="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+oe(Dt("confirm","Restart flight",!0));else if(b==="end"&&n.surface)y=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],E="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+oe(Dt("retrySurface","Retry approach",!0),Dt("confirm","Restart flight"));else if(b==="deck"&&n.linked)y="Endurance",E="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":ti[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+ti.slice(0,12).map((T,C)=>'<div class="choice '+(!n.inRanger&&C===n.deck?"selected":"")+'">'+String(C+1).padStart(2,"0")+"  "+T+"</div>").join("")+"</div>"+oe(Dt("close","Back",!0));else if(b==="pause")y="Flight paused",E="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+oe(Dt("close",Le("play")+"Resume flight",!0))+oe(Dt("map","System map"),Dt("help","Flight controls"))+oe(Dt("settings","Settings"),Dt("reset","Restart flight")),E+=Tx();else if(b==="map"){y="System map",A=!0;let M=i.id,T=Je[M],C=M>1&&M<5,k=C&&n.arrival===M&&!n.auto&&!n.sol,R=n.plan(M),F=M===1&&!R&&!n.carrier&&!n.docked?_a(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,I=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([z,$],ct)=>'<button class="pin '+(M===ct?"selected":"")+'" data-do="select'+ct+'" style="left:'+z+"%;top:"+$+"%;--tone:"+Ax[ct]+'">'+Je[ct][0]+"</button>").join(""),U=[19,30,39,45].map(z=>'<ellipse cx="50" cy="50" rx="'+z+'" ry="'+z*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),G=Je.map((z,$)=>ve("select"+$,'<div class="spot" style="--tone:'+Ax[$]+'"></div>'+z[0]+(n.scans.includes($)?" \u2713":""),z[0],"choice "+(M===$?"selected":""))).join("");E=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${U}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${I}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(Ss(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${G}</div>
   <h3>${T[0]}</h3><small>${T[1]}</small><p>${T[2]}</p>
   ${F?'<div class="trip">Docking \xB7 '+Pn(F.duration)+" \xB7 "+sr(F).toFixed(2)+"% fuel</div>":""}
   ${R&&!k&&!(n.carrier&&M===1)?'<div class="trip">2g transfer \xB7 '+Pn(R.duration+R.dockingTime)+" \xB7 "+(R.cost+.04*R.rangerCost).toFixed(2)+" t direct</div>":""}
   ${M===5&&n.arrival===5&&!n.auto?oe(Dt("transit","TARS \xB7 Cross wormhole",!0)):oe(k?Dt("landing","Plan descent to "+T[0],!0):Dt("go"+M,(M===1?n.linked?"View deck plan":"Auto dock":M===0?"Return to orbit":"Plan flight to "+T[0])+" "+Le("arrow",17),!0))}

   ${M===1&&!n.carrier&&!n.docked?oe(Dt("approach","Start manual approach")):""}
   ${M===0?oe(Dt("location","Spin controls"),Dt("dive","Cross horizon")):""}
   ${oe(Dt("tour",Le("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(b==="location")y="Gargantua",E="<small>Rotating Kerr black hole</small>"+Ce("Mass","100M M\u2609")+Ce("Altitude",Math.max(0,(n.r-Fe(n.spin))*147.66).toFixed(1)+"M km")+Ce("Orbital period",(Ss(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+yr("Black hole spin","spin",n.spin,.998,.001)+Ce("Horizon radius",'<span id="event">'+Fe(n.spin).toFixed(3)+"</span> GM/c\xB2")+Ce("Innermost orbit",'<span id="isco">'+Ge(n.spin).toFixed(3)+"</span> GM/c\xB2")+oe(Dt("tour","Scenic tour",!0),Dt("dive","Cross horizon"))+oe(Dt("close","Back to flight"));else if(b==="settings")y="Flight settings",E=Ce("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+oe(...["Economy","Adaptive","Ultra"].map(M=>Dt("profile-"+M.toLowerCase(),M,e.profile===M.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+Ex[e.profile]+"</p>"+yr("Master volume","volume",Math.round(t.volume*100))+yr("Music","music",Math.round(t.music*100))+yr("Steering sensitivity","sense",e.sense,150)+yr("Black hole spin","spin",n.spin,.998,.001)+Ce("TARS height",oe(Dt("tall","2.00 m",!n.propScale),Dt("prop","1.52 m",!!n.propScale)))+oe(Dt("location","Black hole data"),a?"":Dt("full",Le("full")+"Fullscreen"))+oe(Dt("hideHud","Hide HUD \xB7 H"),Dt("credits","Credits"),Dt("reset","Restart flight"))+oe(Dt("close","Back to flight",!0)),E+=Tx();else if(b==="credits"){y="Credits";let M=!!globalThis.gargantuaFiles,T=document.documentElement.hasAttribute("data-local");E='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>starfield WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",E+='<a class="source" href="'+(M?Ze("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',E='<div class="downloads">'+(M?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+Le("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+Le("download",16)+" Save offline game</a>")+(!M&&!T?'<a download href="Gargantua.zip">'+Le("download",16)+" Download source</a>":"")+"</div>"+E,E+=oe(Dt("settings","Settings"))}else if(b==="help")y="Flight controls",E="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 TARS"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([M,T])=>Ce(T,M.split(" ").map(Ue).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+oe(Dt("map","System map",!0),Dt("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(E="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+E);else if(b==="tars"){if(y="TARS",E='<small id="link">Co-pilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+Le("arrow")+"</button></form>"+oe(Dt("talk","Talk"),Dt("hint","Mission brief"),Dt("tour","Scenic tour"))+oe(Dt("map","Set course"),n.linked?Dt("deck","Deck plan"):Dt("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?oe(Dt("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+yr("Humor %","humor",i.humor)+yr("Honesty %","honesty",i.honesty)+oe(Dt("close","Back to flight",!0)),n.surface?.out){let C=n.surface;E="<small>Surface team \xB7 "+(C.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+C.readings+"</p>",E+=C.returning||C.leaving||!C.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":oe(Dt("bot-survey","Survey area",C.order==="survey"),Dt("bot-hold","Hold position",C.order==="hold"))+oe(Dt("bot-follow","Follow me",C.order==="follow"),Dt("bot-call","Call TARS")),E+=oe(Dt("talk","Talk"),Dt("close","Back"))}let M=eg(n),T=Ce("Crew",M.crew)+Ce("Vessel",M.state)+Ce("Aft hatch",M.hatch)+(n.inRanger?Ce("Floor port","Sealed"):"")+Ce("Control",M.controls)+Ce("Engine",M.engine)+Ce("Main / lift",Math.round(M.main*100)+"% / "+Math.round(M.lift*100)+"%")+Ce("Translation jets",Math.round(M.rcs*100)+"%")+Ce("Propellant",M.fuel.toFixed(2)+"%")+Ce("Gear",M.gear)+(M.altitude==null?"":Ce("Altitude",Math.round(M.altitude)+" m")+Ce("Sink rate",M.sink.toFixed(1)+" m/s"))+(Number.isFinite(M.hazard)?Ce("Wave front",M.hazard<=0?"Passing":Pn(M.hazard)):"");if(M.pressure!=null&&(T+=Ce("Water remaining",Math.ceil(M.water*100)+"%")+Ce("Purge pressure",Math.round(M.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let C=n.surface?.phase==="landed";E=M.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?oe(Dt("autopilot","Autopilot off \xB7 Manual control",!0)):oe(Dt("launch","Fly to orbit"),C?"":Dt(n.surface?"icePilot":"land","Guide landing")),E+=oe(Dt("close","Back"))}E+="<hr><small>Sensor readings</small>"+T}else b==="end"?(y="Signal lost",E="<small>Ship time frozen \xB7 "+d(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+oe(Dt("confirm","Return to orbit "+Ue("Space"),!0))):(b==="reset"||b==="dive")&&(y=b==="reset"?"Restart flight?":"Cross the horizon?",E="<p>"+(b==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+oe(Dt("close","Cancel"),b==="reset"?Dt("confirm","Restart",!0):Dt("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+y+'" class="window '+(A?"wide":"")+'"><div class="head"><h2>'+y+"</h2>"+(b==="end"?"":ve("close",Le("close",21),"Close"))+"</div>"+E+"</section>",b==="settings")for(let M of s.querySelectorAll('[data-do^="profile-"]'))M.setAttribute("aria-pressed",String(M.classList.contains("primary")));b==="map"&&!n.surface&&!n.sol&&f(),b==="tars"&&St("command")&&(St("command").onsubmit=M=>{M.preventDefault(),g(M.target.querySelector("input").value),M.target.reset()})}function f(){let b=[];for(let _ of Qg(n.pos,n.vel,n.frame)){let y=mt(5.5*Math.sqrt(_.length()),3,49),E=Math.atan2(_.x,_.z)-2.34,A=Math.cos(E)*y,M=Math.sin(E)*y*.76,T=50+A*.891+M*.454,C=50-A*.454+M*.891;b.length||(St("vessel").setAttribute("cx",T),St("vessel").setAttribute("cy",C)),b.push((b.length?"L":"M")+T.toFixed(2)+" "+C.toFixed(2))}St("forecast").setAttribute("d",b.join(" "))}let d=b=>[Math.floor(b/3600),Math.floor(b/60)%60,Math.floor(b)%60].map(_=>("0"+_).slice(-2)).join(":");function p(b,_){t.say(b,!1,_),St("reply")&&(St("reply").textContent=t.caption)}let m=wx(Ga);function x(b){t.setTone(i),p(Sx(b,i[b]))}function g(b){let _=b.toLowerCase(),y=Je.findIndex(E=>_.includes(E[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(_)&&(y=2),/mann|frozen|ice planet/.test(_)&&(y=3),/edmund/.test(_)&&(y=4),/dock|station|our ship|mother ship|big ship/.test(_)&&(y=1),y<0&&/home|black hole/.test(_)&&(y=0),/land|touch down/.test(_)&&n.arrival>=2&&n.arrival<=4&&(y<0||y===n.arrival)&&!n.auto)v("land");else if(/tour/.test(_))v("tour");else if(y>=0)v("go"+y);else if(/humou?r|honest/.test(_)){let E=/honest/.test(_)?"honesty":"humor",A=parseInt(_.match(/\d+/)?.[0]);isNaN(A)?p(i.honesty<45?"lie":"truth"):(i[E]=mt(A,0,100),x(E),u("tars"))}else/help|mission/.test(_)?p("help"):/come|here/.test(_)&&n.view===1?v("call"):/hello|hi\b/.test(_)?p("hello"):/stop|cancel/.test(_)?v("cancel"):p("no")}function v(b){if(!(!b||n.dead&&b!=="confirm"&&b!=="retrySurface")&&!(n.eva&&!/^view[123]$/.test(b)&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(b))&&!((n.fall||n.seal&&b!=="stand"&&!b.startsWith("view")&&b!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(b))){if(b!=="sound"&&l(),b.startsWith("bot-")&&n.surface?.out){ah(n.surface,b.slice(4)),h();return}if(b.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+b.slice(4))&&(n.warp=+b.slice(4));return}if(b==="foldCourse"||b==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=b==="foldCourse");return}if(b==="resumeCourse"){h(),n.resume();return}if(b==="dropCourse"){n.interrupted=null,h(),n.message("Course cancelled");return}if(b.startsWith("depart")){h(),n.go(i.id,"fly",+b.slice(6));return}if(b==="hideHud"){h(),e.toggleHud();return}if(b==="stayOrbit"){n.entryOffer=0;return}if(b==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(b==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(b==="autopilot"||b==="cancel"){if(n.walk&&!n.assisting)return;if(h(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),Qi(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(b==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?u("tars"):n.surface||n.entry&&n.resumeClimb?v(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():u("map");return}if(b==="engine"){D0(n);return}if(b==="location"&&n.sol&&(b="map"),(b.startsWith("view")||b==="mounts")&&(n.scope=-1),b==="mounts"&&(b="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((b==="view7"||b==="view8")&&n.surface)&&!(n.surface?.out&&b.startsWith("view")&&+b.slice(-1)>3))if(b==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(b==="manualEntry")h(),n.startDescent(!1);else if(b==="manualFlight")Qi(n),n.message("Manual flight");else if(b==="launch"&&n.entry)h(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(b==="icePilot"&&n.surface){h();let _=n.surface;_.guided&&_.phase==="down"||_.phase==="up"&&!_.manualLift?Qi(n):(_.hold=null,_.free=_.manualLift=!1,_.phase="down",_.guided=!0,_.run=0,_.abortAttitude=_.attitude.clone(),_.local.attitude.copy(_.attitude))}else if(b==="rest")h(),n.sleep();else if(b==="retrySurface"){h(),n.dead=!1;let _=n.surface.entry;n.surface=null,n.updateEnvironment(),hr(n,_)}else if(b==="land")h(),n.startDescent();else if(b==="flyManual")h(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(b==="bail")h(),n.bail();else if(b==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){h(),yh(n,n.surface.out?"board":"exit");return}if(n.walk&&!Sa(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}h(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(b))h(),yh(n,b);else if(n.surface&&(b.startsWith("view")||["tour","dock","deck","station","location"].includes(b)||b.startsWith("go")))h(),b.startsWith("view")?n.surface.out?n.view=+b.slice(-1):n.viewAs(+b.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(b==="close")h();else if(b==="confirm")n.reset(),h();else if(b.startsWith("view"))n.viewAs(+b.slice(-1)),h();else if(b==="prop"||b==="tall")n.propScale=b==="prop",e.refresh=!0,u("settings");else if(b==="sound")t.muted=!t.muted,S();else if(b.startsWith("profile-")){e.profile=b.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let _ of s.querySelectorAll('[data-do^="profile-"]'))_.className=_.dataset.do===b?"primary":"action",_.setAttribute("aria-pressed",String(_.dataset.do===b));s.querySelector(".profileNote").textContent=Ex[e.profile]}else if(b==="station")i.id=1,u("map");else if(b.startsWith("select"))i.id=+b.slice(-1),u("map");else if(b.startsWith("go")){let _=+b.slice(-1);_!==1?(i.id=_,u("itinerary")):(h(),n.linked?u("deck"):n.go(1))}else if(b==="deck"&&!n.linked)i.id=1,u("map");else if(b==="tour"||b==="fall"||b==="dock"||b==="approach")h(),n.go(b==="dock"||b==="approach"?1:0,b==="fall"?"dive":b);else if(b==="undock"&&n.linked&&!n.auto&&!n.fall){let _=n.walk?1:n.view;n.carrier?n.ranger():(!n.inRanger||n.aboardWalk||n.walk)&&n.resumeSeat(),n.undock(),n.viewAs(_)}else if(b==="transit")h(),n.transit();else if(b.startsWith("scope")&&n.sol)h(),n.scope=b==="scopeOff"?-1:Number(b.slice(5)),n.scope>=0&&n.viewAs(2);else if(b==="solMap")u("map");else if(b==="scan")n.scan||(n.scan=.01);else if(b==="tars")u("tars");else if(b==="talk")if(i.honesty<30)p("lie");else if(i.humor<33)p("calm");else{let _=m[i.pokes++%m.length];p(_.key,_.id)}else if(b==="hint")p("help");else if(b==="call"&&t.ready)n.called=!n.called,p(n.called?"walk":"back"),h();else if(b==="retry")t.retry();else if(b==="full"){let _=document.documentElement,y=!!(document.fullscreenElement||document.webkitFullscreenElement),E=y?document.exitFullscreen||document.webkitExitFullscreen:_.requestFullscreen||_.webkitRequestFullscreen,A=/iPhone|iPod/.test(navigator.userAgent),M=()=>{h(),n.message(A?"Full screen on iPhone \xB7 Share, Add to Home Screen, then open Gargantua from there":"This browser blocks fullscreen \xB7 Open the game in its own tab",A?9:5)};E?Promise.resolve(E.call(y?document:_,y?void 0:{navigationUI:"hide"})).catch(M):M()}else b!=="stand"&&b!=="call"&&u(b)}}let S=()=>{let b=document.querySelector("[data-do=sound]"),_=t.muted;b.getAttribute("aria-pressed")!==String(!_)&&(b.setAttribute("aria-pressed",String(!_)),b.innerHTML=Le(_?"mute":"sound",18)+"<span>Sound \xB7 "+(_?"Off":"On")+"</span>"+Ue("M"))};s.addEventListener("input",b=>{let _=b.target.dataset.slide;if(!_)return;let y=+b.target.value;St(_+"-val").textContent=y,(_==="volume"||_==="music")&&(t[_]=y/100,t.muted=!1,S()),_==="spin"&&(n.spin=y,e.refresh=!0,St("event")&&(St("event").textContent=Fe(y).toFixed(3),St("isco").textContent=Ge(y).toFixed(3))),_==="sense"&&(e.sense=y),(_==="humor"||_==="honesty")&&(i[_]=y)}),s.addEventListener("change",b=>{["humor","honesty"].includes(b.target.dataset.slide)&&x(b.target.dataset.slide)}),document.addEventListener("click",b=>{let _=b.target.closest("button[data-do]");_&&v(_.dataset.do),b.target===s&&i.panel!=="end"&&h()});function w(){St("engine")&&St("engine").textContent!==e.backend()&&(St("engine").textContent=e.backend()),St("link")&&(St("link").textContent=t.failed?"Audio unavailable":t.ready?"Co-pilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&St("link").insertAdjacentHTML("afterend",Dt("retry","Retry")))}return{state:i,show:u,close:h,act:v,poll:w,syncSound:S,collapse:l}}var Cw={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function Cx(n,t=Cw){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let o=n.createDynamicsCompressor();o.threshold.value=t.comp.threshold,o.knee.value=t.comp.knee,o.ratio.value=t.comp.ratio,o.attack.value=t.comp.attack,o.release.value=t.comp.release;let a=n.createGain();return a.gain.value=t.makeup,r.connect(o),o.connect(a),{input:e,output:a}}function Ix(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,o,a,c,l=0,h=!1,u,f,d=0,p,m,x,g,v,S,w,b=0,_=0,y,E,A,M=0,T=new Uint8Array(256),C=["warn","deep","isco","noreturn","fall","stress","fast","fail","backnow","wave","missed","hotentry"],k=40,R=Af(),F=globalThis.gargantuaFiles?["m4a","webm"]:["webm","m4a"],L=new Map,I=new Map,U=new Set,G={};function z(V,rt){L.delete(V),L.set(V,rt);for(let lt of[...L.keys()]){if(L.size<=k+U.size)break;U.has(lt)||L.delete(lt)}}function $(V){if(L.has(V)){let Q=L.get(V);return L.delete(V),L.set(V,Q),Promise.resolve(Q)}if(I.has(V))return I.get(V);let rt=(async()=>{for(let Q of[...F])try{let at=await fetch(Ze("voice/"+V+"."+Q));if(!at.ok)continue;let Tt=await t.decodeAudioData(await at.arrayBuffer());return F[0]!==Q&&(F=[Q,...F.filter(wt=>wt!==Q)]),z(V,Tt),n.failed=!1,Tt}catch{}throw n.failed=!0,new Error("voice "+V)})();I.set(V,rt);let lt=()=>I.delete(V);return rt.then(lt,lt),rt}function ct(){if(!t)return;U=new Set;let V=[];for(let Q of C)for(let at of Ef(Ga[Q]||[],R))V.push(at.id),U.add(at.id);let rt=0,lt=async()=>{for(;rt<V.length;)try{await $(V[rt++])}catch{}};for(let Q=0;Q<3;Q++)lt()}function Mt(){let V=n.ready;n.ready=!!t&&t.state==="running",n.ready&&!V&&Gt()}function Gt(){if(!f||!n.ready||performance.now()>=l)return;let V=++d,rt=f;$(rt.id).then(lt=>{V!==d||!t||(o&&o.stop(),o=t.createBufferSource(),o.buffer=lt,o.connect(a),o.start(),f===rt&&(f=null))},()=>{})}n.setTone=V=>{let rt=Af(V);rt.humor===R.humor&&rt.honesty===R.honesty||(R=rt,ct())};function st(V=0,rt=e){let lt=t.createGain();return lt.gain.value=V,lt.connect(rt),lt}function X(V,rt,lt="sine"){let Q=t.createOscillator();return Q.frequency.value=V,Q.type=lt,Q.connect(rt),Q.start(),Q}function J(V,rt,lt,Q){let at=t.createBiquadFilter();return at.type=lt,at.frequency.value=V,at.Q.value=rt,at.connect(Q),at}function it(V,rt,lt,Q){let at=t.createBuffer(1,t.sampleRate*3,t.sampleRate),Tt=at.getChannelData(0);for(let W=0;W<Tt.length;W++)Tt[W]=Math.random()*2-1;let wt=t.createBufferSource();wt.buffer=at,wt.loop=!0,wt.connect(J(rt,lt,V,Q)),wt.start()}function ht(){let V=window.AudioContext||window.webkitAudioContext;if(!V||h)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new V,h=!0,e=st(n.muted?0:n.volume,t.destination),i=st(.036),s=st(.001),r=st(n.music),X(47,i),X(48.4,i),X(83.2,st(.008)),it("lowpass",150,.7,s),X(35,st(.22,s)),p=st(0),m=st(0),x=st(0),g=st(0),v=st(0),S=st(0),it("bandpass",485,.8,p),it("lowpass",118,.7,x),it("bandpass",2170,.52,m),it("bandpass",1030,1.9,v),X(48,S),X(49.2,S),X(69,g),X(61,g),w=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let rt=w.getChannelData(0);for(let Q=0;Q<rt.length;Q++)rt[Q]=Math.random()*2-1;a=t.createAnalyser(),a.fftSize=256,c=t.createStereoPanner(),a.connect(c);let lt=Cx(t);c.connect(lt.input),lt.output.connect(e),t.onstatechange=Mt,Mt(),ct(),gt()}n.unlock=()=>{ht(),t&&t.state!=="running"?t.resume().then(Mt,()=>{}):Mt(),Qt&&!Lt&&Qt.el.paused&&Qt.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.failed&&(n.failed=!1,ct())},n.pause=V=>{t&&(Lt=!!V,V?(t.suspend(),Qt?.el.pause()):(t.resume(),Qt?.el.play().catch(()=>{})))};let ot=!1;n.say=(V,rt=!1,lt)=>{ot=rt;let Q=Ga[V];if(!Q)return;let at=lt&&Q.find(Tt=>Tt.id===lt)||Mx(Q,R,G[V]);at&&(G[V]=at.id,f=at,l=performance.now()+Math.max(2400,(at.dur+.5)*1e3),n.caption=at.text,u=V,o&&(o.stop(),o=null),d++,n.ready&&(V==="dock"||V==="win")&&n.clunk(),Gt())},n.clunk=(V=0)=>{if(!t)return;let rt=t.createStereoPanner();rt.pan.value=V,rt.connect(e);let lt=st(.22,rt),Q=t.currentTime;for(let at of[73,129,310,978]){let Tt=X(at,lt,at===73?"triangle":"sine");Tt.frequency.exponentialRampToValueAtTime(at*.43,Q+.22),Tt.stop(Q+.31)}lt.gain.exponentialRampToValueAtTime(1e-4,Q+.28)};function dt(V,rt,lt,Q=0){let at=t.currentTime,Tt=t.createStereoPanner();Tt.pan.value=Q,Tt.connect(e);let wt=st(1e-4,Tt),W=t.createBufferSource();W.buffer=w;let ft=J(V,.85,"lowpass",wt);ft.frequency.exponentialRampToValueAtTime(V*.18,at+lt),W.connect(ft),W.start(at,Math.random()*.32),W.stop(at+lt),wt.gain.exponentialRampToValueAtTime(rt,at+.021),wt.gain.exponentialRampToValueAtTime(1e-4,at+lt)}let vt,B,Vt;function Ct(V,rt){y!==V&&(y=V,A=E=!1,b=_=0);let lt=V?.out,Q=V?.id===2,at=V?V.wind:0,Tt=V?.impact||0,wt=V?(lt?1:.45)*Math.exp(-Tt*1.35):0,W=.79+.08*Math.sin(rt*.53)+.13*Math.sin(rt*1.92);function ft(O,ut){O.gain.setTargetAtTime(ut,rt,.092)}if(ft(p,wt*(.073+.45*at)*W),ft(x,wt*(.29+1.24*at**2+Math.min(V?.h||0,110)*.003)),ft(m,wt*(Q?.044+.037*Math.sin(rt*1.3)+at*.22:.007+at*.065)),ft(S,wt*(.008+.063*at**2)),ft(v,lt?.046*Math.pow(.5+.5*Math.sin(rt*(2+at*2)),2):0),!(!V||Tt>=3)){if(V.pulses&&V.lastPulse!==V.pulses){V.lastPulse=V.pulses;for(let O of[-.6,.6])dt(5360,.55,.18+.57*V.vent,O);dt(230,.67,.22)}if(V.attempts&&V.lastIgnition!==V.attempts&&(V.lastIgnition=V.attempts,dt(1800,.6,.16),dt(177,.49,.42)),Vt!==V.flood&&(Vt=V.flood,V.flood==="riding"&&(dt(139,.91,2.4),dt(2480,.36,1.7)),V.flood==="draining"&&(dt(218,.86,.27),dt(720,.55,2)),V.flood==="starting"&&(dt(164,1,1.86),dt(690,.64,1))),V.touch>=0&&!E&&(E=!0,dt(157,.98,1.3),dt(Q?2400:860,.44,1.53)),V.landEvent&&lt&&(V.landEvent=0,dt(Q?2400:440,.62,.36),dt(165,.72,.24)),V.pace>b&&lt&&!V.jumpHeight&&V.move>.1&&(b=V.pace+.91,dt(V.inPassage?1090:Q?3540:V.id===3?2150:1380,.29,V.inPassage?.16:Q?.52:.29,Math.sin(V.pace*3)*.4),dt(216,.69,.32)),V.left>0&&V.left<40&&rt>_&&!Tt&&V.h<58){_=rt+.4+Math.max(0,V.left)*.012;for(let O of[rt,rt+.124])g.gain.setValueAtTime(.001,O),g.gain.linearRampToValueAtTime(.089,O+.025),g.gain.exponentialRampToValueAtTime(1e-4,O+.12);if(V.left<16){let O=st(1e-4),ut=X(874,O);O.gain.linearRampToValueAtTime(.043,rt+.009),O.gain.exponentialRampToValueAtTime(1e-4,rt+.145),ut.stop(rt+.16)}}Tt&&!A&&(A=!0,dt(3500,.8,.82),dt(290,2.1,1.59))}}let Ft=[],At=[],Qt,Lt=!1,Ht=0,Ie=0,_e=2;function N(){return At.length||(At=Ft.map((V,rt)=>rt).sort(()=>Math.random()-.5)),Ft[At.pop()]}function P(V,rt,lt){V.gain.cancelScheduledValues(lt),V.gain.setValueAtTime(V.gain.value,lt),V.gain.linearRampToValueAtTime(rt,lt+_e)}function Y(){if(!Ft.length||!t)return;let V=new Audio,rt=V.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";V.preload="auto",V.src=Ze("music/"+N().file+"."+rt);let lt=st(0,r),Q=t.createMediaElementSource(V),at=Qt,Tt=t.currentTime;Q.connect(lt),Qt={el:V,g:lt,src:Q},V.onplaying=()=>{Ht=0};let wt=Qt;V.onerror=()=>{et(wt),++Ht<=Ft.length*2&&setTimeout(Y,600)},V.onended=()=>et(wt),Lt||V.play().catch(()=>{}),P(lt,1,Tt),at&&(P(at.g,0,Tt),setTimeout(()=>et(at),_e*1e3+200)),Ie=0}function et(V){if(!(!V||V.dead)){V.dead=!0,V.el.pause(),V.el.removeAttribute("src"),V.el.load();try{V.src.disconnect(),V.g.disconnect()}catch{}}}async function gt(){try{let V=await fetch(Ze("music/tracks.json"));if(!V.ok)return;let rt=await V.json();Ft=rt.tracks||[],n.musicCredit=rt.credit||"",Y()}catch{}}function nt(){if(!Qt||Lt||Qt.dead)return;let V=Qt.el;V.paused&&!V.ended&&V.readyState>0&&V.play().catch(()=>{}),V.duration>_e*3&&V.currentTime>V.duration-_e&&!Ie&&(Ie=1,Y())}let Bt=null;return n.update=(V,rt=0)=>{if(ot&&u&&!uh(V,u)&&(u=null,l=0,d++,n.caption="",o&&(o.stop(),o=null)),performance.now()>l&&(n.caption=""),!t)return;let lt=t.currentTime,Q=V.damage?.at(-1);Q&&Q!==Bt&&V.t-Q.t<1&&(Bt=Q,dt(122,1.6,.65),dt(806,.48,.19),V.eva&&dt(2040,.7,1.4)),Ct(V.surface,lt),vt!==V.engine&&(vt=V.engine,vt==="start"&&(dt(580,.19,1.56),dt(98,.49,2.8)),vt==="stop"&&(dt(176,.22,1.38),dt(1400,.071,1.1)));let at=V.surface?.hatch,Tt=at>0&&at<1?1:at===1?2:0;if(Tt!==B&&V.surface?.out&&(dt(Tt===1?580:142,.29,Tt===1?1.84:.44),n.clunk(.23)),B=Tt,V.entry){let W=V.entry.heat;p.gain.setTargetAtTime(W*.43,lt,.15),x.gain.setTargetAtTime(W*.66,lt,.13),S.gain.setTargetAtTime(W*.044,lt,.1)}let wt=V.seal?1+Math.min(6,Math.floor(V.seal*2))+(V.seal>=6?1:0)+(V.seal>=8?1:0):0;wt!==M&&wt&&(wt===9?dt(2350,.12,1.5):(dt(wt===8?125:480,.34,.3),n.clunk(wt%2?.42:-.42))),M=wt,e.gain.setTargetAtTime(n.muted?0:n.volume,lt,.04),s.gain.setTargetAtTime(V.view===1||V.surface?V.spool*.011+Math.max(Math.abs(V.thrust),V.liftPower)*.64:0,lt,.15),r.gain.setTargetAtTime((V.surface?.impact?0:V.surface?.32:1)*n.music*(n.caption?.45:1),lt,.19),c.pan.setTargetAtTime(mt(rt,-1,1)*.68,lt,.06),a.getByteTimeDomainData(T),n.level=T.reduce((W,ft)=>W+Math.abs(ft-128),0)/2304,nt()},n}function Iw(){St("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",St("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+Ze("orbit.webp")+") center/cover"}function Pw(){let n=St("space"),t;try{t=m0(n)}catch(W){return console.error(W),Iw()}let{scene:e,camera:i}=t,s=Ix(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},o=new Ph(W=>{uh(o,W)&&s.say(W,!0)});ux();let a=Rx(o,s,r),c=new ps(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=Wl;let l=bd(4500),h=new Wt().setRGB(l[0],l[1],l[2],Vi),u=new Wt(16768945),f=new fs(10479100,0,2.1,2),d=new fs(16770758,0,4.1,2);e.add(f,d);let p=new ps(12177385,.82);p.position.set(1,2,5),e.add(p);let m=new Os(13162480,5327684,1.34),x=new Wt(13162480),g=new Wt(5327684),v=new Wt(9739179),S=new Wt(2303019);e.add(m),a.syncSound();let w=k0(e),b=gx(),_=C0(e),y=nh(e),E=bx(e),A=_x(e,b),M=vx(e,b);new URLSearchParams(location.search).has("debug")&&(globalThis.__game={g:o,camera:i,model:_,station:y,sound:s,view:t}),_.loaded.catch(W=>{console.error(W);let ft=St("boot");ft&&(ft.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let T=new te(new yn(1,96,64),new un({color:0,side:Ve}));T.renderOrder=-100,T.material.colorWrite=!1,e.add(T);let C=!1,k=new se,R=q(0,0,1),F=matchMedia("(pointer:coarse)").matches,L=new se,I=new Wt(0),U=!1,G=null,z=0,$=q(-4.3,5.6,-8.1),ct=[q(),q()],Mt=q();function Gt(){if(o.entry||o.surface||o.fall||o.crossing||o.eva||!_.ready())return .025;if(!z){let ft=new zn().setFromObject(_.ship).getBoundingSphere(new Nn);z=ft.radius+ft.center.distanceTo(_.ship.position)}let W=i.position.distanceTo(_.ship.position)-z;if(y.visible){let ft=i.position.clone().sub(y.position).applyQuaternion(y.quaternion.clone().invert());W=Math.min(W,Math.hypot(Math.max(Math.hypot(ft.x,ft.y)-36,0),Math.max(Math.abs(ft.z)-8,0)))}return mt(W*.5,.025,2)}let st=new Set,X=new Map,J=0,it=0,ht=0,ot=!1,dt=L0(o,Ft,()=>At("KeyL")),vt=W=>Number(st.has(W)||dt.down(W));function B(){dt.reset(),Vt=-1/0,st.clear(),X.clear(),J=it=ht=0,document.querySelectorAll(".held").forEach(W=>W.classList.remove("held"))}let Vt=-1/0,Ct=!1;function Ft(){if(!o.surface&&!o.entry)return!1;let W=performance.now();return W-Vt<=390?(Vt=-1/0,Ct?((o.surface||o.entry).hold=null,o.message("Altitude hold off",1.6)):ng(o),!0):(Ct=(o.surface||o.entry).hold!=null,Vt=W,!1)}function At(W){if(o.dead){W==="Space"&&a.act("confirm");return}if(W==="Escape"){if(a.collapse(!0))return;a.state.panel?a.close():ot?Qt():a.show("pause");return}if(W==="KeyM"){a.act("sound");return}if(a.state.panel){({KeyG:"map",KeyE:"tars",KeyP:"pause",Slash:"help"})[W]===a.state.panel&&a.close();return}if(W==="Space"&&!o.aboardWalk&&(o.entry||o.surface&&!o.surface.out)&&Ft())return!0;if(W==="KeyH"&&Qt(),W==="KeyV"&&_e(),W==="KeyI"&&a.act("engine"),W==="KeyT"&&a.act("autopilot"),W==="KeyL"&&a.act("gear"),W==="KeyX"&&(o.entry||o.assisting||o.surface&&o.surface.phase!=="landed")){a.act("autopilot");return}if(W==="KeyB"&&(o.entry||o.surface))return;if(W==="KeyX"&&o.offerEntry&&o.inRanger&&!o.aboardWalk){a.act("land");return}if(W==="KeyX"&&o.carrier&&!St("seatPrompt").hidden){a.act("stand");return}W==="KeyX"&&Array.from(St("actions").querySelectorAll("button")).find(O=>O.querySelector("kbd")?.textContent==="X")?.click(),W==="KeyQ"&&St("actions").querySelector('[data-do="scan"]')?.click(),W==="KeyC"&&a.act("view"+(o.view%(o.surface?.out||o.eva?3:o.surface?6:8)+1));let ft={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"tars",KeyB:"deck",KeyG:"map",Slash:"help"}[W];ft&&a.act(ft)}function Qt(){a.collapse(),ot=!ot,St("hud").hidden=ot,St("showHud").hidden=!ot,ot&&dt.reset()}St("showHud").onclick=Qt,r.toggleHud=Qt,addEventListener("keydown",W=>{if(!(W.target.matches("input")&&W.code!=="Escape")&&!(W.altKey||W.ctrlKey||W.metaKey)&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(W.code)&&W.preventDefault(),s.unlock(),a.syncSound(),!W.repeat)){if(W.code.startsWith("Shift")&&o.view===3){let ft=performance.now();o.freeGear=ft-(o.shiftAt||0)<350?Math.min((o.freeGear||1)+1,4):o.freeGear||1,o.shiftAt=ft,o.freeGear>1&&o.message("Free cam boost \xD7 "+10**(o.freeGear-1),1.5)}At(W.code)||a.state.panel||st.add(W.code)}}),addEventListener("keyup",W=>st.delete(W.code)),addEventListener("blur",B),addEventListener("orientationchange",B),document.addEventListener("visibilitychange",B);for(let W of["pointerdown","pointerup","touchend","click"])addEventListener(W,()=>{s.unlock(),s.initialized||(a.syncSound(),s.initialized=!0)},{capture:!0});function Lt(){let[W,ft]=X.values();return Math.hypot(W.x-ft.x,W.y-ft.y)}n.oncontextmenu=W=>W.preventDefault();let Ht=null,Ie=ug(o,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:ot,panel:a.state.panel,id:a.state.id,humor:a.state.humor,honesty:a.state.honesty}),write:W=>{["economy","adaptive","ultra"].includes(W.profile)&&(r.profile=W.profile,t.profile(W.profile)),W.sense!=null&&(r.sense=W.sense);for(let ft of["volume","music","muted"])W[ft]!=null&&(s[ft]=W[ft]);for(let ft of["id","humor","honesty"])W[ft]!=null&&(a.state[ft]=W[ft]);s.setTone(a.state),a.syncSound(),W.hide&&Qt(),W.panel&&["damage","settings","credits","pause","map","help","tars","mounts","deck","end"].includes(W.panel)&&a.show(W.panel)}});function _e(){o.view===1&&!o.walk&&(Ht={yaw:0,pitch:0})}n.ondblclick=_e,St("centerHead").onclick=_e,n.onpointerdown=W=>{if(a.state.panel){a.close();return}n.setPointerCapture(W.pointerId),X.set(W.pointerId,{x:W.clientX,y:W.clientY,origin:[W.clientX,W.clientY],look:W.button===2,t:performance.now()}),X.size===2&&(ht=Lt())},n.onpointermove=W=>{let ft=X.get(W.pointerId);if(!ft)return;let O=W.clientX-ft.x,ut=W.clientY-ft.y;if(ft.x=W.clientX,ft.y=W.clientY,o.sol&&o.scope>=0){o.scopeTurn=(o.scopeTurn||0)-O/850;return}if(X.size===1)if(o.view===1&&!o.walk){let yt=.0046*r.sense/100;Ht??={yaw:o.yaw,pitch:o.pitch},Ht.yaw=mt(Ht.yaw-O*yt,-2.14,2.14),Ht.pitch=mt(Ht.pitch-ut*yt,-1.23,1.31)}else J+=O,it+=ut},n.onpointerup=W=>{let ft=X.get(W.pointerId);if(!ft||!o.inRanger||o.view!==1||!o.walk||performance.now()-ft.t>290)return;let O=new na;O.setFromCamera(new Zt(ft.x/innerWidth*2-1,-ft.y/innerHeight*2+1),i),O.intersectObject(A.bot,!0).length&&a.act("tars")},n.onlostpointercapture=W=>{X.delete(W.pointerId),X.size<2&&(ht=0)};function N(W){let ft=dt.axes(),O=vt("KeyW")-vt("KeyS"),ut=vt("KeyD")-vt("KeyA");X.size===2&&!dt.enabled.matches&&(O=mt((Lt()-ht)/64,-1,1));let yt=o.walk||o.view===3?1.6:1,Et=vt("ArrowUp")-vt("ArrowDown"),xt=vt("ArrowLeft")-vt("ArrowRight");ft&&(O=mt(O+ft.drive,-1,1),ut=mt(ut+ft.side,-1,1),Et+=ft.x,xt+=ft.y);let pt=o.view===1&&!o.walk;if(!pt)Ht=null;else if(Ht){let zt=1-Math.exp(-13*W);o.yaw+=(Ht.yaw-o.yaw)*zt,o.pitch+=(Ht.pitch-o.pitch)*zt,Math.hypot(o.yaw-Ht.yaw,o.pitch-Ht.pitch)<15e-5&&(o.yaw=Ht.yaw,o.pitch=Ht.pitch,Ht=null)}if(X.size===1&&!o.walk&&o.view!==3&&!pt){let zt=X.values().next().value,ue=r.sense*.01;zt.origin||(zt.origin=[zt.x,zt.y]),Et-=mt((zt.y-zt.origin[1])*ue/72,-1,1),xt-=mt((zt.x-zt.origin[0])*ue/72,-1,1)}if((pt||o.walk||o.view===3)&&(J||it)){let zt=.0038*r.sense/100;if((o.surface||o.entry)&&o.view===3){let ue=o.surface||o;ue.orbitYaw-=J*zt,ue.orbitPitch=mt(ue.orbitPitch+it*zt,-1.25,1.35)}else o.walk?(o.yaw-=J*zt,o.pitch=mt(o.pitch-it*zt,-1.23,1.23)):o.freeQ.multiply(Ke(-it*zt,-J*zt,0))}J=it=0;let Ut=(o.surface&&!o.surface.out||o.entry||o.liftAxis)&&!o.walk&&!o.aboardWalk;return{vtol:!!Ut&&!!vt("Space"),precision:vt("KeyZ")||ft?.precision,strafe:mt(vt("KeyK")-vt("KeyJ")+(ft?.strafe||0),-1,1),lift:mt(vt("KeyU")-vt("KeyN")+(ft?.lift||0),-1,1),x:mt(Et,-1,1)*yt,y:mt(xt,-1,1)*yt,z:o.view===3?0:-ut,drive:O,boost:vt("ShiftLeft")||vt("ShiftRight"),brake:vt(Ut?"KeyB":"Space"),side:ut}}let P=cg(),Y=-.058,et,gt=!1,nt=new Xt;function Bt(W){et??=_g(t,_,A,P),et.prepare(W)}function V(W){if(o.surface){_.ready()&&St("boot")&&St("boot").remove(),t.surfaceSize(!0),gt||(Bt(o.surface.id),gt=!0,t.suspend(),M.release(o),e.remove(y),y.traverse(xe=>{xe.geometry?.dispose(),xe.isSprite&&xe.material.dispose()}),y=null),!y&&o.surface.phase==="up"&&o.surface.h>600&&(y=nh(e)),(o.view===1||o.surface.out)&&b.update(o),et(o,s,W),Mf(o,i,s);return}gt&&(gt=!1,t.surfaceSize(!1),et.release()),y||(y=nh(e)),o.entry&&!o.entry.departing&&o.entry.alt<5100?Bt(o.entry.id):et&&(!o.entry||o.entry.alt>6800)&&et.release(),y.userData.actuate(o),_.ship.position.copy(o.pos).multiplyScalar($t),_.ship.quaternion.copy(o.q),_.ship.visible=o.view!==1,y.visible=(o.sol===o.stationSol||o.carrier)&&!(o.view===1&&o.linked&&!o.inRanger),y.position.copy(o.body[1]).multiplyScalar($t),y.quaternion.copy(o.stationQ),(o.carrier||o.docked)&&(o.carrier&&y.position.copy(o.pos).multiplyScalar($t),_.ship.position.copy(y.position).add(q(0,0,15).applyQuaternion(o.mount)),_.ship.quaternion.copy(o.stationQ).multiply(Ke(0,Math.PI,0))),A.update(o,s,W);let ft=o.view===3;ft&&!o.fromCam&&G&&!o.surface&&!o.entry&&o.freePos.add(_.ship.position).sub(G),G=(G||q()).copy(_.ship.position),ft&&o.fromCam&&(!o.surface&&!o.entry?(o.freePos.copy(i.position),o.freeQ.copy(i.quaternion)):o.freeMoved=!0,o.fromCam=!1),i.quaternion.copy(o.q);let O=Math.max(1,.74/i.aspect);if((!o.carrier||o.view!==2)&&(U=!1),o.view===8)lg(i,_.ship);else if(o.view===7)ag(i,o,y,_.ship);else if(o.view>=4)dh(i,o,o.carrier?y:_.ship);else if(o.view===2){let xe=(dt.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(o.t*.5)*.077-3.1*o.liftPower;if(o.carrier){U||(L.copy(o.q),U=!0);let Te=q(0,0,-1).applyQuaternion(L),En=q(0,0,-1).applyQuaternion(o.q);L.premultiply(new se().setFromUnitVectors(Te,En)).normalize(),i.quaternion.copy(L).multiply(Ke(-.08*o.fall,.081*o.fall,0)),i.position.copy(q(0,10*O,(106+o.fall*6)*O).applyQuaternion(i.quaternion)).add(y.position)}else if(o.fall)i.quaternion.multiply(Ke(-.11-.032*o.fall,.14+.102*o.fall,0)),i.position.copy(q(0,0,(34+o.fall*8)*O).applyQuaternion(i.quaternion)).add(_.ship.position);else{let Te=q(0,0,-1).applyQuaternion(o.q).dot(o.dockAxis),Be=(!o.entry&&!o.manualEntry&&o.sol===o.stationSol?o.auto?.legs?Pt.smoothstep(190-o.range,0,70):Pt.smoothstep(125-o.range,0,52):0)*(o.auto?.legs||o.docked?1:Pt.smoothstep(Te,-.6,.7)),bn=Pt.smoothstep(54-o.range,0,37)*Be;if(i.quaternion.slerp(o.mount,Be),i.position.copy(q(0,xe*O,31.2).applyQuaternion(i.quaternion)).add(_.ship.position),bn){let Mn=Pt.smoothstep(18-o.range,0,2.4)*(o.docked?1-Pt.smoothstep(o.t-o.securedAt,1,7):1);i.quaternion.multiply(Ke(-.18*bn,(-1.03-.36*Mn)*bn,0)),i.position.copy(q(0,xe*O*(1-bn),(31.2-26.2*Mn)*O).applyQuaternion(i.quaternion)).add(_.ship.position).addScaledVector(o.dockAxis,-(6+2.98*Mn)*bn)}}}else if(ft&&o.entry){let xe=q(0,0,26).applyEuler(new ce(-o.orbitPitch,o.orbitYaw,0,"YXZ")).applyQuaternion(o.q);i.position.copy(_.ship.position).add(xe),i.quaternion.setFromRotationMatrix(new Xt().lookAt(xe,q(),q(0,1,0).applyQuaternion(o.q))),o.freePos.copy(i.position),o.freeQ.copy(i.quaternion)}else if(ft){i.position.copy(o.freePos),i.quaternion.copy(o.freeQ);let xe=i.position.clone().sub(_.ship.position);o.freeMoved===!1||xe.length()<9.2&&i.position.copy(_.ship.position).add(xe.setLength(9.2));let Te=i.position.clone().sub(y.position).applyQuaternion(y.quaternion.clone().invert());y.visible&&Math.abs(Te.z)<7&&Math.hypot(Te.x,Te.y)<35&&(Te.z=Math.sign(Te.z||1)*7,i.position.copy(y.position).add(Te.applyQuaternion(y.quaternion)))}else{let xe=o.inRanger?_.ship:y;if(i.quaternion.copy(xe.quaternion),A.eye(i.position,o),i.position.y+=Id(o.inRanger),o.linked&&o.walk){let Te=o.inRanger?15-o.walkPos.z:o.walkPos.z,En=Pt.smoothstep(Te,1.81,3.07)*(1-Pt.smoothstep(Te,6.81,8.19));i.position.y=Pt.lerp(i.position.y,0,En)}i.position.applyQuaternion(xe.quaternion).add(xe.position),i.quaternion.multiply(Ke(o.walk?o.pitch:o.pitch-yf,o.yaw,0))}let ut=o.view===1;R0(!t.slow&&r.profile!=="economy"&&!F),c.castShadow=r.profile==="ultra"||ut&&!t.slow&&r.profile!=="economy";let yt=ut?3.86:o.carrier?40:12;lt<.0185?C=!0:lt>.026&&(C=!1);let Et=r.profile==="ultra"||ut&&C?2048:1024;t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==Et&&(c.shadow.mapSize.set(Et,Et),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==yt&&(Object.assign(c.shadow.camera,{left:-yt,right:yt,top:yt,bottom:-yt,far:yt*5+10}),c.shadow.camera.updateProjectionMatrix());let xt=o.sol,pt=o.carrier?y.position:_.ship.position,Ut=pt.length()/$t;xt?Mt.copy($).normalize():(Mt.copy(pt).negate().normalize(),Mt.y*=.75,Mt.normalize()),ct[0].set(0,1,0).cross(Mt),ct[0].lengthSq()<1e-6&&ct[0].set(1,0,0),ct[0].normalize(),ct[1].copy(Mt).cross(ct[0]);let zt=(ut?i.position:o.carrier?y.position:_.ship.position).clone(),ue=2*yt/Et;for(let xe of ct){let Te=zt.dot(xe);zt.addScaledVector(xe,Math.round(Te/ue)*ue-Te)}c.target.position.copy(zt),c.shadow.normalBias=Pt.clamp(ue*.7,.003,.03),c.position.copy(zt).addScaledVector(Mt,10.9*(ut?1:yt*.2)),c.intensity=(xt?4.7:.7786*Math.min(4400/Math.max(Ut*Ut,4),60))*(ut?.668:1),c.color.copy(xt?u:h);let de=!xt&&o.view!==1&&o.view!==8,ni=xt?4.7:.7786*Math.min(4400/Math.max(Ut*Ut,4),60);_.lighting.dir.copy(Mt),_.lighting.keyLight.value.set(c.color.r,c.color.g,c.color.b).multiplyScalar(ni/4.7),_.lighting.starlight.value=de?.9:1,_.lighting.diskWrap.value=de?1:0,m.color.copy(de?v:x),m.groundColor.copy(de?S:g),m.intensity=de?.8:1.34,p.intensity=de?.3:.82;{let xe=r.profile==="ultra"?256:r.profile==="economy"?64:128;t.slow||!t.hdr?t.environment.clear():(t.environment.update(xt?u:h,2.2,1,xe,(xt?"sun":"disk")+Math.round(o.spin*200)),k.setFromUnitVectors(Mt,R),e.environmentRotation.setFromQuaternion(k),e.environmentIntensity=o.view===1||o.view===8?.12:1)}if(f.intensity=ut?.084:0,d.intensity=ut?.78:o.view===8?3.7:0,o.view===8&&d.position.copy(i.position).add(q(-1.6,2,-1.7).applyQuaternion(_.ship.quaternion)),ut&&(f.position.copy(q(o.inRanger?-.86:0,1.083+Id(o.inRanger),o.inRanger?-.326:-27.38).applyQuaternion(o.inRanger?_.ship.quaternion:y.quaternion)).add(o.inRanger?_.ship.position:y.position),d.position.copy(i.position).add(q(.29,.674,.25).applyQuaternion(o.q))),o.entry){let xe=o.entry.heat;i.rotateX(.007*Math.sin(o.t*18)*xe),i.rotateZ(.012*Math.cos(o.t*15)*xe)}let kn=Gt();Math.abs(i.near-kn)>1e-4&&(i.near=kn,i.updateProjectionMatrix()),i.updateMatrixWorld(),Y+=(-.057+o.omega.y*.44-Y)*(1-Math.exp(-W*3.1));let Mo=o.docked||o.carrier?0:Pt.smoothstep(o.range,50,100);o.view>=4?_.body.rotation.set(0,0,0):_.body.rotation.set(Mo*(-.023+o.omega.x*.22),0,Mo*Y),_.update(o.t,sh(o),o.carrier||o.docked||o.seal||o.fall||o.eva?null:o.omega,1,null,null,o.translation,o.carrier||o.docked||o.seal?0:o.range-15,o.liftPower,o.precision),ut&&b.update(o),M(o),w(o,_.ship,y,i,_.ready());{let xe=o.fall>0&&o.lam>1.0005;if(xe){let Te=Math.min(o.lam,60),En=1/Math.sqrt(Te),Be=o.pos.clone().normalize(),bn=o.view===1?i.position:o.carrier?y.position:_.ship.position,Mn=Te-En,Xn=[[En+Mn*Be.x*Be.x,Mn*Be.x*Be.y,Mn*Be.x*Be.z],[Mn*Be.y*Be.x,En+Mn*Be.y*Be.y,Mn*Be.y*Be.z],[Mn*Be.z*Be.x,Mn*Be.z*Be.y,En+Mn*Be.z*Be.z]],So=Xn.map(To=>To[0]*bn.x+To[1]*bn.y+To[2]*bn.z);nt.set(Xn[0][0],Xn[0][1],Xn[0][2],bn.x-So[0],Xn[1][0],Xn[1][1],Xn[1][2],bn.y-So[1],Xn[2][0],Xn[2][1],Xn[2][2],bn.z-So[2],0,0,0,1)}for(let Te of[y,_.ship,A.room])xe?(Te.matrixAutoUpdate=!1,Te.updateMatrix(),Te.matrix.premultiply(nt),Te.matrixWorldNeedsUpdate=!0):Te.matrixAutoUpdate||(Te.matrixAutoUpdate=!0,Te.matrixWorldNeedsUpdate=!0)}let[ii,vr,Ha,wo]=o.sky(i.quaternion,ft?o.freePos.clone().divideScalar($t):o.pos);E(o,i),P(e,i,o),o.sol&&(ii=110,wo.copy(i.quaternion),o.scope>=0&&(_.ship.visible=!1,y.visible=!1)),T.visible=!o.sol&&!o.fall,T.material.colorWrite=o.r<Fe(o.spin)+.36,T.scale.setScalar($t*Fe(o.spin)),o.fall?(y.visible=o.carrier,c.intensity*=Math.exp(-o.fall*.25),e.background=I,t.renderer.setRenderTarget(null),t.renderer.clear(),t.ships(),e.background=null):t.render(o.t,ii,vr,Ha,wo,o.sol?1:Pt.smoothstep(ii-Fe(vr),0,1.5),!1,o.sol),n.style.opacity=String(1-Pt.smoothstep(o.spag,.97,1));for(let xe of n.parentNode.querySelectorAll("canvas[data-ready]"))xe!==n&&(xe.style.visibility=o.fall?"hidden":"");Mf(o,i,s),_.ready()&&t.ready()&&St("boot")&&St("boot").remove()}let rt=0,lt=.017,Q=0,at=.95;function Tt(W){let ft=rt?(W-rt)/1e3:0,O=Math.min(.4,ft);rt=W,dt.sync();let ut=!!St("boot")||a.state.panel&&a.state.panel!=="location";ut?(B(),a.poll(),St("boot")&&(rt=0)):wt(O,ft),O=Math.min(.4,ft),Ie(),s.update(o,o.walk?Math.sin(o.yaw)*.4:0),(!ut||r.refresh||St("boot"))&&(V(O),r.refresh=!1),!ut&&!t.slow&&(lt+=.06*(O-lt),W-Q>1600&&(Q=W,at=mt(at+(lt>.025?-.09:lt<.018?.06:0),.48,1),t.quality(at))),requestAnimationFrame(Tt)}function wt(W,ft){let O=N(W),ut=(O.x||O.y||O.z||O.drive||O.brake||O.lift||O.strafe)&&!o.walk&&!o.aboardWalk&&o.view!==3;if(o.auto&&!ut){let xt=o.auto.type==="dive"?1:o.warp;(o.auto.curve||o.auto.legs||o.auto.type==="tour")&&ft>W&&o.sleep((ft-W)*xt),O.crewRate=1/xt,W*=xt}let yt=Math.ceil(W*60),Et=o.walk;for(let xt=0;xt<yt;xt++)o.step(W/yt,O),Et&&!o.walk&&(Et=!1,B(),O={crewRate:O.crewRate});yt&&dt.consume(),o.dead&&a.state.panel!=="end"&&a.show("end")}setInterval(()=>{if(!document.hidden||!rt||St("boot")||a.state.panel&&a.state.panel!=="location")return;let W=performance.now(),ft=Math.min(120,(W-rt)/1e3);for(rt=W;ft>0;){let O=Math.min(.4,ft);ft-=O,wt(O,O)}Ie(),s.update(o,0)},250),document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",W=>{W.preventDefault(),a.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(Tt)}Pw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
