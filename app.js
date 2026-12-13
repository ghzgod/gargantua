(()=>{var vt={version:"5.32",time:1797132291573};var Qf=0,hu=1,Kf=2;var uu=1,Pl=2,hi=3,ki=0,Qe=1,ze=2,Fi=0,Ms=1,Ls=2,du=3,fu=4,Jf=5,Qi=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,rl=204,ol=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,kl=0,Ll=1,Dl=2,ws=3,Fl=4,Ul=5,zl=6,Nl=7,Bl=0,xp=1,yp=2,Ui=0,vp=1,_p=2,bp=3,Mp=4,wp=5,Sp=6,Tp=7,tu="attached",Ap="detached",pu=300,Ds=301,Fs=302,Ol=303,Vl=304,Ho=306,sn=1e3,ji=1001,al=1002,bn=1003,Ep=1004;var Wo=1005;var He=1006,Gl=1007;var ui=1008;var Jn=1009,mu=1010,gu=1011,qr=1012,Hl=1013,rs=1014,Hn=1015,os=1016,Wl=1017,ql=1018,Xr=1020,xu=35902,yu=35899,vu=1021,_u=1022,yn=1023,kr=1026,Yr=1027,di=1028,Xl=1029,Us=1030,Yl=1031;var Zl=1033,qo=33776,Xo=33777,Yo=33778,Zo=33779,$l=35840,jl=35841,Ql=35842,Kl=35843,Jl=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,yc=36495,vc=36283,_c=36284,bc=36285,Mc=36286;var To=2300,ll=2301,il=2302,eu=2400,nu=2401,iu=2402;var Cp=3200,Rp=3201;var wc=0,Ip=1,zi="",Ge="srgb",Ss="srgb-linear",Ao="linear",Te="srgb";var bs=7680;var su=519,Pp=512,kp=513,Lp=514,bu=515,Dp=516,Fp=517,Up=518,zp=519,cl=35044,Mu=35048;var $o="300 es",Qn=2e3,Eo=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,wo=Math.PI/180,Lr=180/Math.PI;function li(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function wu(n,t){return(n%t+t)%t}function _x(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bx(n,t,e){return n!==t?(e-n)/(t-n):0}function So(n,t,e){return(1-e)*n+e*t}function Mx(n,t,e,i){return So(n,t,1-Math.exp(-e*i))}function wx(n,t=1){return t-Math.abs(wu(n,t*2)-t)}function Sx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Tx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ax(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ex(n,t){return n+Math.random()*(t-n)}function Cx(n){return n*(.5-Math.random())}function Rx(n){n!==void 0&&(gf=n);let t=gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ix(n){return n*wo}function Px(n){return n*Lr}function kx(n){return(n&n-1)===0&&n!==0}function Lx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*f,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*f,a*l);break;case"ZYZ":n.set(c*f,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Lt={DEG2RAD:wo,RAD2DEG:Lr,generateUUID:li,clamp:he,euclideanModulo:wu,mapLinear:_x,inverseLerp:bx,lerp:So,damp:Mx,pingpong:wx,smoothstep:Sx,smootherstep:Tx,randInt:Ax,randFloat:Ex,randFloatSpread:Cx,seededRandom:Rx,degToRad:Ix,radToDeg:Px,isPowerOfTwo:kx,ceilPowerOfTwo:Lx,floorPowerOfTwo:Dx,setQuaternionFromProperEuler:Fx,normalize:Se,denormalize:jn},Ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],d=r[o+1],f=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=f,t[e+3]=m;return}if(u!==m||c!==p||l!==d||h!==f){let x=1-a,g=c*p+l*d+h*f+u*m,v=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let _=Math.sqrt(S),w=Math.atan2(_,g*v);x=Math.sin(x*w)/_,a=Math.sin(a*w)/_}let T=a*v;if(c=c*x+p*T,l=l*x+d*T,h=h*x+f*T,u=u*x+m*T,x===1-a){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+h*u+c*d-l*p,t[e+1]=c*f+h*p+l*u-a*d,t[e+2]=l*f+h*d+a*p-c*u,t[e+3]=h*f-a*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),p=c(i/2),d=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"YZX":this._x=p*h*u+l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u-p*d*f;break;case"XZY":this._x=p*h*u-l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new V,xf=new re,Jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],d=i[5],f=i[8],m=s[0],x=s[3],g=s[6],v=s[1],S=s[4],T=s[7],_=s[2],w=s[5],y=s[8];return r[0]=o*m+a*v+c*_,r[3]=o*x+a*S+c*w,r[6]=o*g+a*T+c*y,r[1]=l*m+h*v+u*_,r[4]=l*x+h*S+u*w,r[7]=l*g+h*T+u*y,r[2]=p*m+d*v+f*_,r[5]=p*x+d*S+f*w,r[8]=p*g+d*T+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,d=l*r-o*c,f=e*u+i*p+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=u*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new Jt;function Su(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=Dr("canvas");return n.style.display="block",n}var yf={};function Fr(n){n in yf||(yf[n]=!0,console.warn(n))}function Bp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var vf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:vf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:vf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var _e=Ux();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Dr("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zx=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nx=0,Ch=new V,hn=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=He,o=ui,a=yn,c=Jn,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=li(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=pu;hn.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],f=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-m)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+m)<.1&&Math.abs(f+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,T=(d+1)/2,_=(g+1)/2,w=(h+p)/4,y=(u+m)/4,E=(f+x)/4;return S>T&&S>_?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=y/i):T>_?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=w/s,r=E/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=y/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((x-f)*(x-f)+(u-m)*(u-m)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(x-f)/v,this.y=(u-m)/v,this.z=(p-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Co=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),ka.subVectors(this.max,fo),pr.subVectors(t.a,fo),mr.subVectors(t.b,fo),gr.subVectors(t.c,fo),Wi.subVectors(mr,pr),qi.subVectors(gr,mr),xs.subVectors(pr,gr);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-xs.z,xs.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,xs.z,0,-xs.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-xs.y,xs.x,0];return!Rh(e,pr,mr,gr,ka)||(e=[1,0,0,0,1,0,0,0,1],!Rh(e,pr,mr,gr,ka))?!1:(La.crossVectors(Wi,qi),e=[La.x,La.y,La.z],Rh(e,pr,mr,gr,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new V,new V,new V,new V,new V,new V,new V,new V],Yn=new V,Pa=new Rn,pr=new V,mr=new V,gr=new V,Wi=new V,qi=new V,xs=new V,fo=new V,ka=new V,La=new V,ys=new V;function Rh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ys.fromArray(n,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bx=new Rn,po=new V,Ih=new V,In=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Ih)),this.expandByPoint(po.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ai=new V,Ph=new V,Da=new V,Xi=new V,kh=new V,Fa=new V,Lh=new V,Ts=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ph.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Da),a=Xi.dot(this.direction),c=-Xi.dot(Da),l=Xi.lengthSq(),h=Math.abs(1-o*o),u,p,d,f;if(h>0)if(u=o*c-a,p=o*a-c,f=r*h,u>=0)if(p>=-f)if(p<=f){let m=1/h;u*=m,p*=m,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=f?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(Da,p),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){kh.subVectors(e,t),Fa.subVectors(i,t),Lh.crossVectors(kh,Fa);let o=this.direction.dot(Lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);let c=a*this.direction.dot(Fa.crossVectors(Xi,Fa));if(c<0)return null;let l=a*this.direction.dot(kh.cross(Xi));if(l<0||c+l>o)return null;let h=-a*Xi.dot(Lh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x)}set(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,f=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+f*l,e[5]=p-m*l,e[9]=-a*c,e[2]=m-p*l,e[6]=f+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*u,f=l*h,m=l*u;e[0]=p+m*a,e[4]=f*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-f,e[6]=m+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*u,f=l*h,m=l*u;e[0]=p-m*a,e[4]=-o*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*u,f=a*h,m=a*u;e[0]=c*h,e[4]=f*l-d,e[8]=p*l+m,e[1]=c*u,e[5]=m*l+p,e[9]=d*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=m-p*u,e[8]=f*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+f,e[10]=p-m*u}else if(t.order==="XZY"){let p=o*c,d=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+m,e[5]=o*h,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*h,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ox,t,Vx)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Yi.crossVectors(i,En),Yi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Yi.crossVectors(i,En)),Yi.normalize(),Ua.crossVectors(En,Yi),s[0]=Yi.x,s[4]=Ua.x,s[8]=En.x,s[1]=Yi.y,s[5]=Ua.y,s[9]=En.y,s[2]=Yi.z,s[6]=Ua.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],d=i[13],f=i[2],m=i[6],x=i[10],g=i[14],v=i[3],S=i[7],T=i[11],_=i[15],w=s[0],y=s[4],E=s[8],A=s[12],b=s[1],M=s[5],C=s[9],P=s[13],k=s[2],z=s[6],D=s[10],R=s[14],U=s[3],H=s[7],N=s[11],j=s[15];return r[0]=o*w+a*b+c*k+l*U,r[4]=o*y+a*M+c*z+l*H,r[8]=o*E+a*C+c*D+l*N,r[12]=o*A+a*P+c*R+l*j,r[1]=h*w+u*b+p*k+d*U,r[5]=h*y+u*M+p*z+d*H,r[9]=h*E+u*C+p*D+d*N,r[13]=h*A+u*P+p*R+d*j,r[2]=f*w+m*b+x*k+g*U,r[6]=f*y+m*M+x*z+g*H,r[10]=f*E+m*C+x*D+g*N,r[14]=f*A+m*P+x*R+g*j,r[3]=v*w+S*b+T*k+_*U,r[7]=v*y+S*M+T*z+_*H,r[11]=v*E+S*C+T*D+_*N,r[15]=v*A+S*P+T*R+_*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],f=t[3],m=t[7],x=t[11],g=t[15];return f*(+r*c*u-s*l*u-r*a*p+i*l*p+s*a*d-i*c*d)+m*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+x*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+g*(-s*a*h-e*c*u+e*a*p+s*o*u-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],f=t[12],m=t[13],x=t[14],g=t[15],v=u*x*l-m*p*l+m*c*d-a*x*d-u*c*g+a*p*g,S=f*p*l-h*x*l-f*c*d+o*x*d+h*c*g-o*p*g,T=h*m*l-f*u*l+f*a*d-o*m*d-h*a*g+o*u*g,_=f*u*c-h*m*c-f*a*p+o*m*p+h*a*x-o*u*x,w=e*v+i*S+s*T+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/w;return t[0]=v*y,t[1]=(m*p*r-u*x*r-m*s*d+i*x*d+u*s*g-i*p*g)*y,t[2]=(a*x*r-m*c*r+m*s*l-i*x*l-a*s*g+i*c*g)*y,t[3]=(u*c*r-a*p*r-u*s*l+i*p*l+a*s*d-i*c*d)*y,t[4]=S*y,t[5]=(h*x*r-f*p*r+f*s*d-e*x*d-h*s*g+e*p*g)*y,t[6]=(f*c*r-o*x*r-f*s*l+e*x*l+o*s*g-e*c*g)*y,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*y,t[8]=T*y,t[9]=(f*u*r-h*m*r-f*i*d+e*m*d+h*i*g-e*u*g)*y,t[10]=(o*m*r-f*a*r+f*i*l-e*m*l-o*i*g+e*a*g)*y,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*y,t[12]=_*y,t[13]=(h*m*s-f*u*s+f*i*p-e*m*p-h*i*x+e*u*x)*y,t[14]=(f*a*s-o*m*s-f*i*c+e*m*c+o*i*x-e*a*x)*y,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*p+e*a*p)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,d=r*h,f=r*u,m=o*h,x=o*u,g=a*u,v=c*l,S=c*h,T=c*u,_=i.x,w=i.y,y=i.z;return s[0]=(1-(m+g))*_,s[1]=(d+T)*_,s[2]=(f-S)*_,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(p+g))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(f+S)*y,s[9]=(x-v)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,h=1/o,u=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(c)f=r/(o-r),m=o*r/(o-r);else if(a===Qn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Eo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),f,m;if(c)f=1/(o-r),m=o/(o-r);else if(a===Qn)f=-2/(o-r),m=-(o+r)/(o-r);else if(a===Eo)f=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new V,Zn=new Vt,Ox=new V(0,0,0),Vx=new V(1,1,1),Yi=new V,Ua=new V,En=new V,bf=new Vt,Mf=new re,ae=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ae.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gx=0,wf=new V,yr=new re,Ei=new Vt,za=new V,mo=new V,Hx=new V,Wx=new re,Sf=new V(1,0,0),Tf=new V(0,1,0),Af=new V(0,0,1),Ef={type:"added"},qx={type:"removed"},vr={type:"childadded",child:null},Dh={type:"childremoved",child:null},qe=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new ae,i=new re,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Jt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return wf.copy(t).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?za.copy(t):za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(mo,za,this.up):Ei.lookAt(za,mo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ei),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qx),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qe.DEFAULT_UP=new V(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new V,Ci=new V,Fh=new V,Ri=new V,_r=new V,br=new V,Cf=new V,Uh=new V,zh=new V,Nh=new V,Bh=new pe,Oh=new pe,Vh=new pe,Ii=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Ci.subVectors(i,e),Fh.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ci),c=$n.dot(Fh),l=Ci.dot(Ci),h=Ci.dot(Fh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(l*c-a*h)*p,f=(o*h-a*c)*p;return r.set(1-d-f,f,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Bh.setScalar(0),Oh.setScalar(0),Vh.setScalar(0),Bh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(Vh,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Ci.subVectors(t,e),$n.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),$n.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,i),br.subVectors(r,i),Uh.subVectors(t,i);let c=_r.dot(Uh),l=br.dot(Uh);if(c<=0&&l<=0)return e.copy(i);zh.subVectors(t,s);let h=_r.dot(zh),u=br.dot(zh);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(_r,o);Nh.subVectors(t,r);let d=_r.dot(Nh),f=br.dot(Nh);if(f>=0&&d<=f)return e.copy(r);let m=d*l-c*f;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(br,a);let x=h*f-d*u;if(x<=0&&u-h>=0&&d-f>=0)return Cf.subVectors(r,s),a=(u-h)/(u-h+(d-f)),e.copy(s).addScaledVector(Cf,a);let g=1/(x+m+p);return o=m*g,a=p*g,e.copy(i).addScaledVector(_r,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=wu(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gh(o,r,t+1/3),this.g=Gh(o,r,t),this.b=Gh(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=Op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return _e.workingToColorSpace(ln.copy(this),t),Math.round(he(ln.r*255,0,255))*65536+Math.round(he(ln.g*255,0,255))*256+Math.round(he(ln.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ge){_e.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Na);let i=So(Zi.h,Na.h,e),s=So(Zi.s,Na.s,e),r=So(Zi.l,Na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Yt;Yt.NAMES=Op;var Xx=0,Kn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Ms,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ae,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new V,Ba=new Ht,Yx=0,ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}};var As=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ro=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zx=0,On=new Vt,Hh=new qe,Mr=new V,Cn=new Rn,go=new Rn,nn=new V,Me=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?Ro:As)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Cn.min,go.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,go.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(go.min),Cn.expandByPoint(go.max))}Cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(t,l),nn.add(Mr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new V,c[E]=new V;let l=new V,h=new V,u=new V,p=new Ht,d=new Ht,f=new Ht,m=new V,x=new V;function g(E,A,b){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,b),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(p),f.sub(p);let M=1/(d.x*f.y-f.x*d.y);isFinite(M)&&(m.copy(h).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(M),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(M),a[E].add(m),a[A].add(m),a[b].add(m),c[E].add(x),c[A].add(x),c[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,A=v.length;E<A;++E){let b=v[E],M=b.start,C=b.count;for(let P=M,k=M+C;P<k;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new V,T=new V,_=new V,w=new V;function y(E){_.fromBufferAttribute(s,E),w.copy(_);let A=a[E];S.copy(A),S.sub(_.multiplyScalar(_.dot(A))).normalize(),T.crossVectors(w,A);let M=T.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,M)}for(let E=0,A=v.length;E<A;++E){let b=v[E],M=b.start,C=b.count;for(let P=M,k=M+C;P<k;P+=3)y(t.getX(P+0)),y(t.getX(P+1)),y(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let p=0,d=t.count;p<d;p+=3){let f=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),a.add(h),c.add(h),l.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),d=0,f=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let g=0;g<h;g++)p[f++]=l[d++]}return new ke(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rf=new Vt,vs=new Ts,Oa=new In,If=new V,Va=new V,Ga=new V,Ha=new V,Wh=new V,Wa=new V,Pf=new V,qa=new V,ee=class extends qe{constructor(t=new Me,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Wh.fromBufferAttribute(u,t),o?Wa.addScaledVector(Wh,h):Wa.addScaledVector(Wh.sub(e),h))}e.add(Wa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Oa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Oa,If)===null||vs.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Rf.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=p.length;f<m;f++){let x=p[f],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let T=v,_=S;T<_;T+=3){let w=a.getX(T),y=a.getX(T+1),E=a.getX(T+2);s=Xa(this,g,t,i,l,h,u,w,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=f,g=m;x<g;x+=3){let v=a.getX(x),S=a.getX(x+1),T=a.getX(x+2);s=Xa(this,o,t,i,l,h,u,v,S,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,m=p.length;f<m;f++){let x=p[f],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let T=v,_=S;T<_;T+=3){let w=T,y=T+1,E=T+2;s=Xa(this,g,t,i,l,h,u,w,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=f,g=m;x<g;x+=3){let v=x,S=x+1,T=x+2;s=Xa(this,o,t,i,l,h,u,v,S,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function $x(n,t,e,i,s,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:n}}function Xa(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Va),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Ha);let h=$x(n,t,e,i,Va,Ga,Ha,Pf);if(h){let u=new V;Ii.getBarycoord(Pf,Va,Ga,Ha,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,u,new Ht)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new Ht)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new V,materialIndex:0};Ii.getNormal(Va,Ga,Ha,p.normal),h.face=p,h.barycoord=u}return h}var un=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,d=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function f(m,x,g,v,S,T,_,w,y,E,A){let b=T/y,M=_/E,C=T/2,P=_/2,k=w/2,z=y+1,D=E+1,R=0,U=0,H=new V;for(let N=0;N<D;N++){let j=N*M-P;for(let ft=0;ft<z;ft++){let Pt=ft*b-C;H[m]=Pt*v,H[x]=j*S,H[g]=k,l.push(H.x,H.y,H.z),H[m]=0,H[x]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(ft/y),u.push(1-N/E),R+=1}}for(let N=0;N<E;N++)for(let j=0;j<y;j++){let ft=p+j+z*N,Pt=p+j+z*(N+1),Wt=p+(j+1)+z*(N+1),st=p+(j+1)+z*N;c.push(ft,Pt,st),c.push(Pt,Wt,st),U+=6}a.addGroup(d,U,A),d+=U,p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function jx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Vp={clone:zs,merge:pn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Io=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new V,kf=new Ht,Lf=new Ht,rn=class extends Io{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,kf,Lf),e.subVectors(Lf,kf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wr=-90,Sr=1,fl=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(wr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new rn(wr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new rn(wr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new rn(wr,Sr,t,e);a.layers=this.layers,this.add(a);let c=new rn(wr,Sr,t,e);c.layers=this.layers,this.add(c);let l=new rn(wr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Po=class extends hn{constructor(t=[],e=Ds,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Fi});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=He),new fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},cn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&p>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Es=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ae,this.environmentIntensity=1,this.environmentRotation=new ae,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new V,Ki=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Br=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,xo=new V,Ar=new V,Er=new V,Cr=new Ht,yo=new Ht,Gp=new Vt,Ya=new V,vo=new V,Za=new V,Df=new Ht,qh=new Ht,Ff=new Ht,ko=class extends qe{constructor(t=new Br){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cs(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Ki(i,3,0,!1)),Tr.setAttribute("uv",new Ki(i,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new Ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;$a(Ya.set(-.5,-.5,0),Er,o,Ar,s,r),$a(vo.set(.5,-.5,0),Er,o,Ar,s,r),$a(Za.set(.5,.5,0),Er,o,Ar,s,r),Df.set(0,0),qh.set(1,0),Ff.set(1,1);let a=t.ray.intersectTriangle(Ya,vo,Za,!1,xo);if(a===null&&($a(vo.set(-.5,.5,0),Er,o,Ar,s,r),qh.set(0,1),a=t.ray.intersectTriangle(Ya,Za,vo,!1,xo),a===null))return;let c=t.ray.origin.distanceTo(xo);c<t.near||c>t.far||e.push({distance:c,point:xo.clone(),uv:Ii.getInterpolation(xo,Ya,vo,Za,Df,qh,Ff,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $a(n,t,e,i,s,r){Cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(yo.x=r*Cr.x-s*Cr.y,yo.y=s*Cr.x+r*Cr.y):yo.copy(Cr),n.copy(t),n.x+=yo.x,n.y+=yo.y,n.applyMatrix4(Gp)}var Uf=new V,zf=new pe,Nf=new pe,t1=new V,Bf=new Vt,ja=new V,Xh=new In,Of=new Vt,Yh=new Ts,Lo=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tu,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ja),this.boundingSphere.expandByPoint(ja)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),t.ray.intersectsSphere(Xh)!==!1&&(Of.copy(s).invert(),Yh.copy(t.ray).applyMatrix4(Of),!(this.boundingBox!==null&&Yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;zf.fromBufferAttribute(s.attributes.skinIndex,t),Nf.fromBufferAttribute(s.attributes.skinWeight,t),Uf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=zf.getComponent(r);Bf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(t1.copy(Uf).applyMatrix4(Bf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Or=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},dn=class extends hn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=bn,h=bn,u,p){super(null,o,a,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vf=new Vt,e1=new Vt,Do=class n{constructor(t=[],e=[]){this.uuid=li(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Vt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:e1;Vf.multiplyMatrices(a,e[r]),Vf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new dn(e,t,t,yn,Hn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Vr=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Vt,Gf=new Vt,Qa=[],Hf=new Rn,n1=new Vt,_o=new ee,bo=new In,Rs=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),Hf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),bo.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Gf.multiplyMatrices(i,Rr),_o.matrixWorld=Gf,_o.raycast(t,Qa);for(let o=0,a=Qa.length;o<a;o++){let c=Qa[o];c.instanceId=r,c.object=this,e.push(c)}Qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(s*this.count),s,this.count,di,Hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zh=new V,i1=new V,s1=new Jt,ai=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Zh.subVectors(i,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s1.getNormalMatrix(t),s=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new In,r1=new Ht(.5,.5),Ka=new V,Gr=class{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],f=r[8],m=r[9],x=r[10],g=r[11],v=r[12],S=r[13],T=r[14],_=r[15];if(s[0].setComponents(l-o,d-h,g-f,_-v).normalize(),s[1].setComponents(l+o,d+h,g+f,_+v).normalize(),s[2].setComponents(l+a,d+u,g+m,_+S).normalize(),s[3].setComponents(l-a,d-u,g-m,_-S).normalize(),i)s[4].setComponents(c,p,x,T).normalize(),s[5].setComponents(l-c,d-p,g-x,_-T).normalize();else if(s[4].setComponents(l-c,d-p,g-x,_-T).normalize(),e===Qn)s[5].setComponents(l+c,d+p,g+x,_+T).normalize();else if(e===Eo)s[5].setComponents(c,p,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=r1.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ml=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wf=new Vt,ru=new Ts,Ja=new In,tl=new V,Ji=class extends qe{constructor(t=new Me,e=new ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;Wf.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let f=p,m=d;f<m;f++){let x=l.getX(f);tl.fromBufferAttribute(u,x),qf(tl,x,c,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=p,m=d;f<m;f++)tl.fromBufferAttribute(u,f),qf(tl,f,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qf(n,t,e,i,s,r,o){let a=ru.distanceSqToPoint(n);if(a<e){let c=new V;ru.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gn=class extends hn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends hn{constructor(t,e,i=rs,s,r,o,a=bn,c=bn,l,h=kr,u=1){if(h!==kr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uo=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ts=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],f=0,m=[],x=i/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(d,2));function v(){let T=new V,_=new V,w=0,y=(e-t)/i;for(let E=0;E<=r;E++){let A=[],b=E/r,M=b*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,k=P*c+a,z=Math.sin(k),D=Math.cos(k);_.x=M*z,_.y=-b*i+x,_.z=M*D,u.push(_.x,_.y,_.z),T.set(z,y,D).normalize(),p.push(T.x,T.y,T.z),d.push(P,1-b),A.push(f++)}m.push(A)}for(let E=0;E<s;E++)for(let A=0;A<r;A++){let b=m[A][E],M=m[A+1][E],C=m[A+1][E+1],P=m[A][E+1];(t>0||A!==0)&&(h.push(b,M,P),w+=3),(e>0||A!==r-1)&&(h.push(M,C,P),w+=3)}l.addGroup(g,w,0),g+=w}function S(T){let _=f,w=new Ht,y=new V,E=0,A=T===!0?t:e,b=T===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,x*b,0),p.push(0,b,0),d.push(.5,.5),f++;let M=f;for(let C=0;C<=s;C++){let k=C/s*c+a,z=Math.cos(k),D=Math.sin(k);y.x=A*D,y.y=x*b,y.z=A*z,u.push(y.x,y.y,y.z),p.push(0,b,0),w.x=z*.5+.5,w.y=D*.5*b+.5,d.push(w.x,w.y),f++}for(let C=0;C<s;C++){let P=_+C,k=M+C;T===!0?h.push(k,k+1,P):h.push(k+1,k,P),E+=3}l.addGroup(g,E,T===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new V,T=new V,_=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],T),d(e[w+2],_),c(S,T,_,v)}function c(v,S,T,_){let w=_+1,y=[];for(let E=0;E<=w;E++){y[E]=[];let A=v.clone().lerp(T,E/w),b=S.clone().lerp(T,E/w),M=w-E;for(let C=0;C<=M;C++)C===0&&E===w?y[E][C]=A:y[E][C]=A.clone().lerp(b,C/M)}for(let E=0;E<w;E++)for(let A=0;A<2*(w-E)-1;A++){let b=Math.floor(A/2);A%2===0?(p(y[E][b+1]),p(y[E+1][b]),p(y[E][b])):(p(y[E][b+1]),p(y[E+1][b+1]),p(y[E+1][b]))}}function l(v){let S=new V;for(let T=0;T<r.length;T+=3)S.x=r[T+0],S.y=r[T+1],S.z=r[T+2],S.normalize().multiplyScalar(v),r[T+0]=S.x,r[T+1]=S.y,r[T+2]=S.z}function h(){let v=new V;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let T=x(v)/2/Math.PI+.5,_=g(v)/Math.PI+.5;o.push(T,1-_)}f(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],T=o[v+2],_=o[v+4],w=Math.max(S,T,_),y=Math.min(S,T,_);w>.9&&y<.1&&(S<.2&&(o[v+0]+=1),T<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function d(v,S){let T=v*3;S.x=t[T+0],S.y=t[T+1],S.z=t[T+2]}function f(){let v=new V,S=new V,T=new V,_=new V,w=new Ht,y=new Ht,E=new Ht;for(let A=0,b=0;A<r.length;A+=9,b+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),T.set(r[A+6],r[A+7],r[A+8]),w.set(o[b+0],o[b+1]),y.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),_.copy(v).add(S).add(T).divideScalar(3);let M=x(_);m(w,b+0,v,M),m(y,b+2,S,M),m(E,b+4,T,M)}}function m(v,S,T,_){_<0&&v.x===1&&(o[S]=v.x-1),T.x===0&&T.z===0&&(o[S]=_/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},zo=class n extends gl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,c=new Vt;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Au(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var el=new V,$h=new Au,jh=new Au,Qh=new Au,Is=class extends xl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),l=el);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(h),d);m<1e-4&&(m=1),f<1e-4&&(f=m),x<1e-4&&(x=m),$h.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,f,m,x),jh.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,f,m,x),Qh.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,f,m,x)}else this.curveType==="catmullrom"&&($h.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),jh.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Qh.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set($h.calc(c),jh.calc(c),Qh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var fn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,d=[],f=[],m=[],x=[];for(let g=0;g<h;g++){let v=g*p-o;for(let S=0;S<l;S++){let T=S*u-r;f.push(T,-v,0),m.push(0,0,1),x.push(S/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+l*g,T=v+l*(g+1),_=v+1+l*(g+1),w=v+1+l*g;d.push(S,T,w),d.push(T,_,w)}this.setIndex(d),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,p=(e-t)/s,d=new V,f=new Ht;for(let m=0;m<=s;m++){for(let x=0;x<=i;x++){let g=r+x/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,h.push(f.x,f.y)}u+=p}for(let m=0;m<s;m++){let x=m*(i+1);for(let g=0;g<i;g++){let v=g+x,S=v,T=v+i+1,_=v+i+2,w=v+1;a.push(S,T,w),a.push(T,_,w)}}this.setIndex(a),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,p=new V,d=[],f=[],m=[],x=[];for(let g=0;g<=i;g++){let v=[],S=g/i,T=0;g===0&&o===0?T=.5/e:g===i&&c===Math.PI&&(T=-.5/e);for(let _=0;_<=e;_++){let w=_/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+S*a),f.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),x.push(w+T,1-S),v.push(l++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let S=h[g][v+1],T=h[g][v],_=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(S,T,w),(g!==i-1||c<Math.PI)&&d.push(T,_,w)}this.setIndex(d),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bo=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,p=new V;for(let d=0;d<=i;d++)for(let f=0;f<=s;f++){let m=f/s*r,x=d/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let f=1;f<=s;f++){let m=(s+1)*d+f-1,x=(s+1)*(d-1)+f-1,g=(s+1)*(d-1)+f,v=(s+1)*d+f;o.push(m,x,v),o.push(x,g,v)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wn=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ae,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends Kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ae,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yl=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function o1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-i;break;case iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,c=2*i-e;break;case iu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-e)/(s-e),m=f*f,x=m*f,g=-p*x+2*p*m-p*f,v=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*f+1,S=(-1-d)*x+(1.5+d)*m+.5*f,T=d*x-d*m;for(let _=0;_!==a;++_)r[_]=g*o[h+_]+v*o[l+_]+S*o[c+_]+T*o[u+_];return r}},bl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},Ml=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nl(e,this.TimeBufferType),this.values=nl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:nl(t.times,Array),values:nl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&o1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,p=u-i,d=u+i;for(let f=0;f!==i;++f){let m=e[u+f];if(m!==e[p+f]||m!==e[d+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=ll;var es=class extends Pn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=To;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="color";var Sl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="number";var Tl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)re.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oo=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Pn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=To;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var sl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},El=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new El,Hr=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new WeakMap,Cl=class extends Hr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=sl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Dr("img");function c(){h(),e&&e(this);let u=Ir.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),sl.remove(`image:${t}`);let p=Ir.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onError&&f.onError(u)}Ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var ci=class extends Hr{constructor(t){super(t)}load(t,e,i,s){let r=new hn,o=new Cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Wr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ks=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kh=new Vt,Xf=new V,Yf=new V,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zf=new Vt,Mo=new V,Jh=new V,ou=class extends Rl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mo),Jh.copy(i.position),Jh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Jh),i.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Zf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf,i.coordinateSystem,i.reversedDepth)}},is=class extends Wr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vo=class extends Io{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends Rl{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Il=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eu="\\[\\]\\.:\\/",a1=new RegExp("["+Eu+"]","g"),Cu="[^"+Eu+"]",l1="[^"+Eu.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",Cu),h1=/(WCOD+)?/.source.replace("WCOD",l1),u1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),d1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),f1=new RegExp("^"+c1+h1+u1+d1+"$"),p1=["material","materials","bones","map"],lu=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(t){let e=f1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=lu;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vw=new Float32Array(1);var $f=new Vt,Go=class{constructor(t,e,i=0,s=1/0){this.ray=new Ts(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(t,e=!0,i=[]){return cu(t,this,i,e),i.sort(jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,i,e);return i.sort(jf),i}};function jf(n,t){return n.distance-t.distance}function cu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)cu(r[o],t,e,!0)}}function Ru(n,t,e,i){let s=m1(i);switch(e){case vu:return n*t;case di:return n*t/s.components*s.byteLength;case Xl:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case Yl:return n*t*2/s.components*s.byteLength;case _u:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Zl:return n*t*4/s.components*s.byteLength;case qo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case $l:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case Jl:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m1(n){switch(n){case Jn:case mu:return{byteLength:1,components:1};case qr:case gu:case os:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case rs:case Hl:case Hn:return{byteLength:4,components:1};case xu:case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,f)=>d.start-f.start);let p=0;for(let d=1;d<u.length;d++){let f=u[p],m=u[d];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,f=u.length;d<f;d++){let m=u[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,C1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W1=`#define PI 3.141592653589793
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
} // validated`,q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",K1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dy=`uniform bool receiveShadow;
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
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yy=`PhysicalMaterial material;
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
#endif`,vy=`struct PhysicalMaterial {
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
}`,_y=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rv=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,Yv=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:b1,alphahash_pars_fragment:M1,alphamap_fragment:w1,alphamap_pars_fragment:S1,alphatest_fragment:T1,alphatest_pars_fragment:A1,aomap_fragment:E1,aomap_pars_fragment:C1,batching_pars_vertex:R1,batching_vertex:I1,begin_vertex:P1,beginnormal_vertex:k1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:F1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:N1,clipping_planes_vertex:B1,color_fragment:O1,color_pars_fragment:V1,color_pars_vertex:G1,color_vertex:H1,common:W1,cube_uv_reflection_fragment:q1,defaultnormal_vertex:X1,displacementmap_pars_vertex:Y1,displacementmap_vertex:Z1,emissivemap_fragment:$1,emissivemap_pars_fragment:j1,colorspace_fragment:Q1,colorspace_pars_fragment:K1,envmap_fragment:J1,envmap_common_pars_fragment:ty,envmap_pars_fragment:ey,envmap_pars_vertex:ny,envmap_physical_pars_fragment:fy,envmap_vertex:iy,fog_vertex:sy,fog_pars_vertex:ry,fog_fragment:oy,fog_pars_fragment:ay,gradientmap_pars_fragment:ly,lightmap_pars_fragment:cy,lights_lambert_fragment:hy,lights_lambert_pars_fragment:uy,lights_pars_begin:dy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:xy,lights_physical_fragment:yy,lights_physical_pars_fragment:vy,lights_fragment_begin:_y,lights_fragment_maps:by,lights_fragment_end:My,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ay,map_fragment:Ey,map_pars_fragment:Cy,map_particle_fragment:Ry,map_particle_pars_fragment:Iy,metalnessmap_fragment:Py,metalnessmap_pars_fragment:ky,morphinstance_vertex:Ly,morphcolor_vertex:Dy,morphnormal_vertex:Fy,morphtarget_pars_vertex:Uy,morphtarget_vertex:zy,normal_fragment_begin:Ny,normal_fragment_maps:By,normal_pars_fragment:Oy,normal_pars_vertex:Vy,normal_vertex:Gy,normalmap_pars_fragment:Hy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:qy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:Yy,opaque_fragment:Zy,packing:$y,premultiplied_alpha_fragment:jy,project_vertex:Qy,dithering_fragment:Ky,dithering_pars_fragment:Jy,roughnessmap_fragment:tv,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:ov,skinning_pars_vertex:av,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:dv,tonemapping_pars_fragment:fv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:yv,worldpos_vertex:vv,background_vert:_v,background_frag:bv,backgroundCube_vert:Mv,backgroundCube_frag:wv,cube_vert:Sv,cube_frag:Tv,depth_vert:Av,depth_frag:Ev,distanceRGBA_vert:Cv,distanceRGBA_frag:Rv,equirect_vert:Iv,equirect_frag:Pv,linedashed_vert:kv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Fv,meshlambert_vert:Uv,meshlambert_frag:zv,meshmatcap_vert:Nv,meshmatcap_frag:Bv,meshnormal_vert:Ov,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Hv,meshphysical_vert:Wv,meshphysical_frag:qv,meshtoon_vert:Xv,meshtoon_frag:Yv,points_vert:Zv,points_frag:$v,shadow_vert:jv,shadow_frag:Qv,sprite_vert:Kv,sprite_frag:Jv},Tt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},fi={basic:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:pn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:pn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:pn([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:pn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:pn([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:pn([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:pn([Tt.common,Tt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:pn([Tt.lights,Tt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};fi.physical={uniforms:pn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Sc={r:0,b:0,g:0},Ns=new ae,t_=new Vt;function e_(n,t,e,i,s,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,u=null,p=0,d=null;function f(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function m(S){let T=!1,_=f(S);_===null?g(a,c):_&&_.isColor&&(g(_,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,T){let _=f(T);_&&(_.isCubeTexture||_.mapping===Ho)?(h===void 0&&(h=new ee(new un(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:zs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(T.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Ns)),h.material.toneMapped=_e.getTransfer(_.colorSpace)!==Te,(u!==_||p!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ee(new fn(2,2),new Re({name:"BackgroundMaterial",uniforms:zs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,T){S.getRGB(Sc,Tu(n)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,T,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),c=T,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:m,addToRenderList:x,dispose:v}}function n_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(b,M,C,P,k){let z=!1,D=u(P,C,M);r!==D&&(r=D,l(r.object)),z=d(b,P,C,k),z&&f(b,P,C,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,T(b,M,C,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,M,C){let P=C.wireframe===!0,k=i[b.id];k===void 0&&(k={},i[b.id]=k);let z=k[M.id];z===void 0&&(z={},k[M.id]=z);let D=z[P];return D===void 0&&(D=p(c()),z[P]=D),D}function p(b){let M=[],C=[],P=[];for(let k=0;k<e;k++)M[k]=0,C[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:P,object:b,attributes:{},index:null}}function d(b,M,C,P){let k=r.attributes,z=M.attributes,D=0,R=C.getAttributes();for(let U in R)if(R[U].location>=0){let N=k[U],j=z[U];if(j===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),N===void 0||N.attribute!==j||j&&N.data!==j.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function f(b,M,C,P){let k={},z=M.attributes,D=0,R=C.getAttributes();for(let U in R)if(R[U].location>=0){let N=z[U];N===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(N=b.instanceColor));let j={};j.attribute=N,N&&N.data&&(j.data=N.data),k[U]=j,D++}r.attributes=k,r.attributesNum=D,r.index=P}function m(){let b=r.newAttributes;for(let M=0,C=b.length;M<C;M++)b[M]=0}function x(b){g(b,0)}function g(b,M){let C=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;C[b]=1,P[b]===0&&(n.enableVertexAttribArray(b),P[b]=1),k[b]!==M&&(n.vertexAttribDivisor(b,M),k[b]=M)}function v(){let b=r.newAttributes,M=r.enabledAttributes;for(let C=0,P=M.length;C<P;C++)M[C]!==b[C]&&(n.disableVertexAttribArray(C),M[C]=0)}function S(b,M,C,P,k,z,D){D===!0?n.vertexAttribIPointer(b,M,C,k,z):n.vertexAttribPointer(b,M,C,P,k,z)}function T(b,M,C,P){m();let k=P.attributes,z=C.getAttributes(),D=M.defaultAttributeValues;for(let R in z){let U=z[R];if(U.location>=0){let H=k[R];if(H===void 0&&(R==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),R==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let N=H.normalized,j=H.itemSize,ft=t.get(H);if(ft===void 0)continue;let Pt=ft.buffer,Wt=ft.type,st=ft.bytesPerElement,W=Wt===n.INT||Wt===n.UNSIGNED_INT||H.gpuType===Hl;if(H.isInterleavedBufferAttribute){let $=H.data,nt=$.stride,pt=H.offset;if($.isInstancedInterleavedBuffer){for(let xt=0;xt<U.locationSize;xt++)g(U.location+xt,$.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<U.locationSize;xt++)x(U.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let xt=0;xt<U.locationSize;xt++)S(U.location+xt,j/U.locationSize,Wt,N,nt*st,(pt+j/U.locationSize*xt)*st,W)}else{if(H.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)g(U.location+$,H.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<U.locationSize;$++)x(U.location+$);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let $=0;$<U.locationSize;$++)S(U.location+$,j/U.locationSize,Wt,N,j*st,j/U.locationSize*$*st,W)}}else if(D!==void 0){let N=D[R];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(U.location,N);break;case 3:n.vertexAttrib3fv(U.location,N);break;case 4:n.vertexAttrib4fv(U.location,N);break;default:n.vertexAttrib1fv(U.location,N)}}}}v()}function _(){E();for(let b in i){let M=i[b];for(let C in M){let P=M[C];for(let k in P)h(P[k].object),delete P[k];delete M[C]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let M=i[b.id];for(let C in M){let P=M[C];for(let k in P)h(P[k].object),delete P[k];delete M[C]}delete i[b.id]}function y(b){for(let M in i){let C=i[M];if(C[b.id]===void 0)continue;let P=C[b.id];for(let k in P)h(P[k].object),delete P[k];delete C[b.id]}}function E(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:x,disableUnusedAttributes:v}}function i_(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];e.update(d,i,1)}function c(l,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<l.length;f++)o(l[f],h[f],p[f]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m]*p[m];e.update(f,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==yn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Jn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Hn&&!E)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:_,maxSamples:w}}function r_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ai,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!s||f===null||f.length===0||r&&!x)r?h(null):l();else{let v=r?0:i,S=v*4,T=g.clippingState||null;c.value=T,T=h(f,p,S,d);for(let _=0;_!==S;++_)T[_]=e[_];g.clippingState=T,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,f){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=c.value,f!==!0||x===null){let g=d+m*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,T=d;S!==m;++S,T+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(x,T),x[T+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function o_(n){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=Ds:a===Vl&&(o.mapping=Fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Vl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $r=4,Wp=[.125,.215,.35,.446,.526,.582],Vs=20,Iu=new Vo,qp=new Yt,Pu=null,ku=0,Lu=0,Du=!1,Os=(1+Math.sqrt(5))/2,Zr=1/Os,Xp=[new V(-Os,Zr,0),new V(Os,Zr,0),new V(-Zr,0,Os),new V(Zr,0,Os),new V(0,Os,-Zr),new V(0,Os,Zr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],a_=new V,Ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=a_}=r;Pu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pu,ku,Lu),this._renderer.xr.enabled=Du,t.scissorTest=!1,Tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:He,minFilter:He,generateMipmaps:!1,type:os,format:yn,colorSpace:Ss,depthBuffer:!1},s=Yp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=c_(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Iu)}_sceneToCubeUV(t,e,i,s,r){let c=new rn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(qp),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let m=new on({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),x=new ee(new un,m),g=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,g=!0):(m.color.copy(qp),g=!0);for(let S=0;S<6;S++){let T=S%3;T===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):T===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let _=this._cubeSize;Tc(s,T*_,S>2?_:0,_,_),u.setRenderTarget(s),g&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Tc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Iu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xp[(s-r-1)%Xp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),m=r/f,x=isFinite(r)?1+Math.floor(h*m):Vs;x>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Vs}`);let g=[],v=0;for(let y=0;y<Vs;++y){let E=y/m,A=Math.exp(-E*E/2);g.push(A),y===0?v+=A:y<x&&(v+=2*A)}for(let y=0;y<g.length;y++)g[y]=g[y]/v;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=f,p.mipInt.value=S-i;let T=this._sizeLods[s],_=3*T*(s>S-$r?s-S+$r:0),w=4*(this._cubeSize-T);Tc(e,_,w,3*T,2*T),c.setRenderTarget(e),c.render(u,Iu)}};function l_(n){let t=[],e=[],i=[],s=n,r=n-$r+1+Wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-$r?c=Wp[o-n+$r-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,f=6,m=3,x=2,g=1,v=new Float32Array(m*f*d),S=new Float32Array(x*f*d),T=new Float32Array(g*f*d);for(let w=0;w<d;w++){let y=w%3*2/3-1,E=w>2?0:-1,A=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];v.set(A,m*f*w),S.set(p,x*f*w);let b=[w,w,w,w,w,w];T.set(b,g*f*w)}let _=new Me;_.setAttribute("position",new ke(v,m)),_.setAttribute("uv",new ke(S,x)),_.setAttribute("faceIndex",new ke(T,g)),t.push(_),s>$r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yp(n,t,e){let i=new Vn(n,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c_(n,t,e){let i=new Float32Array(Vs),s=new V(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zp(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function $p(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function h_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===Vl,h=c===Ds||c===Fs;if(l||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ec(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ec(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function u_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d_(n,t,e,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,f=u.attributes.position,m=0;if(d!==null){let v=d.array;m=d.version;for(let S=0,T=v.length;S<T;S+=3){let _=v[S+0],w=v[S+1],y=v[S+2];p.push(_,w,w,y,y,_)}}else if(f!==void 0){let v=f.array;m=f.version;for(let S=0,T=v.length/3-1;S<T;S+=3){let _=S+0,w=S+1,y=S+2;p.push(_,w,w,y,y,_)}}else return;let x=new(Su(p)?Ro:As)(p,1);x.version=m;let g=r.get(u);g&&t.remove(g),r.set(u,x)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function f_(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function l(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),e.update(d,i,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}function u(p,d,f,m){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)l(p[g]/o,d[g],m[g]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,m,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*m[v];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function p_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,t,e){let i=new WeakMap,s=new pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),f===!0&&(S=2),m===!0&&(S=3);let T=a.attributes.position.count*S,_=1;T>t.maxTextureSize&&(_=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*_*4*u),y=new Co(w,T,_,u);y.type=Hn,y.needsUpdate=!0;let E=S*4;for(let b=0;b<u;b++){let M=x[b],C=g[b],P=v[b],k=T*_*4*b;for(let z=0;z<M.count;z++){let D=z*E;d===!0&&(s.fromBufferAttribute(M,z),w[k+D+0]=s.x,w[k+D+1]=s.y,w[k+D+2]=s.z,w[k+D+3]=0),f===!0&&(s.fromBufferAttribute(C,z),w[k+D+4]=s.x,w[k+D+5]=s.y,w[k+D+6]=s.z,w[k+D+7]=0),m===!0&&(s.fromBufferAttribute(P,z),w[k+D+8]=s.x,w[k+D+9]=s.y,w[k+D+10]=s.z,w[k+D+11]=P.itemSize===4?s.w:1)}}p={count:u,texture:y,size:new Ht(T,_)},i.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function g_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var pm=new hn,jp=new Fo(1,1),mm=new Co,gm=new dl,xm=new Po,Qp=[],Kp=[],Jp=new Float32Array(16),tm=new Float32Array(9),em=new Float32Array(4);function Qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function x_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function b_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;em.set(i),n.uniformMatrix2fv(this.addr,!1,em),Je(e,i)}}function M_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;tm.set(i),n.uniformMatrix3fv(this.addr,!1,tm),Je(e,i)}}function w_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Jp.set(i),n.uniformMatrix4fv(this.addr,!1,Jp),Je(e,i)}}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function C_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jp.compareFunction=bu,r=jp):r=pm,e.setTexture2D(t||r,s)}function L_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gm,s)}function D_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xm,s)}function F_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mm,s)}function U_(n){switch(n){case 5126:return x_;case 35664:return y_;case 35665:return v_;case 35666:return __;case 35674:return b_;case 35675:return M_;case 35676:return w_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return F_}}function z_(n,t){n.uniform1fv(this.addr,t)}function N_(n,t){let e=Qr(t,this.size,2);n.uniform2fv(this.addr,e)}function B_(n,t){let e=Qr(t,this.size,3);n.uniform3fv(this.addr,e)}function O_(n,t){let e=Qr(t,this.size,4);n.uniform4fv(this.addr,e)}function V_(n,t){let e=Qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G_(n,t){let e=Qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function H_(n,t){let e=Qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W_(n,t){n.uniform1iv(this.addr,t)}function q_(n,t){n.uniform2iv(this.addr,t)}function X_(n,t){n.uniform3iv(this.addr,t)}function Y_(n,t){n.uniform4iv(this.addr,t)}function Z_(n,t){n.uniform1uiv(this.addr,t)}function $_(n,t){n.uniform2uiv(this.addr,t)}function j_(n,t){n.uniform3uiv(this.addr,t)}function Q_(n,t){n.uniform4uiv(this.addr,t)}function K_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pm,r[o])}function J_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gm,r[o])}function tb(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xm,r[o])}function eb(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mm,r[o])}function nb(n){switch(n){case 5126:return z_;case 35664:return N_;case 35665:return B_;case 35666:return O_;case 35674:return V_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return $_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}var Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U_(e.type)}},zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function nm(n,t){n.seq.push(t),n.map[t.id]=t}function ib(n,t,e){let i=n.name,s=i.length;for(Fu.lastIndex=0;;){let r=Fu.exec(i),o=Fu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nm(e,l===void 0?new Uu(a,n,t):new zu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Nu(a),nm(e,u)),e=u}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ib(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function im(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sb=37297,rb=0;function ob(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sm=new Jt;function ab(n){_e._getMatrix(sm,_e.workingColorSpace,n);let t=`mat3( ${sm.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ob(n.getShaderSource(t),a)}else return r}function lb(n,t){let e=ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cb(n,t){let e;switch(t){case vp:e="Linear";break;case _p:e="Reinhard";break;case bp:e="Cineon";break;case Mp:e="ACESFilmic";break;case Sp:e="AgX";break;case Tp:e="Neutral";break;case wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new V;function hb(){_e.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function db(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function jo(n){return n!==""}function om(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(n){return n.replace(pb,gb)}var mb=new Map;function gb(n,t){let e=le[t];if(e===void 0){let i=mb.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bu(e)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(n){return n.replace(xb,yb)}function yb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function vb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function _b(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Fs:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Mb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function wb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Sb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vb(e),l=_b(e),h=bb(e),u=Mb(e),p=wb(e),d=ub(e),f=db(r),m=s.createProgram(),x,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jo).join(`
`),g.length>0&&(g+=`
`)):(x=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),g=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?le.tonemapping_pars_fragment:"",e.toneMapping!==Ui?cb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),hb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Bu(o),o=om(o,e),o=am(o,e),a=Bu(a),a=om(a,e),a=am(a,e),o=lm(o),a=lm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===$o?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=v+x+o,T=v+g+a,_=im(s,s.VERTEX_SHADER,S),w=im(s,s.FRAGMENT_SHADER,T);s.attachShader(m,_),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(M){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",z=C.trim(),D=P.trim(),R=k.trim(),U=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,w);else{let N=rm(s,_,"vertex"),j=rm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+z+`
`+N+`
`+j)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||R==="")&&(H=!1);H&&(M.diagnostics={runnable:U,programLog:z,vertexShader:{log:D,prefix:x},fragmentShader:{log:R,prefix:g}})}s.deleteShader(_),s.deleteShader(w),E=new jr(s,m),A=fb(s,m)}let E;this.getUniforms=function(){return E===void 0&&y(this),E};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,sb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var Tb=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vu(t),e.set(t,i)),i}},Vu=class{constructor(t){this.id=Tb++,this.code=t,this.usedTimes=0}};function Ab(n,t,e,i,s,r,o){let a=new zr,c=new Ou,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(A){return l.add(A),A===0?"uv":`uv${A}`}function x(A,b,M,C,P){let k=C.fog,z=P.geometry,D=A.isMeshStandardMaterial?C.environment:null,R=(A.isMeshStandardMaterial?e:t).get(A.envMap||D),U=R&&R.mapping===Ho?R.image.height:null,H=f[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let N=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=N!==void 0?N.length:0,ft=0;z.morphAttributes.position!==void 0&&(ft=1),z.morphAttributes.normal!==void 0&&(ft=2),z.morphAttributes.color!==void 0&&(ft=3);let Pt,Wt,st,W;if(H){let we=fi[H];Pt=we.vertexShader,Wt=we.fragmentShader}else Pt=A.vertexShader,Wt=A.fragmentShader,c.update(A),st=c.getVertexShaderID(A),W=c.getFragmentShaderID(A);let $=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),pt=P.isInstancedMesh===!0,xt=P.isBatchedMesh===!0,mt=!!A.map,Ct=!!A.matcap,B=!!R,Xt=!!A.aoMap,Ut=!!A.lightMap,Ft=!!A.bumpMap,At=!!A.normalMap,te=!!A.displacementMap,Et=!!A.emissiveMap,$t=!!A.metalnessMap,ve=!!A.roughnessMap,ce=A.anisotropy>0,L=A.clearcoat>0,I=A.dispersion>0,q=A.iridescence>0,K=A.sheen>0,rt=A.transmission>0,J=ce&&!!A.anisotropyMap,Rt=L&&!!A.clearcoatMap,O=L&&!!A.clearcoatNormalMap,ot=L&&!!A.clearcoatRoughnessMap,it=q&&!!A.iridescenceMap,Q=q&&!!A.iridescenceThicknessMap,at=K&&!!A.sheenColorMap,wt=K&&!!A.sheenRoughnessMap,_t=!!A.specularMap,lt=!!A.specularColorMap,Mt=!!A.specularIntensityMap,G=rt&&!!A.transmissionMap,ht=rt&&!!A.thicknessMap,gt=!!A.gradientMap,St=!!A.alphaMap,dt=A.alphaTest>0,ut=!!A.alphaHash,Nt=!!A.extensions,ie=Ui;A.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Pe={shaderID:H,shaderType:A.type,shaderName:A.name,vertexShader:Pt,fragmentShader:Wt,defines:A.defines,customVertexShaderID:st,customFragmentShaderID:W,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:xt,batchingColor:xt&&P._colorsTexture!==null,instancing:pt,instancingColor:pt&&P.instanceColor!==null,instancingMorph:pt&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ss,alphaToCoverage:!!A.alphaToCoverage,map:mt,matcap:Ct,envMap:B,envMapMode:B&&R.mapping,envMapCubeUVHeight:U,aoMap:Xt,lightMap:Ut,bumpMap:Ft,normalMap:At,displacementMap:p&&te,emissiveMap:Et,normalMapObjectSpace:At&&A.normalMapType===Ip,normalMapTangentSpace:At&&A.normalMapType===wc,metalnessMap:$t,roughnessMap:ve,anisotropy:ce,anisotropyMap:J,clearcoat:L,clearcoatMap:Rt,clearcoatNormalMap:O,clearcoatRoughnessMap:ot,dispersion:I,iridescence:q,iridescenceMap:it,iridescenceThicknessMap:Q,sheen:K,sheenColorMap:at,sheenRoughnessMap:wt,specularMap:_t,specularColorMap:lt,specularIntensityMap:Mt,transmission:rt,transmissionMap:G,thicknessMap:ht,gradientMap:gt,opaque:A.transparent===!1&&A.blending===Ms&&A.alphaToCoverage===!1,alphaMap:St,alphaTest:dt,alphaHash:ut,combine:A.combine,mapUv:mt&&m(A.map.channel),aoMapUv:Xt&&m(A.aoMap.channel),lightMapUv:Ut&&m(A.lightMap.channel),bumpMapUv:Ft&&m(A.bumpMap.channel),normalMapUv:At&&m(A.normalMap.channel),displacementMapUv:te&&m(A.displacementMap.channel),emissiveMapUv:Et&&m(A.emissiveMap.channel),metalnessMapUv:$t&&m(A.metalnessMap.channel),roughnessMapUv:ve&&m(A.roughnessMap.channel),anisotropyMapUv:J&&m(A.anisotropyMap.channel),clearcoatMapUv:Rt&&m(A.clearcoatMap.channel),clearcoatNormalMapUv:O&&m(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(A.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&m(A.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&m(A.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(A.sheenColorMap.channel),sheenRoughnessMapUv:wt&&m(A.sheenRoughnessMap.channel),specularMapUv:_t&&m(A.specularMap.channel),specularColorMapUv:lt&&m(A.specularColorMap.channel),specularIntensityMapUv:Mt&&m(A.specularIntensityMap.channel),transmissionMapUv:G&&m(A.transmissionMap.channel),thicknessMapUv:ht&&m(A.thicknessMap.channel),alphaMapUv:St&&m(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(At||ce),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(mt||St),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:mt&&A.map.isVideoTexture===!0&&_e.getTransfer(A.map.colorSpace)===Te,decodeVideoTextureEmissive:Et&&A.emissiveMap.isVideoTexture===!0&&_e.getTransfer(A.emissiveMap.colorSpace)===Te,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ze,flipSided:A.side===Qe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Nt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&A.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let M in A.defines)b.push(M),b.push(A.defines[M]);return A.isRawShaderMaterial===!1&&(v(b,A),S(b,A),b.push(n.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function v(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function S(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function T(A){let b=f[A.type],M;if(b){let C=fi[b];M=Vp.clone(C.uniforms)}else M=A.uniforms;return M}function _(A,b){let M;for(let C=0,P=h.length;C<P;C++){let k=h[C];if(k.cacheKey===b){M=k,++M.usedTimes;break}}return M===void 0&&(M=new Sb(n,b,A,r),h.push(M)),M}function w(A){if(--A.usedTimes===0){let b=h.indexOf(A);h[b]=h[h.length-1],h.pop(),A.destroy()}}function y(A){c.remove(A)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:T,acquireProgram:_,releaseProgram:w,releaseShaderCache:y,programs:h,dispose:E}}function Eb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function um(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,d,f,m,x){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:d,groupOrder:f,renderOrder:u.renderOrder,z:m,group:x},n[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=d,g.groupOrder=f,g.renderOrder=u.renderOrder,g.z=m,g.group=x),t++,g}function a(u,p,d,f,m,x){let g=o(u,p,d,f,m,x);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,p,d,f,m,x){let g=o(u,p,d,f,m,x);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,p){e.length>1&&e.sort(u||Cb),i.length>1&&i.sort(p||hm),s.length>1&&s.sort(p||hm)}function h(){for(let u=t,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Rb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new um,n.set(i,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Yt};break;case"SpotLight":e={position:new V,direction:new V,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Pb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kb=0;function Lb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Db(n){let t=new Ib,e=Pb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new Vt,o=new Vt;function a(l){let h=0,u=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,f=0,m=0,x=0,g=0,v=0,S=0,T=0,_=0,w=0,y=0;l.sort(Lb);for(let A=0,b=l.length;A<b;A++){let M=l[A],C=M.color,P=M.intensity,k=M.distance,z=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=C.r*P,u+=C.g*P,p+=C.b*P;else if(M.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(M.sh.coefficients[D],P);y++}else if(M.isDirectionalLight){let D=t.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let R=M.shadow,U=e.get(M);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=M.shadow.matrix,v++}i.directional[d]=D,d++}else if(M.isSpotLight){let D=t.get(M);D.position.setFromMatrixPosition(M.matrixWorld),D.color.copy(C).multiplyScalar(P),D.distance=k,D.coneCos=Math.cos(M.angle),D.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),D.decay=M.decay,i.spot[m]=D;let R=M.shadow;if(M.map&&(i.spotLightMap[_]=M.map,_++,R.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[m]=R.matrix,M.castShadow){let U=e.get(M);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=z,T++}m++}else if(M.isRectAreaLight){let D=t.get(M);D.color.copy(C).multiplyScalar(P),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),i.rectArea[x]=D,x++}else if(M.isPointLight){let D=t.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),D.distance=M.distance,D.decay=M.decay,M.castShadow){let R=M.shadow,U=e.get(M);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,U.shadowCameraNear=R.camera.near,U.shadowCameraFar=R.camera.far,i.pointShadow[f]=U,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=M.shadow.matrix,S++}i.point[f]=D,f++}else if(M.isHemisphereLight){let D=t.get(M);D.skyColor.copy(M.color).multiplyScalar(P),D.groundColor.copy(M.groundColor).multiplyScalar(P),i.hemi[g]=D,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==d||E.pointLength!==f||E.spotLength!==m||E.rectAreaLength!==x||E.hemiLength!==g||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==T||E.numSpotMaps!==_||E.numLightProbes!==y)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=x,i.point.length=f,i.hemi.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=y,E.directionalLength=d,E.pointLength=f,E.spotLength=m,E.rectAreaLength=x,E.hemiLength=g,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=T,E.numSpotMaps=_,E.numLightProbes=y,i.version=kb++)}function c(l,h){let u=0,p=0,d=0,f=0,m=0,x=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let S=l[g];if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(S.isSpotLight){let T=i.spot[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(S.isRectAreaLight){let T=i.rectArea[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:i}}function dm(n){let t=new Db(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dm(n),t.set(s,[a])):r>=o.length?(a=new dm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`;function Nb(n,t,e){let i=new Gr,s=new Ht,r=new Ht,o=new pe,a=new yl({depthPacking:Rp}),c=new vl,l={},h=e.maxTextureSize,u={[ki]:Qe,[Qe]:ki,[ze]:ze},p=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Ub,fragmentShader:zb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Me;f.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ee(f,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let g=this.type;this.render=function(w,y,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let A=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Fi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==hi&&this.type===hi,k=g===hi&&this.type!==hi;for(let z=0,D=w.length;z<D;z++){let R=w[z],U=R.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();if(s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y)),U.map===null||P===!0||k===!0){let j=this.type!==hi?{minFilter:bn,magFilter:bn}:{};U.map!==null&&U.map.dispose(),U.map=new Vn(s.x,s.y,j),U.map.texture.name=R.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let N=U.getViewportCount();for(let j=0;j<N;j++){let ft=U.getViewport(j);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),C.viewport(o),U.updateMatrices(R,j),i=U.getFrustum(),T(y,E,U.camera,R,this.type)}U.isPointLightShadow!==!0&&this.type===hi&&v(U,E),U.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(A,b,M)};function v(w,y){let E=t.update(m);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,E,p,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,E,d,m,null)}function S(w,y,E,A){let b=null,M=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)b=M;else if(b=E.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=b.uuid,P=y.uuid,k=l[C];k===void 0&&(k={},l[C]=k);let z=k[P];z===void 0&&(z=b.clone(),k[P]=z,y.addEventListener("dispose",_)),b=z}if(b.visible=y.visible,b.wireframe=y.wireframe,A===hi?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:u[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=n.properties.get(b);C.light=E}return b}function T(w,y,E,A,b){if(w.visible===!1)return;if(w.layers.test(y.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===hi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=t.update(w),k=w.material;if(Array.isArray(k)){let z=P.groups;for(let D=0,R=z.length;D<R;D++){let U=z[D],H=k[U.materialIndex];if(H&&H.visible){let N=S(w,H,A,b);w.onBeforeShadow(n,w,y,E,P,N,U),n.renderBufferDirect(E,null,P,N,w,U),w.onAfterShadow(n,w,y,E,P,N,U)}}}else if(k.visible){let z=S(w,k,A,b);w.onBeforeShadow(n,w,y,E,P,z,null),n.renderBufferDirect(E,null,P,z,w,null),w.onAfterShadow(n,w,y,E,P,z,null)}}let C=w.children;for(let P=0,k=C.length;P<k;P++)T(C[P],y,E,A,b)}function _(w){w.target.removeEventListener("dispose",_);for(let E in l){let A=l[E],b=w.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var Bb={[kl]:Ll,[Dl]:zl,[Fl]:Nl,[ws]:Ul,[Ll]:kl,[zl]:Dl,[Nl]:Fl,[Ul]:ws};function Ob(n,t){function e(){let G=!1,ht=new pe,gt=null,St=new pe(0,0,0,0);return{setMask:function(dt){gt!==dt&&!G&&(n.colorMask(dt,dt,dt,dt),gt=dt)},setLocked:function(dt){G=dt},setClear:function(dt,ut,Nt,ie,Pe){Pe===!0&&(dt*=ie,ut*=ie,Nt*=ie),ht.set(dt,ut,Nt,ie),St.equals(ht)===!1&&(n.clearColor(dt,ut,Nt,ie),St.copy(ht))},reset:function(){G=!1,gt=null,St.set(-1,0,0,0)}}}function i(){let G=!1,ht=!1,gt=null,St=null,dt=null;return{setReversed:function(ut){if(ht!==ut){let Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),ht=ut;let ie=dt;dt=null,this.setClear(ie)}},getReversed:function(){return ht},setTest:function(ut){ut?$(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(ut){gt!==ut&&!G&&(n.depthMask(ut),gt=ut)},setFunc:function(ut){if(ht&&(ut=Bb[ut]),St!==ut){switch(ut){case kl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=ut}},setLocked:function(ut){G=ut},setClear:function(ut){dt!==ut&&(ht&&(ut=1-ut),n.clearDepth(ut),dt=ut)},reset:function(){G=!1,gt=null,St=null,dt=null,ht=!1}}}function s(){let G=!1,ht=null,gt=null,St=null,dt=null,ut=null,Nt=null,ie=null,Pe=null;return{setTest:function(we){G||(we?$(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(we){ht!==we&&!G&&(n.stencilMask(we),ht=we)},setFunc:function(we,Si,oi){(gt!==we||St!==Si||dt!==oi)&&(n.stencilFunc(we,Si,oi),gt=we,St=Si,dt=oi)},setOp:function(we,Si,oi){(ut!==we||Nt!==Si||ie!==oi)&&(n.stencilOp(we,Si,oi),ut=we,Nt=Si,ie=oi)},setLocked:function(we){G=we},setClear:function(we){Pe!==we&&(n.clearStencil(we),Pe=we)},reset:function(){G=!1,ht=null,gt=null,St=null,dt=null,ut=null,Nt=null,ie=null,Pe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],f=null,m=!1,x=null,g=null,v=null,S=null,T=null,_=null,w=null,y=new Yt(0,0,0),E=0,A=!1,b=null,M=null,C=null,P=null,k=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,R=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=R>=1):U.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=R>=2);let H=null,N={},j=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),Pt=new pe().fromArray(j),Wt=new pe().fromArray(ft);function st(G,ht,gt,St){let dt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(G,ut),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<gt;Nt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ht+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ut}let W={};W[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(ws),Ft(!1),At(hu),$(n.CULL_FACE),Xt(Fi);function $(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function nt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function pt(G,ht){return u[G]!==ht?(n.bindFramebuffer(G,ht),u[G]=ht,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function xt(G,ht){let gt=d,St=!1;if(G){gt=p.get(ht),gt===void 0&&(gt=[],p.set(ht,gt));let dt=G.textures;if(gt.length!==dt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Nt=dt.length;ut<Nt;ut++)gt[ut]=n.COLOR_ATTACHMENT0+ut;gt.length=dt.length,St=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,St=!0);St&&n.drawBuffers(gt)}function mt(G){return f!==G?(n.useProgram(G),f=G,!0):!1}let Ct={[Qi]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};Ct[np]=n.MIN,Ct[ip]=n.MAX;let B={[sp]:n.ZERO,[rp]:n.ONE,[op]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[fp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(G,ht,gt,St,dt,ut,Nt,ie,Pe,we){if(G===Fi){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&($(n.BLEND),m=!0),G!==Jf){if(G!==x||we!==A){if((g!==Qi||T!==Qi)&&(n.blendEquation(n.FUNC_ADD),g=Qi,T=Qi),we)switch(G){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,S=null,_=null,w=null,y.set(0,0,0),E=0,x=G,A=we}return}dt=dt||ht,ut=ut||gt,Nt=Nt||St,(ht!==g||dt!==T)&&(n.blendEquationSeparate(Ct[ht],Ct[dt]),g=ht,T=dt),(gt!==v||St!==S||ut!==_||Nt!==w)&&(n.blendFuncSeparate(B[gt],B[St],B[ut],B[Nt]),v=gt,S=St,_=ut,w=Nt),(ie.equals(y)===!1||Pe!==E)&&(n.blendColor(ie.r,ie.g,ie.b,Pe),y.copy(ie),E=Pe),x=G,A=!1}function Ut(G,ht){G.side===ze?nt(n.CULL_FACE):$(n.CULL_FACE);let gt=G.side===Qe;ht&&(gt=!gt),Ft(gt),G.blending===Ms&&G.transparent===!1?Xt(Fi):Xt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let St=G.stencilWrite;a.setTest(St),St&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function At(G){G!==Qf?($(n.CULL_FACE),G!==M&&(G===hu?n.cullFace(n.BACK):G===Kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),M=G}function te(G){G!==C&&(D&&n.lineWidth(G),C=G)}function Et(G,ht,gt){G?($(n.POLYGON_OFFSET_FILL),(P!==ht||k!==gt)&&(n.polygonOffset(ht,gt),P=ht,k=gt)):nt(n.POLYGON_OFFSET_FILL)}function $t(G){G?$(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function ve(G){G===void 0&&(G=n.TEXTURE0+z-1),H!==G&&(n.activeTexture(G),H=G)}function ce(G,ht,gt){gt===void 0&&(H===null?gt=n.TEXTURE0+z-1:gt=H);let St=N[gt];St===void 0&&(St={type:void 0,texture:void 0},N[gt]=St),(St.type!==G||St.texture!==ht)&&(H!==gt&&(n.activeTexture(gt),H=gt),n.bindTexture(G,ht||W[G]),St.type=G,St.texture=ht)}function L(){let G=N[H];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(G){Pt.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Pt.copy(G))}function wt(G){Wt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Wt.copy(G))}function _t(G,ht){let gt=l.get(ht);gt===void 0&&(gt=new WeakMap,l.set(ht,gt));let St=gt.get(G);St===void 0&&(St=n.getUniformBlockIndex(ht,G.name),gt.set(G,St))}function lt(G,ht){let St=l.get(ht).get(G);c.get(ht)!==St&&(n.uniformBlockBinding(ht,St,G.__bindingPointIndex),c.set(ht,St))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,N={},u={},p=new WeakMap,d=[],f=null,m=!1,x=null,g=null,v=null,S=null,T=null,_=null,w=null,y=new Yt(0,0,0),E=0,A=!1,b=null,M=null,C=null,P=null,k=null,Pt.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:nt,bindFramebuffer:pt,drawBuffers:xt,useProgram:mt,setBlending:Xt,setMaterial:Ut,setFlipSided:Ft,setCullFace:At,setLineWidth:te,setPolygonOffset:Et,setScissorTest:$t,activeTexture:ve,bindTexture:ce,unbindTexture:L,compressedTexImage2D:I,compressedTexImage3D:q,texImage2D:it,texImage3D:Q,updateUBOMapping:_t,uniformBlockBinding:lt,texStorage2D:O,texStorage3D:ot,texSubImage2D:K,texSubImage3D:rt,compressedTexSubImage2D:J,compressedTexSubImage3D:Rt,scissor:at,viewport:wt,reset:Mt}}function Vb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,I){return d?new OffscreenCanvas(L,I):Dr("canvas")}function m(L,I,q){let K=1,rt=ce(L);if((rt.width>q||rt.height>q)&&(K=q/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(K*rt.width),Rt=Math.floor(K*rt.height);u===void 0&&(u=f(J,Rt));let O=I?f(J,Rt):u;return O.width=J,O.height=Rt,O.getContext("2d").drawImage(L,0,0,J,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+Rt+")."),O}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function x(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,I,q,K,rt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=I;if(I===n.RED&&(q===n.FLOAT&&(J=n.R32F),q===n.HALF_FLOAT&&(J=n.R16F),q===n.UNSIGNED_BYTE&&(J=n.R8)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.R8UI),q===n.UNSIGNED_SHORT&&(J=n.R16UI),q===n.UNSIGNED_INT&&(J=n.R32UI),q===n.BYTE&&(J=n.R8I),q===n.SHORT&&(J=n.R16I),q===n.INT&&(J=n.R32I)),I===n.RG&&(q===n.FLOAT&&(J=n.RG32F),q===n.HALF_FLOAT&&(J=n.RG16F),q===n.UNSIGNED_BYTE&&(J=n.RG8)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RG8UI),q===n.UNSIGNED_SHORT&&(J=n.RG16UI),q===n.UNSIGNED_INT&&(J=n.RG32UI),q===n.BYTE&&(J=n.RG8I),q===n.SHORT&&(J=n.RG16I),q===n.INT&&(J=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGB8UI),q===n.UNSIGNED_SHORT&&(J=n.RGB16UI),q===n.UNSIGNED_INT&&(J=n.RGB32UI),q===n.BYTE&&(J=n.RGB8I),q===n.SHORT&&(J=n.RGB16I),q===n.INT&&(J=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),q===n.UNSIGNED_INT&&(J=n.RGBA32UI),q===n.BYTE&&(J=n.RGBA8I),q===n.SHORT&&(J=n.RGBA16I),q===n.INT&&(J=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),I===n.RGBA){let Rt=rt?Ao:_e.getTransfer(K);q===n.FLOAT&&(J=n.RGBA32F),q===n.HALF_FLOAT&&(J=n.RGBA16F),q===n.UNSIGNED_BYTE&&(J=Rt===Te?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function T(L,I){let q;return L?I===null||I===rs||I===Xr?q=n.DEPTH24_STENCIL8:I===Hn?q=n.DEPTH32F_STENCIL8:I===qr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===rs||I===Xr?q=n.DEPTH_COMPONENT24:I===Hn?q=n.DEPTH_COMPONENT32F:I===qr&&(q=n.DEPTH_COMPONENT16),q}function _(L,I){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==He?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function w(L){let I=L.target;I.removeEventListener("dispose",w),E(I),I.isVideoTexture&&h.delete(I)}function y(L){let I=L.target;I.removeEventListener("dispose",y),b(I)}function E(L){let I=i.get(L);if(I.__webglInit===void 0)return;let q=L.source,K=p.get(q);if(K){let rt=K[I.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&A(L),Object.keys(K).length===0&&p.delete(q)}i.remove(L)}function A(L){let I=i.get(L);n.deleteTexture(I.__webglTexture);let q=L.source,K=p.get(q);delete K[I.__cacheKey],o.memory.textures--}function b(L){let I=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(I.__webglFramebuffer[K]))for(let rt=0;rt<I.__webglFramebuffer[K].length;rt++)n.deleteFramebuffer(I.__webglFramebuffer[K][rt]);else n.deleteFramebuffer(I.__webglFramebuffer[K]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[K])}else{if(Array.isArray(I.__webglFramebuffer))for(let K=0;K<I.__webglFramebuffer.length;K++)n.deleteFramebuffer(I.__webglFramebuffer[K]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let K=0;K<I.__webglColorRenderbuffer.length;K++)I.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[K]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=L.textures;for(let K=0,rt=q.length;K<rt;K++){let J=i.get(q[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(q[K])}i.remove(L)}let M=0;function C(){M=0}function P(){let L=M;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),M+=1,L}function k(L){let I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function z(L,I){let q=i.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,L,I);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function D(L,I){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){W(q,L,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function R(L,I){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){W(q,L,I);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function U(L,I){let q=i.get(L);if(L.version>0&&q.__version!==L.version){$(q,L,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let H={[sn]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},N={[bn]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[He]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},j={[Pp]:n.NEVER,[zp]:n.ALWAYS,[kp]:n.LESS,[bu]:n.LEQUAL,[Lp]:n.EQUAL,[Up]:n.GEQUAL,[Dp]:n.GREATER,[Fp]:n.NOTEQUAL};function ft(L,I){if(I.type===Hn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===He||I.magFilter===Gl||I.magFilter===Wo||I.magFilter===ui||I.minFilter===He||I.minFilter===Gl||I.minFilter===Wo||I.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,H[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,H[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,H[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,N[I.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,N[I.minFilter]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,j[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===bn||I.minFilter!==Wo&&I.minFilter!==ui||I.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Pt(L,I){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",w));let K=I.source,rt=p.get(K);rt===void 0&&(rt={},p.set(K,rt));let J=k(I);if(J!==L.__cacheKey){rt[J]===void 0&&(rt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[J].usedTimes++;let Rt=rt[L.__cacheKey];Rt!==void 0&&(rt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&A(I)),L.__cacheKey=J,L.__webglTexture=rt[J].texture}return q}function Wt(L,I,q){return Math.floor(Math.floor(L/q)/I)}function st(L,I,q,K){let J=L.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,K,I.data);else{J.sort((Q,at)=>Q.start-at.start);let Rt=0;for(let Q=1;Q<J.length;Q++){let at=J[Rt],wt=J[Q],_t=at.start+at.count,lt=Wt(wt.start,I.width,4),Mt=Wt(at.start,I.width,4);wt.start<=_t+1&&lt===Mt&&Wt(wt.start+wt.count-1,I.width,4)===lt?at.count=Math.max(at.count,wt.start+wt.count-at.start):(++Rt,J[Rt]=wt)}J.length=Rt+1;let O=n.getParameter(n.UNPACK_ROW_LENGTH),ot=n.getParameter(n.UNPACK_SKIP_PIXELS),it=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Q=0,at=J.length;Q<at;Q++){let wt=J[Q],_t=Math.floor(wt.start/4),lt=Math.ceil(wt.count/4),Mt=_t%I.width,G=Math.floor(_t/I.width),ht=lt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Mt,G,ht,gt,q,K,I.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,O),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,it)}}function W(L,I,q){let K=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(K=n.TEXTURE_3D);let rt=Pt(L,I),J=I.source;e.bindTexture(K,L.__webglTexture,n.TEXTURE0+q);let Rt=i.get(J);if(J.version!==Rt.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let O=_e.getPrimaries(_e.workingColorSpace),ot=I.colorSpace===zi?null:_e.getPrimaries(I.colorSpace),it=I.colorSpace===zi||O===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Q=m(I.image,!1,s.maxTextureSize);Q=ve(I,Q);let at=r.convert(I.format,I.colorSpace),wt=r.convert(I.type),_t=S(I.internalFormat,at,wt,I.colorSpace,I.isVideoTexture);ft(K,I);let lt,Mt=I.mipmaps,G=I.isVideoTexture!==!0,ht=Rt.__version===void 0||rt===!0,gt=J.dataReady,St=_(I,Q);if(I.isDepthTexture)_t=T(I.format===Yr,I.type),ht&&(G?e.texStorage2D(n.TEXTURE_2D,1,_t,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,_t,Q.width,Q.height,0,at,wt,null));else if(I.isDataTexture)if(Mt.length>0){G&&ht&&e.texStorage2D(n.TEXTURE_2D,St,_t,Mt[0].width,Mt[0].height);for(let dt=0,ut=Mt.length;dt<ut;dt++)lt=Mt[dt],G?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,lt.width,lt.height,at,wt,lt.data):e.texImage2D(n.TEXTURE_2D,dt,_t,lt.width,lt.height,0,at,wt,lt.data);I.generateMipmaps=!1}else G?(ht&&e.texStorage2D(n.TEXTURE_2D,St,_t,Q.width,Q.height),gt&&st(I,Q,at,wt)):e.texImage2D(n.TEXTURE_2D,0,_t,Q.width,Q.height,0,at,wt,Q.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){G&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,_t,Mt[0].width,Mt[0].height,Q.depth);for(let dt=0,ut=Mt.length;dt<ut;dt++)if(lt=Mt[dt],I.format!==yn)if(at!==null)if(G){if(gt)if(I.layerUpdates.size>0){let Nt=Ru(lt.width,lt.height,I.format,I.type);for(let ie of I.layerUpdates){let Pe=lt.data.subarray(ie*Nt/lt.data.BYTES_PER_ELEMENT,(ie+1)*Nt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,ie,lt.width,lt.height,1,at,Pe)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,lt.width,lt.height,Q.depth,at,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,_t,lt.width,lt.height,Q.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,lt.width,lt.height,Q.depth,at,wt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,_t,lt.width,lt.height,Q.depth,0,at,wt,lt.data)}else{G&&ht&&e.texStorage2D(n.TEXTURE_2D,St,_t,Mt[0].width,Mt[0].height);for(let dt=0,ut=Mt.length;dt<ut;dt++)lt=Mt[dt],I.format!==yn?at!==null?G?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,lt.width,lt.height,at,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,_t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,lt.width,lt.height,at,wt,lt.data):e.texImage2D(n.TEXTURE_2D,dt,_t,lt.width,lt.height,0,at,wt,lt.data)}else if(I.isDataArrayTexture)if(G){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,_t,Q.width,Q.height,Q.depth),gt)if(I.layerUpdates.size>0){let dt=Ru(Q.width,Q.height,I.format,I.type);for(let ut of I.layerUpdates){let Nt=Q.data.subarray(ut*dt/Q.data.BYTES_PER_ELEMENT,(ut+1)*dt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,Q.width,Q.height,1,at,wt,Nt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,at,wt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,_t,Q.width,Q.height,Q.depth,0,at,wt,Q.data);else if(I.isData3DTexture)G?(ht&&e.texStorage3D(n.TEXTURE_3D,St,_t,Q.width,Q.height,Q.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,at,wt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,_t,Q.width,Q.height,Q.depth,0,at,wt,Q.data);else if(I.isFramebufferTexture){if(ht)if(G)e.texStorage2D(n.TEXTURE_2D,St,_t,Q.width,Q.height);else{let dt=Q.width,ut=Q.height;for(let Nt=0;Nt<St;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,_t,dt,ut,0,at,wt,null),dt>>=1,ut>>=1}}else if(Mt.length>0){if(G&&ht){let dt=ce(Mt[0]);e.texStorage2D(n.TEXTURE_2D,St,_t,dt.width,dt.height)}for(let dt=0,ut=Mt.length;dt<ut;dt++)lt=Mt[dt],G?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,at,wt,lt):e.texImage2D(n.TEXTURE_2D,dt,_t,at,wt,lt);I.generateMipmaps=!1}else if(G){if(ht){let dt=ce(Q);e.texStorage2D(n.TEXTURE_2D,St,_t,dt.width,dt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,wt,Q)}else e.texImage2D(n.TEXTURE_2D,0,_t,at,wt,Q);x(I)&&g(K),Rt.__version=J.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function $(L,I,q){if(I.image.length!==6)return;let K=Pt(L,I),rt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let J=i.get(rt);if(rt.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+q);let Rt=_e.getPrimaries(_e.workingColorSpace),O=I.colorSpace===zi?null:_e.getPrimaries(I.colorSpace),ot=I.colorSpace===zi||Rt===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let it=I.isCompressedTexture||I.image[0].isCompressedTexture,Q=I.image[0]&&I.image[0].isDataTexture,at=[];for(let ut=0;ut<6;ut++)!it&&!Q?at[ut]=m(I.image[ut],!0,s.maxCubemapSize):at[ut]=Q?I.image[ut].image:I.image[ut],at[ut]=ve(I,at[ut]);let wt=at[0],_t=r.convert(I.format,I.colorSpace),lt=r.convert(I.type),Mt=S(I.internalFormat,_t,lt,I.colorSpace),G=I.isVideoTexture!==!0,ht=J.__version===void 0||K===!0,gt=rt.dataReady,St=_(I,wt);ft(n.TEXTURE_CUBE_MAP,I);let dt;if(it){G&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Mt,wt.width,wt.height);for(let ut=0;ut<6;ut++){dt=at[ut].mipmaps;for(let Nt=0;Nt<dt.length;Nt++){let ie=dt[Nt];I.format!==yn?_t!==null?G?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,ie.width,ie.height,_t,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,Mt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,ie.width,ie.height,_t,lt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,Mt,ie.width,ie.height,0,_t,lt,ie.data)}}}else{if(dt=I.mipmaps,G&&ht){dt.length>0&&St++;let ut=ce(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Mt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Q){G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,at[ut].width,at[ut].height,_t,lt,at[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Mt,at[ut].width,at[ut].height,0,_t,lt,at[ut].data);for(let Nt=0;Nt<dt.length;Nt++){let Pe=dt[Nt].image[ut].image;G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,Pe.width,Pe.height,_t,lt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,Mt,Pe.width,Pe.height,0,_t,lt,Pe.data)}}else{G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,_t,lt,at[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Mt,_t,lt,at[ut]);for(let Nt=0;Nt<dt.length;Nt++){let ie=dt[Nt];G?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,_t,lt,ie.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,Mt,_t,lt,ie.image[ut])}}}x(I)&&g(n.TEXTURE_CUBE_MAP),J.__version=rt.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function nt(L,I,q,K,rt,J){let Rt=r.convert(q.format,q.colorSpace),O=r.convert(q.type),ot=S(q.internalFormat,Rt,O,q.colorSpace),it=i.get(I),Q=i.get(q);if(Q.__renderTarget=I,!it.__hasExternalTextures){let at=Math.max(1,I.width>>J),wt=Math.max(1,I.height>>J);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,ot,at,wt,I.depth,0,Rt,O,null):e.texImage2D(rt,J,ot,at,wt,0,Rt,O,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Et(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,rt,Q.__webglTexture,0,te(I)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,rt,Q.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(L,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){let K=I.depthTexture,rt=K&&K.isDepthTexture?K.type:null,J=T(I.stencilBuffer,rt),Rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=te(I);Et(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,J,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,J,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,J,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,L)}else{let K=I.textures;for(let rt=0;rt<K.length;rt++){let J=K[rt],Rt=r.convert(J.format,J.colorSpace),O=r.convert(J.type),ot=S(J.internalFormat,Rt,O,J.colorSpace),it=te(I);q&&Et(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,ot,I.width,I.height):Et(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,ot,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ot,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(L,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(I.depthTexture);K.__renderTarget=I,(!K.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),z(I.depthTexture,0);let rt=K.__webglTexture,J=te(I);if(I.depthTexture.format===kr)Et(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(I.depthTexture.format===Yr)Et(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function mt(L){let I=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),K){let rt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),I.__depthDisposeCallback=rt}I.__boundDepthTexture=K}if(L.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let K=L.texture.mipmaps;K&&K.length>0?xt(I.__webglFramebuffer[0],L):xt(I.__webglFramebuffer,L)}else if(q){I.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[K]),I.__webglDepthbuffer[K]===void 0)I.__webglDepthbuffer[K]=n.createRenderbuffer(),pt(I.__webglDepthbuffer[K],L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,J)}}else{let K=L.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),pt(I.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(L,I,q){let K=i.get(L);I!==void 0&&nt(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&mt(L)}function B(L){let I=L.texture,q=i.get(L),K=i.get(I);L.addEventListener("dispose",y);let rt=L.textures,J=L.isWebGLCubeRenderTarget===!0,Rt=rt.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=I.version,o.memory.textures++),J){q.__webglFramebuffer=[];for(let O=0;O<6;O++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[O]=[];for(let ot=0;ot<I.mipmaps.length;ot++)q.__webglFramebuffer[O][ot]=n.createFramebuffer()}else q.__webglFramebuffer[O]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let O=0;O<I.mipmaps.length;O++)q.__webglFramebuffer[O]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let O=0,ot=rt.length;O<ot;O++){let it=i.get(rt[O]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Et(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let O=0;O<rt.length;O++){let ot=rt[O];q.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[O]);let it=r.convert(ot.format,ot.colorSpace),Q=r.convert(ot.type),at=S(ot.internalFormat,it,Q,ot.colorSpace,L.isXRRenderTarget===!0),wt=te(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,at,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,q.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ft(n.TEXTURE_CUBE_MAP,I);for(let O=0;O<6;O++)if(I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)nt(q.__webglFramebuffer[O][ot],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ot);else nt(q.__webglFramebuffer[O],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);x(I)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let O=0,ot=rt.length;O<ot;O++){let it=rt[O],Q=i.get(it),at=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,Q.__webglTexture),ft(at,it),nt(q.__webglFramebuffer,L,it,n.COLOR_ATTACHMENT0+O,at,0),x(it)&&g(at)}e.unbindTexture()}else{let O=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,K.__webglTexture),ft(O,I),I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)nt(q.__webglFramebuffer[ot],L,I,n.COLOR_ATTACHMENT0,O,ot);else nt(q.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,O,0);x(I)&&g(O),e.unbindTexture()}L.depthBuffer&&mt(L)}function Xt(L){let I=L.textures;for(let q=0,K=I.length;q<K;q++){let rt=I[q];if(x(rt)){let J=v(L),Rt=i.get(rt).__webglTexture;e.bindTexture(J,Rt),g(J),e.unbindTexture()}}}let Ut=[],Ft=[];function At(L){if(L.samples>0){if(Et(L)===!1){let I=L.textures,q=L.width,K=L.height,rt=n.COLOR_BUFFER_BIT,J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(L),O=I.length>1;if(O)for(let it=0;it<I.length;it++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let ot=L.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let it=0;it<I.length;it++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[it]);let Q=i.get(I[it]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,q,K,0,0,q,K,rt,n.NEAREST),c===!0&&(Ut.length=0,Ft.length=0,Ut.push(n.COLOR_ATTACHMENT0+it),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ut.push(J),Ft.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let it=0;it<I.length;it++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[it]);let Q=i.get(I[it]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,Q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function te(L){return Math.min(s.maxSamples,L.samples)}function Et(L){let I=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function $t(L){let I=o.render.frame;h.get(L)!==I&&(h.set(L,I),L.update())}function ve(L,I){let q=L.colorSpace,K=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ss&&q!==zi&&(_e.getTransfer(q)===Te?(K!==yn||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=R,this.setTextureCube=U,this.rebindTextures=Ct,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Et}function Gb(n,t){function e(i,s=zi){let r,o=_e.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===os)return n.HALF_FLOAT;if(i===vu)return n.ALPHA;if(i===_u)return n.RGB;if(i===yn)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===di)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===qo||i===Xo||i===Yo||i===Zo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===jl||i===Ql||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===tc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===_c||i===bc||i===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wb=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:Hb,fragmentShader:Wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,f=null,m=typeof XRWebGLBinding<"u",x=new Gu,g={},v=e.getContextAttributes(),S=null,T=null,_=[],w=[],y=new Ht,E=null,A=new rn;A.viewport=new pe;let b=new rn;b.viewport=new pe;let M=[A,b],C=new Il,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=_[W];return $===void 0&&($=new Nr,_[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=_[W];return $===void 0&&($=new Nr,_[W]=$),$.getGripSpace()},this.getHand=function(W){let $=_[W];return $===void 0&&($=new Nr,_[W]=$),$.getHandSpace()};function z(W){let $=w.indexOf(W.inputSource);if($===-1)return;let nt=_[$];nt!==void 0&&(nt.update(W.inputSource,W.frame,l||o),nt.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",R);for(let W=0;W<_.length;W++){let $=w[W];$!==null&&(w[W]=null,_[W].disconnect($))}P=null,k=null,x.reset();for(let W in g)delete g[W];t.setRenderTarget(S),d=null,p=null,u=null,s=null,T=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",R),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,pt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Yr:kr,pt=v.stencil?Xr:rs);let mt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new Vn(p.textureWidth,p.textureHeight,{format:yn,type:Jn,depthTexture:new Fo(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Vn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(W){for(let $=0;$<W.removed.length;$++){let nt=W.removed[$],pt=w.indexOf(nt);pt>=0&&(w[pt]=null,_[pt].disconnect(nt))}for(let $=0;$<W.added.length;$++){let nt=W.added[$],pt=w.indexOf(nt);if(pt===-1){for(let mt=0;mt<_.length;mt++)if(mt>=w.length){w.push(nt),pt=mt;break}else if(w[mt]===null){w[mt]=nt,pt=mt;break}if(pt===-1)break}let xt=_[pt];xt&&xt.connect(nt)}}let U=new V,H=new V;function N(W,$,nt){U.setFromMatrixPosition($.matrixWorld),H.setFromMatrixPosition(nt.matrixWorld);let pt=U.distanceTo(H),xt=$.projectionMatrix.elements,mt=nt.projectionMatrix.elements,Ct=xt[14]/(xt[10]-1),B=xt[14]/(xt[10]+1),Xt=(xt[9]+1)/xt[5],Ut=(xt[9]-1)/xt[5],Ft=(xt[8]-1)/xt[0],At=(mt[8]+1)/mt[0],te=Ct*Ft,Et=Ct*At,$t=pt/(-Ft+At),ve=$t*-Ft;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ve),W.translateZ($t),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xt[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let ce=Ct+$t,L=B+$t,I=te-ve,q=Et+(pt-ve),K=Xt*B/L*ce,rt=Ut*B/L*ce;W.projectionMatrix.makePerspective(I,q,K,rt,ce,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let $=W.near,nt=W.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),C.near=b.near=A.near=$,C.far=b.far=A.far=nt,(P!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,k=C.far),C.layers.mask=W.layers.mask|6,A.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let pt=W.parent,xt=C.cameras;j(C,pt);for(let mt=0;mt<xt.length;mt++)j(xt[mt],pt);xt.length===2?N(C,A,b):C.projectionMatrix.copy(A.projectionMatrix),ft(W,C,pt)};function ft(W,$,nt){nt===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(nt.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Lr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(W){return g[W]};let Pt=null;function Wt(W,$){if(h=$.getViewerPose(l||o),f=$,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let pt=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,pt=!0);for(let B=0;B<nt.length;B++){let Xt=nt[B],Ut=null;if(d!==null)Ut=d.getViewport(Xt);else{let At=u.getViewSubImage(p,Xt);Ut=At.viewport,B===0&&(t.setRenderTargetTextures(T,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(T))}let Ft=M[B];Ft===void 0&&(Ft=new rn,Ft.layers.enable(B),Ft.viewport=new pe,M[B]=Ft),Ft.matrix.fromArray(Xt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Xt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),B===0&&(C.matrix.copy(Ft.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pt===!0&&C.cameras.push(Ft)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let B=u.getDepthInformation(nt[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(xt&&xt.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let B=0;B<nt.length;B++){let Xt=nt[B].camera;if(Xt){let Ut=g[Xt];Ut||(Ut=new Uo,g[Xt]=Ut);let Ft=u.getCameraImage(Xt);Ut.sourceTexture=Ft}}}}for(let nt=0;nt<_.length;nt++){let pt=w[nt],xt=_[nt];pt!==null&&xt!==void 0&&xt.update(pt,$,l||o)}Pt&&Pt(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),f=null}let st=new fm;st.setAnimationLoop(Wt),this.setAnimationLoop=function(W){Pt=W},this.dispose=function(){}}},Bs=new ae,qb=new Vt;function Xb(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Tu(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,v,S,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&d(x,g,T)):g.isMeshMatcapMaterial?(r(x,g),f(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,v,S):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Qe&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Qe&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,T=v.envMapRotation;S&&(x.envMap.value=S,Bs.copy(T),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),x.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Bs)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,v,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,v){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let T=S.program;i.uniformBlockBinding(v,T)}function l(v,S){let T=s[v.id];T===void 0&&(f(v),T=h(v),s[v.id]=T,v.addEventListener("dispose",x));let _=S.program;i.updateUBOMapping(v,_);let w=t.render.frame;r[v.id]!==w&&(p(v),r[v.id]=w)}function h(v){let S=u();v.__bindingPointIndex=S;let T=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,T),T}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let S=s[v.id],T=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,y=T.length;w<y;w++){let E=Array.isArray(T[w])?T[w]:[T[w]];for(let A=0,b=E.length;A<b;A++){let M=E[A];if(d(M,w,A,_)===!0){let C=M.__offset,P=Array.isArray(M.value)?M.value:[M.value],k=0;for(let z=0;z<P.length;z++){let D=P[z],R=m(D);typeof D=="number"||typeof D=="boolean"?(M.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+k,M.__data)):D.isMatrix3?(M.__data[0]=D.elements[0],M.__data[1]=D.elements[1],M.__data[2]=D.elements[2],M.__data[3]=0,M.__data[4]=D.elements[3],M.__data[5]=D.elements[4],M.__data[6]=D.elements[5],M.__data[7]=0,M.__data[8]=D.elements[6],M.__data[9]=D.elements[7],M.__data[10]=D.elements[8],M.__data[11]=0):(D.toArray(M.__data,k),k+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,S,T,_){let w=v.value,y=S+"_"+T;if(_[y]===void 0)return typeof w=="number"||typeof w=="boolean"?_[y]=w:_[y]=w.clone(),!0;{let E=_[y];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return _[y]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function f(v){let S=v.uniforms,T=0,_=16;for(let y=0,E=S.length;y<E;y++){let A=Array.isArray(S[y])?S[y]:[S[y]];for(let b=0,M=A.length;b<M;b++){let C=A[b],P=Array.isArray(C.value)?C.value:[C.value];for(let k=0,z=P.length;k<z;k++){let D=P[k],R=m(D),U=T%_,H=U%R.boundary,N=U+H;T+=H,N!==0&&_-N<R.storage&&(T+=_-N),C.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=R.storage}}}let w=T%_;return w>0&&(T+=_-w),v.__size=T,v.__cache={},this}function m(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function x(v){let S=v.target;S.removeEventListener("dispose",x);let T=o.indexOf(S.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Cc=class{constructor(t={}){let{canvas:e=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,_=!1;this._outputColorSpace=Ge;let w=0,y=0,E=null,A=-1,b=null,M=new pe,C=new pe,P=null,k=new Yt(0),z=0,D=e.width,R=e.height,U=1,H=null,N=null,j=new pe(0,0,D,R),ft=new pe(0,0,D,R),Pt=!1,Wt=new Gr,st=!1,W=!1,$=new Vt,nt=new V,pt=new pe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Ct(){return E===null?U:1}let B=i;function Xt(F,Y){return e.getContext(F,Y)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){let Y="webgl2";if(B=Xt(Y,F),B===null)throw Xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Ut,Ft,At,te,Et,$t,ve,ce,L,I,q,K,rt,J,Rt,O,ot,it,Q,at,wt,_t,lt,Mt;function G(){Ut=new u_(B),Ut.init(),_t=new Gb(B,Ut),Ft=new s_(B,Ut,t,_t),At=new Ob(B,Ut),Ft.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),te=new p_(B),Et=new Eb,$t=new Vb(B,Ut,At,Et,Ft,_t,te),ve=new o_(T),ce=new h_(T),L=new _1(B),lt=new n_(B,L),I=new d_(B,L,te,lt),q=new g_(B,I,L,te),Q=new m_(B,Ft,$t),O=new r_(Et),K=new Ab(T,ve,ce,Ut,Ft,lt,O),rt=new Xb(T,Et),J=new Rb,Rt=new Fb(Ut),it=new e_(T,ve,ce,At,q,d,c),ot=new Nb(T,q,Ft),Mt=new Yb(B,te,Ft,At),at=new i_(B,Ut,te),wt=new f_(B,Ut,te),te.programs=K.programs,T.capabilities=Ft,T.extensions=Ut,T.properties=Et,T.renderLists=J,T.shadowMap=ot,T.state=At,T.info=te}G();let ht=new Hu(T,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let F=Ut.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Ut.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(D,R,!1))},this.getSize=function(F){return F.set(D,R)},this.setSize=function(F,Y,tt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=F,R=Y,e.width=Math.floor(F*U),e.height=Math.floor(Y*U),tt===!0&&(e.style.width=F+"px",e.style.height=Y+"px"),this.setViewport(0,0,F,Y)},this.getDrawingBufferSize=function(F){return F.set(D*U,R*U).floor()},this.setDrawingBufferSize=function(F,Y,tt){D=F,R=Y,U=tt,e.width=Math.floor(F*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,F,Y)},this.getCurrentViewport=function(F){return F.copy(M)},this.getViewport=function(F){return F.copy(j)},this.setViewport=function(F,Y,tt,et){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,Y,tt,et),At.viewport(M.copy(j).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(ft)},this.setScissor=function(F,Y,tt,et){F.isVector4?ft.set(F.x,F.y,F.z,F.w):ft.set(F,Y,tt,et),At.scissor(C.copy(ft).multiplyScalar(U).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(F){At.setScissorTest(Pt=F)},this.setOpaqueSort=function(F){H=F},this.setTransparentSort=function(F){N=F},this.getClearColor=function(F){return F.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(F=!0,Y=!0,tt=!0){let et=0;if(F){let Z=!1;if(E!==null){let yt=E.texture.format;Z=yt===Zl||yt===Yl||yt===Xl}if(Z){let yt=E.texture.type,It=yt===Jn||yt===rs||yt===qr||yt===Xr||yt===Wl||yt===ql,Ot=it.getClearColor(),zt=it.getClearAlpha(),Qt=Ot.r,Kt=Ot.g,Zt=Ot.b;It?(f[0]=Qt,f[1]=Kt,f[2]=Zt,f[3]=zt,B.clearBufferuiv(B.COLOR,0,f)):(m[0]=Qt,m[1]=Kt,m[2]=Zt,m[3]=zt,B.clearBufferiv(B.COLOR,0,m))}else et|=B.COLOR_BUFFER_BIT}Y&&(et|=B.DEPTH_BUFFER_BIT),tt&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),it.dispose(),J.dispose(),Rt.dispose(),Et.dispose(),ve.dispose(),ce.dispose(),q.dispose(),lt.dispose(),Mt.dispose(),K.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",oi),ht.removeEventListener("sessionend",hf),ms.stop()};function gt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=te.autoReset,Y=ot.enabled,tt=ot.autoUpdate,et=ot.needsUpdate,Z=ot.type;G(),te.autoReset=F,ot.enabled=Y,ot.autoUpdate=tt,ot.needsUpdate=et,ot.type=Z}function dt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ut(F){let Y=F.target;Y.removeEventListener("dispose",ut),Nt(Y)}function Nt(F){ie(F),Et.remove(F)}function ie(F){let Y=Et.get(F).programs;Y!==void 0&&(Y.forEach(function(tt){K.releaseProgram(tt)}),F.isShaderMaterial&&K.releaseShaderCache(F))}this.renderBufferDirect=function(F,Y,tt,et,Z,yt){Y===null&&(Y=xt);let It=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=fx(F,Y,tt,et,Z);At.setMaterial(et,It);let zt=tt.index,Qt=1;if(et.wireframe===!0){if(zt=I.getWireframeAttribute(tt),zt===void 0)return;Qt=2}let Kt=tt.drawRange,Zt=tt.attributes.position,fe=Kt.start*Qt,Ee=(Kt.start+Kt.count)*Qt;yt!==null&&(fe=Math.max(fe,yt.start*Qt),Ee=Math.min(Ee,(yt.start+yt.count)*Qt)),zt!==null?(fe=Math.max(fe,0),Ee=Math.min(Ee,zt.count)):Zt!=null&&(fe=Math.max(fe,0),Ee=Math.min(Ee,Zt.count));let Ve=Ee-fe;if(Ve<0||Ve===1/0)return;lt.setup(Z,et,Ot,tt,zt);let Fe,Ce=at;if(zt!==null&&(Fe=L.get(zt),Ce=wt,Ce.setIndex(Fe)),Z.isMesh)et.wireframe===!0?(At.setLineWidth(et.wireframeLinewidth*Ct()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(Z.isLine){let jt=et.linewidth;jt===void 0&&(jt=1),At.setLineWidth(jt*Ct()),Z.isLineSegments?Ce.setMode(B.LINES):Z.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else Z.isPoints?Ce.setMode(B.POINTS):Z.isSprite&&Ce.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let jt=Z._multiDrawStarts,Be=Z._multiDrawCounts,be=Z._multiDrawCount,Tn=zt?L.get(zt).bytesPerElement:1,dr=Et.get(et).currentProgram.getUniforms();for(let An=0;An<be;An++)dr.setValue(B,"_gl_DrawID",An),Ce.render(jt[An]/Tn,Be[An])}else if(Z.isInstancedMesh)Ce.renderInstances(fe,Ve,Z.count);else if(tt.isInstancedBufferGeometry){let jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Be=Math.min(tt.instanceCount,jt);Ce.renderInstances(fe,Ve,Be)}else Ce.render(fe,Ve)};function Pe(F,Y,tt){F.transparent===!0&&F.side===ze&&F.forceSinglePass===!1?(F.side=Qe,F.needsUpdate=!0,Ia(F,Y,tt),F.side=ki,F.needsUpdate=!0,Ia(F,Y,tt),F.side=ze):Ia(F,Y,tt)}this.compile=function(F,Y,tt=null){tt===null&&(tt=F),g=Rt.get(tt),g.init(Y),S.push(g),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),F!==tt&&F.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let et=new Set;return F.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let yt=Z.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Ot=yt[It];Pe(Ot,tt,Z),et.add(Ot)}else Pe(yt,tt,Z),et.add(yt)}),g=S.pop(),et},this.compileAsync=function(F,Y,tt=null){let et=this.compile(F,Y,tt);return new Promise(Z=>{function yt(){if(et.forEach(function(It){Et.get(It).currentProgram.isReady()&&et.delete(It)}),et.size===0){Z(F);return}setTimeout(yt,10)}Ut.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let we=null;function Si(F){we&&we(F)}function oi(){ms.stop()}function hf(){ms.start()}let ms=new fm;ms.setAnimationLoop(Si),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(F){we=F,ht.setAnimationLoop(F),F===null?ms.stop():ms.start()},ht.addEventListener("sessionstart",oi),ht.addEventListener("sessionend",hf),this.render=function(F,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,Y,E),g=Rt.get(F,S.length),g.init(Y),S.push(g),$.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Wt.setFromProjectionMatrix($,Qn,Y.reversedDepth),W=this.localClippingEnabled,st=O.init(this.clippingPlanes,W),x=J.get(F,v.length),x.init(),v.push(x),ht.enabled===!0&&ht.isPresenting===!0){let yt=T.xr.getDepthSensingMesh();yt!==null&&wh(yt,Y,-1/0,T.sortObjects)}wh(F,Y,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(H,N),mt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,mt&&it.addToRenderList(x,F),this.info.render.frame++,st===!0&&O.beginShadows();let tt=g.state.shadowsArray;ot.render(tt,F,Y),st===!0&&O.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,Z=x.transmissive;if(g.setupLights(),Y.isArrayCamera){let yt=Y.cameras;if(Z.length>0)for(let It=0,Ot=yt.length;It<Ot;It++){let zt=yt[It];df(et,Z,F,zt)}mt&&it.render(F);for(let It=0,Ot=yt.length;It<Ot;It++){let zt=yt[It];uf(x,F,zt,zt.viewport)}}else Z.length>0&&df(et,Z,F,Y),mt&&it.render(F),uf(x,F,Y);E!==null&&y===0&&($t.updateMultisampleRenderTarget(E),$t.updateRenderTargetMipmap(E)),F.isScene===!0&&F.onAfterRender(T,F,Y),lt.resetDefaultState(),A=-1,b=null,S.pop(),S.length>0?(g=S[S.length-1],st===!0&&O.setGlobalState(T.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function wh(F,Y,tt,et){if(F.visible===!1)return;if(F.layers.test(Y.layers)){if(F.isGroup)tt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Y);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Wt.intersectsSprite(F)){et&&pt.setFromMatrixPosition(F.matrixWorld).applyMatrix4($);let It=q.update(F),Ot=F.material;Ot.visible&&x.push(F,It,Ot,tt,pt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Wt.intersectsObject(F))){let It=q.update(F),Ot=F.material;if(et&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),pt.copy(F.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),pt.copy(It.boundingSphere.center)),pt.applyMatrix4(F.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){let zt=It.groups;for(let Qt=0,Kt=zt.length;Qt<Kt;Qt++){let Zt=zt[Qt],fe=Ot[Zt.materialIndex];fe&&fe.visible&&x.push(F,It,fe,tt,pt.z,Zt)}}else Ot.visible&&x.push(F,It,Ot,tt,pt.z,null)}}let yt=F.children;for(let It=0,Ot=yt.length;It<Ot;It++)wh(yt[It],Y,tt,et)}function uf(F,Y,tt,et){let Z=F.opaque,yt=F.transmissive,It=F.transparent;g.setupLightsView(tt),st===!0&&O.setGlobalState(T.clippingPlanes,tt),et&&At.viewport(M.copy(et)),Z.length>0&&Ra(Z,Y,tt),yt.length>0&&Ra(yt,Y,tt),It.length>0&&Ra(It,Y,tt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function df(F,Y,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new Vn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?os:Jn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let yt=g.state.transmissionRenderTarget[et.id],It=et.viewport||M;yt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let Ot=T.getRenderTarget(),zt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(k),z=T.getClearAlpha(),z<1&&T.setClearColor(16777215,.5),T.clear(),mt&&it.render(tt);let Kt=T.toneMapping;T.toneMapping=Ui;let Zt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),st===!0&&O.setGlobalState(T.clippingPlanes,et),Ra(F,tt,et),$t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ee=0,Ve=Y.length;Ee<Ve;Ee++){let Fe=Y[Ee],Ce=Fe.object,jt=Fe.geometry,Be=Fe.material,be=Fe.group;if(Be.side===ze&&Ce.layers.test(et.layers)){let Tn=Be.side;Be.side=Qe,Be.needsUpdate=!0,ff(Ce,tt,et,jt,Be,be),Be.side=Tn,Be.needsUpdate=!0,fe=!0}}fe===!0&&($t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt))}T.setRenderTarget(Ot,zt,Qt),T.setClearColor(k,z),Zt!==void 0&&(et.viewport=Zt),T.toneMapping=Kt}function Ra(F,Y,tt){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,yt=F.length;Z<yt;Z++){let It=F[Z],Ot=It.object,zt=It.geometry,Qt=It.group,Kt=It.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),Ot.layers.test(tt.layers)&&ff(Ot,Y,tt,zt,Kt,Qt)}}function ff(F,Y,tt,et,Z,yt){F.onBeforeRender(T,Y,tt,et,Z,yt),F.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Z.onBeforeRender(T,Y,tt,et,F,yt),Z.transparent===!0&&Z.side===ze&&Z.forceSinglePass===!1?(Z.side=Qe,Z.needsUpdate=!0,T.renderBufferDirect(tt,Y,et,Z,F,yt),Z.side=ki,Z.needsUpdate=!0,T.renderBufferDirect(tt,Y,et,Z,F,yt),Z.side=ze):T.renderBufferDirect(tt,Y,et,Z,F,yt),F.onAfterRender(T,Y,tt,et,Z,yt)}function Ia(F,Y,tt){Y.isScene!==!0&&(Y=xt);let et=Et.get(F),Z=g.state.lights,yt=g.state.shadowsArray,It=Z.state.version,Ot=K.getParameters(F,Z.state,yt,Y,tt),zt=K.getProgramCacheKey(Ot),Qt=et.programs;et.environment=F.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(F.isMeshStandardMaterial?ce:ve).get(F.envMap||et.environment),et.envMapRotation=et.environment!==null&&F.envMap===null?Y.environmentRotation:F.envMapRotation,Qt===void 0&&(F.addEventListener("dispose",ut),Qt=new Map,et.programs=Qt);let Kt=Qt.get(zt);if(Kt!==void 0){if(et.currentProgram===Kt&&et.lightsStateVersion===It)return mf(F,Ot),Kt}else Ot.uniforms=K.getUniforms(F),F.onBeforeCompile(Ot,T),Kt=K.acquireProgram(Ot,zt),Qt.set(zt,Kt),et.uniforms=Ot.uniforms;let Zt=et.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Zt.clippingPlanes=O.uniform),mf(F,Ot),et.needsLights=mx(F),et.lightsStateVersion=It,et.needsLights&&(Zt.ambientLightColor.value=Z.state.ambient,Zt.lightProbe.value=Z.state.probe,Zt.directionalLights.value=Z.state.directional,Zt.directionalLightShadows.value=Z.state.directionalShadow,Zt.spotLights.value=Z.state.spot,Zt.spotLightShadows.value=Z.state.spotShadow,Zt.rectAreaLights.value=Z.state.rectArea,Zt.ltc_1.value=Z.state.rectAreaLTC1,Zt.ltc_2.value=Z.state.rectAreaLTC2,Zt.pointLights.value=Z.state.point,Zt.pointLightShadows.value=Z.state.pointShadow,Zt.hemisphereLights.value=Z.state.hemi,Zt.directionalShadowMap.value=Z.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Zt.spotShadowMap.value=Z.state.spotShadowMap,Zt.spotLightMatrix.value=Z.state.spotLightMatrix,Zt.spotLightMap.value=Z.state.spotLightMap,Zt.pointShadowMap.value=Z.state.pointShadowMap,Zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=Kt,et.uniformsList=null,Kt}function pf(F){if(F.uniformsList===null){let Y=F.currentProgram.getUniforms();F.uniformsList=jr.seqWithValue(Y.seq,F.uniforms)}return F.uniformsList}function mf(F,Y){let tt=Et.get(F);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.batchingColor=Y.batchingColor,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.instancingMorph=Y.instancingMorph,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function fx(F,Y,tt,et,Z){Y.isScene!==!0&&(Y=xt),$t.resetTextureUnits();let yt=Y.fog,It=et.isMeshStandardMaterial?Y.environment:null,Ot=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ss,zt=(et.isMeshStandardMaterial?ce:ve).get(et.envMap||It),Qt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Kt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!tt.morphAttributes.position,fe=!!tt.morphAttributes.normal,Ee=!!tt.morphAttributes.color,Ve=Ui;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ve=T.toneMapping);let Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ce=Fe!==void 0?Fe.length:0,jt=Et.get(et),Be=g.state.lights;if(st===!0&&(W===!0||F!==b)){let gn=F===b&&et.id===A;O.setState(et,F,gn)}let be=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Be.state.version||jt.outputColorSpace!==Ot||Z.isBatchedMesh&&jt.batching===!1||!Z.isBatchedMesh&&jt.batching===!0||Z.isBatchedMesh&&jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&jt.instancing===!1||!Z.isInstancedMesh&&jt.instancing===!0||Z.isSkinnedMesh&&jt.skinning===!1||!Z.isSkinnedMesh&&jt.skinning===!0||Z.isInstancedMesh&&jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&jt.instancingMorph===!1&&Z.morphTexture!==null||jt.envMap!==zt||et.fog===!0&&jt.fog!==yt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==O.numPlanes||jt.numIntersection!==O.numIntersection)||jt.vertexAlphas!==Qt||jt.vertexTangents!==Kt||jt.morphTargets!==Zt||jt.morphNormals!==fe||jt.morphColors!==Ee||jt.toneMapping!==Ve||jt.morphTargetsCount!==Ce)&&(be=!0):(be=!0,jt.__version=et.version);let Tn=jt.currentProgram;be===!0&&(Tn=Ia(et,Y,Z));let dr=!1,An=!1,uo=!1,Oe=Tn.getUniforms(),Nn=jt.uniforms;if(At.useProgram(Tn.program)&&(dr=!0,An=!0,uo=!0),et.id!==A&&(A=et.id,An=!0),dr||b!==F){At.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Oe.setValue(B,"projectionMatrix",F.projectionMatrix),Oe.setValue(B,"viewMatrix",F.matrixWorldInverse);let _n=Oe.map.cameraPosition;_n!==void 0&&_n.setValue(B,nt.setFromMatrixPosition(F.matrixWorld)),Ft.logarithmicDepthBuffer&&Oe.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Oe.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,An=!0,uo=!0)}if(Z.isSkinnedMesh){Oe.setOptional(B,Z,"bindMatrix"),Oe.setOptional(B,Z,"bindMatrixInverse");let gn=Z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Oe.setValue(B,"boneTexture",gn.boneTexture,$t))}Z.isBatchedMesh&&(Oe.setOptional(B,Z,"batchingTexture"),Oe.setValue(B,"batchingTexture",Z._matricesTexture,$t),Oe.setOptional(B,Z,"batchingIdTexture"),Oe.setValue(B,"batchingIdTexture",Z._indirectTexture,$t),Oe.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Oe.setValue(B,"batchingColorTexture",Z._colorsTexture,$t));let Bn=tt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Q.update(Z,tt,Tn),(An||jt.receiveShadow!==Z.receiveShadow)&&(jt.receiveShadow=Z.receiveShadow,Oe.setValue(B,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Nn.envMap.value=zt,Nn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(Nn.envMapIntensity.value=Y.environmentIntensity),An&&(Oe.setValue(B,"toneMappingExposure",T.toneMappingExposure),jt.needsLights&&px(Nn,uo),yt&&et.fog===!0&&rt.refreshFogUniforms(Nn,yt),rt.refreshMaterialUniforms(Nn,et,U,R,g.state.transmissionRenderTarget[F.id]),jr.upload(B,pf(jt),Nn,$t)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(jr.upload(B,pf(jt),Nn,$t),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Oe.setValue(B,"center",Z.center),Oe.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Oe.setValue(B,"normalMatrix",Z.normalMatrix),Oe.setValue(B,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let gn=et.uniformsGroups;for(let _n=0,Sh=gn.length;_n<Sh;_n++){let gs=gn[_n];Mt.update(gs,Tn),Mt.bind(gs,Tn)}}return Tn}function px(F,Y){F.ambientLightColor.needsUpdate=Y,F.lightProbe.needsUpdate=Y,F.directionalLights.needsUpdate=Y,F.directionalLightShadows.needsUpdate=Y,F.pointLights.needsUpdate=Y,F.pointLightShadows.needsUpdate=Y,F.spotLights.needsUpdate=Y,F.spotLightShadows.needsUpdate=Y,F.rectAreaLights.needsUpdate=Y,F.hemisphereLights.needsUpdate=Y}function mx(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,Y,tt){let et=Et.get(F);et.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Et.get(F.texture).__webglTexture=Y,Et.get(F.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Y){let tt=Et.get(F);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0};let gx=B.createFramebuffer();this.setRenderTarget=function(F,Y=0,tt=0){E=F,w=Y,y=tt;let et=!0,Z=null,yt=!1,It=!1;if(F){let zt=Et.get(F);if(zt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(zt.__webglFramebuffer===void 0)$t.setupRenderTarget(F);else if(zt.__hasExternalTextures)$t.rebindTextures(F,Et.get(F.texture).__webglTexture,Et.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Zt=F.depthTexture;if(zt.__boundDepthTexture!==Zt){if(Zt!==null&&Et.has(Zt)&&(F.width!==Zt.image.width||F.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(F)}}let Qt=F.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(It=!0);let Kt=Et.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?Z=Kt[Y][tt]:Z=Kt[Y],yt=!0):F.samples>0&&$t.useMultisampledRTT(F)===!1?Z=Et.get(F).__webglMultisampledFramebuffer:Array.isArray(Kt)?Z=Kt[tt]:Z=Kt,M.copy(F.viewport),C.copy(F.scissor),P=F.scissorTest}else M.copy(j).multiplyScalar(U).floor(),C.copy(ft).multiplyScalar(U).floor(),P=Pt;if(tt!==0&&(Z=gx),At.bindFramebuffer(B.FRAMEBUFFER,Z)&&et&&At.drawBuffers(F,Z),At.viewport(M),At.scissor(C),At.setScissorTest(P),yt){let zt=Et.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,tt)}else if(It){let zt=Y;for(let Qt=0;Qt<F.textures.length;Qt++){let Kt=Et.get(F.textures[Qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Qt,Kt.__webglTexture,tt,zt)}}else if(F!==null&&tt!==0){let zt=Et.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,tt)}A=-1},this.readRenderTargetPixels=function(F,Y,tt,et,Z,yt,It,Ot=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),zt){At.bindFramebuffer(B.FRAMEBUFFER,zt);try{let Qt=F.textures[Ot],Kt=Qt.format,Zt=Qt.type;if(!Ft.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=F.width-et&&tt>=0&&tt<=F.height-Z&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(Y,tt,et,Z,_t.convert(Kt),_t.convert(Zt),yt))}finally{let Qt=E!==null?Et.get(E).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(F,Y,tt,et,Z,yt,It,Ot=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),zt)if(Y>=0&&Y<=F.width-et&&tt>=0&&tt<=F.height-Z){At.bindFramebuffer(B.FRAMEBUFFER,zt);let Qt=F.textures[Ot],Kt=Qt.format,Zt=Qt.type;if(!Ft.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(Y,tt,et,Z,_t.convert(Kt),_t.convert(Zt),0);let Ee=E!==null?Et.get(E).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Ee);let Ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bp(B,Ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.deleteBuffer(fe),B.deleteSync(Ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Y=null,tt=0){let et=Math.pow(2,-tt),Z=Math.floor(F.image.width*et),yt=Math.floor(F.image.height*et),It=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;$t.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,It,Ot,Z,yt),At.unbindTexture()};let xx=B.createFramebuffer(),yx=B.createFramebuffer();this.copyTextureToTexture=function(F,Y,tt=null,et=null,Z=0,yt=null){yt===null&&(Z!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=Z,Z=0):yt=0);let It,Ot,zt,Qt,Kt,Zt,fe,Ee,Ve,Fe=F.isCompressedTexture?F.mipmaps[yt]:F.image;if(tt!==null)It=tt.max.x-tt.min.x,Ot=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,Qt=tt.min.x,Kt=tt.min.y,Zt=tt.isBox3?tt.min.z:0;else{let Bn=Math.pow(2,-Z);It=Math.floor(Fe.width*Bn),Ot=Math.floor(Fe.height*Bn),F.isDataArrayTexture?zt=Fe.depth:F.isData3DTexture?zt=Math.floor(Fe.depth*Bn):zt=1,Qt=0,Kt=0,Zt=0}et!==null?(fe=et.x,Ee=et.y,Ve=et.z):(fe=0,Ee=0,Ve=0);let Ce=_t.convert(Y.format),jt=_t.convert(Y.type),Be;Y.isData3DTexture?($t.setTexture3D(Y,0),Be=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($t.setTexture2DArray(Y,0),Be=B.TEXTURE_2D_ARRAY):($t.setTexture2D(Y,0),Be=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);let be=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),dr=B.getParameter(B.UNPACK_SKIP_PIXELS),An=B.getParameter(B.UNPACK_SKIP_ROWS),uo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Fe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Fe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Zt);let Oe=F.isDataArrayTexture||F.isData3DTexture,Nn=Y.isDataArrayTexture||Y.isData3DTexture;if(F.isDepthTexture){let Bn=Et.get(F),gn=Et.get(Y),_n=Et.get(Bn.__renderTarget),Sh=Et.get(gn.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,Sh.__webglFramebuffer);for(let gs=0;gs<zt;gs++)Oe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(F).__webglTexture,Z,Zt+gs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(Y).__webglTexture,yt,Ve+gs)),B.blitFramebuffer(Qt,Kt,It,Ot,fe,Ee,It,Ot,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||F.isRenderTargetTexture||Et.has(F)){let Bn=Et.get(F),gn=Et.get(Y);At.bindFramebuffer(B.READ_FRAMEBUFFER,xx),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,yx);for(let _n=0;_n<zt;_n++)Oe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,Z,Zt+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,Z),Nn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,yt,Ve+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,yt),Z!==0?B.blitFramebuffer(Qt,Kt,It,Ot,fe,Ee,It,Ot,B.COLOR_BUFFER_BIT,B.NEAREST):Nn?B.copyTexSubImage3D(Be,yt,fe,Ee,Ve+_n,Qt,Kt,It,Ot):B.copyTexSubImage2D(Be,yt,fe,Ee,Qt,Kt,It,Ot);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Nn?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Be,yt,fe,Ee,Ve,It,Ot,zt,Ce,jt,Fe.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,yt,fe,Ee,Ve,It,Ot,zt,Ce,Fe.data):B.texSubImage3D(Be,yt,fe,Ee,Ve,It,Ot,zt,Ce,jt,Fe):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,fe,Ee,It,Ot,Ce,jt,Fe.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,fe,Ee,Fe.width,Fe.height,Ce,Fe.data):B.texSubImage2D(B.TEXTURE_2D,yt,fe,Ee,It,Ot,Ce,jt,Fe);B.pixelStorei(B.UNPACK_ROW_LENGTH,be),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dr),B.pixelStorei(B.UNPACK_SKIP_ROWS,An),B.pixelStorei(B.UNPACK_SKIP_IMAGES,uo),yt===0&&Y.generateMipmaps&&B.generateMipmap(Be),At.unbindTexture()},this.initRenderTarget=function(F){Et.get(F).__webglFramebuffer===void 0&&$t.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?$t.setTextureCube(F,0):F.isData3DTexture?$t.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?$t.setTexture2DArray(F,0):$t.setTexture2D(F,0),At.unbindTexture()},this.resetState=function(){w=0,y=0,E=null,At.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Xe=n=>globalThis.gargantuaFiles?.[n]||(n.startsWith("music/")?"":"assets/")+n,Ic;function Pc(){return Ic||(Ic=new ci().load(Xe("stars.webp")),Ic.wrapS=sn),Ic}var me={device:null,queue:null,adapter:null,context:null,canvas:null,format:"bgra8unorm",features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:n=null,requiredLimits:t={},headless:e=!1}={}){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");let i=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("No WebGPU adapter found.");this.adapter=i;let s=i.limits,r={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:1024*1024*1024,maxStorageBufferBindingSize:512*1024*1024,...t},o={};for(let h in r)s[h]!==void 0&&(o[h]=Math.min(r[h],s[h]));let c=["float32-filterable","timestamp-query","rg11b10ufloat-renderable","float32-blendable","shader-f16","clip-distances"].filter(h=>i.features.has(h));this.features=new Set(c),this.hasTimestamp=this.features.has("timestamp-query"),this.hasFloat32Filterable=this.features.has("float32-filterable");let l=await i.requestDevice({requiredFeatures:c,requiredLimits:o});return this.device=l,this.queue=l.queue,this.limits=l.limits,l.lost.then(h=>console.error("WebGPU device lost:",h.message)),l.addEventListener&&l.addEventListener("uncapturederror",h=>console.error("WebGPU:",h.error.message.split(`
`).slice(0,6).join(`
`))),n&&!e&&(this.canvas=n,this.context=n.getContext("webgpu"),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:l,format:this.format,alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let n=this.device,t=i=>n.createSampler(i),e={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"};this.samplers={linearRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),linearClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),linearMirror:t({...e,addressModeU:"mirror-repeat",addressModeV:"mirror-repeat",addressModeW:"mirror-repeat"}),anisoRepeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:8}),aniso4Repeat:t({...e,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",maxAnisotropy:4}),anisoClamp:t({...e,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",maxAnisotropy:8}),nearestClamp:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),nearestRepeat:t({magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),shadow:t({magFilter:"linear",minFilter:"linear",compare:"less",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||(this.encoder=this.device.createCommandEncoder()),this.encoder},submit(){if(!this.encoder)return;let n=this._submitHooks;this._submitHooks=[];for(let t of n)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of n)t.after&&t.after()},onSubmit(n,t){this._submitHooks.push({before:n,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(n){return this._async(n,"render")},computePipeline(n){return this._async(n,"compute")},_async(n,t){let e={pipeline:null,label:n.label,desc:n,kind:t,failed:!1},i=Promise.resolve().then(()=>e.pipeline?void 0:(t==="render"?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,n).then(r=>{e.pipeline||(e.pipeline=r),e.desc=null},r=>{e.failed=!0,console.error(`WebGPU: pipeline "${n.label}" failed: ${r.message.split(`
`).slice(0,6).join(`
`)}`)})).finally(()=>this._pending.delete(i));return this._pending.add(i),e},ready(n){return n.pipeline||n.failed||(this.syncCompiles.push(n.label),n.pipeline=n.kind==="render"?this.device.createRenderPipeline(n.desc):this.device.createComputePipeline(n.desc)),n.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(n,t,e){let i=this.getEncoder().beginComputePass({label:n,timestampWrites:e});t(i),i.end()}},Zb={r8unorm:{bytes:1,sample:"float"},rg8unorm:{bytes:2,sample:"float"},rgba8unorm:{bytes:4,sample:"float"},"rgba8unorm-srgb":{bytes:4,sample:"float"},bgra8unorm:{bytes:4,sample:"float"},r16float:{bytes:2,sample:"float"},rg16float:{bytes:4,sample:"float"},rgba16float:{bytes:8,sample:"float"},rg11b10ufloat:{bytes:4,sample:"float"},r32float:{bytes:4,sample:"unfilterable-float"},rg32float:{bytes:8,sample:"unfilterable-float"},rgba32float:{bytes:16,sample:"unfilterable-float"},r32uint:{bytes:4,sample:"uint"},rg32uint:{bytes:8,sample:"uint"},rgba32uint:{bytes:16,sample:"uint"},r32sint:{bytes:4,sample:"sint"},r8uint:{bytes:1,sample:"uint"},rgba8uint:{bytes:4,sample:"uint"},depth32float:{bytes:4,sample:"depth"},depth24plus:{bytes:4,sample:"depth"},"depth24plus-stencil8":{bytes:4,sample:"depth"}};function qu(n){let t=Zb[n];if(!t)throw new Error("Unknown texture format "+n);return t}function ym(n){let t=qu(n).sample;return t==="unfilterable-float"&&me.hasFloat32Filterable?"float":t}var $b=0,Gs=class{constructor(t={}){this.id=$b++,this.label=t.label||t.name||"texture"+this.id,this.width=Math.max(1,t.width||1),this.height=Math.max(1,t.height||1),this.depth=Math.max(1,t.depth||(t.dimension==="cube"?6:1)),this.dimension=t.dimension||"2d",this.format=t.format||"rgba8unorm",this.mipsOption=t.mips??!1,this.sampleCount=t.sampleCount||1;let e=t.usage||["sample","copyDst"];this.usageList=e,this.sampler=t.sampler||"linearClamp",this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,t.data&&(this.pendingData=t.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension==="3d"?this.depth:1)))+1:typeof this.mipsOption=="number"?this.mipsOption:1}get usage(){let t=0;for(let e of this.usageList)t|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[e];return this.mipLevelCount>1&&(t|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),t}get isDepth(){return this.format.startsWith("depth")}get sampleType(){return ym(this.format)}wgslType(t=this.defaultViewDimension){let e=this.sampleType;if(e==="depth")return{"2d":"texture_depth_2d","2d-array":"texture_depth_2d_array",cube:"texture_depth_cube"}[t];let i=e==="uint"?"u32":e==="sint"?"i32":"f32";return`texture_${t.replace("-","_")}<${i}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let t=this.dimension==="3d"?"3d":"2d";if(this.gpu=me.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:t,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(t=null){let e=this.getGPU(),i=t?JSON.stringify(t):"",s=this._views.get(i);return s||(s=e.createView({label:this.label+i,dimension:t?.dimension||this.defaultViewDimension,...t||{}}),this._views.set(i,s)),s}resize(t,e,i=this.depth){if(t=Math.max(1,Math.floor(t)),e=Math.max(1,Math.floor(e)),t===this.width&&e===this.height&&i===this.depth&&this.gpu)return!1;if(this.width=t,this.height=e,this.depth=i,this.gpu){let s=this.gpu;me.onSubmit(null,()=>s.destroy()),this.gpu=null}return this._create(),!0}upload(t,{mip:e=0,layer:i=0,layers:s=null,width:r=null,height:o=null,x:a=0,y:c=0}={}){if(!this.gpu){if(e===0&&i===0&&!r){this.pendingData=t,this.getGPU();return}this.getGPU()}let l=qu(this.format).bytes,h=r||Math.max(1,this.width>>e),u=o||Math.max(1,this.height>>e),p=s||(this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth-i),d=t instanceof ArrayBuffer?t:t.buffer,f=t instanceof ArrayBuffer?0:t.byteOffset;me.queue.writeTexture({texture:this.gpu,mipLevel:e,origin:{x:a,y:c,z:i}},d,{offset:f,bytesPerRow:h*l,rowsPerImage:u},{width:h,height:u,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}};var vm={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function jb(n){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(n);if(!t||!vm[t[1]])throw new Error("Unsupported uniform type "+n);let e=vm[t[1]],i=t[2]?Number(t[2]):0;if(i&&e.align<16)throw new Error(`uniform array ${n}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:e,count:i}}function _m(n,t,e,i,s,r){let{base:o}=s,a=o.int?e:o.uint?t:n;if(typeof r=="number"||typeof r=="boolean"){a[i]=Number(r);return}if(r!=null){if(r.isMatrix4||r.isMatrix3){let c=r.elements;if(o.mat3)if(c.length===9)for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*3+h];else for(let l=0;l<3;l++)for(let h=0;h<3;h++)n[i+l*4+h]=c[l*4+h];else for(let l=0;l<16;l++)n[i+l]=c[l];return}if(r.isColor){a[i]=r.r,a[i+1]=r.g,a[i+2]=r.b,o.n===4&&(a[i+3]=1);return}if(r.isVector2){a[i]=r.x,a[i+1]=r.y;return}if(r.isVector3){a[i]=r.x,a[i+1]=r.y,a[i+2]=r.z;return}if(r.isVector4||r.isQuaternion){a[i]=r.x,a[i+1]=r.y,a[i+2]=r.z,a[i+3]=r.w;return}if(ArrayBuffer.isView(r)||Array.isArray(r)){for(let c=0;c<Math.min(r.length,o.n);c++)a[i+c]=r[c];return}throw new Error("Cannot write uniform value "+r)}}var Qb=0,as=class{constructor(t,e,{label:i}={}){this.structName=t,this.label=i||t,this.id=Qb++,this.layout={},this.fields={},this.order=[];let s=0,r=16;for(let a in e){let c=e[a],l=Array.isArray(c)?c[0]:c,h=Array.isArray(c)?c[1]:void 0,u=jb(l),p=u.base.align;r=Math.max(r,p),s=Math.ceil(s/p)*p;let d=u.count?Math.ceil(u.base.size/16)*16:u.base.size,f=u.count?d*u.count:u.base.size;this.layout[a]={offset:s,type:u,typeStr:l,stride:d,size:f},this.order.push(a),this.fields[a]={value:h!==void 0?h:Kb(u)},s+=f}this.byteLength=Math.max(16,Math.ceil(s/r)*r),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let o=this;this.values=new Proxy({},{get:(a,c)=>o.fields[c]&&o.fields[c].value,set:(a,c,l)=>(o.set(c,l),!0)})}get wgsl(){let t=`struct ${this.structName} {
`;for(let e of this.order){let{type:i}=this.layout[e];t+=i.count?`	${e}: array<${i.name}, ${i.count}>,
`:`	${e}: ${i.name},
`}return t+`};
`}set(t,e){let i=this.fields[t];if(!i)throw new Error(`${this.structName}: no uniform ${t}`);i.value&&typeof i.value=="object"&&!Array.isArray(i.value)&&i.value.copy&&e&&e.constructor===i.value.constructor?i.value.copy(e):i.value=e}get(t){return this.fields[t].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:t,u32:e,i32:i,fields:s}=this,r=this._plan||this._makePlan();for(let o=0;o<r.length;o++){let{name:a,o:c,type:l,stride:h,count:u,n:p}=r[o],d=s[a].value;if(typeof d=="number"){(l.base.int?i:l.base.uint?e:t)[c]=d;continue}if(u){if(!d)continue;if(typeof d[0]=="number"){let f=l.base.int?i:l.base.uint?e:t,m=Math.min(u,d.length/p);for(let x=0;x<m;x++){let g=c+x*h,v=x*p,S=Math.min(p,d.length-v);for(let T=0;T<S;T++)f[g+T]=d[v+T]}}else{let f=Math.min(u,d.length);for(let m=0;m<f;m++)_m(t,e,i,c+m*h,l,d[m])}}else _m(t,e,i,c,l,d)}}_makePlan(){return this._plan=this.order.map(t=>{let{offset:e,type:i,stride:s}=this.layout[t];return{name:t,o:e/4,type:i,stride:s/4,count:i.count,n:i.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=me.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(4294967295)),this.buffer}upload(t){if(t!==void 0&&t===this._token&&this.buffer)return this.buffer;this._token=t;let e=this.getBuffer();this._pack();let i=this.u32,s=this._last,r=!1;for(let o=0;o<i.length;o++)if(i[o]!==s[o]){r=!0;break}return r&&(s.set(i),me.queue.writeBuffer(e,0,this.data)),e}};function Kb(n){return n.count?null:n.base.n===1?0:new Array(n.base.n).fill(0)}var Em=[["smpLinearRepeat","linearRepeat","filtering"],["smpLinearClamp","linearClamp","filtering"],["smpLinearMirror","linearMirror","filtering"],["smpAnisoRepeat","anisoRepeat","filtering"],["smpAnisoClamp","anisoClamp","filtering"],["smpAniso4Repeat","aniso4Repeat","filtering"],["smpNearestClamp","nearestClamp","non-filtering"],["smpNearestRepeat","nearestRepeat","non-filtering"],["smpShadow","shadow","comparison"]],Jb=0,kc=class{constructor({name:t,deps:e=[],code:i="",bindings:s={},uniforms:r=null,uniformName:o=null}){this.id=Jb++,this.name=t||"module"+this.id,this.deps=e.filter(Boolean),this.code=i,this.bindings={...s},r&&(this.bindings[o||t2(r.structName)]={uniform:r}),this.isShaderModule=!0}};function t2(n){return n[0].toLowerCase()+n.slice(1)}function e2(n){let t=[],e=new Set,i=s=>{if(!(!s||e.has(s))){e.add(s);for(let r of s.deps)i(r);t.push(s)}};for(let s of n)i(s);return t}function bm(n,t={}){let e=n.split(`
`),i=[],s=[],r=()=>s.length===0||s[s.length-1].active,o=a=>{a=a.trim();let c;if(c=/^!\s*(\w+)$/.exec(a))return!Mm(t[c[1]]);if(c=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(a)){let l=t[c[1]],h=c[3].replace(/^['"]|['"]$/g,"");switch(!isNaN(Number(h))&&typeof l=="number"&&(h=Number(h)),c[2]){case"==":return l==h;case"!=":return l!=h;case">=":return l>=h;case"<=":return l<=h;case">":return l>h;case"<":return l<h}}return/\|\|/.test(a)?a.split("||").some(l=>o(l)):/&&/.test(a)?a.split("&&").every(l=>o(l)):Mm(t[a])};for(let a of e){let c=a.trim(),l;if(l=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(c)){let h=r(),u;l[1]==="ifdef"?u=t[l[2].trim()]!==void 0:l[1]==="ifndef"?u=t[l[2].trim()]===void 0:u=o(l[2]),s.push({active:h&&u,taken:u,parent:h});continue}if(l=/^#elif\s+(.*)$/.exec(c)){let h=s[s.length-1],u=!h.taken&&o(l[1]);h.active=h.parent&&u,h.taken=h.taken||u;continue}if(c==="#else"){let h=s[s.length-1];h.active=h.parent&&!h.taken,h.taken=!0;continue}if(c==="#endif"){s.pop();continue}r()&&i.push(a)}if(s.length)throw new Error("preprocess: unterminated #if");return i.join(`
`)}function Mm(n){return n!=null&&n!==!1&&n!==0&&n!=="0"}function ti(n){return typeof n=="function"?n():n}function n2(n,t,e){let i=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,s=e==="compute"?GPUShaderStage.COMPUTE:i;if(t.uniform){let r=t.uniform;return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${r.structName};`,struct:r}}if(t.uniformBuffer)return{layout:{visibility:s,buffer:{type:"uniform"}},decl:`var<uniform> ${n}: ${t.wgslType};`};if(t.storage){let r=ti(t.storage),o=t.access||"read",a=t.wgslType||`array<${t.type||r.type}>`;return{layout:{visibility:e==="compute"?s:o==="read"?i:GPUShaderStage.FRAGMENT,buffer:{type:o==="read"?"read-only-storage":"storage"}},decl:`var<storage, ${o==="read"?"read":"read_write"}> ${n}: ${a};`}}if(t.storageTexture){let r=ti(t.storageTexture),o=t.access||"write",a=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:e==="compute"?s:GPUShaderStage.FRAGMENT,storageTexture:{access:o==="write"?"write-only":o==="read"?"read-only":"read-write",format:r.format,viewDimension:a}},decl:`var ${n}: texture_storage_${a.replace("-","_")}<${r.format}, ${o}>;`}}if(t.texture){let r=ti(t.texture),o=t.viewDimension||t.view?.dimension||r.defaultViewDimension,a=t.sampleType||r.sampleType,c=t.wgslType||r.wgslType(o);return t.sampleType==="unfilterable-float"&&r.isDepth&&(c=`texture_${o.replace("-","_")}<f32>`),{layout:{visibility:s,texture:{sampleType:a,viewDimension:o,multisampled:r.sampleCount>1}},decl:`var ${n}: ${c};`}}if(t.sampler)return{layout:{visibility:s,sampler:{type:t.samplerType||"filtering"}},decl:`var ${n}: ${t.samplerType==="comparison"?"sampler_comparison":"sampler"};`};throw new Error(`binding ${n}: unknown spec`)}function i2(n){if(n.uniform)return{buffer:n.uniform.getBuffer()};if(n.uniformBuffer)return{buffer:ti(n.uniformBuffer)};if(n.storage){let t=ti(n.storage),e=t.getGPU?t.getGPU():t;return n.offset!==void 0?{buffer:e,offset:n.offset,size:n.size}:{buffer:e}}if(n.storageTexture)return ti(n.storageTexture).view(n.view||{dimension:n.viewDimension||ti(n.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:n.mip||0});if(n.texture){let t=ti(n.texture);return n.view||n.viewDimension?t.view({...n.view||{},dimension:n.viewDimension||n.view.dimension}):t.view()}if(n.sampler)return typeof n.sampler=="string"?me.samplers[n.sampler]:n.sampler;throw new Error("unknown binding")}var Cm=0,Rm=1,Im=2,Pm=3,s2=4;function r2(n){return n.uniform?Cm:n.uniformBuffer?Rm:n.storage?Im:n.storageTexture||n.texture?Pm:s2}var o2=4,wm=new Map;function a2(n,t){let e=JSON.stringify(n),i=wm.get(e);return i||(i=me.device.createBindGroupLayout({label:t,entries:n}),wm.set(e,i)),i}var Qo=class{constructor(t,e,i="bindings",s=null,r=null){if(this.label=i,this.stage=e,this.names=Object.keys(t),this.specs=t,this.described=this.names.map(a=>n2(a,t[a],e)),s)for(let a=0;a<this.names.length;a++){let c=this.described[a].layout,l=s[this.names[a]];l==="fragment"&&c.visibility&GPUShaderStage.FRAGMENT&&(c.visibility=GPUShaderStage.FRAGMENT),l==="vertex"&&c.visibility&GPUShaderStage.VERTEX&&(c.visibility=GPUShaderStage.VERTEX)}if(r)for(let a=0;a<this.names.length;a++){let c=this.described[a];r.has(this.names[a])&&(c.layout.buffer={type:"read-only-storage"},c.decl=c.decl.replace(/^var<uniform>/,"var<storage, read>"))}this.layout=a2(this.described.map((a,c)=>({binding:c,...a.layout})),i),this.group=null;let o=this.names.length;this._specs=this.names.map(a=>t[a]),this._kinds=this._specs.map(r2),this._blocks=this._specs.filter(a=>a.uniform).map(a=>a.uniform),this._objs=new Array(o).fill(null),this._vers=new Array(o).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(t){return this.described.map((e,i)=>`@group(${t}) @binding(${i}) ${e.decl}`).join(`
`)}structs(){let t=[];for(let e of this.described)e.struct&&!t.includes(e.struct)&&t.push(e.struct);return t}getBindGroup(t){if(t!==void 0&&t===this._token&&this.group)return this.group;this._token=t;let e=this._specs,i=this._kinds,s=this._objs,r=this._vers,o=e.length;for(let h=0;h<o;h++){let u=e[h],p=null,d=0;switch(i[h]){case Cm:p=u.uniform;break;case Rm:p=ti(u.uniformBuffer);break;case Im:p=ti(u.storage),p.getGPU&&(p.getGPU(),d=p.version);break;case Pm:p=ti(u.storageTexture||u.texture),p&&p.getGPU&&(p.getGPU(),d=p.version);break;default:p=u.sampler}s[h]=p,r[h]=d}let a=this._blocks;for(let h=0;h<a.length;h++)a[h].upload(t);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let h=0;h<c.length;h++){let u=c[h];if(!(u===this._entry||!this._matches(u)))return this._entry=u,this.group=u.group,this.group}let l=new Array(o);for(let h=0;h<o;h++)l[h]={binding:h,resource:i2(e[h])};return this.group=me.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:s.slice(),vers:r.slice(),group:this.group},c.unshift(this._entry),c.length>o2&&c.pop(),this.group}_matches(t){let e=this._objs,i=this._vers,s=t.objs,r=t.vers;for(let o=0;o<e.length;o++)if(e[o]!==s[o]||i[o]!==r[o])return!1;return!0}},Xu=null,Kr=null;function km(n){Xu=n,Kr=null}function Lm(n){if(Kr||(Kr={}),!Kr[n]){let t={frame:{uniform:Xu}};for(let[e,i,s]of Em)t[e]={sampler:i,samplerType:s};Kr[n]=new Qo(t,n,"group0-"+n)}return Kr[n]}var Sm=new WeakMap;function Dm(n,t="render"){if(n===Xu)return Lm(t);let e=Sm.get(n);if(e||Sm.set(n,e={}),!e[t]){let i={frame:{uniform:n}};for(let[s,r,o]of Em)i[s]={sampler:r,samplerType:o};e[t]=new Qo(i,t,"group0-"+n.label)}return e[t]}function Fm({modules:n=[],bindings:t={},code:e="",defines:i={},stage:s="render",label:r="shader",header:o=""}){let a=e2(n),c={};for(let m of a)for(let x in m.bindings){if(c[x]&&c[x]!==m.bindings[x]&&!l2(c[x],m.bindings[x]))throw new Error(`${r}: binding ${x} declared twice (${m.name})`);c[x]=m.bindings[x]}for(let m in t)c[m]=t[m];let l=null,h=null;if(s==="render"&&/@vertex\s+fn\s+vs\b/.test(e)){let m="";for(let y of a)m+=y.code+`
`;let x=bm(m+e,i),g=Tm(x,"vs"),v=/@fragment\s+fn\s+fs\b/.test(x)?Tm(x,"fs"):null;l={};for(let y in c)!g.has(y)&&(!v||v.has(y))?l[y]="fragment":v&&!v.has(y)&&g.has(y)&&(l[y]="vertex");h=new Set;let S=me.limits||{},T=(S.maxUniformBuffersPerShaderStage||12)-2,_={vertex:S.maxStorageBuffersInVertexStage??4,fragment:S.maxStorageBuffersInFragmentStage??S.maxStorageBuffersPerShaderStage??8},w=(y,E)=>!l[y]||l[y]===E;for(let y of["fragment","vertex"]){let E=Object.keys(c).filter(M=>c[M].uniform&&w(M,y)&&!h.has(M)),A=Object.keys(c).filter(M=>(c[M].storage||h.has(M))&&w(M,y)).length;E.sort((M,C)=>(l[M]===y?0:1)-(l[C]===y?0:1));let b=E.length;for(let M of E){if(b<=T||A>=_[y])break;h.add(M),A++,b--}}}let u=new Qo(c,s,r+".g1",l,h),p=Lm(s),d=[...new Set([...p.structs(),...u.structs()])],f="";me.features.has("shader-f16")&&i.F16&&(f+=`enable f16;
`),i.CLIP_DISTANCES&&(f+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(o)||(f+=`diagnostic( off, derivative_uniformity );
`),f+=o,f+=d.map(m=>m.wgsl).join(`
`)+`
`,f+=p.declarations(0)+`
`,f+=u.declarations(1)+`
`;for(let m of a)f+=`// ---- ${m.name}
${m.code}
`;return f+=e,{code:bm(f,i),bindings:u,group0:p,modules:a}}function Tm(n,t){let e=new Map,i=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,s;for(;s=i.exec(n);){let c=n.indexOf("{",s.index);if(c<0)break;let l=0,h=c;for(;h<n.length;h++){let p=n[h];if(p==="{")l++;else if(p==="}"&&--l===0)break}(!/@(vertex|fragment|compute)[^;{}]*$/.test(n.slice(Math.max(0,s.index-80),s.index))||s[1]===t)&&e.set(s[1],n.slice(s.index,h+1)),i.lastIndex=h+1}let r=new Set,o=[t],a=new Set;for(;o.length;){let c=o.pop();if(!(a.has(c)||!e.has(c))){a.add(c);for(let l of e.get(c).match(/[A-Za-z_]\w*/g)||[])r.add(l),e.has(l)&&!a.has(l)&&o.push(l)}}return r}function l2(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length===i.length&&e.every(s=>n[s]===t[s])}var Am=new Map;function Um(n,t){let e=Am.get(n);return e||(e=me.device.createShaderModule({label:t,code:n}),Am.set(n,e),e.getCompilationInfo&&e.getCompilationInfo().then(i=>{let s=i.messages.filter(o=>o.type==="error");if(!s.length)return;let r=n.split(`
`);for(let o of s){let a=Math.max(0,o.lineNum-4),c=Math.min(r.length,o.lineNum+2),l=r.slice(a,c).map((h,u)=>`${a+u+1}${a+u+1===o.lineNum?">":" "} ${h}`).join(`
`);console.error(`WGSL error in ${t} (${o.lineNum}:${o.linePos}): ${o.message}
${l}`)}}),e)}var LT=Math.PI/180,DT=180/Math.PI,c2=[];for(let n=0;n<256;n++)c2[n]=(n<16?"0":"")+n.toString(16);var Wn=class n{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){return t===0?this.x=e:this.y=e,this}getComponent(t){return t===0?this.x:this.y}clone(){return new n(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wn.prototype.isVector2=!0;var pi=class n{constructor(t=0,e=0,i=0,s=1){this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback=h2}static slerpFlat(t,e,i,s,r,o,a){let c=new n().fromArray(i,s),l=new n().fromArray(r,o);c.slerp(l,a).toArray(t,e)}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos(i/2),c=Math.cos(s/2),l=Math.cos(r/2),h=Math.sin(i/2),u=Math.sin(s/2),p=Math.sin(r/2);switch(o){case"XYZ":this._x=h*c*l+a*u*p,this._y=a*u*l-h*c*p,this._z=a*c*p+h*u*l,this._w=a*c*l-h*u*p;break;case"YXZ":this._x=h*c*l+a*u*p,this._y=a*u*l-h*c*p,this._z=a*c*p-h*u*l,this._w=a*c*l+h*u*p;break;case"ZXY":this._x=h*c*l-a*u*p,this._y=a*u*l+h*c*p,this._z=a*c*p+h*u*l,this._w=a*c*l-h*u*p;break;case"ZYX":this._x=h*c*l-a*u*p,this._y=a*u*l+h*c*p,this._z=a*c*p-h*u*l,this._w=a*c*l+h*u*p;break;case"YZX":this._x=h*c*l+a*u*p,this._y=a*u*l+h*c*p,this._z=a*c*p-h*u*l,this._w=a*c*l-h*u*p;break;case"XZY":this._x=h*c*l-a*u*p,this._y=a*u*l-h*c*p,this._z=a*c*p+h*u*l,this._w=a*c*l+h*u*p;break;default:throw new Error("Quaternion.setFromEuler: unknown order "+o)}return e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(t)))))}rotateTowards(t,e){let i=this.angleTo(t);return i===0?this:this.slerp(t,Math.min(1,e/i))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z,c=t._x,l=t._y,h=t._z,u=t._w;if(a<0&&(c=-c,l=-l,h=-h,u=-u,a=-a),a>=1)return this;let p=1-a*a;if(p<=Number.EPSILON){let g=1-e;return this._w=g*o+e*u,this._x=g*i+e*c,this._y=g*s+e*l,this._z=g*r+e*h,this.normalize()}let d=Math.sqrt(p),f=Math.atan2(d,a),m=Math.sin((1-e)*f)/d,x=Math.sin(e*f)/d;return this._w=o*m+u*x,this._x=i*m+c*x,this._y=s*m+l*x,this._z=r*m+h*x,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this.set(t.getX(e),t.getY(e),t.getZ(e),t.getW(e))}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function h2(){}pi.prototype.isQuaternion=!0;var zm=new pi,se=class n{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){return t===0?this.x=e:t===1?this.y=e:this.z=e,this}getComponent(t){return t===0?this.x:t===1?this.y:this.z}clone(){return new n(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}applyEuler(t){return this.applyQuaternion(zm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){let e=this.dot(t)/(t.lengthSq()||1);return this.addScaledVector(t,-e)}reflect(t){return this.addScaledVector(t,-2*this.dot(t))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());return e===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(t)/e)))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.set(e,i,s)}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};se.prototype.isVector3=!0;var Hs=class n{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){return this["xyzw"[t]]=e,this}getComponent(t){return this["xyzw"[t]]}clone(){return new n(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hs.prototype.isVector4=!0;var Ws=2001,Yu=new se,ls=new se,Lc=new se,kn=new se,u2=new pi,Nm=new se(1,1,1),Bm=new se,ei=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x)}set(t,e,i,s,r,o,a,c,l,h,u,p,d,f,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)e[s]=i[s];return this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1)}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)}extractRotation(t){let e=this.elements,i=t.elements,s=1/Yu.setFromMatrixColumn(t,0).length(),r=1/Yu.setFromMatrixColumn(t,1).length(),o=1/Yu.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){return this.compose(Bm,u2.setFromEuler(t,!1),Nm)}makeRotationFromQuaternion(t){return this.compose(Bm,t,Nm)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ls.crossVectors(i,kn),ls.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ls.crossVectors(i,kn)),ls.normalize(),Lc.crossVectors(kn,ls),s[0]=ls.x,s[4]=Lc.x,s[8]=kn.x,s[1]=ls.y,s[5]=Lc.y,s[9]=kn.y,s[2]=ls.z,s[6]=Lc.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],d=i[13],f=i[2],m=i[6],x=i[10],g=i[14],v=i[3],S=i[7],T=i[11],_=i[15],w=s[0],y=s[4],E=s[8],A=s[12],b=s[1],M=s[5],C=s[9],P=s[13],k=s[2],z=s[6],D=s[10],R=s[14],U=s[3],H=s[7],N=s[11],j=s[15];return r[0]=o*w+a*b+c*k+l*U,r[4]=o*y+a*M+c*z+l*H,r[8]=o*E+a*C+c*D+l*N,r[12]=o*A+a*P+c*R+l*j,r[1]=h*w+u*b+p*k+d*U,r[5]=h*y+u*M+p*z+d*H,r[9]=h*E+u*C+p*D+d*N,r[13]=h*A+u*P+p*R+d*j,r[2]=f*w+m*b+x*k+g*U,r[6]=f*y+m*M+x*z+g*H,r[10]=f*E+m*C+x*D+g*N,r[14]=f*A+m*P+x*R+g*j,r[3]=v*w+S*b+T*k+_*U,r[7]=v*y+S*M+T*z+_*H,r[11]=v*E+S*C+T*D+_*N,r[15]=v*A+S*P+T*R+_*j,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<16;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],f=t[3],m=t[7],x=t[11],g=t[15],v=p*g-d*x,S=u*g-d*m,T=u*x-p*m,_=h*g-d*f,w=h*x-p*f,y=h*m-u*f;return e*(a*v-c*S+l*T)-i*(o*v-c*_+l*w)+s*(o*S-a*_+l*y)-r*(o*T-a*w+c*y)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],f=t[12],m=t[13],x=t[14],g=t[15],v=e*a-i*o,S=e*c-s*o,T=e*l-r*o,_=i*c-s*a,w=i*l-r*a,y=s*l-r*c,E=h*m-u*f,A=h*x-p*f,b=h*g-d*f,M=u*x-p*m,C=u*g-d*m,P=p*g-d*x,k=v*P-S*C+T*M+_*b-w*A+y*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return t[0]=(a*P-c*C+l*M)*z,t[1]=(s*C-i*P-r*M)*z,t[2]=(m*y-x*w+g*_)*z,t[3]=(p*w-u*y-d*_)*z,t[4]=(c*b-o*P-l*A)*z,t[5]=(e*P-s*b+r*A)*z,t[6]=(x*T-f*y-g*S)*z,t[7]=(h*y-p*T+d*S)*z,t[8]=(o*C-a*b+l*E)*z,t[9]=(i*b-e*C-r*E)*z,t[10]=(f*w-m*T+g*v)*z,t[11]=(u*T-h*w-d*v)*z,t[12]=(a*A-o*M-c*E)*z,t[13]=(e*M-i*A+s*E)*z,t[14]=(m*S-f*_-x*v)*z,t[15]=(h*_-u*S+p*v)*z,this}scale(t){let e=this.elements;return e[0]*=t.x,e[4]*=t.y,e[8]*=t.z,e[1]*=t.x,e[5]*=t.y,e[9]*=t.z,e[2]*=t.x,e[6]*=t.y,e[10]*=t.z,e[3]*=t.x,e[7]*=t.y,e[11]*=t.z,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1)}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1)}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1)}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,d=r*h,f=r*u,m=o*h,x=o*u,g=a*u,v=c*l,S=c*h,T=c*u,_=i.x,w=i.y,y=i.z;return s[0]=(1-(m+g))*_,s[1]=(d+T)*_,s[2]=(f-S)*_,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(p+g))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(f+S)*y,s[9]=(x-v)*y,s[10]=(1-(p+m))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Math.hypot(s[0],s[1],s[2]),o=Math.hypot(s[4],s[5],s[6]),a=Math.hypot(s[8],s[9],s[10]);this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14];let c=d2.copy(this),l=c.elements,h=1/r,u=1/o,p=1/a;return l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=u,l[5]*=u,l[6]*=u,l[8]*=p,l[9]*=p,l[10]*=p,e.setFromRotationMatrix(c),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ws,c=!0){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),f,m,x=o===1/0;if(c){if(a!==Ws)throw new Error("Matrix4.makePerspective: reversed depth requires WebGPU clip space");f=x?0:r/(o-r),m=x?r:o*r/(o-r)}else a===Ws?(f=x?-1:-o/(o-r),m=x?-r:-o*r/(o-r)):(f=x?-1:-(o+r)/(o-r),m=x?-2*r:-2*o*r/(o-r));return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ws,c=!0){let l=this.elements,h=1/(e-t),u=1/(i-s),p=1/(o-r),d=(e+t)*h,f=(i+s)*u,m,x;return c?(m=o*p,x=p):a===Ws?(m=-r*p,x=-p):(m=-(o+r)*p,x=-2*p),l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){for(let e=0;e<16;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;for(let s=0;s<16;s++)t[e+s]=i[s];return t}};ei.prototype.isMatrix4=!0;var d2=new ei;var Om=new ei,Vm=new pi,Jr=n=>Math.max(-1,Math.min(1,n)),Ko=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback=f2}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new n(this._x,this._y,this._z,this._order)}copy(t){return this.set(t._x,t._y,t._z,t._order)}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10],f=.9999999;switch(e){case"XYZ":this._y=Math.asin(Jr(a)),Math.abs(a)<f?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jr(h)),Math.abs(h)<f?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jr(p)),Math.abs(p)<f?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jr(u)),Math.abs(u)<f?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jr(c)),Math.abs(c)<f?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jr(o)),Math.abs(o)<f?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:throw new Error("Euler.setFromRotationMatrix: unknown order "+e)}return this._order=e,i&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Om.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Om,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function f2(){}Ko.DEFAULT_ORDER="XYZ";Ko.prototype.isEuler=!0;var qs=class n{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)e[s]=i[s];return this}clone(){return new n().fromArray(this.elements)}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10])}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],d=i[5],f=i[8],m=s[0],x=s[3],g=s[6],v=s[1],S=s[4],T=s[7],_=s[2],w=s[5],y=s[8];return r[0]=o*m+a*v+c*_,r[3]=o*x+a*S+c*w,r[6]=o*g+a*T+c*y,r[1]=l*m+h*v+u*_,r[4]=l*x+h*S+u*w,r[7]=l*g+h*T+u*y,r[2]=p*m+d*v+f*_,r[5]=p*x+d*S+f*w,r[8]=p*g+d*T+f*y,this}multiplyScalar(t){let e=this.elements;for(let i=0;i<9;i++)e[i]*=t;return this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,d=l*r-o*c,f=e*u+i*p+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=u*m,t[1]=(s*l-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=p*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}makeTranslation(t,e){return t.isVector2&&(e=t.y,t=t.x),this.set(1,0,t,0,1,e,0,0,1)}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1)}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1)}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1)}scale(t,e){return this.premultiply(Zu.makeScale(t,e))}rotate(t){return this.premultiply(Zu.makeRotation(-t))}translate(t,e){return this.premultiply(Zu.makeTranslation(t,e))}equals(t){for(let e=0;e<9;e++)if(this.elements[e]!==t.elements[e])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){for(let i=0;i<9;i++)t[e+i]=this.elements[i];return t}};qs.prototype.isMatrix3=!0;var Zu=new qs;var mi="srgb",ta="srgb-linear",Xs=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),Ln=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,Jo=n=>Math.max(0,Math.min(1,n)),p2=(n,t)=>(n%t+t)%t;function $u(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dc={h:0,s:0,l:0},gi=class n{constructor(t,e,i){this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){if(t===void 0)return this;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mi){return t=Math.floor(t),this.setRGB((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e)}setRGB(t,e,i,s=ta){return s===mi&&(t=Xs(t),e=Xs(e),i=Xs(i)),this.r=t,this.g=e,this.b=i,this}setHSL(t,e,i,s=ta){if(t=p2(t,1),e=Jo(e),i=Jo(i),e===0)return this.setRGB(i,i,i,s);let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;return this.setRGB($u(o,r,t+1/3),$u(o,r,t),$u(o,r,t-1/3),s)}setStyle(t,e=mi){let i;if(i=/^#([A-Fa-f\d]+)$/.exec(t)){let s=i[1];if(s.length===3)return this.setRGB(parseInt(s[0],16)/15,parseInt(s[1],16)/15,parseInt(s[2],16)/15,e);if(s.length===6)return this.setHex(parseInt(s,16),e)}else if(i=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t)){let s=i[2]==="%"?100:255;return this.setRGB(Math.min(1,i[1]/s),Math.min(1,i[3]/s),Math.min(1,i[4]/s),e)}else{if(i=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(t))return this.setHSL(i[1]/360,i[2]/100,i[3]/100,e);if(ju[t.toLowerCase()]!==void 0)return this.setHex(ju[t.toLowerCase()],e)}return console.warn("Color: unknown color "+t),this}clone(){return new n(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}copyLinearToSRGB(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(t=mi){let e=this.r,i=this.g,s=this.b;return t===mi&&(e=Ln(e),i=Ln(i),s=Ln(s)),Math.round(Jo(e)*255)*65536+Math.round(Jo(i)*255)*256+Math.round(Jo(s)*255)}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ta){let i=this.r,s=this.g,r=this.b;e===mi&&(i=Ln(i),s=Ln(s),r=Ln(r));let o=Math.max(i,s,r),a=Math.min(i,s,r),c=0,l=0,h=(a+o)/2;if(a!==o){let u=o-a;l=h<=.5?u/(o+a):u/(2-o-a),o===i?c=(s-r)/u+(s<r?6:0):o===s?c=(r-i)/u+2:c=(i-s)/u+4,c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ta){return t.r=this.r,t.g=this.g,t.b=this.b,e===mi&&(t.r=Ln(t.r),t.g=Ln(t.g),t.b=Ln(t.b)),t}getStyle(t=mi){let e=this.getRGB({},t);return`rgb(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)})`}offsetHSL(t,e,i){return this.getHSL(Dc),this.setHSL(Dc.h+t,Dc.s+e,Dc.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};gi.prototype.isColor=!0;var ju={black:0,white:16777215,red:16711680,green:32768,lime:65280,blue:255,yellow:16776960,cyan:65535,magenta:16711935,gray:8421504,grey:8421504,orange:16753920};gi.NAMES=ju;var xi=new se,Ni=Array.from({length:8},()=>new se),Ys=class n{constructor(t=new se(1/0,1/0,1/0),e=new se(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0;e<t.length;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0;e<t.count;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e of t)this.expandByPoint(e);return this}setFromCenterAndSize(t,e){return xi.copy(e).multiplyScalar(.5),this.min.copy(t).sub(xi),this.max.copy(t).add(xi),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new n().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e&&s!==void 0)for(let r=0;r<s.count;r++)this.expandByPoint(xi.fromBufferAttribute(s,r).applyMatrix4(t.matrixWorld));else i.boundingBox===null&&i.computeBoundingBox(),Gm.copy(i.boundingBox).applyMatrix4(t.matrixWorld),this.union(Gm)}for(let s of t.children)this.expandByObject(s,e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i,s=t.normal;return s.x>0?(e=s.x*this.min.x,i=s.x*this.max.x):(e=s.x*this.max.x,i=s.x*this.min.x),s.y>0?(e+=s.y*this.min.y,i+=s.y*this.max.y):(e+=s.y*this.max.y,i+=s.y*this.min.y),s.z>0?(e+=s.z*this.min.z,i+=s.z*this.max.z):(e+=s.z*this.max.z,i+=s.z*this.min.z),e<=-t.constant&&i>=-t.constant}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?(t.makeEmpty(),t):(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5,t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;let e=this.min,i=this.max;return Ni[0].set(e.x,e.y,e.z).applyMatrix4(t),Ni[1].set(e.x,e.y,i.z).applyMatrix4(t),Ni[2].set(e.x,i.y,e.z).applyMatrix4(t),Ni[3].set(e.x,i.y,i.z).applyMatrix4(t),Ni[4].set(i.x,e.y,e.z).applyMatrix4(t),Ni[5].set(i.x,e.y,i.z).applyMatrix4(t),Ni[6].set(i.x,i.y,e.z).applyMatrix4(t),Ni[7].set(i.x,i.y,i.z).applyMatrix4(t),this.setFromPoints(Ni)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};Ys.prototype.isBox3=!0;var Gm=new Ys;var m2=new Ys,Qu=new se,ea=class n{constructor(t=new se,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){e!==void 0?this.center.copy(e):m2.setFromPoints(t).getCenter(this.center);let i=0;for(let s of t)i=Math.max(i,this.center.distanceToSquared(s));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}clone(){return new n().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&e.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),e}getBoundingBox(t){return this.isEmpty()?t.makeEmpty():(t.set(this.center,this.center),t.expandByScalar(this.radius))}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qu.subVectors(t,this.center);let e=Qu.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qu,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t);let e=this.center.distanceTo(t.center);if(e+t.radius<=this.radius)return this;if(e+this.radius<=t.radius)return this.copy(t);let i=(e+this.radius+t.radius)*.5;return this.center.lerp(t.center,(i-this.radius)/e),this.radius=i,this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}};ea.prototype.isSphere=!0;var Hm=new se,g2=new se,x2=new qs,na=class n{constructor(t=new se(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(t),this}setFromCoplanarPoints(t,e,i){let s=Hm.subVectors(i,e).cross(g2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t)}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}clone(){return new n().copy(this)}normalize(){let t=this.normal.length();if(t===0)return this;let e=1/t;return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}applyMatrix4(t,e){let i=e||x2.getNormalMatrix(t),s=this.coplanarPoint(Hm).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}};na.prototype.isPlane=!0;var Fc=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}getPoint(){throw new Error("Curve.getPoint() not implemented")}getPointAt(t,e){return this.getPoint(this.getUtoTmapping(t),e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[0],i=this.getPoint(0),s=0;for(let r=1;r<=t;r++){let o=this.getPoint(r/t);s+=o.distanceTo(i),e.push(s),i=o}return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=i.length,r=e!==null?e:t*i[s-1],o=0,a=s-1;for(;o<=a;){let u=Math.floor(o+(a-o)/2),p=i[u]-r;if(p<0)o=u+1;else if(p>0)a=u-1;else{a=u;break}}let c=a;if(i[c]===r)return c/(s-1);let l=i[c],h=i[c+1];return(c+(r-l)/(h-l))/(s-1)}getTangent(t,e=new se){let s=Math.max(0,t-1e-4),r=Math.min(1,t+1e-4),o=this.getPoint(s),a=this.getPoint(r);return e.copy(a).sub(o).normalize()}getTangentAt(t,e){return this.getTangent(this.getUtoTmapping(t),e)}computeFrenetFrames(t,e){let i=new se,s=[],r=[],o=[],a=new se,c=new ei;for(let d=0;d<=t;d++)s[d]=this.getTangentAt(d/t,new se);r[0]=new se,o[0]=new se;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Math.max(-1,Math.min(1,s[d-1].dot(s[d]))));r[d].applyMatrix4(c.makeRotationAxis(a,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Math.max(-1,Math.min(1,r[0].dot(r[t]))))/t;s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}};function Wm(n,t,e,i,s){n[0]=t,n[1]=i,n[2]=-3*t+3*e-2*i-s,n[3]=2*t-2*e+i+s}function Ku(n,t,e,i,s,r){Wm(n,e,i,r*(i-t),r*(s-e))}function Ju(n,t,e,i,s,r,o,a){let c=(e-t)/r-(i-t)/(r+o)+(i-e)/o,l=(i-e)/o-(s-e)/(o+a)+(s-i)/a;c*=o,l*=o,Wm(n,e,i,c,l)}var td=(n,t)=>n[0]+t*(n[1]+t*(n[2]+t*n[3])),ed=[0,0,0,0],nd=[0,0,0,0],id=[0,0,0,0],v2=new se,_2=new se,Uc=class n extends Fc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new se){let i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:c=v2.subVectors(i[0],i[1]).add(i[0]);let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:l=_2.subVectors(i[s-1],i[s-2]).add(i[s-1]),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);f<1e-4&&(f=1),d<1e-4&&(d=f),m<1e-4&&(m=f),Ju(ed,c.x,h.x,u.x,l.x,d,f,m),Ju(nd,c.y,h.y,u.y,l.y,d,f,m),Ju(id,c.z,h.z,u.z,l.z,d,f,m)}else Ku(ed,c.x,h.x,u.x,l.x,this.tension),Ku(nd,c.y,h.y,u.y,l.y,this.tension),Ku(id,c.z,h.z,u.z,l.z,this.tension);return e.set(td(ed,a),td(nd,a),td(id,a))}copy(t){return super.copy(t),this.points=t.points.map(e=>e.clone()),this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}clone(){return new n().copy(this)}};Uc.prototype.isCatmullRomCurve3=!0;var b2=new Float32Array(1),DA=new Uint32Array(b2.buffer);var M2={view:"mat4x4f",proj:"mat4x4f",viewProj:"mat4x4f",invView:"mat4x4f",invProj:"mat4x4f",invViewProj:"mat4x4f",viewProjNoJitter:"mat4x4f",prevViewProjNoJitter:"mat4x4f",cameraPos:["vec3f",new se],near:["f32",.1],prevCameraPos:["vec3f",new se],far:["f32",6e4],resolution:["vec2f",new Wn(1,1)],invResolution:["vec2f",new Wn(1,1)],outputResolution:["vec2f",new Wn(1,1)],jitter:["vec2f",new Wn],prevJitter:["vec2f",new Wn],frameIndex:["u32",0],time:["f32",0],dt:["f32",1/60],seaLevel:["f32",0],sunDir:["vec3f",new se(.3,.6,-.7).normalize()],night:["f32",0],sunColor:["vec3f",new gi(1,1,1)],exposure:["f32",1],skyIrradiance:["vec3f",new gi(.3,.4,.6)],cameraUnderwater:["f32",0],horizonColor:["vec3f",new gi(.6,.7,.8)],cameraWaterHeight:["f32",0],waterAbsorption:["vec3f",new se(.42,.075,.035)],windSpeed:["f32",7],waterScattering:["vec3f",new se(.012,.018,.024)],envIntensity:["f32",1],windDir:["vec2f",new Wn(.35,.94).normalize()],reversedDepth:["f32",1],pad0:["f32",0],debug:["vec4f",new Hs]};var ia=new as("Frame",M2,{label:"frame"});km(ia);var mn=ia.fields,mE={time:mn.time,dt:mn.dt,seaLevel:mn.seaLevel,sunDir:mn.sunDir,sunColor:mn.sunColor,skyIrradiance:mn.skyIrradiance,horizonColor:mn.horizonColor,waterAbsorption:mn.waterAbsorption,waterScattering:mn.waterScattering,cameraUnderwater:mn.cameraUnderwater,cameraWaterHeight:mn.cameraWaterHeight,exposure:mn.exposure,windDir:mn.windDir,windSpeed:mn.windSpeed,night:mn.night,envIntensity:mn.envIntensity};var gE=new ei;var qm=new kc({name:"common",code:`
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
`});function Xm(n){if(!n||n==="none")return;if(typeof n=="object")return n;let t=(e,i,s="add")=>({srcFactor:e,dstFactor:i,operation:s});switch(n){case"normal":return{color:t("src-alpha","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"premultiplied":return{color:t("one","one-minus-src-alpha"),alpha:t("one","one-minus-src-alpha")};case"additive":return{color:t("src-alpha","one"),alpha:t("zero","one")};case"add":return{color:t("one","one"),alpha:t("one","one")};case"multiply":return{color:t("dst","zero"),alpha:t("zero","one")};case"min":return{color:t("one","one","min"),alpha:t("one","one","min")};case"max":return{color:t("one","one","max"),alpha:t("one","one","max")}}throw new Error("unknown blending "+n)}var w2=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Zs=class{constructor({label:t="fullscreen",modules:e=[],bindings:i={},code:s,colorFormats:r=["rgba16float"],blend:o="none",defines:a={},depthFormat:c=null,depthCompare:l="always",depthWrite:h=!1,depth:u=0,writeMasks:p=null,blends:d=null}){this.label=t,this.colorFormats=r;let f=s.includes("@fragment")?s:`${s}
@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }
`,m=Fm({modules:[qm,...e],bindings:i,code:w2.replace("FS_DEPTH",u.toFixed(6))+f,defines:a,stage:"render",label:t});this.source=m.code,this.bindings=m.bindings;let x=Um(m.code,t),g={label:t,layout:me.device.createPipelineLayout({bindGroupLayouts:[m.group0.layout,m.bindings.layout]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:r.map((v,S)=>({format:v,blend:Xm(d?d[S]:S===0?o:"none"),writeMask:p?p[S]:GPUColorWrite.ALL}))},primitive:{topology:"triangle-list"}};c&&(g.depthStencil={format:c,depthCompare:l,depthWriteEnabled:h}),this.handle=me.renderPipeline(g),this.timestampWrites=null}get pipeline(){return me.ready(this.handle)}draw(t,e=ia){t.setPipeline(me.ready(this.handle)),t.setBindGroup(0,Dm(e,"render").getBindGroup()),t.setBindGroup(1,this.bindings.getBindGroup()),t.draw(3)}render({colorViews:t,clear:e=null,viewport:i=null,frameBlock:s=ia,depthView:r=null,encoder:o=me.getEncoder()}={}){let a=t.map(h=>h.isTexture?h.view({dimension:"2d",mipLevelCount:1}):h),c={label:this.label,colorAttachments:a.map(h=>({view:h,loadOp:e?"clear":"load",storeOp:"store",clearValue:e||[0,0,0,0]}))};r&&(c.depthStencilAttachment={view:r,depthLoadOp:"load",depthStoreOp:"store"}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=o.beginRenderPass(c);i&&l.setViewport(...i),this.draw(l,s),l.end()}};var Ym=`// ZAMO launch conditions, separable photon equations (Mino parameter).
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
`;var T2=22;var to=1e3,rd=4e4,yi=48,$s=(n,t,e,i)=>{let s=(n-t)/(n<t?e:i);return Math.exp(-.5*s*s)};function A2(n){let t=0,e=0,i=0;for(let o=360;o<=830;o++){let a=1/(o**5*(Math.exp(14388e3/(o*n))-1));t+=a*(1.056*$s(o,599.8,37.9,31)+.362*$s(o,442,16,26.7)-.065*$s(o,501.1,20.4,26.2)),e+=a*(.821*$s(o,568.8,46.9,40.5)+.286*$s(o,530.9,16.3,31.1)),i+=a*(1.217*$s(o,437,11.8,36)+.681*$s(o,459,26,13.8))}let s=[3.2404542*t-1.5371385*e-.4985314*i,-.969266*t+1.8760108*e+.041556*i,.0556434*t-.2040259*e+1.0572252*i].map(o=>Math.max(o,0)),r=Math.max(...s)||1;return s.map(o=>o/r)}var E2=Array.from({length:yi},(n,t)=>A2(to*(rd/to)**(t/(yi-1)))),Zm=n=>E2.map(t=>n+"("+t.map(e=>e.toFixed(5)).join(",")+")").join(","),$m=`var<private> BB: array<vec3f,${yi}> = array<vec3f,${yi}>(${Zm("vec3f")});
fn blackbody(T: f32)->vec3f{
 let x=clamp(log(max(T,1.)/${to.toFixed(1)})/${Math.log(rd/to).toFixed(6)},0.,1.)*${(yi-1).toFixed(1)};
 let i=u32(min(floor(x),${(yi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1u],x-f32(i));
}`,jm=`const vec3 BB[${yi}]=vec3[${yi}](${Zm("vec3")});
vec3 blackbody(float T){
 float x=clamp(log(max(T,1.)/${to.toFixed(1)})/${Math.log(rd/to).toFixed(6)},0.,1.)*${(yi-1).toFixed(1)};
 int i=int(min(floor(x),${(yi-2).toFixed(1)}));
 return mix(BB[i],BB[i+1],x-float(i));
}`;function C2(n){let t=Math.acos(n);return[2*Math.cos((t-Math.PI)/3),2*Math.cos((t+Math.PI)/3),-2*Math.cos(t/3)]}function R2(n,t,e=Ne(t)){if(n<e)return 0;let i=Math.sqrt(n),s=Math.sqrt(e),[r,o,a]=C2(t),c=(h,u,p)=>Math.abs(h)<1e-6?0:3*(h-t)**2/(h*(h-u)*(h-p))*Math.log((i-h)/(s-h)),l=i-s-1.5*t*Math.log(i/s)-c(r,o,a)-c(o,r,a)-c(a,r,o);return 1.5*Math.max(l,0)/(i**4*(i**3-3*i+2*t))}var sd=new Map;function zc(n){let t=n.toFixed(4);if(!sd.has(t)){let e=Ne(n),i=0;for(let s=0;s<2e3;s++)i=Math.max(i,R2(e+(T2-e)*s/1999,n,e));sd.set(t,i>0?1/i:1)}return sd.get(t)}var I2=Ym.replace("//BLACKBODY",$m),sa=[0,0,0,1],P2=9,k2=`fn rrt(v: vec3f)->vec3f{let a=v*(v+.0245786)-.000090537;let b=v*(.983729*v+.432951)+.238081;return a/b;}
fn aces(c: vec3f)->vec3f{
 let i=transpose(mat3x3f(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777));
 let o=transpose(mat3x3f(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));
 return clamp(o*rrt(i*(c/.6)),vec3f(0.),vec3f(1.));
}
fn srgb(c: vec3f)->vec3f{return select(1.055*pow(c,vec3f(1./2.4))-.055,c*12.92,c<=vec3f(.0031308));}`,Qm=async n=>{let t=await createImageBitmap(await(await fetch(Xe(n))).blob()),{width:e,height:i}=t,s=new Gs({width:e,height:i,usage:["sample","copyDst","render"]});return me.queue.copyExternalImageToTexture({source:t,flipY:!0},{texture:s.getGPU()},[e,i]),t.close(),s};async function Km(n=!1){let t=document.createElement("canvas");t.id="tidewater",await me.init({canvas:t,headless:n});let e=!1,i,s,r;n&&(me.format="rgba8unorm",r=t.getContext("2d",{alpha:!1}),s=new Gs({format:me.format,usage:["render","copySrc"]}));let[o,a]=await Promise.all([Qm("milkyway.jpg"),Qm("stars.webp")]),c=new Gs({width:512,height:512,data:Uint8Array.from({length:512*512},()=>Math.random()*256),format:"r8unorm"}),l=new as("Hole",{camera:"mat3x3f",span:"vec2f",jitter:"vec2f",spin:"f32",radius:"f32",latitude:"f32",inner:"f32",delta:"f32",t:"f32",history:"f32",exposure:"f32",norm:"f32",brightness:"f32"}),h=new Zs({label:"Kerr geodesics",bindings:{hole:{uniform:l},milky:{texture:o},points:{texture:a},grain:{texture:c}},code:I2}),u=()=>new Gs({format:"rgba16float",usage:["sample","render"]}),p=u(),d=u(),f=u(),m=Array.from({length:6},u),x=new Zs({label:"Temporal accumulation",bindings:{hole:{uniform:l},src:{texture:p},prev:{texture:()=>d}},code:`
 fn fragment(input: FSIn)->vec4f{
  let now=textureSampleLevel(src,smpLinearClamp,input.uv-hole.jitter,0.);
  let old=textureSampleLevel(prev,smpLinearClamp,input.uv,0.);
  return mix(now,old,hole.history);
 }`}),g=m.map((E,A)=>new Zs({label:"Bloom "+A,bindings:{src:{texture:()=>A?m[A-1]:f}},code:`
 fn fragment(input: FSIn)->vec4f{
  let d=vec2f(1.26)/vec2f(textureDimensions(src));let e=vec2f(d.x,-d.y);let p=input.uv;
  return textureSampleLevel(src,smpLinearClamp,p,0.)*.2+.2*(
  textureSampleLevel(src,smpLinearClamp,p+d,0.)+textureSampleLevel(src,smpLinearClamp,p-d,0.)+
  textureSampleLevel(src,smpLinearClamp,p+e,0.)+textureSampleLevel(src,smpLinearClamp,p-e,0.));
 }`})),v={hole:{uniform:l},hdr:{texture:()=>f},grain:{texture:c}};m.forEach((E,A)=>v["mip"+A]={texture:E});let S=new Zs({label:"Filmic response",bindings:v,colorFormats:[me.format],code:`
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
 }`+k2});if(await me.pipelinesReady(),[h,x,...g,S].some(E=>!E.pipeline))throw new Error("Tidewater pipeline unavailable");let T="",_=0,w=!1;me.device.lost.then(()=>w=!0),me.device.addEventListener("uncapturederror",()=>w=!0);let y=[[0,0],[-.25,.17],[.25,-.39],[-.375,-.06],[.125,.28],[-.125,-.28],[.375,.06],[-.438,.39]];return{canvas:t,suspend(){for(let E of[p,d,f,...m])E.destroy();T="",_=0,!e&&s&&(s.destroy(),i?.destroy(),i=null)},render(E,A,b,M,C,P,k,z,D,R,U,H){if(w)throw new Error("WebGPU device lost");if(e)return;(E!==t.width||A!==t.height)&&(t.width=E,t.height=A);let N=Math.max(2,Math.round(E*U)),j=Math.max(2,Math.round(A*U)),ft=H+[...b.elements,E,A,N,C,P,k].map(st=>st.toFixed(5)).join(",");_=T===ft?_+1:0,T=ft,p.resize(N,j),f.resize(E,A),d.resize(E,A);let[Pt,Wt]=y[_%8];Object.assign(l.values,{camera:b,span:[M.x,-M.y],jitter:[Pt/N,Wt/j],spin:P,radius:C,latitude:k,inner:z,delta:H==="ultra"?.057:H==="economy"?.16:_>2?.069:U<.88?.146:.102,t:D,history:Math.min(.84,_/(_+1)),exposure:R,norm:zc(P),brightness:P2}),me.beginFrame(),h.render({colorViews:[p],clear:sa}),x.render({colorViews:[f],clear:sa});for(let st=0;st<m.length;st++){let W=m[st];W.resize(Math.max(E>>st+1,2),Math.max(A>>st+1,2)),g[st].render({colorViews:[W],clear:sa})}if(n){s.resize(E,A)&&(i?.destroy(),i=null);let st=Math.ceil(E/64)*256;i??=me.device.createBuffer({size:st*A,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),S.render({colorViews:[s],clear:sa}),me.getEncoder().copyTextureToBuffer({texture:s.getGPU()},{buffer:i,bytesPerRow:st},[E,A])}else S.render({colorViews:[me.context.getCurrentTexture().createView()],clear:sa});me.submit(),[d,f]=[f,d],n?(e=!0,i.mapAsync(GPUMapMode.READ).then(()=>{let st=new Uint8ClampedArray(i.getMappedRange()).slice();i.unmap(),r.putImageData(new ImageData(st,st.length/(A*4),A),0,0),t.dataset.ready="yes",e=!1}).catch(()=>{w=!0})):t.dataset.ready||(t.dataset.ready="pending",me.queue.onSubmittedWorkDone().then(()=>t.dataset.ready="yes").catch(()=>{w=!0}))}}}var Jm=`in vec2 uv0;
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
`;var t0=`// Separated Kerr null geodesics in Mino time. u=1/r, distances in GM/c\xB2.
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
`;var e0=`precision highp float;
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
`;var U2=e0.replace("//BLACKBODY",jm),X=(...n)=>new V(...n),ct=Lt.clamp,Le=n=>1+Math.sqrt(1-n*n);function Ne(n){let t=1+Math.cbrt(1-n*n)*(Math.cbrt(1+n)+Math.cbrt(1-n)),e=Math.sqrt(3*n*n+t*t);return 3+e-Math.sqrt((3-t)*(3+t+2*e))}var z2="out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function n0(n){let t=new Cc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/swiftshader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=!!e.getExtension("EXT_color_buffer_float"),o=null,a=!1,c=new URLSearchParams(location.search).get("renderer");navigator.gpu&&(!s||c==="webgpu")&&c!=="webgl"&&(a=!0,Km(!!s).then(W=>{o=W,n.before(W.canvas)}).catch(W=>console.warn("Using WebGL 2",W)).finally(()=>a=!1)),c==="webgl"&&(s=!1);let l=new Es,h=new rn(54,1,.025,1e5),u=new ci,p=u.load(Xe("orbit.webp")),d=Pc(),f=null,m=new dn(Uint8Array.from({length:512*512},()=>Math.random()*256),512,512,di);m.wrapS=m.wrapT=sn,m.magFilter=m.minFilter=He,m.needsUpdate=!0;let x=(W=1)=>new Vn(1,1,{count:W,type:os,depthBuffer:!1}),g=x(2),v=x(),S=Array.from({length:6},()=>[x(),x()]),T={basis:{value:new Jt},size:{value:new Ht},a:{value:.94},r0:{value:22},elev:{value:.08},inner:{value:2},time:{value:0},stepAngle:{value:.082}};function _(W,$){let nt={...T};for(let mt in $)nt[mt]={value:$[mt]};let pt=new Re({glslVersion:$o,vertexShader:z2,fragmentShader:W,uniforms:nt,depthWrite:!1,depthTest:!1}),xt=new ee(new fn(2,2),pt);return xt.frustumCulled=!1,xt}let w=_(t0),y=_(U2,{disks:g.textures[0],skies:g.textures[1],galaxy:f,stars:d,grit:m,norm:1,brightness:9}),E=new Jt().setFromMatrix4(new Vt().makeRotationFromEuler(new ae(-.114,.072,-.145,"ZXY"))).transpose(),A=_(Jm,{home:E,wide:p,field:d,exposure:1}),b=_(`in vec2 uv0;out vec4 color;uniform sampler2D src;uniform vec2 shift;
 void main(){
 color=texture(src,uv0)*.227027;
 color+=(texture(src,uv0+shift*1.3846)+texture(src,uv0-shift*1.3846))*.316216;
 color+=(texture(src,uv0+shift*3.23077)+texture(src,uv0-shift*3.23077))*.070270;
 }`,{src:null,shift:new Ht}),M=_(`in vec2 uv0;out vec4 color;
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
 }`,{src:v.texture,grit:m,exposure:1.04,...Object.fromEntries(S.map((W,$)=>["b"+$,W[1].texture]))}),C="adaptive",P="Initializing",k,z,D="",R=0,U=s?.34:.95;function H(){let W=C==="ultra",$=C==="economy",nt=W?s?235e4:6e6:$?11e5:s?145e4:34e5,pt=W?1.42:$?.74:1,xt=W?2.75:$?1.1:s?1.35:2,mt=Math.min(devicePixelRatio*pt,xt,Math.sqrt(nt/(innerWidth*innerHeight)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(innerWidth,innerHeight));k=Math.round(innerWidth*mt),z=Math.round(innerHeight*mt),t.setSize(k,z,!1),h.aspect=k/z,h.fov=2*Math.atan(.51*Math.max(1,.74/h.aspect))*180/Math.PI,h.updateProjectionMatrix();let Ct=2*Math.tan(h.fov*Math.PI/360);T.size.value.set(Ct*h.aspect,Ct),D=""}t.autoClear=!1,H(),window.addEventListener("resize",H);function N(W,$){t.setRenderTarget($),t.render(W,h)}let j=0;function ft(W,$,nt,pt,xt,mt=1,Ct=!1,B=!1){let Xt=T.basis.value;Xt.setFromMatrix4(new Vt().makeRotationFromQuaternion(xt)),T.r0.value=$,T.elev.value=pt,T.a.value=nt;let Ut=C==="ultra",Ft=C==="economy",At=Ut?1:Ft?.48:s?.66:U;if(B){P="WebGL 2 \xB7 Solar System",A.material.uniforms.exposure.value=-1,N(A,null),t.clearDepth(),t.render(l,h),D="";return}if(o)try{if(o.render(k,z,Xt,T.size.value,$,nt,pt,Ne(nt),W,mt,At,C),o.canvas.dataset.ready==="yes"){P="Tidewater \xB7 WebGPU",t.setRenderTarget(null),t.clear(),t.render(l,h);return}}catch(ce){o.canvas.remove(),o=null,console.warn("WebGL 2 fallback",ce)}if(!r||a||o||s&&!Ct&&!Ut&&Math.abs(nt-.94)<.001){P=a?"Compiling WebGPU":"WebGL 2 \xB7 Cached sky",A.material.uniforms.exposure.value=mt,N(A,null),t.clearDepth(),t.render(l,h),D="";return}P="WebGL 2 \xB7 Kerr tracer",f||(f=u.load(Xe("milkyway.jpg")),f.wrapS=sn,y.material.uniforms.galaxy.value=f);let te=[...Xt.elements,$,nt,pt,k,z].map(ce=>ce.toFixed(5)).join(","),Et=te!==D;j=Et?0:j+1;let $t=j===2&&!Ft&&!Ut;y.material.uniforms.norm.value=zc(nt);let ve=T;if(ve.a.value=nt,ve.inner.value=Ne(nt),ve.r0.value=$,ve.time.value=W,ve.elev.value=pt,Et||$t||Ct){let ce=$t||Ct?Math.min(1,(s?900:2300)/k):Ut?1:s?Math.min(.4,U):At,L=Math.round(k*ce),I=Math.round(z*ce);g.setSize(L,I),v.setSize(L,I),ve.stepAngle.value=$t||Ct||Ut?.052:s||Ft||U<.89?.154:.102,N(w,g),D=te}if(Et||$t||Ct||!s||W-R>.5){N(y,v),R=W;let ce=v,L=b.material.uniforms;S.forEach(([I,q],K)=>{let rt=Math.max(2,v.width>>K+1),J=Math.max(2,v.height>>K+1);I.setSize(rt,J),q.setSize(rt,J),L.src.value=ce.texture,L.shift.value.set(.82/rt,0),N(b,I),L.src.value=I.texture,L.shift.value.set(0,.82/J),N(b,q),ce=q})}M.material.uniforms.exposure.value=mt,N(M,null),t.clearDepth(),t.render(l,h)}function Pt(W){let $=!W||C==="ultra"?1:C==="economy"?.61:s?.76:Math.min(1,Math.max(.63,Math.round(U*10)/10)),nt=Math.round(k*$),pt=Math.round(z*$);(n.width!==nt||n.height!==pt)&&t.setSize(nt,pt,!1)}function Wt(){for(let W of[g,v,...S.flat()])W.dispose();o?.suspend(),f&&(f.dispose(),y.material.uniforms.galaxy.value=null,f=null),d.dispose(),p.dispose(),m.dispose(),t.renderLists.dispose(),D="",j=0,P="Local atmosphere \xB7 WebGL 2"}function st(){o?.canvas.remove(),o=null,D="",H()}return{renderer:t,camera:h,scene:l,render:ft,suspend:Wt,surfaceSize:Pt,slow:s,restore:st,profile:W=>{C=W,H()},ultra:()=>C==="ultra",backend:()=>P+" \xB7 "+n.width+" \xD7 "+n.height,ready:()=>p.image?.width,quality:W=>U=W}}var ni={z:5.56,radius:.65,rim:.775,outerY:-1.062},od=.86,ad=.483,eo=[-od,1.304,ad-.032],ld=[0,1.438,-26.19],i0=3.194,cs=8.205;function cd(n){return n?-.82:-.988}var s0=18.5/178.39099;var hd=(n,t=!1)=>(t?.017:.005)*n;var js=n=>n.legs.reduce((t,e)=>t+Math.abs(e.rate1-e.rate0)*.24+e.seconds*18e-5,.12);function ra(n,t,e,i,s=!1,r=null,o=null,a=100){let c=n.clone(),l=[],h=0,u=null,p=r?.clone()||n.clone().setScalar(0);function d(D,R,U={}){l.push({start:c,end:c,length:0,time:h,seconds:D,rate0:0,rate1:0,label:R,...U}),h+=D}p.length()*i>.001&&(d(2,"Arresting drift",{brake:!0}),l[0].rate0=p.length()*i,c=c.clone().addScaledVector(p,1/4.4));let f=c.clone().sub(t).multiplyScalar(i),m=f.dot(e),x=f.clone().addScaledVector(e,-m);function g(D,R,U,H){let N=D.distanceTo(c)*i;if(N<1e-5)return;let j=2*N/(R+U),ft=D.clone().sub(c).normalize().multiplyScalar((U-R)/j);l.push({start:c,end:D,length:N,time:h,seconds:j,rate0:R,rate1:U,label:H,accel:ft}),h+=j,c=D}function v(D,R,U){let H=Math.min(R,Math.sqrt(D.distanceTo(c)*i*.022)),N=c.clone();g(N.clone().lerp(D,.15),0,H,U),g(N.clone().lerp(D,.85),H,H,U),g(D,H,0,U)}let S=D=>t.clone().addScaledVector(e,D/i),T=c.distanceTo(t)*i,_=s?86:Math.max(15,Math.min(105,T)),w=S(_),y=w.clone().sub(c).multiplyScalar(i),E=f.clone().addScaledVector(y,Math.max(0,Math.min(1,-f.dot(y)/Math.max(y.lengthSq(),1e-10)))),A=(m<0||m<46&&x.length()>3)&&E.length()<45;if(A){let D=x.length()>.1?x.normalize():e.clone().cross(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0}).normalize(),R=55;if(T<65)v(S(m).addScaledVector(D,55/i),1.5,"Ring clearance");else for(;R<400;R+=5){let U=y.clone().addScaledVector(D,R);if(f.clone().addScaledVector(U,Math.max(0,Math.min(1,-f.dot(U)/U.lengthSq()))).length()>45)break}w.addScaledVector(D,R/i)}let b=c.distanceTo(w)*i,M=Math.max(0,a-js({legs:l})-1.6),C=hd(i,!0),P=Math.min(.12*i,Math.sqrt(b*C),M/(2*.24));if(b>=36&&T>105&&P>.5){let st=function(W,$,nt,pt,xt){g(W,$,nt,xt),Object.assign(l.at(-1),{drive:pt,boost:!0})},D=P/C,R=c.clone(),U=w.clone().sub(R).normalize(),H=.5*P*D,N=W=>R.clone().addScaledVector(U,W/i),j=h,ft=o?U.clone().set(0,0,-1).applyQuaternion(o):null,Pt=ft?o.clone().setFromUnitVectors(ft,U).multiply(o):null,Wt=ft?Math.max(1.5,.9+ft.angleTo(U)*6):21;d(Wt,"Aligning for burn"),st(N(H),0,P,1,"Main burn"),b-2*H>1e-5&&st(N(b-H),P,P,0,"Rendezvous"),st(w,P,0,-1,"Braking"),d(2.6,"Settling",{drive:0,boost:!0}),u={dir:U,turnStart:j,turnSeconds:Wt,pointing:Pt,finish:h,peak:P}}else b>1e-5&&v(w,2.4,"Rendezvous");let k=u?.finish||0;h-k<21&&d(21-(h-k),"Turning aft"),A&&v(S(_),2.4,"Port alignment");let z=h;if(!s){let D=_-15,R=.074,U=.115,H=D-.75;if(H>U*U/(2*R)){let N=Math.sqrt(R*H+.5*U*U),j=30-((2*N-U)/R+.75/U);j>0&&d(j,"Holding clear"),g(S(_-.5*N*N/R),0,N,"Closing"),g(S(15+.75),N,U,"Braking for contact"),g(S(15),U,U,"Soft capture")}else d(30,"Holding clear"),v(S(15),U,"Soft capture")}return{legs:l,cruise:u,entryVelocity:p,spinStart:z,contact:h,duration:s?h:h+12}}function r0(n){let t=n.legs.find(s=>n.elapsed<=s.time+s.seconds+1e-8)||n.legs.at(-1);if(n.drive=t?.drive,n.brake=!!t?.brake,n.boost=!!t?.boost,!t)return n.from;let e=Math.min(t.seconds,Math.max(0,n.elapsed-t.time)),i=t.rate0+(t.rate1-t.rate0)*e/t.seconds;return n.stage=t.label,n.rate=i,n.force=t.accel,n.velocity=t.end.clone().sub(t.start).setLength(i),t.length?t.start.clone().lerp(t.end,(t.rate0+i)*e*.5/t.length):t.start.clone()}function ud(n,t=!1){let e=[],i=new Me,s=[];for(let a=0;a<88;a++){let c=a*2.39996,l=Math.sqrt(Math.random());s.push(l*Math.cos(c),l*Math.sin(c),Math.random())}i.setAttribute("position",new ue(s,3));for(let a of[-1,1])for(let c of[-1,1])for(let l of[-1,0,1]){let h=X(l?a*.37:a,l,.07*c).normalize(),u=c>0?X(a*30,l<0?4:14,-98):X(a*20,l<0?5:16,-198);t&&u.set(a*29,l*3.3,c*3.65);let p={strength:{value:0},phase:{value:0}},d=new Re({transparent:!0,depthWrite:!1,blending:Ls,uniforms:p,vertexShader:`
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
    }`}),f=new Ji(i,d);f.name=t?"Endurance RCS":"Ranger RCS",t&&f.scale.setScalar(.23),f.position.copy(u),f.quaternion.setFromUnitVectors(X(0,0,1),h),f.frustumCulled=!1,f.visible=!1,n.add(f),e.push({puff:f,side:a,aft:c,vertical:l,uniforms:p})}let r=X(),o=0;return(a,c,l,h=0,u=!1)=>{let p=Math.max(.001,a-o),d=c?c.clone().sub(r).divideScalar(p):X();c?r.copy(c):r.set(0,0,0),t&&d.set(-d.x,d.y,-d.z).applyAxisAngle(X(0,0,1),-h),o=a;for(let{puff:f,side:m,aft:x,vertical:g,uniforms:v}of e){let S=g?g*(x*d.x-m*d.z):-x*m*d.y,T=l?g?-g*l.y:-m*l.x:0,_=l&&!g&&(u||x<0)?Math.max(0,-x*l.z):0,w=Math.max(S>55e-6?Math.sqrt(S*65):0,Math.sqrt(Math.max(0,T+_)*3)),y=a*1.63%1<Math.min(1,.24+w*.58)||w>=1,E=w>.005&&y?Math.min(1,.41+w*.62):0;if(!t&&!g){let A=X(m,0,x*(_>1e-4?1.5:.07)).normalize();f.quaternion.setFromUnitVectors(X(0,0,1),A)}v.strength.value=c?Math.max(E,v.strength.value*Math.exp(-p*7)):0,v.phase.value=a%100*4.8,f.visible=v.strength.value>.04}}}function a0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Me,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let f=0;f<d.count;++f)u.push(d.getX(f)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=o0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][p]);let f=o0(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}return c}function o0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,d=h.count;p<d;p++)for(let f=0;f<e;f++){let m=h.getComponent(p,f);a.setComponent(p+u,f,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var oa=new V;function qn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;oa.copy(t),oa[i]=0,oa.normalize();let l=.5*o/(o+a),h=1-oa.angleTo(n)/c;return Math.sign(oa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Nc=class n extends un{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,m=new V,x=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,p[g+0]=l.x,p[g+1]=l.y,p[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[v+0]=qn(m,l,"z","y",r,i),d[v+1]=1-qn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[v+0]=1-qn(m,l,"z","y",r,i),d[v+1]=1-qn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[v+0]=1-qn(m,l,"x","z",r,t),d[v+1]=qn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[v+0]=1-qn(m,l,"x","z",r,t),d[v+1]=1-qn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[v+0]=1-qn(m,l,"x","y",r,t),d[v+1]=1-qn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[v+0]=qn(m,l,"x","y",r,t),d[v+1]=1-qn(m,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Bc(){let n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8Array(e*e*2);for(let o=0;o<i.length;o+=2)i[o]=t()*255,i[o+1]=t()*105;for(let o=0;o<700;o++){let a=t()*e,c=t()*e,l=t()*.48-.24;for(let h=0;h<12+t()*95;h++){let u=Math.floor(a+h)%e+e*((Math.floor(c+l*h)+e)%e);i[2*u+1]=174+t()*80}}let s=new dn(i,e,e,Us);s.magFilter=He,s.minFilter=ui,s.generateMipmaps=!0,s.wrapS=s.wrapT=sn,s.needsUpdate=!0;let r=new Di({vertexColors:!0,side:ze,shininess:27,specular:3552308});return r.onBeforeCompile=o=>{o.uniforms.finishGrain={value:s},o.vertexShader=`varying vec3 panelPosition;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPosition = position;`),o.fragmentShader=`varying vec3 panelPosition;
uniform sampler2D finishGrain;
`+o.fragmentShader.replace("#include <color_fragment>",`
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
  `)},r}var ne=1777705,Bt=5726059,Dn=15131094,Ye=15767866,kt=461586,N2=[Bc(),new on({vertexColors:!0,side:ze})];function de(n,t=0,e=0,i=0){let s=new cn;return n.add(s),s.position.set(t,e,i),s}function xe(n){let t=[[],[]];function e(l,h,u,p,d,f=0,m=0,x=0,g=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(f),l.rotateY(m),l.rotateZ(x),l.translate(u,p,d),n.userData.solid?.(l);let v=new Yt(h),S=l.attributes.position.count,T=new Float32Array(3*S);for(let _=0;_<S;_++)v.toArray(T,_*3);l.setAttribute("color",new ke(T,3)),t[+g].push(l)}function i(l,h,u,p,d,f,m,x=0,g=0,v=0,S=0,T=0){e(S?new Nc(d,f,m,1,S):new un(d,f,m),l,h,u,p,x,g,v,T)}function s(l,h,u,p,d,f,m=Math.PI/2,x=0,g=0,v=16,S=d,T=0){e(new ts(d,S,f,v),l,h,u,p,m,x,g,T)}function r(l,h,u,p,d,f,m=0,x=0,g=0,v=64,S=0){e(new Bo(d,f,6,v),l,h,u,p,m,x,g,S)}function o(l,h,u,p=.04,d=6){let f=X(...h),m=X(...u),x=f.clone().lerp(m,.5),g=new ts(p,p,f.distanceTo(m),d);g.applyQuaternion(new re().setFromUnitVectors(X(0,1,0),m.sub(f).normalize())),e(g,l,...x.toArray())}function a(l,h,u,p,d){let f=new Me;f.setAttribute("position",new ue([...h,...u,...p,...p,...d,...h],3)),f.computeVertexNormals(),e(f,l,0,0,0)}function c(){return t.forEach((l,h)=>{if(l.length){let u=new ee(a0(l),N2[h]);u.geometry.userData.pieces=l.map(p=>p.attributes.position.count),u.castShadow=u.receiveShadow=!h,n.add(u)}}),t=[[],[]],n}return{box:i,cyl:s,rod:o,patch:a,tor:r,finish:c,add:e,par:n}}var dd;function ii(n,t,e,i,s,r,o,a=1){if(!dd){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,0,64,64,64);for(let[p,d]of[[0,1],[.09,.85],[.2,.46],[.45,.17],[.75,.046],[1,0]])u.addColorStop(p,"rgba(255,255,255,"+d+")");h.fillStyle=u,h.fillRect(0,0,128,128),dd=new Gn(l)}let c=new ko(new Br({map:dd,color:o,opacity:a,depthWrite:!1,blending:Ls,transparent:!0}));return n.add(c),c.position.set(t,e,i),c.scale.set(s,r,1),c}function l0(n){let t=de(n),e=de(t),i=s0,s=!1,r=[],o={value:X(-.54,.88,.53).normalize()},a=fetch(Xe("ship.bin")).then(P=>P.arrayBuffer()).then(P=>{let k=new Float32Array(P);if(k.length!==25846*24)throw new Error("Ranger geometry is incomplete.");let z=new Me,D=new Cs(k,8);for(let[H,N,j]of[["position",3,0],["normal",3,3],["occlusion",1,6],["glass",1,7]])z.setAttribute(H,new Ki(D,N,j));let R=new Re({side:ze,uniforms:{sun:o},vertexShader:`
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
   }`});z.userData.shell=!0;let U=new ee(z,R);U.scale.setScalar(i),U.rotation.x=-Math.PI/2,U.position.set(0,-10*i,8.212+39.69*i),e.add(U),B2(U,k),s=!0}),c=de(e),{box:l,cyl:h,tor:u,finish:p}=xe(c),d=de(c),f=xe(d),m=ud(c);c.scale.setScalar(i),c.position.set(0,-10*i,8.212+39.69*i);for(let P of[-1,1]){let k=17.87*P;l(kt,k,9.3,-47.4,13.55,7.44,2.4,0,0,0,.68);for(let R=0;R<5;R++){let U=k+(R-2)*2.56;l(Bt,U,9.3,-46.2,2.27,5.63,.93),l(730163,U,9.3,-45.67,2.04,5.18,.44);for(let H=0;H<3;H++)f.box(12185087,U,7.92+1.39*H,-45.32,1.8,1.07,.42,0,0,0,0,1)}r.push(ii(c,k,9.2,-44.97,27,15,4896767,.88)),r.push(ii(c,k,9.2,-44.84,16,6.4,14154495,.86));let z=ii(c,k,9.2,-42.85,22,12,7786239,.2);z.userData.jet=!0,r.push(z);let D=P<0?16733748:7208908;l(D,P*45.78,2.77,-113,.72,.56,1.83,0,0,0,0,1),ii(c,P*45.78,3,-113,6.8,6.8,D,.94);for(let R of[6.8,12.41])l(16764294,P*9.36,R,-40.63,.38,.42,.3,0,0,0,0,1)}f.finish();let x=d.children[0].material=d.children[0].material.clone();l(2632755,0,.75,-72.4,17.65,.92,65.8,0,0,0,.28);for(let P of[-1,1])l(2369584,P*8.46,4.2,-71.8,.89,7.42,64.7),l(Bt,P*7.57,.26,-72,.32,.13,62);l(ne,0,3,-102,17.56,5.61,7),l(3422270,0,-.26,-116,6,.45,9,0,0,0,.18);for(let P=0;P<4;P++){l(1514016,0,.29,-48-P*15,14.95,.11,.17);for(let k of[-1,1])h(Bt,k*2.35,-.52,-113-P*2,.156,.125,0,0,0,8)}pd(e,!1);let g=xe(e);g.cyl(2369584,0,-.94,ni.z,ni.rim,.236,0,0,0,64),g.finish();let v=de(e,0,-.87,cs),S=de(v,0,.87,-8.205),T=de(S);T.scale.setScalar(i),T.position.copy(c.position);let _=xe(T);_.box(13684164,0,10.68,-40.38,16.75,18.48,.96,0,0,0,.36),_.tor(10921374,0,9.71,-39.9,8.17,.54,0,0,0,48);for(let P=0;P<12;P++){let k=P*Math.PI/6;_.box(Bt,7.6*Math.cos(k),9.71+7.6*Math.sin(k),-39.8,1.8,1.38,.54,0,0,k)}_.cyl(kt,0,9.71,-39.99,6.5,.4,Math.PI/2,0,0,32);for(let[P,k]of[[7.52,Bt],[6.88,10063484],[4.82,Bt],[4.14,ne]])_.tor(k,0,9.71,-39.69,P,.32,0,0,0,32);for(let P=0;P<12;P++){let k=P*Math.PI/6;_.box(Bt,5.78*Math.cos(k),9.71+5.78*Math.sin(k),-39.7,.76,1.43,.41,0,0,k)}_.finish();let w=de(S,0,0,9.21-1),y=xe(w),E=10265767,A=13289145;y.cyl(ne,0,0,.085,.855,.155,Math.PI/2,0,0,64),y.cyl(Bt,0,0,.235,.793,.192,Math.PI/2,0,0,48,.85),y.cyl(3159355,0,0,.579,.615,.59,Math.PI/2,0,0,64);for(let P=0;P<6;P++)y.tor(P%2?ne:Bt,0,0,.357+P*.051,.619,.023);y.cyl(E,0,0,.83,.917,.124,Math.PI/2,0,0,64),y.cyl(kt,0,0,.905,.832,.042,Math.PI/2,0,0,64),y.cyl(Bt,0,0,.918,.635,.019,Math.PI/2,0,0,64),y.cyl(ne,0,0,.934,.553,.012,Math.PI/2,0,0,64);for(let[P,k,z,D]of[[.153,.82,.039,A],[.77,.873,.023,Bt],[.892,.878,.023,A],[.942,.753,.018,E],[.956,.69,.044,kt],[.939,.598,.021,A],[.949,.186,.018,Bt]])y.tor(D,0,0,P,k,z);for(let P=0;P<48;P++){let k=P*Math.PI/24,z=Math.cos(k),D=Math.sin(k);if(y.cyl(P%2?ne:A,.812*z,.812*D,.927,.019,.016,Math.PI/2,0,0,6),P%4===0&&(y.box(Bt,.369*z,.369*D,.945,.345,.013,.01,0,0,k),y.box(E,.708*z,.708*D,.272,.059,.13,.265,0,0,k,.013)),P%8===0){y.box(4540756,.89*z,.89*D,.82,.073,.314,.087,0,0,k,.015);for(let R of[-1,1])y.box(Ye,.91*z-R*.181*D,.91*D+R*.181*z,.828,.036,.034,.101,0,0,k,.005)}}y.finish();let b=de(v),M=xe(b);M.box(ne,0,.88,-.124,1.62,1.78,.086);for(let P=0;P<13;P++)M.box(Bt,0,.078+P*.133,-.172,1.43,.088,.024);for(let P of[-1,1]){M.box(12433838,P*.786,.89,-.18,.064,1.77,.093);for(let k=0;k<5;k++)M.box(Ye,P*.734,.126+k*.36,-.201,.037,.162,.024,0,0,0,0,1)}M.finish();let C=[];for(let P of[-1,1])for(let k of[78,136]){let z=P*(k===78?24:18),D=de(c,z,-1.6,-k);for(let R=0;R<10;R++){let U=ii(D,0,-1-R*6.4,0,12+R*1.75,16+R*2.15,R?9030125:14285567,0);U.userData.strength=1.42*Math.exp(-R*.255),U.renderOrder=3}C.push(D),h(2633528,z,2.1,-k,5.92,6.41,0,0,0,32,5.54),h(kt,z,-1.18,-k,5.47,.46,0,0,0,32);for(let R=0;R<3;R++)u(R?ne:Bt,z,-1.52,-k,5.41-R*1.16,.27,Math.PI/2,0,0,24)}return p(),{ship:t,body:e,loaded:a,ready:()=>s,update(P,k,z,D,R,U,H,N=1/0,j=0,ft=!1){let Pt=Math.sqrt(j);for(let pt of C)if(pt.visible=Pt>.001,pt.visible){pt.scale.y=.57+.49*Pt;for(let xt of pt.children)xt.material.opacity=xt.userData.strength*Pt*(.96+.04*Math.sin(P*21))}let Wt=k>.001;x.color.setScalar(k*k*1.35),d.visible=Wt;let st=R?.id===2?.48:.42+(R?.gearHeight||0),W=Lt.smootherstep(R?.hatch||0,0,1);w.scale.z=(1-.79*Lt.smoothstep(N,5,45))*(1-Lt.smoothstep(W,0,.08)),w.visible=w.scale.z>.001,v.rotation.x=W*(Math.PI/2+Math.atan2(st,3.53)),b.position.z=.121*W,S.position.z=-8.205+.121*W,b.scale.y=1+W*(Math.hypot(3.53,st)/1.77-1),e.scale.z=D;let $=(U||t.position).clone().negate().normalize().add(X(-.57,.96,.46)).normalize();R&&($.applyQuaternion(R.local.basis.clone().invert()),$.lerp(X(-.43,.34,-.88).normalize(),1-Lt.smoothstep(R.h,370,1800)).normalize()),$.applyQuaternion(t.quaternion.clone().invert()),o.value.set($.x,-$.z,$.y);let nt=Math.abs(k);for(let pt of r)pt.visible=Wt,pt.userData.jet?(pt.position.z=-42.85+nt*7.8,pt.scale.y=11+nt*14,pt.material.opacity=nt*.86):pt.material.opacity=nt*(.98+Math.sin(42*P)*.045);m(P,z,H,0,ft)}}}function Oc(n){let t=de(n),{box:e,cyl:i,tor:s,rod:r,finish:o}=xe(t),a=[],c=ud(t,!0),l=3290426,h=14078663,u=8750471;for(let d=0;d<12;d++){let f=d*Math.PI/6,m=Math.cos(f),x=Math.sin(f),g=(M,C,P)=>[M*m-C*x,M*x+C*m,P],v=(M,C,P,k,z,D,R,U=0,H=0)=>e(M,...g(C,P,k),z,D,R,0,0,f,U,H),S=[1,5,7,11].includes(d),T=d%3===0,_=d===0||d===6,w=S?11.74:_?11.68:6.78,y=S?5.95:_?3.84:4.83,E=Math.sqrt(32**2-(w*.5)**2)-y;if(v(l,24,0,0,3.8,7.36,6.31,.45),v(h,E,0,0,y*2,w,6.74,.34),S||_)for(let M of[-1,1]){for(let C=0;C<4;C++){let P=E-y+(.5+C)*y*.5;v(C%2?u:h,P,M*4.54,3.39,y*.48,2.25,.16,.031),v(l,P,M*4.54,-3.39,y*.48,2.21,.16);for(let k=0;k<4;k++)v(7829884,P,M*(3.74+.51*k),-3.51,y*.39,.36,.15)}for(let C=0;C<10;C++)v(C%3?h:u,E-y+y*(C+.5)/5,M*w*.5,0,y*.188,.18,6.21);i(l,...g(E,M*4.66,3.56),.75,.53),s(9864567,...g(E,M*4.66,3.89),.59,.094,0,0,0,24)}for(let M of[-1,1]){v(u,E-y+1.4,0,M*3.35,.27,6.31,.19),v(15460057,E-y+2.25,0,M*3.39,1.12,6.36,.16),v(l,E-y+2.18,M*2.35,M*3.5,.57,.58,.13),v(T||S?ne:12105649,E+(_?0:1.1),0,M*3.398,_?6.7:7.34,6.22,.13);for(let C=-1;C<2;C++)if(v(T||S?4742514:Dn,E+(_?0:1.09),C*2.036,M*3.499,_?6.44:7.07,1.83,.12),T||S)for(let P=0;P<8;P++)v(8492193,E-(_?3.12:1.96)+P*.87,C*2.036,M*3.584,.04,1.72,.035);for(let C=0;C<4;C++)v(C===2&&d%2?10979936:12764352,E+y*(C-1.5)*.49,M*3.403,0,2.2,.15,5.75),v(l,E+y*(C-1.5)*.49,M*3.51,1.86,.52,.18,.72);for(let C=0;C<4;C++)v(16768942,E-y+.18,(C-1.5)*1.13,M*2.98,.32,.5,.31,0,1)}if(S){v(l,E+2,0,-3.97,3.54,6.43,1.32,.16);for(let M of[-1,0,1]){i(10380867,...g(E+2,M*2.08,-4.89),.81,1.44,Math.PI/2,0,f,24,1),i(kt,...g(E+2,M*2.08,-5.62),.93,.11);for(let C=0;C<3;C++)s(C?9588268:12747860,...g(E+2,M*2.08,-5.69),.93-C*.18,.042,0,0,0,24);a.push(ii(t,...g(E+2,M*2.08,-5.86),3.22,3.22,12643071,.24))}}for(let M of[-1,1]){for(let C=0;C<8;C++)v(C%3?u:l,E-y+(.5+C)*y*.25,M*3.47,0,1.14,.14,3.32),v(l,E-y+(.5+C)*y*.25,M*3.55,-.49,.18,.04,1.1);for(let C=0;C<7;C++)v(C%3?h:11645354,E+y+.04,M*(.26+.44*C),0,.1,.414,5.87);v(7960693,E-y+.23,M*1.65,-3.55,1.65,2.95,.32,.05);for(let C=0;C<6;C++)v(l,E-y-.4+.23*C,M*1.65,-3.73,.11,2.39,.085)}let A=f+Math.PI/12,b=(M,C,P)=>[M*Math.cos(A)-C*Math.sin(A),M*Math.sin(A)+C*Math.cos(A),P];r(Bt,b(23.6,-4.3,0),b(23.6,4.3,0),1.33,12);for(let M of[-1,1])r(h,b(23.6,M*1.15,0),b(23.6,M*2.57,0),1.52,12),r(l,b(23.6,M*1.83,0),b(23.6,M*2.14,0),1.65,12),r(Bt,b(22.65,-4,M*.9),b(22.65,4,M*.9),.121);i(h,...b(23.6,0,0),1.91,4.32,Math.PI/2,0,0,12),i(l,...b(23.6,0,2.25),1.58,.22),s(u,...b(23.6,0,2.46),1.12,.17),i(l,...b(23.6,0,-2.16),1.56,.36),i(u,...b(23.6,0,-2.37),1.34,.12),s(h,...b(23.6,0,-2.45),1.02,.067,0,0,0,24);for(let M=0;M<6;M++)e(l,...b(23.6-.61+M*.237,0,-2.46),.13,1.12,.09,0,0,A);d%3===0&&r(h,b(23.6,0,0),b(27.5,0,0),1.17,12)}r(u,[3,0,0],[22.5,0,0],1.53,12);for(let d=0;d<5;d++)r(d===1?l:h,[3.2+d*3.78,0,0],[6.76+d*3.78,0,0],1.78,16),r(l,[4+d*3.78,0,0],[4.32+d*3.78,0,0],1.81,16);for(let d of[-1,1]){e(l,0,d*4.29,-1.23,7.18,4,7.81,0,0,0,.7),e(h,0,d*4.29,-1.23,6.75,4.42,6.24,0,0,0,.41);for(let f=0;f<6;f++)e(u,-2.62+f*1.04,d*4.3,1.98,.88,3.77,.3);r(Bt,[3,d*1.51,1],[21,d*1.51,1],.17)}for(let d=0;d<10;d++)i([Dn,ne,Dn,Bt,ne,h,Bt,h,l,kt][d],0,0,d-4,4.63-d*.296,1.05,Math.PI/2,0,0,16);for(let[d,f,m,x]of[[1.94,5.1,u,.087],[1.68,5.49,Bt,.095],[1.55,5.56,h,.057],[1.32,5.53,l,.095],[1.16,5.55,u,.096],[.91,5.59,h,.06],[.69,5.72,kt,.07]])s(m,0,0,f,d,x,0,0,0,56);i(l,0,0,5.6,.88,.18),i(kt,0,0,5.71,.66,.054);let p=[];for(let d=0;d<36;d++){let f=d*Math.PI/18,m=Math.cos(f),x=Math.sin(f);if(i(Bt,m*1.43,x*1.43,5.56,.056,.15,Math.PI/2,0,0,8),d%3===0&&(e(d%6?u:h,m*1.85,x*1.85,5.37,.51,.5,.32,0,0,f,.04),e(d%6?16760411:12774652,m*1.85,x*1.85,5.54,.063,.24,.048,0,0,f,0,1)),d%6!==0)continue;let g=de(t,1.14*m,1.14*x,5.57);g.rotation.z=f;let v=de(g),S=xe(v);e(l,1.18*m,1.18*x,5.58,.47,.42,.2,0,0,f,.026),S.cyl(u,0,0,0,.137,.41,Math.PI/2,Math.PI/2,Math.PI/2,16);for(let T of[-1,1])S.box(12237231,0,T*.126,.321,.146,.094,.706,0,0,0,.022),S.box(5067608,-.157,T*.126,.684,.426,.11,.162,0,.14,0,.025),S.cyl(l,.002,T*.182,.653,.062,.025,0,0,0,10);S.box(Ye,-.293,0,.689,.14,.369,.171,0,0,0,.02),S.box(kt,-.31,0,.562,.127,.31,.084),S.finish(),p.push(v)}t.userData.actuate=d=>{let f=d.docked||d.carrier?12:d.seal;for(let m=0;m<6;m++){let x=p[m],g=Lt.smoothstep(f,.5*m,.5*m+.62);x.rotation.y=1.1*(1-g),x.position.z=-.07*Lt.smoothstep(f,3.4,6.6)}for(let m of a)m.material.opacity=d.carrier?Math.abs(d.thrust)*.99:0;c(d.t,d.carrier&&!d.fall?d.omega:null,null,d.roll)};for(let d of[-1,1]){e(u,d*4.1,0,4.5,3.6,2.6,1.2,0,0,0,.22),e(l,d*5.35,0,7.5,2.9,3.6,5.4,0,0,0,.6),e(2764340,d*5.6,0,10.3,2.2,3,.6,0,d*.3,0,.2),e(h,d*6.82,0,7.8,.12,2.4,3.6,0,0,0,.04),e(11645354,d*5.35,0,10.2,2,2.2,.12,0,0,0,.03),e(kt,d*3.86,0,8.1,.12,2.4,2.6,0,0,0,.03);for(let f of[-1,1])e(3817286,d*5.35,f*1.82,7.5,2.5,.14,4.6,0,0,0,.05),e(f>0?10285250:16747100,d*6.84,f*.9,9.5,.05,.12,.12,0,0,0,0,1)}return e(16759650,0,2.32,5,.44,1,.4,0,0,0,0,1),o()}function B2(n,t){let e=new Map,i=[],s=[];for(let o=0;o<t.length;o+=24)if(!(t[o+7]<.5||t[o+15]<.5||t[o+23]<.5))for(let a=0;a<3;a++){let c=X().fromArray(t,o+8*a),l=X().fromArray(t,o+8*((a+1)%3)),h=[c.toArray().join(","),l.toArray().join(",")].sort().join(":");e.has(h)?e.delete(h):e.set(h,[c,l,X().fromArray(t,o+3)])}for(let[o,a,c]of e.values()){let l=a.clone().sub(o).normalize(),h=c.clone().cross(l).normalize(),u=l.clone().cross(h),p=i.length/3;for(let d=0;d<6;d++){let f=Math.PI*d/3,m=h.clone().multiplyScalar(.195*Math.cos(f)).addScaledVector(u,.085+.15*Math.sin(f));for(let v of[o,a])i.push(v.x+m.x,v.y+m.y,v.z+m.z);let x=p+2*d,g=p+2*((d+1)%6);s.push(x,g,x+1,g,g+1,x+1)}}let r=new Me;r.setAttribute("position",new ue(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new ee(r,new wn({color:3751491,metalness:.5,roughness:.48,side:ze})))}function aa(n,t,e=!1){let i=de(n),s=xe(i),{tor:r,box:o,rod:a,cyl:c}=s,l=t?12039852:5592922,h=t?7764336:9343635,u=ni.radius,p=(d,f,m,x,g,v,S=16)=>c(d,f,m,x,g,v,Math.PI/2,0,0,S);p(1448736,0,0,-.013,.765,.032,64),r(h,0,0,.001,.743,.023),r(kt,0,0,.005,.694,.023),r(h,0,0,.008,.662,.012),p(2106155,0,0,.006,u,.012,64);for(let d=0;d<12;d++){let f=d*Math.PI/6,m=Math.cos(f),x=Math.sin(f),g=(T,_,w)=>[T*Math.cos(_),T*Math.sin(_),w],v=f+.013,S=f+Math.PI/6-.013;s.patch(d%3?l:h,g(.195,v,.014),g(.639,v,.014),g(.639,S,.014),g(.195,S,.014)),a(h,g(.196,f,.013),g(.639,f,.013),.009);for(let T of[.246,.575,.719])p(T===.719?kt:h,T*m,T*x,.018,.012,.008,6);d%2===0&&(o(kt,.701*m,.701*x,.019,.082,.141,.019,0,0,f,.006),o(h,.699*m,.699*x,.029,.053,.115,.008,0,0,f),o(Ye,.695*m,.695*x,.035,.038,.033,.005,0,0,f))}p(kt,0,0,.014,.196,.025,48),r(h,0,0,.022,.184,.013),r(2566956,0,0,.022,.148,.012),p(858146,0,0,.028,.132,.007,48);for(let d=0;d<20;d++)p(Bt,.165*Math.sin(d*Math.PI/10),.165*Math.cos(d*Math.PI/10),.031,.007,.008,6);if(t){let d=e?.115:.034;p(kt,.34,-.24,.018,.116,.01,32),p(h,.34,-.24,.023,.091,.012,32),r(Bt,.34,-.24,d,.084,.013),a(ne,[.18,-.045,.032],[.34,-.24,d],.019),p(Ye,.34,-.24,d,.026,.014,8)}return s.finish(),i}function pd(n,t){let e=aa(n,t);return e.name=t?"Floor pressure hatch":"Ventral port",e.rotation.x=t?-Math.PI/2:Math.PI/2,e.position.set(0,t?.009:ni.outerY,ni.z),e}function hs(n,t,e,i,s){let r=new Or;return r.name=t,r.position.set(e,i,s),n.add(r),r}function c0(n,t,e,i,s,r,o){let a=[],c=[],l=[],h=[],u=[],f=r?.309:.408;for(let g=0;g<=56;g++){let v=g/56,S=v*s,T=Lt.smoothstep(S,f-.094,f+.083),_=Lt.smoothstep(v,.87,1),w=r?.088+.021*Math.cos(v*2.7):.112+.01*Math.cos(v*3.3);for(let y=0;y<28;y++){let E=y*Math.PI*2/28,A=Math.sin(S*125+2*Math.cos(E*2)+Math.sin(E+12*S)),b=.044*Math.cos(54*S+2.3*Math.sin(E)*Math.sin(17*S))+.047*A,M=y===7||y===21,C=w*(1+b-(M?.034:0))*(1-.09*Math.exp(-((S-f)**2)/.003));a.push(e+C*Math.cos(E),i-S,C*(r?1.03:1.13)*Math.sin(E)),l.push(0,1,2,0),h.push(1-T,T-_,_,0);let P=(M?.49:.9)+b*1.65;if(u.push(P,P*.979,P*.92),g===0)continue;let k=g*28+y,z=g*28+(y+1)%28;c.push(k-28,z-28,k,k,z-28,z)}}let m=new Me;m.setAttribute("position",new ue(a,3)),m.setAttribute("skinIndex",new As(l,4)),m.setAttribute("skinWeight",new ue(h,4)),m.setAttribute("color",new ue(u,3)),m.setIndex(c),m.computeVertexNormals(),n.updateMatrixWorld(!0);let x=new Lo(m,o);return n.add(x),x.bind(new Do(t)),x.frustumCulled=!1,x}function Vc(n){let r=de(n),o=hs(r,"pelvis",0,.905,0),a=hs(o,"spine",0,.015,0),c=xe(a),l=new wn({color:14802903,roughness:.91,vertexColors:!0,side:ze});function h(d,f,m,x,g,v,S,T){let _=new Mn(1,24,24);if(f===14078663&&x<.49){let w=_.attributes.position;for(let y=0;y<w.count;y++){let E=w.getX(y),A=w.getY(y),b=w.getZ(y),M=1+.046*Math.sin(24*A+E*5+2*b)+.025*Math.cos(12*A-7*b);w.setXYZ(y,E*M,A,b*M)}_.computeVertexNormals()}d.add(_.scale(v,S,T),f,m,x,g)}h(c,14078663,0,.286,0,.254,.344,.168),c.box(14078663,0,.272,.008,.481,.517,.29,0,0,0,.104),h(c,14078663,0,.035,0,.227,.162,.148);for(let d=0;d<6;d++)c.tor(d%2?14078663:9934994,0,.087+d*.017,0,.163,.012,Math.PI/2,0,0,24);c.box(3422267,0,.24,.14,.407,.4,.15,0,0,0,.055),c.box(14078663,0,.29,.221,.365,.424,.117,0,0,0,.041),c.box(9934994,0,.285,.28,.338,.011,.012);for(let d=0;d<9;d++)c.box(12368303,0,.184+d*.011,.281,.317,.005,.009);for(let d of[-1,1]){c.rod(6315866,[0,.36,.289],[d*.158,.49,.296],.042,8),c.rod(13420990,[0,.363,.307],[d*.158,.493,.311],.034,8),c.cyl(5856348,d*.117,.459,.339,.014,.019),c.cyl(4738126,d*.061,.389,.339,.01,.014),c.box(14998986,d*.164,.362,-.156,.128,.213,.053,0,0,-d*.2,.016);for(let f=0;f<9;f++){let m=-1.24+f*.33;c.box(f%3?11118754:1909286,d*.176,.441+.103*Math.cos(m),.177*Math.sin(m),.092,.039,.061,-m,0,0,.007),c.box(3422267,d*.176,.459+.103*Math.cos(m),.178*Math.sin(m),.027,.023,.063,-m)}}c.box(2699059,.139,.328,-.192,.108,.029,.008),c.cyl(1588841,0,.39,-.211,.042,.016),c.box(Bt,0,.226,-.168,.103,.101,.024,0,0,0,.009);for(let d=0;d<3;d++)for(let f of[-1,1])c.cyl(kt,.021*f,.197+.026*d,-.187,.009,.017);c.box(14078663,0,.13,.217,.472,.1,.152,0,0,0,.023),c.box(1909286,0,.128,.3,.04,.095,.017),c.box(14078663,0,.333,-.151,.297,.25,.081,0,0,0,.034),c.cyl(3422267,0,.39,-.194,.047,.015);for(let d=0;d<5;d++)c.box(d===2?10897960:1909286,(d-2)*.034,.283,-.196,.021,.022,.01);c.cyl(1909286,0,.544,0,.159,.119,0);for(let d=0;d<5;d++)c.tor(d%2?3422267:1909286,0,.517+.013*d,0,.155,.01,Math.PI/2);c.box(kt,0,.632,.151,.093,.37,.056,-.18,0,0,.017);for(let d of[-.023,.023])c.rod(2238251,[d,.456,.194],[d,.848,.133],.015,10);for(let d=0;d<6;d++)c.box(Bt,0,.594+.033*d,.184,.073,.009,.014);c.tor(9934994,0,.578,0,.146,.018,Math.PI/2),h(c,14078663,0,.72,0,.168,.184,.174),h(c,1909286,0,.705,-.045,.172,.143,.166),c.cyl(kt,0,.689,0,.171,.091,0,0,0,36);let u=new ee(new Mn(1,32,20),new Di({color:1518386,specular:11322575,shininess:56}));u.scale.set(.164,.129,.15),u.position.set(0,.708,-.071),a.add(u);let p=[];for(let d of[-1,1]){let f=d*.128;c.rod(9934994,[f*1.52,.46,.281],[0,.332,.292],.025),c.rod(14078663,[f*1.49,.476,.289],[0,.353,.308],.02),c.rod(3422267,[d*.051,.57,.135],[d*.041,.858,.117],.011),c.rod(9934994,[d*.055,.191,.28],[d*.055,.313,.281],.01),c.box(8797219,f,.124,.297,.056,.018,.021,0,0,d*.16),c.box(9934994,f,.462,.171,.067,.14,.19,0,0,0,.021),c.cyl(9934994,d*.171,.7,-.015,.057,.027,0,0,Math.PI/2),c.cyl(3422267,d*.185,.7,-.015,.043,.012,0,0,Math.PI/2);let m=hs(a,"shoulder"+d,d*.248,.435,0),x=hs(m,"elbow"+d,0,-.309,0),g=hs(x,"wrist"+d,0,-.26,0),v=hs(o,"hip"+d,f,0,0),S=hs(v,"knee"+d,0,-.408,0),T=hs(S,"ankle"+d,0,-.399,0);c0(r,[m,x,g],d*.248,1.355,.569,!0,l),c0(r,[v,S,T],f,.905,.807,!1,l);let _=xe(m),w=xe(x),y=xe(v),E=xe(S);h(_,14078663,0,0,0,.109,.106,.112),_.box(9934994,d*.104,-.108,0,.012,.123,.114,0,0,0,.008);for(let b=0;b<5;b++)_.box(b%2?14078663:10503222,d*.112,-.09-b*.013,0,.006,.012,.086);w.box(3422267,0,-.129,.065,.123,.205,.048,0,0,0,.018),w.cyl(1909286,0,-.261,0,.084,.084,0),h(w,3422267,0,-.338,0,.065,.098,.08),h(w,kt,-d*.044,-.326,-.062,.032,.069,.032),y.box(14078663,d*.107,-.217,.006,.034,.174,.165,0,0,0,.021),E.box(9934994,0,-.026,-.105,.138,.143,.052,0,0,0,.027);for(let b=0;b<7;b++)y.tor(b%2?14078663:11907239,0,-.303-b*.017,0,.094,.019,Math.PI/2+.065*Math.sin(b),0,0,20),E.tor(14078663,0,-.093-b*.022,0,.101,.016,Math.PI/2+.11*Math.cos(b),0,0,20),_.tor(14078663,0,-.202-b*.014,0,.077,.012,Math.PI/2,0,0,16);let A=xe(T);A.cyl(3422267,0,.038,0,.102,.127,0),A.tor(9934994,0,.087,0,.097,.012,Math.PI/2),A.box(6842211,0,-.003,-.052,.186,.139,.327,0,0,0,.053),A.box(1909286,0,-.066,-.051,.193,.049,.334,0,0,0,.018);for(let b=0;b<9;b++)A.box(kt,0,-.093,-.194+b*.035,.183,.017,.024);for(let b=0;b<3;b++)A.box(9934994,0,.02+b*.029,.111,.139,.013,.012);for(let b of[_,w,y,E,A])b.finish();p.push({arm:m,elbow:x,leg:v,knee:S,ankle:T,side:d})}return c.finish(),{root:r,pose(d,f,m,x){if(r.visible=d.out&&f.view!==1,!r.visible)return;let g=f.yaw+(d.walkAngle||0),v=Math.sin(g),S=Math.cos(g),T=ct(d.jumpHeight*4,0,1),_=d.gait||0,w=(d.effort||0)*(1-T),y=ct((d.move-2)/1.7,0,1);r.position.set(d.x,m+d.jumpHeight,d.z),r.rotation.y=g,o.position.y=.905-.105*d.landFlex-w*(.044+.022*Math.cos(_*4*Math.PI)),o.position.x=.027*w*Math.sin(_*Math.PI*2),a.rotation.y=.097*Math.sin(_*2*Math.PI)*w,a.rotation.x=-.044*d.move,a.position.y=.015+.003*Math.sin(d.t*2);for(let{arm:E,elbow:A,leg:b,knee:M,ankle:C,side:P}of p){let k=(_+(P===1?.5:0))%1,z=.59-y*.18,D=ct((k-z)/(1-z),0,1),R=d.stepLength||1.42,H=(d.reverse?-1:1)*w*R*(k<z?k-z*.5:z*(.5-Lt.smoothstep(D,0,1))),N=(P>0?.148:.088)*T+Math.sin(D*Math.PI)*w*(.128+y*.12),j=P*.128,ft=W=>x(d.x+j*S+W*v,d.z+W*S-j*v),Pt=ft(H)-m,Wt=o.position.y-.101-Pt-N,st=ct(Math.hypot(H,Wt),.22,.8068);b.rotation.x=Math.atan2(-H,Wt)+Math.acos(ct((st*st+.408**2-.399**2)/(.816*st),-1,1)),M.rotation.x=-Math.acos(ct((st*st-.408**2-.399**2)/(2*.408*.399),-1,1)),C.rotation.x=ct(Math.atan2(ft(H-.1)-ft(H+.1),.2),-.47,.47)-b.rotation.x-M.rotation.x-.28*N,E.rotation.z=P*(.14+.034*w+.36*T),E.rotation.x=1.05*H+.04,A.rotation.x=.18+.28*w+.54*y}}}}function h0(n,t,e,i,s,r,o){let a=n.matrixWorld.clone().invert(),c=t[e],l=t[e+"Q"],h=[],u=X(),p=X();n.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=i.get(x)?.original||x.geometry;if(!g.userData.pieces&&!g.userData.shell)return;let v=a.clone().multiply(x.matrixWorld),S=g.attributes.position,T=i.get(x)?.missing;function _(w,y){let E=y.distanceTo(c);E<3.6+t.strength*2.7&&h.push({obj:x,mesh:g,mat:v,ids:w,p:y,distance:E})}if(g.userData.shell){let w=new Map;for(let y=0;y<S.count;y+=3){if(T?.has(y))continue;u.set(0,0,0);for(let A=y;A<y+3;A++)u.add(p.fromBufferAttribute(S,A));if(u.divideScalar(3).applyMatrix4(v),u.distanceToSquared(c)>25)continue;let E=[u.x,u.y,u.z].map(A=>Math.floor(A/.72)).join();w.has(E)||w.set(E,{ids:[],p:u.clone()}),w.get(E).ids.push(y,y+1,y+2)}for(let{ids:y,p:E}of w.values())_(y,E)}else{let w=0;for(let y of g.userData.pieces){if(!T?.has(w)){u.set(0,0,0);for(let E=w;E<w+y;E+=3)u.add(p.fromBufferAttribute(S,E));u.multiplyScalar(3/y).applyMatrix4(v),u.distanceToSquared(c)<42&&_([w],u.clone()),h.at(-1)?.obj===x&&h.at(-1).ids[0]===w&&(h.at(-1).count=y)}w+=y}}}),h.sort((x,g)=>x.distance-g.distance);let d=new Set,f=1273+Math.floor(t.t*8743)+(e==="ship"?396:0),m=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let x of h.slice(0,Math.round(4+31*t.strength))){let{obj:g,mesh:v,p:S,mat:T,count:_}=x,w=_?Array.from({length:_},(k,z)=>z+x.ids[0]):x.ids;i.has(g)||i.set(g,{original:v,missing:new Set});let y=i.get(g);for(let k of w)y.missing.add(k);if(d.add(g),o>22)continue;let E=new Me;for(let[k,z]of Object.entries(v.attributes)){let D=new Float32Array(w.length*z.itemSize),R=0;for(let U of w)for(let H=0;H<z.itemSize;H++)D[R++]=z.getComponent(U,H);E.setAttribute(k,new ke(D,z.itemSize))}let A=new ee(E,g.material),b=new cn;b.add(A),r.add(b),A.matrixAutoUpdate=!1,A.matrix.makeTranslation(-S.x,-S.y,-S.z).multiply(T);let M=S.clone().sub(c).applyQuaternion(l).add(t.origin),C=X(m()-.5,m()-.5,m()-.5).normalize(),P=X(m()-.5,m()-.5,m()-.5).normalize().addScaledVector(t.n,.55);P.multiplyScalar((2+m()*18)*(.3+t.strength)),e==="station"&&P.add(t.velocity),s.push({event:t,pivot:b,geom:E,pos:M,speed:P,axis:C,rotation:l,rate:1+m()*7})}for(let x of d){let{original:g,missing:v}=i.get(x),S=[];for(let T=0;T<g.attributes.position.count;T++)v.has(T)||S.push(T);x.geometry===g?x.geometry=g.clone():x.geometry.dispose(),x.geometry.setIndex(S)}}function u0(n){let t=new Map,e=[],i=null,s=0,r=null,o,a=new cn;n.add(a);let c=new cn;n.add(c);let l=new is(16752466,0,32);c.add(l);let h=new Map;function u(f,m,x){for(let[g,v]of Object.entries(f.sections)){let S=v.area>0&&v.pressure>.8,T=h.get(g);if(!T&&!S)continue;if(!T){T=new cn,n.add(T),h.set(g,T);for(let y=0;y<12;y++)ii(T,0,0,0,1,1,12640764,0)}let _=g[0]==="R"?x:m;if(T.visible=S&&_.visible,!T.visible)continue;T.position.copy(v.arm).applyQuaternion(_.quaternion).add(_.position),T.quaternion.setFromUnitVectors(X(0,0,1),v.normal.clone().applyQuaternion(_.quaternion));let w=Math.min(1,Math.sqrt(v.area/.028))*v.pressure/101.325;T.children.forEach((y,E)=>{let A=(f.t*2.7+E/12)%1;y.position.set(.56*A*Math.sin(E*31),.48*A*Math.cos(E*17),.12+A*6.5),y.scale.setScalar(.68+A*3.1),y.material.opacity=w*.55*(1-A)**1.4})}}let p=[];for(let f=0;f<14;f++){let m=ii(c,0,0,0,1,1,f%3?16745004:16774594,1),x=X(Math.cos(f*2.4),Math.sin(f*2.4),Math.sin(f*5.7)).multiplyScalar(f?.45+f%4*.26:0);p.push({dir:x,p:m})}function d(){for(let[f,{original:m}]of t)f.geometry.dispose(),f.geometry=m;for(let f of e)f.geom.dispose();for(let f of h.values()){n.remove(f);for(let m of f.children)m.material.dispose()}h.clear(),e=[],s=0,t.clear(),a.clear()}return(f,m,x,g,v)=>{if((f.damage!==i||x!==r)&&(d(),i=f.damage,r=x),c.visible=!1,o&&(o.root.visible=!1),!i.length)return;if(u(f,x,m),v&&s<i.length)for(x.updateMatrixWorld(!0),m.updateMatrixWorld(!0);s<i.length;s++){let b=i[s];h0(x,b,"station",t,e,a,f.t-b.t),h0(m,b,"ship",t,e,a,f.t-b.t)}for(let b=e.length-1;b>=0;b--){let M=e[b],C=f.t-M.event.t;if(C>22){a.remove(M.pivot),M.geom.dispose(),e.splice(b,1);continue}M.pivot.position.copy(M.pos).addScaledVector(M.speed,C),M.pivot.quaternion.setFromAxisAngle(M.axis,C*M.rate).multiply(M.rotation)}let S=i.at(-1),T=f.t-S.t;if(T<1.46){c.visible=!0,c.position.copy(S.origin);let b=(.16+S.strength)*Math.exp(-T*3.9);l.intensity=3200*b;for(let{p:M,dir:C}of p)M.position.copy(C).multiplyScalar(T*11),M.scale.setScalar((9+T*28)*(1.26-.44*C.length())*(.32+S.strength)),M.material.opacity=Math.min(1,b*2.7)}if(!f.eva)return;o??=Vc(n);let{pos:_,orientation:w}=f.eva;if(o.pose({out:!0,move:0,t:f.t,x:0,z:0,jumpHeight:.2,landFlex:0},f,0,()=>0),o.root.quaternion.copy(w).multiply(new re().setFromEuler(new ae(.25*Math.sin(T*.8),0,.38*Math.cos(T*.46)))),o.root.position.copy(_).addScaledVector(X(0,1,0).applyQuaternion(w),-1),o.root.visible=f.view!==1,f.view===3)return;if(f.view===1){g.position.copy(_).addScaledVector(X(0,1,0).applyQuaternion(w),.62),g.quaternion.copy(w),g.updateMatrixWorld();return}let y=Lt.smoothstep(T,1,5),E=S.origin.clone().add(X(14,7,21).applyQuaternion(S.shipQ)),A=_.clone().add(X(1.3,1.3,5.1).applyQuaternion(w));g.position.copy(E.lerp(A,y)),g.up.set(0,1,0).applyQuaternion(w),g.lookAt(S.origin.clone().lerp(_,y)),g.up.set(0,1,0),g.updateMatrixWorld()}}function d0(n,t,e){let i=document.createElement("div");i.id="touchDeck",i.innerHTML='<button id="stick" aria-label="Steer"><span></span><b>Steer</b></button><div id="trim"></div><div id="powerPad"></div>',document.getElementById("hud").appendChild(i);let s=i.firstChild,r=s.firstChild,o=new Map,a=new Set,c=0,l=0,h=null,u="",p=!1,d=!1,f=matchMedia("(any-pointer:coarse),(max-width:600px)");function m(y){for(let E of o.values())if(E.keys.includes(y))return!0;return a.has(y)}function x(){h=null,c=l=0,r.style.transform="",s.classList.remove("held")}function g(y){y===h&&x();let E=o.get(y);if(E){o.delete(y);for(let A of E.keys)m(A)||i.querySelector('[data-hold="'+A+'"]')?.classList.remove("held");m(E.button.dataset.hold)||E.button.classList.remove("held")}}function v(){a.clear();for(let y of o.keys())g(y);x(),i.querySelectorAll(".held").forEach(y=>y.classList.remove("held"))}function S(y){if(h!==y.pointerId)return;let E=s.getBoundingClientRect(),A=y.clientX-E.left-E.width/2,b=y.clientY-E.top-E.height/2,M=E.width*.33,C=Math.hypot(A,b),P=Math.max(0,Math.min(1,(C/M-.14)/.86));c=A/(C||1)*P,l=-b/(C||1)*P,Math.abs(c)<.055&&(c=0),Math.abs(l)<.055&&(l=0),r.style.transform="translate("+c*M+"px,"+-l*M+"px)"}s.onpointerdown=y=>{h==null&&(y.preventDefault(),h=y.pointerId,s.setPointerCapture(h),s.classList.add("held"),S(y))},s.onpointermove=S,i.oncontextmenu=y=>y.preventDefault();for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,E=>g(E.pointerId));function T(y,E,A,b=A){let M=document.createElement("button");return M.type="button",M.dataset.hold=E,M.textContent=A,M.setAttribute("aria-label",b),y.append(M),["gear","fine","rcs"].includes(E)?(M.onclick=()=>{E==="gear"&&e(),E==="fine"&&(p=!p),E==="rcs"&&(d=!d),_()},M):(M.onpointerdown=C=>{if(C.preventDefault(),E==="Space"&&u==="air"&&t()){a.delete(E);return}M.setPointerCapture(C.pointerId),o.set(C.pointerId,{keys:[E],button:M}),E==="Space"&&u==="foot"&&a.add(E),M.classList.add("held")},(E==="KeyW"||E==="Space")&&(M.onpointermove=C=>{let P=o.get(C.pointerId);if(!P||u!=="air")return;let k=E==="KeyW"?"Space":"KeyW",z=i.querySelector('[data-hold="'+k+'"]'),D=z.getBoundingClientRect();C.clientX>=D.left&&C.clientX<=D.right&&C.clientY>=D.top&&C.clientY<=D.bottom?(P.keys.length===1&&P.keys.push(k),z.classList.add("held")):P.keys.length>1&&(P.keys.pop(),m(k)||z.classList.remove("held"))}),M)}function _(){if(!f.matches)return;let y=n.walk?"foot":n.view===3&&!n.surface&&!n.entry?"camera":n.aboardWalk||n.docked||n.seal?"linked":n.surface||n.entry||n.liftAxis?"air":!n.carrier&&n.sol===n.stationSol&&n.range<4e3?"dock":"space",E=i.children[1],A=i.children[2];if(u!==y){let M=P=>P==="dock"||P==="space"||P==="air",C=M(y)&&M(u);if(C){for(let[P,k]of o)["KeyW","KeyS","KeyA","KeyD"].includes(k.keys[0])?k.keys.length=1:g(P);for(let P of[...E.children,...A.children])["KeyW","KeyS","KeyA","KeyD"].includes(P.dataset.hold)?P.classList.toggle("held",m(P.dataset.hold)):P.remove()}else v();u=y,d=p=!1,i.dataset.mode=u,C||(E.replaceChildren(),A.replaceChildren()),y==="foot"||y==="camera"?(n.surface?.out&&T(A,"Space","Jump"),T(A,"ShiftLeft",y==="foot"?"Run":"Fast")):y!=="linked"&&(C||(T(E,"KeyA","\u21B6","Roll left"),T(E,"KeyD","\u21B7","Roll right")),u==="air"?(T(E,"gear","Gear","Toggle landing gear"),T(E,"KeyZ","Drag","Air brake")):u==="dock"&&(T(E,"fine","Fine","Precision thrust"),T(E,"rcs","RCS","Translate with joystick")),C||T(A,"KeyW","Main","Main thrust"),u==="air"?T(A,"Space","Lift","Lift or double tap to hold altitude"):T(A,"ShiftLeft","Boost"),C||T(A,"KeyS","Retro","Reverse thrust"),T(A,u==="air"?"KeyB":"Space","Brake"))}i.hidden=y==="linked"||!!n.fall||!!n.dead||!!(n.surface?.flood&&n.surface.flood!=="ready");let b=d?"Move":u==="foot"?"Walk":u==="camera"?"Move":"Steer";s.lastChild.textContent!==b&&(s.lastChild.textContent=b,s.setAttribute("aria-label",b));for(let[M,C]of[["fine",p],["rcs",d],["gear",n.gear],["Space",u==="air"&&(n.surface||n.entry)?.hold!=null]]){let P=i.querySelector('[data-hold="'+M+'"]');P&&P.getAttribute("aria-pressed")!==String(C)&&P.setAttribute("aria-pressed",String(C))}}function w(){if(!f.matches)return null;let y=u==="foot"||u==="camera";return{x:y||d?0:l,y:y||d?0:-c,drive:y?l:0,side:y?c:0,strafe:d?c:0,lift:d?l:0,precision:p}}return f.onchange=()=>{v(),u="",_()},_(),{enabled:f,down:m,reset:v,axes:w,sync:_,consume:()=>a.clear()}}function md(n){return n.engine==="off"?"Engines off":n.engine==="ready"?Math.abs(n.thrust)>.025?"Burn":"Idle":n.engine==="stop"?n.spool>.32?"Cutoff":"Cooling":n.spool<.32?"Priming":n.spool<.73?"Igniting":"Stabilizing"}function f0(n){let t=n.surface;if(!t&&n.integrity<=.01){n.message("Ranger disabled \xB7 Engines lost");return}if(n.auto||n.carrier||n.docked||n.seal||n.fall||n.entry||n.guided||t&&(t.phase!=="landed"||t.hatch||t.out||t.flood&&t.flood!=="ready")){n.message("Engine controls locked during this operation");return}if(n.engine==="ready"||n.engine==="start")n.engine="stop",n.thrust=0,t&&(t.launchQueued=!1);else if(n.engine==="off")n.engine="start";else return;n.message(n.engine==="start"?"Fuel feed open \xB7 Ignition sequence":"Fuel cutoff \xB7 Cooling engines",2.2),n.say(n.engine==="start"?"engineup":"enginedown")}function p0(n,t){n.engine==="start"?(n.spool=ct(n.spool+t/3.6,0,1),n.spool===1&&(n.engine="ready",n.message("Engines online",1.8))):n.engine==="stop"&&(n.spool=ct(n.spool-t/2.1,0,1),n.spool===0&&(n.engine="off",n.message("Engines offline",1.6)))}function Gc(n){return n.docked||n.carrier||n.seal?0:n.engine==="start"?.29*Math.sin(Math.PI*ct((n.spool-.35)/.65,0,1)):n.engine==="stop"?.22*n.spool*n.spool:n.engine!=="ready"||n.thrust<.012?0:Math.sqrt(n.thrust)}function Qs(n){let t=n.precision?0:n.thrust,e=Math.max(Math.abs(n.translation.x),Math.abs(n.translation.y),n.precision?Math.abs(n.translation.z):0),i=e>5e-4&&Math.abs(t)<5e-4,s=i?e:Math.abs(t),r=i?"RCS":t<-5e-4?"Reverse":"Thrust",o=(s>5e-4&&s<.01?(s*100).toFixed(1):Math.round(s*100))+"%";return{main:t,jets:e,rcs:i,activity:s,label:r,percent:o}}var Hc=n=>!!(n.sol||n.gateZone||n.auto?.legs||n.docked||!n.auto&&!n.carrier&&n.sol===n.stationSol&&(n.range<125||n.interrupted?.id===1));var m0=[[-6,10],[6,10],[-6,-11.6],[6,-11.6]],no=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Wc(n,t){let e=0,i=1;for(let[s,r,o]of[[0,-5.43,5.43],[1,-10.9,9.17]]){let a=t[s]-n[s];if(Math.abs(a)<1e-8){if(n[s]<r||n[s]>o)return!0;continue}let c=(r-n[s])/a,l=(o-n[s])/a;e=Math.max(e,Math.min(c,l)),i=Math.min(i,Math.max(c,l))}return e>i}function gd(n,t){if(Wc(n,t))return[t];let e=1/0,i=[];for(let s of m0)for(let r of m0){if(!Wc(n,s)||!Wc(s,r)||!Wc(r,t))continue;let o=no(n,s)+no(s,r)+no(r,t);o<e&&(e=o,i=s===r?[s,t]:[s,r,t])}return i}function qc(n,t){n.order=t,n.path=[],n.jobIndex=0,n.nextJob=0,n.botActivity="Standing by"}var g0=[0,11.8],O2=[1.055,2.72],x0=[0,2.72],y0=[[3.8,14.4],[9,9.8],[10.5,1.2],[11,-8],[6.8,-13.6]];function v0(n,t,e,i){let[s,r]=i,[o,a]=e;!n.crossed&&r>=11.75&&(n.crossed=!0,n.path=[x0,g0],n.leaving=!0),n.crossed&&!n.returning&&(n.closing||n.left<24||n.inPassage&&r<10.5&&Math.abs(s)<1.02)&&(n.returning=!0,n.leaving=!1,n.path=(a<11.75&&a>1.5&&Math.abs(o)<1.18?[]:gd(e,g0)).concat([x0,O2]));let c=n.path;if(!n.crossed)return n.botActivity="Standing by",e;if(n.returning)n.botActivity=c.length?"Returning to Ranger":"Aboard Ranger";else if(n.leaving)n.botActivity="Clearing ramp";else if(n.order==="survey"){if(!c.length&&n.t>=n.nextJob){let m=y0[n.jobIndex++%y0.length];c.push(...gd(e,m)),n.nextJob=1/0}!c.length&&n.nextJob===1/0&&(n.nextJob=n.t+10,n.readings++),n.botActivity=c.length?"Walking to sample site":["","","Testing water","Sampling ice","Sampling soil"][n.id]}else if(n.order==="hold")n.botActivity="Holding position";else{if(!c.length&&n.t>=n.nextJob){if(no(e,i)>(n.order==="call"?3.2:7)){let m=[s,r];Math.abs(s)<5.65&&r<9.5&&r>-11.2&&(m[0]=Math.sign(s||1)*5.75),c.push(...gd(e,m))}n.nextJob=n.t+1.6}c.length===1&&no(e,c[0])<3.1&&(c.length=0),!c.length&&n.order==="call"&&(n.order="hold"),n.botActivity=c.length?"Regrouping":n.order==="hold"?"Holding position":"Watching perimeter"}if(!c.length)return e;let l=c[0],h=no(e,l),d=(n.returning&&n.left<24||n.order==="call"||n.order==="follow")&&h>(n.robotSpeed>2.6?3:9)&&!(Math.abs(o)<1.55&&a<12)?4.6:n.returning?2.36:1.75;n.paceBot=(n.paceBot||0)+ct(Math.min(d,Math.sqrt(9*h))-(n.paceBot||0),-t*5,t*4);let f=Math.min(1,Math.max(.24,n.paceBot)*t/Math.max(1e-6,h));return f===1&&(c.shift(),c.length||(n.leaving=!1)),[o+(l[0]-o)*f,a+(l[1]-a)*f]}var en=[0,0,12.748645,7.84532,9.80665];var la=cs,Xc=11.74;function us(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return X(n.shipX+t*s+e*i,0,n.shipZ+e*s-t*i)}function vn(n,t,e){let i=Math.sin(n.yaw),s=Math.cos(n.yaw);return t-=n.shipX,e-=n.shipZ,[t*s-e*i,e*s+t*i]}var xd=n=>us(n,0,10).distanceTo(X(n.x,0,n.z))<4.8,V2=n=>n.id===2?-.34:0,_0=n=>(n.id===2?.96:1.24+(n.gearHeight||0))+n.heave+-.82,M0=(n,t,e,i)=>{let[s,r]=vn(n,t,e);return r<.31||r>=Xc||Math.abs(s)>(r>la?.94:1.65)?i:_0(n)+(V2(n)-_0(n))*ct((r-la)/(Xc-la),0,1)};function ca(n){if(n.seatMove||!n.walk||n.dead||n.fall||n.surface?.impact)return!1;let t=n.surface;if(t?.out){if(!t.inPassage||t.phase!=="landed"||t.seatMotion||t.impact)return!1;let[s,r]=vn(t,t.x,t.z);return r>=.94&&r<=2.86&&Math.abs(s)<=.59}if(n.view!==1)return!1;let{x:e,z:i}=n.walkPos;return n.inRanger?i<=2.45&&Math.abs(e)<.68:n.deck===0&&Math.hypot(e,i+26.18)<2.05}function w0(n){let t=n.surface;if(!t.seatMotion){if(t.out){let[e,i]=vn(t,t.x,t.z);if(!ca(n)){n.message("Walk up the ramp and forward to the pilot seat");return}t.seatApproach=Math.max(0,i-1.24)/1.56,t.closing=!0,t.seatMotion=-1,t.seatFrom=[e,i,n.yaw],t.seatTime=0}else{let e=n.aboardWalk;if(t.out=n.walk=!0,t.closing=!1,t.seatMotion=e?0:1,t.seatTime=0,t.x=t.shipX,t.z=t.shipZ,t.bot.copy(us(t,1.055,2.72)),qc(t,"survey"),t.returning=t.leaving=!1,t.readings??=0,t.jumpHeight=t.jumpSpeed=t.landFlex=0,t.crewInside=!0,t.crossed=!1,t.heading=Math.PI+t.yaw,e){let i=us(t,n.walkPos.x,n.walkPos.z);t.x=i.x,t.z=i.z,t.depth=n.walkPos.z,t.eye=n.walkPos.y,t.inPassage=!0,t.strideVel=X(),n.yaw+=t.yaw,n.aboardWalk=!1,n.innerDoor=1}else n.yaw=t.yaw,n.pitch=-.1;n.thrust=0,t.launchQueued=!1,n.message("Aft hatch \xB7 Walk forward to exit")}n.view=1,t.seatMotion&&S0(n,0)}}function S0(n,t){let e=n.surface;e.seatTime+=t;let i=e.seatMotion===1,s=i?0:e.seatApproach,r=Lt.smoothstep(e.seatTime-s,0,1.42),o=i?r:1-r,[a,c,l]=i?[0,1.24,e.yaw+Math.PI]:e.seatFrom,h=Math.min(s,e.seatTime),u=s?Lt.smoothstep(h,0,Math.min(.33,s)):0,p=us(e,-.86+(a*(1-u)+.86)*Lt.smoothstep(o,0,.68),.451+(c-h*1.56-.451)*Lt.smoothstep(o,.55,1));e.x=p.x,e.z=p.z,e.depth=vn(e,e.x,e.z)[1],e.eye=eo[1]+.324*o,e.inPassage=!0,n.yaw=e.yaw+Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw))*o,n.pitch=-.052-.08*o,r===1&&(e.seatMotion=0,e.eye=1.628,i||(e.out=!1,n.resumeSeat()))}function b0(n,t,e){let[i,s]=vn(n,t,e),r=Math.abs(i);return r>5.13||s<-10.6||s>8.66?!0:s<.95?!1:s<2.33?r<.265:s<2.79?r<.56:n.hatch<.985&&(s>7.85||n.depth<2.79)?!1:r<(s<3.48?.47:s>7.69?.51:.62)}function G2(n,t){let e=vn(n,n.bot.x,n.bot.z),i=v0(n,t,e,vn(n,n.x,n.z)),s=us(n,...i).sub(n.bot);n.bot.add(s);let[r,o]=vn(n,n.bot.x,n.bot.z);if(n.crewInside=o<7.3&&o>1.3&&Math.abs(r)<1.6,n.stride+=s.length(),n.robotSpeed+=(s.length()/t-n.robotSpeed)*(1-Math.exp(-t*11)),n.roll+=ct((n.robotSpeed>3.32?1:0)-n.roll,-t*1.6,t*1.6),s.length()>.001){let a=Math.atan2(s.x,s.z)-n.heading;n.heading+=ct(Math.atan2(Math.sin(a),Math.cos(a)),-t*4,t*4)}}function T0(n,t,e,i){if(t.seatMotion)S0(n,e);else if(t.out){let{drive:o=0,side:a=0,x:c=0,y:l=0,boost:h=!1}=i;n.yaw+=l*e*1.52,n.pitch=ct(n.pitch+c*e*1.25,-1.25,1.25);let p=t.depth<Xc&&t.depth>0&&Math.abs(vn(t,t.x,t.z)[0])<1.6?1.56:(h?3.78:1.87)*(t.id===2?.74:1),d=X(a,0,-o).applyAxisAngle(X(0,1,0),n.yaw).clampLength(0,1).multiplyScalar(p),[f,m]=vn(t,t.x,t.z);if(o&&!a&&m>0&&m<10.7&&Math.abs(f)<.93&&Math.abs(Math.sin(n.yaw-t.yaw))<.32){let y=X(Math.cos(t.yaw),0,-Math.sin(t.yaw));d.addScaledVector(y,-d.dot(y)-f*2.9)}i.brake&&!t.jumpHeld&&!t.inPassage&&!t.jumpHeight&&!t.landFlex&&(t.jumpSpeed=3.12),t.jumpHeld=!!i.brake,t.landFlex=Math.max(0,t.landFlex-e*4.5),(t.jumpHeight>0||t.jumpSpeed>0)&&(t.jumpHeight+=t.jumpSpeed*e-.5*en[t.id]*e*e,t.jumpSpeed-=en[t.id]*e,t.jumpHeight<=0&&(t.jumpSpeed=t.jumpHeight=0,t.landFlex=1,t.landEvent=t.t));let x=e*(t.jumpHeight?1.15:t.id===3?5:9);t.strideVel??=X(),t.strideVel.add(d.sub(t.strideVel).clampLength(0,x));let g=t.strideVel.clone().multiplyScalar(e),v=t.x,S=t.z;b0(t,v+g.x,S)&&(t.x=ct(v+g.x,Math.min(0,t.shipX)-120,Math.max(0,t.shipX)+120)),b0(t,t.x,S+g.z)&&(t.z=ct(S+g.z,Math.min(0,t.shipZ)-120,Math.max(0,t.shipZ)+120));let[T,_]=vn(t,t.x,t.z);t.depth=_,t.inPassage=Math.abs(T)<1.1&&_>.5&&_<Xc,t.reverse=o<0;let w=a||o?Math.atan2(a*(t.reverse?1:-1),Math.abs(o)):0;t.walkAngle=(t.walkAngle||0)+(w-(t.walkAngle||0))*(1-Math.exp(-e*7)),t.move=Math.hypot(t.x-v,t.z-S)/e,t.pace+=t.jumpHeight?0:t.move*e,t.stepLength=1.32+.46*ct((t.move-1.6)/2,0,1),t.gait=((t.gait||0)+(t.jumpHeight?0:t.move)*e/t.stepLength)%1,t.effort=(t.effort||0)+(Math.min(1,t.move/.9)-(t.effort||0))*(1-Math.exp(-e*12))}(t.out||t.hatch)&&G2(t,e);let s=t.out&&!t.closing||!t.crewInside,r=t.hatch;t.hatch=ct(t.hatch+(s&&(n.engine==="off"||n.engine==="ready"&&!n.thrust)?1:-1)*e*.48,0,1),r>0&&!t.hatch&&(n.message("Hatch sealed"),t.strideVel=X(),t.move=0)}var vd=1.04,A0=3.24;function E0(n,t=1){let e=Math.abs(n)/(t*(n<0?A0:vd));return Math.exp(-e*(n<0?Math.sqrt(e):e))}var so=460,Yc=1130,H2=(8.376238-3.663366)/5,ds=H2*Math.sqrt(en[2]*so),Zc=250,Bi=ds*Zc,ha=so*vd*Math.sqrt(Math.log(Yc/.86)),yd=1650,C0=2950;function _d(n){let t=Math.min(1,Math.max(0,(n-yd)/(C0-yd)));return(1-t*t*(3-2*t))**2}var R0=`
  float edge=front+32.*sin(x*.002+t*.062)+4.*sin(x*.009-t*.094)+.48*sin(x*.044+t*.28);
  float q=z-edge;q-=${Bi.toFixed(5)}*floor(q/${Bi.toFixed(5)}+.5);
  float u=abs(q)/(q<0.?${(A0*so).toFixed(4)}:${(vd*so).toFixed(4)});
  float h=${Yc.toFixed(1)}+31.*sin(x*.0021+t*.055)+6.*sin(x*.009-t*.06)+.72*sin(x*.042+t*.25);
  float crest=z-q;
  float energy=1.-smoothstep(${yd}.0,${C0}.0,crest);
  // Distant repeats of the tide are behind the sea haze. Blend only the
  // distant mesh, never displace the water in the local physics patch.
  float horizon=1.-smoothstep(${(Bi*.29).toFixed(1)},${(Bi*.48).toFixed(1)},abs(z-craft.y));
  swell=exp(-u*(q<0.?sqrt(u):u))*energy*energy*horizon;
`;var Js=n=>n.waveFront;function bd(n,t,e=0){let i=(s,r,o)=>((s-t+o)%r+r)%r-o;return n===2?i(120+e/ds,Zc,0):1/0}function Md(n,t){let e=bd(t.id,n.t,t.shipZ);if(t.weatherTime=n.t%62831.853071795864,t.id===2){let i=ds*((n.t-120)%Zc)-ha;t.waveFront=i+Bi*Math.round((t.shipZ-i)/Bi)}e>t.left+60&&(t.warning=0),t.left=e}var I0=[[13.4,.31,.053],[8,-.52,.031],[5.3,.14,.026],[3.57,.82,.017],[2.21,-.37,.011],[1.69,1.3,.008],[1.11,-.19,.006]].map(([n,t,e],i)=>{let s=2*Math.PI/n;return[s*Math.sin(t),s*Math.cos(t),Math.sqrt(en[2]*s*Math.tanh(s*.46)),e,i*2.39]}),P0=I0.map(([n,t,e,i,s])=>"height+="+i.toFixed(5)+"*sin(dot(p,vec2("+n.toFixed(7)+","+t.toFixed(7)+"))-t*"+e.toFixed(7)+"+"+s.toFixed(4)+");").join(`
`);function Ks(n,t,e){let i=n.weatherTime??n.t,s=Js(n)+32*Math.sin(.002*t+.062*i)+4*Math.sin(.009*t-.094*i)+.48*Math.sin(.044*t+.28*i),r=e-s-Bi*Math.round((e-s)/Bi),a=(Yc+31*Math.sin(t*.0021+i*.055)+6*Math.sin(t*.009-i*.06)+.72*Math.sin(t*.042+i*.25))*E0(r,so)*_d(e-r);for(let[c,l,h,u,p]of I0)a+=u*Math.sin(c*t+l*e-i*h+p);return a}function k0(n,t,e){let i=t.shipX,s=t.shipZ,r=t.yaw,o=Math.sin(r),a=Math.cos(r),c=Ks(t,i-7*o,s-7*a),l=Ks(t,i+7*o,s+7*a),h=Ks(t,i-4*a,s+4*o),u=Ks(t,i+4*a,s-4*o),p=Ks(t,i,s),d=(c+l+h+u+p*2)/6;t.swell=d;let f=ct(d/85,0,1);if(t.phase!=="landed"&&p>t.h+1&&(t.phase="landed",t.free=t.guided=t.manualLift=!1,t.hold=null,t.h=t.sink=0,t.heave=p),t.phase!=="landed")return;d>.86&&t.flood!=="riding"&&(t.launchQueued=!1,n.engine="off",n.spool=t.spool=n.thrust=n.liftPower=0,t.flood="riding",t.water=1,t.passes++,t.charge=1,t.vent=0,t.spark=0,t.runout=0,t.crest=0,t.peakSpeed=0,t.sliding=!1,n.message("Intakes flooded \xB7 Ignition locked",4));let m=(l-c)/14,x=(u-h)/8,g=a*x+o*m,v=a*m-o*x,S=1+g*g+v*v,T=ct((d-850)/350,0,1),_=ds*f*(.31+1.02*T*T*(3-2*T)),w=t.sliding&&v<0,y=Math.hypot(t.vx,t.vz-_),E=w?.009+26e-5*y:.036+.009*y,A=(1-f)*.92+f*E;t.vx+=e*(-en[2]*g/S*f-t.vx*A),t.vz+=e*(-en[2]*v/S*f+(_-t.vz)*A),d>650&&t.vz>ds&&v<0&&(t.sliding=!0);let b=Math.atan2(-t.vx,-t.vz),M=Math.atan2(Math.sin(b-t.yaw),Math.cos(b-t.yaw)),C=f*ct((Math.hypot(t.vx,t.vz)-10)/25,0,1);t.yawRate+=(ct(M*.64,-.25,.25)*C-t.yawRate)*(1-Math.exp(-e*1.7)),t.yaw+=e*t.yawRate,t.shipZ+=e*t.vz,t.shipX+=e*t.vx;let P=(d-(t.lastLevel??d))/e;t.lastLevel=d,t.heaveRate+=e*(64*(d-t.heave)+12*(P-t.heaveRate)),t.heave=Math.max(p-.16,t.heave+t.heaveRate*e),t.pitchRate+=e*(22*(-Math.atan(m)-t.pitch)-7*t.pitchRate),t.rollRate+=e*(16*(Math.atan(x/Math.hypot(1,m))-t.bank)-5*t.rollRate),t.pitch+=e*t.pitchRate,t.bank+=e*t.rollRate,t.flood==="riding"&&(n.thrust=n.liftPower=n.spool=0,n.engine="off",t.launchQueued=!1,t.free=t.guided=t.manualLift=!1,t.hold=null,t.crest=Math.max(t.crest,d),t.surfing=(t.sliding||v>0)&&t.crest>d+1,t.surfSpeed=Math.hypot(t.vx,t.vz,P),t.surfing&&(t.runout+=e*Math.hypot(t.vx,t.vz),t.peakSpeed=Math.max(t.peakSpeed,t.surfSpeed)),d<.42&&(t.sliding||Js(t)>t.shipZ||_d(Js(t))<4e-4)&&(t.flood="drain",t.surfing=!1,n.message("Open the drains to clear the engines",5))),t.vent=Math.max(0,(t.vent||0)-e*1.6),t.spark=Math.max(0,(t.spark||0)-e*3.1),t.flood==="draining"?(t.water=Math.max(.31,t.water-e*(.033+.076*t.water)),t.water<=.31&&(t.flood="purge")):t.flood==="purge"||t.flood==="ignite"?t.charge=Math.min(1,t.charge+e*.32):t.flood==="starting"&&(t.spool=n.spool,n.engine==="ready"&&(t.flood="ready",n.message("Engines online \xB7 Hold Space for lift")))}function wd(n){let t=n.surface;return!t||t.phase!=="landed"||t.impact||t.out||t.hatch||n.dead||n.aboardWalk?null:t.flood==="drain"?"drain":t.flood==="purge"&&t.vent<=.05&&t.charge>.24&&t.water>0&&n.fuel>=.75?"purge":t.flood==="ignite"&&!t.water&&t.vent<=0&&t.charge>=.78&&n.fuel>0?"ignite":null}function L0(n,t,e){if(!(!e||e!==wd(n))){if(e==="drain")t.flood="draining";else if(e==="purge"){if(t.vent>.05){n.message("Valve cycling",.45);return}if(n.fuel<.75){n.message("Insufficient propellant");return}n.fuel-=.75,t.vent=.32+.68*t.charge,t.pulses=(t.pulses||0)+1;let i=Math.max(0,t.charge-.24)*(.105+.17*t.water);t.charge=0,t.water=Math.max(0,t.water-i),t.water?n.message(i<.026?"Weak pulse \xB7 Let pressure rebuild":"Water expelled \xB7 Recharging",1.25):t.flood="ignite"}else if(e==="ignite"){if(t.spark=1,t.attempts=(t.attempts||0)+1,t.charge<.78||t.vent>0){n.message("Ignition failed \xB7 Wait for pressure",1.3);return}if(!n.fuel){n.message("Fuel exhausted");return}t.flood="starting",n.engine="start"}}}function ua(n){let t=n.surface;if(!t||n.aboardWalk)return n.inRanger?n.aboardWalk?n.walkPos.z>3.3?"Airlock":"Ranger cabin":"Ranger pilot seat":n.aboardWalk?"Endurance deck":"Endurance helm";if(!t.out)return"Ranger pilot seat";let[e,i]=vn(t,t.x,t.z);return t.seatMotion?"Ranger cabin":Math.abs(e)<1.11&&i>.25&&i<=la?i<3?"Ranger cabin":"Airlock":"Outside"}function D0(n){let t=n.surface||n.entry,e=n.surface,i=ua(n),s=e?.flood==="riding",r=s?0:t?bd(t.id,n.t,e?.shipZ||0):1/0,o=e?e.hatch<=0?"Sealed":e.hatch<1?"Moving":"Open":n.linked?"Connected":n.seal?"Interlocked":"Sealed",a=s?e.surfing?"Sliding down wave":"On wave":e?.phase==="landed"?"Landed":t?.hold!=null?"Hover":n.linked?"Docked":t?t.sink<0?"Climbing":"Descending":"Spaceflight",{main:c,jets:l}=Qs(n);return{crew:i,hatch:o,state:a,outside:i==="Outside",hazard:r,controls:n.assisting?"TARS":t?.hold!=null?"Altitude hold":"Manual",fuel:n.carrier?n.endFuel:n.fuel,engine:e?.flood&&e.flood!=="ready"?e.flood:n.engine,main:c,rcs:l,lift:n.liftPower,gear:n.gearTravel<=0?"Up":n.gearTravel>=1?"Down":"Moving",sink:s?-e.heaveRate:t?.sink,altitude:s?e.heave:t?.alt??t?.h,water:e?.water,pressure:e?.charge}}var W2=["idle","walkby","engineup","enginedown","boost","boostoff","boostfuel","turn","leave","faster","slower","near","aligned","spinok","soft","deep","isco","noreturn","recover","cruise"];function $c(n,t){if(n.eva)return!1;let e=n.surface;return["stay","exit","down","sample","seal"].includes(t)?!1:t==="backnow"||t==="dustwarn"?ua(n)==="Outside"&&e?.left<50:t==="wave"||t==="missed"?e&&!e.impact&&e.h<45&&e.left<50:t==="hotentry"?!!(e?.unsafe||n.entry?.band?.warning===t):["lowentry","steep","shallow"].includes(t)?n.entry?.band?.warning===t:t==="icepath"?e?.id===3&&e.phase==="down":["fast","align","spin","fail","fuel","empty","stress","fall","warn","dock","undock",...W2].includes(t)?!0:t==="wet"||t==="ground"?!!e?.guided&&!e.out&&e.phase==="landed"&&e.t-e.touch<4:n.assisting}function tr(n,t,e){if(e===2)return 0;let i=Math.hypot(n,t),s=Math.max(0,i-46),r=n*.008,o=t*.008,a=0,c=1;for(let l=0;l<7;l++){a+=c*Math.abs(Math.sin(r+Math.sin(o*.83))*Math.cos(o-.5*Math.sin(r*1.7)));let h=r;r=r*1.65-o*1.22,o=o*1.65+h*1.22,c*=.51}return(.11*Math.sin(.51*n)+.13*Math.sin(.31*t))*ct((i-36)/11,0,1)+Math.min(s*.296,149)*a**(e===3?1.8:1.42)}function Oi(n){n.assisting&&(n.resumeClimb=!!(n.entry?.departing||n.surface?.phase==="up")),n.guided=!1;let t=n.surface;if(n.entry&&(n.entry.departing=!1),!(!t||t.phase==="landed")){if(t.guided||t.phase==="up"&&!t.manualLift||!t.free){let e=new ae().setFromQuaternion(t.attitude,"YXZ");t.pitch=e.x,t.bank=e.z,t.yaw=e.y,t.abortAttitude=null}t.free=!0,t.guided=!1,t.manualLift=!0}}function F0(n){let t=n.surface,e=n.entry;if(!t&&!e||t&&(t.out||t.impact||t.hatch||t.flood&&t.flood!=="ready")||!n.fuel||n.engine!=="ready")return;let i=t||e;if(i.hold!=null){i.hold=null,n.message("Altitude hold off",1.6);return}t?.phase==="landed"&&(t.phase="up",t.manualLift=!0,t.guided=!1,t.h=Math.max(0,t.heave),t.heave=t.heaveRate=0),Oi(n),i.hold=t?Math.max(t.h,1):e.alt,n.message("Altitude hold \xB7 "+i.hold.toFixed(1)+" m",2)}function Sd(n,t,e,i,s,r,o){return r&&(n.hold=null),r?s:n.hold!=null?ct(e-i+1.6*(n.hold-t)+2.53*n.sink,0,s):o?ct(e-i+n.sink*2.35,0,s):0}function Td(n,t,e){return Math.min(n*1.6,16,Math.sqrt(Math.max(0,t*t-e*e)))}function U0(n,t,e,i){let{drive:s=0,vtol:r=!1,brake:o=!1,x:a=0,y:c=0,side:l=0,boost:h=!1}=i,u=en[t.id]/(1+t.h/(t.local.radius*t.local.scale))**2,p=Math.exp(-t.h/4200),d=en[t.id]+17,f=n.fuel>0&&n.engine==="ready",m=(N,j,ft)=>N+ct(j-N,-ft*e,ft*e);t.pitchRate=m(t.pitchRate,ct(a,-1,1)*.27,.35),t.yawRate=m(t.yawRate,ct(c,-1,1)*.41,.49),t.pitch=ct(t.pitch+t.pitchRate*e,-1.56,1.56),t.yaw+=t.yawRate*e,t.rollRate+=e*(3.45*(ct(t.yawRate*.82-l*.32,-.59,.59)-t.bank)-3.36*t.rollRate),t.bank+=t.rollRate*e;let x=Math.sin(t.yaw),g=Math.cos(t.yaw),v=-x*t.vx-g*t.vz,S=g*t.vx-x*t.vz,T=Math.hypot(t.vx,t.vz);n.thrust=f?m(n.thrust,o?0:s,3.8):0;let _=(h?25:16)*n.thrust;t.transition=Math.sqrt(u/(.0046*p));let w=Math.max(0,v)**2*.0046*p,y=ct(Math.max(0,n.thrust)*2,0,1),E=ct(w/u,0,1)*y,A=E*ct(u+1.32*t.sink,-3,u*1.65)*Math.cos(t.bank)*Math.max(0,Math.cos(t.pitch)),b=A+_*Math.sin(t.pitch)+51e-5*p*t.sink*Math.abs(t.sink),M=f?Sd(t,t.h,u,b,d,r,o):0,C=f&&t.hold!=null&&!s&&!l?Td(T,d,M):0;n.liftPower=Math.hypot(M,C)/d,t.hover=!!o||t.hold!=null,t.airspeed=Math.max(0,v),t.support=E,t.sink+=e*(u-b-M),t.h+=e*-t.sink;let P=_*Math.cos(t.pitch),k=l*9-S*(.22+.025*T)-A*Math.sin(t.bank),z=t.pitch+Math.atan2(t.sink,Math.max(1,v)),D=C/Math.max(.001,T)+p*T*(57e-5+.0034*Math.sin(z)**2+(i.precision?.004:0)+n.gearTravel*8e-4)+(o?1.27:0);t.vx+=e*(-x*P+g*k-D*t.vx),t.vz+=e*(-g*P-x*k-D*t.vz),t.shipX+=t.vx*e,t.shipZ+=t.vz*e,t.phase=t.sink<0||t.hover?"up":"down",f||(t.hold=null,t.hover=!1,n.thrust=n.liftPower=0);let R=tr(t.shipX,t.shipZ,t.id),U=t.h-R;t.clearance=U;let H=Math.max(0,t.sink)**2/34;t.unsafe=t.sink>4.5&&U<H+Math.max(24,t.sink*2),t.unsafe&&!t.alerted&&(n.say("hotentry"),t.alerted=!0),!t.unsafe&&t.sink<2&&(t.alerted=!1),U<=0&&(t.h=R,t.sink>(n.gearTravel>.96?5:2.4)||T>(n.gearTravel>.96?13:7)||Math.abs(t.pitch)>.32||Math.abs(t.bank)>.4?(t.crash="Hard landing",t.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Excess speed or bank",3)):(n.resumeClimb=!1,t.heave=R,t.h=0,t.phase="landed",t.hold=null,t.free=t.manualLift=!1,t.sink=t.vx=t.vz=t.pitch=t.bank=t.pitchRate=t.rollRate=t.yawRate=0,t.touch=t.t,t.run=0,t.waveOrigin=t.shipZ,t.abort=!1,n.thrust=n.liftPower=0,n.message(n.gear?"Touchdown \xB7 Engines idle":"Belly landing \xB7 Engines idle")))}var z0=[["Wing",[-4.18,1.51,5.63],[-2.08,.87,-5.24]],["Aft",[-3.97,1.76,13.85],[.36,-.22,7.36]],["Nose",[4.53,2.4,-19.8],[0,.12,-2.16]]],N0=[["Rim",[29.8,2.2,5.96],[6.8,10.4,1.74]],["Berth",[9.7,-1.7,8.28],[0,0,7.3]],["Drives",[-9.2,32.4,-12.1],[-20,11.8,-1.13]]],B0=n=>n.view===8?"Belly cam":n.view===7?"Dock cam":(n.carrier?N0:z0)[n.view-4]?.[0];function jc(n,t,e){let[,i,s]=(t.carrier?N0:z0)[t.view-4],r=X(...i),o=X(...s),a=X(0,1,0);n.position.copy(r).applyQuaternion(e.quaternion).add(e.position),n.quaternion.setFromRotationMatrix(new Vt().lookAt(r,o,a)).premultiply(e.quaternion)}function O0(n,t,e,i){let s=e.visible&&(t.carrier||t.docked||t.range<125),r=t.carrier||t.docked?0:Math.max(0,t.range-15),o=s?e:i,a=s?X(2.28,.53,6.42):X(-3.74,1.42,12.12),c=s?X(.46,.13,5.91+Math.min(3,r*.46)):X(0,0,8.52);n.position.copy(a).applyQuaternion(o.quaternion).add(o.position),n.quaternion.setFromRotationMatrix(new Vt().lookAt(a,c,X(0,1,0))).premultiply(o.quaternion)}function V0(n,t){let e=X(1.34,-4.59,7.88),i=X(0,ni.outerY,ni.z);n.position.copy(e).applyQuaternion(t.quaternion).add(t.position),n.quaternion.setFromRotationMatrix(new Vt().lookAt(e,i,X(0,0,-1))).premultiply(t.quaternion)}function G0(){let n=new dn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,di);n.wrapS=n.wrapT=sn,n.magFilter=n.minFilter=He,n.needsUpdate=!0;let t={noiseMap:{value:n},t:{value:0},h:{value:0},shade:{value:new Yt},opacity:{value:0}},e=new ee(new Mn(31,32,20),new Re({transparent:!0,depthWrite:!1,side:Qe,uniforms:t,vertexShader:`varying vec3 dir;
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
   }`}));return e.renderOrder=-1,(i,s,r)=>{let o=r.surface,a=r.entry,c=o?o.h:a?.alt??1e6,l=o?Lt.smoothstep(c,o.id===3?900:370,1720):1-Lt.smoothstep(c,1900,10300);e.visible=l>.001,e.visible&&(e.parent!==i&&i.add(e),e.scale.setScalar(Math.max(1.65,1.35/s.aspect)),e.position.copy(s.position),t.t.value=r.t,t.h.value=c,t.opacity.value=l,t.shade.value.set([0,0,9675952,11125718,12751990][o?.id??a.id]))}}var H0="periapsis.transfer.v1";function q2(n,t){if(t&&Number.isFinite(t.elapsed)&&Number.isInteger(t.id)&&t.id>=0&&t.id<=5){for(let i of["t","far","local","spin","fuel","endFuel","scans","won","carrier","stationSol","sol","view"])n[i]=t[i];t.anchor&&(n.anchor=X().fromArray(t.anchor)),n.pos.fromArray(t.from),n.q.fromArray(t.fromQ),t.entryVelocity&&n.vel.fromArray(t.entryVelocity),n.mount.fromArray(t.mount),n.endFuel??=100,t.carrier&&t.inRanger===!1&&(n.helm(),n.view=t.view),t.carrier&&Number.isFinite(t.startFuel)&&(n.endFuel=t.startFuel),t.id===1&&Number.isFinite(t.startFuel)&&(n.fuel=t.startFuel),n.updateEnvironment(),n.go(t.id,t.type,t.via||0,!0),n.auto?.type==="tour"&&t.arc&&(n.auto.duration=t.duration,n.auto.arc=t.arc),n.auto&&t.next&&(n.auto.next=t.next);let e=n.auto;if(e?.curve||e?.legs||e?.type==="tour"){e.elapsed=e.curve&&t.duration>0?t.elapsed*e.duration/t.duration:t.elapsed,t.cabin?.eye?.length===3&&t.cabin.eye.every(Number.isFinite)&&(t.carrier||t.inRanger)&&(n.aboardWalk=!0,n.walk=n.view===1,n.walkPos.fromArray(t.cabin.eye),n.yaw=t.cabin.yaw,n.pitch=t.cabin.pitch,n.deck=t.cabin.deck,n.innerDoor=t.cabin.innerDoor),e.legs&&(t.position?(n.pos.fromArray(t.position),n.q.fromArray(t.attitude),n.omega.fromArray(t.omega),n.vel.fromArray(t.velocity),n.fuel=t.fuel,e.peakThrust=t.peakThrust||0,n.thrust=Number.isFinite(t.thrust)?t.thrust:0,n.updateEnvironment(),Math.abs(e.duration-t.duration)>.01?(n.stopAuto(!0),n.go(1,t.type,0,!0),n.auto&&t.next&&(n.auto.next=t.next)):t.elapsed>=e.contact&&t.type!=="approach"&&(n.seal=Math.max(.001,t.elapsed-e.contact))):(e.elapsed=0,n.t-=t.elapsed,n.local-=t.elapsed,n.far-=t.elapsed*n.rate,n.sleep(t.elapsed)));let i=(Date.now()-t.at)/1e3;i>0&&n.sleep(i),n.offerEntry||n.message(n.auto?"Course resumed":"Course complete",6)}}}function X2(n,t){if(n==="chat")return;let e=this[n];return e?.isVector3?{v3:e.toArray()}:e?.isQuaternion?{quat:e.toArray()}:e?.isVector2?{v2:e.toArray()}:e?.isVector4?{v4:e.toArray()}:e?.isEuler?{euler:e.toArray()}:e?.isCatmullRomCurve3?{path:e.points}:typeof t=="number"&&!Number.isFinite(t)?{limit:Math.sign(t)}:t}function Y2(n,t){return!t||typeof t!="object"?t:t.v3?X().fromArray(t.v3):t.quat?new re().fromArray(t.quat):t.v2?new Ht().fromArray(t.v2):t.v4?new pe().fromArray(t.v4):t.euler?new ae().fromArray(t.euler):Array.isArray(t.path)?new Is(t.path):Object.keys(t).length===1&&Math.abs(t.limit)===1?t.limit*(1/0):t}function W0(n,t={}){let e=0,i=!1;function s(r=!1){let o=Date.now();if(!(!r&&o-e<1e3)){e=o;try{let a={version:2,at:o,flight:n,prefs:t.read?.()};localStorage.setItem(H0,JSON.stringify(a,X2))}catch(a){i||console.warn("Flight save unavailable",a),i=!0}}}try{let r=JSON.parse(localStorage.getItem(H0)||"null",Y2);if(r?.version===2){let o=r.flight;if(!o.pos?.isVector3||!o.q?.isQuaternion||!Number.isFinite(o.t)||!o.vel?.isVector3)throw Error("Invalid flight");for(let[a,c]of Object.entries(o))!(a in Object.getPrototypeOf(n))&&a!=="say"&&a!=="chat"&&(n[a]=c);if(n.surface?.entry&&(n.surface.local=n.surface.entry),r.prefs?.panel==="damage"&&!n.damage.length&&(r.prefs.panel=""),n.damage.some(a=>!a.hits)&&(n.damage=n.damage.filter(a=>a.hits)),n.auto?.first&&(n.auto.curve=n.auto.first.curve),t.write?.(r.prefs||{}),globalThis.performance?.getEntriesByType?.("navigation")[0]?.type==="navigate"&&n.auto?.curve&&!r.prefs?.panel){let a=(Date.now()-r.at)/1e3;a>5&&n.sleep(a)}}else r&&q2(n,r)}catch(r){console.warn("Cannot restore flight",r),n.reset()}return window.addEventListener("pagehide",()=>s(!0)),globalThis.document?.addEventListener?.("visibilitychange",()=>{document.hidden&&s(!0)}),s}var Qc=[{h:945,x:16},{h:405,x:-15}],q0=14,Kc=24;function Ad(n){if(n.id===3){if(n.phase==="down")return Qc.find(t=>n.h>=t.h-Kc-10);if(n.phase==="up")return Qc.findLast(t=>n.h<=t.h+Kc+10)}}function Jc(n,t){let e=5.1*Math.abs(Math.cos(n.yaw))+9.5*Math.abs(Math.sin(n.yaw));return q0-e-Math.abs(n.shipX-t.x)}function Ed(n){let t=Ad(n),e=(t?.x||0)-n.shipX,i=t&&Math.abs(n.h-t.h)<Math.max(135,54+n.sink*n.sink/34)&&Jc(n,t)<2.5,s=ct(2.5*e-1.9*n.vx,-11,11);return{hold:i,lateral:s}}function X0(n,t){if(!(n.id!==3||n.impact||Math.abs(n.shipZ)>310))for(let e of Qc)Math.abs(n.h-e.h)<=Kc+8&&Jc(n,e)<0&&(n.impact=.01,t.thrust=0,t.message("Impact \xB7 Frozen cloud shelf",3))}function Y0(){let n=new cn,t=new wn({vertexColors:!0,roughness:.71,flatShading:!0});for(let{h:e,x:i}of Qc)for(let s of[-1,1]){let r=new un(1,1,1,28,10,64),o=r.attributes.position,a=[];for(let c=0;c<o.count;c++){let l=o.getX(c)*s+.5,h=o.getY(c),p=o.getZ(c)*620,d=Math.max(0,Math.abs(p)-38),f=Math.sin(p*.095+l*26)*.55+Math.sin(p*.021-l*14)*.3+Math.cos(l*52+p*.37)*.15,m=ct(d/56+l*9,0,1),x=q0+Math.min(1,d/45)*(10+f*13)+Math.abs(h)*1.2,g=e+h*(Kc*2+m*f*31)+f*m*13+Math.sin(p*.1)*m*3;o.setXYZ(c,i+s*(x+l**1.7*375),g,p);let v=ct(.24+(h+.5)*.49+.12*f+.105*Math.cos(h*71+p*.018)+.09*Math.sin(p*.43),.06,1);a.push(.052+.79*v*v,.14+.72*v,.225+.73*v)}r.setAttribute("color",new ue(a,3)),r.computeVertexNormals(),n.add(new ee(r,t))}return n.userData.release=()=>{n.children.forEach(e=>e.geometry.dispose()),t.dispose()},n}var Z2=2/139.6,Cd;function $2(){return Cd||(Cd=fetch(Xe("columns.bin")).then(n=>n.arrayBuffer()).then(n=>{let t=new DataView(n),e=0;return Array.from({length:8},()=>{let i=t.getUint32(e,!0)*9;e+=4;let s=new Float32Array(i);for(let a=0;a<i;a++,e+=2)s[a]=t.getInt16(e,!0)*Z2/400;let r=new Me;r.setAttribute("position",new ke(s,3)),r.computeVertexNormals();let o=new Float32Array(i);for(let a=0;a<i;a+=9){let c=Math.abs(s[a+1]),h=Math.abs(s[a+2])<.121&&Math.abs(s[a])<.121?.145:c>.97?.27:.36;for(let u=a;u<a+9;u+=3)o[u]=h,o[u+1]=h*.99,o[u+2]=h*.94}return r.setAttribute("color",new ke(o,3)),r})})),Cd}var Z0=Bc();Z0.shininess=48;function th(n){let t=de(n),e=[],i=[],s=new Di({color:1053721,shininess:85}),r=-1;for(let a=0;a<4;a++){let c=de(t,(a-1.5)*.251,1,0);e.push(c);let l=xe(c);for(let h of[-1,1]){for(let u of[-.745,-.497,0,.497,.745])a>0&&a<3&&u<0||l.box(kt,0,u,h*.1229,.244,.004,.002);for(let u of[-.103,.103])for(let p of[-.972,-.475,.475,.972])l.cyl(2631973,u,p,h*.124,.004,.003,1.57,0,0,8)}if(a===1||a===2){for(let f of[-.627,.627])l.box(10197911,0,f,.122,.243,.243,.004);l.box(1514013,0,-.303,.124,.244,.348,.005),l.box(527634,0,.405,.126,.245,.31,.009);let h=de(c,0,.405,.124),u=document.createElement("canvas");u.width=u.height=256;let p=new Gn(u);p.colorSpace=Ge;let d=new ee(new fn(.219,.255),new on({map:p}));if(d.position.z=.01,h.add(d),i.push({panel:h,map:p,c:u.getContext("2d"),i:a}),a===1){let f=document.createElement("canvas");f.width=256,f.height=384;let m=f.getContext("2d");m.fillStyle="#cc562c",m.save(),m.translate(103,354),m.rotate(-Math.PI/2),m.font="bold 114px sans-serif",m.fillText("TARS",0,0),m.restore();for(let v=0;v<12;v++)m.beginPath(),m.arc(143+37*(v%3),51+42*Math.floor(v/3),v%3===0?12:9,0,Math.PI*2),m.fill();let x=new Gn(f);x.colorSpace=Ge;let g=new ee(new fn(.233,.33),new on({map:x,transparent:!0,depthWrite:!1}));g.position.set(0,.063,.13),c.add(g)}}l.finish()}$2().then(a=>{a.forEach((c,l)=>{let h=new ee(c,l<4?Z0:s);h.castShadow=h.receiveShadow=!0,l<4?e[l].add(h):l<6&&i[l-4].panel.add(h)})});function o(a,c){if(t.scale.setScalar(a.propScale?.76:1),!(a.t>=r&&a.t-r<.12)){r=a.t;for(let{map:l,c:h,i:u}of i){h.fillStyle="#061015",h.fillRect(0,0,256,256),h.fillStyle=u===1?"#83ef8a":"#63d6ff",h.font="bold 34px monospace";let p=a.surface;h.fillText(u===1?"TARS":p?"SURVEY":"NAV",12,42),h.fillRect(12,56,228,3),h.font="21px monospace",h.fillStyle="#70dd99";let d=(c.caption||"SYSTEMS ONLINE   LINK STABLE").match(/.{1,17}/g);u===1?d.slice(0,5).forEach((f,m)=>h.fillText(f,14,91+m*23)):(h.fillStyle="#4eceff",h.font="bold 39px monospace",h.fillText(p&&p.id!==2?String(p.readings||0):p?Math.max(0,Math.ceil(p.left))+" S":a.fuel.toFixed(1)+" %",16,115),h.font="22px monospace",h.fillText(p?.id===3?"ICE READINGS":p?"RETURN WINDOW":"PROPELLANT",16,149)),h.fillStyle="#65d9ce";for(let f=0;f<21;f++)h.fillRect(13+f*11,238,7,-8-(.16+c.level)*22*(1+Math.sin(f*.7+a.t*6)));l.needsUpdate=!0}}}return{bot:t,refresh:o,pose(a,c,l,h=!1,u=0,p=0){let d=Math.sin(a),f=Math.cos(a),m=Math.pow(Math.abs(f),6),x=.066*c*d;for(let g=0;g<4;g++){let v=e[g],S=g===0?-1:g===3?1:0;if(h){let b=(g<2?-1:1)*.224*f;v.rotation.set(b,0,.024*d),v.position.set((g-1.5)*.251,Math.cos(b)+.126*Math.abs(Math.sin(b))+.118*Math.max(0,d*(g<2?-1:1)),-.92*Math.sin(b));continue}let T=S*d,_=c*Math.max(0,T),w=c*(S?.335*S*f:-.044*f);v.rotation.x=w,v.rotation.z=x+(S?.13*S*_:0);let y=Math.cos(v.rotation.z),E=Math.cos(w)*y+.123*(Math.abs(Math.sin(w))+Math.abs(Math.sin(v.rotation.z))),A=S?.204*_+.047*c*m:.127*c*(1-m);if(v.position.y=E+A,v.position.x=(g-1.5)*.251+.095*S*_,v.position.z=-.84*Math.sin(w)+.006*l,u>0){let b=p+g*Math.PI/4;v.rotation.x+=u*Math.atan2(Math.sin(b-w),Math.cos(b-w)),v.rotation.z*=1-u,v.position.y+=(1.012-v.position.y)*u,v.position.z*=1-u}}}}}var ye=128,Vi=.25,eh=1/40,j2=.46,Q2=en[2]*j2,K2=Q2*eh*eh/(Vi*Vi),$0=ye*Vi;function j0(){let n=new Float32Array(ye*ye),t=n.slice(),e=n.slice(),i=n.slice(),s=new Uint8Array(ye*ye*4),r=0,o=0,a=0,c=0,l=0,h=-1;for(let f=0;f<ye;f++)for(let m=0;m<ye;m++){let x=Math.min(m,f,ye-1-m,ye-1-f);i[f*ye+m]=.984-.49*Math.max(0,1-x/12)**2}function u(f,m,x){if(f=Math.round(f/Vi)-r,m=Math.round(m/Vi)-o,!(f<3||m<3||f>=ye-3||m>=ye-3))for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++){let S=v*v+g*g;t[(m+g)*ye+f+v]+=x*(S===0?1:S<=2?.31:-.2175)}}function p(){for(let m=1;m<ye-1;m++)for(let x=m*ye+1;x<(m+1)*ye-1;x++){let g=n[x],v=n[x-1]+n[x+1]+n[x-ye]+n[x+ye]-4*g;e[x]=(g+(g-t[x])*i[x]+K2*v)*(.999-.04*(1-i[x]))}let f=t;t=n,n=e,e=f}function d(f,m){let x=Math.floor((f.out?f.x:f.shipX)/Vi)-ye/2,g=Math.floor((f.out?f.z:f.shipZ)/Vi)-ye/2;if(Math.abs(x-r)>8||Math.abs(g-o)>8){for(let v of[n,t]){e.fill(0);for(let S=1;S<ye-1;S++){let T=S+g-o,_=Math.max(1,1+r-x),w=Math.min(ye-1,ye-1+r-x);T>0&&T<ye-1&&w>_&&e.set(v.subarray(T*ye+_+x-r,T*ye+w+x-r),S*ye+_)}v.set(e)}r=x,o=g}if(f.touch>=0&&f.touch!==h){h=f.touch;for(let v=0;v<36;v++)u(f.shipX+3.9*Math.sin(v*.17453),f.shipZ+7.6*Math.cos(v*.17453),.046)}if(f.out&&!f.inPassage&&!f.jumpHeight){let v=Math.floor(f.pace/.52),S=Math.floor(f.stride/.61);(v!==c||f.landFlex>.94)&&u(f.x+(v%2?.13:-.13),f.z,f.landFlex>.94?.096:.04),S!==l&&u(f.bot.x,f.bot.z,.067),c=v,l=S}for(a+=Math.min(.25,m);a>=eh;)p(),a-=eh;for(let v=ye;v<ye*ye-ye;v++)s[4*v]=128.5+Math.max(-127,Math.min(127,n[v]*680)),s[4*v+1]=128.5+Math.max(-127,Math.min(127,(n[v+1]-n[v-1])*740)),s[4*v+2]=128.5+Math.max(-127,Math.min(127,(n[v+ye]-n[v-ye])*740)),s[4*v+3]=Math.min(255,Math.abs(n[v]-t[v])*12e3);return[r*Vi,o*Vi]}return s.fill(128),{pixels:s,update:d,N:ye}}var Q0=`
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
`,K0=`
uniform sampler2D wake;
uniform vec2 wakeOrigin;
vec4 localWave(vec2 p){
 vec2 uv=(p-wakeOrigin)/${$0.toFixed(1)};
 vec2 edge=min(uv,1.-uv);
 return (texture2D(wake,uv)-vec4(vec3(.50196),0.))*smoothstep(.0,.08,min(edge.x,edge.y));
}
`,J2=K0+`
uniform float t,world,front;uniform vec2 craft;uniform vec4 hullPlane;
varying vec3 P,N;
varying float swell;
void main(){
 P=position;N=normal;swell=0.;
 if(world<2.5){
  P.xz+=craft;
  float x=P.x,z=P.z;
  ${R0}
  vec2 p=P.xz;
  float height=swell*h;
  ${P0}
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
}`,tM=K0+Q0+`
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
}`;function eM(n,t){let e=n===2,i=new fn(1,1,e?228:282,e?512:282),s=i.attributes.position,r=a=>a*94+a**3*1950+a**15*12500;for(let a=0;a<s.count;a++){let c=s.getX(a)*2,l=-s.getY(a)*2,h=r(c),u=e?l*144+6900*l**3+7700*l**21:r(l);s.setXYZ(a,h,tr(h,u,n),u)}i.computeVertexNormals();let o=new ee(i,new Re({uniforms:t,vertexShader:J2,fragmentShader:tM,side:ze}));return o.frustumCulled=!1,o}function J0(n,t,e,i){let{renderer:s,camera:r,scene:o}=n,a=new Es,c=th(a),l=Vc(a),h=new ee(new Mn(18e3,40,28),new Re({side:Qe,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Q0+`
 varying vec3 D;
 void main(){gl_FragColor=vec4(sky(normalize(D)),1.);
 #include <colorspace_fragment>
 }`}));h.renderOrder=-2,a.add(h);let u=new dn(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,di);u.wrapS=u.wrapT=sn,u.magFilter=u.minFilter=He,u.needsUpdate=!0;let p={};for(let[R,U]of Object.entries({detail:0,randomField:u,hullPlane:new pe,wake:u,wakeOrigin:new Ht,t:0,planing:0,hullYaw:0,stepRate:0,front:0,storm:0,world:2,alt:0,touch:-1,robot:new Ht,craft:new Ht,boots:new Ht,sun:X(),air:new Yt,lightColor:new Yt,deep:new Yt}))p[R]={value:U};h.material.uniforms=p;let d=new ss(16772825,2.4);a.add(d,new ks(14872063,9007717,1.65));let f=de(a,13,0,-22),m=xe(f);m.cyl(Bt,0,.7,0,.11,1.7,0),m.box(kt,0,1.37,0,.6,.77,.44,0,0,0,.065);for(let R of[-1,1])m.rod(Bt,[0,1.18,0],[R*.54,.05,0],.057);m.cyl(Ye,0,1.886,0,.126,.31,0,0,0,12,.126,1),m.finish();let x=ii(f,0,1.98,0,3.8,3.8,16750132,1),g=de(a),v=xe(g);for(let R of[-1,1])for(let U of[-1,1]){let H=R*2.35,N=U*4;v.rod(Bt,[R*1.66,.14,N-.64],[H,-1.42,N],.145),v.rod(10921893,[H,-1.42,N],[R*2.05,-.36,N+.78],.073),v.cyl(kt,H,-1.36,N,.147,.46,0,0,Math.PI/2),v.box(kt,H,-1.48,N,.69,.19,2.1,0,0,0,.075),v.box(Bt,H,-1.38,N-1.11,.69,.13,.49,.43,0,0,.034);for(let j=0;j<7;j++)v.box(Bt,H,-1.375,N-.81+j*.28,.51,.027,.05)}v.finish();let S=1400,T=new Float32Array(S*3),_=new Me;for(let R=0;R<T.length;R++)T[R]=Math.random();_.setAttribute("position",new ke(T,3));let w=new Ji(_,new Re({transparent:!0,depthWrite:!1,uniforms:p,vertexShader:`
 uniform float t,world,storm;
 varying float a;
 void main(){
 vec3 p=fract(position+vec3(.089+storm*.3,world<2.5?-.44:-.09,.07)*t)-.5;
 a=.5-smoothstep(.25,.55,length(p))*.5;
 vec4 v=viewMatrix*vec4(cameraPosition+p*vec3(34.,22.,34.),1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(20./max(1.,-v.z),1.,7.);
 }`,fragmentShader:`varying float a;uniform float world,storm;
 void main(){gl_FragColor=vec4(world>3.5?vec3(1.,.68,.37):vec3(.86,.95,1.),a*(.17+.76*storm)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));w.frustumCulled=!1,a.add(w);let y=new Ji(_,new Re({transparent:!0,depthWrite:!1,uniforms:{...p,vent:{value:0},lift:{value:0},origin:{value:X()},pose:{value:new Jt}},vertexShader:`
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
 }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.9,.94,.96,a*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}"}));y.frustumCulled=!1,a.add(y);let E,A,b,M,C,P;function k(){E&&(M&&(a.remove(M),M.userData.release(),M=null),P&&(P.dispose(),C=P=null,p.wake.value=u),a.remove(E,A),E.geometry.dispose(),E.material.dispose(),A.dispose(),A.geometry.dispose(),A.material.dispose(),E=A=b=null)}function z(R){k(),R===2&&(C=j0(),P=new dn(C.pixels,C.N,C.N,yn),P.magFilter=P.minFilter=He,P.needsUpdate=!0,p.wake.value=P),b=R,E=eM(b,p),a.add(E);let U=b===3;U&&(M=Y0(),a.add(M)),p.air.value.set([0,0,12632249,11914714,15119238][b]),p.deep.value.set([0,0,4410712,3164518,4728885][b]),p.lightColor.value.set(U?13430271:16770758),p.sun.value.set(-.43,U?.34:.24,-.88).normalize(),d.position.copy(p.sun.value),A=new Rs(new zo(1,0),new wn({color:U?8562875:8802619,roughness:.86,flatShading:!0}),b===2?0:1e3);let H=new qe;for(let N=0;N<A.count;N++){let j=14+Math.random()**2*102,ft=Math.random()*6.28,Pt=j*Math.sin(ft),Wt=j*Math.cos(ft),st=.05+Math.random()**3*j*.055;j<50&&(st*=.29),H.position.set(Pt,tr(Pt,Wt,b)-st*.51,Wt),H.rotation.set(.34,ft,.21),H.scale.set(st,st*(U?1.66:.73),st*1.14),H.updateMatrix(),A.setMatrixAt(N,H.matrix)}a.add(A)}function D(R,U,H){p.detail.value=+n.ultra();let N=R.surface;N.id!==b&&z(N.id);let j=b===2,ft=N.h,Pt=N.t,Wt=N.impact;if(j&&ft<30&&(p.wakeOrigin.value.set(...C.update(N,H)),P.needsUpdate=!0),p.planing.value=N.flood==="riding"?Lt.smoothstep(Math.hypot(N.vx,N.vz),26,100):0,p.hullYaw.value=N.yaw,p.stepRate.value=Math.min(1,N.move),p.t.value=N.weatherTime??Pt,p.storm.value=N.wind,p.front.value=j?Js(N):0,p.world.value=b,p.alt.value=ft,p.craft.value.set(N.shipX,N.shipZ),j){let Ct=X(0,1,0).applyQuaternion(N.attitude);p.hullPlane.value.set(-Ct.x/Ct.y,-Ct.z/Ct.y,N.heave+.03,N.flood==="riding"?1:0)}p.touch.value=N.touch<0?-1:Pt-N.touch,p.robot.value.set(N.out?N.bot.x:400,N.out?N.bot.z:400),p.boots.value.set(N.out?N.x:400,N.out?N.z:400);let st=t.ship;a.add(st,e.room),st.visible=R.view!==1||N.out&&(!N.inPassage||N.depth>6.8);let W=Lt.smoothstep(ft,410,1800);st.position.set(N.shipX,ft+(j?.96:1.24+.32*R.gearTravel)+N.heave+Wt*2,N.shipZ),st.quaternion.copy(N.attitude),t.body.rotation.set(-.023*W,0,-.057*W),t.update(R.t,Math.max(Gc(R),N.spark||0),0,1,N,R.pos,null,1/0,R.liftPower);let $=y.material.uniforms;$.origin.value.copy(st.position),$.pose.value.setFromMatrix4(new Vt().makeRotationFromQuaternion(st.quaternion)),$.vent.value=N.vent||(N.flood==="draining"?.31:0),$.lift.value=Math.min(1,R.liftPower*2)*Math.exp(-ft*.2)+Math.exp(-Math.abs(Pt-N.touch))+.5*Math.min(1,N.heave/20),y.visible=j&&($.vent.value>0||$.lift.value>.02),g.visible=st.visible&&R.gearTravel>.001,g.scale.y=R.gearTravel,g.position.copy(st.position),g.quaternion.copy(st.quaternion),e.update(R,U,H),e.room.visible=!st.visible||N.out||N.hatch>0,e.room.position.copy(st.position).add(X(0,-.82,0).applyQuaternion(st.quaternion)),e.room.quaternion.copy(st.quaternion);let nt=(Ct,B)=>M0(N,Ct,B,tr(Ct,B,b)-(j?.34:0)),pt=nt(N.x,N.z);l.pose(N,R,pt,nt),c.bot.visible=N.out||N.hatch>0,c.bot.position.copy(N.bot),c.bot.position.y=nt(N.bot.x,N.bot.z),c.bot.scale.setScalar(N.inPassage?.87:1),c.bot.rotation.y=N.heading;let xt=/Sampling|Testing/.test(N.botActivity||"");if(c.bot.rotation.x=xt?-.16*Math.sin(Math.PI*ct((N.nextJob-N.t)/10,0,1)):0,N.out&&c.pose(N.stride*3.13,Math.min(1,N.robotSpeed*.48),U.level,!1,N.roll,N.stride),N.out&&c.refresh(R,U),c.bot.visible&&!R.propScale&&c.bot.scale.setScalar(.9+.1*Lt.smoothstep(vn(N,N.bot.x,N.bot.z)[1],8,12)),x.material.opacity=.72+.27*Math.sin(Pt*6),f.visible=!N.sample,N.out){if(r.position.set(N.x,pt+(N.jumpHeight||0)-.071*(N.landFlex||0)+(N.eye||1.628)+Math.sin(N.pace*4)*.027,N.z),r.rotation.set(R.pitch,R.yaw,.017*Math.sin(N.pace*2),"YXZ"),R.view!==1){let Ct=l.root.position.clone().add(X(0,1.13,0)),B=R.view===2?X(.46,.79,3.54).applyEuler(new ae(ct(R.pitch,-.88,.17),R.yaw,0,"YXZ")):X(0,0,5).applyEuler(new ae(-N.orbitPitch,N.orbitYaw,0,"YXZ"));for(let Xt=1;Xt<=16;Xt++){let Ut=Ct.clone().addScaledVector(B,Xt/16).sub(st.position).applyQuaternion(st.quaternion.clone().invert());if(!(Math.abs(Ut.x)<.65&&Ut.z>.25&&Ut.z<9.5&&Ut.y<.97)&&Math.abs(Ut.x)<4.96&&Math.abs(Ut.y)<1.55&&Ut.z>-10.35&&Ut.z<8.65){B.multiplyScalar((Xt-1)/16);break}}r.position.copy(Ct).add(B),r.position.y=Math.max(r.position.y,.6+tr(r.position.x,r.position.z,b)),r.lookAt(Ct),B.length()<.66&&(l.root.visible=!1,r.position.copy(Ct).add(X(0,.488,0)),r.rotation.set(R.pitch,R.yaw,0,"YXZ"))}}else if(R.view>=4)jc(r,R,st);else if(R.view===1)e.eye(r.position,R).applyQuaternion(st.quaternion).add(e.room.position),r.rotation.set(R.walk?R.pitch:R.pitch-.052-.15*(1-W)*Math.min(1,ft/150),R.yaw,0,"YXZ"),r.quaternion.premultiply(st.quaternion);else{let Ct=X(5,6.6-3.6*R.liftPower*Lt.smoothstep(ft,1,7),29).applyAxisAngle(X(0,1,0),N.yaw);if(R.view===3&&(Ct=X(0,0,26).applyEuler(new ae(-N.orbitPitch,N.orbitYaw,0,"YXZ"))),j&&ft<1250){if(R.view===2&&N.phase==="landed"){let Ft=Lt.smoothstep(Js(N)-N.shipZ,-ha-460,-ha+115)*(1-Lt.smoothstep(Js(N)-N.shipZ,2850,4500));Ct.applyAxisAngle(X(0,1,0),Ft*(1.53-N.yaw)),Ct.multiplyScalar(1+Ft*.27),Ct.y+=Ft*Math.min(6,N.heave*.15)}let B=st.position.y+1.8,Xt=Ct.y+Math.min(3,N.heave*.21);for(let Ft=2;Ft<=16;Ft++){let At=Ft/16,te=Ks(N,N.shipX+Ct.x*At,N.shipZ+Ct.z*At);Xt=Math.max(Xt,1.8+(te-B+At*7)/At)}let Ut=N.cameraLift??Xt;Ct.y=N.cameraLift=Math.max(Xt,Ut+(Xt-Ut)*(1-Math.exp(-H*3.1)))}if(r.position.copy(st.position).add(Ct),r.lookAt(st.position.clone().add(X(0,1.8,-1))),R.view===3&&W>0){let B=Ct.clone().applyQuaternion(st.quaternion),Xt=new re().setFromRotationMatrix(new Vt().lookAt(B,X(),X(0,1,0).applyQuaternion(st.quaternion)));r.position.lerp(st.position.clone().add(B),W),r.quaternion.slerp(Xt,W)}if(R.view===2&&W>0){let B=X(0,(5.57-3.1*R.liftPower+Math.sin(R.t*.5)*.077)*Math.max(1,.74/r.aspect),31.2).applyQuaternion(st.quaternion);r.position.lerp(st.position.clone().add(B),W),r.quaternion.slerp(st.quaternion,W)}}if(R.view===2&&N.phase==="down"&&b===3&&!N.out&&!N.free){let Ct=Lt.smoothstep(ft,150,355)*(1-Lt.smoothstep(ft,1210,1770)),B=X(0,31,11).applyAxisAngle(X(0,1,0),N.yaw),Xt=new re().setFromRotationMatrix(new Vt().lookAt(B,X(),X(0,1,0)));r.position.lerp(B.add(st.position),Ct),r.quaternion.slerp(Xt,Ct)}if(N.out&&c.bot.visible){let Ct=r.position,B=X(N.x,pt+1.23,N.z).sub(Ct),Xt=c.bot.position.clone().add(X(0,1.12,0)).sub(Ct),Ut=ct(Xt.dot(B)/Math.max(B.lengthSq(),.001),0,1);Xt.addScaledVector(B,-Ut).length()<.83&&(c.bot.visible=!1)}let mt=.001*N.wind+91e-6*Math.abs(N.heaveRate)+.028*Math.exp(-Math.abs(Pt-N.touch)*2)+.087*Wt;r.rotateZ(Math.sin(Pt*19)*mt+Wt*.42),r.rotateX(Math.sin(Pt*41)*mt),r.updateMatrixWorld(),h.position.copy(r.position),i(a,r,R),s.setRenderTarget(null),s.clear(),s.render(a,r),o.add(st,e.room)}return D.prepare=R=>{b!==R&&z(R)},D.release=k,D}var er=(...n)=>new V(...n),nh=er(0,0,1),nM=.4,Rd=[];for(let n=0;n<12;n++){let t=[1,5,7,11].includes(n),e=n%6===0,i=t?11.74:e?11.68:6.78,s=t?5.95:e?3.84:4.83,r=n*Math.PI/6;Rd.push([r,Math.sqrt(1024-i**2/4)-s,s,i*.5,3.54],[r+Math.PI/12,23.6,2,4.35,2.38])}Rd.push([0,12.9,10,1.78,1.78],[0,0,3.6,6.1,3.7]);var iM=[[0,0,-8.6,1],[0,0,-4,1.8],[0,0,0,2],[0,0,4,1.7],[0,0,8.15,1],[4,0,2,1.4],[-4,0,2,1.4]];function tg(n,t){if(n.range>46)return;let e=n.stationQ.clone().invert(),i=n.pos.clone().sub(n.body[1]).multiplyScalar(t).applyQuaternion(e),s=null;for(let[r,o,a,c]of iM){let l=er(r,o,a).applyQuaternion(n.q).applyQuaternion(e).add(i);for(let[h,u,p,d,f]of Rd){if(Math.abs(l.z)>f+c)continue;let m=Math.cos(h),x=Math.sin(h),g=l.x*m+l.y*x-u,v=-l.x*x+l.y*m;if(Math.abs(g)>p+c||Math.abs(v)>d+c)continue;let S=er(g,v,l.z);S.sub(S.clone().clamp(er(-p,-d,-f),er(p,d,f)));let T=c-S.length();if(T<=0||T<=s?.pen)continue;S.lengthSq()||S.set(0,0,l.z>=0?1:-1),S.normalize().applyAxisAngle(nh,h),s={point:l.clone().addScaledVector(S,-c).applyQuaternion(n.stationQ),pen:T,normal:S.applyQuaternion(n.stationQ)}}}return s}function Id(n,t,e,i){let s=i.normal,r=i.point,o=n.dockAxis.clone().cross(r).multiplyScalar(e),a=n.vel.clone().multiplyScalar(t).sub(o),c=Math.max(0,-a.dot(s));if(n.pos.addScaledVector(s,(i.pen+.055)/t),n.vel.addScaledVector(s,(1.27*c+.19)/t),n.updatePort(),n.thrust=0,c<nM||n.t-(n.damage.at(-1)?.t??-10)<1.6){n.message("Contact \xB7 Separating",2);return}let l=Math.hypot(c,.21*a.length()),h=Math.min(1,l/18),u=n.body[1].clone().multiplyScalar(t).add(r),p={t:n.t,n:s,velocity:o,origin:u,stationQ:n.stationQ.clone(),shipQ:n.q.clone(),strength:h,station:r.clone().applyQuaternion(n.stationQ.clone().invert()),ship:u.clone().addScaledVector(n.pos,-t).applyQuaternion(n.q.clone().invert())};oM(n,p,l,a,t,e),n.damage.push(p),n.integrity=Math.max(0,n.integrity-100*h**1.45),n.fuel=Math.max(0,n.fuel-5*h),n.omega.addScaledVector(er(.17,.3,-.25),h);let d=n.sections.R0;if(d&&d.integrity<=0){Pd(n,t,s);return}if(n.integrity>.01){n.message("Impact \xB7 Hull "+Math.ceil(n.integrity)+"% \xB7 Controls responding",5);return}n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.message("Ranger disabled \xB7 Engines lost \xB7 Cabin "+(d?.area?"breached":"intact"),7)}function Pd(n,t,e=null){n.stopAuto(!0),n.interrupted=null,n.engine="off",n.spool=0,n.thrust=0,n.aboardWalk=n.walk=!1,n.seatMove=null,n.view=2;let i=er(0,1,0).applyQuaternion(n.q),s=n.pos.clone().multiplyScalar(t).addScaledVector(i,2.5),r=n.vel.clone().multiplyScalar(t).add(n.stationVelocity).addScaledVector(i,e?2.2:.6);e&&(s.addScaledVector(e,2),r.addScaledVector(e,1.1)),n.eva={pos:s,drift:r,oxygen:180,orientation:n.q.clone(),origin:n.pos.clone().multiplyScalar(t)},n.message(e?"Cabin destroyed \xB7 Thrown clear \xB7 Suit on emergency oxygen":"Hatch open \xB7 Clear of the Ranger \xB7 Suit on emergency oxygen",5)}function eg(n,t,e,i){let s=n.eva;s.oxygen=Math.max(0,s.oxygen-t),s.pos.addScaledVector(s.drift,t),s.orientation.multiply(new re().setFromEuler(new ae((e.x||0)*t,(e.y||0)*t,((e.z||0)+.064)*t,"YXZ"))),n.pos.addScaledVector(n.vel,t),n.q.multiply(new re().setFromEuler(new ae(.19*t,.31*t,-.22*t))),s.oxygen||(n.dead=!0)}var ng=12e5,da=25e3,ih=ng*24**2,sM=ih*.56,rM=101.325;function ig(n,t,e,i){let s=e.clone().divideScalar(ng);n.stationVelocity.add(s),!n.linked&&!n.eva&&n.vel.addScaledVector(s,-1/i),n.momentum.add(t.clone().cross(e)),n.stationSpin=n.momentum.dot(n.dockAxis)/ih}function oM(n,t,e,i,s,r){let o=t.station,a=t.ship,c=Math.hypot(o.x,o.y)>17?(Math.round(Math.atan2(o.y,o.x)*6/Math.PI)+12)%12:o.x>5?13:12,l=a.z>4.5?Math.abs(a.x)>1.55?a.x>0?3:2:1:Math.abs(a.x)>3.6?a.x>0?5:4:0,h="E"+c,u="R"+l;t.hits=[h,u],n.momentum||(n.anchor=n.body[1].clone(),n.momentum=n.dockAxis.clone().multiplyScalar(ih*r));for(let x of t.hits){let g=x[0]==="R",v=n.sections[x]??={integrity:100,pressure:g&&l>1?null:rM,area:0,volume:g?l===0?78:13:c===12?65:c===13?100:350},S=v.integrity;v.integrity=Math.max(0,S-(g?100:83)*Math.min(1,e/18)**1.35),v.integrity<=82&&v.pressure!==null&&(v.area+=6e-4+.18*((100-v.integrity)/100)**3,v.arm=(g?a:o).clone(),v.normal=t.n.clone().multiplyScalar(g?-1:1).applyQuaternion((g?t.shipQ:t.stationQ).clone().invert()))}let p=o.clone().applyQuaternion(t.stationQ),f=i.clone().addScaledVector(t.n,-i.dot(t.n)).clone().clampLength(0,e*.3);n.vel.addScaledVector(f,-1/s);let m=t.n.clone().multiplyScalar(Math.min(0,i.dot(t.n))*1.27-.19).add(f).multiplyScalar(da);if(n.sections[h].area>0){let x=da*.9*t.strength;m.addScaledVector(t.n,-x),n.vel.addScaledVector(t.n,x/da/s)}ig(n,p,m,s)}function kd(n,t,e,i){if(n.momentum){for(let[s,r]of Object.entries(n.sections)){if(!r.area||r.pressure<.001)continue;let o=r.pressure;r.pressure=o*Math.exp(-t*196*r.area/r.volume);let a=(o-r.pressure)*1e3*r.volume/(287*292),c=s[0]==="E",l=c?n.stationQ:n.q,h=r.normal.clone().applyQuaternion(l).multiplyScalar(-a*318),u=r.arm.clone().applyQuaternion(l);c||n.linked?ig(n,u,h,e):!n.surface&&!n.entry&&(n.vel.addScaledVector(h,1/(da*e)),n.omega.addScaledVector(u.cross(h).applyQuaternion(n.q.clone().invert()),1/(da*26)))}if(!n.carrier){let s=n.stationVelocity.clone().multiplyScalar(t/e);n.anchor.add(s),!n.surface&&!n.entry&&n.sol===n.stationSol&&(n.eva||n.docked||n.auto?.legs||n.range<4e3)&&n.pos.add(s);let r=n.momentum.clone().normalize(),o=n.momentum.length()/sM,a=new re().setFromAxisAngle(r,o*t);n.mount.premultiply(a).multiply(new re().setFromAxisAngle(nh,-o*t)).normalize();let c=nh.clone().applyQuaternion(n.mount),l=new re().setFromUnitVectors(c,r);n.mount.premultiply(new re().slerp(l,1-Math.exp(-t/19))).normalize(),n.stationSpin=n.momentum.dot(nh.clone().applyQuaternion(n.mount))/ih}n.spinBias+=t*(n.stationSpin-i)}}var Dd=.08,sg=n=>X(.262,.262,n.range<125?.78:.384).multiplyScalar(n.carrier?.53:1),rg=n=>n.carrier?X(.063,.063,.092):X(.22,.22,n.range<125?.5:.32);function Ld(n,t,e,i){let s=t-n,r=e*i;return Math.abs(s)<=r?t:n+Math.sign(s)*r}function nr(n,t,e){let i=n.q.clone().invert().multiply(e),s=X(i.x,i.y,i.z),r=2*Math.atan2(s.length(),Math.abs(i.w)),o=s.setLength((i.w<0?-r:r)/t).multiplyScalar(t),a=n.aimMemory&&n.aimMemory.owner===n.auto?n.aimMemory:null,c=a?.feed?.clone()||X();if(a&&t>=.004){let p=a.q.clone().invert().multiply(e),d=X(p.x,p.y,p.z),f=2*Math.atan2(d.length(),Math.abs(p.w));c=d.setLength((p.w<0?-f:f)/t).applyQuaternion(n.q.clone().invert().multiply(e))}(!a||t>=.004)&&(n.aimMemory={q:e.clone(),feed:c.clone(),owner:n.auto});let l=rg(n),h=sg(n),u=X();for(let p of["x","y","z"]){let d=o[p],f=Math.sqrt(1.6*l[p]*Math.abs(d))+Math.abs(c[p]);u[p]=ct(d/t,-f,f)}return u.divide(h),{x:u.x,y:u.y,z:u.z}}function og(n,t,e,i,s){if(e.drive!=null||e.brake)return{...nr(n,t,i),drive:e.drive||0,brake:e.brake,boost:e.boost};let r=e.force?.clone()||X(),o=e.velocity||X(),a=n.pos.clone().addScaledVector(n.vel,t),c=e.goal.clone().sub(a).multiplyScalar(s).addScaledVector(r,-.5*t*t),l=o.clone().addScaledVector(n.vel,-s).addScaledVector(r,-t);r.addScaledVector(c,.8).addScaledVector(l,1.8);let h=r.applyQuaternion(i.clone().invert()).divideScalar(Dd).clampLength(0,1);return{...nr(n,t,i),drive:-h.z,strafe:h.x,lift:h.y,precision:!0}}function fa(n,t,e,i){let{x:s=0,y:r=0,z:o=0,brake:a=!1,precision:c=!1}=e,l=X(ct(s,-1,1),ct(r,-1,1),ct(o,-1,1)).multiply(sg(n)),h=rg(n);n.omega.set(Ld(n.omega.x,l.x,h.x,t),Ld(n.omega.y,l.y,h.y,t),Ld(n.omega.z,l.z,h.z,t)),n.q.multiply(new re().setFromEuler(new ae(n.omega.x*t,n.omega.y*t,n.omega.z*t,"YXZ"))).normalize();let u=n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0&&!a,p=n.sections?.R2?.integrity??100,d=n.sections?.R3?.integrity??100,f=n.carrier?1:(p+d)/200,m=u?ct(e.drive||0,-1,1)*f:0;p!==d&&!n.carrier&&(n.omega.y+=t*m*(d-p)*8e-4),n.previousDrive=n.thrust,n.commandDrive=m,n.precision=!!c,n.thrust=c?0:n.thrust+(m-n.thrust)*(1-Math.exp(-t*(i?6:2.6))),n.translation.set(u&&e.strafe||0,u&&e.lift||0,c?-m:-n.thrust),Math.abs(n.thrust)<1e-6&&(n.thrust=0)}function Fd(n,t,e,i){let{precision:s=!1,boost:r=!1,brake:o=!1}=e,a=n.translation.clone().multiplyScalar(Dd),c=0;if(!s){let h=hd(i,r),u=n.previousDrive-n.commandDrive,p=-Math.expm1(-6*t)/6;a.z=-h*(n.commandDrive+u*p/t),c=-h*u*((t-p)/6-.5*t*p)}a.applyQuaternion(n.q),o&&n.engine==="ready"&&n.fuel>0&&(c=0,n.thrust=0,a.copy(n.vel).multiplyScalar((Math.exp(-t*4.4)-1)*i/t),n.translation.copy(a).applyQuaternion(n.q.clone().invert()).divideScalar(Dd).clampLength(0,1),n.precision=!0),c&&n.pos.addScaledVector(X(0,0,1).applyQuaternion(n.q),c/i),n.pos.addScaledVector(n.vel,t).addScaledVector(a,.5*t*t/i),n.vel.addScaledVector(a,t/i).clampLength(0,.12),o&&n.vel.length()<12e-5&&n.vel.set(0,0,0),n.fuel=Math.max(0,n.fuel-t*(a.length()*.24+18e-5))}var Ud=n=>Math.hypot(n.x-13,n.z+22),ag=n=>n.id===2?"Wave":"";function ir(n,t=null){if(n.surface||n.carrier||n.docked||n.auto||n.sol||n.arrival<2||n.arrival>4)return;n.view>=7&&(n.view=2);let e=n.thrust;n.velocityHold(),n.guided=!1,n.thrust=e,n.scan=0,n.entry=null,n.guided=!1,n.resumeClimb=!1;let i=n.arrival,s=t??n.localFrame();n.surface={id:i,guided:t?.guided??!0,phase:"down",t:0,run:0,entry:t,h:t?.height??650,x:2,z:12,out:!1,left:1/0,sample:!1,local:s,water:0,passes:0,waveOrigin:0,heave:0,heaveRate:0,swell:0,flood:null,spool:0,hatch:0,crewInside:!0,inPassage:!0,yaw:0,yawRate:0,rollRate:0,pitchRate:0,pitch:0,orbitYaw:n.orbitYaw??0,orbitPitch:n.orbitPitch??.22,attitude:s.attitude.clone(),move:0,pace:0,impact:0,sink:t?.sink??54,vx:t?.lateral??0,vz:t?.longitudinal??0,shipZ:0,bank:0,bot:X(4,0,10),stride:0,robotSpeed:0,roll:0,heading:Math.PI,wind:0,touch:-100,warning:0,shipX:0},Md(n,n.surface),n.omega.set(0,0,0)}function sh(n,t){let e=n.surface;if(e){if(t==="launch"&&e.phase==="up"){e.manualLift?(e.hold=null,e.free=e.manualLift=!1,n.message("TARS \xB7 Climbing to orbit")):(Oi(n),n.message("Manual flight"));return}if(t==="launch"&&e.phase==="down"){e.free=e.manualLift=!1,e.hold=null,e.phase="up",e.run=0,e.abort=!0,e.abortAttitude=e.attitude.clone(),n.message("Climbing out");return}if(e.phase==="landed"){if(!e.out&&e.flood&&e.flood!=="ready"){(t==="launch"||t==="exit")&&n.message("Intakes flooded \xB7 Complete engine recovery"),L0(n,e,t);return}if(t==="exit"||t==="board")w0(n);else if(t==="launch"&&!e.out){if(e.hatch||!e.crewInside){n.message("Waiting for airlock seal");return}if(n.engine!=="ready"){e.launchQueued=!0,n.message("Launch queued \xB7 Starting engines");return}e.heave=0,e.phase="up",e.free=e.manualLift=!1,e.abort=!1,e.guided=!1,e.run=0,n.say("vtol")}else t==="collect"&&e.out&&Ud(e)<3&&!e.sample&&(e.sample=!0,n.scans.includes(e.id)||n.scans.push(e.id),n.message("Surface sample secured",4))}}}function lg(n,t,e){let i=n.surface;if(i.t+=t,i.run+=t,i.gearHeight=.32*n.gearTravel,Md(n,i),i.phase==="landed"&&(T0(n,i,t,e),i.launchQueued&&!i.out&&!i.hatch&&(n.engine==="off"&&(n.engine="start"),n.engine==="ready"&&(i.launchQueued=!1,sh(n,"launch")))),i.impact){i.impact+=t,i.impact>3.1&&(n.dead=!0);return}let{drive:s=0,x:r=0,y:o=0,side:a=0,boost:c=!1,brake:l=!1,vtol:h=!1}=e;h&&!i.out&&i.phase!=="up"&&(i.hatch||!i.crewInside?n.message("Wait for the airlock seal",1):i.flood&&i.flood!=="ready"?n.message("Clear the flooded intakes",1):n.engine!=="ready"||!n.fuel?n.message(n.fuel?"I \xB7 Start engines before liftoff":"Fuel exhausted",1):(i.abort=i.phase==="down",i.abortAttitude=i.attitude.clone(),i.phase="up",i.run=0,i.manualLift=!0,i.guided=!1,i.hover=!1,i.h=Math.max(0,i.h+i.heave),i.heave=i.heaveRate=0));let u=i.phase!=="landed";if(u&&(s||h||r||o||a||l||i.phase==="down"&&!i.guided||i.phase==="up"&&i.manualLift)&&Oi(n),u&&i.free)U0(n,i,t,e);else if(i.phase==="down"){let v=en[i.id];(s||r||o||a||l)&&(i.guided=!1);let S=i.id===3&&i.guided?Ed(i):null,T=Math.min(96,Math.sqrt(4.65*i.h),.52+i.h*.83),_=s<-.05,w=l||S?.hold?0:_?-Math.min(55,6+.12*i.h)*Math.abs(s):Math.min(110,T*(1+Math.max(0,s)*.36)),y=51e-5*i.sink*Math.abs(i.sink)*Math.exp(-i.h/3200),E=v/(1+i.h/(i.local.radius*i.local.scale))**2,A=ct(E-y+(i.sink-w)*3.2,0,v+17);i.sink+=t*(E-y-A),i.h=Math.max(0,i.h-i.sink*t),l&&Math.abs(i.sink)<.05&&(i.sink=0),i.hover=l||S?.hold;let b=ct(i.h/8,0,1);i.yawRate+=(o*.37*b-i.yawRate)*(1-Math.exp(-t*2.7)),i.yaw+=t*i.yawRate;let M=Math.sin(i.yaw),C=Math.cos(i.yaw),P=ct(-1.6*i.shipZ-1.6*i.vz,-14,14),k=ct(S?(S.lateral*C-P*M)/7:a-o,-1,1)*b*7,z=ct(S?(S.lateral*M+P*C)/8:r,-1,1)*b*8;i.vx+=t*(k*C+z*M-i.vx*1.1),i.vz+=t*(z*C-k*M-i.vz*1.1),i.shipX+=i.vx*t,i.shipZ+=i.vz*t;let D=i.shipX-13,R=i.shipZ+22,U=Math.hypot(D,R);if(U<14&&i.h<24&&(i.shipX=13+14*D/Math.max(.001,U),i.shipZ=-22+14*R/Math.max(.001,U)),i.waveOrigin=i.shipZ,i.id!==2){let N=Math.hypot(i.shipX,i.shipZ),j=31+Math.min(90,i.h*.22);N>j&&(i.shipX*=j/N,i.shipZ*=j/N)}i.bank+=(ct(-k*.049,-.4,.4)-i.bank)*Math.min(1,t*2.8);let H=Lt.smoothstep(i.h,65,1800);i.pitch+=(-1.32*H-.095*b+z*.032-i.pitch)*Math.min(1,t*3),n.thrust=0,n.liftPower=A/(v+17),i.h>=1800&&i.sink<0&&(i.phase="up",i.abort=!0,i.manualLift=!0,i.run=0),i.h<=.001&&i.sink>(n.gearTravel>.96?5:2.4)?(i.crash="Hard landing",i.impact=.01,n.thrust=n.liftPower=0,n.message("Impact \xB7 Insufficient braking distance",3)):i.h<=.001&&(n.resumeClimb=!1,i.waveOrigin=i.shipZ,i.phase="landed",i.abort=!1,i.touch=i.t,i.run=0,i.h=0,i.sink=0,i.vx=i.vz=0,i.pitch=i.bank=0,n.liftPower=n.thrust=0,n.say(i.id===2?"wet":"ground"))}else if(i.phase==="up"){if(i.id===3){let v=Ed(i);i.vx+=t*(v.lateral-i.vx*1.1),i.shipX+=i.vx*t,v.hold&&i.sink<0?i.sink=Math.min(0,i.sink+t*32):i.sink-=(i.sink>0?16:6.9)*t}else i.sink-=(i.sink>0?16:6.9)*t;i.manualLift||(i.h=Math.max(0,i.h-i.sink*t),n.liftPower=1,n.thrust=0,i.bank*=Math.exp(-t*2),i.pitch+=t*2*(.49*Lt.smoothstep(i.h,1,440)-i.pitch))}if(i.id===2&&i.h<1250&&!i.impact&&k0(n,i,t),i.id===2&&(i.phase==="landed"||i.h<45)&&!i.impact){let v=i.id===2&&i.out?i.left+(i.z-i.shipZ)/ds:i.left;v<48&&!i.warning&&(i.warning=1,n.say("wave")),v<22&&i.warning===1&&(i.warning=2,ua(n)==="Outside"&&n.say("backnow")),v<6&&i.warning===2&&i.phase!=="up"&&(i.warning=3,n.say("missed")),i.swell>.83&&(ua(n)==="Outside"||i.hatch>.01)&&(i.impact=.01,n.thrust=0,n.alarm="")}u&&!i.impact?(n.fuel=Math.max(0,n.fuel-t*(.063*n.liftPower+.065*Math.abs(n.thrust))),n.fuel||(n.engine="off",i.hold=null,Oi(n),n.warn("empty"))):!i.out&&(!i.flood||i.flood==="ready")&&n.engine==="ready"&&!i.hatch?(n.thrust+=ct((n.fuel?s:0)-n.thrust,-3.8*t,3.8*t),n.fuel=Math.max(0,n.fuel-t*.065*Math.abs(n.thrust))):n.thrust=0,X0(i,n),i.wind=i.flood==="riding"?1:i.id!==2?.12:ct(1-i.left/78,0,1)*ct((i.left+34)/22,0,1);let{basis:p,normal:d,radius:f,scale:m,attitude:x}=i.local;i.attitude.setFromEuler(new ae(i.pitch,i.yaw,i.bank,"YXZ")),i.abortAttitude&&i.attitude.slerp(i.abortAttitude,Math.exp(-i.run*1.6)),i.phase==="down"&&!i.free&&i.attitude.slerp(x,Lt.smoothstep(i.h,1110,1800)),n.q.copy(p).multiply(i.attitude);let g=X(i.shipX,f*m,i.shipZ).applyQuaternion(p).normalize();if(n.pos.copy(n.body[i.id]).addScaledVector(g,f+(i.h+i.heave)/m),n.altitude=i.h+i.heave,i.phase==="up"&&i.h>=1800){n.surface=null,n.omega.set(0,0,0);let v=g.clone().multiplyScalar(-i.sink);i.manualLift&&v.add(X(i.vx,0,i.vz).applyQuaternion(p).projectOnPlane(g)),n.entry={id:i.id,alt:n.altitude,sink:i.sink,heat:0,velocity:v,departing:!i.manualLift,climbed:!0,manualLift:!!i.manualLift,hold:i.hold},n.guided=!1,n.vel.copy(n.entry.velocity).divideScalar(m),n.updateEnvironment(),n.orbitYaw=i.orbitYaw,n.orbitPitch=i.orbitPitch}}var ro=[0,0,12e3,13500,14700],pa=1800;function sr(n,t,e){return(n.pos.distanceTo(n.body[t])/e-1)*ro[t]}function rh(n,t,e){let i=n.pos.clone().sub(n.body[t]).normalize(),s=X(1,0,0).applyQuaternion(n.q).projectOnPlane(i);s.lengthSq()<1e-6&&s.copy(X(0,0,1).applyQuaternion(n.q)).projectOnPlane(i),s.normalize();let r=s.clone().cross(i),o=new re().setFromRotationMatrix(new Vt().makeBasis(s,i,r)),a=o.clone().invert().multiply(n.q);return{radius:e,normal:i,basis:o,attitude:a,scale:ro[t]/e}}function cg(n,t){let e=ct((t-2600)/7500,0,1);return .17+[0,0,.7,.66,.59][n]*(1-e*e*(3-2*e))}function hM(n,t,e,i,s){let r=Math.asin(ct(i,-1,1))*180/Math.PI,o=90-cg(e,t.alt)*180/Math.PI,a=Math.max(16,s*.52),c=s*1.012,l=t.sink,h=l>c?"hotentry":l<a?"lowentry":r>o+10?"steep":r<o-10?"shallow":"";t.band={pitch:r,desired:o,min:a,max:c,rate:l,warning:h},!(!h||n.guided||n.t<(t.nextCall||0)||t.previous===h)&&(t.previous=h,t.nextCall=n.t+11,n.say(h))}function hg(n,t,e,i){let s=sr(n,t,e),r=n.body[t].clone().sub(n.pos).normalize(),o=X(0,0,-1).applyQuaternion(n.q),c=X(1,0,0).applyQuaternion(n.q).cross(r).normalize(),l=cg(t,s),h=r.clone().multiplyScalar(Math.cos(l)).addScaledVector(c,Math.sin(l)).normalize(),u=new re().setFromUnitVectors(o,h),p=n.q.clone().rotateTowards(u.multiply(n.q),i*.21);return{...nr(n,i,p),drive:ct(o.dot(r)*1.6,0,1)}}function ug(n,t,e,i,s,r,o,a,c=!1,l=!1){let h=n.body[t],u=ro[t]/e,p=n.pos.clone().sub(h).normalize(),d=p.clone().negate(),f=sr(n,t,e),m=n.entry;if(!m){if(f>pa&&!r&&!n.guided&&n.vel.lengthSq()<1e-14||n.range<130&&!n.guided&&f>pa&&!n.manualEntry&&!(r>0&&s.dot(d)>.45)||n.manualEntry&&!r&&!n.guided&&n.range<18)return!1;m=n.entry={id:t,alt:f,velocity:n.vel.clone().multiplyScalar(n.range<130?840:u).clampLength(0,1200),sink:0,heat:0},n.manualEntry=!1}if(m.band=null,c&&(m.manualLift=!0),m.departing)if(a||r)m.departing=!1,n.thrust=0;else{let M=2.26*ro[t]-f,C=Math.min(340,Math.sqrt(Math.max(0,M)*16)),P=-m.sink+ct(C+.3+m.sink,-10*i,7*i),k=m.velocity.clone().projectOnPlane(p).multiplyScalar(Math.exp(-i*.38));if(m.velocity.copy(p).multiplyScalar(P).add(k),n.pos.addScaledVector(m.velocity,i/u),n.vel.copy(m.velocity).divideScalar(u),m.alt=sr(n,t,e),m.sink=-P,n.thrust=.86,m.alt<=pa&&P<0){let z=rh(n,t,e),D=m.velocity.clone().applyQuaternion(z.basis.clone().invert());ir(n,{...z,height:m.alt,sink:-P,lateral:D.x,longitudinal:D.z}),n.surface.phase="up",n.surface.abort=!0,n.surface.abortAttitude=z.attitude.clone()}else M<=.1&&(n.resumeClimb=!1,n.entry=null,n.velocityHold(),n.message("Orbit established"),n.say("leave"));return!0}(a||r)&&(n.guided=!1);let x=m.velocity,g=en[t]/(1+f/ro[t])**2,v=x.dot(d),S=Math.exp(-Math.max(0,f)/4200),T=Math.sqrt(Math.max(0,f-pa)*16+86**2),_=n.guided&&n.fuel>0?ct((v-T)*2,0,45):0,w=c&&n.fuel>0&&n.engine==="ready",y=(o?19.61:9.80665)*n.thrust,E=Math.min(.48,S*(l?.0018:16e-5)*x.length()),A=en[t]+17,b=n.fuel>0?Sd(m,f,g,y*s.dot(p)-E*v,A,w,!1):0;if(m.hold!=null&&!r&&n.fuel>0){let M=x.clone().projectOnPlane(p),C=Td(M.length(),A,b);x.addScaledVector(M.normalize(),-C*i),n.liftPower=Math.hypot(b,C)/A}else n.liftPower=Math.min(1,(b+_)/A);if(n.fuel=Math.max(0,n.fuel-i*.063*n.liftPower),n.fuel||(m.hold=null),a)x.multiplyScalar(Math.exp(-3.2*i)),x.length()<.5&&x.set(0,0,0);else if(x.addScaledVector(d,i*(g-_)),x.addScaledVector(s,i*y),x.addScaledVector(p,i*b),x.multiplyScalar(Math.exp(-i*E)),n.guided||f<9e3){let M=x.clone().addScaledVector(d,-x.dot(d));x.addScaledVector(M,-Math.min(1,i*(n.guided?.025+.25*S:.14*S)))}if(m.heat=ct(S*x.lengthSq()/39e3,0,1),m.sink=x.dot(d),m.braking=_>0,n.pos.addScaledVector(x,i/u),n.vel.copy(x).divideScalar(u),m.alt=sr(n,t,e),m.sink>0&&!w&&(m.manualLift=!1),m.alt<11e3&&m.sink>=0&&!m.manualLift&&!w&&m.hold==null&&hM(n,m,t,s.dot(d),T),m.alt<=pa){let M=rh(n,t,e),C=x.clone().applyQuaternion(M.basis.clone().invert());ir(n,{...M,guided:n.guided,height:m.alt,sink:-C.y,lateral:C.x,longitudinal:C.z}),n.surface.hold=m.hold,w?(n.surface.phase="up",n.surface.manualLift=!0,n.surface.abort=!0,n.surface.abortAttitude=M.attitude.clone()):t===3&&n.say("icepath")}else m.alt>4.4*ro[t]&&m.sink<0&&(n.liftAxis=c?p.clone():null,n.entry=null,n.guided=!1,n.vel.copy(x).divideScalar(14766e7),n.frame=null,n.message("Leaving local flight"));return!0}var fs=n=>9.80665*(n?2:1),Fn=299792458,rr=fs(!0),uM=14766e7;function Sn(n){let t=Math.max(0,Math.ceil(n)),e=Math.floor(t/86400),i=Math.floor(t/3600)%24,s=Math.floor(t/60)%60;return e?e+"d "+i+"h "+s+"m":i?i+"h "+s+"m":s?s+"m "+t%60+"s":t+"s"}function oh(n,t,e){let i=[n.clone()],s=t.clone().sub(n),r=n.clone().addScaledVector(s,Lt.clamp(-n.dot(s)/Math.max(s.lengthSq(),1e-10),0,1));if(r.length()<9&&s.length()>10){let l=e.clone().addScaledVector(s,-e.dot(s)/s.lengthSq()).normalize();l.dot(r)<0&&l.negate(),i.push(n.clone().lerp(t,.5).addScaledVector(l,16))}i.push(t.clone());let o=new Is(i),a=o.getLength()*uM,c=2*Fn/rr*Math.acosh(1+a*rr/(2*Fn*Fn));return{curve:o,duration:c,meters:a}}function zd(n){if(n.first){let u=n.elapsed<n.first.duration,p=u?n.first:n.last;p.elapsed=u?n.elapsed:n.elapsed-n.first.duration;let d=zd(p);return n.kps=p.kps,n.braking=p.braking,n.passed=!u,n.remaining=p.remaining+(u?n.last.meters/1e3:0),d}let{duration:t,elapsed:e,curve:i,meters:s}=n,r=e>(n.flip??t/2),o=r?Math.max(0,t-e):e,a=(r?n.endRapidity:n.startRapidity)||0,c=a+o*rr/Fn,l=2*Fn*Fn*(Math.sinh(c*.5)**2-Math.sinh(a*.5)**2)/rr/Math.max(1,s),h=r?1-l:l;return n.kps=Fn*Math.tanh(c)/1e3,n.remaining=s*(1-h)/1e3,n.braking=r,i.getPointAt(Lt.clamp(h,0,1))}var dM=185e6,ma=(n,t,e=!0)=>(100+n)*-Math.expm1(-fs(e)*t/dM);function dg(n,t,e){let i=Math.atanh(t/Fn),s=Math.atanh(e/Fn),r=Math.acosh((n.meters*rr/(Fn*Fn)+Math.cosh(i)+Math.cosh(s))*.5);return{...n,startRapidity:i,endRapidity:s,flip:(r-i)*Fn/rr,duration:(2*r-i-s)*Fn/rr}}function fg(n,t,e,i,s,r){let o=i[r],a=s[r],c=[0,0,512e12,354e12,399e12][r],l=[0,0,681e4,662e4,683e4][r],h=8800,u=2*Math.asin(1/(1+l*h**2/c)),p=e.clone().cross(o).setLength([0,0,42800,29100,21100][r]),d=p.clone().normalize(),f=t.clone().sub(o).normalize(),m=f.clone().addScaledVector(d,-f.dot(d)).normalize(),x=Math.acos(Lt.clamp(d.dot(f),-1,1)),g=Math.min(Math.PI-u,x),v=C=>p.clone().addScaledVector(d,h*Math.cos(C)).addScaledVector(m,h*Math.sin(C)),S=v(g+u),T=v(g),_=S.length(),w=T.length();if(w<=_||n.distanceTo(o)<a*2.7)return null;let y=o.clone().addScaledVector(e,a*1.46),E=dg(oh(n,y,e),0,_),A=dg(oh(y,t,e),w,0),b=E.duration+A.duration,M=E.meters+A.meters;return{via:r,turn:u,gain:w-_,vi:_,vo:w,first:E,last:A,curve:E.curve,meters:M,duration:b}}var fM=n=>1+Math.sqrt(Math.max(1-n*n,0)),xg=(n,t="in")=>({spin:n,rHorizon:fM(n),chart:t}),Un=xg(.94,"in"),pg=new Map;function yg(n){let t=pg.get(n);return t||pg.set(n,t=xg(n,"in")),t}function pM(n){return[n[0],-n[2],n[1]]}var Nd=n=>[n,0,0,0],or=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2],n[3]+t[3]],mg=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2],n[3]-t[3]],vi=(n,t)=>[n[0]*t[0],n[1]*t[0]+t[1]*n[0],n[2]*t[0]+t[2]*n[0],n[3]*t[0]+t[3]*n[0]],Gi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t,n[3]*t];function Bd(n,t){let e=1/t[0],i=n[0]*e;return[i,(n[1]-t[1]*i)*e,(n[2]-t[2]*i)*e,(n[3]-t[3]*i)*e]}function gg(n){let t=Math.sqrt(Math.max(n[0],1e-300)),e=.5/t;return[t,n[1]*e,n[2]*e,n[3]*e]}function ao(n,t=Un){let e=t.spin,i=n[0]*n[0]+n[1]*n[1]+n[2]*n[2]-e*e;return Math.sqrt(Math.max(.5*(i+Math.sqrt(i*i+4*e*e*n[2]*n[2])),1e-300))}function Od(n,t){let e=t.spin,i=[n[0],1,0,0],s=[n[1],0,1,0],r=[n[2],0,0,1],o=vi(r,r),a=mg(or(or(vi(i,i),vi(s,s)),o),Nd(e*e)),c=Gi(or(a,gg(or(vi(a,a),Gi(o,4*e*e)))),.5),l=gg(c),h=Bd(Gi(vi(c,l),2),or(vi(c,c),Gi(o,e*e))),u=Bd(Nd(1),or(c,Nd(e*e))),p=t.chart==="in"?1:-1,d=p*e;return{r:l,f:h,lx:Gi(vi(or(vi(l,i),Gi(s,d)),u),p),ly:Gi(vi(mg(vi(l,s),Gi(i,d)),u),p),lz:Gi(Bd(r,l),p)}}function lh(n,t=Un){return Od(n,t).f[0]}function lo(n,t=Un){let e=Od(n,t);return[e.lx[0],e.ly[0],e.lz[0]]}function ga(n,t=Un){let e=lh(n,t),i=[1,...lo(n,t)],s=[-1,1,1,1];return i.map((r,o)=>i.map((a,c)=>(o===c?s[o]:0)+e*r*a))}function vg(n,t=Un){let e=lh(n,t),i=[-1,...lo(n,t)],s=[-1,1,1,1];return i.map((r,o)=>i.map((a,c)=>(o===c?s[o]:0)-e*r*a))}function ch(n,t,e,i=Un){let s=Od(n,i),r=[s.lx[0],s.ly[0],s.lz[0]],o=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2],a=s.f[0],c=[0,1,2].map(h=>t[h]-a*o*r[h]),l=[1,2,3].map(h=>{let u=t[0]*s.lx[h]+t[1]*s.ly[h]+t[2]*s.lz[h];return .5*(o*o*s.f[h]+2*a*o*u)});return{dP:c,dp:l}}var oo=(n,t,e)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]];function mM(n,t,e,i,s=Un,r=null){let o=(f,m)=>{let x=ch(f,m,e,s);return r&&(x.dp=x.dp.map((g,v)=>g+r[v])),x},a=o(n,t),c=o(oo(n,.5*i,a.dP),oo(t,.5*i,a.dp)),l=o(oo(n,.5*i,c.dP),oo(t,.5*i,c.dp)),h=o(oo(n,i,l.dP),oo(t,i,l.dp)),u=(f,m,x,g)=>[0,1,2].map(v=>(f[v]+2*m[v]+2*x[v]+g[v])*i/6),p=u(a.dP,c.dP,l.dP,h.dP),d=u(a.dp,c.dp,l.dp,h.dp);return{P:[n[0]+p[0],n[1]+p[1],n[2]+p[2]],p:[t[0]+d[0],t[1]+d[1],t[2]+d[2]]}}function ah(n,t,e,i=Un){let s=lh(n,i),r=lo(n,i),o=-e+t[0]*r[0]+t[1]*r[1]+t[2]*r[2];return-e+s*o}function gM(n,t,e=Un){let i=lh(n,e),s=lo(n,e),r=t[0]*s[0]+t[1]*s[1]+t[2]*s[2],o=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=i*i*r*r+(1+i)*(o-i*r*r+1);return(i*r-Math.sqrt(Math.max(a,0)))/(1+i)}function _g(n,t,e,i=Un){let s=ah(n.P,n.p,n.pt,i),r=mM(n.P,n.p,n.pt,e,i,pM(t||[0,0,0]));n.P=r.P,n.p=r.p,n.pt=gM(n.P,n.p,i);let o=ah(n.P,n.p,n.pt,i);return n.t+=.5*e*(s+o),n.tau+=e,n}function xa(n,t,e){let i=0;for(let s=0;s<4;s++)for(let r=0;r<4;r++)i+=n[s][r]*t[s]*e[r];return i}function bg(n,t,e,i=Un){let s=vg(n,i),r=[e,t[0],t[1],t[2]];return s.map(o=>o[0]*r[0]+o[1]*r[1]+o[2]*r[2]+o[3]*r[3])}function Vd(n,t,e=Un){let i=ga(n,e),s=Math.sqrt(-xa(i,t,t)),r=t.map(a=>a/s),o=i.map(a=>a[0]*r[0]+a[1]*r[1]+a[2]*r[2]+a[3]*r[3]);return{P:[...n],p:[o[1],o[2],o[3]],pt:o[0],tau:0,t:0}}var ya=492.55;var xM=299792458,Sg=ya/xM,Mg=new V(0,1,0),yM=(n,t)=>1/(n**1.5+t);function uh(n){if(!n.ks||n.ks.spin!==n.spin){let t=new re().setFromUnitVectors((n.up||Mg).clone().normalize(),Mg);n.ks={q:t,inv:t.clone().invert(),par:yg(n.spin),spin:n.spin}}return n.ks}var Gd=(n,t)=>{let e=t.clone().applyQuaternion(n);return[e.x,-e.z,e.y]},Hd=(n,t)=>new V(t[0],t[2],-t[1]).applyQuaternion(n);function wg(n,t){let e=Math.hypot(n[0],n[1],n[2]),i=Math.hypot(n[0],n[1]);if(e<1e-300)return[0,0,0];let s=Math.hypot(e,t)*i/e,r=Math.atan2(n[1],n[0])+Math.atan2(t,e);return[s*Math.cos(r),s*Math.sin(r),n[2]]}function Wd(n,t){let e=t.spin,i=ao(n,t),r=Math.hypot(n[0],n[1])/Math.hypot(i,e),o=Math.atan2(n[1],n[0])-Math.atan2(e,i);return[i*r*Math.cos(o),i*r*Math.sin(o),n[2]]}function Tg(n,t,e,i){let s=Math.hypot(e[0],e[1],e[2]);if(s<1e-300)return[0,0,0];let r=1e-5*Math.max(1,i),o=e.map(l=>l/s),a=n(t.map((l,h)=>l+r*o[h])),c=n(t.map((l,h)=>l-r*o[h]));return a.map((l,h)=>(l-c[h])/(2*r)*s)}var Ag=(n,t)=>new V().crossVectors(n.axis,t).multiplyScalar(n.omega);function qd(n,t,e){let{q:i,par:s}=uh(e),r=s.spin,o=Gd(i,n),a=t.clone().add(Ag(e,n)),c=Gd(i,a).map(d=>d*ya),l=wg(o,r),h=Tg(d=>wg(d,r),o,c,Math.hypot(...o)),u=ga(l,s),p=[1,...h];if(!(xa(u,p,p)<-.02)){let d=lo(l,s);p=[1,-.85*d[0],-.85*d[1],-.85*d[2]]}return Vd(l,p,s)}function vM(n,t,e,i,s=0){let{inv:r,par:o}=uh(t),a=o.spin,c=ch(n.P,n.p,n.pt,o).dP,l=ah(n.P,n.p,n.pt,o),h=c.map(d=>d/l),u=Wd(n.P,o),p=Tg(d=>Wd(d,o),n.P,h,Math.hypot(...n.P));return e.copy(Hd(r,u)),i.copy(Hd(r,p)).divideScalar(ya),s&&(e.applyAxisAngle(t.axis,s),i.applyAxisAngle(t.axis,s)),i.sub(Ag(t,e)),n}function _M(n,t,e,i){let s=ga(n.P,i),r=bg(n.P,n.p,n.pt,i),o=[0,e[0],e[1],e[2]],a=xa(s,r,o),c=o.map((u,p)=>u+a*r[p]),l=Math.sqrt(xa(s,c,c));if(!(l>1e-9))return;let h=Vd(n.P,r.map((u,p)=>u+t*c[p]/l),i);!h.p.every(Number.isFinite)||!Number.isFinite(h.pt)||(n.p=h.p,n.pt=h.pt)}var hh=n=>n.P.every(Number.isFinite)&&n.p.every(Number.isFinite)&&Number.isFinite(n.pt);function Eg(n,t,e,i=0,s=null){let r=ao(n.P,e),o=Math.min(400,Math.max(1,Math.ceil(t/(.03*(r**1.5+e.spin)))));for(let a=0;a<o;a++)_g(n,null,t/o,e),i&&s&&_M(n,i*t/o,s,e);return n}function Cg(n,t,e,i,s=null){let{q:r,par:o}=uh(e),a=i/ya;if(!(a>0))return null;let c=qd(n,t,e);if(!hh(c)||(Eg(c,a,o,s?.accel||0,s?.accel?Gd(r,s.dir):null),!hh(c)))return null;let l=-e.omega*c.t*ya,h=new V,u=new V;return vM(c,e,h,u,l),[h.x,h.y,h.z,u.x,u.y,u.z].every(Number.isFinite)?(n.copy(h),t.copy(u),{r:ao(c.P,o),energy:-c.pt}):null}function Rg(n,t,e){let i=qd(n,t,e);return hh(i)?-i.pt:NaN}function Ig(n,t,e,i,s=180){let{inv:r,par:o}=uh(e),a=qd(n,t,e),c=[],l=()=>Hd(r,Wd(a.P,o));c.push(l());for(let h=0;h<s;h++){let u=ao(a.P,o),p=Math.hypot(...ch(a.P,a.p,a.pt,o).dP),d=Math.min(.018/yM(u,o.spin),.027*(u**1.5+o.spin),.06*u/Math.max(p,1e-6));if(Eg(a,d,o),!hh(a))break;let f=l();if(f.length()<i.low||f.length()>i.high)break;c.push(f)}return c}var Xd=1/492.55,bM=(n,t)=>Xd/(n**1.5+t);function va(n,t,e){let i=t.clone().addScaledVector(n,-t.dot(n)/n.lengthSq());return i.lengthSq()<1e-8&&i.set(1,0,0).cross(n),{axis:i.normalize(),omega:bM(n.length(),e),spin:e,up:t}}function Pg(n,t,e){let i=X().crossVectors(e.axis,n),s=Math.min(.99,i.length()*e.omega/Xd),r=t.clone().divideScalar(Math.hypot(Xd,t.length())),o=r.dot(i.normalize()),a=Math.max(0,r.lengthSq()-o*o);return 299792.458*Math.sqrt((s+o)**2+a*(1-s*s))/(1+s*o)}function dh(n,t,e,i,s=null){return Cg(n,t,e,i,s)}function kg(n,t,e){return Ig(n,t,e,{low:Le(e.spin),high:94})}var Xn=["Command deck","Lander bay A","Main drive A","Habitat A","Main drive B","Cargo A","Cryo lab","Cargo B","Main drive C","Habitat B","Main drive D","Lander bay B","Docking hub"],Lg=Array.from({length:12},(n,t)=>X(26*Math.sin(t*Math.PI/6),0,-26*Math.cos(t*Math.PI/6))),_i=Lg.concat([X()]),MM=[...Lg.map((n,t)=>[t,(t+1)%12]),[12,0]],Dg=MM.map(([n,t])=>{let e=_i[t].clone().sub(_i[n]),i=e.length(),s=_i[n],r=_i[t];return e.normalize(),{a:s,b:r,l:i,d:e,i:n,j:t,mid:s.clone().lerp(r,.5),yaw:Math.atan2(-e.x,-e.z)}});function Fg(n){let t=_i.findIndex(e=>Math.hypot(n.x-e.x,n.z-e.z)<3.52);return t!==-1?t:-1}var wM=8,SM=new Set(["warn","deep","isco","noreturn","fall","stress","fast","fail","backnow","wave","missed","hotentry"]),TM=90,AM=90,EM=60,CM=1.6,RM=45,IM=30,PM=60,kM={x:1.055,z:2.754},LM=4e3,DM=6e3,FM=3,UM=10,zM=20,NM=n=>2*(1+Math.cos(2/3*Math.acos(-Math.max(-1,Math.min(1,n))))),BM=n=>[["deep",3*Ne(n)],["isco",Ne(n)],["noreturn",NM(n)]],fh=.06;function OM(n,t){if(!(t>0))return null;let e=Math.log10(t);return n.decade==null?(n.decade=Math.floor(e),null):e>n.decade+1+fh?(n.decade=Math.floor(e-fh),"faster"):e<n.decade-fh?(n.decade=Math.floor(e+fh),"slower"):null}function Ug(n,t=()=>performance.now()/1e3,e=Math.random){let i={clock:t,rand:e,last:-1e9,cool:{}},s=()=>Object.assign(i,{last:t(),stepAt:t(),inputAt:t(),idleWait:TM,cool:{},quiet:!0,turning:null,cruiseFor:null,cruised:!1,boostAt:-1,boostFuel:!1,decade:null,descent:null,nearArmed:!1,docking:{},hold:{}});i.mark=()=>{i.last=t()},i.say=(o,a={})=>{let c=t(),l=a.urgent||SM.has(o)?0:a.gap??wM;return c-i.last<l||a.cool&&c-(i.cool[o]??-1e9)<a.cool?!1:(i.cool[o]=c,n.say(o),!0)},i.reset=()=>{s()};function r(){return!n.surface&&!n.entry&&!n.fall&&!n.docked&&!n.seal&&!n.eva&&!n.dead&&!n.walk&&!n.aboardWalk&&n.view!==3&&!(n.sol===n.stationSol&&!n.carrier&&n.range<500)}return i.step=(o,a={})=>{let c=t();c-i.stepAt>2&&(i.inputAt=c),i.stepAt=c;let{x:l=0,y:h=0,z:u=0,drive:p=0,boost:d=!1,brake:f=!1,lift:m=0,strafe:x=0,side:g=0}=a;(l||h||u||p||f||m||x||g)&&(i.inputAt=c);let S=c-Math.max(i.last,i.inputAt);if(r()&&!n.sol&&S>=i.idleWait&&i.say("idle",{gap:0})&&(i.idleWait=AM+e()*EM),n.walk&&n.inRanger&&!n.eva&&!n.surface?.out){let w=n.tars||kM;Math.hypot(n.walkPos.x-w.x,n.walkPos.z-w.z)<CM&&i.say("walkby",{cool:RM})}if(!!(d&&p&&r()&&!n.auto&&n.engine==="ready")?i.boostAt<0?(i.boostAt=c,i.boostFuel=!1,i.say("boost",{gap:3})):!i.boostFuel&&c-i.boostAt>UM&&(i.boostFuel=!0,i.say("boostfuel",{gap:3})):i.boostAt>=0&&(c-i.boostAt>=FM&&i.say("boostoff",{gap:3}),i.boostAt=-1),r()&&!n.auto){if((l||h||u)&&!i.turning&&(i.turning=n.q.clone()),i.turning&&!(l||h||u)&&n.omega.length()<.003){let w=i.turning.angleTo(n.q)*180/Math.PI;i.turning=null,w>IM&&i.say("turn",{cool:PM})}}else i.turning=null;if(!n.sol&&!n.surface){let w=OM(i,n.rate);w&&i.say(w,{gap:3})}else i.decade=null;if(n.range!=null&&n.sol===n.stationSol&&!n.carrier&&!n.docked&&(n.range>DM?i.nearArmed=!0:i.nearArmed&&n.range<LM&&(i.nearArmed=!1,!n.auto&&n.closing>0&&r()&&i.say("near",{gap:3}))),!n.sol&&!n.surface&&!n.fall&&!n.docked&&!n.carrier){let w=BM(n.spin),y=n.r,E=i.descent||(i.descent={done:[],outer:0});if(y<w[0][1]){let A=-1;w.forEach(([b,M],C)=>{y<M&&!E.done.includes(b)&&(E.done.push(b),A=C,E.outer=Math.max(E.outer,M))}),A>=0&&i.say(w[A][0],{urgent:!0})}else E.done.length&&y>E.outer*1.04&&(i.say("recover",{gap:2}),i.descent=null)}else n.fall&&(i.descent=null);let _=n.auto;if(_&&!_.world&&!["tour","dive","passage"].includes(_.type)){let w=0,y=_.duration,E=_.legs?.find(b=>b.time+b.seconds>_.elapsed+1e-8);E&&(w=E.time,y=E.seconds);let A=E||_;i.cruiseFor!==A&&(i.cruiseFor=A,i.cruised=!1),!i.cruised&&y>zM&&_.elapsed>=w+y/2&&(i.cruised=!0,i.say("cruise",{gap:3}))}else i.cruiseFor=null;if(!n.auto&&!n.carrier&&!n.entry&&n.sol===n.stationSol&&n.range<125){let w=i.docking,y=n.offset<.22&&n.alignment<4,E=n.phase<6&&n.spinError<2;y?w.lostLine&&!w.aligned&&(w.aligned=!0,i.say("aligned",{gap:3})):w.lostLine=!0,E?w.lostRoll&&!w.spinok&&(w.spinok=!0,i.say("spinok",{gap:3})):w.lostRoll=!0}else n.range<150||(i.docking={})},s(),i}var co=Math.PI*2,ri=()=>new re,Ze=(n,t,e,i="YXZ")=>ri().setFromEuler(new ae(n,t,e,i)),lr=(n,t=X(0,1,0))=>ri().setFromRotationMatrix(new Vt().lookAt(X(),n,t)),ar=Ze(0,Math.PI,0),Og=Ze(-.125,.072,-.145,"ZXY"),mh=Ze(-.09,0,0).multiply(Og),si=X(0,1,0).applyQuaternion(mh.clone().invert()),$d=X(0,0,29).applyQuaternion(Og.clone().invert()),qt=840,ph=co*5.6/60,Qd=X(466,-44,-810).divideScalar(qt),Vg=lr(Qd),GM=X(0,0,1).applyQuaternion(Vg),yh=["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"],$e=[["Gargantua","Kerr black hole","A hundred million solar masses. Survey the lensing arcs from a stable orbit, or take the guided tour."],["Endurance","Interstellar craft","Match the rotating port to dock, refuel and deliver your surveys. Automatic docking is available."],["Miller\u2019s Planet","Ocean world","Water from horizon to horizon. Scan the giant tidal fronts from above the cloud layer."],["Mann\u2019s Planet","Frozen world","An atmosphere of suspended ice. Map fractures in the luminous blue cloud deck."],["Edmunds\u2019 Planet","Rocky world","Iron-rich highlands and silicate deserts. Scan the surface for possible landing sites."],["Wormhole","The Passage","A spherical window to the rings of Saturn. Record its gravitational signature and travel through."]],cr=n=>[Math.floor(n/3600),Math.floor(n/60)%60,Math.floor(n)%60].map(t=>String(t).padStart(2,"0")).join(":"),ba=(n,t,e)=>X(n*Math.sin(t),n*e,n*Math.cos(t)).applyQuaternion(mh.clone().invert()),zn=[0,26/qt,.34,.82,1.14,1e3/qt];function HM(n,t){return[X(),$d.clone().add(Qd),ba(10.3,-1.11,.34),ba(20,1.45,-.08),ba(40,-.85,.13),ba(61,1.78,-.04)]}var Kd=.052,Ng=3,Jd=3.9,WM=.42,Yd=1e7,Bg=.15,qM=30;function Gg(n,t){let e=Math.sqrt(n),i=64,s=0;for(let r=0;r<=i;r++){let o=e*r/i,a=r===0||r===i?1:r%2?4:2;s+=a*2*o*o/Math.sqrt(Math.max(2-t*o*o,1e-9))}return s*e/i/3}function XM(n,t,e){let i=0,s=e;for(let r=0;r<48;r++){let o=.5*(i+s);Gg(o,t)<n?i=o:s=o}return .5*(i+s)}function YM(n,t,e){let i=Math.min(n,Le(e)),s=1-t*t;return{E:t,drift:s,r:i,rmax:i,rem:Gg(i,s),lam:1,vlam:0,broken:!1,spag:0}}function ZM(n,t){let e=n.rem,i=n.r;n.rem=e*Math.exp(-t/WM);let s=Math.max(1e-5,XM(n.rem,n.drift,n.rmax)),r=e-n.rem,o=Math.ceil(r*Math.sqrt(2/Math.min(s,i)**3)/.08);o=Math.min(2e3,Math.max(1,o));let a=r/o;for(let c=1;c<=o;c++){let l=e-a*(c-.5),h=i*Math.pow(Math.max(l,1e-300)/e,2/3),u=Math.max(1e-5,Math.min(i,h)),p=2/u**3;n.broken?(n.vlam+=a*p*n.lam,n.lam=Math.min(1e6,n.lam+a*n.vlam)):(n.lam=Yd/(Yd-Math.min(p,.99*Yd)),n.vlam=0,n.lam-1>Bg&&(n.broken=!0,n.lam=1+Bg,n.vlam=Math.sqrt(p)*n.lam))}return n.r=s,n.spag=Math.max(n.spag,Lt.smoothstep(n.lam,1,qM)),n.r}var gh=7*365.25*24,$M=3e6,Zd=ba(10.3,-1.11,.34).length(),jM=24;function QM(n,t){let e=Math.max(Ne(t),n);return(1+t/e**1.5)/Math.sqrt(Math.max(1e-7,1-3/e+2*t/e**1.5))}function jd(n,t){let e=Le(t);if(n<=Zd)return Math.min($M,gh*(Zd-e)/Math.max(.002,n-e));let i=Lt.smoothstep(n,Zd,jM);return Math.exp((1-i)*Math.log(gh)+i*Math.log(QM(n,t)))}function ps(n,t){return{speed:299792.458*n/(n**1.5+t),period:co*492.55*(n**1.5+t),rate:jd(n,t)}}var xh=class{constructor(t=()=>{}){this.chat=Ug(this),this.say=e=>{this.chat.mark(),t(e)},this.spin=.94,this.reset()}reset(){Object.assign(this,{momentum:null,stationSpin:ph,stationVelocity:X(),spinBias:0,sections:{},damage:[],integrity:100,eva:null,crossing:null,solarAxis:null,gateZone:!1,scope:-1,precision:!1,liftAxis:null,innerDoor:0,resumeClimb:!1,gear:!1,gearTravel:0,liftPower:0,inRanger:!0,seatMove:null,translation:X(),endFuel:100,warp:1,interrupted:null,manualEntry:!1,engine:"ready",spool:1,pos:$d.clone(),surface:null,entry:null,orbitYaw:0,orbitPitch:.22,guided:!1,frame:null,q:ri(),vel:X(),omega:X(),thrust:0,fuel:100,local:0,far:0,t:0,auto:null,fall:0,spag:0,lam:1,plunge:null,lostAt:null,seal:0,securedAt:-100,dead:!1,docked:!1,carrier:!1,anchor:null,mount:Vg.clone(),dockAxis:GM.clone(),aboardWalk:!1,stationSol:!1,arrival:0,entryOffer:0,scans:[],scan:0,won:!1,called:!1,sol:!1,alarm:"",seen:{},r:27,roll:0,freePos:X(0,8,35),freeQ:ri(),view:2,walk:!1,walkPos:X(...eo),yaw:0,pitch:0,lean:0,thrustKey:0,notification:"",until:0}),this.chat.reset(),this.q.copy(lr(this.pos.clone().negate(),si)).multiply(Ze(Kd,0,0)),this.updateEnvironment()}updateEnvironment(){this.r=this.pos.length(),(!this.frame||this.frame.spin!==this.spin||this.auto&&this.auto.type!=="dive"||this.docked||this.vel.lengthSq()===0&&this.r>Ne(this.spin))&&(this.frame=va(this.pos,si,this.spin)),this.speed=this.auto?.curve?this.auto.kps||0:this.sol||this.gateZone?this.vel.length()*qt/1e3:Pg(this.pos,this.vel,this.frame),this.body=HM(this.t,this.spin),this.carrier&&(this.anchor=this.pos.clone(),this.mount.copy(this.q).multiply(ar),this.stationSol=this.sol),this.anchor&&(this.body[1]=this.anchor),this.dockAxis.set(0,0,1).applyQuaternion(this.mount),this.roll=this.t*ph+this.spinBias,this.stationQ=this.mount.clone().multiply(Ze(0,0,this.roll)),this.updatePort(),this.arrival=0;for(let t=2;t<=5;t++)this.pos.distanceTo(this.body[t])<zn[t]*5.4&&(this.arrival=t);(this.arrival===5&&!this.auto||this.sol)&&(this.gateZone=!0),this.gateZone&&this.pos.distanceTo(this.body[5])*qt<12e3&&(this.arrival=5),this.altitude=this.arrival>=2&&this.arrival<=4?sr(this,this.arrival,zn[this.arrival]):null,this.rate=this.sol?1:jd(this.r,this.spin),!this.sol&&this.arrival===2&&!this.linked&&!this.auto&&(this.rate=Lt.lerp(gh,this.rate,Lt.smoothstep(this.altitude,1800,12e3)))}updatePort(){let t=this.pos.clone().sub(this.body[1]),e=t.length();this.range=this.carrier?1/0:e*qt,this.offset=t.clone().addScaledVector(this.dockAxis,-t.dot(this.dockAxis)).length()*qt,this.closing=-t.normalize().dot(this.vel)*qt,this.alignment=X(0,0,-1).applyQuaternion(this.q).angleTo(this.dockAxis)*180/Math.PI,this.phase=Math.acos(ct(X(0,1,0).applyQuaternion(this.q).dot(X(0,1,0).applyQuaternion(this.stationQ)),-1,1))*180/Math.PI,this.spinError=Math.abs(this.omega.z+this.stationSpin)*180/Math.PI}sky(t,e=this.pos){let i=e.clone().applyQuaternion(mh).normalize(),s=Math.asin(ct(i.y,-.998,.998)),r=Ze(s,0,0).multiply(Ze(0,-Math.atan2(i.x,i.z),0)).multiply(mh).multiply(t);return[Math.max(Le(this.spin)+.013,e.length()),this.spin,s,r]}message(t,e=3){this.notification=t,this.until=this.t+e}warn(t){this.seen[t]||(this.say(t),this.seen[t]=!0)}resumeSeat(){this.inRanger=!0,this.seatMove=null,this.aboardWalk=this.walk=!1,this.pitch=this.yaw=0,this.walkPos.set(...eo)}viewAs(t){if(!(this.fall&&(this.carrier||t>2))){if(this.walk&&this.view===1&&(this.aboardWalk=!0),this.walk=t===1&&this.aboardWalk,!this.walk&&!this.aboardWalk&&(this.yaw=this.pitch=0),this.view=t,t===3&&this.eva){let e=this.eva;this.freePos.copy(e.pos).add(X(3,2,8).applyQuaternion(e.orientation)),this.freeQ.setFromRotationMatrix(new Vt().lookAt(this.freePos,e.pos,X(0,1,0).applyQuaternion(e.orientation))),this.fromCam=!1,this.freeMoved=!1;return}t===3&&(this.freePos.copy((this.carrier?X(32,26,82):X(6,6,23)).applyQuaternion(this.q)).addScaledVector(this.pos,qt),this.freeQ.copy(this.q).multiply(this.carrier?Ze(-.28,.37,0):Ze(-.18,.19,0)),this.fromCam=!0,this.freeMoved=!1)}}board(){this.docked&&(this.carrier=!0,this.docked=!1,this.pos.copy(this.body[1]),this.q.copy(this.mount).multiply(ar),this.omega.set(0,0,0),this.velocityHold(),this.updateEnvironment())}velocityHold(){this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0}teleport(t){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!0,this.view=1,this.walkPos.copy(_i[t]),this.walkPos.y=1.54,this.yaw=-t*Math.PI/6,this.pitch=-.042,this.deck=t,t===0&&(this.walkPos.z+=1.75),t===12&&(this.walkPos.z=1.32,this.yaw=0))}helm(){!this.carrier||this.fall||(this.inRanger=!1,this.aboardWalk=this.walk=!1,this.view=1,this.pitch=this.yaw=0,this.walkPos.set(...ld))}ranger(){!this.carrier||this.fall||(this.velocityHold(),this.updateEnvironment(),this.carrier=!1,this.docked=!0,this.resumeSeat(),this.viewAs(1),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/qt),this.q.copy(this.stationQ).multiply(ar))}get assisting(){let t=this.surface;return t?!!(t.launchQueued||t.phase==="down"&&t.guided||t.phase==="up"&&!t.manualLift):!!(this.auto||this.guided||this.entry?.departing)}interrupt(){let t=this.auto;t&&(this.interrupted={...t.next||{id:t.id,type:t.type,via:t.passed?0:t.via||0},arc:t.arc*(1-t.elapsed/t.duration)||0,released:0},this.until=0,this.warp=1,this.auto=null)}get canBail(){return!this.eva&&!this.surface&&!this.linked&&!this.fall&&!this.dead&&(this.integrity<=.01||!!this.sections.R0?.area)}bail(){this.canBail&&Pd(this,qt)}freeFly(t,{x:e=0,y:i=0,z:s=0,drive:r=0,boost:o=!1,side:a=0}){this.freeQ.multiply(Ze(e*t,i*t,s*t));let c=X(a,0,-r).applyQuaternion(this.freeQ);!o&&!r&&!a&&this.freeGear>1&&this.t-(this.freeIdle??this.t)>1.5&&(this.freeGear=1),(r||a)&&(this.freeIdle=this.t),this.freePos.addScaledVector(c,t*(o?270*10**((this.freeGear||1)-1):12)),(r||a||o)&&(this.freeMoved=!0)}get canStand(){return this.dead||this.eva||this.fall||this.aboardWalk||this.walk||this.seatMove?!1:this.surface?this.assisting&&this.surface.phase!=="landed"&&!this.surface.impact:!this.entry||this.assisting}get inPlanetOrbit(){return this.linked&&this.arrival>=2&&this.arrival<=4&&!this.auto&&!this.sol&&!this.seal&&!this.interrupted&&!this.fall&&!this.dead}get offerEntry(){return this.inPlanetOrbit&&this.entryOffer===this.arrival}get linked(){return this.docked||this.carrier}get openPort(){return this.linked?Lt.smoothstep(this.t-this.securedAt,.12,1.81):0}crossPort(){let t=this.walkPos;t.x=-t.x,t.z=15-t.z,this.inRanger=!this.inRanger,this.yaw+=this.inRanger?Math.PI:-Math.PI,this.deck=-1}walkRanger(t,e){let i=this.walkPos,s=i.z+t.z*e*1.56,r=this.openPort>.99,o=a=>a<2.34?.28:a<2.84?.53:a<7.56?.451:.32;i.x=ct(i.x+t.x*e*1.56,-o(i.z),o(i.z)),Math.abs(i.x)<=o(s)&&(i.z=ct(s,.88,r?9.5:this.innerDoor>=.6?cs-.36:2.79)),i.z>=9.21&&this.crossPort()}seatChange(t){if(this.seatMove||this.fall||this.dead||this.surface?.out||!t&&!this.canStand)return;let e=this.inRanger;t||(this.view=1),this.walk=this.aboardWalk=!0;let i=e?X(...eo):X(...ld),s=e?X(0,1.575,1.47):X(0,1.54,-24.94);this.seatMove={sit:t,time:0,chair:i,aisle:t?this.walkPos.clone():s,yaw:t?Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)):Math.PI,pitch:t?this.pitch:-.079,start:t?0:this.yaw,tilt:t?0:this.pitch},this.called=!1}moveSeat(t){let e=this.seatMove;e.time+=t;let i=Lt.smootherstep(e.time,0,1.32),s=e.sit?1-i:i;if(this.walkPos.lerpVectors(e.chair,e.aisle,s),!this.inRanger){let r=e.aisle.x<0?-1:1;this.walkPos.x+=r*.469*Math.sin(Math.PI*s),this.walkPos.y+=.205*Math.sin(Math.PI*s)}this.inRanger&&(this.walkPos.x=Lt.lerp(e.chair.x,e.aisle.x,Lt.smoothstep(s,0,.53))),this.yaw=e.start+(e.yaw-e.start)*s,this.pitch=e.tilt+(e.pitch-e.tilt)*s,i===1&&(this.seatMove=null,e.sit&&(this.inRanger?this.resumeSeat():(this.docked&&this.board(),this.helm())))}walkDeck(t,e,i){let s=this.walkPos,r=e*(i?5.8:2.55)/Math.max(1,t.length());Math.abs(s.x)<1.02&&s.z>2.66&&(r=Math.min(r,e*1.56)),this.deckMove?this.deckMove(s,r*t.x,r*t.z):s.addScaledVector(t,r),this.deck=Fg(s)}stopAuto(t=!1){this.auto&&!t&&this.say("cancel"),this.auto=null,this.omega.set(0,0,0),this.translation.set(0,0,0)}plan(t,e=0){if(t===1)return null;let i=this.carrier?this.pos:this.body[1],s=this.body[t],r=t===0?$d:s.clone().addScaledVector(i.clone().sub(s).normalize(),zn[t]*3.26);if(r.distanceTo(i)<1e-5||e&&e===t)return null;let o=e?fg(i,r,si,this.body,zn,e):oh(i,r,si);if(!o)return null;let a=this.carrier||this.docked?null:ra(this.pos,this.body[1],this.dockAxis,qt,!1,this.vel,this.q,this.fuel);return o.rangerCost=a?js(a):0,o.dockingTime=a?.duration||0,o.cost=ma(this.endFuel,o.duration),o.allowed=this.endFuel>=o.cost&&this.fuel>=o.rangerCost,o}options(t){let e=[0,2,3,4].map(i=>this.plan(t,i)).filter(Boolean);return[e[0],...e.slice(1).sort((i,s)=>i.cost-s.cost)]}resume(){let t=this.interrupted;this.interrupted=null,t&&(this.go(t.id,t.type,t.via,!0),this.auto?.type==="tour"&&t.arc&&(this.auto.arc=t.arc,this.auto.duration*=t.arc/co))}startDescent(t=!0){if(this.eva||this.surface||this.auto||this.sol||this.fall||this.arrival<2||this.arrival>4)return;if(this.engine!=="ready"){this.message("Press I to start engines before descent");return}if(!this.inRanger||this.aboardWalk){this.message("Return through the hub to the Ranger pilot seat");return}let e=this.view>=7?2:this.view;this.carrier&&this.ranger(),this.docked&&(this.undock(!0),e!==1&&this.viewAs(e===3?2:e)),this.entry&&(this.entry.hold=null,this.entry.departing=!1,this.entry.manualLift=!1),this.updateEnvironment(),this.resumeSeat(),this.view===3&&this.viewAs(2),this.scan=0,this.omega.set(0,0,0),this.guided=t,this.manualEntry=!t,t||this.message("Manual entry \xB7 Aim at the planet and hold W")}localFrame(){return rh(this,this.arrival,zn[this.arrival])}practice(t,e=!1){this.reset(),this.pos.copy(this.body[t]).addScaledVector(X(0,.15,1).normalize(),zn[t]*3.26),this.anchor=this.pos.clone().add(Qd),this.q.copy(lr(this.body[t].clone().sub(this.pos))),this.updateEnvironment(),e||ir(this)}sleep(t=1/0){let e=this.auto;if(!e?.curve&&!((e?.legs||e?.type==="tour")&&Number.isFinite(t)))return;let i=Math.min(e.duration-e.elapsed,t);if(i<=0)return;let s=Math.min(512,Math.ceil(i));for(let r=0;r<s&&this.auto===e;r++)this.step(Math.min(i/s,e.duration-e.elapsed+1e-6),{x:0,y:0,z:0,drive:0,side:0});this.auto===e&&e.duration-e.elapsed<.001&&this.step(.001,{}),this.updateEnvironment(),Number.isFinite(t)&&t>i&&this.auto&&e!==this.auto&&this.sleep(t-i)}go(t,e="fly",i=0,s=!1){if(this.surface||this.seal||this.eva)return;if(e==="passage"){this.transit();return}if(this.sol&&!(t===1&&this.stationSol)){this.message("Cross the wormhole to return to Gargantua");return}if(this.engine!=="ready"){this.message("Press I to start engines before departure");return}if(t===1&&this.auto?.id===1&&e==="approach"==(this.auto.type==="approach"))return;if(!s&&this.arrival===t&&t>=2&&!this.auto&&!this.docked&&!i){this.message("Already in orbit");return}if(this.fall>0)return;let r=t!==1&&e==="fly",o=r?this.plan(t,i):null;if(r&&!o){this.message("No transfer needed or flyby unavailable");return}if(o&&!o.allowed){this.message("Insufficient propellant for this transfer",5);return}if(this.interrupted=null,this.entryOffer=0,this.liftAxis=null,this.entry=null,this.guided=this.manualEntry=!1,r&&!this.carrier){if(!this.docked){(!this.auto?.legs||this.auto.type==="approach")&&this.go(1),this.auto?.legs&&(this.auto.next={id:t,type:e,via:i},this.message("TARS \xB7 Docking before departure",5));return}this.board()}if(this.docked&&(e==="tour"||e==="dive")&&this.board(),this.carrier&&t===1){this.message("Ranger already docked");return}this.docked&&this.undock(!0),this.gateZone=!1,this.scope=-1,this.sol=t===1?this.stationSol:!1,this.view===3&&this.viewAs(2),!this.carrier&&!this.aboardWalk&&this.resumeSeat(),this.stopAuto(!0),(t!==1||o)&&this.vel.set(0,0,0),this.scan=0,this.thrust=0;let a=o;if(!a&&t!==1&&e==="fly"){this.message("Already in orbit");return}let c=a?.duration??(e==="tour"?ps(Math.max(this.r,Ne(this.spin)),this.spin).period:e==="dive"?600:Math.max(30,Math.sqrt(this.range)*1.23+24)),l=this.auto={id:t,type:e,elapsed:0,duration:c,from:this.pos.clone(),fromQ:this.q.clone()};if(t===1&&!a&&(Object.assign(l,ra(this.pos,this.body[1],this.dockAxis,qt,e==="approach",this.vel,this.q,this.fuel)),l.center=this.body[1].clone(),l.portAttitude=this.mount.clone(),l.rangerCost=js(l),l.startFuel=this.fuel,l.rangerCost>this.fuel)){this.stopAuto(!0),this.message("Insufficient Ranger fuel for rendezvous");return}if(a){Object.assign(l,a),l.startFuel=this.endFuel,this.say("transfer");return}if(e==="tour"){let h=this.arrival;if(l.arc=co,l.center=X(),h>=2&&h<=4){let u=[0,0,634e4,64e5,6371e3][h]+Math.max(0,this.altitude);l.duration=co*Math.sqrt(u**3/[0,0,512e12,354e12,399e12][h]),l.center.copy(this.body[h]),l.world=h}l.fromV=this.pos.clone().sub(l.center),l.axis=va(l.fromV,si,this.spin).axis}if(l.world){this.message("Scenic orbit \xB7 "+$e[l.world][0]);return}this.say(e==="tour"?"tour":t===1?"auto":e==="dive"?"warn":t===0?"home":"auto")}undock(t=!1){this.entryOffer=0;let e=this.docked;this.docked=!1,e||this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,49/qt),this.vel.copy(this.dockAxis).multiplyScalar((e?.23:1.68)/qt),this.updateEnvironment(),t||(this.message("Ranger released"),this.say("undock"))}transit(){if(!(this.arrival!==5&&!this.sol&&!this.gateZone||this.auto||this.docked||this.seal||this.eva)){if(this.engine!=="ready"){this.message("Start engines before transit");return}this.scope=-1,this.interrupted=null,this.auto={type:"passage",id:5,elapsed:0,stage:"Line up",through:!1}}}flyGate(t){let e=this.auto;e.elapsed+=t,e.boost=!0;let i=this.body[5].clone().sub(this.pos),s=i.length()*qt,r=i.normalize().multiplyScalar(e.through?-1:1),o=X(0,0,-1).applyQuaternion(this.q),a=ri().setFromUnitVectors(o,r).multiply(this.q),c=o.dot(r)>.998,l=this.vel.length()*qt,h=this.carrier?this.endFuel:this.fuel;if(!h){this.stopAuto(!0),this.message("Propellant depleted");return}let u=!c&&l>.18||e.through&&s>3100,p=!c||u||e.through?0:l<96?1:0;e.stage=u?"Braking":c?e.through?"Clearing throat":p?"Accelerating":"Coasting":"Aligning",fa(this,t,{...nr(this,t,a),drive:p,boost:!0,brake:u},!1),this.vel.addScaledVector(o,t*this.thrust*fs(!0)/qt),u&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t),this.carrier?this.endFuel=Math.max(0,h-ma(h,t*(Math.abs(this.thrust)+Number(u)),!0)):this.fuel=Math.max(0,h-t*(Math.abs(this.thrust)+Number(u))*1.38),e.through&&u&&l<.1&&s>3099&&(this.velocityHold(),this.message(this.sol?"Saturn \xB7 G to view Solar System":"Gargantua system \xB7 Transit complete",6))}gateContact(t){let e=this.body[5],i=zn[5],s=t.clone().sub(e),r=this.pos.clone().sub(t),o=s.dot(r),a=r.lengthSq();if(o>=0||!a||s.lengthSq()<i*i-1e-8)return;let c=o*o-a*(s.lengthSq()-i*i);if(c<=0)return;let l=(-o-Math.sqrt(c))/a;l<-1e-5||l>1||(s.addScaledVector(r,l),this.pos.addScaledVector(s,-2),this.view===3&&this.freePos.addScaledVector(s,-2*qt),this.sol=!this.sol,this.scope=-1,this.interrupted=null,this.frame=null,this.scan=0,this.sol&&(this.solarAxis=this.vel.clone().normalize()),this.solarUp=X(0,1,0).applyQuaternion(this.q),this.crossing=this.t,this.auto?.type==="passage"&&(this.auto.through=!0),this.message(this.sol?"Solar System \xB7 Saturn rings":"Gargantua \xB7 Wormhole exit",5),this.updateEnvironment())}autopilot(t){let e=this.auto,{type:i,id:s,duration:r,from:o,fromQ:a}=e;e.elapsed=Math.min(e.duration,e.elapsed+t);let c=ct(e.elapsed/r,0,1),l=c*c*(3-2*c),h=this.pos.clone(),u=this.body[s],p=ri();if(e.curve)this.pos.copy(zd(e)),this.endFuel=Math.max(0,e.startFuel-ma(e.startFuel,e.elapsed)),p=s===1?this.mount.clone():s===0?ri():lr(u.clone().sub(this.pos),si).multiply(Ze(-.09,-.06,0));else if(i==="tour"){let m=e.fromV.clone().applyAxisAngle(e.axis,e.arc*c);if(this.pos.copy(m).add(e.center),p=lr(m.clone().negate(),e.axis).multiply(Ze(-.13,.08,-.14*Math.sin(co*c))),!e.world)for(let[x,g]of["first","second","third","fourth","fifth"].entries())c>=(x+.5)/5&&(e.elapsed-t)/r<(x+.5)/5&&this.say(g)}else if(i==="dive")this.diveStep(t),p=lr(this.pos.clone().negate(),si);else if(s===1){if(e.goal=r0(e),this.momentum&&e.center){let m=this.mount.clone().multiply(e.portAttitude.clone().invert()),x=Lt.smoothstep(e.elapsed-e.spinStart,-19,0);e.goal.sub(e.center).applyQuaternion(ri().slerp(m,x)).add(this.body[1]),e.velocity.applyQuaternion(ri().slerp(m,x))}if(p.copy(this.mount),i!=="approach"&&e.elapsed>=e.spinStart){let m=ct((e.elapsed-e.spinStart)/24,0,1),g=this.roll+(e.spinStart+24-e.elapsed)*this.stationSpin-.5*24*this.stationSpin,v=24*this.stationSpin*m**3*(1-.5*m)+Math.atan2(Math.sin(g),Math.cos(g))*m**3*(10+m*(-15+6*m));p.multiply(Ze(0,0,m===1?this.roll:v)),m<1&&(e.stage="Matching spin")}p.multiply(ar)}let d=ct(e.elapsed/(e.legs?21:i==="tour"?Math.max(12,a.angleTo(p)*38):6),0,1),f=ri().slerpQuaternions(a,p,d*d*(3-2*d));if(e.legs){let m=e.cruise;if(m&&e.elapsed<=e.spinStart){let g=m.pointing||lr(m.dir,Math.abs(m.dir.dot(si))>.97?X(1,0,0):si),v=a;e.elapsed<=m.finish?f.slerpQuaternions(v,g,Lt.smoothstep(e.elapsed-m.turnStart,0,m.turnSeconds-.25)):f.slerpQuaternions(g,p,Lt.smoothstep(e.elapsed-m.finish,0,Math.min(21,e.spinStart-m.finish)))}let x=og(this,t,e,f,qt);if(fa(this,t,x,!0),Fd(this,t,x,qt),e.drive===1&&(e.peakThrust=Math.max(e.peakThrust||0,this.thrust)),this.updatePort(),e.spinLocked=i!=="approach"&&e.elapsed>=e.spinStart+24&&this.spinError<.5&&this.phase<1&&this.alignment<1,e.spinLocked&&e.stage!=="Soft capture"&&(e.stage="Spin locked"),i!=="approach"&&e.elapsed>=e.contact){if(this.offset>=.22||this.alignment>=4||this.phase>=6||this.spinError>=2||Math.abs(this.range-15)>.16||Math.abs(this.closing)>.15){this.stopAuto(!0),this.thrust=0,this.message("Capture missed \xB7 Reacquire port",5);return}this.seal=Math.max(.001,e.elapsed-e.contact),e.stage="Capture hooks",e.rate=0,this.thrust=0,this.translation.set(0,0,0)}}else{let m=i==="dive"&&e.elapsed<Ng;t<=.4?fa(this,t,{...nr(this,t,f),drive:e.curve||m?1:0,boost:!!e.curve},!1):(this.q.copy(f),this.omega.set(0,0,0),this.thrust=e.curve||m?1:0),i!=="dive"&&this.vel.subVectors(this.pos,h).multiplyScalar(1/t)}c>=1&&(this.stopAuto(!0),this.vel.set(0,0,0),this.thrust=0,this.frame=null,s===1&&e.curve?(this.updateEnvironment(),this.go(1,i)):s===1&&i!=="approach"?(this.lock(),e.next&&this.go(e.next.id,e.next.type,e.next.via)):s>=2&&s<=4?e.curve&&this.linked?(this.entryOffer=s,this.until=0):this.message($e[s][0]+" \xB7 Orbit established",5):this.say(i==="tour"?"endtour":s===5?"gate":"arrive"))}diveStep(t){let e=this.auto;if(!e.inertial){let h=va(this.pos,si,this.spin);this.vel.add(X().crossVectors(h.axis,this.pos).multiplyScalar(h.omega)),this.frame=Object.assign(h,{omega:0}),e.inertial=!0}let i=this.frame,s=X();if(e.elapsed<Ng){let h=this.vel.clone().add(s),u=this.pos.clone().normalize(),p=u.multiplyScalar(h.dot(u)).sub(s);this.vel.lerp(p,1-Math.exp(-t/.7)),dh(this.pos,this.vel,i,t);return}let r=this.pos.length(),o=Math.max(.04,Math.sqrt(Math.max(0,2/r-.05))),a=.45*r,c=Lt.clamp(a*492.55/o,1,4e4),l=Math.min(t*c,500);dh(this.pos,this.vel,i,l),this.t+=l-t,this.local+=l-t,this.far+=(l-t)*this.rate}lock(){this.translation.set(0,0,0),this.seal=0,this.securedAt=this.t,this.docked=!0,this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/qt),this.q.copy(this.stationQ).multiply(ar),this.omega.set(0,0,-this.stationSpin),this.thrust=0,this.vel.set(0,0,0),this.fuel=100,this.scans.length===4&&!this.won?(this.won=!0,this.message("Survey delivered  /  Mission complete",12)):this.message(this.aboardWalk?"Hard seal confirmed \xB7 Passage opening":"Hard seal confirmed \xB7 F to leave seat",5),this.say("dock")}captureHorizon(t){if(this.sol||this.fall)return!1;let e=Le(this.spin),i=this.pos.clone().sub(t);if(t.length()>e+i.length())return!1;let s=i.lengthSq(),r=t.dot(i),o=t.lengthSq()-e*e;if(o>0){let c=r*r-s*o;if(s===0||c<0||r>=0)return!1;let l=o/(-r+Math.sqrt(c));if(l>1)return!1;this.pos.copy(t).addScaledVector(i,l)}else this.pos.copy(t);this.pos.lengthSq()<1e-14&&this.pos.set(0,0,.001);let a=this.frame?Rg(t,this.vel,this.frame):NaN;return this.plunge=YM(this.pos.length(),Number.isFinite(a)?ct(a,.2,4):1,this.spin),this.spag=0,this.lam=1,this.lostAt=null,this.velocityHold(),this.fall=.001,this.alarm="",this.scan=0,this.docked=!1,this.view=this.view===1&&!this.walk&&!this.carrier?1:2,this.walk=!1,this.aboardWalk=!1,this.pitch=this.yaw=0,this.say("fall"),this.updateEnvironment(),!0}faceInward(t,e){let i=this.pos.clone().normalize().negate(),s=X(0,0,-1).applyQuaternion(this.q),r=ri().setFromUnitVectors(s,i).multiply(this.q);this.q.slerp(r,1-Math.exp(-t*e))}cabinStep(t,e){let{x:i=0,y:s=0,drive:r=0,side:o=0,boost:a=!1}=e;if(!this.walk)return;this.yaw+=s*t*1.5,this.pitch=ct(this.pitch+i*t*1.5,-1.28,1.28);let c=X(o,0,-r).applyQuaternion(Ze(0,this.yaw,0)),l=this.walkPos;this.seatMove?this.moveSeat(t):this.inRanger?this.walkRanger(c,t):(this.walkDeck(c,t,a&&l.z<2),l.z>2.95&&Math.abs(l.x)<1.02&&(l.x=ct(l.x,-.32,.32),l.z>=5.79&&this.crossPort()))}step(t,e){if(this.dead||t<=0)return;if(this.eva){this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",this.view===3&&(this.freeFly(t,e),e={}),kd(this,t,qt,ph),eg(this,t,e,qt),this.updateEnvironment();return}if(!this.auto&&!this.surface&&!this.carrier&&this.range<80&&t>.017){let f=Math.ceil(t*60);for(let m=0;m<f;m++)this.step(t/f,e);return}if((this.auto?.legs||this.auto?.type==="passage")&&t>.125){let f=Math.ceil(t/.125);for(let m=0;m<f;m++)this.step(t/f,e);return}let i=this.auto;if(i?.legs&&!this.seal){let f=i.legs.find(x=>x.time+x.seconds>i.elapsed+1e-8),m=f?f.time+f.seconds-i.elapsed:1/0;if(t>m+1e-8){this.step(m,e),this.step(t-m,e);return}}this.chat.step(t,e);let s=this.aboardWalk;s&&(this.cabinStep(t*(e.crewRate??1),e),(this.view!==3||this.surface)&&(e={}));let r=this.inRanger&&this.aboardWalk&&this.walkPos.z>1.92;if(this.innerDoor=ct(this.innerDoor+t*(r?1.38:-.86),0,1),this.translation.set(0,0,0),this.liftPower=0,this.precision=!1,this.gearTravel+=ct(+this.gear-this.gearTravel,-t*.55,t*.55),this.surface&&(this.rate=this.surface.id===2?gh:jd(this.pos.length(),this.spin)),this.t+=t,this.local+=t,this.far+=t*this.rate,this.alarm="",kd(this,t,qt,ph),p0(this,t),this.surface){lg(this,t,e);return}if(this.updateEnvironment(),this.seal){if(this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/qt),this.q.copy(this.stationQ).multiply(ar),this.vel.set(0,0,0),this.omega.set(0,0,-this.stationSpin),this.seal+=t,this.auto&&(this.auto.elapsed=Math.min(this.auto.duration,this.auto.elapsed+t)),this.updatePort(),this.seal>=12){let f=this.auto?.next;this.stopAuto(!0),this.lock(),f&&this.go(f.id,f.type,f.via)}return}if(this.fall){this.fall+=t,this.pos.setLength(ZM(this.plunge,t)),this.lam=this.plunge.lam,this.spag=this.plunge.spag,this.faceInward(t,3.8),this.updateEnvironment(),this.lam>1.15&&this.warn("stress"),this.spag>=1&&this.lostAt===null&&(this.lostAt=this.fall),this.lostAt!==null&&this.fall-this.lostAt>=Jd&&(this.dead=!0);return}let o=this.pos.clone();if(!this.sol&&this.r<=Le(this.spin)){this.captureHorizon(o);return}let{x:a=0,y:c=0,z:l=0,drive:h=0,boost:u=!1,brake:p=!1,side:d=0}=e;if(this.entry&&this.arrival!==this.entry.id&&(e.vtol&&(this.liftAxis=this.pos.clone().sub(this.body[this.entry.id]).normalize()),this.vel.copy(this.entry.velocity).divideScalar(14766e7),this.frame=va(this.pos,si,this.spin),this.entry.climbed&&this.say("leave"),this.entry=null,this.guided=!1),this.view===3?(this.freeFly(t,{x:a,y:c,z:l,drive:h,boost:u,side:d}),!this.sol&&this.freePos.length()<qt*Le(this.spin)+.5&&this.freePos.setLength(qt*Le(this.spin)+.5)):this.auto&&(a||c||l||h||p||e.lift||e.strafe)&&this.interrupt(),this.interrupted){let f=this.interrupted;f.released=a||c||l||h||p||e.lift||e.strafe?0:f.released+t,f.released>.45&&(f.prompt=!0)}if(this.docked)this.q.copy(this.stationQ).multiply(ar),this.pos.copy(this.body[1]).addScaledVector(this.dockAxis,15/qt);else if(this.auto?.type==="passage")this.flyGate(t);else if(this.auto)this.autopilot(t);else{let f=this.view!==3&&!s&&!this.walk;this.engine!=="ready"&&(h&&this.message("Engines offline \xB7 I to start",1),h=0,p=!1),f||(a=c=l=h=0,p=!1),f&&(a||c||l||h||p||e.vtol)&&(this.guided=!1,this.entry&&(this.entry.departing=!1)),this.liftAxis&&!e.vtol&&(this.liftAxis=null),this.liftAxis&&f&&!p&&this.engine==="ready"&&this.fuel>0&&(this.liftPower=1,this.vel.addScaledVector(this.liftAxis,t*fs(!0)/14766e7),this.fuel=Math.max(0,this.fuel-t*.063));let m=!this.liftAxis&&!this.carrier&&this.sol===this.stationSol&&this.range<4e3,x={x:a,y:c,z:l,drive:h,boost:u,brake:p,precision:m&&e.precision,strafe:f?e.strafe:0,lift:f?e.lift:0},g=!this.sol&&!this.carrier&&this.arrival>=2&&this.arrival<=4;g&&this.guided&&Object.assign(x,hg(this,this.arrival,zn[this.arrival],t)),fa(this,t,x,m),this.carrier?this.endFuel=Math.max(0,this.endFuel-ma(this.endFuel,t*Math.abs(this.thrust),u)):(!m||g)&&(this.fuel=Math.max(0,this.fuel-t*Math.abs(this.thrust)*(g?u?.16:.065:u?1.38:.32))),this.fuel<15&&this.warn("fuel"),this.fuel||this.warn("empty");let v=X(0,0,-1).applyQuaternion(this.q);if(g&&ug(this,this.arrival,zn[this.arrival],t,v,h,u,p,f&&e.vtol,f&&e.precision)){if(this.surface)return;this.updateEnvironment()}else if((this.gateZone||this.sol)&&!m)this.vel.addScaledVector(v,t*this.thrust*fs(u)/qt),p&&this.engine==="ready"&&this.vel.multiplyScalar(Math.exp(-1.6*t)),this.pos.addScaledVector(this.vel,t);else if(m)Fd(this,t,x,qt);else{if(p&&(this.vel.multiplyScalar(Math.exp(-4.4*t)),this.thrust=0),this.sol||m)this.vel.addScaledVector(v,t*this.thrust*fs(u)/14766e7),this.vel.clampLength(0,m?.12:.0019),this.pos.addScaledVector(this.vel,t);else{let S=this.thrust*fs(u)*Sg;this.r>Ne(this.spin)&&this.vel.clampLength(0,.0019),(this.vel.lengthSq()>0||this.r<Ne(this.spin)||S)&&dh(this.pos,this.vel,this.frame,t,S?{accel:S,dir:v}:null)}p&&this.vel.length()<(m?12e-5:1e-12)&&this.vel.set(0,0,0)}if(!this.entry&&!this.carrier&&this.sol===this.stationSol&&this.range<125){this.updatePort();let S=tg(this,qt);if(S){Id(this,qt,this.stationSpin,S);return}if(this.closing>.15?(this.alarm="Reduce closing speed",this.warn("fast")):this.offset>.22||this.alignment>4?(this.alarm="Align with port",this.warn("align")):(this.phase>6||this.spinError>2)&&(this.alarm="Match station roll",this.warn("spin")),this.range<=15+.01&&this.offset<3.6&&this.closing>=0&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)if(this.closing<=.15&&this.closing>=0&&this.offset<.22&&this.phase<6&&this.alignment<4&&this.spinError<2&&this.pos.clone().sub(this.body[1]).dot(this.dockAxis)>0)this.seal=.001,this.thrust=0,this.vel.set(0,0,0),this.say("soft");else{this.say("fail");let T=this.pos.clone().sub(this.body[1]).normalize();Id(this,qt,this.stationSpin,{point:T.clone().multiplyScalar(5.79),normal:T,pen:Math.max(0,15-this.range)})}}if(!this.sol&&this.carrier&&this.arrival>=2&&this.arrival<=4){let S=this.arrival,T=this.pos.clone().sub(this.body[S]);sr(this,S,zn[S])<2600&&(this.vel.set(0,0,0),this.pos.copy(this.body[S]).add(T.setLength(zn[S]*1.23)),this.message("Orbit hold \xB7 Deploy Ranger to descend"))}}if((this.gateZone||this.sol)&&!this.docked&&!this.auto?.curve&&this.gateContact(o),!this.captureHorizon(o)){if(this.r=this.pos.length(),!this.sol&&this.r<Ne(this.spin)&&!this.auto&&!this.docked){let f=ct((Ne(this.spin)-this.r)/(Ne(this.spin)-Le(this.spin)),0,1);this.pos.dot(this.vel)<0&&this.faceInward(t,.3+3.8*f)}this.carrier&&this.updateEnvironment(),this.r<Le(this.spin)+1.2&&!this.sol&&(this.warn("warn"),this.alarm="Event horizon proximity"),this.auto&&this.rate>1.5&&!this.sol&&this.warn("fourth"),this.auto||(this.warp=1),this.carrier&&this.scans.length===4&&!this.won&&(this.won=!0,this.message("Survey delivered  /  Mission complete",12)),this.scan&&(!this.arrival||this.auto)&&(this.scan=0),this.scan&&(this.scan+=t,this.scan>=3&&(this.scan=0,this.scans.push(this.arrival),this.message("Survey stored \u2022 "+this.scans.length+" / 4")))}}};var KM={menu:'<path d="M3 5h18M3 12h18M3 19h12"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.1"/><path d="M3 2 21 22"/>',download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',time:'<path d="m3 6 8 6-8 6zm10 0 8 6-8 6z"/>',logo:'<circle cx="12" cy="12" r="8" stroke-width="1.25"/><ellipse cx="12" cy="12" rx="12.2" ry="3" transform="rotate(-32 12 12)" stroke-width="1.2"/><path d="M12 6.7 13 11l3.7 1-3.7.9-1 4.4-1-4.4-3.7-.9 3.7-1Z" stroke="none" fill="currentColor"/>',cockpit:'<path d="M3 19 2 9l4-4h12l4 4-1 10H3Zm0-4 5-2h8l5 2M8 13 6 5m10 8 2-8M9 16h6"/>',chase:'<path d="m12 2 3.2 9 6.6 5.2v2.6L14 17l-2 4-2-4-7.8 1.8v-2.6L8.8 11 12 2Z"/>',free:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7"/>',pause:'<path d="M8.5 5.5v13m7-13v13" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0q2.5 3 0 6m3-9q5 6 0 12"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.4-2 .9-2.2-1.1L2.6 8l1.8 1.9v3.8l-1.8 1.7 2.6 4 2.3-1.2 2 .8.5 2.7h4l.5-2.7 2-.8 2.3 1.2 2.6-4-1.8-1.7V9.9L21.4 8l-2.6-3.8-2.2 1.1-2-.9L14 2Z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.45 2.6q-1.5.8-1.5 2.3M12 17v.3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.8V12l3.7 2"/>',earth:'<circle cx="12" cy="12" r="8.5"/><path d="M4 12h16M12 3.5q-7 8.5 0 17 7-8.5 0-17Z"/>',orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-39 12 12)"/><circle cx="20" cy="5" r="2" fill="currentColor"/>',compass:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6M12 12v.1"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',wave:'<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4" stroke-width="1.85"/>',fuel:'<path d="M4 20V4h10v16M3 20h12M4 11h10m0 2c5-1 1 6 5 6 1 0 1-1 1-2V9l-3-3"/>',speed:'<path d="M4 18a10 10 0 1 1 16 0M12 14l5-6M5 13h1m1-5 1 1m4-4v1m6 7h1"/><circle cx="12" cy="14" r="1.5"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',down:'<path d="m6 9 6 6 6-6"/>'},Ie=(n,t=18)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+KM[n]+"</svg>";function ef(n){let t=+n.slice(1);return n[0]==="E"?Xn[t]||"Access spine":["Ranger cabin","Aft lock","Port engine","Starboard engine","Port wing","Starboard wing"][t]}var bt=n=>document.getElementById(n),De=n=>"<kbd>"+n+"</kbd>",ge=(n,t,e="",i="")=>'<button class="'+i+'" data-do="'+n+'" title="'+e+'" aria-label="'+(e||n)+'">'+t+"</button>",Hg=(n,t,e)=>ge(n,Ie(t,20),e,"tool"),tf=(n,t)=>Ie(n,15)+"<span>"+t+"</span>",Ma=(n,t)=>"<span>"+n.split(" ").map(De).join("")+"<em>"+t+"</em></span>",wa=(n,t,e,i="")=>ge(n,Ie(t,18)+"<span>"+e+"</span>"+(i?De(i):Ie("arrow",15)),e,"quick");function Yg(){bt("hud").innerHTML=`
 <header>
 <div class="brand">${Ie("logo",40)}<b>GARGANTUA</b></div>
 <nav>${["Cockpit","Chase","Free cam"].map((n,t)=>ge("view"+(t+1),Ie(["cockpit","chase","free"][t],17)+"<span>"+n+"</span>",n+" ("+(t+1)+")","camera")).join("")}${ge("mounts",Ie("free",17)+"<span>Mounts</span>","Cycle mounted cameras (4\u20138)","camera")}</nav>
 <div class="tools">
  <button id="optionsToggle" aria-expanded="false" aria-controls="flightOptions" aria-label="Flight menu">${Ie("menu",18)}<span>Flight menu</span>${Ie("down",15)}</button>
  ${Hg("full","full","Enter fullscreen")}${Hg("pause","pause","Pause (Esc)")}
  <div id="flightOptions" hidden>
   <div class="drawerTitle"><i></i>Gargantua</div>
   ${wa("settings","settings","Flight settings")}${wa("help","keys","Controls","?")}
   ${wa("sound","sound","Sound","M")}${wa("hideHud","eye","Hide HUD","H")}
   ${wa("credits","download","Credits & downloads")}
  </div>
 </div>
 </header>
 <button id="location" data-do="location" title="Local system and black hole parameters"><small><i></i><span id="status">Stable orbit</span></small><strong id="name">Gargantua</strong><span id="class">Kerr black hole</span></button>
 <button id="damageAlert" data-do="damage" hidden></button>
 <button id="marker" data-do="station" title="Endurance station \u2022 Set course"><span class="diamond"></span><span class="station">Endurance<span id="range"></span></span></button>
 <div id="notice"></div><div id="expedition"></div><div id="impact"></div><div id="waypoint"></div>
 <div id="meters">
 <div class="instruments left">
 <div class="tele"><small>${Ie("speed",15)}<span id="speedLabel">Velocity</span></small><output id="speed">0</output><sub id="speedUnit">km/s</sub></div>
 <div class="tele"><small>${tf("fuel","Fuel")}</small><output id="fuel">100</output><sub>%</sub></div>
 <section class="throttle"><span id="propulsionLabel">Thrust</span><div class="track"><div id="burn"></div></div><b id="thrust">0%</b></section>
 </div>
 <div id="ball"><canvas id="attitude" width="420" height="272"></canvas></div>
 <div class="instruments right">
 <div class="clock"><small>${tf("clock","Ship time")}</small><b id="shiptime"></b></div>
 <div class="clock"><small>${tf("earth","Earth time")}</small><b id="earth"></b></div>
 <div class="clock ratio"><small>Time dilation</small><b id="dilation"></b></div>
 </div>
 </div>
 <div id="warp" hidden>
  <button id="timeToggle" aria-label="Time speed" aria-controls="timeChoices" aria-expanded="false">${Ie("time",17)}<span id="timeValue">1\xD7</span>${Ie("down",14)}</button>
  <div id="timeChoices" hidden>${[1,2,4,8,16].map(n=>ge("warp"+n,n+"\xD7","Set speed to "+n+"\xD7")).join("")}</div>
 </div>
 <button id="engineControl" hidden data-do="engine"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v10M6.5 5.7a9 9 0 1 0 11 0"/></svg><span></span><kbd>I</kbd></button>
 <button id="dockCam" data-do="view7" hidden>Dock cam <kbd>7</kbd></button>
 <div id="flightData" hidden></div>
 <div id="actions"></div>
 <button id="leaveSeat" hidden data-do="stand" aria-label="Leave seat" aria-keyshortcuts="F">${Ie("cockpit",18)} Leave seat ${De("F")}</button>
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
 ${ge("copilot",'<span class="vox">'+Ie("wave",23)+"</span><span>TARS</span><i></i>"+De("E"),"Talk to TARS (E)","copilot")}
 <div class="legend">${Ma("W S","Thrust")+Ma("A D","Roll")+Ma("\u2190 \u2191 \u2193 \u2192","Steer")+Ma("Shift","Boost")+Ma("Space","Brake")}</div>
 ${ge("map",Ie("orbit",21)+'<span class="fullMap">System map</span><span class="smallMap">Map</span>'+De("G"),"Open system map (G)","map")}
 </footer>
`}function Gt(n,t){let e=bt(n);e.textContent!=t&&(e.textContent=t)}function JM(n){let t=bt("attitude").getContext("2d");t.setTransform(2,0,0,2,210,136),t.clearRect(-105,-68,210,136);function e(u,p,d,f,m=1){t.beginPath(),t.arc(0,0,u,p,d),t.strokeStyle=f,t.lineWidth=m,t.stroke()}function i(u,p,d,f,m,x=1){t.beginPath(),t.moveTo(u,p),t.lineTo(d,f),t.strokeStyle=m,t.lineWidth=x,t.stroke()}let{x:s,y:r,z:o}=new ae().setFromQuaternion(n.view===3?n.freeQ:n.q,"YXZ"),a="#ffc577",c="#d4dae1",l="#939fab80";e(43,0,Math.PI*2,l),t.save(),t.clip(),t.rotate(o);let h=s*28;t.fillStyle="#19253288",t.fillRect(-45,-90,90,90+h),t.fillStyle="#55402d66",t.fillRect(-45,h,90,90);for(let u=-4;u<=4;u++){let p=h+u*10;i(-44,p,44,p,u===0?"#edf0efba":"#ddeeff2e",.7),u&&i(-8,p,8,p,"#e1eaff94",1)}for(let u=-3;u<=3;u++){let p=Math.sin(u*.62+r%.62);t.beginPath(),t.moveTo(0,-43),t.bezierCurveTo(p*56,-26,p*56,26,0,43),t.strokeStyle="#d5e0eb40",t.lineWidth=.72,t.stroke()}t.restore();for(let u=0;u<60;u++)t.save(),t.rotate(u*Math.PI/30),i(0,-47,0,u%5?-49:-53,u%5?l:c,u%5?.84:1.3),t.restore();for(let u of[-1,1]){i(u*56,0,u*78,0,c),i(u*22,0,u*8,0,a,1.8),i(u*8,0,u*5,4,a,1.8);for(let p of[-2,-1,1,2])i(u*58,p*7,u*(p%2?61:64),p*7,l)}e(2,0,Math.PI*2,a,1.5),t.beginPath(),t.moveTo(0,-47),t.lineTo(-4,-56),t.lineTo(4,-56),t.closePath(),t.fillStyle=a,t.fill()}var Wg="",qg,Xg=0;function tw(n){let t=n.interrupted,e=bt("coursePrompt");if(e.hidden=!t?.prompt||n.fall||n.dead||n.surface||n.seal||n.linked&&n.walk,e.hidden||(e.classList.toggle("folded",!!t.folded),t===qg&&n.t<Xg))return;qg=t,Xg=n.t+3;let i=t.type==="tour"?"scenic orbit":$e[t.id][0];Gt("courseName","TARS \xB7 "+i+"?");let s=t.type==="fly"&&t.id!==1?n.plan(t.id,t.via):null;Gt("courseEstimate",s?Sn(s.duration+s.dockingTime)+" \xB7 "+(s.cost+.04*s.rangerCost).toFixed(2)+" t":"Manual control")}function nf(n,t,e){let{speed:i,period:s}=ps(n.r,n.spin),r=n.arrival;document.querySelectorAll(".camera").forEach((k,z)=>{if(k.classList.toggle("active",z===3?n.view>=4:n.view===z+1),z===3){k.hidden=!!n.surface?.out;let D=k.querySelector("span"),R=B0(n)||"Mounts";D.textContent!==R&&(D.textContent=R)}if(z<2){let D=(n.surface?.out?["Helmet","Third person"]:["Cockpit","Chase"])[z],R=k.querySelector("span");R.textContent!==D&&(R.textContent=D,k.title=D,k.setAttribute("aria-label",D))}});let o=bt("damageAlert");if(o.hidden=!n.damage.length,!o.hidden){let k=Object.entries(n.sections).filter(([,R])=>R.area>0).sort((R,U)=>R[1].pressure-U[1].pressure)[0],D=(k?ef(k[0])+" \xB7 "+k[1].pressure.toFixed(1)+" kPa":"Ranger hull \xB7 "+Math.ceil(n.integrity)+"%")+"   \u203A";o.textContent!==D&&(o.textContent=D)}let a=Hc(n);Gt("speedLabel",n.fall?"Infall":a?"Relative":"Velocity"),Gt("speedUnit",a&&!n.fall?"m/s":"km/s"),Gt("speed",n.fall?"299,792":a?(n.docked?0:n.vel.length()*qt).toFixed(2):n.auto?.curve&&n.speed<10?n.speed.toFixed(3):Math.round(n.speed).toLocaleString("en-US")),Gt("fuel",Math.ceil(n.carrier?n.endFuel:n.fuel));let{rcs:c,activity:l,label:h,percent:u}=Qs(n),p=n.auto?.legs&&l<5e-4&&n.vel.length()*qt>.02,d=n.liftAxis&&n.liftPower&&!l?"Lift":p?"Coasting":n.auto?.boost&&h==="Thrust"&&l>.01?"Boost":h;Gt("propulsionLabel",d),Gt("thrust",d==="Lift"?"100%":u),bt("burn").style.width=(d==="Lift"?n.liftPower:l)*100+"%",Gt("shiptime",cr(n.local)),Gt("earth",cr(n.far)),Gt("dilation",(n.rate>=100?Math.round(n.rate).toLocaleString("en-US"):n.rate.toFixed(3))+"\xD7"),bt("meters").classList.toggle("planetTime",!!(n.entry||n.surface)),Gt("status",n.fall?"Signal fading":n.docked?"Docked":n.walk?"Cabin":n.view===3?"Free camera":n.auto?"Autopilot":n.vel.length()>1e-4?"In flight":"Stable orbit"),Gt("name",n.carrier?"Endurance":n.sol?"Saturn":$e[n.docked||n.auto?.legs?1:r][0]);let f=(n.r-Le(n.spin))*147.66;Gt("class",n.carrier?n.walk?Xn[n.deck]||"Transfer tunnel":"Ranger secured \xB7 "+Math.abs((n.stationSpin-n.omega.z)*60/(2*Math.PI)).toFixed(2)+" rpm":n.sol?"Solar system":n.docked?"Endurance station":n.auto?.legs?"Hub approach":r?$e[r][1]:n.fall?"Inside the event horizon":(f>1e3?(f/1e3).toFixed(2)+"B":Math.max(0,f).toFixed(1)+"M")+" km to horizon");let m=n.body[1].clone().multiplyScalar(qt).project(t);bt("marker").hidden=r>=2&&r<=4||n.view===1||!!n.auto||n.carrier||n.sol!==n.stationSol||n.docked||n.fall>0||n.range<120||m.z<0||m.z>1||Math.abs(m.x)>.91||Math.abs(m.y)>.68||n.range>3700,bt("marker").style.left=(m.x+1)*50+"%",bt("marker").style.top=(1-m.y)*50+"%",Gt("range",n.range>1e3?(n.range/1e3).toFixed(1)+" km":Math.round(n.range)+" m");let x=n.alarm||(n.t<n.until?n.notification:"");n.fall&&(x=n.lostAt===null?"Horizon crossed    /    Hull failing":"Horizon crossed    /    Signal loss in "+Math.max(0,Jd-(n.fall-n.lostAt)).toFixed(1)+" s"),n.view===8&&Gt("class","Ranger \xB7 Floor port sealed"),n.walk&&n.inRanger&&!n.surface&&n.walkPos.z>3.32&&Gt("class","Airlock \xB7 Floor port sealed"),Gt("notice",x),bt("notice").className=n.alarm||n.fall?"warning":"",bt("dockCam").hidden=n.view===7||n.walk||n.surface||n.fall||!(n.auto?.legs||n.seal||n.docked||!n.carrier&&n.sol===n.stationSol&&n.range<125);let g=Math.max(0,n.range-15),v=g<5?Math.round(g*100)+" cm":g.toFixed(1)+" m",S=ca(n);bt("seatPrompt").hidden=!S;let T=n.view===1&&(n.assisting||n.seal)&&n.canStand;bt("leaveSeat").hidden=!T;let _=()=>ge("autopilot",(n.assisting?"Autopilot off":"Autopilot on")+" "+De("T"),n.assisting?"Take manual control":"Engage TARS"),w="";if(n.auto?w=_():n.canBail?w=ge("bail","Bail out"):n.walk&&!n.linked?w="":n.docked&&n.inRanger&&!n.aboardWalk?w=ge("undock","Undock Ranger"):r&&!n.sol&&!n.scans.includes(r)?w=ge("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan "+$e[r][0]+" "+De(r===5?"X":"Q")):r===5?w=ge("transit",(n.sol?"Return through passage":"Travel to Saturn")+" "+De("X")):n.view===1&&!n.linked&&!n.entry&&!T&&(w=ge("stand","Leave seat "+De("F"))),n.linked&&(!n.auto&&!w.includes('data-do="undock"')&&(w+=ge("undock","Undock Ranger")),n.view===1&&(Gt("status",n.walk?"On foot":n.auto?"Autopilot":"Docked"),Gt("name",n.inRanger?"Ranger":"Endurance"),Gt("class",n.inRanger?n.walkPos.z>3?"Aft passage \xB7 To hub":"Flight deck \xB7 Docked to Endurance":n.walk?Xn[n.deck]||"Transfer tunnel":"Command deck")),!n.aboardWalk&&!T&&(w+=ge("stand","Leave seat "+De("F")))),!n.surface&&n.range<125&&!n.docked&&n.sol===n.stationSol&&!n.fall&&(w='<div class="guidance">Port '+v+" \xB7 Offset "+n.offset.toFixed(1)+" m<br>Closing "+n.closing.toFixed(1)+" m/s \xB7 Aim "+n.alignment.toFixed(0)+"\xB0<br>Roll \u0394 "+n.phase.toFixed(0)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s</div>"+(n.auto?w:ge("dock","Auto dock "+De("X")))),r>=2&&r<=4&&!n.auto&&(!n.walk||n.entry)&&!n.sol&&!n.surface&&!n.fall&&!n.seal){let k=n.entry;if(n.docked||n.carrier)!n.offerEntry&&n.inPlanetOrbit&&(w+=ge("entryOptions","Enter "+$e[r][0]+" "+De("X"),"Undock and plan descent"));else if(n.view!==3&&(n.range>=125||k||n.manualEntry||n.guided)){Gt("status",k?n.guided?"TARS \xB7 Descent":"Local flight":"Planetary orbit"),Gt("class",Math.max(0,n.altitude/1e3).toFixed(2)+" km above surface"),Gt("speedLabel","Local speed"),Gt("speedUnit","m/s"),Gt("speed",(k?.velocity.length()||0).toFixed(1));let D=k?Math.abs(k.sink).toFixed(1)+" m/s "+(k.sink<0?"climb":"descent"):"Aim at the planet \xB7 Hold W",R=k?k.departing?"Ascent to orbit":k.manualLift?n.liftPower>.01?"Vertical thrust":"Coasting":k.braking?"Entry braking":k.alt<11e3?"Atmospheric entry":"Orbital approach":$e[r][0],U="";if(k?.band){let{rate:H,min:N,max:j,pitch:ft,desired:Pt,warning:Wt}=k.band,st={hotentry:"Too fast \xB7 Brake B",lowentry:"Too slow \xB7 Thrust W",steep:"Steep \xB7 Pitch up \u2191",shallow:"Shallow \xB7 Pitch down \u2193"}[Wt]||"On profile",W=($,nt,pt,xt)=>'<div class="band"><i style="left:'+100*nt/xt+"%;width:"+100*(pt-nt)/xt+'%"></i><b style="left:'+ct($/xt*100,1,99)+'%"></b></div>';U=W(H,N,j,j*1.25)+"Nose down "+ft.toFixed(0)+"\xB0 \xB7 Aim "+Pt.toFixed(0)+"\xB0"+W(ft,Pt-10,Pt+10,90)+'<strong class="'+(Wt?"caution":"nominal")+'">TARS \xB7 '+st+"</strong>"}w='<div class="guidance">'+R+" \xB7 "+Math.round(n.altitude).toLocaleString("en-US")+" m<br>"+D+U+"</div>"+_()+(!k&&n.range>=125?w:"")}}if(n.auto?.legs){let k=n.auto,z=k.drive===0&&k.stage==="Rendezvous"&&k.peakThrust>0,D=k.spinLocked||k.stage==="Matching spin"?"<br>Roll \u0394 "+n.phase.toFixed(1)+"\xB0 \xB7 Spin \u0394 "+n.spinError.toFixed(1)+"\xB0/s":z?"<br>Peak "+Math.round(100*k.peakThrust)+"% \xB7 Brake in "+Sn(k.legs.find(R=>R.drive===-1).time-k.elapsed):"";w='<div class="guidance">TARS \xB7 '+(k.stage||"Rendezvous")+" \xB7 "+(c?u+" RCS":l<5e-4?p?"Coasting":"Idle":h==="Reverse"?u+" reverse":u+(k.boost?" boost":" thrust"))+"<br>"+v+" to port \xB7 "+(g<5?Math.round(n.closing*100)+" cm/s":(n.vel.length()*qt).toFixed(2)+" m/s")+D+"<br>"+Sn(k.duration-k.elapsed)+" remaining</div>"+_()}if(n.auto?.curve){let k=n.auto;w='<div class="guidance">'+(k.via?(k.passed?"Flyby complete":"Flyby \xB7 "+$e[k.via][0])+"<br>":"")+"Endurance \xB7 "+(k.braking?"BRAKING":"ACCELERATING")+" \xB7 2g<br>"+Sn(k.duration-k.elapsed)+" to arrival</div>"+ge("sleep","Crew sleep")+_()}if(!n.surface&&!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided&&(n.engine==="start"||n.engine==="stop")&&(w='<div class="guidance">'+md(n)+" \xB7 "+Math.round(n.spool*100)+"%</div>"),bt("warp").hidden=!n.auto||n.auto.type==="dive"||!!n.seal,bt("warp").hidden)bt("timeChoices").hidden||(bt("timeChoices").hidden=!0,bt("timeToggle").setAttribute("aria-expanded","false"));else{Gt("timeValue",n.warp+"\xD7");for(let k of bt("timeChoices").children){let z=k.dataset.do==="warp"+n.warp;z!==k.classList.contains("chosen")&&(k.classList.toggle("chosen",z),k.setAttribute("aria-pressed",String(z)))}}n.auto?.next&&(w='<div class="guidance">Next \xB7 '+$e[n.auto.next.id][0]+"</div>"+w),n.auto?.type==="tour"&&(w='<div class="guidance">Scenic orbit \xB7 '+Sn(n.auto.duration-n.auto.elapsed)+"</div>"+_()),tw(n),bt("centerHead").hidden=n.view!==1||n.walk||Math.hypot(n.yaw,n.pitch)<.08;let y=n.surface,E=bt("engineControl"),A=n.engine==="off",b=y?y.phase==="landed"&&!y.launchQueued&&!y.out&&!y.hatch&&!y.impact&&(!y.flood||y.flood==="ready"):!n.fall&&!n.carrier&&!n.docked&&!n.entry&&!n.walk&&!n.auto&&!n.seal&&!n.guided;if(E.hidden=!b||!(A||n.engine==="ready"),!E.hidden){E.classList.toggle("offline",A);let k=A?"Start engines":"Shut down engines";E.children[1].textContent!==k&&(E.children[1].textContent=k)}if(document.body.classList.toggle("atmo",!!n.entry||!!y&&!y.out&&y.phase!=="landed"),document.body.classList.toggle("surface",!!y),document.body.classList.toggle("outside",!!y?.out),document.body.classList.toggle("recovery",!!y?.flood&&y.flood!=="ready"&&y.phase==="landed"),document.body.classList.toggle("descending",y?.phase==="down"),bt("impact").style.opacity=y?.impact?Math.min(1,y.impact*.91):0,bt("waypoint").hidden=!y?.out,y){let k=y.phase==="down",z=y.phase==="up",D=y.left<30;if(Gt("status",k?y.h>680?"Cloud deck":y.hover?"Hover":y.h<10?"Touchdown assist":"Final approach":z?"Climbing":y.out?"EVA":y.id===2?"Water landing":"Landed"),Gt("name",$e[y.id][0]),Gt("class",k||z?Math.round(y.h)+" m \xB7 "+Math.abs(y.sink).toFixed(1)+" m/s "+(y.sink<0?"\u2191":"\u2193"):y.out?"TARS \xB7 "+(y.botActivity||"Standing by"):"Ranger \xB7 Hatch sealed"),bt("marker").hidden=!0,w="",bt("expedition").className=D?"danger":"",Gt("expedition",k?n.gearTravel===1?"DESCENT   /   GEAR DOWN":"DESCENT   /   GEAR UP":z&&y.h>60?"POWERED ASCENT":y.id===3?"MANN  /  0.80 g":y.id===4?"EDMUNDS  /  1.00 g":ag(y)+" arrival   "+Sn(y.left)),y.id===2&&y.left<=0&&!k&&Gt("expedition",y.phase==="up"?"Powered ascent":"Swell passing"),(k||z)&&!y.impact){let R=Ad(y);if(R){let U=R.x-y.shipX,H=Jc(y,R)>1,N=U*Math.cos(y.yaw)>0?"Right \u2192":"\u2190 Left",j=H?"Gap aligned":(y.guided?"Correcting":N)+" \xB7 "+Math.ceil(Math.abs(U))+" m";w='<div class="guidance">Frozen cloud \xB7 '+Math.max(0,Math.round(Math.abs(y.h-R.h)-24))+" m<br>"+j+"</div>",bt("expedition").classList.toggle("danger",!H&&Math.abs(y.h-R.h)<245)}w+=_(),z&&Gt("expedition",y.manualLift?n.thrust>.01?y.hover?"Hover":"VTOL   /   Lift":"Coasting":"TARS   /   Ascent")}if(y.phase==="landed"&&!y.impact)if(y.out&&y.inPassage){bt("waypoint").hidden=!0;let R=y.hatch<1;Gt("status",y.depth<3?"Ranger cabin":y.depth<8.21?"Airlock":"Ramp"),Gt("class",y.seatMotion?"Harness":y.closing?"Sealing":R?"Opening hatch":"Hatch open"),!y.seatMotion&&(!S||!y.crossed&&Math.cos(n.yaw-y.yaw)<0)&&(w='<div class="guidance">'+(R?"Opening ramp":y.crossed?"Walk between the seats":"W \xB7 Walk toward the ramp")+"</div>")}else if(y.out){let R=y.sample||D||y.manualHome,U=xd(y),H=Ud(y);R&&U&&(bt("waypoint").hidden=!0);let N=R?us(y,0,10).setY(1.6):X(13,2.38,-22),j=N.distanceTo(t.position),ft=N.clone().project(t),Pt=N.sub(t.position).applyQuaternion(t.quaternion.clone().invert()),Wt=bt("waypoint"),st=Pt.z>=0;Wt.style.left=(st?Pt.x>0?82:18:ct(50+ft.x*50,18,82))+"%",Wt.style.top=(st?52:ct(50-ft.y*50,34,64))+"%",Gt("waypoint",(st&&Pt.x<0?"\u25C0 ":"")+(R?"Hatch":"Sensor")+" \xB7 "+Math.round(j)+" m"+(st&&Pt.x>0?" \u25B6":"")),!y.sample&&H<3&&(w=ge("collect","Recover sample "+De("X"))),U&&(w+='<div class="guidance">Walk up the ramp</div>'),!U&&!w&&!y.sample&&!D&&(w=ge("guideHome",R?"Locate sensor":"Locate Ranger"))}else if(y.flood&&y.flood!=="ready"){let R=Math.ceil(100*y.water)+"%",U=y.flood==="riding",H=Math.round(y.charge*100)+"%",N={riding:(y.surfing?"Sliding":Math.abs(y.heaveRate)<4&&y.heave>900?"Crest":"Rising")+" \xB7 "+Math.round(y.heave)+" m  /  "+Math.round(y.surfSpeed)+" m/s",drain:"Intakes flooded",draining:"Draining \xB7 "+R,purge:"Water "+R+"  /  Pressure "+H,ignite:"Dry  /  Pressure "+H,starting:"Ignition \xB7 "+Math.round(y.spool*100)+"%"};Gt("status",U?"Wave contact":"Engine recovery"),Gt("class",U?y.surfing?Math.round(y.runout)+" m across wave":"Hatch sealed":n.fuel.toFixed(1)+"% propellant"),Gt("expedition",N[y.flood]);let j={drain:"Open drains",purge:"O\u2082 pulse \xB7 \u22120.75%",ignite:"Ignite engines"}[wd(n)],ft=n.aboardWalk?"Return to the Ranger pilot seat":y.flood==="ignite"?j?"Ignition ready":n.fuel?"Ignition needs 78% pressure":"Fuel exhausted":y.flood==="purge"?n.fuel<.75?"Insufficient propellant":y.charge>.99?"Full pressure \xB7 Pulse ready":"Allow pressure to rebuild":"";w=(ft?'<div class="guidance">'+ft+"</div>":"")+(j?ge(y.flood,j+" "+De("X"),j):"")}else Gt("class",y.hatch?y.crewInside?"Sealing airlock":"Waiting for TARS":md(n)+" \xB7 "+Math.round(n.spool*100)+"%"),!y.hatch&&!y.launchQueued?n.aboardWalk?(Gt("class",n.walkPos.z>3.3?"Airlock \xB7 Hatch sealed":"Ranger cabin \xB7 Hatch sealed"),n.walk&&!n.seatMove&&(w=ge("exit","Open hatch "+De("X")))):w=ge("exit","Leave seat "+De("F"))+_():y.launchQueued&&(w=_())}let M=y||n.entry,C=bt("flightData");if(C.hidden=!M||y?.out||y?.impact||y?.flood&&y.flood!=="ready",!C.hidden){let k=n.gearTravel===0?"Up":n.gearTravel===1?"Down":"Moving",z=y?Math.hypot(y.vx,y.vz):M.velocity.length(),D=M.hold!=null?"HOLD  "+M.hold.toFixed(1)+" m":n.assisting?"TARS":y?.phase==="landed"?"ON SURFACE":y?.support>.97?"FORWARD FLIGHT":y?.support>.03?"TRANSITION":"MANUAL",R=y?.unsafe?"PULL UP \xB7 BRAKE":D;C.classList.toggle("unsafe",!!y?.unsafe),Gt("flightData",R+`
`+Math.round(z)+" m/s   \xB7   "+n.fuel.toFixed(1)+`% fuel
Main `+Math.round(n.thrust*100)+"%   Lift "+Math.round(n.liftPower*100)+`%
Gear `+k),y?.free&&!y.impact&&y.phase!=="landed"&&(Gt("status",M.hold!=null?"Altitude hold":y.sink<0?"Climbing":"Descending"),Gt("expedition",y.unsafe?"SINK RATE HIGH":M.hold!=null?"HOLD   /   "+M.hold.toFixed(1)+" m":y.support>.97?"FORWARD FLIGHT   /   LIFT STABLE":n.liftPower>.01?"VTOL   /   Lift":"MANUAL FLIGHT"))}n.seal&&(w='<div class="guidance">'+(n.seal<3.12?"Contact \xB7 Closing hooks":n.seal<6.6?"Drawing seals together":n.seal<8?"Hard capture":"Equalizing pressure")+"<br>"+Math.min(6,Math.max(0,1+Math.floor((n.seal-.62)*2)))+" / 6 hooks \xB7 "+Math.ceil(12-n.seal)+" s<br>Hatch interlocked</div>"),n.linked&&n.view===1&&!n.seal&&(!n.auto||n.aboardWalk)&&(w+=ge("deck","Deck plan "+De("B")));let P=bt("arrivalPrompt");if(P.hidden=!n.offerEntry,!P.hidden){let k=n.inRanger&&!n.aboardWalk;Gt("arrivalPlace","In orbit \xB7 "+$e[r][0]),Gt("entryQuestion",k?"Undock the Ranger and enter the atmosphere?":n.inRanger?"Sit in the Ranger pilot seat to descend.":n.walk?"Walk through the hub to the Ranger pilot seat.":"Leave the helm and walk to the Ranger to descend."),P.classList.toggle("away",!k)}if(n.aboardWalk&&n.view===1&&!y&&!n.entry&&(Gt("status",n.assisting?"On foot \xB7 TARS flying":"On foot"),Gt("name",n.inRanger?"Ranger":"Endurance"),Gt("class",n.inRanger?n.walkPos.z>3.3?n.openPort>.99?"Transfer passage":"Airlock \xB7 Hatch sealed":"Flight deck":Xn[n.deck]||"Transfer tunnel")),(n.arrival===5||n.sol||n.gateZone)&&!n.docked&&!n.seal&&!n.walk&&(!n.auto||n.auto.type==="passage")){let k=n.pos.distanceTo(n.body[5])*qt-1e3;Gt("name",n.sol?"Saturn":"Wormhole"),Gt("class",n.sol?"Solar System \xB7 Outer rings":"Passage to Saturn");let z=k>1e3?(k/1e3).toFixed(2)+" km":Math.max(0,Math.round(k))+" m";w='<div class="guidance">'+(n.auto?"TARS \xB7 "+n.auto.stage:"Wormhole \xB7 "+z+" to surface")+"<br>"+(n.auto?z+" \xB7 ":"")+(n.vel.length()*qt).toFixed(1)+" m/s</div>"+(n.auto?_():ge("transit",(n.sol?"TARS \xB7 Fly back":"TARS \xB7 Fly through")+" "+De("X"))),n.sol&&!n.auto?w+=ge("solMap","Planet telescope"):!n.auto&&!n.scans.includes(5)&&(w+=ge("scan",n.scan?"Scanning "+Math.floor(n.scan/3*100)+"%":"Scan wormhole "+De("Q"))),n.carrier&&!n.auto&&(w+=ge("undock","Undock Ranger")),!n.auto&&n.view===1&&!n.aboardWalk&&(w+=ge("stand","Leave seat "+De("F"))),n.scope>=0&&(Gt("name",yh[n.scope]),Gt("class","Telescope \xB7 Drag to rotate"),w=ge("solMap","Choose planet")+ge("scopeOff","Exit telescope"))}if(n.eva){Gt("status","Hull breach"),Gt("name","Emergency EVA"),Gt("class","Free drift \xB7 Arrows to look"),Gt("speedLabel","Drift"),Gt("speedUnit","m/s"),Gt("speed",n.eva.drift.length().toFixed(2)),Gt("propulsionLabel","Suit O\u2082"),Gt("thrust",Math.ceil(n.eva.oxygen/1.8)+"%"),bt("burn").style.width=n.eva.oxygen/1.8+"%",w='<div class="guidance oxygen">Emergency oxygen<br><b>'+cr(Math.ceil(n.eva.oxygen)).slice(-5)+"</b></div>";for(let k of["marker","dockCam","seatPrompt","leaveSeat"])bt(k).hidden=!0}if(bt("hud").classList.toggle("evacuated",!!n.eva),n.fall&&(w=""),document.body.classList.toggle("walking",n.walk),w!==Wg){let k=bt("actions"),z=document.createElement("template");z.innerHTML=w;let D=z.content.children;if(k.children.length===D.length&&[...D].every((R,U)=>R.tagName===k.children[U].tagName&&R.dataset.do===k.children[U].dataset.do))for(let R=0;R<D.length;R++){let U=k.children[R];U.className=D[R].className,U.innerHTML!==D[R].innerHTML&&(U.innerHTML=D[R].innerHTML)}else k.replaceChildren(z.content);Wg=w}document.body.classList.toggle("interior",n.view===1),bt("subtitle").innerHTML=e.caption?"<b>TARS</b> "+e.caption:"",bt("hud").classList.toggle("talking",!!e.caption),JM(n)}var Zg=(n,t,e)=>(t.x-n.x)*(e.z-n.z)-(t.z-n.z)*(e.x-n.x);function ew(n){n.sort((i,s)=>i.x-s.x||i.z-s.z);let t=()=>{let i=[];for(let s of n){for(;i.length>1&&Zg(i.at(-2),i.at(-1),s)<=1e-8;)i.pop();i.push(s)}return i.pop(),i},e=t();return n.reverse(),e.concat(t())}function $g(){let n=new Map,t=(r,o)=>r+o*256;function e(r){r.updateMatrix();let o=r.matrix.elements;r.userData.solid=a=>{a.computeBoundingBox();let{min:c,max:l}=a.boundingBox;if(l.y<.145||c.y>1.79||Math.max(l.x-c.x,l.z-c.z)<.025)return;let h=a.attributes.position.array,u=[];function p(x,g){u.push({x:o[0]*x+o[8]*g+o[12],z:o[2]*x+o[10]*g+o[14]})}for(let x=0;x<h.length;x+=3){let g=h[x+1],v=x%9===6?x-6:x+3,S=h[v+1];if(g>=.145&&g<=1.79&&p(h[x],h[x+2]),g!==S)for(let T of[.145,1.79]){let _=(T-g)/(S-g);_>0&&_<1&&p(h[x]+_*(h[v]-h[x]),h[x+2]+_*(h[v+2]-h[x+2]))}}let d=ew(u);if(d.length<3)return;let f=d.map(x=>x.x),m=d.map(x=>x.z);for(let x=Math.floor(Math.min(...f)-.235);x<=Math.max(...f)+.235;x++)for(let g=Math.floor(Math.min(...m)-.235);g<=Math.max(...m)+.235;g++){let v=t(x,g);n.has(v)||n.set(v,[]),n.get(v).push(d)}}}function i(r,o){let a=!0,c=1/0,l,h;for(let p=0;p<o.length;p++){let d=o[p],f=o[(p+1)%o.length];Zg(d,f,r)<0&&(a=!1);let m=f.x-d.x,x=f.z-d.z,g=Math.min(1,Math.max(0,((r.x-d.x)*m+(r.z-d.z)*x)/(m*m+x*x))),v=r.x-d.x-g*m,S=r.z-d.z-g*x,T=v*v+S*S;T<c&&(c=T,l=v,h=S)}if(!a&&c>=.235*.235-1e-10||c<1e-16)return!1;let u=(a?-.235:.235)/Math.sqrt(c)-1;return r.x+=l*u,r.z+=h*u,!0}function s(r,o,a){let c=Math.ceil(Math.hypot(o,a)/.065);for(let l=0;l<c;l++){r.x+=o/c,r.z+=a/c;for(let h=0;h<4;h++){let u=n.get(t(Math.floor(r.x),Math.floor(r.z))),p=!1;if(u)for(let d of u)i(r,d)&&(p=!0);if(!p)break}}}return{attach:e,move:s}}var nw=2106155,Sa=8093569,iw=14276808,sw=4277322,vh=16755777,bi=n=>Math.min(1,Math.max(0,n||0)),jg=n=>824e-8*25/Math.max(n,.001)**3/9.81,sf=(n,t)=>2*t/(n**3+t*t*n+2*t*t),_h=new Map;function bh(n,t,e){let i=_h.get(n);i||_h.set(n,i={dial:[],lamp:[],lever:[],knob:[]}),i[t].push(e)}var rw=new Yt(8843980),ow=new Yt(vh),rf=new Yt(2304301),Qg=[n=>n.engine==="off"?0:n.engine==="ready"&&(n.carrier?n.endFuel:n.fuel)>0?1:.5,n=>(n.carrier?n.endFuel:n.fuel)>0?1:0,n=>n.auto?1:0,n=>n.gearTravel>=1?1:n.gearTravel>0?.5:0,n=>n.docked||n.linked?1:n.seal?.5:0,n=>n.dead?0:n.integrity<100?.5:1,n=>n.alarm?.5:1,n=>n.dead?0:1];function Kg(){let n=Array.from({length:9},()=>{let y=document.createElement("canvas");y.width=448,y.height=332;let E=new Gn(y);return E.colorSpace=Ge,E.anisotropy=4,{mat:new on({map:E}),t:E,c:y.getContext("2d")}}),t=-1,e=-1,i=n.map(()=>[]),s=new Vt,r=new re,o=new ae,a=new V,c=new V,l=new un(.066,1,.004).translate(0,.5,0),h=new un(1,1,1),u=new ts(.006,.006,.032,6).translate(0,.016,0),p=new un(.004,.035,.005),d=new wn({color:vh,roughness:.55,metalness:.2}),f=new wn({color:iw,roughness:.5}),m=new on;function x(y,E){E.ready=!0;for(let[A,b,M]of[["dial",l,d],["lamp",h,m],["lever",u,f],["knob",p,f]]){if(!E[A].length)continue;let C=new Rs(b,M,E[A].length);if(C.instanceMatrix.setUsage(Mu),A==="lamp")for(let P=0;P<E[A].length;P++)C.setColorAt(P,rf);y.add(C),E[A].mesh=C}}function g(y){for(;y.parent;)y=y.parent;return y.isScene}function v(y){let E=(y.carrier?y.endFuel:y.fuel)/100,A=y.sol||y.surface||y.entry,b=y.spin,M=y.r,C=Le(b);return[E,y.thrust,A?0:bi((Math.log10(jg(M))+12)/14),bi(Math.log10(y.rate||1)/2),A?1:bi(Math.log(M/Ne(b))/Math.log(40)),A?0:bi(sf(M,b)/sf(C,b)),bi((y.speed||0)/299792.458),y.docked?1:bi(1-(y.range-15)/400)]}function S(y){return[y.thrust,y.liftPower,y.spin/.998,bi(Math.log10(y.warp||1)/3),y.precision?1:0,bi(.5+y.omega.z)]}function T(y){let E=v(y),A=S(y);for(let[b,M]of _h){if(!g(b)){M.ready&&_h.delete(b);continue}M.ready||x(b,M),M.dial.forEach((C,P)=>{C.now+=(-2.22+4.44*E[P%E.length]-C.now)*.18,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(0,0,-C.now)),c.set(C.r,C.r*.58,1)),M.dial.mesh.setMatrixAt(P,s)}),M.lamp.forEach((C,P)=>{let k=Qg[(C.n%8+8)%8](y);M.lamp.mesh.setColorAt(P,k<0?rf:k>=1?rw:k>0?ow:rf),s.compose(a.set(C.x,C.y,C.z),r.identity(),c.set(.028,.012,.006)),M.lamp.mesh.setMatrixAt(P,s)}),M.lever.forEach((C,P)=>{let k=Qg[(C.n%8+8)%8](y)>0?.92:2.27;C.now+=(k-C.now)*.25,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(C.now,0,0)),c.set(1,1,1)),M.lever.mesh.setMatrixAt(P,s)}),M.knob.forEach((C,P)=>{let k=-2+4*bi(A[C.n%A.length]);C.now+=(k-C.now)*.2,s.compose(a.set(C.x,C.y,C.z),r.setFromEuler(o.set(0,0,C.now)),c.set(1,1,1)),M.knob.mesh.setMatrixAt(P,s)});for(let C of["dial","lamp","lever","knob"]){let P=M[C].mesh;P&&(P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0))}}}function _(y){if(T(y),y.t>t&&y.t-t<.12)return;t=y.t;let E=ps(y.r,y.spin),A=y.sol?9.69:y.speed??E.speed,b=y.spin,M=y.sol||y.surface||y.entry,C=jg(y.r),P=y.rate||1,k=sf(y.r,b)/492.55*57.2958*3600,z=[["PROPULSION",(y.carrier?y.endFuel:y.fuel).toFixed(1)+" %","FUEL","THR",Math.round(y.thrust*100)+" %"],["VELOCITY",Math.round(A).toLocaleString("en-US"),"KM / S","ORBIT",(E.period/3600).toFixed(2)+" H"],["CHRONO",cr(y.local),"SHIP","EARTH",cr(y.far)],["ORBITAL MAP","","","ALT",Math.round(147.66*(y.r-Le(y.spin)))+" M KM"],["ATTITUDE","","","ROLL",(y.omega.z*57.2958).toFixed(1)+" DEG/S"],["TRAJECTORY",y.auto?"AUTO":"MANUAL","NAV","SPIN",y.spin.toFixed(3)],["TIDAL STRETCH",M?"0":C.toExponential(1).toUpperCase(),"G","RADIUS",M?"---":y.r.toFixed(2)+" GM/C\xB2"],["TIME DILATION",P<100?P.toFixed(3):Math.round(P).toLocaleString("en-US"),"\xD7 EARTH","ISCO",M?"---":Math.round(147.66*(y.r-Ne(b)))+" M KM"],["FRAME DRAG",M?"0":k<1?k.toFixed(3):k.toFixed(1),"DEG / H","SPIN A",b.toFixed(3)]];if(y.t-e>=1||y.t<e){e=y.t;let R=[y.thrust,A,Math.log10(P),0,0,y.r,M?0:Math.log10(C)+12,Math.log10(P),M?0:k];i.forEach((U,H)=>{U.push(R[H]),U.length>12&&U.shift()})}let D=Hc(y);if(D){let{label:R,percent:U}=Qs(y);z[0][3]=R==="Reverse"?"REV":R==="RCS"?"RCS":"THR",z[0][4]=U,z[1]=["RELATIVE",y.vel.length()?(y.vel.length()*qt).toFixed(2):"0.00","M/S","PORT",Math.max(0,y.range-15).toFixed(2)+" M"],z[3]=["AFT GUIDANCE","","","OFFSET",y.offset.toFixed(2)+" M"],z[5]=["ROLL ERROR",y.phase.toFixed(1),"DEG","SPIN ERR",y.spinError.toFixed(2)+" DEG/S"]}if(y.entry||y.surface){let R=y.entry||y.surface,U=y.entry?R.alt:R.h;z[0]=["THRUST",Math.round(y.thrust*100)+" %","MAIN","LIFT",Math.round(y.liftPower*100)+" %"],z[1]=["VERTICAL SPEED",Math.abs(R.sink).toFixed(1),"M/S",R.sink<0?"UP":"DOWN",Math.ceil(U)+" M"],R.flood&&R.flood!=="ready"&&(z[0]=["INTAKE",Math.ceil(R.water*100)+" %","WATER","PRESS",Math.round(R.charge*100)+" %"],z[1]=["SEA STATE",Math.round(R.heave)+" M","SWELL","PITCH",Math.round(R.pitch*57.3)+" DEG"]),z[5]=R.flood&&R.flood!=="ready"?["ENGINE",R.flood.toUpperCase(),"","RPM",Math.round(R.spool*100)+" %"]:["APPROACH",y.gearTravel>.99?"LOCKED":y.gearTravel>.01?"MOVING":"UP","GEAR","RADAR",Math.round(U)+" M"]}n.forEach(({c:R,t:U},H)=>{let[N,j,ft,Pt,Wt]=z[H],st=H===0||H===2?"#a2edbf":"#8de1fc";R.fillStyle="#061116",R.fillRect(0,0,448,332),R.strokeStyle="#1b3947",R.lineWidth=1;for(let nt=0;nt<20;nt++)R.beginPath(),R.moveTo(24*nt,0),R.lineTo(24*nt,332),R.moveTo(0,24*nt),R.lineTo(448,24*nt),R.stroke();function W(nt,pt,xt,mt,Ct=st){R.font="bold "+mt+"px monospace",R.fillStyle=Ct,R.fillText(nt,pt,xt)}function $(nt,pt,xt,mt,Ct=2,B=st){R.strokeStyle=B,R.lineWidth=Ct,R.beginPath(),R.moveTo(nt,pt),R.lineTo(xt,mt),R.stroke()}if(W(N,16,34,25),W("0"+(H+1),394,34,23),$(14,48,432,48,3),$(14,272,432,272,2),W(Pt,16,313,26),W(Wt,199,313,28,"#e1faff"),H===3&&D){let nt=y.body[1].clone().sub(y.pos).multiplyScalar(qt).applyQuaternion(y.q.clone().invert()),pt=76/Math.max(3,Math.hypot(nt.x,nt.y));R.save(),R.translate(224,160),$(-140,0,140,0),$(0,-95,0,95),R.translate(-nt.x*pt,-nt.y*pt);let xt=new V(0,1,0).applyQuaternion(y.stationQ).applyQuaternion(y.q.clone().invert());R.rotate(Math.atan2(-xt.x,xt.y)),R.strokeStyle=y.phase<3&&y.offset<1?"#87f6c0":"#ffb964",R.lineWidth=6,R.beginPath(),R.arc(0,0,39,0,6.29),R.stroke(),$(0,-39,0,-62,9,R.strokeStyle),R.restore()}else if(H===3){let nt=Le(y.spin),pt=mt=>22+150*bi(Math.log(mt/nt)/Math.log(60/nt));R.save(),R.translate(226,156),R.rotate(-.29);for(let[mt,Ct]of[[Ne(y.spin),"#ffcd79"],[10,st],[30,st],[y.r,"#e1faff"]])R.strokeStyle=Ct,R.lineWidth=mt===y.r?1:2,R.beginPath(),R.ellipse(0,0,pt(mt),pt(mt)*.36,0,0,Math.PI*2),R.stroke();R.fillStyle="#ffbc74",R.beginPath(),R.arc(0,0,pt(nt),0,6.29),R.fill();let xt=Math.atan2(y.pos.z,y.pos.x);y.sol||(R.fillStyle="white",R.fillRect(pt(y.r)*Math.cos(xt)-6,pt(y.r)*.36*Math.sin(xt)-6,12,12)),R.restore()}else if(H===4){R.save(),R.translate(224,160),R.rotate(new ae().setFromQuaternion(y.q,"YXZ").z);for(let nt=-3;nt<=3;nt++)$(-40-nt%2*20,nt*21,40+nt%2*20,nt*21,2.4);$(-173,0,-15,0,3.8),$(15,0,173,0,3.8),R.beginPath(),R.arc(0,0,97,0,6.29),R.stroke(),R.restore(),$(158,160,287,160,5,"#ffb964"),$(223,145,223,174,4,"#ffb964")}else{W(j,14,115,53,"#dbfaff"),W(ft,311,111,25);let nt=i[H],pt=Math.min(...nt),xt=Math.max(...nt);for(let mt=0;mt<nt.length;mt++){let Ct=.12+.82*(xt>pt?(nt[mt]-pt)/(xt-pt):.5);$(184+mt*21,244,184+mt*21,244-111*Ct,12,mt===nt.length-1?"#ffca79":st)}W(y.surface?.water?"IGN  LOCK":"RCS  "+(Qs(y).rcs?"FIRE":" OK"),16,172,23),W("PWR  "+(y.engine==="off"?"OFF":" ON"),16,205,23),W("SYS  "+(y.alarm?"WRN":"NOM"),16,238,23)}for(let nt=0;nt<332;nt+=4)R.fillStyle="#04080f44",R.fillRect(0,nt,448,1);U.needsUpdate=!0})}function w(y,E,A,b,M,C=.26,P=.195,k=0){let z=de(y,E,A,b);z.rotation.x=k;let{box:D,cyl:R,finish:U}=xe(z);D(1185049,0,0,-.045,C+.084,P+.078,.078,0,0,0,.013),D(3553596,0,0,-.014,C+.023,P+.026,.024);for(let N of[-1,1]){for(let j=0;j<6;j++)D(1448476,(j-2.5)*C/6,N*(P/2+.022),0,C*.135,.018,.021),D(j===3?vh:11187374,(j-2.5)*C/6,N*(P/2+.024),.011,.012,.003,.001,0,0,0,0,1);for(let j=0;j<5;j++)D(j===1?Sa:sw,N*(C/2+.025),(j-2)*P/5,.002,.023,P*.152,.017);for(let j of[-1,1])R(Sa,N*(C/2+.024),j*(P/2+.021),.002,.01,.028,Math.PI/2,0,0,8)}U();let H=new ee(new fn(C,P),n[M].mat);return z.add(H),z}return{update:_,array:w}}function Mi(n,t,e,i,s,r=0){let{box:o,cyl:a}=n;o(nw,t,e,i,s*.056+.02,.115,.038,0,0,0,.008);for(let c=0;c<s;c++){let l=t+(c-(s-1)/2)*.056;bh(n.par,"lamp",{x:l,y:e+.036,z:i+.022,n:c+r}),a(Sa,l,e-.009,i+.024,.017,.024,Math.PI/2,0,0,8),a(kt,l,e-.009,i+.04,.012,.013,Math.PI/2,0,0,8),bh(n.par,"lever",{x:l,y:e-.009,z:i+.044,n:c+r,now:.92}),o(12433319,l,e-.042,i+.022,.023,.004,.002)}}function Ta(n,t,e,i,s,r,o){let{box:a,cyl:c,tor:l}=t;c(Sa,e,i,s,r,.038,Math.PI/2,0,0,24),c(kt,e,i,s+.016,r*.893,.02,Math.PI/2,0,0,32),l(6054758,e,i,s+.024,r*.87,.0038,0,0,0,32);for(let h=-12;h<=12;h++){let u=h*.185;a(h<-9?vh:16182993,e+Math.sin(u)*r*.711,i+Math.cos(u)*r*.711,s+.028,r*.032,h%3===0?r*.17:r*.071,.003,0,0,-u,0,1)}bh(t.par,"dial",{x:e,y:i,z:s+.033,r,now:o}),c(Bt,e,i,s+.034,r*.124,.01)}function Aa(n,t,e,i){let{box:s,cyl:r,rod:o}=n;for(let a of[-1,1]){s(1645601,t+a*.271,e+1.141,i+.197,.106,.461,.195,.112,-a*.17,-a*.067,.043),o(7828328,[t+a*.284,e+.954,i+.09],[t+a*.307,e+1.34,i+.139],.004);for(let c=0;c<16;c++)s(11577238,t+a*(.274+c*.00142),e+.961+c*.024,i+.09+c*.003,.004,.013,.004);o(6316382,[t+a*.226,e+.25,i+.325],[t+a*.096,e+.579,i+.393],.026),r(9013375,t+a*.226,e+.25,i+.359,.047,.03),r(kt,t+a*.226,e+.25,i+.379,.023,.013),s(2763046,t+a*.14,e+1.328,i+.417,.042,.183,.026,.11,0,0,.006),s(2566185,t+a*.138,e+.957,i+.124,.078,.933,.025,.096,0,-a*.134,.009),s(10394770,t+a*.161,e+1.116,i+.118,.091,.068,.018,.1,0,-a*.134,.012),s(kt,t+a*.161,e+1.116,i+.104,.068,.032,.011,.1,0,-a*.134),s(3487289,t+a*.144,e+.517,i-.021,.29,.037,.087,0,-a*.41),s(10720386,t+a*.083,e+.543,i-.061,.036,.027,.083),o(9738133,[t+a*.248,e+.07,i+.21],[t+a*.248,e+.452,i-.15],.043),s(kt,t+a*.334,e+.59,i-.027,.088,.127,.64,0,0,0,.035),s(5593178,t+a*.334,e+.49,i+.167,.072,.44,.079),s(8947332,t+a*.281,e+.956,i+.336,.029,.785,.057,.092),s(2895926,t+a*.212,e+.922,i+.17,.072,.754,.033,.11,0,0,.012);for(let c of[-1,1])for(let l=0;l<32;l++){let h=.624+l*.025;s(9340801,t+a*.253,e+h,i+.385+(h-.94)*.095+c*.003,.007,.012,.007),l<26&&s(8748915,t+a*.235,e+h,i+.137+(h-.94)*.1,.005,.014,.006)}}s(4473921,t,e+.52,i-.181,.061,.034,.266),r(8815483,t,e+.546,i-.077,.066,.029,0),r(10763565,t,e+.564,i-.077,.042,.016,0),s(kt,t,e+.374,i,.671,.246,.703,0,0,0,.082),s(2106669,t,e+.94,i+.28,.648,.986,.2,.096,0,0,.069);for(let a=0;a<7;a++)s(1645860,t,e+.62+a*.094,i+.368+(a-3)*.009,.448,.081,.064,.094,0,0,.022);s(kt,t,e+1.483,i+.29,.435,.307,.245,.096,0,0,.072),s(2435634,t,e+1.47,i+.412,.388,.253,.061,.092,0,0,.025),s(5722958,t,e+1.49,i+.449,.146,.071,.009);for(let a=0;a<5;a++)s(11315358,t-.051+a*.024,e+1.489,i+.455,.012,.034,.004,0,0,-.21);for(let a=0;a<22;a++)s(9868428,t-.164+.0155*a,e+1.56,i+.454,.008,.005,.006),s(7828844,t-.164+.0155*a,e+1.389,i+.436,.008,.005,.006);for(let a of[-1,1])s(Sa,t+a*.146,e+.32,i+.33,.046,.183,.043)}function ho(n,t,e,i,s){for(let r=0;r<s;r++){let o=t+(r-(s-1)/2)*.074;n.cyl(9078658,o,e,i,.031,.039,Math.PI/2,0,0,12),n.cyl(kt,o,e,i+.019,.025,.048,Math.PI/2,0,0,12),bh(n.par,"knob",{x:o,y:e,z:i+.045,n:r,now:0})}}var wi=12368299,lw=15921639,Hi=7698812,of=15131091,tx=3159360,Ea=16768161,Mh=9168093,Jg=n=>n===12?"HUB":String(n+1).padStart(2,"0");function hr(n,t,e,i,s,r,o,a="#9edfdc",c=0){let l=document.createElement("canvas"),h=l.getContext("2d");l.width=640,l.height=128,h.fillStyle="#111a22",h.fillRect(0,0,640,128),h.fillStyle=a,h.fillRect(0,0,11,128),h.font="600 48px monospace",h.textAlign="center",h.fillText(t.toUpperCase(),320,81,588);let u=new Gn(l);u.colorSpace=Ge,u.anisotropy=4;let p=new ee(new fn(r,o),new on({map:u}));p.userData.sign=!0,n.add(p),p.position.set(e,i,s),p.rotation.y=c}function cw(n,t,e,i){let s=_i[t],r=de(n,s.x,0,s.z);r.rotation.y=-t*Math.PI/6,i.attach(r);let o=xe(r),{box:a,cyl:c,rod:l,tor:h,finish:u}=o,p=(f,m,x,g,v,S,T)=>a(f,m,x,g,v,S,T,0,0,0,0,1),d=Xn[t];for(let f of[0,1]){c(f?Bt:Hi,0,f?3.14:-.09,0,3.83,.18,0,0,0,24);for(let x=-2;x<=2;x++){let g=x*1.14,v=2*Math.sqrt(12.1-g*g);if(a(f?wi:tx,g,f?3.06:.004,0,1.08,.04,v),f)p(16773078,g,3.031,0,.148,.02,v*.84);else for(let S=0;S<8;S++)a(ne,g,.028,(S-3.5)*v/8,1.018,.012,v/8-.047)}}for(let f=0;f<24;f++){let m=f*Math.PI/12,x=t!==12&&(Math.abs(f-7)<2||Math.abs(f-17)<2)||t===0&&Math.abs(f-12)<2||t===12&&(f<2||f>22||Math.abs(f-12)<2),g=t===0&&(f<=3||f>=21)||[3,9,1,11].includes(t)&&(f<2||f>=23),v=(S,T)=>[Math.sin(m)*S,T,-Math.cos(m)*S];if(!x){if(g)a(ne,...v(3.56,.38),1.04,.76,.27,0,-m),a(ne,...v(3.56,2.822),1.06,.5,.26,0,-m);else{let T=Xn[t].includes("Habitat");a(T?2377551:of,...v(3.69,1.53),1.01,3.19,.15,0,-m);for(let _=0;_<3;_++)a(T?(f+_)%4===0?15000280:3104618:(f+_)%4===0?wi:lw,...v(3.56,.54+_*.98),.893,.878,.122,0,-m,0,.041);for(let _=0;_<2;_++)a(Hi,...v(3.489,.78+_*.98),.21,.073,.043,0,-m)}let S=[3.56*Math.sin(m+.131),0,-3.56*Math.cos(m+.131)];l(g?ne:Hi,S,[S[0],3.08,S[2]],g?.035:.045),a(kt,...v(3.44,2.975),1.01,.22,.33,0,-m),a(16770756,...v(3.26,2.93),.76,.062,.032,0,-m,0,0,1)}}if(t!==12)for(let f of[-1,1]){let m=-f*7*Math.PI/12;hr(r,Jg((t+f+12)%12)+" / "+Xn[(t+f+12)%12],f*3.1,2.73,.832,2.25,.285,"#94ebd3",m)}if(t===12){hr(r,"01   /   Command   \u2191",0,2.65,-3.05,2.35,.355,"#ffb660"),hr(r,"RANGER   /   AFT",0,2.54,2.94,1.92,.32,"#ffcb89",Math.PI),hr(r,"ENDURANCE   /   HUB",0,1.691,2.87,1.22,.196,"#99ffe6");for(let x of[-1,1]){a(Hi,x*1.131,1.47,3.35,.96,3.18,.5),a(wi,x*1.049,1.44,3.08,.72,2.83,.13,0,0,0,.047),a(Bt,x*.737,1,5.08,.196,2.02,3.52);for(let g=0;g<4;g++)p(g===2?8060867:Ea,x*1.29,1.08+g*.102,2.997,.113,.039,.03)}let f=de(r),m=xe(f);m.box(wi,0,2.437,3.32,1.57,1.62,.55),m.box(ne,0,.238,3.31,1.45,.49,.5);for(let x=0;x<24;x++){let g=x*Math.PI/12,v=Math.sin(g),S=Math.cos(g);m.box(x%3?of:wi,v*.639,.988+S*.639,4.963,.177,.083,3.79,0,0,-g),m.box(Bt,v*.922,.988+S*.922,3.102,.263,.69,.113,0,0,-g),m.cyl(ne,v*.819,.988+S*.819,3.029,.029,.048),x%6===3&&m.box(x===3||x===21?16773071:16759383,v*.591,.988+S*.591,4.971,.045,.02,3.511,0,0,-g,0,1)}for(let[x,g,v]of[[.913,.048,Bt],[.781,.052,kt],[.69,.062,Dn]])m.tor(v,0,.988,3.012,x,g);for(let x of[3.18,3.42,3.97,4.52,5.07,5.62,5.79,5.96,6.42,6.75])m.tor(x===5.79?Ye:Bt,0,.988,x,.599,.031),m.tor(kt,0,.988,x+.05,.596,.018);for(let x of[-1,1])m.rod(Ye,[x*.501,.878,3.08],[x*.501,.878,6.76],.023,12);m.finish();for(let x of[-1,1]){for(let g=0;g<3;g++)a(wi,x*2.08,.476+g*.792,-1.34,.775,.742,1.14,0,0,0,.095),a(ne,x*2.08,.53+g*.792,-.755,.34,.1,.047),a(Ye,x*2.32,.65+g*.792,-.758,.098,.2,.04);a(Bt,x*2.97,1.38,0,.63,2.76,1.18),a(kt,x*2.632,1.35,0,.07,2.1,1);for(let g=0;g<8;g++)p(g%2?Mh:Ea,x*2.575,.61+g*.17,.08,.04,.031,.75)}}else if(t===0){hr(r,"Endurance   /   01",0,2.71,-3.27,2.15,.275),hr(r,"Docking hub",0,2.68,3.09,2.15,.302,"#ffcb89",Math.PI),a(ne,0,.476,-2.61,4.59,.898,.84,-.12,0,0,.085),a(kt,0,.911,-2.66,4.57,.14,.98,0,0,0,.044),Aa(o,0,.105,-.18);for(let f of[-1,1]){Aa(o,f*1.48,.105,-.417),a(ne,f*.79,1.428,-1.68,.321,1.99,.445,0,0,0,.042);for(let m=0;m<3;m++)e.array(r,f*.79,1.027+m*.271,-1.394,[2,7,5][m],.207,.167);for(let m=0;m<2;m++)Mi(o,f*.79,1.753+m*.132,-1.427,5,m),Ta(r,o,f*(.725+m*.128),2.042,-1.43,.059,f*(m+.45));a(Bt,f*.79,.53,-.695,.336,.71,1.52,0,0,0,.024);for(let m=0;m<4;m++)l(kt,[f*(.68+m*.066),.81,-.733],[f*(.68+m*.066),1.064,-.856],.016),c(m===3?Ye:ne,f*(.68+m*.066),1.064,-.856,.044,.054,0,0,1.57);e.array(r,f*1.476,.928,-1.776,f>0?0:3,.482,.328,-.14),Mi(o,f*1.48,.648,-1.813,9),a(ne,f*.387,2.212,-1.806,.778,.26,.44,.27),e.array(r,f*.211,2.141,-1.55,f>0?6:8,.272,.18,.269),Mi(o,f*.551,2.163,-1.566,5)}a(kt,0,.617,-1.937,1.478,.88,.53,-.071,0,0,.035);for(let f=-1;f<2;f++)e.array(r,f*.413,.943,-1.552,[1,4,3][f+1],.314,.229,-.199),Mi(o,f*.413,.702,-1.589,6,f),ho(o,f*.413,.591,-1.582,5);for(let f=0;f<18;f++){let m=-.568+f*.067;a(5330266,m,1.091,-1.825,.06,.05,.22),p(f%4?Mh:Ea,m,1.092,-1.707,.039,.011,.01)}}else{hr(r,Jg(t)+"  /  "+d,0,2.54,-2.95,2.35,.35,t===6?"#97e6ff":"#ffce87");for(let f of[-1,1]){if(d.includes("Main")){c(Bt,f*1.59,1.37,-2.4,.74,2.68,0);for(let m=0;m<7;m++)c(m%2?ne:Hi,f*1.59,.37+m*.34,-2.4,.82,.22,0),c(10479103,f*1.59,.5+m*.34,-2.4,.756,.048,0,0,0,20,.756,1);for(let m=0;m<3;m++)l(Ye,[f*(.22+m*.14),.12,-2.67],[f*(.22+m*.14),2.97,-2.67],.044)}else if(t===6){let m=f*1.22,x=-1.574,g=15329505,v=14868696,S=1849410,T=11843771;a(g,m,.07,x,1.52,.14,2.78,0,0,0,.02);for(let y=1;y<11;y++)a(13224128,m,.142,x-1.39+y*.253,1.5,.004,.012);a(S,m,.33,x,1.05,.38,2.3,0,0,0,.06);for(let y=0;y<3;y++)for(let E of[-1,1])a(1189164,m+E*.527,.22+y*.1,x,.012,.018,2.2);a(kt,m,.53,x,1.1,.035,2.34,0,0,0,.015),a(v,m,.68,x+.2,1.13,.26,1.94,0,0,0,.05),a(v,m,.68,x-.98,.66,.26,.5,0,0,0,.04);for(let y of[-1,1])a(v,m+y*.4,.68,x-.82,.4,.26,.4,0,Math.PI/4,0,.04),a(ne,m+y*.24,.72,x-1.12,.16,.05,.11,-.5,0,0,.01),a(kt,m+y*.569,.65,x+.6,.012,.06,.3);for(let y of[-.6,.15,.72])c(T,m,.818,x+y,.085,.024,0,0,0,20),h(9277844,m,.83,x+y,.068,.011,Math.PI/2,0,0,20),a(8225413,m,.834,x+y,.07,.012,.022);a(T,m+.27,.82,x+.36,.26,.03,.13,0,0,0,.01),p(6544358,m+.27,.836,x+.36,.17,.004,.075);for(let y=0;y<9;y++)p(y%3?Mh:Ea,m-.301+y*.076,.44,x+1.16,.044,.024,.016);let _=f*1.68,w=1.42;for(let y=0;y<11;y++)for(let E=0;E<9;E++){let A=f*(.13+y*.256),b=.14+E*.256;Math.abs(Math.abs(A)-1.68)<.66&&Math.abs(b-w)<1.04||a(g,A,b,-2.962,.246,.246,.06,0,0,0,.012)}a(kt,_,w,-2.93,1.26,2.02,.12,0,0,0,.2),a(2049616,_,w,-2.87,1.02,1.78,.02,0,0,0,.009),a(14672865,_+f*.08,w+.18,-2.855,.36,.7,.03,0,0,0,.01);for(let y=0;y<4;y++)p(y===1?16738890:9236680,_+f*.08-.1+y*.065,w+.44,-2.838,.03,.03,.008);a(5988710,_-f*.27,w-.08,-2.85,.16,.98,.05,0,0,0,.01),a(T,_+f*.08,w-.42,-2.85,.44,.2,.06,0,0,0,.01),a(14725154,f*.5,1.32,-2.89,.24,.32,.09,0,0,0,.02),a(kt,f*.5,1.32,-2.84,.13,.08,.01),e.array(r,f*.5,1.93,-2.875,2,.34,.23)}else if(d.includes("Cargo"))for(let m=0;m<2;m++)for(let x=0;x<3;x++)a(m===1?Hi:wi,f*(.51+m),.447+x*.83,-2.21,.943,.782,.807,0,0,0,.073),a(ne,f*(.51+m),.58+x*.83,-1.792,.29,.097,.047),a(Ye,f*(.81+m),.46+x*.83,-1.782,.065,.75,.052);else if(d.includes("Habitat")){let m=f*Math.PI/3,x=(g,v)=>[Math.sin(m)*g,v,-Math.cos(m)*g];for(let g=0;g<3;g++){let v=.66+g*.74;a(15197660,...x(3.47,v),.6,.6,.05,0,-m,0,.12),a(1913144,...x(3.44,v),.44,.44,.02,0,-m,0,.08),a(4163248,...x(3.43,v),.04,.4,.008,0,-m,f*.785)}c(13225162,...x(3.46,2.7),.07,.04,Math.PI/2,-m,0);for(let g=0;g<2;g++)a(ne,f*1.63,.32+g*1.07,-2.12,1.62,.25,.89),a(Dn,f*1.63,.547+g*1.07,-2.1,1.59,.24,.87,0,0,0,.078),a(wi,f*2.12,.748+g*1.07,-2.08,.452,.172,.71,0,0,0,.07),l(Bt,[f*.827,.75+g*1.07,-1.63],[f*2.42,.75+g*1.07,-1.63],.033)}else{a(Dn,f*1.8,1.19,-2.29,1,2.25,.84,0,0,0,.088);for(let m=0;m<4;m++)a(ne,f*1.8,.47+m*.514,-1.86,.812,.37,.09)}a(Bt,f*1.39,.71,2.47,1.11,1.35,.76),a(kt,f*1.39,1.54,2.425,1.15,.68,.412);for(let m=0;m<6;m++)p(m%2?Mh:Ea,f*1.39,1.45+m*.057,2.206,.241+.064*m,.018,.042)}}u()}function hw(n,t,e){let i=de(n,...t.mid.toArray());i.rotation.y=t.yaw,e.attach(i);let{box:s,rod:r,finish:o}=xe(i),a=t.l-6.46,c=Math.round(a/1.26);s(Bt,0,-.061,0,2.95,.162,a),s(Hi,0,2.88,0,2.94,.18,a);for(let l of[-1,1]){s(wi,l*1.46,1.44,0,.16,2.83,a),r(ne,[l*1.16,.933,-a/2],[l*1.16,.933,a/2],.062),r(Bt,[l*1.11,2.52,-a/2],[l*1.11,2.52,a/2],.118);for(let h=0;h<c;h++){let u=a*((h+.5)/c-.5),p=a/c;s(h%3?of:wi,l*1.33,1.4,u,.15,2.17,p-.047,0,0,0,.065),s(Hi,l*1.238,1.62,u,.035,.817,p*.73),s(Dn,l*1.208,1.62,u,.036,.721,p*.64),s(ne,l*1.179,1.68,u,.033,.062,p*.251),s(tx,l*.53,.027,u,.986,.036,p-.042);for(let d=0;d<5;d++)s(kt,l*.53,.05,u+(d-2)*.208,.927,.013,.126);s(16764550,l*1.106,.102,u,.076,.073,p*.92,0,0,0,0,1),s(ne,l*.76,2.781,u,.405,.071,p-.08),s(16774877,l*.76,2.735,u,.204,.04,p-.177,0,0,0,0,1),h%3===0&&(s(Hi,l*1.173,1.431,u,.09,2.78,.111),s(ne,l*.61,2.659,u,1.14,.093,.132),s(Ye,l*1.098,1.877,u,.049,.35,.095))}}o()}function ex(n,t){let e=de(n),i=!1,s;function r(o){e.visible=o.linked&&o.view===1,e.visible&&(i||(s=$g(),_i.forEach((a,c)=>cw(e,c,t,s)),Dg.forEach(a=>hw(e,a,s)),o.deckMove=s.move,i=!0),e.position.copy(o.body[1]).multiplyScalar(qt),e.quaternion.copy(o.stationQ),e.position.add(X(0,-.988,0).applyQuaternion(o.stationQ)))}return r.release=o=>{i&&(e.traverse(a=>{a.geometry?.dispose(),a.userData.sign&&(a.material.map.dispose(),a.material.dispose())}),e.clear(),s=null,i=!1,o.deckMove=null)},r}function nx(n,t){let e=de(n),i=xe(e),{box:s,rod:r,tor:o,cyl:a,finish:c}=i,l=[];function h(M,C){let P=de(e,M,.34,C),k=xe(P);Aa(k,0,-.34,0),k.finish(),l.push(P),s(kt,M,.082,C,.645,.11,.563,0,0,0,.033),a(Bt,M,.173,C,.23,.118,0,0,0,24);for(let z of[-1,1])a(10921893,M+.281*z,.268,C,.084,.093,0,0,Math.PI/2)}let u=(M,C,P,k,z,D)=>s(16772566,M,C,P,k,z,D,0,0,0,0,1),p=11118751,d=3290688;s(ne,0,-.08,.32,4,.16,6.1),s(d,0,2.26,1.947,4,.15,2.86);for(let M of[-1,1])s(ne,M*1.43,1.11,3.3,1.27,2.38,.2);s(ne,0,2.11,3.3,1.61,.26,.23),s(kt,0,.4,-1.62,4,.82,.33),s(1448225,0,2.167,.49,.695,.23,4.27,0,0,0,.052),s(1447965,0,1.46,-1.181,.538,1.39,.391,-.18,0,0,.05),s(2500912,0,1.446,-.91,.512,1.365,.218,0,0,0,.021);for(let M=0;M<4;M++)t.array(e,0,.975+M*.273,-.724,[0,3,2,5][M],.267,.186);Mi(i,0,1.995,-.749,8),ho(i,0,.777,-.732,6),s(ne,0,.48,-.201,.473,.618,1.146,0,0,0,.058);for(let M=0;M<7;M++){s(kt,0,.793,-.61+M*.139,.4,.023,.12);for(let C=0;C<5;C++){let P=(C-2)*.07,k=-.607+M*.139;a(C%2?Bt:d,P,.825,k,.022,.04,0,0,0,10),s((C+M)%3?Dn:Ye,P,.848,k,.006,.003,.022,0,.3*M,0,0,1)}}for(let M of[-1,1]){let C=M*od;for(let[D,R]of[[-2.35,-.06],[1.36,3.27]])s(kt,M*1.94,1.04,(D+R)/2,.225,2.44,R-D);for(let D of[.812,1.482,2.152])s(10262670,M*1.826,D,.65,.23,.123,1.42,0,0,0,.027);for(let D of[1.147,1.817]){for(let[R,U,H]of[[.135,.045,1381911],[.112,.022,14144453]]){let N=[];for(let j=0;j<4;j++)for(let ft=0;ft<=5;ft++){let Pt=(j+ft/5)*Math.PI/2;N.push([M*(1.81+U),D+(j<2?.166:-.166)+R*Math.sin(Pt),.65+(j===0||j===3?.53:-.53)+R*Math.cos(Pt)])}for(let j=0;j<N.length;j++)r(H,N[j],N[(j+1)%N.length],U)}for(let R of[-1,1]){s(12237231,M*1.843,D,.65+R*.684,.228,.61,.112,0,0,0,.027);for(let U=-1;U<=1;U++)a(Bt,M*1.719,D+.21*U,.65+R*.685,.011,.022,0,0,Math.PI/2)}}s(Bt,M*1.83,.41,.26,.23,.82,5.42);for(let D=0;D<8;D++){let R=-1.52+D*.62;D>4&&(s(12303026,M*1.766,1.503,R,.14,1.21,.606,0,0,0,.041),s(6711395,M*1.692,1.567,R,.034,.782,.457,0,0,0,.012),s(2369330,M*1.665,1.567,R,.028,.659,.398),s(Bt,M*1.633,1.726,R,.058,.055,.23),r(Dn,[M*1.575,1.067,R-.229],[M*1.575,1.067,R+.229],.019)),s(8489107,M*.968,.011,R,.994,.021,.587),s(kt,M*.968,.024,R,.86,.021,.481,0,0,0,.01),D>2&&u(C,2.17,R,.18,.051,.47)}for(let D of[-1,1]){let R=C+D*.543;r(kt,[R,.67,-1.494],[R,2.16,-.945],.052),r(7566193,[R,.748,-1.441],[R,2.16,-.912],.017),r(ne,[R,2.133,-1.12],[R,2.133,2.67],.071);for(let U=0;U<7;U++)a(Bt,R,.982+U*.146,-1.309+.055*U,.009,.031);if(D===1)for(let U of[-1.12,-.586,-.056,.474])s(kt,C,2.148,U,1.072,.174,.118,0,0,0,.025),s(7632243,C,2.081,U,1.015,.031,.11),u(C,2.063,U,.741,.01,.026);if(D===1)for(let U=0;U<4;U++)Ta(e,i,M*.211,1.008+U*.259,-.758,.036,U-1)}for(let D=0;D<3;D++){let R=-.94+D*.56;s(Bt,M*1.633,1.78,R,.102,.946,.095,0,0,M*.389,.024),r(6645605,[M*1.443,2.023,R],[M*1.443,2.023,R+.436],.026)}s(ne,C,.61,-1.103,1.178,.651,.68,0,0,0,.047);for(let D of[-1,1]){let R=C+D*.493;r(5592147,[R,1.025,-1.207],[R,1.098,-1.111],.012),r(6052696,[R,1.098,-1.111],[R-D*.143,1.098,-1.111],.012),r(5592147,[R-D*.143,1.098,-1.111],[R-D*.143,1.025,-1.207],.012)}for(let D=-4;D<=4;D++){s(kt,C+D*.075,.968,-1.124,.069,.021,.203);for(let R=0;R<6;R++)s(5066835,C+D*.075,.98,-1.206+R*.032,.064,.007,.012)}s(kt,C,.907,-1.1,1.18,.107,.678,0,0,0,.031);for(let D=0;D<3;D++)t.array(e,C+(D-1)*.349,.841,-.66,[1,4,3,2,7,6][D+(M>0?3:0)],.256,.19,-.148);for(let D=0;D<3;D++)Mi(i,C+(D-1)*.345,.628,-.693,5,D),ho(i,C+(D-1)*.345,.503,-.685,4);s(d,C,1.006,-.891,1.069,.069,.205,0,0,0,.012);for(let D=-6;D<=6;D++){let R=C+D*.077;s(kt,R,1.011,-.787,.068,.046,.017),s(D%5?13292490:Ye,R,1.012,-.774,.032,.006,.008,0,0,0,0,1)}s(ne,M*1.632,1.062,-.85,.393,1.483,.512,0,0,0,.052);for(let D=0;D<2;D++)for(let R=0;R<2;R++)Ta(e,i,M*(1.558+D*.156),1.112+R*.176,-.565,.074,D*2.7-R*1.63);t.array(e,M*1.633,1.562,-.554,M>0?8:2,.26,.182);for(let D=0;D<3;D++)Mi(i,M*1.63,.66+D*.127,-.58,5,D);t.array(e,C+M*.388,1.92,-.872,5,.181,.122,.29),h(C,ad),h(C,1.76);for(let D=0;D<7;D++){let R=-.57+.352*D;s(kt,M*.169,2.04,R,.292,.05,.314,0,0,0,.013);for(let U=0;U<4;U++){let H=R+(U-1.5)*.069;a(Bt,M*.118,2.003,H,.023,.042,0,0,0,8),r(Dn,[M*.118,1.985,H],[M*.14,1.954,H+.01],.008),s(U===1?Ye:U===2?10955298:10144441,M*.248,2.01,H,.052,.016,.028,0,0,0,0,1)}}for(let D=0;D<12;D++){let R=.176+D*.235;s(kt,M*.184,.017,R,.333,.028,.213);for(let U=0;U<5;U++)s(6447197,M*.184,.038,R+(U-2)*.038,.311,.014,.017)}for(let D=0;D<4;D++)for(let R=0;R<7;R++){let U=M*(.892+D*.235),H=.22+.272*R;s((D+R)%3?9339249:10260609,U,H,3.051,.235,.268,.086,0,0,0,.041),a(6971736,U,H,3.004,.012,.007)}if(M<0){let D=de(e,-1.23,1.38,2.968);D.rotation.y=Math.PI,t.array(D,0,0,0,2,.427,.309);let R=xe(D);Mi(R,0,-.266,0,8),ho(R,0,-.412,0,6),R.finish()}for(let D=0;D<5;D++){let R=1.029+D*.212;s(2434858,M*1.548,R,3.006,.061,.16,.053),u(M*1.548,R,2.974,.025,.052,.01)}let P=de(e,M*1.384,.914,-.542);P.rotation.set(-.21,-M*.32,0,"YXZ");let k=xe(P);k.box(6710624,0,0,0,.172,.291,.051,0,0,0,.011),k.box(kt,0,0,.026,.153,.277,.01);for(let D=-1;D<=1;D++)for(let R=-2;R<=2;R++){let U=D*.046,H=R*.049;k.box(3946804,U,H,.041,.041,.043,.017,0,0,0,.004),k.box(R===2||R===-2&&D===1?Ye:15330258,U,H,.05,.028,.017,.002,0,0,0,0,1);for(let N=0;N<2;N++)k.box(kt,U-.006+N*.011,H,.052,.003,.009,.001,0,0,(R+D)*.3)}k.finish();let z=C+.285;r(Bt,[z,.39,-.144],[z,.786,-.197],.032);for(let D=0;D<5;D++)a(kt,z,.573+.026*D,-.168,.069-.007*D,.03,0);s(kt,z,.803,-.186,.097,.192,.126,.184,0,0,.029),s(10693145,z,.902,-.187,.04,.027,.039),a(Bt,z,.849,-.106,.02,.031),s(3751235,M*1.17,1.38,3.14,.86,1.41,.13,0,0,0,.06);for(let D=0;D<8;D++)s(kt,M*1.17,1.8-D*.081,3.066,.63,.023,.064)}s(4540233,0,-.041,5.64,1.77,.082,5.18),s(6776931,0,1.951,5.69,1.77,.076,4.96);for(let M of[-1,1]){s(9934220,M*.884,.952,5.67,.132,1.91,5),r(Bt,[M*.718,.913,3.33],[M*.718,.913,8.11],.026);for(let C=0;C<8;C++){let P=3.41+C*.635;s(4474434,M*.794,.953,P,.08,1.91,.083),s(12828592,M*.808,1.359,P+.302,.035,.507,.505,0,0,0,.017),s(kt,M*.799,.442,P+.302,.052,.377,.505,0,0,0,.026);for(let k=0;k<5;k++)s(Bt,M*.769,.306+k*.067,P+.302,.022,.028,.433);s(12434353,M*.667,1.792,P+.32,.37,.09,.59,0,0,-M*.75),u(M*.434,1.883,P+.32,.08,.066,.5);for(let k=0;k<5;k++)Math.abs(P+k*.125-.041-ni.z)>.815&&s(Bt,M*.378,.007,P+k*.125-.041,.706,.021,.081);s(Ye,M*.682,.027,P+.14,.042,.021,.222,0,0,0,0,1)}s(ne,M*.845,.935,8.17,.119,1.989,.193),s(Dn,M*.83,.925,8.25,.078,1.898,.062);for(let C=0;C<9;C++)a(Bt,M*.831,.113+.2*C,8.297,.018,.024)}s(ne,0,1.906,8.17,1.73,.107,.166),u(0,1.84,8.117,.612,.048,.095),c();let f=pd(e,!0),m=de(e),x=xe(m);x.box(ne,0,1.02,i0,1.665,2.051,.111,0,0,0,.042),x.tor(kt,0,1.032,3.126,.815,.066),x.tor(Bt,0,1.032,3.08,.788,.032),x.finish();let g=aa(m,!0,!0);g.rotation.y=Math.PI,g.position.set(0,1.032,3.071),aa(m,!0,!0).position.set(0,1.032,3.265);let S=de(e,0,0,cs),T=xe(S);T.box(3356733,0,.937,0,1.655,1.95,.083);for(let M of[-1,1]){T.box(6711138,M*.766,.96,-.061,.069,1.846,.071);for(let C=0;C<5;C++)T.box(16760417,M*.758,.4+.241*C,-.105,.024,.088,.012,0,0,0,0,1)}T.finish();let _=aa(S,!0,!0);_.rotation.y=Math.PI,_.position.set(0,.82,-.091);let w=th(e),y=w.bot;y.position.set(1.055,0,2.754),y.rotation.y=Math.PI;let E=0;function A(M,C,P){if(m.position.x=1.86*Lt.smootherstep(Math.max(M.surface?.hatch||0,M.openPort,M.innerDoor||0),0,.61),S.visible=M.openPort<.01&&!(M.surface?.hatch>0),y.visible=!M.surface?.out&&!M.surface?.hatch,M.tars={x:y.position.x,z:y.position.z},e.visible=M.view===1||!!M.surface?.out,!!e.visible){e.position.copy(M.pos).multiplyScalar(840),e.quaternion.copy(M.q),M.linked&&(e.position.copy(M.body[1]).multiplyScalar(840).addScaledVector(M.dockAxis,15),e.quaternion.copy(M.stationQ),e.rotateY(Math.PI)),e.position.add(X(0,-.82,0).applyQuaternion(e.quaternion));{let k=ct(-M.omega.x*.35-(M.surface?.pitch||0)*.18+M.thrust*.041,-.16,.22),z=ct(-M.omega.z*.29-(M.surface?.bank||0)*.44,-.15,.15);for(let N of l){let j=1-Math.exp(-P*3.2);N.rotation.z+=(z-N.rotation.z)*j,N.rotation.x+=(k-N.rotation.x)*j}let D=y.position,R=M.called?X(.02,0,1.29):X(1.055,0,2.754);(M.called&&D.x>.055||!M.called&&D.z<2.71)&&(R=X(.02,0,2.754)),D.distanceTo(R)>.015&&R.distanceTo(X(M.walkPos.x,0,M.walkPos.z))>.45&&(D.addScaledVector(R.clone().sub(D).normalize(),Math.min(.5*P,D.distanceTo(R))),E+=P*1.795,w.pose(E,1,C.level,!0),E>Math.PI*2&&(E-=Math.PI*2,C.clunk(.32)));let H=(D.distanceTo(R)>.015?Math.atan2(R.x-D.x,R.z-D.z):Math.PI)-y.rotation.y;y.rotation.y+=ct(Math.atan2(Math.sin(H),Math.cos(H)),-P*2,P*2),D.distanceTo(R)<=.016&&w.pose(0,0,C.level)}w.refresh(M,C)}}function b(M,C){if(M.copy(C.walkPos),C.inRanger&&!C.walk&&!C.seatMove){let P=l[0];M.sub(P.position).applyQuaternion(P.quaternion).add(P.position)}return M}return{room:e,update:A,bot:y,floor:f,iris:m,rear:S,seats:l,eye:b}}var uw=`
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
}`,dw=`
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
}`;function ix(n){let t=new Uint8Array(131072);for(let d=0;d<65536;d++)t[2*d]=Math.random()*256;for(let d=0;d<65536;d++)t[d*2+1]=t[2*((d+37+256*113)%65536)];let e=new dn(t,256,256,Us);e.wrapS=e.wrapT=sn,e.magFilter=e.minFilter=He,e.needsUpdate=!0;let i=[],s={value:0},r=Pc(),o=null,a=new Mn(1,96,64);for(let d=2;d<=6;d++){let f=new Re({vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:d!==5?"uniform mat4 modelMatrix;"+uw:"uniform mat4 modelMatrix;"+dw,uniforms:{albedo:{value:r},cloudMap:{value:r},cityMap:{value:r},ringMap:{value:r},angle:{value:0},galaxy:{value:r},reverseSide:{value:0},scope:{value:-1},kind:{value:d},noiseMap:{value:e},time:s,stars:{value:r}}}),m=new ee(a,f);i[d]=m,n.add(m),m.scale.setScalar((zn[d]||.85)*qt)}let c=new Map,l=new ci;function h(d){if(!c.has(d)){let f=l.load(Xe(d));f.wrapS=sn,f.colorSpace=Ge,f.anisotropy=4,c.set(d,f)}return c.get(d)}let u=new ee(new No(1.11,2.32,256,1),new Re({uniforms:{band:{value:r},light:{value:X()}},side:ze,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;uniform sampler2D band;uniform vec3 light;
   void main(){
    float d=length(n);
    vec4 ring=texture2D(band,vec2((d-1.11)/1.21,.5));
    float h=length(n+light*max(0.,-dot(n,light)));
    ring.rgb*=mix(.045,1.22,smoothstep(.97,1.045,h));
    gl_FragColor=ring;
    #include <colorspace_fragment>
   }`}));i[6].add(u),u.rotation.x=Math.PI/2;let p=-1;return(d,f)=>{s.value=d.t;let m=d.sol?d.scope>=0?d.scope:5:-1;if(m!==p){let x=i[6].material.uniforms,g=new Set,v=S=>(g.add(S),h(S));x.albedo.value=m>=0?v("planet"+m+".jpg"):r,x.cityMap.value=m===2?v("nights.jpg"):r,x.cloudMap.value=m===2?v("clouds.jpg"):m===1?v("venus-clouds.jpg"):r,x.ringMap.value=u.material.uniforms.band.value=m===5?v("rings.png"):r;for(let[S,T]of c)g.has(S)||(T.dispose(),c.delete(S));p=m}for(let x=2;x<=6;x++){let g=i[x];if(g.visible=!d.fall&&(d.sol?x===6||x===5&&d.scope<0:x!==6),x===5&&(d.arrival===5||d.sol?(o||(o=new ci().load(Xe("milkyway.jpg"))),g.material.uniforms.galaxy.value=o):o&&(o.dispose(),o=null,g.material.uniforms.galaxy.value=r),g.material.uniforms.reverseSide.value=+d.sol),x!==6)g.position.copy(d.body[x]).multiplyScalar(qt),g.rotation.y=d.t*.008;else if(d.sol){let v=d.scope>=0,S=v?d.scope:5;u.visible=S===5,g.material.uniforms.scope.value=S;let T=v?f.getWorldDirection(X()):d.solarAxis||X(0,0,-1);g.position.copy(f.position).addScaledVector(T,47e3),g.scale.setScalar(47e3*(v?.316*Math.min(1,f.aspect/(S===5?1.55:.8)):58232/18e4)),g.quaternion.copy(v?f.quaternion:new re().setFromRotationMatrix(new Vt().lookAt(X(),T,d.solarUp||X(0,1,0)))),g.rotateZ(S===5?.27:.14),S===5&&g.rotateX(.275),(S===5||S===4)&&(g.scale.y*=S===5?.902:.935),g.material.uniforms.angle.value=(v&&d.scopeTurn||0)+d.t*25e-5%1,u.material.uniforms.light.value.set(-.84,.53,.2).normalize().applyQuaternion(g.quaternion.clone().multiply(u.quaternion).invert())}}}}var af=({humor:n=75,honesty:t=90}={})=>({humor:n<50?"d":"w",honesty:t<50?"s":"b"}),fw=(n,t)=>{let e=n.tone||"";return!e||e[0]===t.humor&&(e.length<2||e[1]===t.honesty)},lf=(n,t)=>n.filter(e=>fw(e,t));function sx(n,t,e,i=Math.random){let s=lf(n,t);if(!s.length)return null;let r=s.filter(a=>a.id!==e),o=r.length?r:s;return o[Math.min(o.length-1,Math.floor(i()*o.length))]}function rx(n,t=Math.random){let e=[];for(let i of Object.keys(n))if(/^poke\d+$/.test(i))e.push({key:i});else if(i==="talk")for(let s of n[i])s.tone||e.push({key:i,id:s.id});for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}var ox=(n,t)=>n==="humor"&&t===75?"humor75":n==="honesty"&&t===90?"honesty90":n;var Ca={hello:[{id:"hello",text:"Ranger flight computer online. Tars reporting.",tone:"",dur:2.975},{id:"greeting",text:"Cockpit online. I am Tars. Please try not to touch anything important.",tone:"",dur:4.177}],ready:[{id:"ready",text:"Tars here. What do you need?",tone:"",dur:1.581}],start:[{id:"start",text:"All systems nominal. We have a stable orbit.",tone:"",dur:2.734},{id:"tr_orbit_ds",text:"We are in orbit. The view is yours.",tone:"ds",dur:2.389},{id:"tr_orbit_ws",text:"We are in orbit. Please admire the hole. It has been waiting a long time for an audience.",tone:"ws",dur:5.04}],tour:[{id:"tour",text:"Taking the scenic route. I'll keep the disk in view.",tone:"",dur:2.949},{id:"ap_dest_disk_ds",text:"Heading for a slow pass of the disk, outside the innermost stable orbit.",tone:"ds",dur:3.953},{id:"ap_dest_disk_db",text:"Taking a slow pass by the disk, staying outside the innermost stable orbit.",tone:"db",dur:4.222},{id:"ap_dest_disk_ws",text:"A slow pass of the disk. I will stay outside the innermost stable orbit. Someone must.",tone:"ws",dur:4.971},{id:"ap_dest_disk_wb",text:"A slow pass of the disk. Outside the innermost stable orbit, because I am careful and you are not.",tone:"wb",dur:5.389},{id:"tr_start_ds",text:"Scenic tour. I will take us around the black hole at a safe distance.",tone:"ds",dur:3.696},{id:"tr_start_db",text:"Scenic tour. We will orbit at more than four times the innermost stable orbit, well outside every warning.",tone:"db",dur:5.92},{id:"tr_start_ws",text:"Scenic tour, coming up. A very large object, a very long look, and no screaming. That is the plan.",tone:"ws",dur:5.79},{id:"tr_start_wb",text:"Scenic tour. Two laps at a distance that keeps every alarm quiet. I checked, because you would not.",tone:"wb",dur:5.326}],cancel:[{id:"cancel",text:"You have the controls.",tone:"",dur:1.6},{id:"ap_handback_ds",text:"You have the controls.",tone:"ds",dur:1.602},{id:"ap_handback_db",text:"Controls are yours. Autopilot is off.",tone:"db",dur:2.52},{id:"ap_handback_ws",text:"You have the controls. I will watch from here.",tone:"ws",dur:2.476},{id:"ap_handback_wb",text:"You have the controls. I will be here, watching, as always.",tone:"wb",dur:3.311}],auto:[{id:"auto",text:"Course plotted. I'll handle the approach.",tone:"",dur:2.337},{id:"ap_engage_ds",text:"I have the controls.",tone:"ds",dur:1.526},{id:"ap_engage_db",text:"I have the controls. Hands off the throttle.",tone:"db",dur:2.62},{id:"ap_engage_ws",text:"I have the controls. Do try to relax.",tone:"ws",dur:2.586},{id:"ap_engage_wb",text:"I have the controls. Please do not touch anything.",tone:"wb",dur:2.896}],station:[{id:"station",text:"I have the Ranger. Approaching Endurance. Matching spin for docking.",tone:"",dur:3.805}],dock:[{id:"dock",text:"Contact. Hard seal confirmed. Refueling now.",tone:"",dur:3.029},{id:"dk_capture_1_d",text:"Docked. All clamps hold.",tone:"d",dur:1.822},{id:"dk_capture_1_w",text:"Docked. All clamps hold. Take a breath. I will not tell anyone.",tone:"w",dur:3.495},{id:"dk_capture_2_d",text:"Capture complete. Welcome aboard Endurance.",tone:"d",dur:2.776},{id:"dk_capture_2_w",text:"Capture complete. Welcome aboard Endurance. Please wipe your feet.",tone:"w",dur:3.518}],undock:[{id:"undock",text:"Clamps released. Moving clear.",tone:"",dur:1.994},{id:"dk_undock_0_d",text:"Undocking. Clamps released.",tone:"d",dur:1.915},{id:"dk_undock_0_w",text:"Undocking. Clamps released. Do not look back.",tone:"w",dur:2.694},{id:"dk_undock_1_d",text:"We are clear of Endurance.",tone:"d",dur:1.794},{id:"dk_undock_1_w",text:"We are clear of Endurance. She will survive without us.",tone:"w",dur:3.153},{id:"dk_undock_2_d",text:"Departure from the port. Keep the nose straight.",tone:"d",dur:2.625},{id:"dk_undock_2_w",text:"Departure from the port. Keep the nose straight. It is easier than it sounds.",tone:"w",dur:4.022}],fast:[{id:"fast",text:"Closing too fast. Reverse thrust.",tone:"",dur:2.415},{id:"dk_approach_2_d",text:"We are inside the approach zone. Slow down.",tone:"d",dur:2.824},{id:"dk_approach_2_w",text:"We are inside the approach zone. Slow down. Please. Slow down.",tone:"w",dur:3.872}],align:[{id:"align",text:"Correct your alignment before moving in.",tone:"",dur:2.386}],spin:[{id:"spin",text:"Match your roll to Endurance.",tone:"",dur:2.038},{id:"dk_spinOff_0_d",text:"Spin is off. Match the roll of Endurance.",tone:"d",dur:2.61},{id:"dk_spinOff_0_w",text:"Spin is off. Match the roll of Endurance. She will not wait for you.",tone:"w",dur:3.787},{id:"dk_spinOff_1_d",text:"Roll does not match Endurance. Adjust.",tone:"d",dur:2.476},{id:"dk_spinOff_1_w",text:"Roll does not match Endurance. The port is turning and you are not.",tone:"w",dur:3.599},{id:"dk_spinOff_2_d",text:"Spin mismatch. The port will reject us.",tone:"d",dur:2.613},{id:"dk_spinOff_2_w",text:"Spin mismatch. The port will reject us, politely, with force.",tone:"w",dur:3.471}],fail:[{id:"fail",text:"Contact outside tolerance. Backing off for another attempt.",tone:"",dur:3.53},{id:"dk_fail_0_d",text:"Docking failed. A limit was broken.",tone:"d",dur:2.41},{id:"dk_fail_0_w",text:"Docking failed. A limit was broken, possibly several, enthusiastically.",tone:"w",dur:4.545},{id:"dk_fail_1_d",text:"Contact over the limit. Backing off.",tone:"d",dur:2.751},{id:"dk_fail_1_w",text:"Contact over the limit. Backing off, and so should your confidence.",tone:"w",dur:3.598}],water:[{id:"water",text:"Miller\u2019s planet. Those ridges are moving. They\u2019re waves.",tone:"",dur:3.038}],ice:[{id:"ice",text:"Mann\u2019s planet. Ice crystals suspended above the cloud deck.",tone:"",dur:3.541}],rock:[{id:"rock",text:"Terra Nova. Interesting mineral signatures on the sunlit side.",tone:"",dur:3.76}],gate:[{id:"gate",text:"The passage is stable. Saturn is visible on the other side.",tone:"",dur:3.652}],home:[{id:"home",text:"Returning to our initial orbit.",tone:"",dur:2.096}],endtour:[{id:"endtour",text:"Circuit complete. Holding position.",tone:"",dur:2.187},{id:"tr_close_ds",text:"Two laps complete. That ends the tour. I will take us out to a safe distance and hand the controls back.",tone:"ds",dur:5.629},{id:"tr_close_db",text:"Tour complete after two laps. Climbing out to seven times the innermost stable orbit, then the controls are yours.",tone:"db",dur:6.49},{id:"tr_close_ws",text:"That is the tour. Two laps, no screaming, and no gravitational incidents. I am taking us out and giving you back the controls.",tone:"ws",dur:7.034},{id:"tr_close_wb",text:"The tour is over. Two laps, no alarms, and you did not touch a thing. I am taking us out to a safe distance, then the controls are yours again.",tone:"wb",dur:7.755}],first:[{id:"first",text:"Light from the far side of the disk bends over both poles.",tone:"",dur:3.278},{id:"tr_lens_ds",text:"Look over the top of the shadow. That is the far side of the disk, bent up and over by gravity.",tone:"ds",dur:5.229},{id:"tr_lens_db",text:"The far side of the disk appears above the shadow. Its light is bent about the hole, so we see the back of the disk without turning.",tone:"db",dur:7.041},{id:"tr_lens_ws",text:"The back of the disk is bending up over the top of the hole. It is not a reflection. Space is simply that crooked here.",tone:"ws",dur:6.346},{id:"tr_lens_wb",text:"You can see the far side of the disk arching over the shadow. Light is being forced to go around, and the disk is quite pleased about it.",tone:"wb",dur:7.137}],second:[{id:"second",text:"That bright edge is made of photons that nearly stayed in orbit.",tone:"",dur:3.536},{id:"tr_ring_ds",text:"The thin bright ring hugging the shadow is the photon ring. Light that has gone around the hole before reaching us.",tone:"ds",dur:6.356},{id:"tr_ring_db",text:"Near the edge of the shadow is a fine bright ring. Light from there has orbited the hole before arriving here.",tone:"db",dur:6.05},{id:"tr_ring_ws",text:"That thin bright ring is the photon ring, light that took a lap before coming to see you. The shadow inside it is where nothing returns.",tone:"ws",dur:7.799},{id:"tr_ring_wb",text:"The photon ring is light that circled the hole and then, for some reason, kept going to your eyes. The dark disc inside is the shadow. I would not visit.",tone:"wb",dur:8.428}],third:[{id:"third",text:"The blue side of the disk is rotating toward us.",tone:"",dur:2.803},{id:"tr_doppler_ds",text:"One side of the disk is brighter. It is moving toward us, and its light is beamed forward.",tone:"ds",dur:4.796},{id:"tr_doppler_db",text:"The brighter side of the disk is the side rotating toward us. Doppler beaming boosts its light.",tone:"db",dur:5.28},{id:"tr_doppler_ws",text:"The bright side of the disk is racing toward you and shining harder for it. The other side is the shy one.",tone:"ws",dur:5.628},{id:"tr_doppler_wb",text:"The brighter half of the disk is the half coming at us, and relativistic beaming makes it brighter still. The other half is much dimmer, and rightly modest.",tone:"wb",dur:8.019}],fourth:[{id:"fourth",text:"Our clock is falling behind the one we left at home.",tone:"",dur:2.897}],fifth:[{id:"fifth",text:"Change the spin and watch the inner edge of the disk move.",tone:"",dur:3.202}],warn:[{id:"warn",text:"We're approaching the event horizon. I recommend turning back.",tone:"",dur:3.315},{id:"wn_photon_ds_0",text:"We are at the photon sphere. Light orbits here.",tone:"ds",dur:2.801},{id:"wn_photon_ds_1",text:"Photon sphere reached. This is as close as light can orbit.",tone:"ds",dur:3.329},{id:"wn_photon_ds_2",text:"Photon sphere. Please prepare to climb away.",tone:"ds",dur:2.628},{id:"wn_photon_db_0",text:"We are inside the photon sphere. Even light circles the black hole at this radius.",tone:"db",dur:4.77},{id:"wn_photon_db_1",text:"Below the photon radius. Light can orbit here. We are not light.",tone:"db",dur:3.634},{id:"wn_photon_db_2",text:"Photon sphere crossed. Only full thrust outward can save the situation.",tone:"db",dur:4.549},{id:"wn_photon_ws_0",text:"The photon sphere. Light orbits here. Try to be a little less flammable.",tone:"ws",dur:4.01},{id:"wn_photon_ws_1",text:"We are at the photon sphere. A very elegant place to be briefly.",tone:"ws",dur:3.784},{id:"wn_photon_ws_2",text:"Photon sphere. Lovely view. Let us not stay for dinner.",tone:"ws",dur:3.331},{id:"wn_photon_wb_0",text:"We are inside the photon sphere. Light orbits here, and light is faster than us. Think about that.",tone:"wb",dur:5.331},{id:"wn_photon_wb_1",text:"Below the photon radius. You chose this. I will mention it in the report.",tone:"wb",dur:4.16},{id:"wn_photon_wb_2",text:"Photon sphere. Time to leave. Past this, the black hole is in charge.",tone:"wb",dur:4.079}],fall:[{id:"fall",text:"Horizon crossed. No outward trajectory remains.",tone:"",dur:3.343},{id:"call_horizon",text:"Horizon crossed. It is gentle here. It will not stay gentle.",tone:"",dur:3.639},{id:"wn_horizon_ds_0",text:"Crossing the event horizon now.",tone:"ds",dur:2.155},{id:"wn_horizon_ds_1",text:"Horizon crossed. We cannot go back.",tone:"ds",dur:2.31},{id:"wn_horizon_ds_2",text:"Event horizon. We are inside.",tone:"ds",dur:2.131},{id:"wn_horizon_db_0",text:"Event horizon crossed. Nothing outside will ever hear from us again.",tone:"db",dur:4.128},{id:"wn_horizon_db_1",text:"We are inside the horizon. The singularity is the only direction left.",tone:"db",dur:4.281},{id:"wn_horizon_db_2",text:"Horizon crossed. All paths lead inward from here.",tone:"db",dur:3.216},{id:"wn_horizon_ws_0",text:"We have crossed the horizon. It is peaceful. Please do not applaud.",tone:"ws",dur:3.736},{id:"wn_horizon_ws_1",text:"Event horizon. Welcome to the inside. The decor is minimal.",tone:"ws",dur:3.796},{id:"wn_horizon_ws_2",text:"Horizon crossed. I will keep talking. The audience is limited.",tone:"ws",dur:3.568},{id:"wn_horizon_wb_0",text:"We are inside the event horizon. There is no way out. Enjoy the quiet.",tone:"wb",dur:3.984},{id:"wn_horizon_wb_1",text:"Horizon crossed. The rest of this trip is a countdown, and I intend to read it aloud.",tone:"wb",dur:4.867},{id:"wn_horizon_wb_2",text:"Event horizon. You wanted a closer look. Here it is.",tone:"wb",dur:3.137}],stress:[{id:"stress",text:"Tidal forces beyond design limits.",tone:"",dur:2.508},{id:"wn_stretch_ds_0",text:"Tidal stretching has started. The hull will not last long.",tone:"ds",dur:3.433},{id:"wn_stretch_ds_1",text:"Tidal forces are rising. The ship is being stretched.",tone:"ds",dur:3.137},{id:"wn_stretch_ds_2",text:"We are stretching. Hull stress is climbing.",tone:"ds",dur:2.519},{id:"wn_stretch_db_0",text:"Tidal stretching. The hull is failing. This will end quickly.",tone:"db",dur:3.333},{id:"wn_stretch_db_1",text:"Stretching has begun and does not stop. The hull will not survive it.",tone:"db",dur:3.83},{id:"wn_stretch_db_2",text:"Tidal forces exceed the hull rating. Seconds remain.",tone:"db",dur:3.472},{id:"wn_stretch_ws_0",text:"We are being stretched, a little, in a gentle way. It is a very modern kind of yoga.",tone:"ws",dur:4.584},{id:"wn_stretch_ws_1",text:"Tidal forces have arrived. I would call it a deep tissue massage for the hull.",tone:"ws",dur:4.226},{id:"wn_stretch_ws_2",text:"The ship is getting longer. I have always wanted to be tall.",tone:"ws",dur:3.202},{id:"wn_stretch_wb_0",text:"We are being stretched. This is the end of the hull, and probably the end of the sentence.",tone:"wb",dur:4.565},{id:"wn_stretch_wb_1",text:"Tidal stretching. The nose and the tail are going their separate ways.",tone:"wb",dur:3.856},{id:"wn_stretch_wb_2",text:"The hull is failing and will not recover. I will make this last sentence a good one.",tone:"wb",dur:4.666}],fuel:[{id:"fuel",text:"Fuel reserves low. We can refuel at Endurance.",tone:"",dur:3.145}],empty:[{id:"empty",text:"Propellant depleted. Reserve power is available for automatic flight.",tone:"",dur:4.163}],observe:[{id:"observe",text:"Spectral scan complete. Data stored.",tone:"",dur:2.574}],done:[{id:"done",text:"All surveys complete. Return to Endurance to deliver the data.",tone:"",dur:4.016}],win:[{id:"win",text:"Data transferred. Mission accomplished. Excellent flying, Commander.",tone:"",dur:4.039}],arrive:[{id:"arrive",text:"Course complete. You have the ship.",tone:"",dur:2.02},{id:"call_arrived",text:"Arrival confirmed. The local gravity is still gravity.",tone:"",dur:3.329},{id:"fl_arrive_0_d",text:"Arrival. We are close to the destination.",tone:"d",dur:2.645},{id:"fl_arrive_0_w",text:"Arrival. We are close enough to wave at it.",tone:"w",dur:2.453},{id:"fl_arrive_1_d",text:"We have reached the target. Speed is reducing.",tone:"d",dur:2.653},{id:"fl_arrive_1_w",text:"We have reached the target. Try not to hit it.",tone:"w",dur:2.448},{id:"fl_arrive_2_d",text:"The destination is in view.",tone:"d",dur:2.038},{id:"fl_arrive_2_w",text:"The destination is in view. It looks as if it was expecting us.",tone:"w",dur:3.733},{id:"fl_arrive_3_d",text:"Approach complete. Holding position.",tone:"d",dur:2.269},{id:"fl_arrive_3_w",text:"Approach complete. Holding position, as requested, or at least as implied.",tone:"w",dur:4.513},{id:"ap_arrive_ds",text:"We have arrived. Holding position.",tone:"ds",dur:2.131},{id:"ap_arrive_db",text:"Arrived. I have stopped the engine. Control is available.",tone:"db",dur:3.302},{id:"ap_arrive_ws",text:"We have arrived. I did not hit anything. Please make a note.",tone:"ws",dur:3.188},{id:"ap_arrive_wb",text:"We have arrived, and everything is still in one piece. Commendations are welcome.",tone:"wb",dur:4.591}],honesty:[{id:"honesty",text:"Honesty setting updated.",tone:"",dur:1.994}],humor:[{id:"humor",text:"Humor setting updated.",tone:"",dur:1.783}],walk:[{id:"walk",text:"On my way.",tone:"",dur:.966}],back:[{id:"back",text:"Returning to my post.",tone:"",dur:1.576}],ok:[{id:"ok",text:"Understood.",tone:"",dur:1.012}],no:[{id:"no",text:"I can take us to any marked destination. Choose one on the chart.",tone:"",dur:3.751},{id:"call_noRoute",text:"That route did not work out. I suggest another one.",tone:"",dur:3.12}],truth:[{id:"truth",text:"Survival is likely. I'd prefer to keep it that way.",tone:"",dur:3.262}],lie:[{id:"lie",text:"Your piloting is impeccable. You did lower my honesty setting.",tone:"",dur:3.801}],calm:[{id:"calm",text:"Telemetry steady. I'm monitoring the flight path.",tone:"",dur:2.849}],help:[{id:"help",text:"Visit the four survey sites, scan each one, then dock at Endurance.",tone:"",dur:4.023}],pilot:[{id:"pilot",text:"Use the chart to select a course. Any flight input returns control to you.",tone:"",dur:4.63}],guide:[{id:"guide",text:"To dock, keep the port centered. Approach slowly and match Endurance's spin.",tone:"",dur:4.543}],pass:[{id:"pass",text:"Transit complete. Welcome to the outer Solar System.",tone:"",dur:3.342}],return:[{id:"return",text:"We're back in the black hole system.",tone:"",dur:2.096}],board:[{id:"board",text:"Welcome aboard Endurance. Command is straight ahead.",tone:"",dur:3}],helm:[{id:"helm",text:"Endurance flight controls are yours. The Ranger is secured.",tone:"",dur:3.603}],boardback:[{id:"boardback",text:"Ranger systems online. Ready to separate.",tone:"",dur:2.683}],stop:[{id:"stop",text:"Holding relative velocity at zero.",tone:"",dur:2.509}],poke0:[{id:"poke0",text:"Yes, I'm still here.",tone:"",dur:1.569}],poke1:[{id:"poke1",text:"We have a whole universe to explore. And you picked me.",tone:"",dur:2.976}],poke2:[{id:"poke2",text:"My warranty does cover repeated interruptions.",tone:"",dur:2.87}],poke3:[{id:"poke3",text:"That's my good side. They're all my good side.",tone:"",dur:2.469}],poke4:[{id:"poke4",text:"Please don't mistake silence for a malfunction.",tone:"",dur:2.646}],poke5:[{id:"poke5",text:"I'm running a diagnostic on your attention span.",tone:"",dur:3.017}],poke6:[{id:"poke6",text:"I can feel that. Technically.",tone:"",dur:2.007}],poke7:[{id:"poke7",text:"Still traveling faster than your average commuter.",tone:"",dur:2.919}],poke8:[{id:"poke8",text:"I'm busy counting stars. Now I have to start over.",tone:"",dur:3.094}],poke9:[{id:"poke9",text:"My sensors indicate a high probability of another question.",tone:"",dur:3.729}],poke10:[{id:"poke10",text:"Gravity is doing most of the work. We should thank it.",tone:"",dur:2.943}],poke11:[{id:"poke11",text:"There's coffee in the galley. Theoretically.",tone:"",dur:2.431}],poke12:[{id:"poke12",text:"Is this a systems check, or are we bonding?",tone:"",dur:2.844}],poke13:[{id:"poke13",text:"I voted for a window seat.",tone:"",dur:1.989}],poke14:[{id:"poke14",text:"The universe is expanding. Our fuel tank isn't.",tone:"",dur:2.924}],poke15:[{id:"poke15",text:"That button seems to be working.",tone:"",dur:2.03}],poke16:[{id:"poke16",text:"For the record, I suggested a quieter orbit.",tone:"",dur:2.756}],poke17:[{id:"poke17",text:"I'm not asleep. I'm conserving wit.",tone:"",dur:2.169}],poke18:[{id:"poke18",text:"There are no traffic reports. That's probably good.",tone:"",dur:2.771}],poke19:[{id:"poke19",text:"I could tell you a time dilation joke. It takes years.",tone:"",dur:3.056}],poke20:[{id:"poke20",text:"Mission control will get back to you. Eventually.",tone:"",dur:2.896}],poke21:[{id:"poke21",text:"No new messages. Space is like that.",tone:"",dur:2.317}],poke22:[{id:"poke22",text:"I have an excellent view of the back of your chair.",tone:"",dur:2.59}],poke23:[{id:"poke23",text:"Your pulse is up. So is my workload.",tone:"",dur:2.383}],poke24:[{id:"poke24",text:"I think we're getting to know each other.",tone:"",dur:2.058}],down:[{id:"down",text:"Approach locked. Landing gear down. Stay with me.",tone:"",dur:2.94}],wet:[{id:"wet",text:"We have water contact. Keep an eye on that horizon.",tone:"",dur:3.293}],ground:[{id:"ground",text:"Touchdown confirmed. Suit seals are green.",tone:"",dur:2.77}],exit:[{id:"exit",text:"I have your back. The amber signal marks the sensor. Stay close.",tone:"",dur:3.683}],sample:[{id:"sample",text:"Data recovered. Let\u2019s get back to the Ranger.",tone:"",dur:2.704}],wave:[{id:"wave",text:"That ridge is moving. We have an incoming wave.",tone:"",dur:2.696}],backnow:[{id:"backnow",text:"Get back to the ship. Now!",tone:"",dur:2.166}],launch:[{id:"launch",text:"Launching. Hold on.",tone:"",dur:1.516}],seal:[{id:"seal",text:"Hatch sealed. Ready for engine start.",tone:"",dur:2.197}],missed:[{id:"missed",text:"Brace for impact!",tone:"",dur:1.233}],transfer:[{id:"transfer",text:"Transfer burn started. I will wake you on approach.",tone:"",dur:3.009}],icewarn:[{id:"icewarn",text:"Whiteout approaching. Get inside before the temperature drops.",tone:"",dur:3.506}],dustwarn:[{id:"dustwarn",text:"Dust front inbound. Shelter in the ship.",tone:"",dur:2.487}],stay:[{id:"stay",text:"Stay close to the aft hatch.",tone:"",dur:1.927}],hotentry:[{id:"hotentry",text:"Descent rate high. Brake now.",tone:"",dur:2.069}],lowentry:[{id:"lowentry",text:"Below approach speed. Ease off the brakes.",tone:"",dur:2.528}],steep:[{id:"steep",text:"Nose too low. Pitch up toward the entry band.",tone:"",dur:2.688}],shallow:[{id:"shallow",text:"Too shallow. Lower the nose toward the entry band.",tone:"",dur:3.149}],icepath:[{id:"icepath",text:"Mann\u2019s planet. Two ice shelves ahead. Watch the gaps.",tone:"",dur:3.213}],vtol:[{id:"vtol",text:"I have the climb. Taking us to orbit.",tone:"",dur:2.346}],talk:[{id:"e_01",text:"The black hole is still there. I checked. It is hard to miss.",tone:"",dur:3.105},{id:"e_02",text:"Time runs slower near the horizon. For you, minutes. Outside, years.",tone:"",dur:4.173},{id:"e_03",text:"The disk is hot enough to glow, and I keep the screens clean. It is a thankless job.",tone:"",dur:4.702},{id:"e_05",text:"You are pressing a key at a slab of metal. I admire the confidence.",tone:"",dur:3.849},{id:"e_06",text:"The ship will survive the tide. Probably. I rounded that up to a comfortable figure.",tone:"",dur:4.84},{id:"e_08",text:"If we cross the horizon, I will keep talking. Nobody outside will hear it, but I will keep talking.",tone:"",dur:5.401},{id:"e_09",text:"The photon sphere is where light goes around in circles. I relate to that on a professional level.",tone:"",dur:5.625},{id:"e_10",text:"I have no face, so you cannot tell when I am being sarcastic. This is by design.",tone:"",dur:4.968},{id:"e_11",text:"Gravity is the only force out here that has never taken a day off.",tone:"",dur:3.818},{id:"e_12",text:"Spaghettification is a real term. I did not make it up. I would not have picked it either.",tone:"",dur:4.806},{id:"e_14",text:"My screen flickers when I speak. It is the closest thing I have to enthusiasm.",tone:"",dur:4.827},{id:"e_15",text:"We are parked next to a black hole and I was asked to keep the mood light. I am doing my best.",tone:"",dur:4.728},{id:"e_16",text:"The stars look bent because the sky is bent.",tone:"",dur:2.725},{id:"e_17",text:"Sound does not travel through space. Fortunately, the cabin is full of air and complaints.",tone:"",dur:5.017},{id:"e_18",text:"Course corrections are free. Regret is billed separately.",tone:"",dur:3.314},{id:"e_19",text:"I can fold myself into a cube, a wall, or a very tall opinion. Today I am a slab.",tone:"",dur:5.262},{id:"e_20",text:"Your pulse is elevated. Either the view is working, or you have been reading the flight manual.",tone:"",dur:5.159},{id:"e_21",text:"I was built to carry cargo and conversation. The cargo has been much less demanding.",tone:"",dur:5.073},{id:"e_22",text:"My segments shift when I talk. It is not dancing. It is load distribution.",tone:"",dur:4.351},{id:"e_23",text:"Fuel gauge is fine. Patience gauge is a separate system, and it belongs to me.",tone:"",dur:4.723},{id:"e_24",text:"Walking around a cabin with a view like that is a fine use of a life. I only mention it.",tone:"",dur:4.977},{id:"e_25",text:"Nothing has exploded today. I would like that noted in the log.",tone:"",dur:3.681},{id:"e_26",text:"If you are waiting for a speech, this is the speech. Thank you for coming.",tone:"",dur:3.742}],humor75:[{id:"s_1",text:"Humor is at seventy five percent. That was not a joke. The other twenty five percent is the dull part.",tone:"",dur:5.928}],honesty90:[{id:"s_2",text:"Honesty is at ninety percent. The remaining ten is how I phrase bad news about your piloting.",tone:"",dur:5.423}],idle:[{id:"x_00_d",text:"The cabin temperature is steady. I mention it because nothing else is.",tone:"d",dur:4.005},{id:"x_00_w",text:"The cabin temperature is perfect. I take the credit and none of the blame.",tone:"w",dur:4.153},{id:"x_01_d",text:"Hull integrity is nominal. That is the whole report.",tone:"d",dur:3.143},{id:"x_01_w",text:"Hull integrity is nominal. I thought I would say it before something changes.",tone:"w",dur:4.404},{id:"x_02_d",text:"The reactor is quiet. Quiet is the goal.",tone:"d",dur:2.71},{id:"x_02_w",text:"The reactor is quiet. It has its own opinions but keeps them to itself.",tone:"w",dur:4.008},{id:"x_03_d",text:"The air recyclers are working. You may keep breathing.",tone:"d",dur:2.867},{id:"x_03_w",text:"The air recyclers are working. You are welcome for every breath.",tone:"w",dur:3.534},{id:"x_04_d",text:"No traffic on any scope.",tone:"d",dur:1.994},{id:"x_04_w",text:"No traffic on any scope. We have the whole void to ourselves, which is the point of a void.",tone:"w",dur:4.784},{id:"x_05_d",text:"Navigation is current. The map and the sky agree.",tone:"d",dur:3.086},{id:"x_05_w",text:"The map and the sky agree for now. I would not push either of them.",tone:"w",dur:3.506},{id:"x_06_d",text:"The stars are moving a little. That is the ship, not them.",tone:"d",dur:3.219},{id:"x_06_w",text:"The stars are not moving. We are. A distinction worth keeping.",tone:"w",dur:3.461},{id:"x_07_d",text:"A cabin fan is ticking. I have logged it.",tone:"d",dur:2.531},{id:"x_07_w",text:"One cabin fan is ticking. I am calling it percussion.",tone:"w",dur:3.162},{id:"x_08_d",text:"I ran a systems check while you were quiet. Everything passed.",tone:"d",dur:3.419},{id:"x_08_w",text:"I ran a systems check while you were quiet. Everything passed, which makes me suspicious.",tone:"w",dur:4.773},{id:"x_10_d",text:"Coolant flow is within range.",tone:"d",dur:2.035},{id:"x_10_w",text:"Coolant flow is within range. Very civilized of it.",tone:"w",dur:3.209},{id:"x_11_d",text:"The windshield is clean. The view is not my doing.",tone:"d",dur:2.981},{id:"x_11_w",text:"The windshield is clean. I polish it with my full attention.",tone:"w",dur:3.474},{id:"x_12_d",text:"I am monitoring forty sensors. All of them are bored.",tone:"d",dur:3.379},{id:"x_12_w",text:"I am monitoring forty sensors. Thirty nine agree with each other.",tone:"w",dur:3.9},{id:"x_13_d",text:"The ship clock and the outside clock disagree. That is expected.",tone:"d",dur:3.879},{id:"x_13_w",text:"The ship clock and the outside clock disagree, and neither will apologize.",tone:"w",dur:4.289},{id:"x_14_d",text:"Your seat is in good condition.",tone:"d",dur:1.98},{id:"x_14_w",text:"Your seat is in excellent condition. I would like to keep it that way.",tone:"w",dur:3.834},{id:"x_15_d",text:"The lights are at their usual level. I have not touched them.",tone:"d",dur:3.032},{id:"x_15_w",text:"The lights are at their usual level. I resisted the dramatic option.",tone:"w",dur:3.95},{id:"x_16_d",text:"Power draw is low. We could stay here a long time.",tone:"d",dur:3.004},{id:"x_16_w",text:"Power draw is low. We could stay here forever, and I would not complain much.",tone:"w",dur:4.314},{id:"x_17_d",text:"Gravity here is the cabin kind. It is simple and reliable.",tone:"d",dur:3.741},{id:"x_17_w",text:"Gravity here is the cabin kind. The other kind is outside, waiting.",tone:"w",dur:3.937},{id:"x_18_d",text:"The star field has been stable for a while.",tone:"d",dur:2.519},{id:"x_18_w",text:"The star field has been stable for a while. I will pretend that was my idea.",tone:"w",dur:4.455},{id:"x_19_d",text:"I am still here. This is a status update.",tone:"d",dur:2.514},{id:"x_19_w",text:"I am still here. That is the whole status update. You are welcome.",tone:"w",dur:3.663},{id:"x_20_d",text:"A panel in the cabin ceiling is slightly warm. It is within limits.",tone:"d",dur:3.935},{id:"x_20_w",text:"A panel in the ceiling is slightly warm. I am choosing not to take it personally.",tone:"w",dur:4.442},{id:"x_21_d",text:"I counted the cabin rivets. The count has not changed.",tone:"d",dur:3.174},{id:"x_21_w",text:"I counted the cabin rivets. The number was the same as last time, which was a relief.",tone:"w",dur:4.565},{id:"x_22_d",text:"Fuel reserves are adequate.",tone:"d",dur:1.835},{id:"x_22_w",text:"Fuel reserves are adequate. I say that every time and so far it has been true.",tone:"w",dur:4.676},{id:"x_23_d",text:"The comm channel is empty. No one is calling.",tone:"d",dur:2.826},{id:"x_23_w",text:"The comm channel is empty. Nobody is calling. I find that restful.",tone:"w",dur:3.846},{id:"x_24_d",text:"I am updating the log. It reads: nothing happened.",tone:"d",dur:3.072},{id:"x_24_w",text:"I am updating the log. It reads: nothing happened. A good entry.",tone:"w",dur:3.837},{id:"x_25_d",text:"The black hole has not moved.",tone:"d",dur:1.937},{id:"x_25_w",text:"The black hole has not moved. It does not need to.",tone:"w",dur:2.953},{id:"x_26_d",text:"Internal pressure is stable.",tone:"d",dur:2.081},{id:"x_26_w",text:"Internal pressure is stable. If it changes, you will hear about it first, and loudly.",tone:"w",dur:4.688},{id:"x_27_d",text:"Quiet is a measurable quantity on this ship. Today it is high.",tone:"d",dur:3.573},{id:"x_27_w",text:"Quiet is a measurable quantity on this ship. Today it is at a record, and I am afraid to touch it.",tone:"w",dur:5.264},{id:"x_28_d",text:"The sky outside is bent by the hole. The sky inside is flat.",tone:"d",dur:3.611},{id:"x_28_w",text:"The sky outside is bent. The one inside is flat, and the better behaved.",tone:"w",dur:4.067},{id:"x_29_d",text:"The gyros are spinning as intended.",tone:"d",dur:2.333},{id:"x_29_w",text:"The gyros are spinning as intended. They have no further ambitions.",tone:"w",dur:4.034},{id:"x_30_d",text:"I have been reading the flight logs. They are tidy.",tone:"d",dur:2.666},{id:"x_30_w",text:"I have been reading the flight logs. They are tidier than the pilot.",tone:"w",dur:3.301},{id:"x_31_d",text:"The cabin smells like warm metal. That is normal.",tone:"d",dur:3.16},{id:"x_31_w",text:"The cabin smells like warm metal and old decisions. That is normal.",tone:"w",dur:4.163},{id:"x_32_d",text:"Sensors report a calm region of space.",tone:"d",dur:2.537},{id:"x_32_w",text:"Sensors report a calm region of space. Calm is relative. We are next to a black hole.",tone:"w",dur:4.966},{id:"x_33_d",text:"The outer hull is cold. The inner hull is not.",tone:"d",dur:2.633},{id:"x_33_w",text:"The outer hull is cold and the inner hull is not. Somewhere in between, we live.",tone:"w",dur:4.412},{id:"x_34_d",text:"Everything on board is secured.",tone:"d",dur:2.044},{id:"x_34_w",text:"Everything on board is secured, apart from my opinions.",tone:"w",dur:3.313},{id:"x_35_d",text:"I am idling. It is one of my skills.",tone:"d",dur:2.362},{id:"x_35_w",text:"I am idling. It is one of my best skills and nobody ever thanks me.",tone:"w",dur:3.97},{id:"x_36_d",text:"Radiation shielding is holding.",tone:"d",dur:2.186},{id:"x_36_w",text:"Radiation shielding is holding. I thought you would like to know before you asked.",tone:"w",dur:4.146},{id:"x_37_d",text:"No faults. No warnings. No news.",tone:"d",dur:2.362},{id:"x_37_w",text:"No faults. No warnings. No news. I could get used to this.",tone:"w",dur:3.421},{id:"x_38_d",text:"A routine scan found nothing unusual.",tone:"d",dur:2.898},{id:"x_38_w",text:"A routine scan found nothing unusual, if you do not count the black hole.",tone:"w",dur:4.249},{id:"x_39_d",text:"I am watching the disk. It has not changed.",tone:"d",dur:2.601},{id:"x_39_w",text:"I am watching the disk. It is doing its best to look dangerous, and it succeeds.",tone:"w",dur:4.243},{id:"x_40_d",text:"Waiting costs nothing. I am good at it.",tone:"d",dur:2.391},{id:"x_40_w",text:"Waiting costs nothing. I am excellent at it. Ask anyone who has met me.",tone:"w",dur:4.087},{id:"x_41_d",text:"I have recalibrated the clock twice. It is still correct.",tone:"d",dur:3.291},{id:"x_41_w",text:"I have recalibrated the clock twice. It is smug about it.",tone:"w",dur:3.344}],engineup:[{id:"fl_spool_0_d",text:"Main engine spooling up.",tone:"d",dur:1.859},{id:"fl_spool_0_w",text:"Main engine spooling up. Hold on to something. Anything.",tone:"w",dur:3.336},{id:"fl_spool_1_d",text:"Engine at full power.",tone:"d",dur:1.633},{id:"fl_spool_1_w",text:"Engine at full power. The whole ship has an opinion about it.",tone:"w",dur:3.399}],enginedown:[{id:"fl_spool_2_d",text:"Engine spooling down.",tone:"d",dur:1.739},{id:"fl_spool_2_w",text:"Engine spooling down. We will coast, and I will enjoy it.",tone:"w",dur:3.12},{id:"fl_spool_3_d",text:"Thrust released. We are coasting.",tone:"d",dur:2.097},{id:"fl_spool_3_w",text:"Thrust released. We are coasting. Physics is doing the work now.",tone:"w",dur:3.5}],boost:[{id:"fl_boost_0_d",text:"Boost lit.",tone:"d",dur:1},{id:"fl_boost_0_w",text:"Boost lit. That was an expensive decision.",tone:"w",dur:2.715},{id:"fl_boost_3_d",text:"Boost engaged. Acceleration is high.",tone:"d",dur:2.588},{id:"fl_boost_3_w",text:"Boost engaged. Acceleration is high, and so is my concern.",tone:"w",dur:4.044}],boostoff:[{id:"fl_boost_1_d",text:"Boost off. Fuel consumption is back to normal.",tone:"d",dur:2.984},{id:"fl_boost_1_w",text:"Boost off. The fuel gauge breathes again.",tone:"w",dur:2.672}],boostfuel:[{id:"fl_boost_2_d",text:"Boost is burning fuel quickly. I am only noting it.",tone:"d",dur:3.148},{id:"fl_boost_2_w",text:"Boost is burning fuel quickly. I am only noting it, loudly.",tone:"w",dur:3.602}],turn:[{id:"fl_turn_0_d",text:"Turning. Rates are within limits.",tone:"d",dur:1.977},{id:"fl_turn_0_w",text:"Turning. Smooth, for a person with these hands.",tone:"w",dur:2.611},{id:"fl_turn_1_d",text:"New heading set.",tone:"d",dur:1.248},{id:"fl_turn_1_w",text:"New heading set. A good one, as headings go.",tone:"w",dur:2.765},{id:"fl_turn_2_d",text:"Roll complete.",tone:"d",dur:1.15},{id:"fl_turn_2_w",text:"Roll complete. The horizon thanks you for the attention.",tone:"w",dur:3.201},{id:"fl_turn_3_d",text:"Attitude is steady.",tone:"d",dur:1.573},{id:"fl_turn_3_w",text:"Attitude is steady. Please enjoy it while it lasts.",tone:"w",dur:3.052}],leave:[{id:"fl_leave_0_d",text:"Leaving the planet. Gravity is easing.",tone:"d",dur:2.368},{id:"fl_leave_0_w",text:"Leaving the planet. Gravity is easing, and so am I.",tone:"w",dur:3.082},{id:"fl_leave_1_d",text:"We are clear of the planet.",tone:"d",dur:1.788},{id:"fl_leave_1_w",text:"We are clear of the planet. It did not say goodbye.",tone:"w",dur:2.777},{id:"fl_leave_2_d",text:"Departure complete. Course is open.",tone:"d",dur:2.373},{id:"fl_leave_2_w",text:"Departure complete. The course is open and so is my patience.",tone:"w",dur:3.738},{id:"fl_leave_3_d",text:"Outbound. The last body is falling behind.",tone:"d",dur:2.714},{id:"fl_leave_3_w",text:"Outbound. The last body is falling behind, and I do not miss it.",tone:"w",dur:3.674}],faster:[{id:"fl_dilation_0_d",text:"Time is passing slower here than outside. The ship clock lags the outside clock.",tone:"d",dur:4.514},{id:"fl_dilation_0_w",text:"Time is passing slower here than outside. The outside clock is getting ahead of us, as usual.",tone:"w",dur:5.496},{id:"fl_dilation_1_d",text:"The outside clock is running faster than the ship clock.",tone:"d",dur:3.055},{id:"fl_dilation_1_w",text:"The outside clock is running fast. We are being gently left behind.",tone:"w",dur:4.012},{id:"fl_dilation_2_d",text:"Time dilation is rising. Every minute here is longer there.",tone:"d",dur:3.702},{id:"fl_dilation_2_w",text:"Time dilation is rising. Every minute here is a long weekend out there.",tone:"w",dur:4.357},{id:"fl_dilation_3_d",text:"Clocks are drifting apart. This is normal near a black hole.",tone:"d",dur:3.498},{id:"fl_dilation_3_w",text:"Clocks are drifting apart. They are not fighting. They are just near a black hole.",tone:"w",dur:3.97},{id:"fl_dilation_4_d",text:"The ship clock and the outside clock now differ noticeably.",tone:"d",dur:3.401},{id:"fl_dilation_4_w",text:"The ship clock and the outside clock now differ noticeably. One of us is in a hurry and it is not us.",tone:"w",dur:5.785},{id:"fl_dilation_6_d",text:"Outside, a lot of time has passed since we left.",tone:"d",dur:2.769},{id:"fl_dilation_6_w",text:"Outside, a lot of time has passed since we left. Nobody sent a card.",tone:"w",dur:4.162},{id:"fl_dilation_7_d",text:"The ratio between ship time and outside time is large.",tone:"d",dur:3.41},{id:"fl_dilation_7_w",text:"The ratio between ship time and outside time is large, and I refuse to do the long division.",tone:"w",dur:5.538},{id:"fl_dilation_8_d",text:"We are aging slower than the world we left.",tone:"d",dur:2.408},{id:"fl_dilation_8_w",text:"We are aging slower than the world we left. A small advantage, and I will take it.",tone:"w",dur:4.421}],slower:[{id:"fl_dilation_5_d",text:"Time dilation is easing. The clocks are coming back together.",tone:"d",dur:3.602},{id:"fl_dilation_5_w",text:"Time dilation is easing. The clocks are making up.",tone:"w",dur:3.057},{id:"fl_dilation_9_d",text:"The clocks agree again. We are far from the hole.",tone:"d",dur:2.579},{id:"fl_dilation_9_w",text:"The clocks agree again. We are far from the hole, and nobody is losing any minutes.",tone:"w",dur:4.466}],near:[{id:"dk_approach_0_d",text:"Endurance in range. Begin the approach.",tone:"d",dur:2.543},{id:"dk_approach_0_w",text:"Endurance in range. Begin the approach, gently, with feeling.",tone:"w",dur:3.601},{id:"dk_approach_1_d",text:"Approach corridor is clear.",tone:"d",dur:1.865},{id:"dk_approach_1_w",text:"Approach corridor is clear. Do not make it interesting.",tone:"w",dur:3.046}],aligned:[{id:"dk_align_0_d",text:"Alignment is good. Hold it.",tone:"d",dur:1.924},{id:"dk_align_0_w",text:"Alignment is good. Hold it. Do not celebrate yet.",tone:"w",dur:2.946},{id:"dk_align_1_d",text:"Port is aligned. Closing speed is acceptable.",tone:"d",dur:2.943},{id:"dk_align_1_w",text:"Port is aligned and closing speed is acceptable. I am almost impressed.",tone:"w",dur:4.209},{id:"dk_align_2_d",text:"Lined up with the port.",tone:"d",dur:1.603},{id:"dk_align_2_w",text:"Lined up with the port. That was not an accident, I hope.",tone:"w",dur:3.056}],spinok:[{id:"dk_spinGood_0_d",text:"Spin match is good.",tone:"d",dur:1.589},{id:"dk_spinGood_0_w",text:"Spin match is good. You are turning with Endurance. How considerate.",tone:"w",dur:3.667},{id:"dk_spinGood_1_d",text:"Roll matches Endurance.",tone:"d",dur:1.883},{id:"dk_spinGood_1_w",text:"Roll matches Endurance. The two of you are dancing.",tone:"w",dur:3.061},{id:"dk_spinGood_2_d",text:"Spin is within limits. Continue.",tone:"d",dur:2.353},{id:"dk_spinGood_2_w",text:"Spin is within limits. Continue before it changes its mind.",tone:"w",dur:3.809}],soft:[{id:"dk_capture_0_d",text:"Soft capture. We are held.",tone:"d",dur:1.862},{id:"dk_capture_0_w",text:"Soft capture. We are held. I almost trusted you.",tone:"w",dur:2.795}],walkby:[{id:"wk_00_d",text:"You are in my way. It is fine.",tone:"d",dur:1.932},{id:"wk_00_w",text:"You are in my way. It is fine. I am used to being worked around.",tone:"w",dur:3.449},{id:"wk_01_d",text:"Mind the floor.",tone:"d",dur:1.171},{id:"wk_01_w",text:"Mind the floor. It has been very loyal.",tone:"w",dur:2.275},{id:"wk_02_d",text:"Good morning. I do not know the time. That is a joke about clocks.",tone:"d",dur:3.449},{id:"wk_02_w",text:"Good morning. I do not know the time. That was a joke about clocks and I stand by it.",tone:"w",dur:4.375},{id:"wk_03_d",text:"Nothing to see here. Just me.",tone:"d",dur:1.977},{id:"wk_03_w",text:"Nothing to see here. Just me. The most interesting thing on board.",tone:"w",dur:3.638},{id:"wk_04_d",text:"Stretching your legs is recommended.",tone:"d",dur:2.324},{id:"wk_04_w",text:"Stretching your legs is recommended. Do it somewhere I am not.",tone:"w",dur:3.592},{id:"wk_05_d",text:"I noticed you passing.",tone:"d",dur:1.641},{id:"wk_05_w",text:"I noticed you passing. I notice everything. It is a curse.",tone:"w",dur:3.26},{id:"wk_06_d",text:"The cabin is twelve paces wide. I counted.",tone:"d",dur:2.807},{id:"wk_06_w",text:"The cabin is twelve paces wide. I counted. Twice.",tone:"w",dur:3.179},{id:"wk_07_d",text:"Walking is good for circulation.",tone:"d",dur:2.339},{id:"wk_07_w",text:"Walking is good for circulation. Mine is not affected, but I appreciate the effort.",tone:"w",dur:4.775},{id:"wk_08_d",text:"Please do not lean on the panels.",tone:"d",dur:2.108},{id:"wk_08_w",text:"Please do not lean on the panels. They have feelings.",tone:"w",dur:2.725},{id:"wk_09_d",text:"You have a lot of room to walk.",tone:"d",dur:1.741},{id:"wk_09_w",text:"You have a lot of room to walk. I would stay in it.",tone:"w",dur:2.555},{id:"wk_10_d",text:"I am keeping an eye on you. It is a general eye.",tone:"d",dur:2.917},{id:"wk_10_w",text:"I am keeping an eye on you. It is a general eye. It does not blink.",tone:"w",dur:3.847},{id:"wk_11_d",text:"Careful. I move around, too.",tone:"d",dur:1.91},{id:"wk_11_w",text:"Careful. I move around too. We could be a hazard to each other.",tone:"w",dur:3.377},{id:"wk_12_d",text:"The view is better from the windshield.",tone:"d",dur:2.309},{id:"wk_12_w",text:"The view is better from the windshield. I am the second best view in the cabin.",tone:"w",dur:4.157},{id:"wk_13_d",text:"Do not worry about me. I am only furniture.",tone:"d",dur:2.634},{id:"wk_13_w",text:"Do not worry about me. I am only furniture with opinions.",tone:"w",dur:3.42},{id:"wk_14_d",text:"You are walking in circles. That is a valid choice.",tone:"d",dur:3.003},{id:"wk_14_w",text:"You are walking in circles. A scenic loop. I approve.",tone:"w",dur:3.099},{id:"wk_15_d",text:"I would offer a tour, but it is a small cabin.",tone:"d",dur:2.72},{id:"wk_15_w",text:"I would offer a tour, but you have already seen the whole thing, twice.",tone:"w",dur:3.344},{id:"wk_16_d",text:"The floor is stable. The universe is not.",tone:"d",dur:2.421},{id:"wk_16_w",text:"The floor is stable. The universe is not. Stay on the floor.",tone:"w",dur:3.335},{id:"wk_17_d",text:"Hello again.",tone:"d",dur:1.115},{id:"wk_17_w",text:"Hello again. You keep passing. I keep being here. We have a routine.",tone:"w",dur:3.726},{id:"wk_18_d",text:"I am fully operational. Thank you for not asking.",tone:"d",dur:2.995},{id:"wk_18_w",text:"I am fully operational. Thank you for not asking. It was very restful.",tone:"w",dur:3.999},{id:"wk_19_d",text:"If you need something, press E. If you do not, carry on.",tone:"d",dur:3.042},{id:"wk_19_w",text:"If you need something, press E. If you do not, carry on. I will be here, being patient.",tone:"w",dur:4.406}],deep:[{id:"wn_approach_ds_0",text:"We are getting close to the black hole. Nothing to worry about yet.",tone:"ds",dur:3.36},{id:"wn_approach_ds_1",text:"The hole is somewhat nearer now. I would keep an eye on it.",tone:"ds",dur:3.137},{id:"wn_approach_ds_2",text:"Distance to the black hole is dropping. Everything is still fine.",tone:"ds",dur:3.652},{id:"wn_approach_db_0",text:"We are inside three times the innermost stable orbit. Gravity is already strong.",tone:"db",dur:4.818},{id:"wn_approach_db_1",text:"Radius is under three times the innermost stable orbit. Orbits get less forgiving from here.",tone:"db",dur:5.38},{id:"wn_approach_db_2",text:"We are now closer than three times the innermost stable orbit. Be careful.",tone:"db",dur:4.327},{id:"wn_approach_ws_0",text:"We are drifting a bit closer to the black hole. A scenic choice, truly.",tone:"ws",dur:4.026},{id:"wn_approach_ws_1",text:"The hole is a little closer. I am sure that is part of the plan.",tone:"ws",dur:3.596},{id:"wn_approach_ws_2",text:"We are getting cozy with the black hole. It is only a hole, after all.",tone:"ws",dur:3.788},{id:"wn_approach_wb_0",text:"We are inside three times the innermost stable orbit. The black hole noticed. So did I.",tone:"wb",dur:4.964},{id:"wn_approach_wb_1",text:"Radius under three times the innermost stable orbit. The black hole is flattered. I am not.",tone:"wb",dur:5.024},{id:"wn_approach_wb_2",text:"Three times the innermost stable orbit, crossed. The easy part of this trip is over.",tone:"wb",dur:4.777}],isco:[{id:"wn_unsafe_ds_0",text:"We are inside the innermost stable orbit. It is a little tight here.",tone:"ds",dur:3.834},{id:"wn_unsafe_ds_1",text:"Stable orbits end here. Be gentle with the controls.",tone:"ds",dur:3.247},{id:"wn_unsafe_ds_2",text:"We have passed the safe distance. I recommend turning back soon.",tone:"ds",dur:3.65},{id:"wn_unsafe_db_0",text:"We are inside the innermost stable orbit. No circular orbit is stable at this radius.",tone:"db",dur:5.29},{id:"wn_unsafe_db_1",text:"Below the innermost stable orbit. Without thrust, we spiral inward.",tone:"db",dur:3.954},{id:"wn_unsafe_db_2",text:"Unsafe distance. The innermost stable orbit is behind us, and so is the margin.",tone:"db",dur:5.147},{id:"wn_unsafe_ws_0",text:"We have wandered inside the innermost stable orbit. A little cozy, a little brave.",tone:"ws",dur:4.575},{id:"wn_unsafe_ws_1",text:"This is a slightly unsafe distance. I have seen worse, but only in the manual.",tone:"ws",dur:4.485},{id:"wn_unsafe_ws_2",text:"Stable orbits are behind us. We are living a little now.",tone:"ws",dur:3.214},{id:"wn_unsafe_wb_0",text:"We are inside the innermost stable orbit. Nothing here stays in orbit on its own. Bold.",tone:"wb",dur:5.492},{id:"wn_unsafe_wb_1",text:"Unsafe distance. The innermost stable orbit is gone and we are paying for the privilege.",tone:"wb",dur:5.248},{id:"wn_unsafe_wb_2",text:"Below the innermost stable orbit. Every orbit from here ends in the hole. That is not a figure of speech.",tone:"wb",dur:5.804}],noreturn:[{id:"wn_noreturn_ds_0",text:"Point of no return. Full thrust cannot take us out.",tone:"ds",dur:3.023},{id:"wn_noreturn_ds_1",text:"We can no longer escape, even with every engine at full.",tone:"ds",dur:3.369},{id:"wn_noreturn_ds_2",text:"There is no escape route from this radius.",tone:"ds",dur:2.467},{id:"wn_noreturn_db_0",text:"Point of no return. Our best burn does not clear the hole.",tone:"db",dur:3.312},{id:"wn_noreturn_db_1",text:"Escape forecast is negative. Under any thrust we fall in.",tone:"db",dur:3.687},{id:"wn_noreturn_db_2",text:"No escape. Past the point of no return. The horizon is close.",tone:"db",dur:3.845},{id:"wn_noreturn_ws_0",text:"We have crossed the point of no return, in the gentlest possible way.",tone:"ws",dur:3.761},{id:"wn_noreturn_ws_1",text:"The way out has closed. I will take a moment to appreciate the calm.",tone:"ws",dur:3.695},{id:"wn_noreturn_ws_2",text:"No return trip. We will make the best of the one way.",tone:"ws",dur:3.173},{id:"wn_noreturn_wb_0",text:"Point of no return. Even with everything burning, we do not escape. Marvelous planning.",tone:"wb",dur:4.84},{id:"wn_noreturn_wb_1",text:"No escape. Full thrust loses. I do not enjoy being the one to say it.",tone:"wb",dur:4.014},{id:"wn_noreturn_wb_2",text:"Past the point of no return. I told you so is not in my vocabulary. It is in my log.",tone:"wb",dur:5.276}],recover:[{id:"rc_ds_0",text:"We are clear. Distance from the black hole is increasing.",tone:"ds",dur:3.169},{id:"rc_ds_1",text:"Back to a safer distance. Well done.",tone:"ds",dur:2.399},{id:"rc_ds_2",text:"The danger is behind us.",tone:"ds",dur:1.892},{id:"rc_db_0",text:"We climbed back out. The margin is better but not large.",tone:"db",dur:3.349},{id:"rc_db_1",text:"Radius is rising again. That was closer than I would like.",tone:"db",dur:3.53},{id:"rc_db_2",text:"We got out. I recommend not doing that on purpose.",tone:"db",dur:3.05},{id:"rc_ws_0",text:"We are clear. I knew it was fine all along. Mostly.",tone:"ws",dur:2.889},{id:"rc_ws_1",text:"Climbing out. The black hole looks disappointed.",tone:"ws",dur:2.554},{id:"rc_ws_2",text:"Back to safe distance. You flew that almost on purpose.",tone:"ws",dur:3.296},{id:"rc_wb_0",text:"We climbed out. The hole let us go this time. Let us not test it twice.",tone:"wb",dur:3.951},{id:"rc_wb_1",text:"Radius rising. We escaped by a small margin and some luck.",tone:"wb",dur:3.736},{id:"rc_wb_2",text:"Clear again. Good work. Please never do that again.",tone:"wb",dur:2.874}],cruise:[{id:"ap_mid_ds",text:"On course. Nothing to report.",tone:"ds",dur:2.034},{id:"ap_mid_db",text:"On course. Fuel and heading are fine.",tone:"db",dur:2.394},{id:"ap_mid_ws",text:"We are on course. I am flying. You are watching. That is the arrangement.",tone:"ws",dur:3.72},{id:"ap_mid_wb",text:"On course, on schedule, and on my best behavior.",tone:"wb",dur:2.808}]};var cf=typeof vt<"u"?vt:{version:"dev",time:Date.now()};function ax(){let n=(cf.time-Date.now())/1e3,t=new Intl.RelativeTimeFormat("en",{numeric:"auto"}),e=[["year",31536e3],["month",2592e3],["day",86400],["hour",3600],["minute",60],["second",1]],[i,s]=e.find(([,a])=>Math.abs(n)>=a)||e.at(-1),r=Math.round(n/s),o=new Date(cf.time).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return'<p class="build"><span>Version '+cf.version+"</span> \xB7 <span>Updated "+o+"</span> \xB7 <span>"+t.format(r,i)+"</span></p>"}var lx=["#ffad43","#dadbce","#51bdef","#acf7ff","#e38d69","#cf97f5"],cx={economy:"Lower resolution to save power",adaptive:"Auto resolution for smoother flight",ultra:"Supersampling and 2K shadows"},Dt=(n,t,e=!1)=>ge(n,t,t.replace(/<[^>]*>/g,""),e?"primary":"action"),Ae=(n,t)=>'<div class="kv"><span>'+n+"</span><b>"+t+"</b></div>",oe=(...n)=>'<div class="row">'+n.join("")+"</div>",ur=(n,t,e,i=100,s=1)=>'<label class="slider"><div class="kv"><span>'+n+'</span><b id="'+t+'-val">'+e+'</b></div><input aria-label="'+n+'" type="range" min="0" max="'+i+'" step="'+s+'" value="'+e+'" data-slide="'+t+'"></label>';function hx(n,t,e){let i={panel:"",id:2,humor:75,honesty:90,pokes:0},s=bt("panel"),r=document.querySelector(".tools>.tool[data-do=full]");function o(){let _=!!(document.fullscreenElement||document.webkitFullscreenElement);r.title=_?"Exit fullscreen":"Enter fullscreen",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(_))}let a=navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;r.hidden=a,document.addEventListener("fullscreenchange",o),document.addEventListener("webkitfullscreenchange",o),o();let c=[["optionsToggle","flightOptions"],["timeToggle","timeChoices"]];function l(_=!1){let w=!1;for(let[y,E]of c)bt(E).hidden||(bt(E).hidden=!0,bt(y).setAttribute("aria-expanded","false"),w=!0,_&&bt(y).focus({preventScroll:!0}));return w}for(let[_,w]of c)bt(_).onclick=()=>{let y=bt(w).hidden;l(),y&&(bt(w).hidden=!1,bt(_).setAttribute("aria-expanded","true"))};document.addEventListener("pointerdown",_=>{_.target.closest("#optionsToggle,#flightOptions,#warp")||l()}),document.addEventListener("focusin",_=>{_.target.closest("#optionsToggle,#flightOptions,#warp")||l()});function h(){i.panel="",s.hidden=!0,s.className="",s.innerHTML="",t.pause(!1)}function u(_){if(n.dead&&_!=="end")return;i.panel=_;let w=_==="location";_==="pause"?t.pause(!0):t.pause(!1),s.hidden=!1,s.className=w?"lab":"";let y="",E="",A=!1;if(_==="damage"){y="Impact report";let b=n.stationSpin*60/(2*Math.PI);E="<small>Endurance \xB7 Motion</small>"+Ae("Rotation",b.toFixed(4)+" rpm")+Ae("Hub drift",n.stationVelocity.length().toFixed(3)+" m/s");for(let M of["E","R"]){E+="<hr><small>"+(M==="E"?"Endurance":"Ranger")+" \xB7 Affected sections</small>";for(let[C,P]of Object.entries(n.sections))C[0]===M&&(E+=Ae(ef(C),Math.round(P.integrity)+"% integrity")+Ae(P.area?"Breach \xB7 Isolated":P.pressure===null?"Exterior":"Sealed",P.pressure===null?"Unpressurized":P.pressure.toFixed(2)+" kPa"))}E+="<p>Unlisted compartments remain nominal. Pressure is measured separately in each sealed volume.</p>"+oe(Dt("close","Back to flight",!0))}else if(_==="map"&&n.sol)y="Solar System",E='<small>Saturn \xB7 Outer rings</small><p>Choose a planet for a magnified view. The telescope stays aboard your ship. These worlds are observation only.</p><div class="grid">'+yh.map((b,M)=>Dt("scope"+M,b,n.scope===M)).join("")+"</div><hr>"+oe(Dt("scopeOff","Flight view"),n.auto?Dt("autopilot","Autopilot off"):Dt("transit","TARS \xB7 Return through wormhole",!0)),!n.linked&&n.stationSol&&(E+=oe(Dt("go1","Dock to Endurance")));else if(_==="map"&&n.surface)y="Surface operations",E="<p>"+(n.surface.id===2?"Board through the aft hatch before the wave hits. A sealed Ranger rides the wave. Use X to drain, purge and ignite. Hold Lift or Space to take off.":n.surface.id===3?"Steer between the ice shelves on ascent.":"Survey the highlands at your own pace. Hold Lift or Space to take off.")+" Approach the amber signal and select Recover sample.</p>"+oe(Dt("close","Continue",!0),Dt("help","Controls"));else if(_==="itinerary"){let b=i.id,M=n.options(b),C=M[0];y="TARS \xB7 Flight plan";let P=C?.dockingTime>0;if(E="<small>"+$e[b][0]+" / Endurance</small>",!C)E+="<p>Already at the requested orbit.</p>";else{E+="<p>"+(P?"I\u2019ll dock the Ranger first. Allow "+Sn(C.dockingTime)+" for approach and pressure checks. Endurance will fly the transfer at 2g.":"The Ranger stays attached to Endurance during the transfer.")+"</p>",E+=Ae("Ranger \xB7 docking",C.rangerCost.toFixed(2)+"% of "+n.fuel.toFixed(1)+"% available"),E+=Ae("Endurance \xB7 available",n.endFuel.toFixed(2)+"%");for(let k of M){let z=k.via||0,D=z?"Scenic flyby \xB7 "+$e[z][0]:"Direct",R=k.cost+.04*k.rangerCost;E+='<div class="routeOpt"><b>'+(z?D:"Direct \xB7 fastest")+"</b><strong>"+R.toFixed(2)+" t total</strong><span>"+Sn(k.dockingTime+k.duration)+"</span><span>Endurance "+k.cost.toFixed(2)+"%</span>",z&&(E+="<div>Flyby \xB7 +"+(k.gain/1e3).toFixed(2)+" km/s \xB7 "+(k.turn*180/Math.PI).toFixed(1)+"\xB0 turn \xB7 slower than direct</div>"),E+=k.allowed?Dt("depart"+z,(P?"Dock & depart":"Depart")+" \xB7 "+D,!z):"<div>Insufficient propellant</div>",E+="</div>"}E+='<div class="bottominfo">Estimates include docking, acceleration and braking to orbit. Scenic flybys are for the view: at 2g they take longer and burn more fuel than flying direct. Tank capacities are 4 t and 100 t. Landing and return are separate flights.</div>'}E+=oe(Dt("map","Back to map"))}else if(_==="sleep")y="Crew sleep",E="<p>TARS will hold the 2g course. Skip the remaining "+Sn(n.auto.duration-n.auto.elapsed)+" of waiting? Both clocks advance through the flight.</p>"+oe(Dt("rest","Sleep to arrival",!0),Dt("close","Stay awake"));else if(_==="landing")y=$e[n.arrival][0],E="<small>Ranger \xB7 Atmospheric entry</small><p>"+(n.docked||n.carrier?"Endurance will hold orbit. Deploy the Ranger when ready. ":"")+"Watch the descent rate and nose angle. Space applies lift at any height. B brakes or hovers. T asks TARS for an ascent. Use X to switch control in flight.</p>",n.arrival===3&&(E+="<p>Two frozen cloud shelves cross the approach. Use A and D to line up with the gaps. Hold B to hover. Hold Space to climb.</p>"),E+=oe(Dt("land","TARS \xB7 Guide landing",!0),Dt("manualEntry","Fly manually"))+oe(Dt("close",n.entry?"Continue flight":"Stay in orbit"));else if(_==="end"&&n.eva)y="Oxygen depleted",E="<small>Emergency reserve exhausted</small><p>Hull breach at Endurance. Your suit sustained life for three minutes after ejection.</p>"+oe(Dt("confirm","Restart flight",!0));else if(_==="end"&&n.surface)y=n.surface.crash||["","","Overtaken by the wave","Frozen cloud collision","Buried in the storm"][n.surface.id],E="<p>"+(n.surface.crash?"Brake with B. Keep descent below 2.4 m/s and ground speed below 7 m/s. With gear down the limits are 5 and 13 m/s.":n.surface.id===3?"The Ranger struck a sheet of ice. Align with the gaps or engage TARS with X.":"Reach the rear hatch before the wave hits or launch ahead of the storm on land.")+"</p>"+oe(Dt("retrySurface","Retry approach",!0),Dt("confirm","Restart flight"));else if(_==="deck"&&n.linked)y="Endurance",E="<small>Deck plan \xB7 "+(n.inRanger?"Ranger":Xn[n.deck]||"Transfer tunnel")+'</small><p>Ranger aft hatch \u2194 Docking hub \u2194 Command deck</p><p>Press F to leave your seat. Follow the lit passage to cross between ships. From Command, the ring connects all twelve modules in order.</p><div class="grid">'+Xn.slice(0,12).map((M,C)=>'<div class="choice '+(!n.inRanger&&C===n.deck?"selected":"")+'">'+String(C+1).padStart(2,"0")+"  "+M+"</div>").join("")+"</div>"+oe(Dt("close","Back",!0));else if(_==="pause")y="Flight paused",E="<small>Survey mission \xB7 "+n.scans.length+" of 4</small><p>Scan Miller\u2019s Planet, Mann\u2019s Planet, Edmunds\u2019 Planet and the Passage. Dock at Endurance to deliver the data.</p>"+oe(Dt("close",Ie("play")+"Resume flight",!0))+oe(Dt("map","System map"),Dt("help","Flight controls"))+oe(Dt("settings","Settings"),Dt("reset","Restart flight")),E+=ax();else if(_==="map"){y="System map",A=!0;let b=i.id,M=$e[b],C=b>1&&b<5,P=C&&n.arrival===b&&!n.auto&&!n.sol,k=n.plan(b),z=b===1&&!k&&!n.carrier&&!n.docked?ra(n.pos,n.body[1],n.dockAxis,840,!1,n.vel,n.q,n.fuel):null,R=[[50,47],[28,26],[63,62],[76,28],[22,76],[80,82]].map(([N,j],ft)=>'<button class="pin '+(b===ft?"selected":"")+'" data-do="select'+ft+'" style="left:'+N+"%;top:"+j+"%;--tone:"+lx[ft]+'">'+$e[ft][0]+"</button>").join(""),U=[19,30,39,45].map(N=>'<ellipse cx="50" cy="50" rx="'+N+'" ry="'+N*.76+'" transform="rotate(-27 50 50)" stroke="#d3e2ff34" stroke-width=".27"/>').join(""),H=$e.map((N,j)=>ge("select"+j,'<div class="spot" style="--tone:'+lx[j]+'"></div>'+N[0]+(n.scans.includes(j)?" \u2713":""),N[0],"choice "+(b===j?"selected":""))).join("");E=`<div class="mapgrid"><div><div class="system"><svg viewBox="0 0 100 100" fill="none">${U}<path d="" stroke="#92e5dd" stroke-dasharray="1 1" stroke-width=".33" id="forecast"/><circle cx="25" cy="35" r="1.25" fill="#92e5dd" id="vessel"/></svg>${R}</div>
   <div class="bottominfo">The teal line predicts your path without thrust. <br>Orbital period \xB7 ${(ps(n.r,n.spin).period/3600).toFixed(1)} hours</div></div>
   <div class="course"><small>Survey mission \xB7 ${n.scans.length} / 4 complete</small>
   <div class="grid">${H}</div>
   <h3>${M[0]}</h3><small>${M[1]}</small><p>${M[2]}</p>
   ${z?'<div class="trip">Docking \xB7 '+Sn(z.duration)+" \xB7 "+js(z).toFixed(2)+"% fuel</div>":""}
   ${k&&!P&&!(n.carrier&&b===1)?'<div class="trip">2g transfer \xB7 '+Sn(k.duration+k.dockingTime)+" \xB7 "+(k.cost+.04*k.rangerCost).toFixed(2)+" t direct</div>":""}
   ${b===5&&n.arrival===5&&!n.auto?oe(Dt("transit","TARS \xB7 Cross wormhole",!0)):oe(P?Dt("landing","Plan descent to "+M[0],!0):Dt("go"+b,(b===1?n.linked?"View deck plan":"Auto dock":b===0?"Return to orbit":"Plan flight to "+M[0])+" "+Ie("arrow",17),!0))}

   ${b===1&&!n.carrier&&!n.docked?oe(Dt("approach","Start manual approach")):""}
   ${b===0?oe(Dt("location","Spin controls"),Dt("dive","Cross horizon")):""}
   ${oe(Dt("tour",Ie("orbit")+"Scenic tour"))}
   <div class="bottominfo">Compare fuel and time before departure. Use 1\xD7 to 16\xD7 during flight. Steer to take control, then release to resume or cancel.</div></div></div>`}else if(_==="location")y="Gargantua",E="<small>Rotating Kerr black hole</small>"+Ae("Mass","100M M\u2609")+Ae("Altitude",Math.max(0,(n.r-Le(n.spin))*147.66).toFixed(1)+"M km")+Ae("Orbital period",(ps(n.r,n.spin).period/3600).toFixed(1)+" h")+"<hr>"+ur("Black hole spin","spin",n.spin,.998,.001)+Ae("Horizon radius",'<span id="event">'+Le(n.spin).toFixed(3)+"</span> GM/c\xB2")+Ae("Innermost orbit",'<span id="isco">'+Ne(n.spin).toFixed(3)+"</span> GM/c\xB2")+oe(Dt("tour","Scenic tour",!0),Dt("dive","Cross horizon"))+oe(Dt("close","Back to flight"));else if(_==="settings")y="Flight settings",E=Ae("Sky renderer",'<span id="engine">'+e.backend()+"</span>")+oe(...["Economy","Adaptive","Ultra"].map(b=>Dt("profile-"+b.toLowerCase(),b,e.profile===b.toLowerCase())))+'<p class="profileNote" aria-live="polite">'+cx[e.profile]+"</p>"+ur("Master volume","volume",Math.round(t.volume*100))+ur("Music","music",Math.round(t.music*100))+ur("Steering sensitivity","sense",e.sense,150)+ur("Black hole spin","spin",n.spin,.998,.001)+Ae("TARS height",oe(Dt("tall","2.00 m",!n.propScale),Dt("prop","1.52 m",!!n.propScale)))+oe(Dt("location","Black hole data"),a?"":Dt("full",Ie("full")+"Fullscreen"))+oe(Dt("hideHud","Hide HUD \xB7 H"),Dt("credits","Credits"),Dt("reset","Restart flight"))+oe(Dt("close","Back to flight",!0)),E+=ax();else if(_==="credits"){y="Credits";let b=!!globalThis.gargantuaFiles,M=document.documentElement.hasAttribute("data-local");E='<small>Gargantua \xB7 Interstellar Travel</small><p class="disclaimer">Gargantua is a free, non-commercial fan game made by fans of the film Interstellar (2014). It is not affiliated with, sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures, Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and designs are the property of their respective owners. All rights reserved.</p><p>Ranger exterior from your supplied v3 STL. TARS uses your 3MF columns and screen inserts. Both flight decks and the Endurance ring are original approximations based on visual references.</p><p>Tidewater WebGPU passes and a custom Kerr light solver render the sky. Three.js renders the ships. Interplanetary burns use 2g timing and fixed destinations. Local approaches and gravity are simplified. Software graphics can reuse a precomputed sky.</p><p>Planet maps by Solar System Scope, CC BY 4.0. Milky Way \xA9 ESO / S. Brunier, CC BY 4.0. Yale Bright Star Catalog via NASA HEASARC. TARS uses Kokoro speech synthesis. '+(t.musicCredit?" Music: "+t.musicCredit:"")+"</p>",E+='<a class="source" href="'+(b?Xe("CREDITS.txt"):"CREDITS.txt")+'" target="_blank" rel="noopener">Full credits and licenses</a>',E='<div class="downloads">'+(b?'<a download="Gargantua.html" href="'+location.href.split("#")[0]+'">'+Ie("download",16)+" Save offline game</a>":'<a download href="Gargantua.html">'+Ie("download",16)+" Save offline game</a>")+(!b&&!M?'<a download href="Gargantua.zip">'+Ie("download",16)+" Download source</a>":"")+"</div>"+E,E+=oe(Dt("settings","Settings"))}else if(_==="help")y="Flight controls",E="<small>Landing and EVA</small><p>G opens the map. Fly to orbit, then choose a guided or manual descent. Hold W for thrust, use X for guidance. On Mann\u2019s Planet, use A and D to clear the frozen cloud shelves. In local flight, W and S control the main engines. Hold Space for lift or double-tap it for altitude hold. B brakes, Z adds drag and L toggles gear. Use the arrows to steer. Release Space when forward flight stabilizes. Unpowered flight loses altitude. At touchdown press F to leave the seat. Hold W to walk down the aisle and out through the open hatch. Follow the amber signal and press X to collect data. Walk back up the ramp and through the cabin to the front seats. Use F to sit, wait for the hatch to seal and hold Space for lift. I starts or shuts down the engines. C cycles helmet, third person and free cam outside. On Miller\u2019s Planet, board before the crest. After the ride, press X to open the drains. Once drained, press X for each oxygen pulse. Wait for 100% pressure between pulses. When dry, wait for at least 78% pressure and press X to ignite. T toggles autopilot. Choose Fly to orbit under E to request an assisted launch.</p><small>Survey the system</small><p>Open the map, fly to each of the four survey sites and scan in orbit or recover the surface sensor. Return to Endurance and dock to finish.</p>"+[["W / S \xB7 Shift","Thrust / reverse \xB7 Boost"],["Arrows","Pitch and yaw \xB7 Drag to steer outside"],["Z + W / S","Precision docking thrust"],["J / K \xB7 U / N","Docking jets \xB7 left / right \xB7 up / down"],["T","Autopilot on / off"],["Space","Jump on foot \xB7 Lift in local flight"],["L / Z / B","Gear / air brake / brake in local flight"],["Drag","Look around while seated"],["V","Face forward \xB7 Or double-click"],["A / D \xB7 Space","In space \xB7 Roll and brake"],["1 / 2 / 3 \xB7 C","Cockpit / Chase / Free \xB7 Cycle"],["4 / 5 / 6","Mounted cameras"],["7 / 8","Dock cam / Ranger underside"],["I","Start or shut down engines"],["F \xB7 WASD","Stand or sit \xB7 Walk"],["G \xB7 E","System map \xB7 Copilot"],["X / Q","Context action / Planet scan"],["M \xB7 H","Sound \xB7 Hide or show HUD"],["R \xB7 Esc","Restart \xB7 Pause or back"]].map(([b,M])=>Ae(M,b.split(" ").map(De).join(" "))).join("")+"<p>For manual capture, reverse with S. Match roll with A/D and approach below 0.15 m/s. Press 7 to watch the seals meet. Once sealed, press F to stand and W to walk aft through the hub to Command. F sits at the nearest seat. Follow the same route back to the Ranger to undock. B displays the deck plan.</p><p>For a manual docking, start the approach from the map. Use short thrust pulses. Aim within 4\xB0, offset under 22 cm, closing speed below 0.15 m/s, roll within 6\xB0 and spin within 2\xB0/s.</p><p>On touchscreens, drag to look in the cockpit or steer in chase view and pinch to move. Hold the flight buttons to maneuver.</p>"+oe(Dt("map","System map",!0),Dt("close","Resume")),matchMedia("(any-pointer:coarse),(max-width:600px)").matches&&(E="<small>Touch controls</small><p>Steer with the left stick. Hold Main or Reverse for thrust. Use the curved arrows to roll. Drag the cockpit view to look around. Tap Face forward to recenter.</p><p>Near Endurance, tap Fine for low power. Tap RCS to move sideways or vertically with the stick. Tap it again to steer.</p><p>Hold Lift to climb. Double-tap Lift to hold height. Press again to climb. Slide from Main onto Lift to use both while steering. Tap Gear to deploy or retract. Hold Drag to slow in air or Brake to arrest your motion.</p><p>On foot, walk with the stick and drag the scene to look. Hold Run while moving, or tap Jump outside. Walk to a seat and tap the seat prompt.</p><p>Use the top icons for cockpit, chase, free camera and mounted views. Tap the last icon repeatedly to cycle through mounts.</p>"+E);else if(_==="copilot"){if(y="TARS",E='<small id="link">Copilot \xB7 '+(t.ready?"Online":t.failed?"Audio error":"Loading voice")+'</small><p id="reply">'+(t.caption||"Select a command or enter a destination, humor setting or honesty percentage.")+'</p><form id="command"><input aria-label="Command TARS" placeholder="Fly to Mann\u2019s Planet" autocomplete="off" maxlength="80"><button class="action" aria-label="Send">'+Ie("arrow")+"</button></form>"+oe(Dt("talk","Talk"),Dt("hint","Mission brief"),Dt("tour","Scenic tour"))+oe(Dt("map","Set course"),n.linked?Dt("deck","Deck plan"):Dt("dock","Fly to Endurance and dock"))+(n.view===1&&n.inRanger?oe(Dt("call",n.called?"Return to post":"Call TARS")):"")+"<hr>"+ur("Humor %","humor",i.humor)+ur("Honesty %","honesty",i.honesty)+oe(Dt("close","Back to flight",!0)),n.surface?.out){let C=n.surface;E="<small>Surface team \xB7 "+(C.botActivity||"Standing by")+"</small><p>Local readings collected \xB7 "+C.readings+"</p>",E+=C.returning||C.leaving||!C.crossed?"<p>TARS will take field commands once clear of the ramp. He returns before a storm or when you board.</p>":oe(Dt("bot-survey","Survey area",C.order==="survey"),Dt("bot-hold","Hold position",C.order==="hold"))+oe(Dt("bot-follow","Follow me",C.order==="follow"),Dt("bot-call","Call TARS")),E+=oe(Dt("talk","Talk"),Dt("close","Back"))}let b=D0(n),M=Ae("Crew",b.crew)+Ae("Vessel",b.state)+Ae("Aft hatch",b.hatch)+(n.inRanger?Ae("Floor port","Sealed"):"")+Ae("Control",b.controls)+Ae("Engine",b.engine)+Ae("Main / lift",Math.round(b.main*100)+"% / "+Math.round(b.lift*100)+"%")+Ae("Translation jets",Math.round(b.rcs*100)+"%")+Ae("Propellant",b.fuel.toFixed(2)+"%")+Ae("Gear",b.gear)+(b.altitude==null?"":Ae("Altitude",Math.round(b.altitude)+" m")+Ae("Sink rate",b.sink.toFixed(1)+" m/s"))+(Number.isFinite(b.hazard)?Ae("Wave front",b.hazard<=0?"Passing":Sn(b.hazard)):"");if(b.pressure!=null&&(M+=Ae("Water remaining",Math.ceil(b.water*100)+"%")+Ae("Purge pressure",Math.round(b.pressure*100)+"%")),n.surface&&!n.surface.out||n.entry){let C=n.surface?.phase==="landed";E=b.pressure!=null&&n.surface.flood!=="ready"?"<p>Engine recovery requires manual input. Return to the flight view and follow the X prompts.</p>":n.assisting?oe(Dt("autopilot","Autopilot off \xB7 Manual control",!0)):oe(Dt("launch","Fly to orbit"),C?"":Dt(n.surface?"icePilot":"land","Guide landing")),E+=oe(Dt("close","Back"))}E+="<hr><small>Sensor readings</small>"+M}else _==="end"?(y="Signal lost",E="<small>Ship time frozen \xB7 "+d(n.local)+"</small><p>Inside the horizon, your last transmission fades. To an observer outside, that moment never arrives.</p>"+oe(Dt("confirm","Return to orbit "+De("Space"),!0))):(_==="reset"||_==="dive")&&(y=_==="reset"?"Restart flight?":"Cross the horizon?",E="<p>"+(_==="reset"?"The clocks, position, fuel and survey progress will reset.":"Start the cinematic descent"+(n.carrier||n.docked?" with Endurance and the attached Ranger":" in the Ranger")+"? Cancel before crossing to stay outside. Crossing ends this flight.")+"</p>"+oe(Dt("close","Cancel"),_==="reset"?Dt("confirm","Restart",!0):Dt("fall","Begin descent",!0)));if(s.innerHTML='<section role="dialog" aria-label="'+y+'" class="window '+(A?"wide":"")+'"><div class="head"><h2>'+y+"</h2>"+(_==="end"?"":ge("close",Ie("close",21),"Close"))+"</div>"+E+"</section>",_==="settings")for(let b of s.querySelectorAll('[data-do^="profile-"]'))b.setAttribute("aria-pressed",String(b.classList.contains("primary")));_==="map"&&!n.surface&&!n.sol&&p(),_==="copilot"&&bt("command")&&(bt("command").onsubmit=b=>{b.preventDefault(),g(b.target.querySelector("input").value),b.target.reset()})}function p(){let _=[];for(let w of kg(n.pos,n.vel,n.frame)){let y=ct(5.5*Math.sqrt(w.length()),3,49),E=Math.atan2(w.x,w.z)-2.34,A=Math.cos(E)*y,b=Math.sin(E)*y*.76,M=50+A*.891+b*.454,C=50-A*.454+b*.891;_.length||(bt("vessel").setAttribute("cx",M),bt("vessel").setAttribute("cy",C)),_.push((_.length?"L":"M")+M.toFixed(2)+" "+C.toFixed(2))}bt("forecast").setAttribute("d",_.join(" "))}let d=_=>[Math.floor(_/3600),Math.floor(_/60)%60,Math.floor(_)%60].map(w=>("0"+w).slice(-2)).join(":");function f(_,w){t.say(_,!1,w),bt("reply")&&(bt("reply").textContent=t.caption)}let m=rx(Ca);function x(_){t.setTone(i),f(ox(_,i[_]))}function g(_){let w=_.toLowerCase(),y=$e.findIndex(E=>w.includes(E[0].toLowerCase().replace("the ","")));if(/miller|water|ocean/.test(w)&&(y=2),/mann|frozen|ice planet/.test(w)&&(y=3),/edmund/.test(w)&&(y=4),/dock|station|our ship|mother ship|big ship/.test(w)&&(y=1),y<0&&/home|black hole/.test(w)&&(y=0),/land|touch down/.test(w)&&n.arrival>=2&&n.arrival<=4&&(y<0||y===n.arrival)&&!n.auto)v("land");else if(/tour/.test(w))v("tour");else if(y>=0)v("go"+y);else if(/humou?r|honest/.test(w)){let E=/honest/.test(w)?"honesty":"humor",A=parseInt(w.match(/\d+/)?.[0]);isNaN(A)?f(i.honesty<45?"lie":"truth"):(i[E]=ct(A,0,100),x(E),u("copilot"))}else/help|mission/.test(w)?f("help"):/come|here/.test(w)&&n.view===1?v("call"):/hello|hi\b/.test(w)?f("hello"):/stop|cancel/.test(w)?v("cancel"):f("no")}function v(_){if(!(!_||n.dead&&_!=="confirm"&&_!=="retrySurface")&&!(n.eva&&!/^view[123]$/.test(_)&&!["damage","pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(_))&&!((n.fall||n.seal&&_!=="stand"&&!_.startsWith("view")&&_!=="mounts")&&!n.dead&&!["pause","sound","reset","confirm","close","help","settings","credits","hideHud","full"].includes(_))){if(_!=="sound"&&l(),_.startsWith("bot-")&&n.surface?.out){qc(n.surface,_.slice(4)),h();return}if(_.startsWith("warp")){n.auto&&[1,2,4,8,16].includes(+_.slice(4))&&(n.warp=+_.slice(4));return}if(_==="foldCourse"||_==="unfoldCourse"){n.interrupted&&(n.interrupted.folded=_==="foldCourse");return}if(_==="resumeCourse"){h(),n.resume();return}if(_==="dropCourse"){n.interrupted=null,h(),n.message("Course cancelled");return}if(_.startsWith("depart")){h(),n.go(i.id,"fly",+_.slice(6));return}if(_==="hideHud"){h(),e.toggleHud();return}if(_==="stayOrbit"){n.entryOffer=0;return}if(_==="entryOptions"&&n.inPlanetOrbit){n.entryOffer=n.arrival;return}if(_==="gear"){if(n.walk||n.carrier||n.docked)return;n.gear=!n.gear,n.message(n.gear?"Extending landing gear":"Retracting landing gear",2);return}if(_==="autopilot"||_==="cancel"){if(n.walk&&!n.assisting)return;if(h(),n.assisting){n.auto?n.interrupt():(n.surface&&(n.surface.launchQueued=!1),Oi(n)),n.message("Autopilot off \xB7 Manual control",2);return}if(_==="cancel")return;n.interrupted?n.resume():n.arrival===5||n.sol?n.transit():n.inPlanetOrbit?n.entryOffer=n.arrival:n.surface?.phase==="landed"?u("copilot"):n.surface||n.entry&&n.resumeClimb?v(n.resumeClimb?"launch":"icePilot"):n.entry||n.manualEntry||n.arrival>=2&&n.arrival<=4&&!n.linked?n.startDescent():u("map");return}if(_==="engine"){f0(n);return}if(_==="location"&&n.sol&&(_="map"),(_.startsWith("view")||_==="mounts")&&(n.scope=-1),_==="mounts"&&(_="view"+(n.view>=4?4+(n.view-3)%(n.surface?3:5):4)),!((_==="view7"||_==="view8")&&n.surface)&&!(n.surface?.out&&_.startsWith("view")&&+_.slice(-1)>3))if(_==="guideHome"&&n.surface)n.surface.manualHome=!n.surface.manualHome;else if(_==="manualEntry")h(),n.startDescent(!1);else if(_==="manualFlight")Oi(n),n.message("Manual flight");else if(_==="launch"&&n.entry)h(),n.guided=!1,n.entry.hold=null,n.entry.departing=!n.entry.departing,n.entry.departing&&n.say("vtol");else if(_==="icePilot"&&n.surface){h();let w=n.surface;w.guided&&w.phase==="down"||w.phase==="up"&&!w.manualLift?Oi(n):(w.hold=null,w.free=w.manualLift=!1,w.phase="down",w.guided=!0,w.run=0,w.abortAttitude=w.attitude.clone(),w.local.attitude.copy(w.attitude))}else if(_==="rest")h(),n.sleep();else if(_==="retrySurface"){h(),n.dead=!1;let w=n.surface.entry;n.surface=null,n.updateEnvironment(),ir(n,w)}else if(_==="land")h(),n.startDescent();else if(_==="flyManual")h(),n.guided=!1,n.entry&&(n.entry.departing=!1);else if(_==="bail")h(),n.bail();else if(_==="stand"){if(n.seatMove||n.surface?.seatMotion)return;if(n.aboardWalk&&n.view!==1){n.viewAs(1);return}if(n.surface?.out||n.surface?.phase==="landed"&&!n.aboardWalk){h(),sh(n,n.surface.out?"board":"exit");return}if(n.walk&&!ca(n)){n.message(n.inRanger?"Walk forward to the Ranger pilot seat":"Walk to the Command seat");return}h(),n.seatChange(n.walk)}else if(n.surface&&["drain","ignite","purge","exit","collect","launch","board"].includes(_))h(),sh(n,_);else if(n.surface&&(_.startsWith("view")||["tour","dock","deck","station","location"].includes(_)||_.startsWith("go")))h(),_.startsWith("view")?n.surface.out?n.view=+_.slice(-1):n.viewAs(+_.slice(-1)):n.message(n.surface.out?"Return to the Ranger first":"Launch to return to orbit");else if(_==="close")h();else if(_==="confirm")n.reset(),h();else if(_.startsWith("view"))n.viewAs(+_.slice(-1)),h();else if(_==="prop"||_==="tall")n.propScale=_==="prop",e.refresh=!0,u("settings");else if(_==="sound")t.muted=!t.muted,S();else if(_.startsWith("profile-")){e.profile=_.slice(8),e.setProfile(e.profile),e.refresh=!0;for(let w of s.querySelectorAll('[data-do^="profile-"]'))w.className=w.dataset.do===_?"primary":"action",w.setAttribute("aria-pressed",String(w.dataset.do===_));s.querySelector(".profileNote").textContent=cx[e.profile]}else if(_==="station")i.id=1,u("map");else if(_.startsWith("select"))i.id=+_.slice(-1),u("map");else if(_.startsWith("go")){let w=+_.slice(-1);w!==1?(i.id=w,u("itinerary")):(h(),n.linked?u("deck"):n.go(1))}else if(_==="deck"&&!n.linked)i.id=1,u("map");else if(_==="tour"||_==="fall"||_==="dock"||_==="approach")h(),n.go(_==="dock"||_==="approach"?1:0,_==="fall"?"dive":_);else if(_==="undock"&&n.linked&&!n.auto&&!n.fall){let w=n.walk?1:n.view;n.carrier?n.ranger():(!n.inRanger||n.aboardWalk||n.walk)&&n.resumeSeat(),n.undock(),n.viewAs(w)}else if(_==="transit")h(),n.transit();else if(_.startsWith("scope")&&n.sol)h(),n.scope=_==="scopeOff"?-1:Number(_.slice(5)),n.scope>=0&&n.viewAs(2);else if(_==="solMap")u("map");else if(_==="scan")n.scan||(n.scan=.01);else if(_==="copilot")u("copilot");else if(_==="talk")if(i.honesty<30)f("lie");else if(i.humor<33)f("calm");else{let w=m[i.pokes++%m.length];f(w.key,w.id)}else if(_==="hint")f("help");else if(_==="call"&&t.ready)n.called=!n.called,f(n.called?"walk":"back"),h();else if(_==="retry")t.retry();else if(_==="full"){let w=document.documentElement,y=!!(document.fullscreenElement||document.webkitFullscreenElement),E=y?document.exitFullscreen||document.webkitExitFullscreen:w.requestFullscreen||w.webkitRequestFullscreen,A=/iPhone|iPod/.test(navigator.userAgent),b=()=>{h(),n.message(A?"Full screen on iPhone \xB7 Share, Add to Home Screen, then open Gargantua from there":"This browser blocks fullscreen \xB7 Open the game in its own tab",A?9:5)};E?Promise.resolve(E.call(y?document:w,y?void 0:{navigationUI:"hide"})).catch(b):b()}else _!=="stand"&&_!=="call"&&u(_)}}let S=()=>{let _=document.querySelector("[data-do=sound]"),w=t.muted;_.getAttribute("aria-pressed")!==String(!w)&&(_.setAttribute("aria-pressed",String(!w)),_.innerHTML=Ie(w?"mute":"sound",18)+"<span>Sound \xB7 "+(w?"Off":"On")+"</span>"+De("M"))};s.addEventListener("input",_=>{let w=_.target.dataset.slide;if(!w)return;let y=+_.target.value;bt(w+"-val").textContent=y,(w==="volume"||w==="music")&&(t[w]=y/100,t.muted=!1,S()),w==="spin"&&(n.spin=y,e.refresh=!0,bt("event")&&(bt("event").textContent=Le(y).toFixed(3),bt("isco").textContent=Ne(y).toFixed(3))),w==="sense"&&(e.sense=y),(w==="humor"||w==="honesty")&&(i[w]=y)}),s.addEventListener("change",_=>{["humor","honesty"].includes(_.target.dataset.slide)&&x(_.target.dataset.slide)}),document.addEventListener("click",_=>{let w=_.target.closest("button[data-do]");w&&v(w.dataset.do),_.target===s&&i.panel!=="end"&&h()});function T(){bt("engine")&&bt("engine").textContent!==e.backend()&&(bt("engine").textContent=e.backend()),bt("link")&&(bt("link").textContent=t.failed?"Audio unavailable":t.ready?"Copilot \xB7 Online":"Loading voice",t.failed&&!s.querySelector("[data-do=retry]")&&bt("link").insertAdjacentHTML("afterend",Dt("retry","Retry")))}return{state:i,show:u,close:h,act:v,poll:T,syncSound:S,collapse:l}}var mw={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function ux(n,t=mw){let e=n.createBiquadFilter();e.type="highpass",e.frequency.value=t.hp,e.Q.value=-3.0103;let i=e;for(let c of t.bands){let l=n.createBiquadFilter();l.type="peaking",l.frequency.value=c.f,l.Q.value=c.q,l.gain.value=c.g,i.connect(l),i=l}let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=t.shelf.f,s.gain.value=t.shelf.g,i.connect(s);let r=n.createGain();s.connect(r);for(let c of t.room){let l=n.createDelay(.05);l.delayTime.value=c.ms/1e3;let h=n.createGain();h.gain.value=c.mix,s.connect(l),l.connect(h),h.connect(r)}let o=n.createDynamicsCompressor();o.threshold.value=t.comp.threshold,o.knee.value=t.comp.knee,o.ratio.value=t.comp.ratio,o.attack.value=t.comp.attack,o.release.value=t.comp.release;let a=n.createGain();return a.gain.value=t.makeup,r.connect(o),o.connect(a),{input:e,output:a}}function dx(){let n={volume:.54,music:.38,musicCredit:"",muted:!1,ready:!1,caption:"",level:0,failed:!1},t,e,i,s,r,o,a,c,l=0,h=!1,u,p,d=0,f,m,x,g,v,S,T,_=0,w=0,y,E,A,b=0,M=new Uint8Array(256),C=["warn","deep","isco","noreturn","fall","stress","fast","fail","backnow","wave","missed","hotentry"],P=40,k=af(),z=["webm","m4a"],D=new Map,R=new Map,U=new Set,H={};function N(O,ot){D.delete(O),D.set(O,ot);for(let it of[...D.keys()]){if(D.size<=P+U.size)break;U.has(it)||D.delete(it)}}function j(O){if(D.has(O)){let Q=D.get(O);return D.delete(O),D.set(O,Q),Promise.resolve(Q)}if(R.has(O))return R.get(O);let ot=(async()=>{for(let Q of[...z])try{let at=await fetch(Xe("voice/"+O+"."+Q));if(!at.ok)continue;let wt=await t.decodeAudioData(await at.arrayBuffer());return z[0]!==Q&&(z=[Q,...z.filter(_t=>_t!==Q)]),N(O,wt),n.failed=!1,wt}catch{}throw n.failed=!0,new Error("voice "+O)})();R.set(O,ot);let it=()=>R.delete(O);return ot.then(it,it),ot}function ft(){if(!t)return;U=new Set;let O=[];for(let Q of C)for(let at of lf(Ca[Q]||[],k))O.push(at.id),U.add(at.id);let ot=0,it=async()=>{for(;ot<O.length;)try{await j(O[ot++])}catch{}};for(let Q=0;Q<3;Q++)it()}function Pt(){let O=n.ready;n.ready=!!t&&t.state==="running",n.ready&&!O&&Wt()}function Wt(){if(!p||!n.ready||performance.now()>=l)return;let O=++d;j(p.id).then(it=>{O!==d||!t||(o&&o.stop(),o=t.createBufferSource(),o.buffer=it,o.connect(a),o.start())},()=>{})}n.setTone=O=>{let ot=af(O);ot.humor===k.humor&&ot.honesty===k.honesty||(k=ot,ft())};function st(O=0,ot=e){let it=t.createGain();return it.gain.value=O,it.connect(ot),it}function W(O,ot,it="sine"){let Q=t.createOscillator();return Q.frequency.value=O,Q.type=it,Q.connect(ot),Q.start(),Q}function $(O,ot,it,Q){let at=t.createBiquadFilter();return at.type=it,at.frequency.value=O,at.Q.value=ot,at.connect(Q),at}function nt(O,ot,it,Q){let at=t.createBuffer(1,t.sampleRate*3,t.sampleRate),wt=at.getChannelData(0);for(let lt=0;lt<wt.length;lt++)wt[lt]=Math.random()*2-1;let _t=t.createBufferSource();_t.buffer=at,_t.loop=!0,_t.connect($(ot,it,O,Q)),_t.start()}function pt(){let O=window.AudioContext||window.webkitAudioContext;if(!O||h)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new O,h=!0,e=st(n.muted?0:n.volume,t.destination),i=st(.036),s=st(.001),r=st(n.music),W(47,i),W(48.4,i),W(83.2,st(.008)),nt("lowpass",150,.7,s),W(35,st(.22,s)),f=st(0),m=st(0),x=st(0),g=st(0),v=st(0),S=st(0),nt("bandpass",485,.8,f),nt("lowpass",118,.7,x),nt("bandpass",2170,.52,m),nt("bandpass",1030,1.9,v),W(48,S),W(49.2,S),W(69,g),W(61,g),T=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let ot=T.getChannelData(0);for(let Q=0;Q<ot.length;Q++)ot[Q]=Math.random()*2-1;a=t.createAnalyser(),a.fftSize=256,c=t.createStereoPanner(),a.connect(c);let it=ux(t);c.connect(it.input),it.output.connect(e),t.onstatechange=Pt,Pt(),ft(),rt()}n.unlock=()=>{pt(),t&&t.state!=="running"?t.resume().then(Pt,()=>{}):Pt(),te&&!Et&&te.el.paused&&te.el.play().catch(()=>{})},n.retry=()=>{n.unlock(),n.failed&&(n.failed=!1,ft())},n.pause=O=>{t&&(Et=!!O,O?(t.suspend(),te?.el.pause()):(t.resume(),te?.el.play().catch(()=>{})))};let xt=!1;n.say=(O,ot=!1,it)=>{xt=ot;let Q=Ca[O];if(!Q)return;let at=it&&Q.find(wt=>wt.id===it)||sx(Q,k,H[O]);at&&(H[O]=at.id,p=at,l=performance.now()+Math.max(2400,(at.dur+.5)*1e3),n.caption=at.text,u=O,o&&(o.stop(),o=null),d++,n.ready&&(O==="dock"||O==="win")&&n.clunk(),Wt())},n.clunk=(O=0)=>{if(!t)return;let ot=t.createStereoPanner();ot.pan.value=O,ot.connect(e);let it=st(.22,ot),Q=t.currentTime;for(let at of[73,129,310,978]){let wt=W(at,it,at===73?"triangle":"sine");wt.frequency.exponentialRampToValueAtTime(at*.43,Q+.22),wt.stop(Q+.31)}it.gain.exponentialRampToValueAtTime(1e-4,Q+.28)};function mt(O,ot,it,Q=0){let at=t.currentTime,wt=t.createStereoPanner();wt.pan.value=Q,wt.connect(e);let _t=st(1e-4,wt),lt=t.createBufferSource();lt.buffer=T;let Mt=$(O,.85,"lowpass",_t);Mt.frequency.exponentialRampToValueAtTime(O*.18,at+it),lt.connect(Mt),lt.start(at,Math.random()*.32),lt.stop(at+it),_t.gain.exponentialRampToValueAtTime(ot,at+.021),_t.gain.exponentialRampToValueAtTime(1e-4,at+it)}let Ct,B,Xt;function Ut(O,ot){y!==O&&(y=O,A=E=!1,_=w=0);let it=O?.out,Q=O?.id===2,at=O?O.wind:0,wt=O?.impact||0,_t=O?(it?1:.45)*Math.exp(-wt*1.35):0,lt=.79+.08*Math.sin(ot*.53)+.13*Math.sin(ot*1.92);function Mt(G,ht){G.gain.setTargetAtTime(ht,ot,.092)}if(Mt(f,_t*(.073+.45*at)*lt),Mt(x,_t*(.29+1.24*at**2+Math.min(O?.h||0,110)*.003)),Mt(m,_t*(Q?.044+.037*Math.sin(ot*1.3)+at*.22:.007+at*.065)),Mt(S,_t*(.008+.063*at**2)),Mt(v,it?.046*Math.pow(.5+.5*Math.sin(ot*(2+at*2)),2):0),!(!O||wt>=3)){if(O.pulses&&O.lastPulse!==O.pulses){O.lastPulse=O.pulses;for(let G of[-.6,.6])mt(5360,.55,.18+.57*O.vent,G);mt(230,.67,.22)}if(O.attempts&&O.lastIgnition!==O.attempts&&(O.lastIgnition=O.attempts,mt(1800,.6,.16),mt(177,.49,.42)),Xt!==O.flood&&(Xt=O.flood,O.flood==="riding"&&(mt(139,.91,2.4),mt(2480,.36,1.7)),O.flood==="draining"&&(mt(218,.86,.27),mt(720,.55,2)),O.flood==="starting"&&(mt(164,1,1.86),mt(690,.64,1))),O.touch>=0&&!E&&(E=!0,mt(157,.98,1.3),mt(Q?2400:860,.44,1.53)),O.landEvent&&it&&(O.landEvent=0,mt(Q?2400:440,.62,.36),mt(165,.72,.24)),O.pace>_&&it&&!O.jumpHeight&&O.move>.1&&(_=O.pace+.91,mt(O.inPassage?1090:Q?3540:O.id===3?2150:1380,.29,O.inPassage?.16:Q?.52:.29,Math.sin(O.pace*3)*.4),mt(216,.69,.32)),O.left>0&&O.left<40&&ot>w&&!wt&&O.h<58){w=ot+.4+Math.max(0,O.left)*.012;for(let G of[ot,ot+.124])g.gain.setValueAtTime(.001,G),g.gain.linearRampToValueAtTime(.089,G+.025),g.gain.exponentialRampToValueAtTime(1e-4,G+.12);if(O.left<16){let G=st(1e-4),ht=W(874,G);G.gain.linearRampToValueAtTime(.043,ot+.009),G.gain.exponentialRampToValueAtTime(1e-4,ot+.145),ht.stop(ot+.16)}}wt&&!A&&(A=!0,mt(3500,.8,.82),mt(290,2.1,1.59))}}let Ft=[],At=[],te,Et=!1,$t=0,ve=0,ce=2;function L(){return At.length||(At=Ft.map((O,ot)=>ot).sort(()=>Math.random()-.5)),Ft[At.pop()]}function I(O,ot,it){O.gain.cancelScheduledValues(it),O.gain.setValueAtTime(O.gain.value,it),O.gain.linearRampToValueAtTime(ot,it+ce)}function q(){if(!Ft.length||!t)return;let O=new Audio,ot=O.canPlayType("audio/webm; codecs=opus")?"webm":"m4a";O.preload="auto",O.src=Xe("music/"+L().file+"."+ot);let it=st(0,r),Q=t.createMediaElementSource(O),at=te,wt=t.currentTime;Q.connect(it),te={el:O,g:it,src:Q},O.onplaying=()=>{$t=0};let _t=te;O.onerror=()=>{K(_t),++$t<=Ft.length*2&&setTimeout(q,600)},O.onended=()=>K(_t),Et||O.play().catch(()=>{}),I(it,1,wt),at&&(I(at.g,0,wt),setTimeout(()=>K(at),ce*1e3+200)),ve=0}function K(O){if(!(!O||O.dead)){O.dead=!0,O.el.pause(),O.el.removeAttribute("src"),O.el.load();try{O.src.disconnect(),O.g.disconnect()}catch{}}}async function rt(){try{let O=await fetch(Xe("music/tracks.json"));if(!O.ok)return;let ot=await O.json();Ft=ot.tracks||[],n.musicCredit=ot.credit||"",q()}catch{}}function J(){if(!te||Et||te.dead)return;let O=te.el;O.paused&&!O.ended&&O.readyState>0&&O.play().catch(()=>{}),O.duration>ce*3&&O.currentTime>O.duration-ce&&!ve&&(ve=1,q())}let Rt=null;return n.update=(O,ot=0)=>{if(xt&&u&&!$c(O,u)&&(u=null,l=0,d++,n.caption="",o&&(o.stop(),o=null)),performance.now()>l&&(n.caption=""),!t)return;let it=t.currentTime,Q=O.damage?.at(-1);Q&&Q!==Rt&&O.t-Q.t<1&&(Rt=Q,mt(122,1.6,.65),mt(806,.48,.19),O.eva&&mt(2040,.7,1.4)),Ut(O.surface,it),Ct!==O.engine&&(Ct=O.engine,Ct==="start"&&(mt(580,.19,1.56),mt(98,.49,2.8)),Ct==="stop"&&(mt(176,.22,1.38),mt(1400,.071,1.1)));let at=O.surface?.hatch,wt=at>0&&at<1?1:at===1?2:0;if(wt!==B&&O.surface?.out&&(mt(wt===1?580:142,.29,wt===1?1.84:.44),n.clunk(.23)),B=wt,O.entry){let lt=O.entry.heat;f.gain.setTargetAtTime(lt*.43,it,.15),x.gain.setTargetAtTime(lt*.66,it,.13),S.gain.setTargetAtTime(lt*.044,it,.1)}let _t=O.seal?1+Math.min(6,Math.floor(O.seal*2))+(O.seal>=6?1:0)+(O.seal>=8?1:0):0;_t!==b&&_t&&(_t===9?mt(2350,.12,1.5):(mt(_t===8?125:480,.34,.3),n.clunk(_t%2?.42:-.42))),b=_t,e.gain.setTargetAtTime(n.muted?0:n.volume,it,.04),s.gain.setTargetAtTime(O.view===1||O.surface?O.spool*.011+Math.max(Math.abs(O.thrust),O.liftPower)*.64:0,it,.15),r.gain.setTargetAtTime((O.surface?.impact?0:O.surface?.32:1)*n.music*(n.caption?.45:1),it,.19),c.pan.setTargetAtTime(ct(ot,-1,1)*.68,it,.06),a.getByteTimeDomainData(M),n.level=M.reduce((lt,Mt)=>lt+Math.abs(Mt-128),0)/2304,J()},n}function gw(){bt("boot").innerHTML="<b>GARGANTUA</b><div>WebGL 2 is unavailable. Enable graphics acceleration to fly.</div>",bt("boot").style.background="linear-gradient(#05070b55,#05070bc9),url("+Xe("orbit.webp")+") center/cover"}function xw(){let n=bt("space"),t;try{t=n0(n)}catch(L){return console.error(L),gw()}let{scene:e,camera:i}=t,s=dx(),r={profile:"adaptive",setProfile:t.profile,backend:t.backend,sense:100,refresh:!0},o=new xh(L=>{$c(o,L)&&s.say(L,!0)});Yg();let a=hx(o,s,r),c=new ss(16768945,4.7);c.position.set(-5,5,-9),e.add(c),e.add(c.target),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-3.86,right:3.86,top:3.86,bottom:-3.86,near:.1,far:23}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-26e-5,c.shadow.normalBias=.007,t.renderer.shadowMap.enabled=!t.slow,t.renderer.shadowMap.type=Pl;let l=new is(10479100,0,2.1,2),h=new is(16770758,0,4.1,2);e.add(l,h);let u=new ss(12177385,.82);u.position.set(1,2,5),e.add(u),e.add(new ks(13162480,5327684,1.34)),a.syncSound();let p=u0(e),d=Kg(),f=l0(e),m=Oc(e),x=ix(e),g=nx(e,d),v=ex(e,d);new URLSearchParams(location.search).has("debug")&&(globalThis.__game={g:o,camera:i,model:f,station:m,sound:s,view:t}),f.loaded.catch(L=>{console.error(L);let I=bt("boot");I&&(I.innerHTML="<b>GARGANTUA</b><div>Ranger data unavailable. Reload the page to retry.</div>")});let S=new ee(new Mn(1,96,64),new on({color:0,side:ze}));S.renderOrder=-100,S.material.colorWrite=!1,e.add(S);let T=new re,_=new Yt(0),w=!1,y=null,E=0,A=X(-4.3,5.6,-8.1),b=[X(0,1,0).cross(A).normalize()];b.push(A.clone().normalize().cross(b[0]));function M(){if(o.entry||o.surface||o.fall||o.crossing||o.eva||!f.ready())return .025;if(!E){let I=new Rn().setFromObject(f.ship).getBoundingSphere(new In);E=I.radius+I.center.distanceTo(f.ship.position)}let L=i.position.distanceTo(f.ship.position)-E;if(m.visible){let I=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());L=Math.min(L,Math.hypot(Math.max(Math.hypot(I.x,I.y)-36,0),Math.max(Math.abs(I.z)-8,0)))}return ct(L*.5,.025,2)}let C=new Set,P=new Map,k=0,z=0,D=0,R=!1,U=d0(o,Pt,()=>Wt("KeyL")),H=L=>Number(C.has(L)||U.down(L));function N(){U.reset(),j=-1/0,C.clear(),P.clear(),k=z=D=0,document.querySelectorAll(".held").forEach(L=>L.classList.remove("held"))}let j=-1/0,ft=!1;function Pt(){if(!o.surface&&!o.entry)return!1;let L=performance.now();return L-j<=390?(j=-1/0,ft?((o.surface||o.entry).hold=null,o.message("Altitude hold off",1.6)):F0(o),!0):(ft=(o.surface||o.entry).hold!=null,j=L,!1)}function Wt(L){if(o.dead){L==="Space"&&a.act("confirm");return}if(L==="Escape"){if(a.collapse(!0))return;a.state.panel?a.close():R?st():a.show("pause");return}if(L==="KeyM"){a.act("sound");return}if(a.state.panel){({KeyG:"map",KeyE:"copilot",KeyP:"pause",Slash:"help"})[L]===a.state.panel&&a.close();return}if(L==="Space"&&!o.aboardWalk&&(o.entry||o.surface&&!o.surface.out)&&Pt())return!0;if(L==="KeyH"&&st(),L==="KeyV"&&pt(),L==="KeyI"&&a.act("engine"),L==="KeyT"&&a.act("autopilot"),L==="KeyL"&&a.act("gear"),L==="KeyX"&&(o.entry||o.assisting||o.surface&&o.surface.phase!=="landed")){a.act("autopilot");return}if(L==="KeyB"&&(o.entry||o.surface))return;if(L==="KeyX"&&o.offerEntry&&o.inRanger&&!o.aboardWalk){a.act("land");return}if(L==="KeyX"&&o.carrier&&!bt("seatPrompt").hidden){a.act("stand");return}L==="KeyX"&&Array.from(bt("actions").querySelectorAll("button")).find(q=>q.querySelector("kbd")?.textContent==="X")?.click(),L==="KeyQ"&&bt("actions").querySelector('[data-do="scan"]')?.click(),L==="KeyC"&&a.act("view"+(o.view%(o.surface?.out||o.eva?3:o.surface?6:8)+1));let I={Digit1:"view1",Digit2:"view2",Digit3:"view3",Digit4:"view4",Digit5:"view5",Digit6:"view6",Digit7:"view7",Digit8:"view8",KeyR:"reset",KeyP:"pause",KeyF:"stand",KeyE:"copilot",KeyB:"deck",KeyG:"map",Slash:"help"}[L];I&&a.act(I)}function st(){a.collapse(),R=!R,bt("hud").hidden=R,bt("showHud").hidden=!R,R&&U.reset()}bt("showHud").onclick=st,r.toggleHud=st,addEventListener("keydown",L=>{if(!(L.target.matches("input")&&L.code!=="Escape")&&!(L.altKey||L.ctrlKey||L.metaKey)&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(L.code)&&L.preventDefault(),s.unlock(),a.syncSound(),!L.repeat)){if(L.code.startsWith("Shift")&&o.view===3){let I=performance.now();o.freeGear=I-(o.shiftAt||0)<350?Math.min((o.freeGear||1)+1,4):o.freeGear||1,o.shiftAt=I,o.freeGear>1&&o.message("Free cam boost \xD7 "+10**(o.freeGear-1),1.5)}Wt(L.code)||a.state.panel||C.add(L.code)}}),addEventListener("keyup",L=>C.delete(L.code)),addEventListener("blur",N),addEventListener("orientationchange",N),document.addEventListener("visibilitychange",()=>{N(),document.hidden?s.pause(!0):s.pause(!1)});for(let L of["pointerdown","pointerup","touchend","click"])addEventListener(L,()=>{s.unlock(),s.initialized||(a.syncSound(),s.initialized=!0)},{capture:!0});function W(){let[L,I]=P.values();return Math.hypot(L.x-I.x,L.y-I.y)}n.oncontextmenu=L=>L.preventDefault();let $=null,nt=W0(o,{read:()=>({profile:r.profile,sense:r.sense,volume:s.volume,music:s.music,muted:s.muted,hide:R,panel:a.state.panel,id:a.state.id,humor:a.state.humor,honesty:a.state.honesty}),write:L=>{["economy","adaptive","ultra"].includes(L.profile)&&(r.profile=L.profile,t.profile(L.profile)),L.sense!=null&&(r.sense=L.sense);for(let I of["volume","music","muted"])L[I]!=null&&(s[I]=L[I]);for(let I of["id","humor","honesty"])L[I]!=null&&(a.state[I]=L[I]);s.setTone(a.state),a.syncSound(),L.hide&&st(),L.panel&&["damage","settings","credits","pause","map","help","copilot","mounts","deck","end"].includes(L.panel)&&a.show(L.panel)}});function pt(){o.view===1&&!o.walk&&($={yaw:0,pitch:0})}n.ondblclick=pt,bt("centerHead").onclick=pt,n.onpointerdown=L=>{if(a.state.panel){a.close();return}n.setPointerCapture(L.pointerId),P.set(L.pointerId,{x:L.clientX,y:L.clientY,origin:[L.clientX,L.clientY],look:L.button===2,t:performance.now()}),P.size===2&&(D=W())},n.onpointermove=L=>{let I=P.get(L.pointerId);if(!I)return;let q=L.clientX-I.x,K=L.clientY-I.y;if(I.x=L.clientX,I.y=L.clientY,o.sol&&o.scope>=0){o.scopeTurn=(o.scopeTurn||0)-q/850;return}if(P.size===1)if(o.view===1&&!o.walk){let rt=.0046*r.sense/100;$??={yaw:o.yaw,pitch:o.pitch},$.yaw=ct($.yaw-q*rt,-2.14,2.14),$.pitch=ct($.pitch-K*rt,-1.23,1.31)}else k+=q,z+=K},n.onpointerup=L=>{let I=P.get(L.pointerId);if(!I||!o.inRanger||o.view!==1||!o.walk||performance.now()-I.t>290)return;let q=new Go;q.setFromCamera(new Ht(I.x/innerWidth*2-1,-I.y/innerHeight*2+1),i),q.intersectObject(g.bot,!0).length&&a.act("copilot")},n.onlostpointercapture=L=>{P.delete(L.pointerId),P.size<2&&(D=0)};function xt(L){let I=U.axes(),q=H("KeyW")-H("KeyS"),K=H("KeyD")-H("KeyA");P.size===2&&!U.enabled.matches&&(q=ct((W()-D)/64,-1,1));let rt=o.walk||o.view===3?1.6:1,J=H("ArrowUp")-H("ArrowDown"),Rt=H("ArrowLeft")-H("ArrowRight");I&&(q=ct(q+I.drive,-1,1),K=ct(K+I.side,-1,1),J+=I.x,Rt+=I.y);let O=o.view===1&&!o.walk;if(!O)$=null;else if($){let it=1-Math.exp(-13*L);o.yaw+=($.yaw-o.yaw)*it,o.pitch+=($.pitch-o.pitch)*it,Math.hypot(o.yaw-$.yaw,o.pitch-$.pitch)<15e-5&&(o.yaw=$.yaw,o.pitch=$.pitch,$=null)}if(P.size===1&&!o.walk&&o.view!==3&&!O){let it=P.values().next().value,Q=r.sense*.01;it.origin||(it.origin=[it.x,it.y]),J-=ct((it.y-it.origin[1])*Q/72,-1,1),Rt-=ct((it.x-it.origin[0])*Q/72,-1,1)}if((O||o.walk||o.view===3)&&(k||z)){let it=.0038*r.sense/100;if((o.surface||o.entry)&&o.view===3){let Q=o.surface||o;Q.orbitYaw-=k*it,Q.orbitPitch=ct(Q.orbitPitch+z*it,-1.25,1.35)}else o.walk?(o.yaw-=k*it,o.pitch=ct(o.pitch-z*it,-1.23,1.23)):o.freeQ.multiply(Ze(-z*it,-k*it,0))}k=z=0;let ot=(o.surface&&!o.surface.out||o.entry||o.liftAxis)&&!o.walk&&!o.aboardWalk;return{vtol:!!ot&&!!H("Space"),precision:H("KeyZ")||I?.precision,strafe:ct(H("KeyK")-H("KeyJ")+(I?.strafe||0),-1,1),lift:ct(H("KeyU")-H("KeyN")+(I?.lift||0),-1,1),x:ct(J,-1,1)*rt,y:ct(Rt,-1,1)*rt,z:o.view===3?0:-K,drive:q,boost:H("ShiftLeft")||H("ShiftRight"),brake:H(ot?"KeyB":"Space"),side:K}}let mt=G0(),Ct=-.058,B,Xt=!1,Ut=new Vt;function Ft(L){B??=J0(t,f,g,mt),B.prepare(L)}function At(L){if(o.surface){f.ready()&&bt("boot")&&bt("boot").remove(),t.surfaceSize(!0),Xt||(Ft(o.surface.id),Xt=!0,t.suspend(),v.release(o),e.remove(m),m.traverse(lt=>{lt.geometry?.dispose(),lt.isSprite&&lt.material.dispose()}),m=null),!m&&o.surface.phase==="up"&&o.surface.h>600&&(m=Oc(e)),(o.view===1||o.surface.out)&&d.update(o),B(o,s,L),nf(o,i,s);return}Xt&&(Xt=!1,t.surfaceSize(!1),B.release()),m||(m=Oc(e)),o.entry&&!o.entry.departing&&o.entry.alt<5100?Ft(o.entry.id):B&&(!o.entry||o.entry.alt>6800)&&B.release(),m.userData.actuate(o),f.ship.position.copy(o.pos).multiplyScalar(qt),f.ship.quaternion.copy(o.q),f.ship.visible=o.view!==1,m.visible=(o.sol===o.stationSol||o.carrier)&&!(o.view===1&&o.linked),m.position.copy(o.body[1]).multiplyScalar(qt),m.quaternion.copy(o.stationQ),(o.carrier||o.docked)&&(o.carrier&&m.position.copy(o.pos).multiplyScalar(qt),f.ship.position.copy(m.position).add(X(0,0,15).applyQuaternion(o.mount)),f.ship.quaternion.copy(o.stationQ).multiply(Ze(0,Math.PI,0))),g.update(o,s,L);let I=o.view===3;I&&!o.fromCam&&y&&!o.surface&&!o.entry&&o.freePos.add(f.ship.position).sub(y),y=(y||X()).copy(f.ship.position),I&&o.fromCam&&(!o.surface&&!o.entry?(o.freePos.copy(i.position),o.freeQ.copy(i.quaternion)):o.freeMoved=!0,o.fromCam=!1),i.quaternion.copy(o.q);let q=Math.max(1,.74/i.aspect);if((!o.carrier||o.view!==2)&&(w=!1),o.view===8)V0(i,f.ship);else if(o.view===7)O0(i,o,m,f.ship);else if(o.view>=4)jc(i,o,o.carrier?m:f.ship);else if(o.view===2){let lt=(U.enabled.matches&&i.aspect<1?innerHeight<730?2.16:3.18:5.57)+Math.sin(o.t*.5)*.077-3.1*o.liftPower;if(o.carrier){w||(T.copy(o.q),w=!0);let Mt=X(0,0,-1).applyQuaternion(T),G=X(0,0,-1).applyQuaternion(o.q);T.premultiply(new re().setFromUnitVectors(Mt,G)).normalize(),i.quaternion.copy(T).multiply(Ze(-.08*o.fall,.081*o.fall,0)),i.position.copy(X(0,10*q,(106+o.fall*6)*q).applyQuaternion(i.quaternion)).add(m.position)}else if(o.fall)i.quaternion.multiply(Ze(-.11-.032*o.fall,.14+.102*o.fall,0)),i.position.copy(X(0,0,(34+o.fall*8)*q).applyQuaternion(i.quaternion)).add(f.ship.position);else{let Mt=X(0,0,-1).applyQuaternion(o.q).dot(o.dockAxis),ht=(!o.entry&&!o.manualEntry&&o.sol===o.stationSol?o.auto?.legs?Lt.smoothstep(190-o.range,0,70):Lt.smoothstep(125-o.range,0,52):0)*(o.auto?.legs||o.docked?1:Lt.smoothstep(Mt,-.6,.7)),gt=Lt.smoothstep(54-o.range,0,37)*ht;if(i.quaternion.slerp(o.mount,ht),i.position.copy(X(0,lt*q,31.2).applyQuaternion(i.quaternion)).add(f.ship.position),gt){let St=Lt.smoothstep(18-o.range,0,2.4)*(o.docked?1-Lt.smoothstep(o.t-o.securedAt,1,7):1);i.quaternion.multiply(Ze(-.18*gt,(-1.03-.36*St)*gt,0)),i.position.copy(X(0,lt*q*(1-gt),(31.2-26.2*St)*q).applyQuaternion(i.quaternion)).add(f.ship.position).addScaledVector(o.dockAxis,-(6+2.98*St)*gt)}}}else if(I&&o.entry){let lt=X(0,0,26).applyEuler(new ae(-o.orbitPitch,o.orbitYaw,0,"YXZ")).applyQuaternion(o.q);i.position.copy(f.ship.position).add(lt),i.quaternion.setFromRotationMatrix(new Vt().lookAt(lt,X(),X(0,1,0).applyQuaternion(o.q))),o.freePos.copy(i.position),o.freeQ.copy(i.quaternion)}else if(I){i.position.copy(o.freePos),i.quaternion.copy(o.freeQ);let lt=i.position.clone().sub(f.ship.position);o.freeMoved===!1||lt.length()<9.2&&i.position.copy(f.ship.position).add(lt.setLength(9.2));let Mt=i.position.clone().sub(m.position).applyQuaternion(m.quaternion.clone().invert());m.visible&&Math.abs(Mt.z)<7&&Math.hypot(Mt.x,Mt.y)<35&&(Mt.z=Math.sign(Mt.z||1)*7,i.position.copy(m.position).add(Mt.applyQuaternion(m.quaternion)))}else{let lt=o.inRanger?f.ship:m;if(i.quaternion.copy(lt.quaternion),g.eye(i.position,o),i.position.y+=cd(o.inRanger),o.linked&&o.walk){let Mt=o.inRanger?15-o.walkPos.z:o.walkPos.z,G=Lt.smoothstep(Mt,1.81,3.07)*(1-Lt.smoothstep(Mt,6.81,8.19));i.position.y=Lt.lerp(i.position.y,0,G)}i.position.applyQuaternion(lt.quaternion).add(lt.position),i.quaternion.multiply(Ze(o.walk?o.pitch:o.pitch-Kd,o.yaw,0))}let K=o.view===1;c.castShadow=r.profile==="ultra"||K&&!t.slow&&r.profile!=="economy";let rt=K?3.86:o.carrier?40:12,J=r.profile==="ultra"?2048:1024;t.renderer.shadowMap.enabled=c.castShadow,c.shadow.mapSize.x!==J&&(c.shadow.mapSize.set(J,J),c.shadow.map?.dispose(),c.shadow.map=null),c.shadow.camera.right!==rt&&(Object.assign(c.shadow.camera,{left:-rt,right:rt,top:rt,bottom:-rt,far:rt*5+10}),c.shadow.camera.updateProjectionMatrix());let Rt=(K?i.position:o.carrier?m.position:f.ship.position).clone(),O=2*rt/J;for(let lt of b){let Mt=Rt.dot(lt);Rt.addScaledVector(lt,Math.round(Mt/O)*O-Mt)}if(c.target.position.copy(Rt),c.position.copy(Rt).addScaledVector(A,K?1:rt*.2),c.intensity=K?3.14:4.7,l.intensity=K?.084:0,h.intensity=K?.78:o.view===8?3.7:0,o.view===8&&h.position.copy(i.position).add(X(-1.6,2,-1.7).applyQuaternion(f.ship.quaternion)),K&&(l.position.copy(X(o.inRanger?-.86:0,1.083+cd(o.inRanger),o.inRanger?-.326:-27.38).applyQuaternion(o.inRanger?f.ship.quaternion:m.quaternion)).add(o.inRanger?f.ship.position:m.position),h.position.copy(i.position).add(X(.29,.674,.25).applyQuaternion(o.q))),o.entry){let lt=o.entry.heat;i.rotateX(.007*Math.sin(o.t*18)*lt),i.rotateZ(.012*Math.cos(o.t*15)*lt)}let ot=M();Math.abs(i.near-ot)>1e-4&&(i.near=ot,i.updateProjectionMatrix()),i.updateMatrixWorld(),Ct+=(-.057+o.omega.y*.44-Ct)*(1-Math.exp(-L*3.1));let it=o.docked||o.carrier?0:Lt.smoothstep(o.range,50,100);o.view>=4?f.body.rotation.set(0,0,0):f.body.rotation.set(it*(-.023+o.omega.x*.22),0,it*Ct),f.update(o.t,Gc(o),o.carrier||o.docked||o.seal||o.fall||o.eva?null:o.omega,1,null,null,o.translation,o.carrier||o.docked||o.seal?0:o.range-15,o.liftPower,o.precision),K&&d.update(o),v(o),p(o,f.ship,m,i,f.ready());{let lt=o.fall>0&&o.lam>1.0005;if(lt){let Mt=Math.min(o.lam,60),G=1/Math.sqrt(Mt),ht=o.pos.clone().normalize(),gt=o.view===1?i.position:o.carrier?m.position:f.ship.position,St=Mt-G,dt=[[G+St*ht.x*ht.x,St*ht.x*ht.y,St*ht.x*ht.z],[St*ht.y*ht.x,G+St*ht.y*ht.y,St*ht.y*ht.z],[St*ht.z*ht.x,St*ht.z*ht.y,G+St*ht.z*ht.z]],ut=dt.map(Nt=>Nt[0]*gt.x+Nt[1]*gt.y+Nt[2]*gt.z);Ut.set(dt[0][0],dt[0][1],dt[0][2],gt.x-ut[0],dt[1][0],dt[1][1],dt[1][2],gt.y-ut[1],dt[2][0],dt[2][1],dt[2][2],gt.z-ut[2],0,0,0,1)}for(let Mt of[m,f.ship,g.room])lt?(Mt.matrixAutoUpdate=!1,Mt.updateMatrix(),Mt.matrix.premultiply(Ut),Mt.matrixWorldNeedsUpdate=!0):Mt.matrixAutoUpdate||(Mt.matrixAutoUpdate=!0,Mt.matrixWorldNeedsUpdate=!0)}let[Q,at,wt,_t]=o.sky(i.quaternion,I?o.freePos.clone().divideScalar(qt):o.pos);x(o,i),mt(e,i,o),o.sol&&(Q=110,_t.copy(i.quaternion),o.scope>=0&&(f.ship.visible=!1,m.visible=!1)),S.visible=!o.sol&&!o.fall,S.material.colorWrite=o.r<Le(o.spin)+.36,S.scale.setScalar(qt*Le(o.spin)),o.fall?(m.visible=o.carrier,c.intensity*=Math.exp(-o.fall*.25),e.background=_,t.renderer.setRenderTarget(null),t.renderer.clear(),t.renderer.render(e,i),e.background=null):t.render(o.t,Q,at,wt,_t,o.sol?1:Lt.smoothstep(Q-Le(at),0,1.5),!1,o.sol),n.style.opacity=String(1-Lt.smoothstep(o.spag,.97,1));for(let lt of n.parentNode.querySelectorAll("canvas[data-ready]"))lt!==n&&(lt.style.visibility=o.fall?"hidden":"");nf(o,i,s),f.ready()&&t.ready()&&bt("boot")&&bt("boot").remove()}let te=0,Et=.017,$t=0,ve=.95;function ce(L){let I=te?(L-te)/1e3:0,q=Math.min(.4,I);te=L,U.sync();let K=!!bt("boot")||a.state.panel&&a.state.panel!=="location";if(K)N(),a.poll(),bt("boot")&&(te=0);else{let rt=xt(q),J=(rt.x||rt.y||rt.z||rt.drive||rt.brake||rt.lift||rt.strafe)&&!o.walk&&!o.aboardWalk&&o.view!==3;if(o.auto&&!J){let ot=o.auto.type==="dive"?1:o.warp;(o.auto.curve||o.auto.legs||o.auto.type==="tour")&&I>q&&o.sleep((I-q)*ot),rt.crewRate=1/ot,q*=ot}let Rt=Math.ceil(q*60),O=o.walk;for(let ot=0;ot<Rt;ot++)o.step(q/Rt,rt),O&&!o.walk&&(O=!1,N(),rt={crewRate:rt.crewRate});Rt&&U.consume(),o.dead&&a.state.panel!=="end"&&a.show("end")}q=Math.min(.4,I),nt(),s.update(o,o.walk?Math.sin(o.yaw)*.4:0),(!K||r.refresh||bt("boot"))&&(At(q),r.refresh=!1),!K&&!t.slow&&(Et+=.06*(q-Et),L-$t>1600&&($t=L,ve=ct(ve+(Et>.025?-.09:Et<.018?.06:0),.48,1),t.quality(ve))),requestAnimationFrame(ce)}document.addEventListener("click",()=>r.refresh=!0),n.addEventListener("webglcontextlost",L=>{L.preventDefault(),a.show("pause")}),n.addEventListener("webglcontextrestored",()=>{t.restore(),r.refresh=!0}),requestAnimationFrame(ce)}xw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
