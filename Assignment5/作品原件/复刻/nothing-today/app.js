(()=>{var of=0,sh=1,af=2;var Fu=1,Ml=2,vi=3,ri=0,Ke=1,he=2;var Ni=0,ni=1,gn=2,rh=3,oh=4,cf=5,Qi=100,lf=101,hf=102,ah=103,ch=104,uf=200,df=201,ff=202,pf=203,Lc=204,Ic=205,mf=206,gf=207,xf=208,yf=209,_f=210,vf=211,Mf=212,wf=213,Ef=214,bf=0,Sf=1,Tf=2,Oo=3,Af=4,Rf=5,Cf=6,Pf=7,ku=0,Lf=1,If=2,ii=0,Df=1,Uf=2,Nf=3,Hf=4,Of=5,Ff=6;var zu=300,ks=301,zs=302,Er=303,Dc=304,pa=306,Oi=1e3,Wn=1001,Uc=1002,En=1003,lh=1004;var Ja=1005;var cn=1006,kf=1007;var br=1008;var Hi=1009,zf=1010,Bf=1011,wl=1012,Bu=1013,Di=1014,Ui=1015,wi=1016,Gu=1017,Vu=1018,es=1020,Gf=1021,Xn=1023,Vf=1024,Wf=1025,ns=1026,Bs=1027,Xf=1028,Wu=1029,qf=1030,Xu=1031,qu=1033,Ka=33776,Qa=33777,ja=33778,tc=33779,hh=35840,uh=35841,dh=35842,fh=35843,Yu=36196,ph=37492,mh=37496,gh=37808,xh=37809,yh=37810,_h=37811,vh=37812,Mh=37813,wh=37814,Eh=37815,bh=37816,Sh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,ec=36492,Ph=36494,Lh=36495,Yf=36283,Ih=36284,Dh=36285,Uh=36286;var Fo=2300,ko=2301,nc=2302,Nh=2400,Hh=2401,Oh=2402;var $u=3e3,is=3001,$f=3200,Zf=3201,Zu=0,Jf=1,hn="",de="srgb",Ei="srgb-linear",El="display-p3",ma="display-p3-linear",zo="linear",Oe="srgb",Bo="rec709",Go="p3";var fs=7680;var Fh=519,Kf=512,Qf=513,jf=514,Ju=515,tp=516,ep=517,np=518,ip=519,Nc=35044,ls=35048;var kh="300 es",Hc=1035,Mi=2e3,Vo=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,gr=Math.PI/180,Sr=180/Math.PI;function si(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function je(s,t,e){return Math.max(t,Math.min(e,s))}function bl(s,t){return(s%t+t)%t}function sp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function rp(s,t,e){return s!==t?(e-s)/(t-s):0}function xr(s,t,e){return(1-e)*s+e*t}function op(s,t,e,n){return xr(s,t,1-Math.exp(-e*n))}function ap(s,t=1){return t-Math.abs(bl(s,t*2)-t)}function cp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function lp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function up(s,t){return s+Math.random()*(t-s)}function dp(s){return s*(.5-Math.random())}function fp(s){s!==void 0&&(zh=s);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pp(s){return s*gr}function mp(s){return s*Sr}function Oc(s){return(s&s-1)===0&&s!==0}function gp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xp(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*m,a*l);break;case"YXY":s.set(c*m,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Js={DEG2RAD:gr,RAD2DEG:Sr,generateUUID:si,clamp:je,euclideanModulo:bl,mapLinear:sp,inverseLerp:rp,lerp:xr,damp:op,pingpong:ap,smoothstep:cp,smootherstep:lp,randInt:hp,randFloat:up,randFloatSpread:dp,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:Oc,ceilPowerOfTwo:gp,floorPowerOfTwo:Wo,setQuaternionFromProperEuler:xp,normalize:Se,denormalize:ei},Z=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],p=n[8],x=i[0],g=i[3],f=i[6],_=i[1],y=i[4],M=i[7],R=i[2],E=i[5],b=i[8];return r[0]=o*x+a*_+c*R,r[3]=o*g+a*y+c*E,r[6]=o*f+a*M+c*b,r[1]=l*x+h*_+u*R,r[4]=l*g+h*y+u*E,r[7]=l*f+h*M+u*b,r[2]=d*x+m*_+p*R,r[5]=d*g+m*y+p*E,r[8]=d*f+m*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,p=e*u+n*d+i*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ic.makeScale(t,e)),this}rotate(t){return this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ic=new le;function Ku(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yp(){let s=Xo("canvas");return s.style.display="block",s}var Bh={};function yr(s){s in Bh||(Bh[s]=!0,console.warn(s))}var Gh=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),so={[Ei]:{transfer:zo,primaries:Bo,toReference:s=>s,fromReference:s=>s},[de]:{transfer:Oe,primaries:Bo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ma]:{transfer:zo,primaries:Go,toReference:s=>s.applyMatrix3(Vh),fromReference:s=>s.applyMatrix3(Gh)},[El]:{transfer:Oe,primaries:Go,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Vh),fromReference:s=>s.applyMatrix3(Gh).convertLinearToSRGB()}},_p=new Set([Ei,ma]),Te={enabled:!0,_workingColorSpace:Ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!_p.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=so[t].toReference,i=so[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return so[s].primaries},getTransfer:function(s){return s===hn?zo:so[s].transfer}};function Os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=Xo("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Os(e[n]/255)*255):e[n]=Os(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=si(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rc(i[o].image)):r.push(rc(i[o]))}else r=rc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,Hn=class s extends Fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Wn,i=Wn,r=cn,o=br,a=Xn,c=Hi,l=s.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=si(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===is?de:hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===de?is:$u}set encoding(t){yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===is?de:hn}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=zu;Hn.DEFAULT_ANISOTROPY=1;var Re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],p=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(m+1)/2,R=(f+1)/2,E=(h+d)/4,b=(u+x)/4,I=(p+g)/4;return y>M&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=b/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=I/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=b/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(yr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===is?de:hn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Fc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$o=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kc=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],m=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==d||l!==m||h!==p){let g=1-a,f=c*d+l*m+h*p+u*x,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let R=Math.sqrt(y),E=Math.atan2(R,f*_);g=Math.sin(g*E)/R,a=Math.sin(a*E)/R}let M=a*_;if(c=c*g+d*M,l=l*g+m*M,h=h*g+p*M,u=u*g+x*M,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*m-l*d,t[e+1]=c*p+h*d+l*u-a*m,t[e+2]=l*p+h*m+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),m=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u+d*m*p;break;case"YZX":this._x=d*h*u+l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u-d*m*p;break;case"XZY":this._x=d*h*u-l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new T,Wh=new fe,qn=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),oo.subVectors(this.max,or),ms.subVectors(t.a,or),gs.subVectors(t.b,or),xs.subVectors(t.c,or),Ri.subVectors(gs,ms),Ci.subVectors(xs,gs),Yi.subVectors(ms,xs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return!ac(e,ms,gs,xs,oo)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,ms,gs,xs,oo))?!1:(ao.crossVectors(Ri,Ci),e=[ao.x,ao.y,ao.z],ac(e,ms,gs,xs,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new T,new T,new T,new T,new T,new T,new T,new T],Bn=new T,ro=new qn,ms=new T,gs=new T,xs=new T,Ri=new T,Ci=new T,Yi=new T,or=new T,oo=new T,ao=new T,$i=new T;function ac(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);let a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wp=new qn,ar=new T,cc=new T,ki=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(cc)),this.expandByPoint(ar.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new T,lc=new T,co=new T,Pi=new T,hc=new T,lo=new T,uc=new T,Tr=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=Pi.dot(this.direction),c=-Pi.dot(co),l=Pi.lengthSq(),h=Math.abs(1-o*o),u,d,m,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lc).addScaledVector(co,d),m}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,i,r){hc.subVectors(e,t),lo.subVectors(n,t),uc.crossVectors(hc,lo);let o=this.direction.dot(uc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(lo.crossVectors(Pi,lo));if(c<0)return null;let l=a*this.direction.dot(hc.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,m,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,m,p,x,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,m,p,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=p,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,p=l*h,x=l*u;e[0]=d+x*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,p=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-m,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=m*u-p,e[2]=p*u-m,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,bp)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Li.crossVectors(n,Cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Li.crossVectors(n,Cn)),Li.normalize(),ho.crossVectors(Cn,Li),i[0]=Li.x,i[4]=ho.x,i[8]=Cn.x,i[1]=Li.y,i[5]=ho.y,i[9]=Cn.y,i[2]=Li.z,i[6]=ho.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],p=n[2],x=n[6],g=n[10],f=n[14],_=n[3],y=n[7],M=n[11],R=n[15],E=i[0],b=i[4],I=i[8],w=i[12],A=i[1],N=i[5],k=i[9],Y=i[13],D=i[2],H=i[6],W=i[10],tt=i[14],Q=i[3],$=i[7],ot=i[11],rt=i[15];return r[0]=o*E+a*A+c*D+l*Q,r[4]=o*b+a*N+c*H+l*$,r[8]=o*I+a*k+c*W+l*ot,r[12]=o*w+a*Y+c*tt+l*rt,r[1]=h*E+u*A+d*D+m*Q,r[5]=h*b+u*N+d*H+m*$,r[9]=h*I+u*k+d*W+m*ot,r[13]=h*w+u*Y+d*tt+m*rt,r[2]=p*E+x*A+g*D+f*Q,r[6]=p*b+x*N+g*H+f*$,r[10]=p*I+x*k+g*W+f*ot,r[14]=p*w+x*Y+g*tt+f*rt,r[3]=_*E+y*A+M*D+R*Q,r[7]=_*b+y*N+M*H+R*$,r[11]=_*I+y*k+M*W+R*ot,r[15]=_*w+y*Y+M*tt+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],p=t[3],x=t[7],g=t[11],f=t[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*m-n*c*m)+x*(+e*c*m-e*l*d+r*o*d-i*o*m+i*l*h-r*c*h)+g*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+f*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],p=t[12],x=t[13],g=t[14],f=t[15],_=u*g*l-x*d*l+x*c*m-a*g*m-u*c*f+a*d*f,y=p*d*l-h*g*l-p*c*m+o*g*m+h*c*f-o*d*f,M=h*x*l-p*u*l+p*a*m-o*x*m-h*a*f+o*u*f,R=p*u*c-h*x*c-p*a*d+o*x*d+h*a*g-o*u*g,E=e*_+n*y+i*M+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=_*b,t[1]=(x*d*r-u*g*r-x*i*m+n*g*m+u*i*f-n*d*f)*b,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*f+n*c*f)*b,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*m-n*c*m)*b,t[4]=y*b,t[5]=(h*g*r-p*d*r+p*i*m-e*g*m-h*i*f+e*d*f)*b,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*f-e*c*f)*b,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*m+e*c*m)*b,t[8]=M*b,t[9]=(p*u*r-h*x*r-p*n*m+e*x*m+h*n*f-e*u*f)*b,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*f+e*a*f)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*b,t[12]=R*b,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*b,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,p=r*u,x=o*h,g=o*u,f=a*u,_=c*l,y=c*h,M=c*u,R=n.x,E=n.y,b=n.z;return i[0]=(1-(x+f))*R,i[1]=(m+M)*R,i[2]=(p-y)*R,i[3]=0,i[4]=(m-M)*E,i[5]=(1-(d+f))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(p+y)*b,i[9]=(g-_)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ys.set(i[0],i[1],i[2]).length(),o=ys.set(i[4],i[5],i[6]).length(),a=ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Mi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,p;if(a===Mi)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Vo)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Mi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,m=(n+i)*h,p,x;if(a===Mi)p=(o+r)*u,x=-2*u;else if(a===Vo)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new T,Gn=new Dt,Ep=new T(0,0,0),bp=new T(1,1,1),Li=new T,ho=new T,Cn=new T,Xh=new Dt,qh=new fe,Ee=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ee.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,Yh=new T,_s=new fe,xi=new Dt,uo=new T,cr=new T,Tp=new T,Ap=new fe,$h=new T(1,0,0),Zh=new T(0,1,0),Jh=new T(0,0,1),Rp={type:"added"},Cp={type:"removed"},dn=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new T,e=new Ee,n=new fe,i=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new le}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(cr,uo,this.up):xi.lookAt(uo,cr,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(xi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};dn.DEFAULT_UP=new T(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new T,yi=new T,dc=new T,_i=new T,vs=new T,Ms=new T,Kh=new T,fc=new T,pc=new T,mc=new T,fo=!1,ts=class s{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vn.subVectors(t,e),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Vn.subVectors(i,e),yi.subVectors(n,e),dc.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(yi),c=Vn.dot(dc),l=yi.dot(yi),h=yi.dot(dc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getUV(t,e,n,i,r,o,a,c){return fo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fo=!0),this.getInterpolation(t,e,n,i,r,o,a,c)}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static isFrontFacing(t,e,n,i){return Vn.subVectors(n,e),yi.subVectors(t,e),Vn.cross(yi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Vn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return fo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fo=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;vs.subVectors(i,n),Ms.subVectors(r,n),fc.subVectors(t,n);let c=vs.dot(fc),l=Ms.dot(fc);if(c<=0&&l<=0)return e.copy(n);pc.subVectors(t,i);let h=vs.dot(pc),u=Ms.dot(pc);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(vs,o);mc.subVectors(t,r);let m=vs.dot(mc),p=Ms.dot(mc);if(p>=0&&m<=p)return e.copy(r);let x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ms,a);let g=h*p-m*u;if(g<=0&&u-h>=0&&m-p>=0)return Kh.subVectors(r,i),a=(u-h)/(u-h+(m-p)),e.copy(i).addScaledVector(Kh,a);let f=1/(g+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(vs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},po={h:0,s:0,l:0};function gc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=bl(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gc(o,r,t+1/3),this.g=gc(o,r,t),this.b=gc(o,r,t-1/3)}return Te.toWorkingColorSpace(this,i),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=sc(t.r),this.g=sc(t.g),this.b=sc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Te.fromWorkingColorSpace(mn.copy(this),t),Math.round(je(mn.r*255,0,255))*65536+Math.round(je(mn.g*255,0,255))*256+Math.round(je(mn.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,r=mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=de){Te.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,i=mn.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(po);let n=xr(Ii.h,po.h,e),i=xr(Ii.s,po.s,e),r=xr(Ii.l,po.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new yt;yt.NAMES=Qu;var Pp=0,bi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ni,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ce=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new T,mo=new Z,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}};var Zo=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Lp=0,Nn=new Dt,xc=new dn,ws=new T,Pn=new qn,lr=new qn,an=new T,me=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?Jo:Zo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Pn.min,lr.min),Pn.expandByPoint(an),an.addVectors(Pn.max,lr.max),Pn.expandByPoint(an)):(Pn.expandByPoint(lr.min),Pn.expandByPoint(lr.max))}Pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(t,l),an.add(ws)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let A=0;A<a;A++)l[A]=new T,h[A]=new T;let u=new T,d=new T,m=new T,p=new Z,x=new Z,g=new Z,f=new T,_=new T;function y(A,N,k){u.fromArray(i,A*3),d.fromArray(i,N*3),m.fromArray(i,k*3),p.fromArray(o,A*2),x.fromArray(o,N*2),g.fromArray(o,k*2),d.sub(u),m.sub(u),x.sub(p),g.sub(p);let Y=1/(x.x*g.y-g.x*x.y);isFinite(Y)&&(f.copy(d).multiplyScalar(g.y).addScaledVector(m,-x.y).multiplyScalar(Y),_.copy(m).multiplyScalar(x.x).addScaledVector(d,-g.x).multiplyScalar(Y),l[A].add(f),l[N].add(f),l[k].add(f),h[A].add(_),h[N].add(_),h[k].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,N=M.length;A<N;++A){let k=M[A],Y=k.start,D=k.count;for(let H=Y,W=Y+D;H<W;H+=3)y(n[H+0],n[H+1],n[H+2])}let R=new T,E=new T,b=new T,I=new T;function w(A){b.fromArray(r,A*3),I.copy(b);let N=l[A];R.copy(N),R.sub(b.multiplyScalar(b.dot(N))).normalize(),E.crossVectors(I,N);let Y=E.dot(h[A])<0?-1:1;c[A*4]=R.x,c[A*4+1]=R.y,c[A*4+2]=R.z,c[A*4+3]=Y}for(let A=0,N=M.length;A<N;++A){let k=M[A],Y=k.start,D=k.count;for(let H=Y,W=Y+D;H<W;H+=3)w(n[H+0]),w(n[H+1]),w(n[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let f=0;f<h;f++)d[p++]=l[m++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new Dt,Zi=new Tr,go=new ki,jh=new T,Es=new T,bs=new T,Ss=new T,yc=new T,xo=new T,yo=new Z,_o=new Z,vo=new Z,tu=new T,eu=new T,nu=new T,Mo=new T,wo=new T,dt=class extends dn{constructor(t=new me,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yc.fromBufferAttribute(u,t),o?xo.addScaledVector(yc,h):xo.addScaledVector(yc.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(go.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(go,jh)===null||Zi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],f=o[g.materialIndex],_=Math.max(g.start,m.start),y=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=_,R=y;M<R;M+=3){let E=a.getX(M),b=a.getX(M+1),I=a.getX(M+2);i=Eo(this,f,t,n,l,h,u,E,b,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=p,f=x;g<f;g+=3){let _=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);i=Eo(this,o,t,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],f=o[g.materialIndex],_=Math.max(g.start,m.start),y=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=_,R=y;M<R;M+=3){let E=M,b=M+1,I=M+2;i=Eo(this,f,t,n,l,h,u,E,b,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=p,f=x;g<f;g+=3){let _=g,y=g+1,M=g+2;i=Eo(this,o,t,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ip(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ri,a),c===null)return null;wo.copy(a),wo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(wo);return l<e.near||l>e.far?null:{distance:l,point:wo.clone(),object:s}}function Eo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Es),s.getVertexPosition(c,bs),s.getVertexPosition(l,Ss);let h=Ip(s,t,e,n,Es,bs,Ss,Mo);if(h){i&&(yo.fromBufferAttribute(i,a),_o.fromBufferAttribute(i,c),vo.fromBufferAttribute(i,l),h.uv=ts.getInterpolation(Mo,Es,bs,Ss,yo,_o,vo,new Z)),r&&(yo.fromBufferAttribute(r,a),_o.fromBufferAttribute(r,c),vo.fromBufferAttribute(r,l),h.uv1=ts.getInterpolation(Mo,Es,bs,Ss,yo,_o,vo,new Z),h.uv2=h.uv1),o&&(tu.fromBufferAttribute(o,a),eu.fromBufferAttribute(o,c),nu.fromBufferAttribute(o,l),h.normal=ts.getInterpolation(Mo,Es,bs,Ss,tu,eu,nu,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new T,materialIndex:0};ts.getNormal(Es,bs,Ss,u.normal),h.face=u}return h}var Fe=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(x,g,f,_,y,M,R,E,b,I,w){let A=M/b,N=R/I,k=M/2,Y=R/2,D=E/2,H=b+1,W=I+1,tt=0,Q=0,$=new T;for(let ot=0;ot<W;ot++){let rt=ot*N-Y;for(let vt=0;vt<H;vt++){let q=vt*A-k;$[x]=q*_,$[g]=rt*y,$[f]=D,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[f]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(vt/b),u.push(1-ot/I),tt+=1}}for(let ot=0;ot<I;ot++)for(let rt=0;rt<b;rt++){let vt=d+rt+H*ot,q=d+rt+H*(ot+1),it=d+(rt+1)+H*(ot+1),Mt=d+(rt+1)+H*ot;c.push(vt,q,Mt),c.push(q,it,Mt),Q+=6}a.addGroup(m,Q,w),m+=Q,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function wn(s){let t={};for(let e=0;e<s.length;e++){let n=Gs(s[e]);for(let i in n)t[i]=n[i]}return t}function Dp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ju(s){return s.getRenderTarget()===null?s.outputColorSpace:Te.workingColorSpace}var Up={clone:Gs,merge:wn},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ko=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends Ko{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,As=1,zc=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Ts,As,t,e);i.layers=this.layers,this.add(i);let r=new ln(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ts,As,t,e);a.layers=this.layers,this.add(a);let c=new ln(Ts,As,t,e);c.layers=this.layers,this.add(c);let l=new ln(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends Hn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(yr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===is?de:hn),this.texture=new Qo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Ni});r.uniforms.tEquirect.value=e;let o=new dt(i,r),a=e.minFilter;return e.minFilter===br&&(e.minFilter=cn),new zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},_c=new T,Op=new T,Fp=new le,Ln=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_c.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_c),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),i=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new ki,bo=new T,Rr=class{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],m=i[8],p=i[9],x=i[10],g=i[11],f=i[12],_=i[13],y=i[14],M=i[15];if(n[0].setComponents(c-r,d-l,g-m,M-f).normalize(),n[1].setComponents(c+r,d+l,g+m,M+f).normalize(),n[2].setComponents(c+o,d+h,g+p,M+_).normalize(),n[3].setComponents(c-o,d-h,g-p,M-_).normalize(),n[4].setComponents(c-a,d-u,g-x,M-y).normalize(),e===Mi)n[5].setComponents(c+a,d+u,g+x,M+y).normalize();else if(e===Vo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bo.x=i.normal.x>0?t.max.x:t.min.x,bo.y=i.normal.y>0?t.max.y:t.min.y,bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function td(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function kp(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,d=l.usage,m=u.byteLength,p=s.createBuffer();s.bindBuffer(h,p),s.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let d=h.array,m=h._updateRange,p=h.updateRanges;if(s.bindBuffer(u,l),m.count===-1&&p.length===0&&s.bufferSubData(u,0,d),p.length!==0){for(let x=0,g=p.length;x<g;x++){let f=p[x];e?s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Pe=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,m=[],p=[],x=[],g=[];for(let f=0;f<h;f++){let _=f*d-o;for(let y=0;y<l;y++){let M=y*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let y=_+l*f,M=_+l*(f+1),R=_+1+l*(f+1),E=_+1+l*f;m.push(y,M,E),m.push(M,R,E)}this.setIndex(m),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,l0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,y0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,D0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,z0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,em=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Um=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ym=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jm=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ag=`#define PHONG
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
}`,cg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ug=`#define TOON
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
}`,dg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,yg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,re={alphahash_fragment:zp,alphahash_pars_fragment:Bp,alphamap_fragment:Gp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:$p,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:Kp,bsdfs:Qp,iridescence_fragment:jp,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:c0,common:l0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:y0,envmap_common_pars_fragment:_0,envmap_pars_fragment:v0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:D0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:L0,lights_pars_begin:I0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:H0,lights_phong_pars_fragment:O0,lights_physical_fragment:F0,lights_physical_pars_fragment:k0,lights_fragment_begin:z0,lights_fragment_maps:B0,lights_fragment_end:G0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:$0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphcolor_vertex:j0,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:wm,shadowmap_vertex:Em,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Im,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Hm,uv_vertex:Om,worldpos_vertex:Fm,background_vert:km,background_frag:zm,backgroundCube_vert:Bm,backgroundCube_frag:Gm,cube_vert:Vm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:$m,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:cg,meshphysical_vert:lg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:yg},xt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ti={basic:{uniforms:wn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:wn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new yt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:wn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:wn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:wn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new yt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:wn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:wn([xt.points,xt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:wn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:wn([xt.common,xt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:wn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:wn([xt.sprite,xt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:wn([xt.common,xt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:wn([xt.lights,xt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ti.physical={uniforms:wn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var So={r:0,b:0,g:0};function _g(s,t,e,n,i,r,o){let a=new yt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function p(g,f){let _=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?e:t).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===pa)?(h===void 0&&(h=new dt(new Fe(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Gs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=Te.getTransfer(y.colorSpace)!==Oe,(u!==y||d!==y.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,m=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Pe(2,2),new xn({name:"BackgroundMaterial",uniforms:Gs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Te.getTransfer(y.colorSpace)!==Oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,m=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function x(g,f){g.getRGB(So,ju(s)),n.buffers.color.setClear(So.r,So.g,So.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(g,f=1){a.set(g),c=f,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,x(a,c)},render:p}}function vg(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=g(null),l=c,h=!1;function u(D,H,W,tt,Q){let $=!1;if(o){let ot=x(tt,W,H);l!==ot&&(l=ot,m(l.object)),$=f(D,tt,W,Q),$&&_(D,tt,W,Q)}else{let ot=H.wireframe===!0;(l.geometry!==tt.id||l.program!==W.id||l.wireframe!==ot)&&(l.geometry=tt.id,l.program=W.id,l.wireframe=ot,$=!0)}Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,I(D,H,W,tt),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function p(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,H,W){let tt=W.wireframe===!0,Q=a[D.id];Q===void 0&&(Q={},a[D.id]=Q);let $=Q[H.id];$===void 0&&($={},Q[H.id]=$);let ot=$[tt];return ot===void 0&&(ot=g(d()),$[tt]=ot),ot}function g(D){let H=[],W=[],tt=[];for(let Q=0;Q<i;Q++)H[Q]=0,W[Q]=0,tt[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:W,attributeDivisors:tt,object:D,attributes:{},index:null}}function f(D,H,W,tt){let Q=l.attributes,$=H.attributes,ot=0,rt=W.getAttributes();for(let vt in rt)if(rt[vt].location>=0){let it=Q[vt],Mt=$[vt];if(Mt===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;ot++}return l.attributesNum!==ot||l.index!==tt}function _(D,H,W,tt){let Q={},$=H.attributes,ot=0,rt=W.getAttributes();for(let vt in rt)if(rt[vt].location>=0){let it=$[vt];it===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),Q[vt]=Mt,ot++}l.attributes=Q,l.attributesNum=ot,l.index=tt}function y(){let D=l.newAttributes;for(let H=0,W=D.length;H<W;H++)D[H]=0}function M(D){R(D,0)}function R(D,H){let W=l.newAttributes,tt=l.enabledAttributes,Q=l.attributeDivisors;W[D]=1,tt[D]===0&&(s.enableVertexAttribArray(D),tt[D]=1),Q[D]!==H&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),Q[D]=H)}function E(){let D=l.newAttributes,H=l.enabledAttributes;for(let W=0,tt=H.length;W<tt;W++)H[W]!==D[W]&&(s.disableVertexAttribArray(W),H[W]=0)}function b(D,H,W,tt,Q,$,ot){ot===!0?s.vertexAttribIPointer(D,H,W,Q,$):s.vertexAttribPointer(D,H,W,tt,Q,$)}function I(D,H,W,tt){if(n.isWebGL2===!1&&(D.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Q=tt.attributes,$=W.getAttributes(),ot=H.defaultAttributeValues;for(let rt in $){let vt=$[rt];if(vt.location>=0){let q=Q[rt];if(q===void 0&&(rt==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),rt==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let it=q.normalized,Mt=q.itemSize,Lt=e.get(q);if(Lt===void 0)continue;let At=Lt.buffer,ft=Lt.type,pt=Lt.bytesPerElement,mt=n.isWebGL2===!0&&(ft===s.INT||ft===s.UNSIGNED_INT||q.gpuType===Bu);if(q.isInterleavedBufferAttribute){let Ut=q.data,L=Ut.stride,nt=q.offset;if(Ut.isInstancedInterleavedBuffer){for(let X=0;X<vt.locationSize;X++)R(vt.location+X,Ut.meshPerAttribute);D.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let X=0;X<vt.locationSize;X++)M(vt.location+X);s.bindBuffer(s.ARRAY_BUFFER,At);for(let X=0;X<vt.locationSize;X++)b(vt.location+X,Mt/vt.locationSize,ft,it,L*pt,(nt+Mt/vt.locationSize*X)*pt,mt)}else{if(q.isInstancedBufferAttribute){for(let Ut=0;Ut<vt.locationSize;Ut++)R(vt.location+Ut,q.meshPerAttribute);D.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ut=0;Ut<vt.locationSize;Ut++)M(vt.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Ut=0;Ut<vt.locationSize;Ut++)b(vt.location+Ut,Mt/vt.locationSize,ft,it,Mt*pt,Mt/vt.locationSize*Ut*pt,mt)}}else if(ot!==void 0){let it=ot[rt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(vt.location,it);break;case 3:s.vertexAttrib3fv(vt.location,it);break;case 4:s.vertexAttrib4fv(vt.location,it);break;default:s.vertexAttrib1fv(vt.location,it)}}}}E()}function w(){k();for(let D in a){let H=a[D];for(let W in H){let tt=H[W];for(let Q in tt)p(tt[Q].object),delete tt[Q];delete H[W]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;let H=a[D.id];for(let W in H){let tt=H[W];for(let Q in tt)p(tt[Q].object),delete tt[Q];delete H[W]}delete a[D.id]}function N(D){for(let H in a){let W=a[H];if(W[D.id]===void 0)continue;let tt=W[D.id];for(let Q in tt)p(tt[Q].object),delete tt[Q];delete W[D.id]}}function k(){Y(),h=!0,l!==c&&(l=c,m(l.object))}function Y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:k,resetDefaultState:Y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:M,disableUnusedAttributes:E}}function Mg(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let m,p;if(i)m=s,p="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d;p++)this.render(h[p],u[p]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function wg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=o||t.has("OES_texture_float"),R=y&&M,E=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:E}}function Eg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ln,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||i;return i=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,M=f.clippingState||null;c.value=M,M=h(p,d,y,m);for(let R=0;R!==y;++R)M[R]=e[R];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let f=m+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,M=m;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function bg(s){let t=new WeakMap;function e(o,a){return a===Er?o.mapping=ks:a===Dc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Er||a===Dc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bc(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vs=class extends Ko{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,iu=[.125,.215,.35,.446,.526,.582],ji=20,vc=new Vs,su=new yt,Mc=null,wc=0,Ec=0,Ki=(1+Math.sqrt(5))/2,Rs=1/Ki,ru=[new T(1,1,1),new T(-1,1,1),new T(1,1,-1),new T(-1,1,-1),new T(0,Ki,Rs),new T(0,Ki,-Rs),new T(Rs,0,Ki),new T(-Rs,0,Ki),new T(Ki,Rs,0),new T(-Ki,Rs,0)],Ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Mc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,wc,Ec),t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:wi,format:Xn,colorSpace:Ei,depthBuffer:!1},i=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Tg(r,t,e)}return i}_compileMaterial(t){let e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,i){let a=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(su),h.toneMapping=ii,h.autoClear=!1;let m=new Ce({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),p=new dt(new Fe,m),x=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,x=!0):(m.color.copy(su),x=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):_===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let y=this._cubeSize;To(i,_*y,f>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ks||t.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;To(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ru[(i-1)%ru.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ji-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let f=[],_=0;for(let b=0;b<ji;++b){let I=b/x,w=Math.exp(-I*I/2);f.push(w),b===0?_+=w:b<g&&(_+=2*w)}for(let b=0;b<f.length;b++)f[b]=f[b]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let M=this._sizeLods[i],R=3*M*(i>y-Us?i-y+Us:0),E=4*(this._cubeSize-M);To(e,R,E,3*M,2*M),c.setRenderTarget(e),c.render(u,vc)}};function Sg(s){let t=[],e=[],n=[],i=s,r=s-Us+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Us?c=iu[o-s+Us-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,p=6,x=3,g=2,f=1,_=new Float32Array(x*p*m),y=new Float32Array(g*p*m),M=new Float32Array(f*p*m);for(let E=0;E<m;E++){let b=E%3*2/3-1,I=E>2?0:-1,w=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];_.set(w,x*p*E),y.set(d,g*p*E);let A=[E,E,E,E,E,E];M.set(A,f*p*E)}let R=new me;R.setAttribute("position",new He(_,x)),R.setAttribute("uv",new He(y,g)),R.setAttribute("faceIndex",new He(M,f)),t.push(R),i>Us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ou(s,t,e){let n=new In(s,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Tg(s,t,e){let n=new Float32Array(ji),i=new T(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function au(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function cu(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function Ag(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Er||c===Dc,h=c===ks||c===zs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ws(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ws(s));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,f=x.length;g<f;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let p in m){let x=m[p];for(let g=0,f=x.length;g<f;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,p=u.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let y=0,M=_.length;y<M;y+=3){let R=_[y+0],E=_[y+1],b=_[y+2];d.push(R,E,E,b,b,R)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let R=y+0,E=y+1,b=y+2;d.push(R,E,E,b,b,R)}}else return;let g=new(Ku(d)?Jo:Zo)(d,1);g.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Pg(s,t,e,n){let i=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,p){s.drawElements(r,p,a,m*c),e.update(p,r,1)}function u(m,p,x){if(x===0)return;let g,f;if(i)g=s,f="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[f](r,p,a,m*c,x),e.update(p,r,x)}function d(m,p,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<x;f++)this.render(m[f]/c,p[f]);else{g.multiDrawElementsWEBGL(r,p,0,a,m,0,x);let f=0;for(let _=0;_<x;_++)f+=p[_];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Lg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ig(s,t){return s[0]-t[0]}function Dg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Ug(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new Re,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==p){let D=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],I=0;_===!0&&(I=1),y===!0&&(I=2),M===!0&&(I=3);let w=h.attributes.position.count*I,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let N=new Float32Array(w*A*4*p),k=new $o(N,w,A,p);k.type=Ui,k.needsUpdate=!0;let Y=I*4;for(let H=0;H<p;H++){let W=R[H],tt=E[H],Q=b[H],$=w*A*4*H;for(let ot=0;ot<W.count;ot++){let rt=ot*Y;_===!0&&(o.fromBufferAttribute(W,ot),N[$+rt+0]=o.x,N[$+rt+1]=o.y,N[$+rt+2]=o.z,N[$+rt+3]=0),y===!0&&(o.fromBufferAttribute(tt,ot),N[$+rt+4]=o.x,N[$+rt+5]=o.y,N[$+rt+6]=o.z,N[$+rt+7]=0),M===!0&&(o.fromBufferAttribute(Q,ot),N[$+rt+8]=o.x,N[$+rt+9]=o.y,N[$+rt+10]=o.z,N[$+rt+11]=Q.itemSize===4?o.w:1)}}x={count:p,texture:k,size:new Z(w,A)},r.set(h,x),h.addEventListener("dispose",D)}let g=0;for(let _=0;_<d.length;_++)g+=d[_];let f=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",f),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,p=n[h.id];if(p===void 0||p.length!==m){p=[];for(let y=0;y<m;y++)p[y]=[y,0];n[h.id]=p}for(let y=0;y<m;y++){let M=p[y];M[0]=y,M[1]=d[y]}p.sort(Dg);for(let y=0;y<8;y++)y<m&&p[y][1]?(a[y][0]=p[y][0],a[y][1]=p[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Ig);let x=h.morphAttributes.position,g=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let M=a[y],R=M[0],E=M[1];R!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+y)!==x[R]&&h.setAttribute("morphTarget"+y,x[R]),g&&h.getAttribute("morphNormal"+y)!==g[R]&&h.setAttribute("morphNormal"+y,g[R]),i[y]=E,f+=E):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),g&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let _=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Ng(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var jo=class extends Hn{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:ns,h!==ns&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Di),n===void 0&&h===Bs&&(n=es),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=c!==void 0?c:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ed=new Hn,nd=new jo(1,1);nd.compareFunction=Ju;var id=new $o,sd=new kc,rd=new Qo,lu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Ks(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lu[i];if(r===void 0&&(r=new Float32Array(i),lu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function tn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function en(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ga(s,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2fv(this.addr,t),en(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;s.uniform3fv(this.addr,t),en(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4fv(this.addr,t),en(e,t)}}function zg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;fu.set(n),s.uniformMatrix2fv(this.addr,!1,fu),en(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;du.set(n),s.uniformMatrix3fv(this.addr,!1,du),en(e,n)}}function Gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;uu.set(n),s.uniformMatrix4fv(this.addr,!1,uu),en(e,n)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2iv(this.addr,t),en(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3iv(this.addr,t),en(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4iv(this.addr,t),en(e,t)}}function Yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2uiv(this.addr,t),en(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3uiv(this.addr,t),en(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4uiv(this.addr,t),en(e,t)}}function Kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?nd:ed;e.setTexture2D(t||r,i)}function Qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sd,i)}function jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rd,i)}function tx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||id,i)}function ex(s){switch(s){case 5126:return Hg;case 35664:return Og;case 35665:return Fg;case 35666:return kg;case 35674:return zg;case 35675:return Bg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return $g;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(s,t){s.uniform1fv(this.addr,t)}function ix(s,t){let e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function sx(s,t){let e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function rx(s,t){let e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function ox(s,t){let e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ax(s,t){let e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cx(s,t){let e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lx(s,t){s.uniform1iv(this.addr,t)}function hx(s,t){s.uniform2iv(this.addr,t)}function ux(s,t){s.uniform3iv(this.addr,t)}function dx(s,t){s.uniform4iv(this.addr,t)}function fx(s,t){s.uniform1uiv(this.addr,t)}function px(s,t){s.uniform2uiv(this.addr,t)}function mx(s,t){s.uniform3uiv(this.addr,t)}function gx(s,t){s.uniform4uiv(this.addr,t)}function xx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ed,r[o])}function yx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sd,r[o])}function _x(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||rd,r[o])}function vx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||id,r[o])}function Mx(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}var Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function pu(s,t){s.seq.push(t),s.map[t.id]=t}function wx(s,t,e){let n=s.name,i=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),o=bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){pu(e,l===void 0?new Gc(a,s,t):new Vc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Wc(a),pu(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function mu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ex=37297,bx=0;function Sx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Tx(s){let t=Te.getPrimaries(Te.workingColorSpace),e=Te.getPrimaries(s),n;switch(t===e?n="":t===Go&&e===Bo?n="LinearDisplayP3ToLinearSRGB":t===Bo&&e===Go&&(n="LinearSRGBToLinearDisplayP3"),s){case Ei:case ma:return[n,"LinearTransferOETF"];case de:case El:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function gu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Sx(s.getShaderSource(t),o)}else return i}function Ax(s,t){let e=Tx(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Rx(s,t){let e;switch(t){case Df:e="Linear";break;case Uf:e="Reinhard";break;case Nf:e="OptimizedCineon";break;case Hf:e="ACESFilmic";break;case Ff:e="AgX";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Cx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ns).join(`
`)}function Px(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ns).join(`
`)}function Lx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ns(s){return s!==""}function xu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(Dx,Nx)}var Ux=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Nx(s,t){let e=re[t];if(e===void 0){let n=Ux.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(s){return s.replace(Hx,Ox)}function Ox(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vu(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function kx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case zs:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function Bx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function Gx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Fx(e),l=kx(e),h=zx(e),u=Bx(e),d=Gx(e),m=e.isWebGL2?"":Cx(e),p=Px(e),x=Lx(r),g=i.createProgram(),f,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ns).join(`
`),f.length>0&&(f+=`
`),_=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ns).join(`
`),_.length>0&&(_+=`
`)):(f=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),_=[m,vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?re.tonemapping_pars_fragment:"",e.toneMapping!==ii?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Ax("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=Xc(o),o=xu(o,e),o=yu(o,e),a=Xc(a),a=xu(a,e),a=yu(a,e),o=_u(o),a=_u(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+f+o,R=y+_+a,E=mu(i,i.VERTEX_SHADER,M),b=mu(i,i.FRAGMENT_SHADER,R);i.attachShader(g,E),i.attachShader(g,b),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function I(k){if(s.debug.checkShaderErrors){let Y=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(b).trim(),W=!0,tt=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,b);else{let Q=gu(i,E,"vertex"),$=gu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+Q+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(D===""||H==="")&&(tt=!1);tt&&(k.diagnostics={runnable:W,programLog:Y,vertexShader:{log:D,prefix:f},fragmentShader:{log:H,prefix:_}})}i.deleteShader(E),i.deleteShader(b),w=new Fs(i,g),A=Ix(i,g)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,Ex)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=b,this}var Wx=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(s,t,e,n,i,r,o){let a=new Ar,c=new qc,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return w===0?"uv":`uv${w}`}function g(w,A,N,k,Y){let D=k.fog,H=Y.geometry,W=w.isMeshStandardMaterial?k.environment:null,tt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),Q=tt&&tt.mapping===pa?tt.image.height:null,$=p[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,rt=ot!==void 0?ot.length:0,vt=0;H.morphAttributes.position!==void 0&&(vt=1),H.morphAttributes.normal!==void 0&&(vt=2),H.morphAttributes.color!==void 0&&(vt=3);let q,it,Mt,Lt;if($){let _n=ti[$];q=_n.vertexShader,it=_n.fragmentShader}else q=w.vertexShader,it=w.fragmentShader,c.update(w),Mt=c.getVertexShaderID(w),Lt=c.getFragmentShaderID(w);let At=s.getRenderTarget(),ft=Y.isInstancedMesh===!0,pt=Y.isBatchedMesh===!0,mt=!!w.map,Ut=!!w.matcap,L=!!tt,nt=!!w.aoMap,X=!!w.lightMap,ct=!!w.bumpMap,K=!!w.normalMap,Ht=!!w.displacementMap,_t=!!w.emissiveMap,C=!!w.metalnessMap,S=!!w.roughnessMap,F=w.anisotropy>0,ut=w.clearcoat>0,lt=w.iridescence>0,at=w.sheen>0,Nt=w.transmission>0,wt=F&&!!w.anisotropyMap,Ct=ut&&!!w.clearcoatMap,Vt=ut&&!!w.clearcoatNormalMap,ne=ut&&!!w.clearcoatRoughnessMap,ht=lt&&!!w.iridescenceMap,xe=lt&&!!w.iridescenceThicknessMap,ue=at&&!!w.sheenColorMap,Qt=at&&!!w.sheenRoughnessMap,Bt=!!w.specularMap,It=!!w.specularColorMap,se=!!w.specularIntensityMap,we=Nt&&!!w.transmissionMap,Xe=Nt&&!!w.thicknessMap,ae=!!w.gradientMap,gt=!!w.alphaMap,U=w.alphaTest>0,Et=!!w.alphaHash,bt=!!w.extensions,Zt=!!H.attributes.uv1,Wt=!!H.attributes.uv2,De=!!H.attributes.uv3,Ue=ii;return w.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Ue=s.toneMapping),{isWebGL2:h,shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:q,fragmentShader:it,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:pt,instancing:ft,instancingColor:ft&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ei,map:mt,matcap:Ut,envMap:L,envMapMode:L&&tt.mapping,envMapCubeUVHeight:Q,aoMap:nt,lightMap:X,bumpMap:ct,normalMap:K,displacementMap:d&&Ht,emissiveMap:_t,normalMapObjectSpace:K&&w.normalMapType===Jf,normalMapTangentSpace:K&&w.normalMapType===Zu,metalnessMap:C,roughnessMap:S,anisotropy:F,anisotropyMap:wt,clearcoat:ut,clearcoatMap:Ct,clearcoatNormalMap:Vt,clearcoatRoughnessMap:ne,iridescence:lt,iridescenceMap:ht,iridescenceThicknessMap:xe,sheen:at,sheenColorMap:ue,sheenRoughnessMap:Qt,specularMap:Bt,specularColorMap:It,specularIntensityMap:se,transmission:Nt,transmissionMap:we,thicknessMap:Xe,gradientMap:ae,opaque:w.transparent===!1&&w.blending===ni,alphaMap:gt,alphaTest:U,alphaHash:Et,combine:w.combine,mapUv:mt&&x(w.map.channel),aoMapUv:nt&&x(w.aoMap.channel),lightMapUv:X&&x(w.lightMap.channel),bumpMapUv:ct&&x(w.bumpMap.channel),normalMapUv:K&&x(w.normalMap.channel),displacementMapUv:Ht&&x(w.displacementMap.channel),emissiveMapUv:_t&&x(w.emissiveMap.channel),metalnessMapUv:C&&x(w.metalnessMap.channel),roughnessMapUv:S&&x(w.roughnessMap.channel),anisotropyMapUv:wt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ct&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(w.sheenRoughnessMap.channel),specularMapUv:Bt&&x(w.specularMap.channel),specularColorMapUv:It&&x(w.specularColorMap.channel),specularIntensityMapUv:se&&x(w.specularIntensityMap.channel),transmissionMapUv:we&&x(w.transmissionMap.channel),thicknessMapUv:Xe&&x(w.thicknessMap.channel),alphaMapUv:gt&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(K||F),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Zt,vertexUv2s:Wt,vertexUv3s:De,pointsUvs:Y.isPoints===!0&&!!H.attributes.uv&&(mt||gt),fog:!!D,useFog:w.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ue,useLegacyLights:s._useLegacyLights,decodeVideoTexture:mt&&w.map.isVideoTexture===!0&&Te.getTransfer(w.map.colorSpace)===Oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===he,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:bt&&w.extensions.derivatives===!0,extensionFragDepth:bt&&w.extensions.fragDepth===!0,extensionDrawBuffers:bt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function f(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)A.push(N),A.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(_(A,w),y(A,w),A.push(s.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function _(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function y(w,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function M(w){let A=p[w.type],N;if(A){let k=ti[A];N=Up.clone(k.uniforms)}else N=w.uniforms;return N}function R(w,A){let N;for(let k=0,Y=l.length;k<Y;k++){let D=l[k];if(D.cacheKey===A){N=D,++N.usedTimes;break}}return N===void 0&&(N=new Vx(s,A,w,r),l.push(N)),N}function E(w){if(--w.usedTimes===0){let A=l.indexOf(w);l[A]=l[l.length-1],l.pop(),w.destroy()}}function b(w){c.remove(w)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:b,programs:l,dispose:I}}function qx(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,m,p,x,g){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function a(u,d,m,p,x,g){let f=o(u,d,m,p,x,g);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function c(u,d,m,p,x,g){let f=o(u,d,m,p,x,g);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Yx),n.length>1&&n.sort(d||Mu),i.length>1&&i.sort(d||Mu)}function h(){for(let u=t,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function $x(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new wu,s.set(n,[o])):i>=r.length?(o=new wu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new yt};break;case"SpotLight":e={position:new T,direction:new T,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new T,halfWidth:new T,halfHeight:new T};break}return s[t.id]=e,e}}}function Jx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Kx=0;function Qx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jx(s,t){let e=new Zx,n=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new T);let r=new T,o=new Dt,a=new Dt;function c(h,u){let d=0,m=0,p=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let x=0,g=0,f=0,_=0,y=0,M=0,R=0,E=0,b=0,I=0,w=0;h.sort(Qx);let A=u===!0?Math.PI:1;for(let k=0,Y=h.length;k<Y;k++){let D=h[k],H=D.color,W=D.intensity,tt=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=H.r*W*A,m+=H.g*W*A,p+=H.b*W*A;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],W);w++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){let ot=D.shadow,rt=n.get(D);rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,i.directionalShadow[x]=rt,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=D.shadow.matrix,M++}i.directional[x]=$,x++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(H).multiplyScalar(W*A),$.distance=tt,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[f]=$;let ot=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,ot.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[f]=ot.matrix,D.castShadow){let rt=n.get(D);rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,i.spotShadow[f]=rt,i.spotShadowMap[f]=Q,E++}f++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(H).multiplyScalar(W),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=$,_++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity*A),$.distance=D.distance,$.decay=D.decay,D.castShadow){let ot=D.shadow,rt=n.get(D);rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,rt.shadowCameraNear=ot.camera.near,rt.shadowCameraFar=ot.camera.far,i.pointShadow[g]=rt,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=D.shadow.matrix,R++}i.point[g]=$,g++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(W*A),$.groundColor.copy(D.groundColor).multiplyScalar(W*A),i.hemi[y]=$,y++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=p;let N=i.hash;(N.directionalLength!==x||N.pointLength!==g||N.spotLength!==f||N.rectAreaLength!==_||N.hemiLength!==y||N.numDirectionalShadows!==M||N.numPointShadows!==R||N.numSpotShadows!==E||N.numSpotMaps!==b||N.numLightProbes!==w)&&(i.directional.length=x,i.spot.length=f,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=E+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=w,N.directionalLength=x,N.pointLength=g,N.spotLength=f,N.rectAreaLength=_,N.hemiLength=y,N.numDirectionalShadows=M,N.numPointShadows=R,N.numSpotShadows=E,N.numSpotMaps=b,N.numLightProbes=w,i.version=Kx++)}function l(h,u){let d=0,m=0,p=0,x=0,g=0,f=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(M.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),p++}else if(M.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),a.identity(),o.copy(M.matrixWorld),o.premultiply(f),a.extractRotation(o),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(f),g++}}}return{setup:c,setupView:l,state:i}}function Eu(s,t){let e=new jx(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ty(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Eu(s,t),e.set(r,[c])):o>=a.length?(c=new Eu(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var $c=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`;function iy(s,t,e){let n=new Rr,i=new Z,r=new Z,o=new Re,a=new $c({depthPacking:Zf}),c=new Zc,l={},h=e.maxTextureSize,u={[ri]:Ke,[Ke]:ri,[he]:he},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:ey,fragmentShader:ny}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let f=this.type;this.render=function(E,b,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),A=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Ni),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=f!==vi&&this.type===vi,D=f===vi&&this.type!==vi;for(let H=0,W=E.length;H<W;H++){let tt=E[H],Q=tt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let $=Q.getFrameExtents();if(i.multiply($),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,Q.mapSize.y=r.y)),Q.map===null||Y===!0||D===!0){let rt=this.type!==vi?{minFilter:En,magFilter:En}:{};Q.map!==null&&Q.map.dispose(),Q.map=new In(i.x,i.y,rt),Q.map.texture.name=tt.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();let ot=Q.getViewportCount();for(let rt=0;rt<ot;rt++){let vt=Q.getViewport(rt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),k.viewport(o),Q.updateMatrices(tt,rt),n=Q.getFrustum(),M(b,I,Q.camera,tt,this.type)}Q.isPointLightShadow!==!0&&this.type===vi&&_(Q,I),Q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(w,A,N)};function _(E,b){let I=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new In(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,I,d,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,I,m,x,null)}function y(E,b,I,w){let A=null,N=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)A=N;else if(A=I.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let k=A.uuid,Y=b.uuid,D=l[k];D===void 0&&(D={},l[k]=D);let H=D[Y];H===void 0&&(H=A.clone(),D[Y]=H,b.addEventListener("dispose",R)),A=H}if(A.visible=b.visible,A.wireframe=b.wireframe,w===vi?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=s.properties.get(A);k.light=I}return A}function M(E,b,I,w,A){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let Y=t.update(E),D=E.material;if(Array.isArray(D)){let H=Y.groups;for(let W=0,tt=H.length;W<tt;W++){let Q=H[W],$=D[Q.materialIndex];if($&&$.visible){let ot=y(E,$,w,A);E.onBeforeShadow(s,E,b,I,Y,ot,Q),s.renderBufferDirect(I,null,Y,ot,E,Q),E.onAfterShadow(s,E,b,I,Y,ot,Q)}}}else if(D.visible){let H=y(E,D,w,A);E.onBeforeShadow(s,E,b,I,Y,H,null),s.renderBufferDirect(I,null,Y,H,E,null),E.onAfterShadow(s,E,b,I,Y,H,null)}}let k=E.children;for(let Y=0,D=k.length;Y<D;Y++)M(k[Y],b,I,w,A)}function R(E){E.target.removeEventListener("dispose",R);for(let I in l){let w=l[I],A=E.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function sy(s,t,e){let n=e.isWebGL2;function i(){let U=!1,Et=new Re,bt=null,Zt=new Re(0,0,0,0);return{setMask:function(Wt){bt!==Wt&&!U&&(s.colorMask(Wt,Wt,Wt,Wt),bt=Wt)},setLocked:function(Wt){U=Wt},setClear:function(Wt,De,Ue,rn,_n){_n===!0&&(Wt*=rn,De*=rn,Ue*=rn),Et.set(Wt,De,Ue,rn),Zt.equals(Et)===!1&&(s.clearColor(Wt,De,Ue,rn),Zt.copy(Et))},reset:function(){U=!1,bt=null,Zt.set(-1,0,0,0)}}}function r(){let U=!1,Et=null,bt=null,Zt=null;return{setTest:function(Wt){Wt?pt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Wt){Et!==Wt&&!U&&(s.depthMask(Wt),Et=Wt)},setFunc:function(Wt){if(bt!==Wt){switch(Wt){case bf:s.depthFunc(s.NEVER);break;case Sf:s.depthFunc(s.ALWAYS);break;case Tf:s.depthFunc(s.LESS);break;case Oo:s.depthFunc(s.LEQUAL);break;case Af:s.depthFunc(s.EQUAL);break;case Rf:s.depthFunc(s.GEQUAL);break;case Cf:s.depthFunc(s.GREATER);break;case Pf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=Wt}},setLocked:function(Wt){U=Wt},setClear:function(Wt){Zt!==Wt&&(s.clearDepth(Wt),Zt=Wt)},reset:function(){U=!1,Et=null,bt=null,Zt=null}}}function o(){let U=!1,Et=null,bt=null,Zt=null,Wt=null,De=null,Ue=null,rn=null,_n=null;return{setTest:function(Ne){U||(Ne?pt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(Ne){Et!==Ne&&!U&&(s.stencilMask(Ne),Et=Ne)},setFunc:function(Ne,vn,jn){(bt!==Ne||Zt!==vn||Wt!==jn)&&(s.stencilFunc(Ne,vn,jn),bt=Ne,Zt=vn,Wt=jn)},setOp:function(Ne,vn,jn){(De!==Ne||Ue!==vn||rn!==jn)&&(s.stencilOp(Ne,vn,jn),De=Ne,Ue=vn,rn=jn)},setLocked:function(Ne){U=Ne},setClear:function(Ne){_n!==Ne&&(s.clearStencil(Ne),_n=Ne)},reset:function(){U=!1,Et=null,bt=null,Zt=null,Wt=null,De=null,Ue=null,rn=null,_n=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},m={},p=new WeakMap,x=[],g=null,f=!1,_=null,y=null,M=null,R=null,E=null,b=null,I=null,w=new yt(0,0,0),A=0,N=!1,k=null,Y=null,D=null,H=null,W=null,tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,$=0,ot=s.getParameter(s.VERSION);ot.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ot)[1]),Q=$>=1):ot.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),Q=$>=2);let rt=null,vt={},q=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),Mt=new Re().fromArray(q),Lt=new Re().fromArray(it);function At(U,Et,bt,Zt){let Wt=new Uint8Array(4),De=s.createTexture();s.bindTexture(U,De),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<bt;Ue++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(Et,0,s.RGBA,1,1,Zt,0,s.RGBA,s.UNSIGNED_BYTE,Wt):s.texImage2D(Et+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Wt);return De}let ft={};ft[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ft[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pt(s.DEPTH_TEST),c.setFunc(Oo),_t(!1),C(sh),pt(s.CULL_FACE),K(Ni);function pt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function mt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Ut(U,Et){return m[U]!==Et?(s.bindFramebuffer(U,Et),m[U]=Et,n&&(U===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Et),U===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Et)),!0):!1}function L(U,Et){let bt=x,Zt=!1;if(U)if(bt=p.get(Et),bt===void 0&&(bt=[],p.set(Et,bt)),U.isWebGLMultipleRenderTargets){let Wt=U.texture;if(bt.length!==Wt.length||bt[0]!==s.COLOR_ATTACHMENT0){for(let De=0,Ue=Wt.length;De<Ue;De++)bt[De]=s.COLOR_ATTACHMENT0+De;bt.length=Wt.length,Zt=!0}}else bt[0]!==s.COLOR_ATTACHMENT0&&(bt[0]=s.COLOR_ATTACHMENT0,Zt=!0);else bt[0]!==s.BACK&&(bt[0]=s.BACK,Zt=!0);Zt&&(e.isWebGL2?s.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function nt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let X={[Qi]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};if(n)X[ah]=s.MIN,X[ch]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(X[ah]=U.MIN_EXT,X[ch]=U.MAX_EXT)}let ct={[uf]:s.ZERO,[df]:s.ONE,[ff]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[_f]:s.SRC_ALPHA_SATURATE,[xf]:s.DST_COLOR,[mf]:s.DST_ALPHA,[pf]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[yf]:s.ONE_MINUS_DST_COLOR,[gf]:s.ONE_MINUS_DST_ALPHA,[vf]:s.CONSTANT_COLOR,[Mf]:s.ONE_MINUS_CONSTANT_COLOR,[wf]:s.CONSTANT_ALPHA,[Ef]:s.ONE_MINUS_CONSTANT_ALPHA};function K(U,Et,bt,Zt,Wt,De,Ue,rn,_n,Ne){if(U===Ni){f===!0&&(mt(s.BLEND),f=!1);return}if(f===!1&&(pt(s.BLEND),f=!0),U!==cf){if(U!==_||Ne!==N){if((y!==Qi||E!==Qi)&&(s.blendEquation(s.FUNC_ADD),y=Qi,E=Qi),Ne)switch(U){case ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gn:s.blendFunc(s.ONE,s.ONE);break;case rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,R=null,b=null,I=null,w.set(0,0,0),A=0,_=U,N=Ne}return}Wt=Wt||Et,De=De||bt,Ue=Ue||Zt,(Et!==y||Wt!==E)&&(s.blendEquationSeparate(X[Et],X[Wt]),y=Et,E=Wt),(bt!==M||Zt!==R||De!==b||Ue!==I)&&(s.blendFuncSeparate(ct[bt],ct[Zt],ct[De],ct[Ue]),M=bt,R=Zt,b=De,I=Ue),(rn.equals(w)===!1||_n!==A)&&(s.blendColor(rn.r,rn.g,rn.b,_n),w.copy(rn),A=_n),_=U,N=!1}function Ht(U,Et){U.side===he?mt(s.CULL_FACE):pt(s.CULL_FACE);let bt=U.side===Ke;Et&&(bt=!bt),_t(bt),U.blending===ni&&U.transparent===!1?K(Ni):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let Zt=U.stencilWrite;l.setTest(Zt),Zt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),F(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(U){k!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),k=U)}function C(U){U!==of?(pt(s.CULL_FACE),U!==Y&&(U===sh?s.cullFace(s.BACK):U===af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),Y=U}function S(U){U!==D&&(Q&&s.lineWidth(U),D=U)}function F(U,Et,bt){U?(pt(s.POLYGON_OFFSET_FILL),(H!==Et||W!==bt)&&(s.polygonOffset(Et,bt),H=Et,W=bt)):mt(s.POLYGON_OFFSET_FILL)}function ut(U){U?pt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function lt(U){U===void 0&&(U=s.TEXTURE0+tt-1),rt!==U&&(s.activeTexture(U),rt=U)}function at(U,Et,bt){bt===void 0&&(rt===null?bt=s.TEXTURE0+tt-1:bt=rt);let Zt=vt[bt];Zt===void 0&&(Zt={type:void 0,texture:void 0},vt[bt]=Zt),(Zt.type!==U||Zt.texture!==Et)&&(rt!==bt&&(s.activeTexture(bt),rt=bt),s.bindTexture(U,Et||ft[U]),Zt.type=U,Zt.texture=Et)}function Nt(){let U=vt[rt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function wt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(U){Mt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Mt.copy(U))}function we(U){Lt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Lt.copy(U))}function Xe(U,Et){let bt=u.get(Et);bt===void 0&&(bt=new WeakMap,u.set(Et,bt));let Zt=bt.get(U);Zt===void 0&&(Zt=s.getUniformBlockIndex(Et,U.name),bt.set(U,Zt))}function ae(U,Et){let Zt=u.get(Et).get(U);h.get(Et)!==Zt&&(s.uniformBlockBinding(Et,Zt,U.__bindingPointIndex),h.set(Et,Zt))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},rt=null,vt={},m={},p=new WeakMap,x=[],g=null,f=!1,_=null,y=null,M=null,R=null,E=null,b=null,I=null,w=new yt(0,0,0),A=0,N=!1,k=null,Y=null,D=null,H=null,W=null,Mt.set(0,0,s.canvas.width,s.canvas.height),Lt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:pt,disable:mt,bindFramebuffer:Ut,drawBuffers:L,useProgram:nt,setBlending:K,setMaterial:Ht,setFlipSided:_t,setCullFace:C,setLineWidth:S,setPolygonOffset:F,setScissorTest:ut,activeTexture:lt,bindTexture:at,unbindTexture:Nt,compressedTexImage2D:wt,compressedTexImage3D:Ct,texImage2D:Bt,texImage3D:It,updateUBOMapping:Xe,uniformBlockBinding:ae,texStorage2D:ue,texStorage3D:Qt,texSubImage2D:Vt,texSubImage3D:ne,compressedTexSubImage2D:ht,compressedTexSubImage3D:xe,scissor:se,viewport:we,reset:gt}}function ry(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return m?new OffscreenCanvas(C,S):Xo("canvas")}function x(C,S,F,ut){let lt=1;if((C.width>ut||C.height>ut)&&(lt=ut/Math.max(C.width,C.height)),lt<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let at=S?Wo:Math.floor,Nt=at(lt*C.width),wt=at(lt*C.height);u===void 0&&(u=p(Nt,wt));let Ct=F?p(Nt,wt):u;return Ct.width=Nt,Ct.height=wt,Ct.getContext("2d").drawImage(C,0,0,Nt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Nt+"x"+wt+")."),Ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return Oc(C.width)&&Oc(C.height)}function f(C){return a?!1:C.wrapS!==Wn||C.wrapT!==Wn||C.minFilter!==En&&C.minFilter!==cn}function _(C,S){return C.generateMipmaps&&S&&C.minFilter!==En&&C.minFilter!==cn}function y(C){s.generateMipmap(C)}function M(C,S,F,ut,lt=!1){if(a===!1)return S;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at=S;if(S===s.RED&&(F===s.FLOAT&&(at=s.R32F),F===s.HALF_FLOAT&&(at=s.R16F),F===s.UNSIGNED_BYTE&&(at=s.R8)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(at=s.R8UI),F===s.UNSIGNED_SHORT&&(at=s.R16UI),F===s.UNSIGNED_INT&&(at=s.R32UI),F===s.BYTE&&(at=s.R8I),F===s.SHORT&&(at=s.R16I),F===s.INT&&(at=s.R32I)),S===s.RG&&(F===s.FLOAT&&(at=s.RG32F),F===s.HALF_FLOAT&&(at=s.RG16F),F===s.UNSIGNED_BYTE&&(at=s.RG8)),S===s.RGBA){let Nt=lt?zo:Te.getTransfer(ut);F===s.FLOAT&&(at=s.RGBA32F),F===s.HALF_FLOAT&&(at=s.RGBA16F),F===s.UNSIGNED_BYTE&&(at=Nt===Oe?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function R(C,S,F){return _(C,F)===!0||C.isFramebufferTexture&&C.minFilter!==En&&C.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){return C===En||C===lh||C===Ja?s.NEAREST:s.LINEAR}function b(C){let S=C.target;S.removeEventListener("dispose",b),w(S),S.isVideoTexture&&h.delete(S)}function I(C){let S=C.target;S.removeEventListener("dispose",I),N(S)}function w(C){let S=n.get(C);if(S.__webglInit===void 0)return;let F=C.source,ut=d.get(F);if(ut){let lt=ut[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(C),Object.keys(ut).length===0&&d.delete(F)}n.remove(C)}function A(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let F=C.source,ut=d.get(F);delete ut[S.__cacheKey],o.memory.textures--}function N(C){let S=C.texture,F=n.get(C),ut=n.get(S);if(ut.__webglTexture!==void 0&&(s.deleteTexture(ut.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(F.__webglFramebuffer[lt]))for(let at=0;at<F.__webglFramebuffer[lt].length;at++)s.deleteFramebuffer(F.__webglFramebuffer[lt][at]);else s.deleteFramebuffer(F.__webglFramebuffer[lt]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[lt])}else{if(Array.isArray(F.__webglFramebuffer))for(let lt=0;lt<F.__webglFramebuffer.length;lt++)s.deleteFramebuffer(F.__webglFramebuffer[lt]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let lt=0;lt<F.__webglColorRenderbuffer.length;lt++)F.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[lt]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let lt=0,at=S.length;lt<at;lt++){let Nt=n.get(S[lt]);Nt.__webglTexture&&(s.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(S[lt])}n.remove(S),n.remove(C)}let k=0;function Y(){k=0}function D(){let C=k;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),k+=1,C}function H(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function W(C,S){let F=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){let ut=C.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(F,C,S);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function tt(C,S){let F=n.get(C);if(C.version>0&&F.__version!==C.version){Mt(F,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function Q(C,S){let F=n.get(C);if(C.version>0&&F.__version!==C.version){Mt(F,C,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function $(C,S){let F=n.get(C);if(C.version>0&&F.__version!==C.version){Lt(F,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}let ot={[Oi]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[Uc]:s.MIRRORED_REPEAT},rt={[En]:s.NEAREST,[lh]:s.NEAREST_MIPMAP_NEAREST,[Ja]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[kf]:s.LINEAR_MIPMAP_NEAREST,[br]:s.LINEAR_MIPMAP_LINEAR},vt={[Kf]:s.NEVER,[ip]:s.ALWAYS,[Qf]:s.LESS,[Ju]:s.LEQUAL,[jf]:s.EQUAL,[np]:s.GEQUAL,[tp]:s.GREATER,[ep]:s.NOTEQUAL};function q(C,S,F){if(F?(s.texParameteri(C,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ot[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,rt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,rt[S.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==Wn||S.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,E(S.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,E(S.minFilter)),S.minFilter!==En&&S.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ut=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===En||S.minFilter!==Ja&&S.minFilter!==br||S.type===Ui&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===wi&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(C,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function it(C,S){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",b));let ut=S.source,lt=d.get(ut);lt===void 0&&(lt={},d.set(ut,lt));let at=H(S);if(at!==C.__cacheKey){lt[at]===void 0&&(lt[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),lt[at].usedTimes++;let Nt=lt[C.__cacheKey];Nt!==void 0&&(lt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&A(S)),C.__cacheKey=at,C.__webglTexture=lt[at].texture}return F}function Mt(C,S,F){let ut=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=s.TEXTURE_3D);let lt=it(C,S),at=S.source;e.bindTexture(ut,C.__webglTexture,s.TEXTURE0+F);let Nt=n.get(at);if(at.version!==Nt.__version||lt===!0){e.activeTexture(s.TEXTURE0+F);let wt=Te.getPrimaries(Te.workingColorSpace),Ct=S.colorSpace===hn?null:Te.getPrimaries(S.colorSpace),Vt=S.colorSpace===hn||wt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let ne=f(S)&&g(S.image)===!1,ht=x(S.image,ne,!1,i.maxTextureSize);ht=_t(S,ht);let xe=g(ht)||a,ue=r.convert(S.format,S.colorSpace),Qt=r.convert(S.type),Bt=M(S.internalFormat,ue,Qt,S.colorSpace,S.isVideoTexture);q(ut,S,xe);let It,se=S.mipmaps,we=a&&S.isVideoTexture!==!0&&Bt!==Yu,Xe=Nt.__version===void 0||lt===!0,ae=R(S,ht,xe);if(S.isDepthTexture)Bt=s.DEPTH_COMPONENT,a?S.type===Ui?Bt=s.DEPTH_COMPONENT32F:S.type===Di?Bt=s.DEPTH_COMPONENT24:S.type===es?Bt=s.DEPTH24_STENCIL8:Bt=s.DEPTH_COMPONENT16:S.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ns&&Bt===s.DEPTH_COMPONENT&&S.type!==wl&&S.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Di,Qt=r.convert(S.type)),S.format===Bs&&Bt===s.DEPTH_COMPONENT&&(Bt=s.DEPTH_STENCIL,S.type!==es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=es,Qt=r.convert(S.type))),Xe&&(we?e.texStorage2D(s.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,ue,Qt,null));else if(S.isDataTexture)if(se.length>0&&xe){we&&Xe&&e.texStorage2D(s.TEXTURE_2D,ae,Bt,se[0].width,se[0].height);for(let gt=0,U=se.length;gt<U;gt++)It=se[gt],we?e.texSubImage2D(s.TEXTURE_2D,gt,0,0,It.width,It.height,ue,Qt,It.data):e.texImage2D(s.TEXTURE_2D,gt,Bt,It.width,It.height,0,ue,Qt,It.data);S.generateMipmaps=!1}else we?(Xe&&e.texStorage2D(s.TEXTURE_2D,ae,Bt,ht.width,ht.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,ue,Qt,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,ue,Qt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){we&&Xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Bt,se[0].width,se[0].height,ht.depth);for(let gt=0,U=se.length;gt<U;gt++)It=se[gt],S.format!==Xn?ue!==null?we?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,It.width,It.height,ht.depth,ue,It.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,Bt,It.width,It.height,ht.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,It.width,It.height,ht.depth,ue,Qt,It.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,Bt,It.width,It.height,ht.depth,0,ue,Qt,It.data)}else{we&&Xe&&e.texStorage2D(s.TEXTURE_2D,ae,Bt,se[0].width,se[0].height);for(let gt=0,U=se.length;gt<U;gt++)It=se[gt],S.format!==Xn?ue!==null?we?e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,It.width,It.height,ue,It.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,Bt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?e.texSubImage2D(s.TEXTURE_2D,gt,0,0,It.width,It.height,ue,Qt,It.data):e.texImage2D(s.TEXTURE_2D,gt,Bt,It.width,It.height,0,ue,Qt,It.data)}else if(S.isDataArrayTexture)we?(Xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Bt,ht.width,ht.height,ht.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,ue,Qt,ht.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,ue,Qt,ht.data);else if(S.isData3DTexture)we?(Xe&&e.texStorage3D(s.TEXTURE_3D,ae,Bt,ht.width,ht.height,ht.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,ue,Qt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,ue,Qt,ht.data);else if(S.isFramebufferTexture){if(Xe)if(we)e.texStorage2D(s.TEXTURE_2D,ae,Bt,ht.width,ht.height);else{let gt=ht.width,U=ht.height;for(let Et=0;Et<ae;Et++)e.texImage2D(s.TEXTURE_2D,Et,Bt,gt,U,0,ue,Qt,null),gt>>=1,U>>=1}}else if(se.length>0&&xe){we&&Xe&&e.texStorage2D(s.TEXTURE_2D,ae,Bt,se[0].width,se[0].height);for(let gt=0,U=se.length;gt<U;gt++)It=se[gt],we?e.texSubImage2D(s.TEXTURE_2D,gt,0,0,ue,Qt,It):e.texImage2D(s.TEXTURE_2D,gt,Bt,ue,Qt,It);S.generateMipmaps=!1}else we?(Xe&&e.texStorage2D(s.TEXTURE_2D,ae,Bt,ht.width,ht.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Qt,ht)):e.texImage2D(s.TEXTURE_2D,0,Bt,ue,Qt,ht);_(S,xe)&&y(ut),Nt.__version=at.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Lt(C,S,F){if(S.image.length!==6)return;let ut=it(C,S),lt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+F);let at=n.get(lt);if(lt.version!==at.__version||ut===!0){e.activeTexture(s.TEXTURE0+F);let Nt=Te.getPrimaries(Te.workingColorSpace),wt=S.colorSpace===hn?null:Te.getPrimaries(S.colorSpace),Ct=S.colorSpace===hn||Nt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let gt=0;gt<6;gt++)!Vt&&!ne?ht[gt]=x(S.image[gt],!1,!0,i.maxCubemapSize):ht[gt]=ne?S.image[gt].image:S.image[gt],ht[gt]=_t(S,ht[gt]);let xe=ht[0],ue=g(xe)||a,Qt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),It=M(S.internalFormat,Qt,Bt,S.colorSpace),se=a&&S.isVideoTexture!==!0,we=at.__version===void 0||ut===!0,Xe=R(S,xe,ue);q(s.TEXTURE_CUBE_MAP,S,ue);let ae;if(Vt){se&&we&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,It,xe.width,xe.height);for(let gt=0;gt<6;gt++){ae=ht[gt].mipmaps;for(let U=0;U<ae.length;U++){let Et=ae[U];S.format!==Xn?Qt!==null?se?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,0,0,Et.width,Et.height,Qt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,It,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,0,0,Et.width,Et.height,Qt,Bt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,It,Et.width,Et.height,0,Qt,Bt,Et.data)}}}else{ae=S.mipmaps,se&&we&&(ae.length>0&&Xe++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,It,ht[0].width,ht[0].height));for(let gt=0;gt<6;gt++)if(ne){se?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ht[gt].width,ht[gt].height,Qt,Bt,ht[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,It,ht[gt].width,ht[gt].height,0,Qt,Bt,ht[gt].data);for(let U=0;U<ae.length;U++){let bt=ae[U].image[gt].image;se?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,0,0,bt.width,bt.height,Qt,Bt,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,It,bt.width,bt.height,0,Qt,Bt,bt.data)}}else{se?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Qt,Bt,ht[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,It,Qt,Bt,ht[gt]);for(let U=0;U<ae.length;U++){let Et=ae[U];se?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,0,0,Qt,Bt,Et.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,It,Qt,Bt,Et.image[gt])}}}_(S,ue)&&y(s.TEXTURE_CUBE_MAP),at.__version=lt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function At(C,S,F,ut,lt,at){let Nt=r.convert(F.format,F.colorSpace),wt=r.convert(F.type),Ct=M(F.internalFormat,Nt,wt,F.colorSpace);if(!n.get(S).__hasExternalTextures){let ne=Math.max(1,S.width>>at),ht=Math.max(1,S.height>>at);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,Ct,ne,ht,S.depth,0,Nt,wt,null):e.texImage2D(lt,at,Ct,ne,ht,0,Nt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),K(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,lt,n.get(F).__webglTexture,0,ct(S)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,lt,n.get(F).__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(C,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let ut=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(F||K(S)){let lt=S.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Ui?ut=s.DEPTH_COMPONENT32F:lt.type===Di&&(ut=s.DEPTH_COMPONENT24));let at=ct(S);K(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,ut,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,at,ut,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,ut,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let ut=ct(S);F&&K(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,s.DEPTH24_STENCIL8,S.width,S.height):K(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let ut=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let lt=0;lt<ut.length;lt++){let at=ut[lt],Nt=r.convert(at.format,at.colorSpace),wt=r.convert(at.type),Ct=M(at.internalFormat,Nt,wt,at.colorSpace),Vt=ct(S);F&&K(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Ct,S.width,S.height):K(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,Ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let ut=n.get(S.depthTexture).__webglTexture,lt=ct(S);if(S.depthTexture.format===ns)K(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(S.depthTexture.format===Bs)K(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function mt(C){let S=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");pt(S.__webglFramebuffer,C)}else if(F){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]=s.createRenderbuffer(),ft(S.__webglDepthbuffer[ut],C,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),ft(S.__webglDepthbuffer,C,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(C,S,F){let ut=n.get(C);S!==void 0&&At(ut.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&mt(C)}function L(C){let S=C.texture,F=n.get(C),ut=n.get(S);C.addEventListener("dispose",I),C.isWebGLMultipleRenderTargets!==!0&&(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=S.version,o.memory.textures++);let lt=C.isWebGLCubeRenderTarget===!0,at=C.isWebGLMultipleRenderTargets===!0,Nt=g(C)||a;if(lt){F.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(a&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[wt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)F.__webglFramebuffer[wt][Ct]=s.createFramebuffer()}else F.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let wt=0;wt<S.mipmaps.length;wt++)F.__webglFramebuffer[wt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(at)if(i.drawBuffers){let wt=C.texture;for(let Ct=0,Vt=wt.length;Ct<Vt;Ct++){let ne=n.get(wt[Ct]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&K(C)===!1){let wt=at?S:[S];F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Ct=0;Ct<wt.length;Ct++){let Vt=wt[Ct];F.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[Ct]);let ne=r.convert(Vt.format,Vt.colorSpace),ht=r.convert(Vt.type),xe=M(Vt.internalFormat,ne,ht,Vt.colorSpace,C.isXRRenderTarget===!0),ue=ct(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,xe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,F.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),q(s.TEXTURE_CUBE_MAP,S,Nt);for(let wt=0;wt<6;wt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)At(F.__webglFramebuffer[wt][Ct],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ct);else At(F.__webglFramebuffer[wt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);_(S,Nt)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let wt=C.texture;for(let Ct=0,Vt=wt.length;Ct<Vt;Ct++){let ne=wt[Ct],ht=n.get(ne);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),q(s.TEXTURE_2D,ne,Nt),At(F.__webglFramebuffer,C,ne,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,0),_(ne,Nt)&&y(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?wt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(wt,ut.__webglTexture),q(wt,S,Nt),a&&S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)At(F.__webglFramebuffer[Ct],C,S,s.COLOR_ATTACHMENT0,wt,Ct);else At(F.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,wt,0);_(S,Nt)&&y(wt),e.unbindTexture()}C.depthBuffer&&mt(C)}function nt(C){let S=g(C)||a,F=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ut=0,lt=F.length;ut<lt;ut++){let at=F[ut];if(_(at,S)){let Nt=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(at).__webglTexture;e.bindTexture(Nt,wt),y(Nt),e.unbindTexture()}}}function X(C){if(a&&C.samples>0&&K(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],F=C.width,ut=C.height,lt=s.COLOR_BUFFER_BIT,at=[],Nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(C),Ct=C.isWebGLMultipleRenderTargets===!0;if(Ct)for(let Vt=0;Vt<S.length;Vt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Vt=0;Vt<S.length;Vt++){at.push(s.COLOR_ATTACHMENT0+Vt),C.depthBuffer&&at.push(Nt);let ne=wt.__ignoreDepthValues!==void 0?wt.__ignoreDepthValues:!1;if(ne===!1&&(C.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),Ct&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Vt]),ne===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Nt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Nt])),Ct){let ht=n.get(S[Vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,F,ut,0,0,F,ut,lt,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Vt=0;Vt<S.length;Vt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Vt]);let ne=n.get(S[Vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,ne,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}}function ct(C){return Math.min(i.maxSamples,C.samples)}function K(C){let S=n.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function _t(C,S){let F=C.colorSpace,ut=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Hc||F!==Ei&&F!==hn&&(Te.getTransfer(F)===Oe?a===!1?t.has("EXT_sRGB")===!0&&ut===Xn?(C.format=Hc,C.minFilter=cn,C.generateMipmaps=!1):S=qo.sRGBToLinear(S):(ut!==Xn||lt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}this.allocateTextureUnit=D,this.resetTextureUnits=Y,this.setTexture2D=W,this.setTexture2DArray=tt,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=Ut,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=K}function oy(s,t,e){let n=e.isWebGL2;function i(r,o=hn){let a,c=Te.getTransfer(o);if(r===Hi)return s.UNSIGNED_BYTE;if(r===Gu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Vu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===zf)return s.BYTE;if(r===Bf)return s.SHORT;if(r===wl)return s.UNSIGNED_SHORT;if(r===Bu)return s.INT;if(r===Di)return s.UNSIGNED_INT;if(r===Ui)return s.FLOAT;if(r===wi)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Gf)return s.ALPHA;if(r===Xn)return s.RGBA;if(r===Vf)return s.LUMINANCE;if(r===Wf)return s.LUMINANCE_ALPHA;if(r===ns)return s.DEPTH_COMPONENT;if(r===Bs)return s.DEPTH_STENCIL;if(r===Hc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Xf)return s.RED;if(r===Wu)return s.RED_INTEGER;if(r===qf)return s.RG;if(r===Xu)return s.RG_INTEGER;if(r===qu)return s.RGBA_INTEGER;if(r===Ka||r===Qa||r===ja||r===tc)if(c===Oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ka)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ka)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===tc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hh||r===uh||r===dh||r===fh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===hh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===uh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ph||r===mh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ph)return c===Oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===mh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gh||r===xh||r===yh||r===_h||r===vh||r===Mh||r===wh||r===Eh||r===bh||r===Sh||r===Th||r===Ah||r===Rh||r===Ch)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===gh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_h)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Mh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Th)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ah)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rh)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ch)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ec||r===Ph||r===Lh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ec)return c===Oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ph)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yf||r===Ih||r===Dh||r===Uh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ec)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===es?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Jc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;l.inputState.pinching&&d>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kc=class extends Fi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,p=null,x=e.getContextAttributes(),g=null,f=null,_=[],y=[],M=new Z,R=null,E=new ln;E.layers.enable(1),E.viewport=new Re;let b=new ln;b.layers.enable(2),b.viewport=new Re;let I=[E,b],w=new Jc;w.layers.enable(1),w.layers.enable(2);let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=_[q];return it===void 0&&(it=new _r,_[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=_[q];return it===void 0&&(it=new _r,_[q]=it),it.getGripSpace()},this.getHand=function(q){let it=_[q];return it===void 0&&(it=new _r,_[q]=it),it.getHandSpace()};function k(q){let it=y.indexOf(q.inputSource);if(it===-1)return;let Mt=_[it];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,l||o),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",D);for(let q=0;q<_.length;q++){let it=y[q];it!==null&&(y[q]=null,_[q].disconnect(it))}A=null,N=null,t.setRenderTarget(g),m=null,d=null,u=null,i=null,f=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let it={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new In(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let it=null,Mt=null,Lt=null;x.depth&&(Lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=x.stencil?Bs:ns,Mt=x.stencil?es:Di);let At={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new In(d.textureWidth,d.textureHeight,{format:Xn,type:Hi,depthTexture:new jo(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ft=t.properties.get(f);ft.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),vt.setContext(i),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function D(q){for(let it=0;it<q.removed.length;it++){let Mt=q.removed[it],Lt=y.indexOf(Mt);Lt>=0&&(y[Lt]=null,_[Lt].disconnect(Mt))}for(let it=0;it<q.added.length;it++){let Mt=q.added[it],Lt=y.indexOf(Mt);if(Lt===-1){for(let ft=0;ft<_.length;ft++)if(ft>=y.length){y.push(Mt),Lt=ft;break}else if(y[ft]===null){y[ft]=Mt,Lt=ft;break}if(Lt===-1)break}let At=_[Lt];At&&At.connect(Mt)}}let H=new T,W=new T;function tt(q,it,Mt){H.setFromMatrixPosition(it.matrixWorld),W.setFromMatrixPosition(Mt.matrixWorld);let Lt=H.distanceTo(W),At=it.projectionMatrix.elements,ft=Mt.projectionMatrix.elements,pt=At[14]/(At[10]-1),mt=At[14]/(At[10]+1),Ut=(At[9]+1)/At[5],L=(At[9]-1)/At[5],nt=(At[8]-1)/At[0],X=(ft[8]+1)/ft[0],ct=pt*nt,K=pt*X,Ht=Lt/(-nt+X),_t=Ht*-nt;it.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(Ht),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let C=pt+Ht,S=mt+Ht,F=ct-_t,ut=K+(Lt-_t),lt=Ut*mt/S*C,at=L*mt/S*C;q.projectionMatrix.makePerspective(F,ut,lt,at,C,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Q(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;w.near=b.near=E.near=q.near,w.far=b.far=E.far=q.far,(A!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),A=w.near,N=w.far);let it=q.parent,Mt=w.cameras;Q(w,it);for(let Lt=0;Lt<Mt.length;Lt++)Q(Mt[Lt],it);Mt.length===2?tt(w,E,b):w.projectionMatrix.copy(E.projectionMatrix),$(q,w,it)};function $(q,it,Mt){Mt===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let ot=null;function rt(q,it){if(h=it.getViewerPose(l||o),p=it,h!==null){let Mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let Lt=!1;Mt.length!==w.cameras.length&&(w.cameras.length=0,Lt=!0);for(let At=0;At<Mt.length;At++){let ft=Mt[At],pt=null;if(m!==null)pt=m.getViewport(ft);else{let Ut=u.getViewSubImage(d,ft);pt=Ut.viewport,At===0&&(t.setRenderTargetTextures(f,Ut.colorTexture,d.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(f))}let mt=I[At];mt===void 0&&(mt=new ln,mt.layers.enable(At),mt.viewport=new Re,I[At]=mt),mt.matrix.fromArray(ft.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ft.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(pt.x,pt.y,pt.width,pt.height),At===0&&(w.matrix.copy(mt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Lt===!0&&w.cameras.push(mt)}}for(let Mt=0;Mt<_.length;Mt++){let Lt=y[Mt],At=_[Mt];Lt!==null&&At!==void 0&&At.update(Lt,it,l||o)}ot&&ot(q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let vt=new td;vt.setAnimationLoop(rt),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}};function cy(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ju(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,_,y,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),p(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,_,y):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ke&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ke&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap){g.lightMap.value=f.lightMap;let y=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=f.lightMapIntensity*y,e(f.lightMap,g.lightMapTransform)}f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,_,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),t.get(f).envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,_){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&g.clearcoatNormalScale.value.negate())),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ly(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function l(_,y){let M=i[_.id];M===void 0&&(p(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let M=s.createBuffer(),R=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],M=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,b=M.length;E<b;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,A=I.length;w<A;w++){let N=I[w];if(m(N,E,w,R)===!0){let k=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],D=0;for(let H=0;H<Y.length;H++){let W=Y[H],tt=x(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,k+D,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,D),D+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(_,y,M,R){let E=_.value,b=y+"_"+M;if(R[b]===void 0)return typeof E=="number"||typeof E=="boolean"?R[b]=E:R[b]=E.clone(),!0;{let I=R[b];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[b]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(_){let y=_.uniforms,M=0,R=16;for(let b=0,I=y.length;b<I;b++){let w=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,N=w.length;A<N;A++){let k=w[A],Y=Array.isArray(k.value)?k.value:[k.value];for(let D=0,H=Y.length;D<H;D++){let W=Y[D],tt=x(W),Q=M%R;Q!==0&&R-Q<tt.boundary&&(M+=R-Q),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=tt.storage}}}let E=M%R;return E>0&&(M+=R-E),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}var Cr=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),p=new Int32Array(4),x=null,g=null,f=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this._useLegacyLights=!1,this.toneMapping=ii,this.toneMappingExposure=1;let y=this,M=!1,R=0,E=0,b=null,I=-1,w=null,A=new Re,N=new Re,k=null,Y=new yt(0),D=0,H=e.width,W=e.height,tt=1,Q=null,$=null,ot=new Re(0,0,H,W),rt=new Re(0,0,H,W),vt=!1,q=new Rr,it=!1,Mt=!1,Lt=null,At=new Dt,ft=new Z,pt=new T,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ut(){return b===null?tt:1}let L=n;function nt(P,O){for(let G=0;G<P.length;G++){let V=P[G],z=e.getContext(V,O);if(z!==null)return z}return null}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){let O=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&O.shift(),L=nt(O,P),L===null)throw nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let X,ct,K,Ht,_t,C,S,F,ut,lt,at,Nt,wt,Ct,Vt,ne,ht,xe,ue,Qt,Bt,It,se,we;function Xe(){X=new Rg(L),ct=new wg(L,X,t),X.init(ct),It=new oy(L,X,ct),K=new sy(L,X,ct),Ht=new Lg(L),_t=new qx,C=new ry(L,X,K,_t,ct,It,Ht),S=new bg(y),F=new Ag(y),ut=new kp(L,ct),se=new vg(L,X,ut,ct),lt=new Cg(L,ut,Ht,se),at=new Ng(L,lt,ut,Ht),ue=new Ug(L,ct,C),ne=new Eg(_t),Nt=new Xx(y,S,F,X,ct,se,ne),wt=new cy(y,_t),Ct=new $x,Vt=new ty(X,ct),xe=new _g(y,S,F,K,at,d,c),ht=new iy(y,at,ct),we=new ly(L,Ht,ct,K),Qt=new Mg(L,X,Ht,ct),Bt=new Pg(L,X,Ht,ct),Ht.programs=Nt.programs,y.capabilities=ct,y.extensions=X,y.properties=_t,y.renderLists=Ct,y.shadowMap=ht,y.state=K,y.info=Ht}Xe();let ae=new Kc(y,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=X.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=X.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(P){P!==void 0&&(tt=P,this.setSize(H,W,!1))},this.getSize=function(P){return P.set(H,W)},this.setSize=function(P,O,G=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=P,W=O,e.width=Math.floor(P*tt),e.height=Math.floor(O*tt),G===!0&&(e.style.width=P+"px",e.style.height=O+"px"),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(H*tt,W*tt).floor()},this.setDrawingBufferSize=function(P,O,G){H=P,W=O,tt=G,e.width=Math.floor(P*G),e.height=Math.floor(O*G),this.setViewport(0,0,P,O)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(ot)},this.setViewport=function(P,O,G,V){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,O,G,V),K.viewport(A.copy(ot).multiplyScalar(tt).floor())},this.getScissor=function(P){return P.copy(rt)},this.setScissor=function(P,O,G,V){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,O,G,V),K.scissor(N.copy(rt).multiplyScalar(tt).floor())},this.getScissorTest=function(){return vt},this.setScissorTest=function(P){K.setScissorTest(vt=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(P=!0,O=!0,G=!0){let V=0;if(P){let z=!1;if(b!==null){let St=b.texture.format;z=St===qu||St===Xu||St===Wu}if(z){let St=b.texture.type,Ft=St===Hi||St===Di||St===wl||St===es||St===Gu||St===Vu,Xt=xe.getClearColor(),Kt=xe.getClearAlpha(),oe=Xt.r,te=Xt.g,ie=Xt.b;Ft?(m[0]=oe,m[1]=te,m[2]=ie,m[3]=Kt,L.clearBufferuiv(L.COLOR,0,m)):(p[0]=oe,p[1]=te,p[2]=ie,p[3]=Kt,L.clearBufferiv(L.COLOR,0,p))}else V|=L.COLOR_BUFFER_BIT}O&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ct.dispose(),Vt.dispose(),_t.dispose(),S.dispose(),F.dispose(),at.dispose(),se.dispose(),we.dispose(),Nt.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",_n),ae.removeEventListener("sessionend",Ne),Lt&&(Lt.dispose(),Lt=null),vn.stop()};function gt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ht.autoReset,O=ht.enabled,G=ht.autoUpdate,V=ht.needsUpdate,z=ht.type;Xe(),Ht.autoReset=P,ht.enabled=O,ht.autoUpdate=G,ht.needsUpdate=V,ht.type=z}function Et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function bt(P){let O=P.target;O.removeEventListener("dispose",bt),Zt(O)}function Zt(P){Wt(P),_t.remove(P)}function Wt(P){let O=_t.get(P).programs;O!==void 0&&(O.forEach(function(G){Nt.releaseProgram(G)}),P.isShaderMaterial&&Nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,G,V,z,St){O===null&&(O=mt);let Ft=z.isMesh&&z.matrixWorld.determinant()<0,Xt=ef(P,O,G,V,z);K.setMaterial(V,Ft);let Kt=G.index,oe=1;if(V.wireframe===!0){if(Kt=lt.getWireframeAttribute(G),Kt===void 0)return;oe=2}let te=G.drawRange,ie=G.attributes.position,Ze=te.start*oe,Rn=(te.start+te.count)*oe;St!==null&&(Ze=Math.max(Ze,St.start*oe),Rn=Math.min(Rn,(St.start+St.count)*oe)),Kt!==null?(Ze=Math.max(Ze,0),Rn=Math.min(Rn,Kt.count)):ie!=null&&(Ze=Math.max(Ze,0),Rn=Math.min(Rn,ie.count));let on=Rn-Ze;if(on<0||on===1/0)return;se.setup(z,V,Xt,G,Kt);let pi,Ve=Qt;if(Kt!==null&&(pi=ut.get(Kt),Ve=Bt,Ve.setIndex(pi)),z.isMesh)V.wireframe===!0?(K.setLineWidth(V.wireframeLinewidth*Ut()),Ve.setMode(L.LINES)):Ve.setMode(L.TRIANGLES);else if(z.isLine){let ce=V.linewidth;ce===void 0&&(ce=1),K.setLineWidth(ce*Ut()),z.isLineSegments?Ve.setMode(L.LINES):z.isLineLoop?Ve.setMode(L.LINE_LOOP):Ve.setMode(L.LINE_STRIP)}else z.isPoints?Ve.setMode(L.POINTS):z.isSprite&&Ve.setMode(L.TRIANGLES);if(z.isBatchedMesh)Ve.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)Ve.renderInstances(Ze,on,z.count);else if(G.isInstancedBufferGeometry){let ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,qa=Math.min(G.instanceCount,ce);Ve.renderInstances(Ze,on,qa)}else Ve.render(Ze,on)};function De(P,O,G){P.transparent===!0&&P.side===he&&P.forceSinglePass===!1?(P.side=Ke,P.needsUpdate=!0,io(P,O,G),P.side=ri,P.needsUpdate=!0,io(P,O,G),P.side=he):io(P,O,G)}this.compile=function(P,O,G=null){G===null&&(G=P),g=Vt.get(G),g.init(),_.push(g),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),P!==G&&P.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights(y._useLegacyLights);let V=new Set;return P.traverse(function(z){let St=z.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){let Xt=St[Ft];De(Xt,G,z),V.add(Xt)}else De(St,G,z),V.add(St)}),_.pop(),g=null,V},this.compileAsync=function(P,O,G=null){let V=this.compile(P,O,G);return new Promise(z=>{function St(){if(V.forEach(function(Ft){_t.get(Ft).currentProgram.isReady()&&V.delete(Ft)}),V.size===0){z(P);return}setTimeout(St,10)}X.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ue=null;function rn(P){Ue&&Ue(P)}function _n(){vn.stop()}function Ne(){vn.start()}let vn=new td;vn.setAnimationLoop(rn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(P){Ue=P,ae.setAnimationLoop(P),P===null?vn.stop():vn.start()},ae.addEventListener("sessionstart",_n),ae.addEventListener("sessionend",Ne),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,O,b),g=Vt.get(P,_.length),g.init(),_.push(g),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(At),Mt=this.localClippingEnabled,it=ne.init(this.clippingPlanes,Mt),x=Ct.get(P,f.length),x.init(),f.push(x),jn(P,O,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Q,$),this.info.render.frame++,it===!0&&ne.beginShadows();let G=g.state.shadowsArray;if(ht.render(G,P,O),it===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),xe.render(x,P),g.setupLights(y._useLegacyLights),O.isArrayCamera){let V=O.cameras;for(let z=0,St=V.length;z<St;z++){let Ft=V[z];Ql(x,P,Ft,Ft.viewport)}}else Ql(x,P,O);b!==null&&(C.updateMultisampleRenderTarget(b),C.updateRenderTargetMipmap(b)),P.isScene===!0&&P.onAfterRender(y,P,O),se.resetDefaultState(),I=-1,w=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function jn(P,O,G,V){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)G=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||q.intersectsSprite(P)){V&&pt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(At);let Ft=at.update(P),Xt=P.material;Xt.visible&&x.push(P,Ft,Xt,G,pt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||q.intersectsObject(P))){let Ft=at.update(P),Xt=P.material;if(V&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),pt.copy(P.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),pt.copy(Ft.boundingSphere.center)),pt.applyMatrix4(P.matrixWorld).applyMatrix4(At)),Array.isArray(Xt)){let Kt=Ft.groups;for(let oe=0,te=Kt.length;oe<te;oe++){let ie=Kt[oe],Ze=Xt[ie.materialIndex];Ze&&Ze.visible&&x.push(P,Ft,Ze,G,pt.z,ie)}}else Xt.visible&&x.push(P,Ft,Xt,G,pt.z,null)}}let St=P.children;for(let Ft=0,Xt=St.length;Ft<Xt;Ft++)jn(St[Ft],O,G,V)}function Ql(P,O,G,V){let z=P.opaque,St=P.transmissive,Ft=P.transparent;g.setupLightsView(G),it===!0&&ne.setGlobalState(y.clippingPlanes,G),St.length>0&&tf(z,St,O,G),V&&K.viewport(A.copy(V)),z.length>0&&no(z,O,G),St.length>0&&no(St,O,G),Ft.length>0&&no(Ft,O,G),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function tf(P,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let St=ct.isWebGL2;Lt===null&&(Lt=new In(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")?wi:Hi,minFilter:br,samples:St?4:0})),y.getDrawingBufferSize(ft),St?Lt.setSize(ft.x,ft.y):Lt.setSize(Wo(ft.x),Wo(ft.y));let Ft=y.getRenderTarget();y.setRenderTarget(Lt),y.getClearColor(Y),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let Xt=y.toneMapping;y.toneMapping=ii,no(P,G,V),C.updateMultisampleRenderTarget(Lt),C.updateRenderTargetMipmap(Lt);let Kt=!1;for(let oe=0,te=O.length;oe<te;oe++){let ie=O[oe],Ze=ie.object,Rn=ie.geometry,on=ie.material,pi=ie.group;if(on.side===he&&Ze.layers.test(V.layers)){let Ve=on.side;on.side=Ke,on.needsUpdate=!0,jl(Ze,G,V,Rn,on,pi),on.side=Ve,on.needsUpdate=!0,Kt=!0}}Kt===!0&&(C.updateMultisampleRenderTarget(Lt),C.updateRenderTargetMipmap(Lt)),y.setRenderTarget(Ft),y.setClearColor(Y,D),y.toneMapping=Xt}function no(P,O,G){let V=O.isScene===!0?O.overrideMaterial:null;for(let z=0,St=P.length;z<St;z++){let Ft=P[z],Xt=Ft.object,Kt=Ft.geometry,oe=V===null?Ft.material:V,te=Ft.group;Xt.layers.test(G.layers)&&jl(Xt,O,G,Kt,oe,te)}}function jl(P,O,G,V,z,St){P.onBeforeRender(y,O,G,V,z,St),P.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(y,O,G,V,P,St),z.transparent===!0&&z.side===he&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,y.renderBufferDirect(G,O,V,z,P,St),z.side=ri,z.needsUpdate=!0,y.renderBufferDirect(G,O,V,z,P,St),z.side=he):y.renderBufferDirect(G,O,V,z,P,St),P.onAfterRender(y,O,G,V,z,St)}function io(P,O,G){O.isScene!==!0&&(O=mt);let V=_t.get(P),z=g.state.lights,St=g.state.shadowsArray,Ft=z.state.version,Xt=Nt.getParameters(P,z.state,St,O,G),Kt=Nt.getProgramCacheKey(Xt),oe=V.programs;V.environment=P.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(P.isMeshStandardMaterial?F:S).get(P.envMap||V.environment),oe===void 0&&(P.addEventListener("dispose",bt),oe=new Map,V.programs=oe);let te=oe.get(Kt);if(te!==void 0){if(V.currentProgram===te&&V.lightsStateVersion===Ft)return eh(P,Xt),te}else Xt.uniforms=Nt.getUniforms(P),P.onBuild(G,Xt,y),P.onBeforeCompile(Xt,y),te=Nt.acquireProgram(Xt,Kt),oe.set(Kt,te),V.uniforms=Xt.uniforms;let ie=V.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ie.clippingPlanes=ne.uniform),eh(P,Xt),V.needsLights=sf(P),V.lightsStateVersion=Ft,V.needsLights&&(ie.ambientLightColor.value=z.state.ambient,ie.lightProbe.value=z.state.probe,ie.directionalLights.value=z.state.directional,ie.directionalLightShadows.value=z.state.directionalShadow,ie.spotLights.value=z.state.spot,ie.spotLightShadows.value=z.state.spotShadow,ie.rectAreaLights.value=z.state.rectArea,ie.ltc_1.value=z.state.rectAreaLTC1,ie.ltc_2.value=z.state.rectAreaLTC2,ie.pointLights.value=z.state.point,ie.pointLightShadows.value=z.state.pointShadow,ie.hemisphereLights.value=z.state.hemi,ie.directionalShadowMap.value=z.state.directionalShadowMap,ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ie.spotShadowMap.value=z.state.spotShadowMap,ie.spotLightMatrix.value=z.state.spotLightMatrix,ie.spotLightMap.value=z.state.spotLightMap,ie.pointShadowMap.value=z.state.pointShadowMap,ie.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=te,V.uniformsList=null,te}function th(P){if(P.uniformsList===null){let O=P.currentProgram.getUniforms();P.uniformsList=Fs.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function eh(P,O){let G=_t.get(P);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function ef(P,O,G,V,z){O.isScene!==!0&&(O=mt),C.resetTextureUnits();let St=O.fog,Ft=V.isMeshStandardMaterial?O.environment:null,Xt=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ei,Kt=(V.isMeshStandardMaterial?F:S).get(V.envMap||Ft),oe=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,te=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ie=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,Rn=!!G.morphAttributes.color,on=ii;V.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(on=y.toneMapping);let pi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ve=pi!==void 0?pi.length:0,ce=_t.get(V),qa=g.state.lights;if(it===!0&&(Mt===!0||P!==w)){let Un=P===w&&V.id===I;ne.setState(V,P,Un)}let qe=!1;V.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==qa.state.version||ce.outputColorSpace!==Xt||z.isBatchedMesh&&ce.batching===!1||!z.isBatchedMesh&&ce.batching===!0||z.isInstancedMesh&&ce.instancing===!1||!z.isInstancedMesh&&ce.instancing===!0||z.isSkinnedMesh&&ce.skinning===!1||!z.isSkinnedMesh&&ce.skinning===!0||z.isInstancedMesh&&ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ce.instancingColor===!1&&z.instanceColor!==null||ce.envMap!==Kt||V.fog===!0&&ce.fog!==St||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==ne.numPlanes||ce.numIntersection!==ne.numIntersection)||ce.vertexAlphas!==oe||ce.vertexTangents!==te||ce.morphTargets!==ie||ce.morphNormals!==Ze||ce.morphColors!==Rn||ce.toneMapping!==on||ct.isWebGL2===!0&&ce.morphTargetsCount!==Ve)&&(qe=!0):(qe=!0,ce.__version=V.version);let Xi=ce.currentProgram;qe===!0&&(Xi=io(V,O,z));let nh=!1,rr=!1,Ya=!1,fn=Xi.getUniforms(),qi=ce.uniforms;if(K.useProgram(Xi.program)&&(nh=!0,rr=!0,Ya=!0),V.id!==I&&(I=V.id,rr=!0),nh||w!==P){fn.setValue(L,"projectionMatrix",P.projectionMatrix),fn.setValue(L,"viewMatrix",P.matrixWorldInverse);let Un=fn.map.cameraPosition;Un!==void 0&&Un.setValue(L,pt.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&fn.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fn.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,rr=!0,Ya=!0)}if(z.isSkinnedMesh){fn.setOptional(L,z,"bindMatrix"),fn.setOptional(L,z,"bindMatrixInverse");let Un=z.skeleton;Un&&(ct.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),fn.setValue(L,"boneTexture",Un.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&(fn.setOptional(L,z,"batchingTexture"),fn.setValue(L,"batchingTexture",z._matricesTexture,C));let $a=G.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0&&ct.isWebGL2===!0)&&ue.update(z,G,Xi),(rr||ce.receiveShadow!==z.receiveShadow)&&(ce.receiveShadow=z.receiveShadow,fn.setValue(L,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qi.envMap.value=Kt,qi.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),rr&&(fn.setValue(L,"toneMappingExposure",y.toneMappingExposure),ce.needsLights&&nf(qi,Ya),St&&V.fog===!0&&wt.refreshFogUniforms(qi,St),wt.refreshMaterialUniforms(qi,V,tt,W,Lt),Fs.upload(L,th(ce),qi,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(L,th(ce),qi,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fn.setValue(L,"center",z.center),fn.setValue(L,"modelViewMatrix",z.modelViewMatrix),fn.setValue(L,"normalMatrix",z.normalMatrix),fn.setValue(L,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Un=V.uniformsGroups;for(let Za=0,rf=Un.length;Za<rf;Za++)if(ct.isWebGL2){let ih=Un[Za];we.update(ih,Xi),we.bind(ih,Xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xi}function nf(P,O){P.ambientLightColor.needsUpdate=O,P.lightProbe.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function sf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(P,O,G){_t.get(P.texture).__webglTexture=O,_t.get(P.depthTexture).__webglTexture=G;let V=_t.get(P);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,O){let G=_t.get(P);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(P,O=0,G=0){b=P,R=O,E=G;let V=!0,z=null,St=!1,Ft=!1;if(P){let Kt=_t.get(P);Kt.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(L.FRAMEBUFFER,null),V=!1):Kt.__webglFramebuffer===void 0?C.setupRenderTarget(P):Kt.__hasExternalTextures&&C.rebindTextures(P,_t.get(P.texture).__webglTexture,_t.get(P.depthTexture).__webglTexture);let oe=P.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ft=!0);let te=_t.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(te[O])?z=te[O][G]:z=te[O],St=!0):ct.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?z=_t.get(P).__webglMultisampledFramebuffer:Array.isArray(te)?z=te[G]:z=te,A.copy(P.viewport),N.copy(P.scissor),k=P.scissorTest}else A.copy(ot).multiplyScalar(tt).floor(),N.copy(rt).multiplyScalar(tt).floor(),k=vt;if(K.bindFramebuffer(L.FRAMEBUFFER,z)&&ct.drawBuffers&&V&&K.drawBuffers(P,z),K.viewport(A),K.scissor(N),K.setScissorTest(k),St){let Kt=_t.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Kt.__webglTexture,G)}else if(Ft){let Kt=_t.get(P.texture),oe=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,G||0,oe)}I=-1},this.readRenderTargetPixels=function(P,O,G,V,z,St,Ft){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=_t.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){K.bindFramebuffer(L.FRAMEBUFFER,Xt);try{let Kt=P.texture,oe=Kt.format,te=Kt.type;if(oe!==Xn&&It.convert(oe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ie=te===wi&&(X.has("EXT_color_buffer_half_float")||ct.isWebGL2&&X.has("EXT_color_buffer_float"));if(te!==Hi&&It.convert(te)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(te===Ui&&(ct.isWebGL2||X.has("OES_texture_float")||X.has("WEBGL_color_buffer_float")))&&!ie){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-V&&G>=0&&G<=P.height-z&&L.readPixels(O,G,V,z,It.convert(oe),It.convert(te),St)}finally{let Kt=b!==null?_t.get(b).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Kt)}}},this.copyFramebufferToTexture=function(P,O,G=0){let V=Math.pow(2,-G),z=Math.floor(O.image.width*V),St=Math.floor(O.image.height*V);C.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,P.x,P.y,z,St),K.unbindTexture()},this.copyTextureToTexture=function(P,O,G,V=0){let z=O.image.width,St=O.image.height,Ft=It.convert(G.format),Xt=It.convert(G.type);C.setTexture2D(G,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,V,P.x,P.y,z,St,Ft,Xt,O.image.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,V,P.x,P.y,O.mipmaps[0].width,O.mipmaps[0].height,Ft,O.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,V,P.x,P.y,Ft,Xt,O.image),V===0&&G.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(P,O,G,V,z=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=P.max.x-P.min.x+1,Ft=P.max.y-P.min.y+1,Xt=P.max.z-P.min.z+1,Kt=It.convert(V.format),oe=It.convert(V.type),te;if(V.isData3DTexture)C.setTexture3D(V,0),te=L.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)C.setTexture2DArray(V,0),te=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let ie=L.getParameter(L.UNPACK_ROW_LENGTH),Ze=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),pi=L.getParameter(L.UNPACK_SKIP_IMAGES),Ve=G.isCompressedTexture?G.mipmaps[z]:G.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,P.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,P.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,P.min.z),G.isDataTexture||G.isData3DTexture?L.texSubImage3D(te,z,O.x,O.y,O.z,St,Ft,Xt,Kt,oe,Ve.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(te,z,O.x,O.y,O.z,St,Ft,Xt,Kt,Ve.data)):L.texSubImage3D(te,z,O.x,O.y,O.z,St,Ft,Xt,Kt,oe,Ve),L.pixelStorei(L.UNPACK_ROW_LENGTH,ie),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,pi),z===0&&V.generateMipmaps&&L.generateMipmap(te),K.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),K.unbindTexture()},this.resetState=function(){R=0,E=0,b=null,K.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===El?"display-p3":"srgb",e.unpackColorSpace=Te.workingColorSpace===ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===de?is:$u}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===is?de:Ei}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Qc=class extends Cr{};Qc.prototype.isWebGL1Renderer=!0;var ta=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},jc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new T,ea=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ss=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cs,hr=new T,Ps=new T,Ls=new T,Is=new Z,ur=new Z,od=new Dt,Ao=new T,dr=new T,Ro=new T,bu=new Z,Sc=new Z,Su=new Z,qs=class extends dn{constructor(t=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jc(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new ea(n,3,0,!1)),Cs.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Co(Ao.set(-.5,-.5,0),Ls,o,Ps,i,r),Co(dr.set(.5,-.5,0),Ls,o,Ps,i,r),Co(Ro.set(.5,.5,0),Ls,o,Ps,i,r),bu.set(0,0),Sc.set(1,0),Su.set(1,1);let a=t.ray.intersectTriangle(Ao,dr,Ro,!1,hr);if(a===null&&(Co(dr.set(-.5,.5,0),Ls,o,Ps,i,r),Sc.set(0,1),a=t.ray.intersectTriangle(Ao,Ro,dr,!1,hr),a===null))return;let c=t.ray.origin.distanceTo(hr);c<t.near||c>t.far||e.push({distance:c,point:hr.clone(),uv:ts.getInterpolation(hr,Ao,dr,Ro,bu,Sc,Su,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Co(s,t,e,n,i,r){Is.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ur.x=r*Is.x-i*Is.y,ur.y=i*Is.x+r*Is.y):ur.copy(Is),s.copy(t),s.x+=ur.x,s.y+=ur.y,s.applyMatrix4(od)}var na=class extends He{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Dt,Tu=new Dt,Po=[],Au=new qn,hy=new Dt,fr=new dt,pr=new ki,Yn=class extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Au.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),pr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),Tu.multiplyMatrices(n,Ds),fr.matrixWorld=Tu,fr.raycast(t,Po);for(let o=0,a=Po.length;o<a;o++){let c=Po[o];c.instanceId=r,c.object=this,e.push(c)}Po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oi=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new Dt,tl=new Tr,Lo=new ki,Io=new T,Si=class extends dn{constructor(t=new me,e=new oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Ru.copy(i).invert(),tl.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=d,x=m;p<x;p++){let g=l.getX(p);Io.fromBufferAttribute(u,g),Cu(Io,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=d,x=m;p<x;p++)Io.fromBufferAttribute(u,p),Cu(Io,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cu(s,t,e,n,i,r,o){let a=tl.distanceSqToPoint(s);if(a<e){let c=new T;tl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var nn=class extends Hn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Z:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,i=[],r=[],o=[],a=new T,c=new Dt;for(let m=0;m<=t;m++){let p=m/t;i[m]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(je(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(je(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],m*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends On{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new Z,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends Pr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tl(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Do=new T,Tc=new Tl,Ac=new Tl,Rc=new Tl,Fn=class extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new T){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Do.subVectors(i[0],i[1]).add(i[0]),l=Do);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Do.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),Ac.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),Rc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ac.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Rc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(c),Ac.calc(c),Rc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function uy(s,t){let e=1-s;return e*e*t}function dy(s,t){return 2*(1-s)*s*t}function fy(s,t){return s*s*t}function vr(s,t,e,n){return uy(s,t)+dy(s,e)+fy(s,n)}function py(s,t){let e=1-s;return e*e*e*t}function my(s,t){let e=1-s;return 3*e*e*s*t}function gy(s,t){return 3*(1-s)*s*s*t}function xy(s,t){return s*s*s*t}function Mr(s,t,e,n,i){return py(s,t)+my(s,e)+gy(s,n)+xy(s,i)}var ia=class extends On{constructor(t=new Z,e=new Z,n=new Z,i=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Z){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends On{constructor(t=new T,e=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new T){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y),Mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends On{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends On{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends On{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends On{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y),vr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Pu(a,c.x,l.x,h.x,u.x),Pu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Z().fromArray(i))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:Fn,CubicBezierCurve:ia,CubicBezierCurve3:nl,EllipseCurve:Pr,LineCurve:sa,LineCurve3:il,QuadraticBezierCurve:ra,QuadraticBezierCurve3:oa,SplineCurve:aa}),sl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ca[i.type]().fromJSON(i))}return this}},Lr=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new Z(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ra(this.currentPoint.clone(),new Z(t,e),new Z(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ia(this.currentPoint.clone(),new Z(t,e),new Z(n,i),new Z(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Pr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ir=class s extends me{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=je(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new T,d=new Z,m=new T,p=new T,x=new T,g=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-g,m.z=f*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-g,m.z=f*0,p.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),R=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),a.push(d.x,d.y);let b=c[3*E+0]*M,I=c[3*E+1],w=c[3*E+0]*R;l.push(b,I,w)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,R=M,E=M+t.length,b=M+t.length+1,I=M+1;r.push(R,E,I),r.push(b,I,E)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},rs=class s extends Ir{constructor(t=1,e=1,n=4,i=8){let r=new Lr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Ti=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new T,h=new Z;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},et=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],m=[],p=0,x=[],g=n/2,f=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(m,2));function _(){let M=new T,R=new T,E=0,b=(e-t)/n;for(let I=0;I<=r;I++){let w=[],A=I/r,N=A*(e-t)+t;for(let k=0;k<=i;k++){let Y=k/i,D=Y*c+a,H=Math.sin(D),W=Math.cos(D);R.x=N*H,R.y=-A*n+g,R.z=N*W,u.push(R.x,R.y,R.z),M.set(H,b,W).normalize(),d.push(M.x,M.y,M.z),m.push(Y,1-A),w.push(p++)}x.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){let A=x[w][I],N=x[w+1][I],k=x[w+1][I+1],Y=x[w][I+1];h.push(A,N,Y),h.push(N,k,Y),E+=6}l.addGroup(f,E,0),f+=E}function y(M){let R=p,E=new Z,b=new T,I=0,w=M===!0?t:e,A=M===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*A,0),d.push(0,A,0),m.push(.5,.5),p++;let N=p;for(let k=0;k<=i;k++){let D=k/i*c+a,H=Math.cos(D),W=Math.sin(D);b.x=w*W,b.y=g*A,b.z=w*H,u.push(b.x,b.y,b.z),d.push(0,A,0),E.x=H*.5+.5,E.y=W*.5*A+.5,m.push(E.x,E.y),p++}for(let k=0;k<i;k++){let Y=R+k,D=N+k;M===!0?h.push(D,D+1,Y):h.push(D+1,D,Y),I+=3}l.addGroup(f,I,M===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Le=class s extends et{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rl=class s extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new T,M=new T,R=new T;for(let E=0;E<e.length;E+=3)m(e[E+0],y),m(e[E+1],M),m(e[E+2],R),c(y,M,R,_)}function c(_,y,M,R){let E=R+1,b=[];for(let I=0;I<=E;I++){b[I]=[];let w=_.clone().lerp(M,I/E),A=y.clone().lerp(M,I/E),N=E-I;for(let k=0;k<=N;k++)k===0&&I===E?b[I][k]=w:b[I][k]=w.clone().lerp(A,k/N)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){let A=Math.floor(w/2);w%2===0?(d(b[I][A+1]),d(b[I+1][A]),d(b[I][A])):(d(b[I][A+1]),d(b[I+1][A+1]),d(b[I+1][A]))}}function l(_){let y=new T;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new T;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=g(_)/2/Math.PI+.5,R=f(_)/Math.PI+.5;o.push(M,1-R)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],R=o[_+4],E=Math.max(y,M,R),b=Math.min(y,M,R);E>.9&&b<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function m(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new T,y=new T,M=new T,R=new T,E=new Z,b=new Z,I=new Z;for(let w=0,A=0;w<r.length;w+=9,A+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),E.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),I.set(o[A+4],o[A+5]),R.copy(_).add(y).add(M).divideScalar(3);let N=g(R);x(E,A+0,_,N),x(b,A+2,y,N),x(I,A+4,M,N)}}function x(_,y,M,R){R<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Dr=class extends Lr{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Lr().fromJSON(i))}return this}},yy={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ad(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,m;if(n&&(r=Ey(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return Ur(r,o,e,a,c,m,0),o}};function ad(s,t,e,n,i){let r,o;if(i===Uy(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Lu(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lu(r,s[r],s[r+1],o);return o&&xa(o,o.next)&&(Hr(o),o=o.next),o}function os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(xa(e,e.next)||We(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ry(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?vy(s,n,i,r):_y(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Hr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=My(os(s),t,e),Ur(s,t,e,n,i,r,2)):o===2&&wy(s,t,e,n,i,r):Ur(os(s),t,e,n,i,r,1);break}}}function _y(s){let t=s.prev,e=s,n=s.next;if(We(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=m&&Hs(i,a,r,c,o,l,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vy(s,t,e,n){let i=s.prev,r=s,o=s.next;if(We(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,f=ol(m,p,t,e,n),_=ol(x,g,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=f&&M&&M.z<=_;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Hs(a,h,c,u,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Hs(a,h,c,u,l,d,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Hs(a,h,c,u,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Hs(a,h,c,u,l,d,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function My(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!xa(i,r)&&cd(i,n,n.next,r)&&Nr(i,r)&&Nr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hr(n),Hr(n.next),n=s=r),n=n.next}while(n!==s);return os(n)}function wy(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ly(o,a)){let c=ld(o,a);o=os(o,o.next),c=os(c,c.next),Ur(o,t,e,n,i,r,0),Ur(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ey(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=ad(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Py(l));for(i.sort(by),r=0;r<i.length;r++)e=Sy(i[r],e);return e}function by(s,t){return s.x-t.x}function Sy(s,t){let e=Ty(s,t);if(!e)return t;let n=ld(e,s);return os(n,n.next),os(e,e.next)}function Ty(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Hs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Nr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Ay(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Ay(s,t){return We(s.prev,s,t.prev)<0&&We(t.next,s,s.next)<0}function Ry(s,t,e,n){let i=s;do i.z===0&&(i.z=ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Cy(i)}function Cy(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Py(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Hs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ly(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Iy(s,t)&&(Nr(s,t)&&Nr(t,s)&&Dy(s,t)&&(We(s.prev,s,t.prev)||We(s,t.prev,t))||xa(s,t)&&We(s.prev,s,s.next)>0&&We(t.prev,t,t.next)>0)}function We(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function xa(s,t){return s.x===t.x&&s.y===t.y}function cd(s,t,e,n){let i=No(We(s,t,e)),r=No(We(s,t,n)),o=No(We(e,n,s)),a=No(We(e,n,t));return!!(i!==r&&o!==a||i===0&&Uo(s,e,t)||r===0&&Uo(s,n,t)||o===0&&Uo(e,s,n)||a===0&&Uo(e,t,n))}function Uo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function No(s){return s>0?1:s<0?-1:0}function Iy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Nr(s,t){return We(s.prev,s,s.next)<0?We(s,t,s.next)>=0&&We(s,s.prev,t)>=0:We(s,t,s.prev)<0||We(s,s.next,t)<0}function Dy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ld(s,t){let e=new al(s.i,s.x,s.y),n=new al(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(s,t,e,n){let i=new al(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function al(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Iu(t),Du(n,t);let o=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Du(n,e[c]);let a=yy.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Iu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Du(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var la=class s extends me{constructor(t=new Dr([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ny,y,M=!1,R,E,b,I;f&&(y=f.getSpacedPoints(h),M=!0,d=!1,R=f.computeFrenetFrames(h,!1),E=new T,b=new T,I=new T),d||(g=0,m=0,p=0,x=0);let w=a.extractPoints(l),A=w.shape,N=w.holes;if(!wr.isClockWise(A)){A=A.reverse();for(let L=0,nt=N.length;L<nt;L++){let X=N[L];wr.isClockWise(X)&&(N[L]=X.reverse())}}let Y=wr.triangulateShape(A,N),D=A;for(let L=0,nt=N.length;L<nt;L++){let X=N[L];A=A.concat(X)}function H(L,nt,X){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(nt,X)}let W=A.length,tt=Y.length;function Q(L,nt,X){let ct,K,Ht,_t=L.x-nt.x,C=L.y-nt.y,S=X.x-L.x,F=X.y-L.y,ut=_t*_t+C*C,lt=_t*F-C*S;if(Math.abs(lt)>Number.EPSILON){let at=Math.sqrt(ut),Nt=Math.sqrt(S*S+F*F),wt=nt.x-C/at,Ct=nt.y+_t/at,Vt=X.x-F/Nt,ne=X.y+S/Nt,ht=((Vt-wt)*F-(ne-Ct)*S)/(_t*F-C*S);ct=wt+_t*ht-L.x,K=Ct+C*ht-L.y;let xe=ct*ct+K*K;if(xe<=2)return new Z(ct,K);Ht=Math.sqrt(xe/2)}else{let at=!1;_t>Number.EPSILON?S>Number.EPSILON&&(at=!0):_t<-Number.EPSILON?S<-Number.EPSILON&&(at=!0):Math.sign(C)===Math.sign(F)&&(at=!0),at?(ct=-C,K=_t,Ht=Math.sqrt(ut)):(ct=_t,K=C,Ht=Math.sqrt(ut/2))}return new Z(ct/Ht,K/Ht)}let $=[];for(let L=0,nt=D.length,X=nt-1,ct=L+1;L<nt;L++,X++,ct++)X===nt&&(X=0),ct===nt&&(ct=0),$[L]=Q(D[L],D[X],D[ct]);let ot=[],rt,vt=$.concat();for(let L=0,nt=N.length;L<nt;L++){let X=N[L];rt=[];for(let ct=0,K=X.length,Ht=K-1,_t=ct+1;ct<K;ct++,Ht++,_t++)Ht===K&&(Ht=0),_t===K&&(_t=0),rt[ct]=Q(X[ct],X[Ht],X[_t]);ot.push(rt),vt=vt.concat(rt)}for(let L=0;L<g;L++){let nt=L/g,X=m*Math.cos(nt*Math.PI/2),ct=p*Math.sin(nt*Math.PI/2)+x;for(let K=0,Ht=D.length;K<Ht;K++){let _t=H(D[K],$[K],ct);At(_t.x,_t.y,-X)}for(let K=0,Ht=N.length;K<Ht;K++){let _t=N[K];rt=ot[K];for(let C=0,S=_t.length;C<S;C++){let F=H(_t[C],rt[C],ct);At(F.x,F.y,-X)}}}let q=p+x;for(let L=0;L<W;L++){let nt=d?H(A[L],vt[L],q):A[L];M?(b.copy(R.normals[0]).multiplyScalar(nt.x),E.copy(R.binormals[0]).multiplyScalar(nt.y),I.copy(y[0]).add(b).add(E),At(I.x,I.y,I.z)):At(nt.x,nt.y,0)}for(let L=1;L<=h;L++)for(let nt=0;nt<W;nt++){let X=d?H(A[nt],vt[nt],q):A[nt];M?(b.copy(R.normals[L]).multiplyScalar(X.x),E.copy(R.binormals[L]).multiplyScalar(X.y),I.copy(y[L]).add(b).add(E),At(I.x,I.y,I.z)):At(X.x,X.y,u/h*L)}for(let L=g-1;L>=0;L--){let nt=L/g,X=m*Math.cos(nt*Math.PI/2),ct=p*Math.sin(nt*Math.PI/2)+x;for(let K=0,Ht=D.length;K<Ht;K++){let _t=H(D[K],$[K],ct);At(_t.x,_t.y,u+X)}for(let K=0,Ht=N.length;K<Ht;K++){let _t=N[K];rt=ot[K];for(let C=0,S=_t.length;C<S;C++){let F=H(_t[C],rt[C],ct);M?At(F.x,F.y+y[h-1].y,y[h-1].x+X):At(F.x,F.y,u+X)}}}it(),Mt();function it(){let L=i.length/3;if(d){let nt=0,X=W*nt;for(let ct=0;ct<tt;ct++){let K=Y[ct];ft(K[2]+X,K[1]+X,K[0]+X)}nt=h+g*2,X=W*nt;for(let ct=0;ct<tt;ct++){let K=Y[ct];ft(K[0]+X,K[1]+X,K[2]+X)}}else{for(let nt=0;nt<tt;nt++){let X=Y[nt];ft(X[2],X[1],X[0])}for(let nt=0;nt<tt;nt++){let X=Y[nt];ft(X[0]+W*h,X[1]+W*h,X[2]+W*h)}}n.addGroup(L,i.length/3-L,0)}function Mt(){let L=i.length/3,nt=0;Lt(D,nt),nt+=D.length;for(let X=0,ct=N.length;X<ct;X++){let K=N[X];Lt(K,nt),nt+=K.length}n.addGroup(L,i.length/3-L,1)}function Lt(L,nt){let X=L.length;for(;--X>=0;){let ct=X,K=X-1;K<0&&(K=L.length-1);for(let Ht=0,_t=h+g*2;Ht<_t;Ht++){let C=W*Ht,S=W*(Ht+1),F=nt+ct+C,ut=nt+K+C,lt=nt+K+S,at=nt+ct+S;pt(F,ut,lt,at)}}}function At(L,nt,X){c.push(L),c.push(nt),c.push(X)}function ft(L,nt,X){mt(L),mt(nt),mt(X);let ct=i.length/3,K=_.generateTopUV(n,i,ct-3,ct-2,ct-1);Ut(K[0]),Ut(K[1]),Ut(K[2])}function pt(L,nt,X,ct){mt(L),mt(nt),mt(ct),mt(nt),mt(X),mt(ct);let K=i.length/3,Ht=_.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);Ut(Ht[0]),Ut(Ht[1]),Ut(Ht[3]),Ut(Ht[1]),Ut(Ht[2]),Ut(Ht[3])}function mt(L){i.push(c[L*3+0]),i.push(c[L*3+1]),i.push(c[L*3+2])}function Ut(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ca[i.type]().fromJSON(i)),new s(n,t.options)}},Ny={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Z(r,o),new Z(a,c),new Z(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],m=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Z(o,1-c),new Z(l,1-u),new Z(d,1-p),new Z(x,1-f)]:[new Z(a,1-c),new Z(h,1-u),new Z(m,1-p),new Z(g,1-f)]}};function Hy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Me=class s extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ys=class s extends me{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,m=new T,p=new Z;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let f=r+g/n*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let f=0;f<n;f++){let _=f+g,y=_,M=_+n+1,R=_+n+2,E=_+1;a.push(y,M,E),a.push(M,R,E)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ee=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new T,d=new T,m=[],p=[],x=[],g=[];for(let f=0;f<=n;f++){let _=[],y=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+M,1-y),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let y=h[f][_+1],M=h[f][_],R=h[f+1][_],E=h[f+1][_+1];(f!==0||o>0)&&m.push(y,M,E),(f!==n-1||c<Math.PI)&&m.push(M,R,E)}this.setIndex(m),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ge=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new T,u=new T,d=new T;for(let m=0;m<=n;m++)for(let p=0;p<=i;p++){let x=p/i*r,g=m/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=i;p++){let x=(i+1)*m+p-1,g=(i+1)*(m-1)+p-1,f=(i+1)*(m-1)+p,_=(i+1)*m+p;o.push(x,g,_),o.push(g,f,_)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $s=class s extends me{constructor(t=new oa(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,c=new T,l=new Z,h=new T,u=[],d=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(m,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),f()}function g(y){h=t.getPointAt(y/e,h);let M=o.normals[y],R=o.binormals[y];for(let E=0;E<=i;E++){let b=E/i*Math.PI*2,I=Math.sin(b),w=-Math.cos(b);c.x=w*M.x+I*R.x,c.y=w*M.y+I*R.y,c.z=w*M.z+I*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let R=(i+1)*(y-1)+(M-1),E=(i+1)*y+(M-1),b=(i+1)*y+M,I=(i+1)*(y-1)+M;p.push(R,E,I),p.push(E,b,I)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)l.x=y/e,l.y=M/i,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $t=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ho(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Oy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Zs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends Zs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,a=2*e-n;break;case Oh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hh:o=t,c=2*n-e;break;case Oh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,f=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-m)*g+(1.5+m)*x+.5*p,M=m*g-m*x;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+_*o[l+R]+y*o[c+R]+M*o[u+R];return r}},ll=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},hl=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Oy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=ko;var as=class extends $n{};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Fo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends $n{};ul.prototype.ValueTypeName="color";var dl=class extends $n{};dl.prototype.ValueTypeName="number";var fl=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Or=class extends $n{InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=ko;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends $n{};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Fo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends $n{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],p=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}},Fy=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Fy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ua=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cc=new Dt,Uu=new T,Nu=new T,da=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hu=new Dt,mr=new T,Pc=new T,xl=class extends da{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),Pc.copy(n.position),Pc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pc),n.updateMatrixWorld(),i.makeTranslation(-mr.x,-mr.y,-mr.z),Hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu)}},zi=class extends Fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yl=class extends da{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Al="\\[\\]\\.:\\/",ky=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",zy="[^"+Al.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",Rl),Gy=/(WCOD+)?/.source.replace("WCOD",zy),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),Xy=new RegExp("^"+By+Gy+Vy+Wy+"$"),qy=["material","materials","bones","map"],_l=class{constructor(t,e,n){let i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=Xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=_l;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var fa=class{constructor(t,e,n=0,i=1/0){this.ray=new Tr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return vl(t,this,n,e),n.sort(Ou),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)vl(t[i],this,n,e);return n.sort(Ou),n}};function Ou(s,t){return s.distance-t.distance}function vl(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)vl(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var B={world:{groundR:10,domeR:13,domeY:13,baseH:.85,soilH:.7},camera:{fov:32,pitch:33,dist:22,orbit:360,zoom:[8,40],lerp:.08,targetY:.9},layout:{cabin:{x:-3.05,z:-3.75,rot:.42,w:4.5,d:3.4,wallH:2.05},plots:{x:2.45,z:.55,cols:3,rows:2,w:1.16,d:.86,gap:.14,rot:-.06},coop:{x:5.55,z:-1.75,rot:.52},bench:{x:-.55,z:1.35,rot:1.15},lamp:{x:1.55,z:2.55},windmill:{x:6.85,z:-5.5,rot:.3},woodpile:{x:-.55,z:-1.9},well:{x:-6.8,z:-2.2},clothesline:{x:3.3,z:-3.7,rot:.5},swing:{x:-6,z:-5.9,rot:-.4},lights:{a:[-1.9,2.9],b:[2.3,3.3]},flowerbed:{x:-1.55,z:.5},birdbath:{x:4.7,z:2.4},barrel:{x:-5,z:-1.5},stumps:[[4.4,-4.9],[6.9,.9],[-6.5,1.9]],stream:[[-12.8,3.4],[-11,3.9],[-8.7,4.25],[-6.2,4.9],[-3.5,4.55],[-1,5.25],[1.4,4.75],[3.9,4.15],[6.2,4.55],[8.4,5.3],[10.6,5.5],[12.8,5]],streamWidth:1.55,pond:{x:1.4,z:4.9,r:2.15}},season:{centers:[15,105,196,288],colors:{spring:{grass:10337924,canopy:9748602,ground:13222568,fog:12176317,sky:9416878,hemiSky:13032664,hemiGround:8224868},summer:{grass:8232286,canopy:6261324,ground:12429706,fog:11584710,sky:8102068,hemiSky:12770538,hemiGround:7436367},autumn:{grass:11246694,canopy:12615743,ground:12032626,fog:12562068,sky:10259058,hemiSky:14207400,hemiGround:8219204},winter:{grass:12565424,canopy:6970448,ground:15262938,fog:11450045,sky:8885408,hemiSky:13227487,hemiGround:9672859}},daylight:{spring:[6,18],summer:[5,19.5],autumn:[6.5,17.5],winter:[7,17]},maxAlt:{spring:55,summer:75,autumn:45,winter:33}},hour:{dawn:{I:.6,color:16758924,fog:10135741,sky:8226982},day:{I:1.55,color:16773852,fog:11715279,sky:9151412},dusk:{I:.9,color:16752235,fog:12164748,sky:10320746},night:{I:.3,color:9413836,fog:1778224,sky:1251878},deepNight:{I:.12,color:5926292,fog:1119517,sky:658965},window:{color:16766874,I:2.6,dist:7.5},fire:{color:16747068,I:2.2,dist:5.5}},weather:{clear:.6,rain:.3,overcast:.1,rainCount:3e3,snowCount:1500,wetRough:.35,wetDarken:.15},reward:{small:1,normal:3,big:8,allClear:5,daily:3},price:{seedPack:6,wood:2,can:12,axe:15,chickenFirst:20,chicken:15,sheep:45,plot:20,bench:12,fence:15,lamp:25,windmill:60,house2:30,house3:80},farm:{plotsStart:1,plotsMax:6,growMinutes:14,winterMinutes:26,rainSpeedUp:1.6,waterBoost:.25,waterMax:4,waterCanBonus:1.5,sellCrop:5,eatCrop:25},animal:{eggDays:2,eggDaysWinter:4,eggSell:3,woolDays:3,woolSell:12},tree:{start:3,chopYield:2,regrowDays:5},mood:{start:70,decay:15,winterDecay:20,pat:5,bigTask:10,high:80,low:30},settle:{dropFrom:9,drop:620,run:240,open:320,pop:260,total:1500},milestone:{treeDay:60},schedule:[{from:6,to:8,act:"stretch"},{from:8,to:11,act:"farm"},{from:11,to:13,act:"cook"},{from:13,to:15,act:"idleDoor"},{from:15,to:17,act:"chop"},{from:17,to:19,act:"stream"},{from:19,to:22,act:"inside"},{from:22,to:6,act:"sleep"}]},hd=["spring","summer","autumn","winter"];var Gt=(s,t,e)=>s<t?t:s>e?e:s,Pt=(s,t,e)=>s+(t-s)*e,Yy=(s,t,e)=>t===s?0:(e-s)/(t-s),Qe=(s,t,e)=>{let n=Gt(Yy(s,t,e),0,1);return n*n*(3-2*n)},Qs=(s,t,e,n)=>Pt(s,t,1-Math.exp(-e*n)),Rt=Math.PI*2;function zt(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var K1=zt(20261119);function zr(s=1337){let t=new Uint8Array(512),e=zt(s),n=new Uint8Array(256);for(let o=0;o<256;o++)n[o]=o;for(let o=255;o>0;o--){let a=Math.floor(e()*(o+1)),c=n[o];n[o]=n[a],n[a]=c}for(let o=0;o<512;o++)t[o]=n[o&255];let i=(o,a,c)=>{switch(o&7){case 0:return a+c;case 1:return-a+c;case 2:return a-c;case 3:return-a-c;case 4:return a;case 5:return-a;case 6:return c;default:return-c}},r=o=>o*o*o*(o*(o*6-15)+10);return(o,a)=>{let c=Math.floor(o)&255,l=Math.floor(a)&255,h=o-Math.floor(o),u=a-Math.floor(a),d=r(h),m=r(u),p=t[t[c]+l],x=t[t[c]+l+1],g=t[t[c+1]+l],f=t[t[c+1]+l+1],_=Pt(i(p,h,u),i(g,h-1,u),d),y=Pt(i(x,h,u-1),i(f,h-1,u-1),d);return Pt(_,y,m)}}function hs(s,t,e,n=3,i=2,r=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*s(t*a,e*a),l+=o,o*=r,a*=i;return c/l}var ud=new Dt;function Pl(s){let t=s.map(c=>c.index?c.toNonIndexed():c),e=0;for(let c of t)e+=c.attributes.position.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),r=new Float32Array(e*2),o=0;for(let c of t){let l=c.attributes.position,h=c.attributes.normal,u=c.attributes.uv;n.set(l.array,o*3),h&&i.set(h.array,o*3),u&&r.set(u.array,o*2),o+=l.count}let a=new me;a.setAttribute("position",new He(n,3)),a.setAttribute("normal",new He(i,3)),a.setAttribute("uv",new He(r,2)),a.computeBoundingSphere();for(let c=0;c<s.length;c++)s[c].index&&s[c].dispose();return a}var Ye=class{constructor(t="builder"){this.name=t,this.buckets=new Map}add(t,e,n=null,i={}){this.remap&&(e=this.remap(e));let r=t.clone();n&&r.applyMatrix4(n),this.buckets.has(e)||this.buckets.set(e,{geos:[],cast:!1,recv:!0});let o=this.buckets.get(e);return o.geos.push(r),i.cast!==void 0&&(o.cast=i.cast),i.recv!==void 0&&(o.recv=i.recv),r}put(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1],o){return ud.compose(new T(n[0],n[1],n[2]),new fe().setFromEuler(new Ee(i[0],i[1],i[2])),new T(r[0],r[1],r[2])),this.add(t,e,ud,o)}build(t,{cast:e=!0,recv:n=!0}={}){let i=new Jt;i.name=this.name;for(let[r,o]of this.buckets){if(!o.geos.length)continue;let a=Pl(o.geos),c=new dt(a,r);c.castShadow=o.cast||e,c.receiveShadow=n&&o.recv,c.matrixAutoUpdate=!1,i.add(c)}return this.buckets.clear(),t&&t.add(i),i}},Cl=new Map;function Ll(s,t,e,n=.05,i=.02){let r=Math.max(.001,s-i*2),o=Math.max(.001,e-i*2),a=Math.min(n,r/2-.001,o/2-.001),c=`${r.toFixed(3)}_${o.toFixed(3)}_${a.toFixed(3)}_${i.toFixed(3)}_${t.toFixed(3)}`;if(Cl.has(c))return Cl.get(c).clone();let l=new Dr,h=-r/2+a,u=r/2-a,d=-o/2+a,m=o/2-a;l.moveTo(h,-o/2),l.lineTo(u,-o/2),l.quadraticCurveTo(r/2,-o/2,r/2,d),l.lineTo(r/2,m),l.quadraticCurveTo(r/2,o/2,u,o/2),l.lineTo(h,o/2),l.quadraticCurveTo(-r/2,o/2,-r/2,m),l.lineTo(-r/2,d),l.quadraticCurveTo(-r/2,-o/2,h,-o/2);let p=new la(l,{depth:Math.max(.001,t-i*2),bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:2,curveSegments:3,steps:1});return p.rotateX(-Math.PI/2),p.center(),p.computeVertexNormals(),Cl.set(c,p),p.clone()}function Dn(s,t,e,{cast:n=!1,recv:i=!0}={}){let r=new Yn(s,t,e.length),o=new Dt,a=new fe,c=new Ee,l=new T,h=new T;return e.forEach((u,d)=>{h.set(u.p[0],u.p[1],u.p[2]),c.set(u.r?u.r[0]:0,u.r?u.r[1]:0,u.r?u.r[2]:0),a.setFromEuler(c),l.set(u.s?u.s[0]:1,u.s?u.s[1]:1,u.s?u.s[2]:1),o.compose(h,a,l),r.setMatrixAt(d,o)}),r.instanceMatrix.needsUpdate=!0,r.castShadow=n,r.receiveShadow=i,r.frustumCulled=!1,r}function Br(s,{amp:t=.06,speed:e=1.2,height:n=1,phase:i=0}={}){return s.onBeforeCompile=r=>{r.uniforms.uTime={value:0},r.uniforms.uWindAmp={value:t},r.uniforms.uWindSpeed={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime; uniform float uWindAmp; uniform float uWindSpeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        #endif
        float hh = clamp(transformed.y / ${n.toFixed(3)}, 0.0, 1.0);
        float ph = uTime * uWindSpeed + wp.x * 0.55 + wp.z * 0.45 + ${i.toFixed(2)};
        transformed.x += sin(ph) * uWindAmp * hh * hh;
        transformed.z += cos(ph * 0.83) * uWindAmp * 0.62 * hh * hh;
      `),s.userData.shader=r},s}function dd(s){let t=s.attributes.position,e=s.attributes.normal,n=new T;for(let i=0;i<t.count;i++)n.fromBufferAttribute(t,i).normalize(),e.setXYZ(i,n.x,n.y,n.z);return e.needsUpdate=!0,s}function ya(s){s.computeVertexNormals();let t=s.attributes.normal,e=0;for(let n=0;n<t.count;n++)e+=t.getY(n);if(e<0){let n=s.index;if(n){let i=n.array;for(let r=0;r<i.length;r+=3){let o=i[r];i[r]=i[r+2],i[r+2]=o}n.needsUpdate=!0}else{let i=s.attributes.position;for(let r=0;r<i.count;r+=3){let o=i.getX(r),a=i.getY(r),c=i.getZ(r),l=i.getX(r+2),h=i.getY(r+2),u=i.getZ(r+2);i.setXYZ(r,l,h,u),i.setXYZ(r+2,o,a,c)}i.needsUpdate=!0}s.computeVertexNormals()}return s}var Q1=typeof window<"u"&&"ontouchstart"in window,j1=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;var Il=864e5,Gr=[{day:15,key:"winter"},{day:105,key:"spring"},{day:196,key:"summer"},{day:288,key:"autumn"},{day:380,key:"winter"}],Dl=["\u7ED9\u4E00\u4E2A\u4EBA\u53D1\u6761\u6D88\u606F","\u559D\u4E00\u676F\u6C34","\u8BFB\u5341\u9875\u4E66","\u8D70\u4E94\u5343\u6B65","\u6574\u7406\u684C\u9762","\u5199\u4E09\u884C\u5B57","\u5173\u6389\u4E00\u4E2A\u7FA4","\u62CD\u4E00\u5F20\u7167\u7247","\u628A\u7897\u6D17\u4E86","\u65E9\u7761\u534A\u5C0F\u65F6","\u6253\u4E00\u4E2A\u7535\u8BDD","\u64E6\u4E00\u6B21\u7A97","\u4E22\u6389\u4E00\u4EF6\u65E7\u4E1C\u897F","\u51FA\u95E8\u6652\u5341\u5206\u949F\u592A\u9633","\u628A\u660E\u5929\u7684\u8863\u670D\u62FF\u51FA\u6765","\u559D\u4E00\u676F\u70ED\u7684","\u62C9\u4F38\u4E09\u5206\u949F","\u6536\u62FE\u4E00\u4E2A\u62BD\u5C49","\u542C\u4E00\u6574\u9996\u6B4C","\u5199\u4E0B\u4E00\u4EF6\u597D\u4E8B"];var _a=class s{constructor(){this.offsetMs=0,this.forceSeason=null,this.forceWeather=null,this.date=new Date,this.hour=12,this.dayOfYear=1,this.blend={a:"winter",b:"winter",t:0},this.season="winter",this.seasonProgress=0,this.sunrise=7,this.sunset=17,this.altitude=0,this.azimuth=0,this.phase="day",this.light={I:1,color:new yt,fog:new yt,sky:new yt},this.weather="clear",this.realWeather=null,this.dayIndex=0,this.dateKey="",this.quest=Dl[0],this.windowOn=0,this.update()}static dayOfYear(t){let e=new Date(t.getFullYear(),0,1);return Math.floor((t-e)/Il)+1}static keyOf(t){return`${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}`}update(){let t=new Date(Date.now()+this.offsetMs);this.date=t,this.hour=t.getHours()+t.getMinutes()/60+t.getSeconds()/3600,this.dayOfYear=s.dayOfYear(t),this.dateKey=s.keyOf(t),this.dayIndex=Math.floor((t.getTime()-t.getTimezoneOffset()*6e4)/Il);let e=this.dayOfYear;e<15&&(e+=365);let n=0;for(let H=0;H<Gr.length-1;H++)e>=Gr[H].day&&(n=H);let i=Gr[n],r=Gr[n+1],o=Gt((e-i.day)/(r.day-i.day),0,1);this.blend={a:i.key,b:r.key,t:Qe(0,1,o),raw:o};let a=t.getMonth();this.season=a<=1||a===11?"winter":a<=4?"spring":a<=7?"summer":"autumn",this.seasonProgress=this.blend.raw;let c=B.season.daylight,l=c[this.blend.a],h=c[this.blend.b];this.sunrise=Pt(l[0],h[0],this.blend.t),this.sunset=Pt(l[1],h[1],this.blend.t);let u=Pt(B.season.maxAlt[this.blend.a],B.season.maxAlt[this.blend.b],this.blend.t),d=Math.max(.5,this.sunset-this.sunrise),m=(this.hour-this.sunrise)/d;this.altitude=m>0&&m<1?u*Math.sin(m*Math.PI):0,this.azimuth=Pt(-1.15,1.15,Gt(m,0,1)),this.sunUp=this.altitude>.5;let p=B.hour,x=this.sunrise,g=this.sunset,f=[{h:0,s:p.deepNight},{h:Math.max(.4,x-1.7),s:p.deepNight},{h:x-.15,s:p.dawn},{h:x+1.25,s:p.day},{h:g-1.35,s:p.day},{h:g+.12,s:p.dusk},{h:g+1.65,s:p.night},{h:22.6,s:p.deepNight},{h:24,s:p.deepNight}].sort((H,W)=>H.h-W.h),_=0;for(let H=0;H<f.length-1;H++)this.hour>=f[H].h&&(_=H);let y=f[_],M=f[Math.min(_+1,f.length-1)],R=M.h===y.h?0:Gt((this.hour-y.h)/(M.h-y.h),0,1),E=Qe(0,1,R);this.light.I=Pt(y.s.I,M.s.I,E),this.light.color.setHex(y.s.color).lerp(new yt(M.s.color),E),this.light.fog.setHex(y.s.fog).lerp(new yt(M.s.fog),E),this.light.sky.setHex(y.s.sky).lerp(new yt(M.s.sky),E),this.hour>=22.6||this.hour<4.2?this.phase="deepNight":this.hour<x-1?this.phase="night":this.hour<x+1?this.phase="dawn":this.hour<g-1.1?this.phase="day":this.hour<g+1.1?this.phase="dusk":this.phase="night";let b=g-1.1,I=x+.8,w=0;this.hour>b&&this.hour<24?w=Qe(b,b+1.2,this.hour):this.hour<I&&this.hour>0&&(w=1-Qe(I-1.6,I,this.hour)),(this.hour>=22.6||this.hour<4.2)&&(w*=.72),this.windowOn=Gt(w,0,1);let A=Number(this.dateKey),N=zt(A%2147483647)(),k=B.weather,Y=N<k.clear?"clear":N<k.clear+k.rain?"rain":"overcast",D=this.seasonWeight("winter");Y==="rain"&&D>.55&&(Y="snow"),this.weather=this.forceWeather||(this.realWeather?this.realWeather.kind:Y),this.quest=Dl[Math.floor(zt((A+77)%2147483647)()*Dl.length)],this.quest=this.forceSeason?this.quest:this.quest}seasonWeight(t){let{a:e,b:n,t:i}=this.blend;return(e===t?1-i:0)+(n===t?i:0)}rulesetSeason(){return this.season}get seasonIndex(){return hd.indexOf(this.season)}isDay(){return this.altitude>.5}isNight(){return this.phase==="night"||this.phase==="deepNight"}isWet(){return this.weather==="rain"||this.weather==="snow"}setOffsetDays(t){this.offsetMs+=t*Il,this.update()}forceSeasonKey(t){this.forceSeason=t;let e=Gr.find(r=>r.key===t),n=new Date(Date.now()+this.offsetMs),i=new Date(n.getFullYear(),0,e.day);this.offsetMs+=i.getTime()-new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),this.update()}forceHour(t){let e=new Date(Date.now()+this.offsetMs),n=new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime();this.offsetMs+=n+t*36e5-(Date.now()+this.offsetMs),this.update()}};var $y=Math.PI*2;function yn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ze(s,{repeat:t=[1,1],srgb:e=!0,aniso:n=4}={}){let i=new nn(s);return i.wrapS=i.wrapT=Oi,i.repeat.set(t[0],t[1]),i.colorSpace=e?de:hn,i.anisotropy=n,i.needsUpdate=!0,i}function Vr(s,t=2){let e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,r=yn(e,n),o=r.getContext("2d"),a=o.createImageData(e,n),c=(l,h)=>(l=(l+e)%e,h=(h+n)%n,i[(h*e+l)*4]/255);for(let l=0;l<n;l++)for(let h=0;h<e;h++){let u=(c(h+1,l)-c(h-1,l))*t,d=(c(h,l+1)-c(h,l-1))*t,m=-u,p=-d,x=1,g=Math.hypot(m,p,x),f=(l*e+h)*4;a.data[f]=(m/g*.5+.5)*255,a.data[f+1]=(p/g*.5+.5)*255,a.data[f+2]=(x/g*.5+.5)*255,a.data[f+3]=255}return o.putImageData(a,0,0),r}function Wr({w:s=512,h:t=512,base:e=[138,100,64],planks:n=4,vertical:i=!1,seed:r=7}={}){let o=yn(s,t),a=o.getContext("2d"),c=zt(r);a.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,a.fillRect(0,0,s,t);for(let h=0;h<520;h++){let u=c()*t,d=c()>.55,m=.03+c()*.09;a.strokeStyle=d?`rgba(48,30,16,${m})`:`rgba(215,186,146,${m*.8})`,a.lineWidth=.7+c()*1.6,a.beginPath();let p=u;for(let x=0;x<=s;x+=8)p+=(c()-.5)*1.5,x===0?a.moveTo(x,p):a.lineTo(x,p);a.stroke()}for(let h=0;h<5;h++){let u=c()*s,d=c()*t,m=3+c()*7,p=a.createRadialGradient(u,d,0,u,d,m*3.2);p.addColorStop(0,"rgba(52,32,16,0.55)"),p.addColorStop(.35,"rgba(84,54,28,0.30)"),p.addColorStop(1,"rgba(84,54,28,0)"),a.fillStyle=p,a.beginPath(),a.arc(u,d,m*3.2,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(60,38,18,0.35)",a.lineWidth=1.1;for(let x=1;x<=3;x++)a.beginPath(),a.ellipse(u,d,m*x*.8,m*x*.5,.3,0,Math.PI*2),a.stroke()}let l=n;for(let h=0;h<=l;h++){let u=h/l;a.strokeStyle="rgba(24,14,7,0.62)",a.lineWidth=2.4,a.beginPath(),i?(a.moveTo(u*s,0),a.lineTo(u*s,t)):(a.moveTo(0,u*t),a.lineTo(s,u*t)),a.stroke(),a.strokeStyle="rgba(255,225,180,0.10)",a.lineWidth=1.3,a.beginPath(),i?(a.moveTo(u*s+2.2,0),a.lineTo(u*s+2.2,t)):(a.moveTo(0,u*t+2.2),a.lineTo(s,u*t+2.2)),a.stroke()}for(let h=0;h<40;h++){let u=c()*s,d=c()*t,m=10+c()*60,p=a.createRadialGradient(u,d,0,u,d,m);p.addColorStop(0,`rgba(40,26,14,${.03+c()*.05})`),p.addColorStop(1,"rgba(40,26,14,0)"),a.fillStyle=p,a.beginPath(),a.arc(u,d,m,0,Math.PI*2),a.fill()}return o}function fd({w:s=512,h:t=512,seed:e=21}={}){let n=yn(s,t),i=n.getContext("2d"),r=zt(e);i.fillStyle="#4a4640",i.fillRect(0,0,s,t);let o=7,a=t/o;for(let c=0;c<o;c++){let l=-a*r();for(;l<s;){let h=a*(.85+r()*1.1),u=108+r()*52,d=r()*18;i.fillStyle=`rgb(${u+d},${u+d*.7-4},${u-6})`;let m=2.2,p=c*a+m*.5+(r()-.5)*2,x=a-m;yd(i,l+m*.5,p,Math.max(4,h-m),x,3+r()*3),i.fill(),i.save(),i.clip();for(let g=0;g<26;g++)i.fillStyle=`rgba(${r()>.5?"230,224,210":"40,36,30"},${.03+r()*.07})`,i.beginPath(),i.arc(l+r()*h,p+r()*x,2+r()*9,0,Math.PI*2),i.fill();i.strokeStyle="rgba(255,248,232,0.12)",i.lineWidth=1.6,i.beginPath(),i.moveTo(l+4,p+2),i.lineTo(l+h-6,p+2),i.stroke(),i.restore(),l+=h}}return n}function yd(s,t,e,n,i,r){r=Math.min(r,n/2,i/2),s.beginPath(),s.moveTo(t+r,e),s.lineTo(t+n-r,e),s.quadraticCurveTo(t+n,e,t+n,e+r),s.lineTo(t+n,e+i-r),s.quadraticCurveTo(t+n,e+i,t+n-r,e+i),s.lineTo(t+r,e+i),s.quadraticCurveTo(t,e+i,t,e+i-r),s.lineTo(t,e+r),s.quadraticCurveTo(t,e,t+r,e),s.closePath()}function pd({w:s=512,h:t=512,seed:e=33}={}){let n=yn(s,t),i=n.getContext("2d"),r=zt(e);i.fillStyle="#3a2a20",i.fillRect(0,0,s,t);let o=9,a=t/o,c=7,l=s/c;for(let h=0;h<o;h++){let u=h%2*l*.5;for(let d=-1;d<c+1;d++){let m=d*l+u,p=78+r()*46;i.fillStyle=`rgb(${p+18},${p+2},${p-16})`,yd(i,m+1.2,h*a+1.2,l-2.4,a-1.6,2),i.fill();let x=i.createLinearGradient(0,h*a,0,h*a+a);x.addColorStop(0,"rgba(255,240,214,0.10)"),x.addColorStop(.72,"rgba(0,0,0,0)"),x.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=x,i.fillRect(m,h*a,l,a);for(let g=0;g<4;g++)i.strokeStyle=`rgba(20,12,6,${.05+r()*.09})`,i.lineWidth=.8,i.beginPath(),i.moveTo(m+2,h*a+2+r()*a),i.lineTo(m+l-2,h*a+2+r()*a),i.stroke()}}for(let h=0;h<30;h++){let u=r()*s,d=r()*t,m=6+r()*22,p=i.createRadialGradient(u,d,0,u,d,m);p.addColorStop(0,`rgba(96,110,70,${.05+r()*.08})`),p.addColorStop(1,"rgba(96,110,70,0)"),i.fillStyle=p,i.beginPath(),i.arc(u,d,m,0,Math.PI*2),i.fill()}return n}function js({w:s=512,h:t=512,seed:e=51,tone:n=[112,92,68]}={}){let i=yn(s,t),r=i.getContext("2d"),o=zt(e);r.fillStyle=`rgb(${n[0]},${n[1]},${n[2]})`,r.fillRect(0,0,s,t);for(let a=0;a<4200;a++){let c=o()*s,l=o()*t,h=.6+o()*2.2,u=o()>.5;r.fillStyle=u?`rgba(58,44,30,${.12+o()*.3})`:`rgba(196,176,142,${.08+o()*.24})`,r.beginPath(),r.arc(c,l,h,0,Math.PI*2),r.fill()}for(let a=0;a<70;a++){let c=o()*s,l=o()*t,h=1.5+o()*3.6;r.fillStyle=`rgba(${150+o()*50},${140+o()*40},${124+o()*30},${.35+o()*.35})`,r.beginPath(),r.ellipse(c,l,h,h*.72,o()*3,0,Math.PI*2),r.fill(),r.fillStyle="rgba(30,22,14,0.25)",r.beginPath(),r.ellipse(c+.7,l+.8,h*.9,h*.62,o()*3,0,Math.PI*2),r.fill()}return i}function md({w:s=512,h:t=512,seed:e=404}={}){let n=yn(s,t),i=n.getContext("2d"),r=zt(e);i.fillStyle="#d8d2bc",i.fillRect(0,0,s,t);for(let o=0;o<46;o++){let a=r()*s,c=r()*t,l=40+r()*110,h=i.createRadialGradient(a,c,0,a,c,l),u=r()>.45;h.addColorStop(0,u?`rgba(96,92,66,${.06+r()*.1})`:`rgba(250,242,214,${.06+r()*.1})`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.beginPath(),i.arc(a,c,l,0,Math.PI*2),i.fill()}for(let o=0;o<3200;o++){let a=r()*s,c=r()*t,l=r();i.strokeStyle=`rgba(${70+l*60},${76+l*60},${44+l*40},${.1+r()*.22})`,i.lineWidth=.8+r()*1.4,i.beginPath(),i.moveTo(a,c),i.lineTo(a+(r()-.5)*6,c-3-r()*9),i.stroke()}for(let o=0;o<320;o++){let a=r()*s,c=r()*t,l=1.2+r()*3.4;i.fillStyle=`rgba(${182+r()*60},${176+r()*56},${158+r()*50},${.35+r()*.5})`,i.beginPath(),i.ellipse(a,c,l,l*(.6+r()*.4),r()*3,0,Math.PI*2),i.fill(),i.fillStyle="rgba(48,42,28,0.22)",i.beginPath(),i.ellipse(a+.8,c+1.2,l*.9,l*.55,r()*3,0,Math.PI*2),i.fill()}for(let o=0;o<9e3;o++){let a=140+r()*100;i.fillStyle=`rgba(${a},${a*.97},${a*.86},${.05+r()*.1})`,i.fillRect(r()*s,r()*t,1+r()*1.6,1+r()*1.6)}return n}function gd({w:s=512,h:t=512,seed:e=71}={}){let n=yn(s,t),i=n.getContext("2d"),r=zt(e);i.fillStyle="#ffffff",i.fillRect(0,0,s,t);for(let o=0;o<14e3;o++){let a=r()*s,c=r()*t,l=150+r()*105;i.strokeStyle=`rgba(${l*.34},${l*.48},${l*.2},${.24+r()*.34})`,i.lineWidth=.8+r(),i.beginPath(),i.moveTo(a,c),i.lineTo(a+(r()-.5)*3,c-2-r()*4),i.stroke()}return n}function Zy({w:s=256,h:t=256,seed:e=91}={}){let n=yn(s,t),i=n.getContext("2d"),r=zt(e),o=[[0,"#4a3626"],[.14,"#5a422d"],[.22,"#6b4f34"],[.34,"#8a6c48"],[.46,"#b09570"],[.58,"#8d8578"],[.7,"#6e6a63"],[.82,"#8b8377"],[1,"#5a544c"]],a=i.createLinearGradient(0,0,0,t);for(let[c,l]of o)a.addColorStop(c,l);i.fillStyle=a,i.fillRect(0,0,s,t);for(let c=0;c<2600;c++){let l=r()*s,h=r()*t,u=.6+r()*2.4;i.fillStyle=r()>.5?`rgba(250,244,232,${.04+r()*.1})`:`rgba(20,14,8,${.05+r()*.16})`,i.beginPath(),i.arc(l,h,u,0,Math.PI*2),i.fill()}for(let c=0;c<60;c++){let l=r()*s,h=r()*t,u=1.4+r()*3;i.fillStyle=`rgba(${170+r()*50},${164+r()*46},${150+r()*40},0.5)`,i.beginPath(),i.ellipse(l,h,u,u*.7,r()*3,0,Math.PI*2),i.fill()}return n}function Jy(){let s=yn(256,320),t=s.getContext("2d"),e=zt(303);t.fillStyle="#efe6d2",t.fillRect(0,0,256,320);for(let i=0;i<1400;i++)t.fillStyle=`rgba(${180+e()*60},${168+e()*56},${142+e()*50},${.05+e()*.1})`,t.fillRect(e()*256,e()*320,1+e()*2,1+e()*2);let n=t.createLinearGradient(0,150,0,175);return n.addColorStop(0,"rgba(120,102,74,0)"),n.addColorStop(.5,"rgba(120,102,74,0.16)"),n.addColorStop(1,"rgba(120,102,74,0)"),t.fillStyle=n,t.fillRect(0,150,256,25),s}function xd({seed:s=121,base:t=[172,92,74]}={}){let e=yn(256,256),n=e.getContext("2d"),i=zt(s);n.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=2)n.fillStyle=`rgba(255,255,255,${.03+i()*.03})`,n.fillRect(0,r,256,1);for(let r=0;r<256;r+=2)n.fillStyle=`rgba(0,0,0,${.02+i()*.03})`,n.fillRect(r,0,1,256);n.fillStyle="rgba(240,226,196,0.16)";for(let r=0;r<256;r+=48)n.fillRect(r,0,10,256),n.fillRect(0,r,256,10);return e}function Ky(){let n=yn(256,256).getContext("2d"),i=zt(555),r=n.createImageData(256,256),o=new Float32Array(256*256);for(let h=0;h<256;h++)for(let u=0;u<256;u++){let d=u/256*Math.PI*2,m=h/256*Math.PI*2;o[h*256+u]=Math.sin(d*3+Math.sin(m*2)*1.1)*.5+Math.sin(m*4+Math.cos(d*3)*.8)*.35+Math.sin((d+m)*5.5)*.16}let a=yn(256,256),c=a.getContext("2d"),l=c.createImageData(256,256);for(let h=0;h<256;h++)for(let u=0;u<256;u++){let d=(f,_)=>o[(_+256)%256*256+(f+256)%256],m=(d(u+1,h)-d(u-1,h))*1.6,p=(d(u,h+1)-d(u,h-1))*1.6,x=Math.hypot(-m,-p,1),g=(h*256+u)*4;l.data[g]=(-m/x*.5+.5)*255,l.data[g+1]=(-p/x*.5+.5)*255,l.data[g+2]=(1/x*.5+.5)*255,l.data[g+3]=255}return c.putImageData(l,0,0),a}var Xr=null;function _d(){if(Xr)return Xr;let s=128,t=yn(s,s),e=t.getContext("2d"),n=e.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.45,"rgba(0,0,0,0.28)"),n.addColorStop(.78,"rgba(0,0,0,0.08)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,s,s),Xr=new nn(t),Xr.colorSpace=de,Xr}var qr=null,Yr=null;function va(){if(qr)return qr;let s=64,t=yn(s,s),e=t.getContext("2d"),n=e.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.arc(s/2,s/2,s/2,0,Math.PI*2),e.fill(),qr=new nn(t),qr.colorSpace=de,qr}function vd(){if(Yr)return Yr;let s=16,t=64,e=yn(s,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t);return i.addColorStop(0,"rgba(210,230,255,0)"),i.addColorStop(.35,"rgba(210,230,255,0.75)"),i.addColorStop(1,"rgba(230,244,255,0.15)"),n.fillStyle=i,n.fillRect(s/2-1.4,0,2.8,t),Yr=new nn(e),Yr.colorSpace=de,Yr}function Ma(){let t=yn(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.55)"),n.addColorStop(.5,"rgba(255,255,255,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.arc(128/2,128/2,128/2,0,Math.PI*2),e.fill();let i=new nn(t);return i.colorSpace=de,i}var Ul=new Map;function be(s,t){return Ul.has(s)||Ul.set(s,t()),Ul.get(s)}var jt={get wood(){return be("wood",()=>ze(Wr({planks:4,seed:7})))},get woodV(){return be("woodV",()=>ze(Wr({planks:5,vertical:!0,seed:17,base:[124,90,58]})))},get woodLight(){return be("woodLight",()=>ze(Wr({planks:3,seed:27,base:[162,128,88]})))},get woodDark(){return be("woodDark",()=>ze(Wr({planks:3,seed:37,base:[86,58,38]})))},get bark(){return be("bark",()=>ze(Wr({planks:2,vertical:!0,seed:47,base:[96,72,52]})))},get stone(){return be("stone",()=>ze(fd({})))},get stoneN(){let s=be("stoneH",()=>fd({}));return be("stoneN",()=>ze(Vr(s,3.2),{srgb:!1}))},get shingle(){return be("shingle",()=>ze(pd({})))},get shingleN(){let s=be("shingleC",()=>pd({}));return be("shingleN",()=>ze(Vr(s,2.4),{srgb:!1}))},get dirt(){return be("dirt",()=>ze(js({})))},get dirtLight(){return be("dirtLight",()=>ze(js({seed:61,tone:[176,148,108]}),{repeat:[1.4,1.4]}))},get soilBed(){return be("soilBed",()=>ze(js({seed:95,tone:[196,174,146]}),{repeat:[2.2,2.2]}))},get path(){return be("path",()=>ze(js({seed:88,tone:[150,143,128]}),{repeat:[1.5,1.5]}))},get sand(){return be("sand",()=>ze(js({seed:77,tone:[186,172,148]}),{repeat:[2.2,2.2]}))},get dirtN(){let s=be("dirtC",()=>js({}));return be("dirtN",()=>ze(Vr(s,1.4),{srgb:!1}))},get grass(){return be("grass",()=>ze(gd({})))},get grassN(){let s=be("grassC",()=>gd({}));return be("grassN",()=>ze(Vr(s,2.2),{srgb:!1}))},get ground(){return be("groundT",()=>ze(md(),{repeat:[5,5]}))},get groundN(){let s=be("groundC",()=>md());return be("groundN",()=>ze(Vr(s,2.6),{srgb:!1,repeat:[5,5]}))},get soil(){return be("soil",()=>ze(Zy({})))},get paper(){return be("paper",()=>ze(Jy()))},get cloth(){return be("cloth",()=>ze(xd({})))},get clothCream(){return be("clothCream",()=>ze(xd({seed:131,base:[206,190,158]})))},get waterN(){return be("waterN",()=>ze(Ky(),{srgb:!1,repeat:[1,1]}))}};function Md(){if(jt._smudge)return jt._smudge;let s=512,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d");e.clearRect(0,0,s,s);let n=zt(8821);for(let r=0;r<26;r++){let o=n()*s,a=s*(.35+n()*.65),c=40+n()*130,l=e.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,`rgba(255,255,255,${.05+n()*.06})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.beginPath(),e.arc(o,a,c,0,Math.PI*2),e.fill()}for(let r=0;r<4;r++){let o=90+n()*(s-180),a=s*(.5+n()*.4);e.strokeStyle=`rgba(255,255,255,${.07+n()*.05})`,e.lineWidth=1.6;for(let c=0;c<6;c++)e.beginPath(),e.ellipse(o,a,10+c*5.5,16+c*7,n()*.6,0,Math.PI*2),e.stroke()}let i=new nn(t);return i.colorSpace=de,i.wrapS=i.wrapT=Oi,i.repeat.set(2.4,1.4),jt._smudge=i,i}function Nl(s,t=2){let e=s.width,n=s.getContext("2d").getImageData(0,0,e,s.height),i=document.createElement("canvas");i.width=e,i.height=s.height;let r=i.getContext("2d"),o=r.createImageData(e,s.height),a=s.height,c=(h,u)=>{h=(h+e)%e,u=Math.max(0,Math.min(a-1,u));let d=(u*e+h)*4;return(n.data[d]*.299+n.data[d+1]*.587+n.data[d+2]*.114)/255};for(let h=0;h<a;h++)for(let u=0;u<e;u++){let d=(c(u+1,h)-c(u-1,h))*t,m=(c(u,h+1)-c(u,h-1))*t,p=-d,x=-m,g=1,f=Math.hypot(p,x,g),_=(h*e+u)*4;o.data[_]=(p/f*.5+.5)*255,o.data[_+1]=(x/f*.5+.5)*255,o.data[_+2]=(g/f*.5+.5)*255,o.data[_+3]=255}r.putImageData(o,0,0);let l=new nn(i);return l.wrapS=l.wrapT=Oi,l}function Hl(s,t){let e=new nn(s);return e.wrapS=e.wrapT=Oi,t&&e.repeat.set(t,t),e.anisotropy=4,e}function wd(){if(jt._felt)return jt._felt;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d");e.fillStyle="#e8e8e8",e.fillRect(0,0,s,s);let n=zt(5511);for(let r=0;r<5200;r++){let o=n()*s,a=n()*s,c=3+n()*9,l=n()*Rt,h=n()>.5?255:190;e.strokeStyle=`rgba(${h},${h},${h},${.1+n()*.2})`,e.lineWidth=.6+n()*.9,e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(o+Math.cos(l)*c*.6,a+Math.sin(l)*c*.6,o+Math.cos(l+.4)*c,a+Math.sin(l+.4)*c),e.stroke()}let i={map:Hl(t,2),normalMap:Nl(t,1.6)};return jt._felt=i,i}function Ed(){if(jt._linen)return jt._linen;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d");e.fillStyle="#dcdcdc",e.fillRect(0,0,s,s);let n=zt(7722),i=4;for(let o=0;o<s;o+=i){let a=200+n()*45;e.fillStyle=`rgba(${a},${a},${a},0.85)`,e.fillRect(0,o,s,i*.55)}for(let o=0;o<s;o+=i){let a=170+n()*50;e.fillStyle=`rgba(${a},${a},${a},0.5)`,e.fillRect(o,0,i*.5,s)}for(let o=0;o<900;o++){let a=150+n()*110;e.fillStyle=`rgba(${a},${a},${a},0.25)`,e.fillRect(n()*s,n()*s,2+n()*5,1+n()*2)}let r={map:Hl(t,3),normalMap:Nl(t,1.2)};return jt._linen=r,r}function bd(){if(jt._leather)return jt._leather;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,s,s);let n=zt(3311);for(let r=0;r<3600;r++){let o=n()*s,a=n()*s,c=1+n()*3.4,l=175+n()*75;e.fillStyle=`rgba(${l},${l},${l},${.18+n()*.3})`,e.beginPath(),e.arc(o,a,c,0,$y),e.fill()}for(let r=0;r<60;r++){e.strokeStyle=`rgba(200,200,200,${.1+n()*.12})`,e.lineWidth=.8+n(),e.beginPath();let o=n()*s,a=n()*s;e.moveTo(o,a),e.bezierCurveTo(o+n()*60-30,a+n()*60-30,o+n()*60-30,a+n()*60-30,o+n()*40-20,a+n()*40-20),e.stroke()}let i={map:Hl(t,2),normalMap:Nl(t,1.4)};return jt._leather=i,i}function Ol(s=!1){let t=s?"_faceC":"_faceO";if(jt[t])return jt[t];let e=1024,n=512,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle="#efcfb4",r.fillRect(0,0,e,n);let o=e*.25,a=288,c=46,l=r.createLinearGradient(0,150,0,400);l.addColorStop(0,"rgba(255,240,228,0.55)"),l.addColorStop(.45,"rgba(255,244,232,0.0)"),l.addColorStop(1,"rgba(196,150,126,0.22)"),r.fillStyle=l,r.fillRect(o-190,150,380,250);for(let m of[-1,1]){let p=o+m*82,x=320,g=r.createRadialGradient(p,x,2,p,x,38);g.addColorStop(0,"rgba(226,138,124,0.42)"),g.addColorStop(.6,"rgba(226,138,124,0.18)"),g.addColorStop(1,"rgba(226,138,124,0)"),r.fillStyle=g,r.beginPath(),r.ellipse(p,x,40,26,0,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(138,106,85,0.85)",r.lineWidth=5,r.lineCap="round";for(let m of[-1,1]){let p=o+m*c;r.beginPath(),r.moveTo(p-m*19,254),r.quadraticCurveTo(p,246,p+m*19,251),r.stroke()}let h=m=>{let p=o+m*c;r.save(),r.beginPath(),r.ellipse(p,a,26,31,0,0,Math.PI*2),r.closePath(),r.fillStyle="#fbf6ef",r.fill(),r.clip();let x=r.createRadialGradient(p,a+4,3,p,a+2,24);x.addColorStop(0,"#5a3d2c"),x.addColorStop(.55,"#3c271d"),x.addColorStop(1,"#241612"),r.fillStyle=x,r.beginPath(),r.ellipse(p,a+2,22,25,0,0,Math.PI*2),r.fill(),r.fillStyle="#140d0a",r.beginPath(),r.ellipse(p,a+3,11,13,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,255,255,0.95)",r.beginPath(),r.ellipse(p-m*7,a-9,7.5,8.5,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,255,255,0.55)",r.beginPath(),r.ellipse(p+m*7,a+12,4,4.5,0,0,Math.PI*2),r.fill(),r.restore(),r.strokeStyle="#2a1a14",r.lineWidth=7,r.beginPath(),r.ellipse(p,a,26,31,0,Math.PI*1.06,Math.PI*1.94),r.stroke(),r.lineWidth=4,r.strokeStyle="rgba(42,26,20,0.8)",r.beginPath(),r.ellipse(p,a,26,31,0,Math.PI*.12,Math.PI*.5),r.stroke()},u=m=>{let p=o+m*c;r.strokeStyle="#2a1a14",r.lineWidth=6,r.lineCap="round",r.beginPath(),r.moveTo(p-24,a+2),r.quadraticCurveTo(p,a+16,p+24,a+2),r.stroke(),r.lineWidth=3;for(let x=-1;x<=1;x++)r.beginPath(),r.moveTo(p+x*12,a+10),r.lineTo(p+x*12+x*3,a+19),r.stroke()};s?(u(-1),u(1)):(h(-1),h(1)),r.strokeStyle="rgba(190,146,120,0.55)",r.lineWidth=5,r.lineCap="round",r.beginPath(),r.moveTo(o+1,312),r.quadraticCurveTo(o+8,320,o+1,322),r.stroke(),r.strokeStyle="#a05a52",r.lineWidth=6,r.beginPath(),r.moveTo(o-20,338),r.quadraticCurveTo(o,356,o+20,338),r.stroke(),r.fillStyle="rgba(214,140,132,0.35)",r.beginPath(),r.ellipse(o,350,15,6,0,0,Math.PI*2),r.fill();let d=new nn(i);return d.colorSpace=de,d.anisotropy=4,jt[t]=d,d}var v={},kn=12.4,Qy=10,tr=-.22;function jy(){let s=t=>new $t(t);v.grass=s({map:jt.ground,color:16777215,roughness:.94,metalness:0,vertexColors:!0,normalMap:jt.groundN,normalScale:new Z(.85,.85)}),v.snow=s({color:15922680,roughness:.62,metalness:0,transparent:!0,opacity:0}),v.snow.depthWrite=!1,v.dirt=s({map:jt.path,color:14996658,roughness:.93,metalness:0,normalMap:jt.dirtN,normalScale:new Z(.8,.8)}),v.bank=s({map:jt.sand,color:13089700,roughness:.72,metalness:.03}),v.soil=s({map:jt.soil,color:16777215,roughness:.95,metalness:0}),v.wood=s({map:jt.wood,color:15518112,roughness:.82,metalness:.02}),v.woodV=s({map:jt.woodV,color:15256742,roughness:.84,metalness:.02}),v.woodLight=s({map:jt.woodLight,color:15916472,roughness:.78,metalness:.02}),v.woodDark=s({map:jt.woodDark,color:13676676,roughness:.86,metalness:.02}),v.bark=s({map:jt.bark,color:11571052,roughness:.93,metalness:0}),v.bark.map.repeat.set(2,2),v.stone=s({map:jt.stone,color:16777215,roughness:.9,metalness:.02,normalMap:jt.stoneN,normalScale:new Z(.9,.9)}),v.stone.map.repeat.set(1.5,1.5),v.stoneDark=s({map:jt.stone,color:9209984,roughness:.92,metalness:.02}),v.shingle=s({map:jt.shingle,color:16777215,roughness:.88,metalness:.02,normalMap:jt.shingleN,normalScale:new Z(.8,.8)}),v.shingle.map.repeat.set(1,1),v.shingleA=s({map:jt.shingle,color:14206636,roughness:.9,metalness:.02}),v.shingleB=s({map:jt.shingle,color:12098944,roughness:.92,metalness:.02}),v.shingleC=s({map:jt.shingle,color:9271912,roughness:.94,metalness:.02}),v.mortar=s({color:10261636,roughness:.98,metalness:0}),v.chinking=s({color:9338726,roughness:.97}),v.woodTrim=s({map:jt.woodDark,color:11901298,roughness:.84,metalness:.02}),v.curtain=s({map:jt.clothCream,color:15786692,roughness:.95,side:he}),v.ironRust=s({color:6048316,roughness:.78,metalness:.6}),v.iron=s({color:3881528,roughness:.55,metalness:.85}),v.brass=s({color:13214051,roughness:.34,metalness:.9}),v.copper=s({color:9267786,roughness:.42,metalness:.8}),v.glassPane=new ha({color:14676210,roughness:.06,metalness:0,transparent:!0,opacity:.32,transmission:0,side:he}),v.windowGlow=new Ce({color:16764810,transparent:!0,opacity:.9}),v.fabricRed=s({map:jt.cloth,color:16777215,roughness:.92}),v.fabricCream=s({map:jt.clothCream,color:16777215,roughness:.94}),v.ash=s({color:7038560,roughness:.98}),v.charcoal=s({color:2762274,roughness:.95}),v.paper=s({map:jt.paper,color:16777215,roughness:.9,side:he}),v.canopy=s({color:10997644,roughness:.88,metalness:0,flatShading:!1}),v.canopyDark=s({color:9418866,roughness:.9,metalness:0,flatShading:!1}),v.canopyLight=s({color:12376474,roughness:.86,metalness:0,flatShading:!1}),v.canopyLeaf=s({color:16777215,roughness:.9,metalness:0,side:he}),v.grassBlade=s({color:11717530,roughness:.9,metalness:0,side:he}),Br(v.grassBlade,{amp:.045,speed:1.1,height:.4}),v.reed=s({color:10135658,roughness:.9,side:he}),Br(v.reed,{amp:.09,speed:.85,height:.85,phase:1.3}),v.rock=s({color:10262155,roughness:.95,metalness:.02,flatShading:!0}),v.leafOnGround=s({color:16777215,roughness:.9,side:he,transparent:!0,opacity:0}),v.flower=s({color:16052192,roughness:.8,transparent:!0,opacity:0}),v.snowCap=s({color:16185594,roughness:.55}),v.water=new xn({transparent:!0,depthWrite:!1,uniforms:{uRefl:{value:null},uTexMatrix:{value:new Dt},uNormal:{value:jt.waterN},uTime:{value:0},uSunDir:{value:new T(0,1,0)},uSunColor:{value:new yt(16773852)},uDeep:{value:new yt(1784386)},uShallow:{value:new yt(5078144)},uSky:{value:new yt(9151412)},uBright:{value:1},uUseRefl:{value:1},uRain:{value:0}},vertexShader:`
      uniform mat4 uTexMatrix;
      varying vec4 vReflUv;
      varying vec3 vWorld;
      varying vec2 vUvW;
      varying float vWX;
      void main(){
        vUvW = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vWX = wp.x;
        vReflUv = uTexMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform sampler2D uRefl;
      uniform sampler2D uNormal;
      uniform float uTime, uBright, uRain, uUseRefl;
      uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uSky;
      varying vec4 vReflUv;
      varying vec3 vWorld;
      varying vec2 vUvW;
      varying float vWX;

      // \u7B80\u6613\u6D9F\u6F2A\uFF1A\u4E00\u7EC4\u968F\u65F6\u95F4\u6269\u6563\u7684\u5706\u73AF
      float ripples(vec2 uv, float t){
        float acc = 0.0;
        for(int i=0;i<3;i++){
          vec2 c = vec2(0.35 + float(i)*0.17, 0.3 + float(i)*0.21);
          float d = length((uv - c) * vec2(1.0, 1.6));
          float ph = fract(t * 0.35 + float(i) * 0.37);
          float ring = smoothstep(0.02, 0.0, abs(d - ph * 0.55));
          acc += ring * (1.0 - ph);
        }
        return acc;
      }

      void main(){
        vec3 n1 = texture2D(uNormal, vUvW * 1.4 + vec2(uTime * 0.012, uTime * 0.03)).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(uNormal, vUvW * 2.3 - vec2(uTime * 0.02, uTime * 0.022)).xyz * 2.0 - 1.0;
        vec3 nb = normalize(n1 + n2);
        float rip = ripples(vUvW * vec2(3.0, 8.0), uTime) * (0.4 + uRain * 1.6);
        vec3 N = normalize(vec3(nb.x * (0.35 + uRain * 0.35) + rip * 0.12, 1.0, nb.z * (0.35 + uRain * 0.35)));

        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.4);

        vec2 ruv = vReflUv.xy / max(vReflUv.w, 0.0001);
        ruv += N.xz * 0.035;
        vec3 refl = uUseRefl > 0.5
          ? texture2D(uRefl, clamp(ruv, 0.002, 0.998)).rgb
          : uSky * 0.85;

        vec3 H = normalize(normalize(uSunDir) + V);
        float spec = pow(max(dot(N, H), 0.0), 180.0) * 2.4;

        float edge = smoothstep(0.0, 0.10, vUvW.x) * smoothstep(1.0, 0.90, vUvW.x);
        vec3 body = mix(uShallow, uDeep, 0.35 + 0.4 * (1.0 - fres));
        vec3 col = mix(body, refl, clamp(0.18 + fres * 0.88, 0.0, 1.0));
        col += spec * uSunColor;
        col *= uBright;

        // \u5CB8\u8FB9\u767D\u6CAB
        float shore = 1.0 - edge;
        float foam = shore * (0.35 + 0.65 * sin(vUvW.y * 90.0 + uTime * 2.2) * 0.5 + 0.35);
        col = mix(col, vec3(0.74, 0.79, 0.80) * uBright, clamp(foam, 0.0, 0.5) * 0.55);

        float endFade = smoothstep(11.55, 10.35, abs(vWX));
        float alpha = mix(0.72, 0.98, fres) * mix(0.25, 1.0, edge) * (0.12 + 0.88 * endFade);
        gl_FragColor = vec4(col, alpha);
      }`}),v.barrelWater=s({color:4156016,roughness:.08,metalness:.2}),v.shadow=new Ce({map:_d(),color:0,transparent:!0,opacity:.42,depthWrite:!1,blending:ni})}function t1(){let s=B.layout.stream.map(([a,c])=>new T(a,0,c)),n=new Fn(s,!1,"catmullrom",.5).getSpacedPoints(200);n.sort((a,c)=>a.x-c.x);let i=new Float32Array(n.length),r=new Float32Array(n.length);return n.forEach((a,c)=>{i[c]=a.x,r[c]=a.z}),{zAt:a=>{if(a<=i[0])return r[0];if(a>=i[i.length-1])return r[r.length-1];let c=0,l=i.length-1;for(;l-c>1;){let u=c+l>>1;i[u]<=a?c=u:l=u}let h=(a-i[c])/(i[l]-i[c]||1);return Pt(r[c],r[l],h)},xMin:i[0],xMax:i[i.length-1]}}var Bi=s=>.48+.95*Math.exp(-Math.pow((s-1.35)/2.1,2))+.045*Math.sin(s*1.7),e1=s=>.38+.2*Math.exp(-Math.pow((s-1.35)/2.1,2)),wa=class{constructor(t,e,n){this.scene=t,this.renderer=n,this.time=e,Object.keys(v).length||jy(),this.root=new Jt,this.root.name="world",t.add(this.root),this.noise=zr(9173),this.noise2=zr(4412),this.stream=t1(),this.waterY=tr,this.snowAmount=0,this.buildSky(),this.buildTerrain(),this.computeAnchors(),this.buildPaths(),this.buildStream(),this.buildDome(),this.buildTrees(),this.buildScatter(),this.buildFallingLeaves(),this.buildFootprints(),this.buildShoreDetail(),this.buildLights(),this.buildStars(),this.buildWaterReflection(),this.applySeason(0)}heightAt(t,e){let n=hs(this.noise,t*.16,e*.16,3)*.26,i=hs(this.noise2,t*.055,e*.055,2)*.58,r=this.stream.zAt(t),o=Math.abs(e-r)/Math.max(.35,Bi(t)),a=Gt(1-Qe(1,4.2,o),0,1),c=(n+i)*(1-a*.82);c-=e1(t)*a;let l=B.layout.cabin,h=Math.abs(t-l.x)-l.w*.62,u=Math.abs(e-l.z)-l.d*.62,d=Gt(1-Qe(-.2,1.5,Math.max(h,u)),0,1);c=Pt(c,.02,d*.92);let m=B.layout.plots,p=Math.abs(t-m.x)-1.75,x=Math.abs(e-m.z)-1.15;c=Pt(c,.02,Gt(1-Qe(-.3,1.1,Math.max(p,x)),0,1)*.75);let g=Math.hypot(t,e),f=1-a*.92;return c+=Qe(Qy-1.5,kn,g)*.62*(1+.25*Math.sin(Math.atan2(e,t)*5))*f,c}buildSky(){this.skyCanvas=document.createElement("canvas"),this.skyCanvas.width=4,this.skyCanvas.height=128,this.skyTex=new nn(this.skyCanvas),this.skyTex.colorSpace=de,this.scene.background=this.skyTex,this.scene.fog=new ta(14477040,.0085),this._skyKey=""}updateSky(t){let e=`${t.sky.getHexString()}|${t.fog.getHexString()}`;if(e===this._skyKey)return;this._skyKey=e;let n=this.skyCanvas.getContext("2d"),i=n.createLinearGradient(0,0,0,128);i.addColorStop(0,"#"+t.sky.clone().offsetHSL(0,-.02,.03).getHexString()),i.addColorStop(.45,"#"+t.sky.getHexString()),i.addColorStop(.78,"#"+t.fog.clone().offsetHSL(0,0,.02).getHexString()),i.addColorStop(1,"#"+t.fog.getHexString()),n.fillStyle=i,n.fillRect(0,0,4,128),this.skyTex.needsUpdate=!0}buildTerrain(){let t=new Ys(.02,kn,108,46),e=t.attributes.position,n=new Float32Array(e.count*3),i=new yt;for(let x=0;x<e.count;x++){let g=e.getX(x),_=e.getY(x);e.setZ(x,0);let y=this.heightAt(g,_);e.setXYZ(x,g,y,_);let M=hs(this.noise2,g*.7,_*.7,3),R=hs(this.noise,g*.28+11,_*.28-7,3),E=1+M*.2+R*.34,b=this.stream.zAt(g),I=Math.abs(_-b)/Math.max(.4,Bi(g)),w=Gt(1-Qe(.95,2.7,I),0,1),A=Gt(1-Qe(2.7,4.4,I),0,1);E*=1-A*.12;for(let Y of B.layout.stumps){let D=Math.hypot(g-Y[0],_-Y[1]);E*=1-Gt(1-Qe(.8,2.8,D),0,1)*.16}let N=B.layout.cabin,k=Math.max(Math.abs(g-N.x)-N.w*.5,Math.abs(_-N.z)-N.d*.5);if(E*=1-Gt(1-Qe(-.1,1.2,k),0,1)*.22,i.setRGB(E*(.96+R*.13),E*(1+R*.05),E*(.88-R*.1)),w>.001){let Y=1.5+R*.12;i.lerp(new yt(Y*1,Y*.94,Y*.82),w*.92)}n[x*3]=i.r,n[x*3+1]=i.g,n[x*3+2]=i.b}t.setAttribute("color",new He(n,3)),ya(t);let r=t.attributes.uv;for(let x=0;x<e.count;x++)r.setXY(x,e.getX(x)/6+.5,e.getZ(x)/6+.5);r.needsUpdate=!0,this.groundGeo=t;let o=new dt(t,v.grass);o.receiveShadow=!0,o.name="ground",this.root.add(o);let a=new et(kn+.02,kn+.02,.72,96,1,!0),c=new dt(a,v.soil);c.position.y=-.4,c.receiveShadow=!0,this.root.add(c);let l=new et(kn+.9,kn+1.05,.34,80,1),h=new dt(l,v.woodDark);h.position.y=-.93,h.receiveShadow=!0,h.castShadow=!0,this.root.add(h);let u=new dt(new ge(kn+.92,.045,8,96),v.brass);u.rotation.x=Math.PI/2,u.position.y=-.775,this.root.add(u);let d=u.clone();d.position.y=-1.09,d.scale.setScalar(1.005),this.root.add(d);let m=t.clone(),p=m.attributes.position;for(let x=0;x<p.count;x++)p.setY(x,p.getY(x)+.055);this.snowMesh=new dt(m,v.snow),this.snowMesh.name="snowBlanket",this.snowMesh.material.transparent=!0,this.snowMesh.renderOrder=1,this.snowMesh.receiveShadow=!0}ribbon(t,e,n,i=.012,r=26){let o=t.map(x=>new Z(x[0],x[1])),c=new Fn(o.map(x=>new T(x.x,0,x.y)),!1,"catmullrom",.4).getSpacedPoints(r),l=[],h=[],u=[],d=0;for(let x=0;x<c.length;x++){let g=c[x],f=c[Math.min(x+1,c.length-1)],_=c[Math.max(x-1,0)],y=f.x-_.x,M=f.z-_.z,R=Math.hypot(y,M)||1,E=-M/R,b=y/R,I=e(x/(c.length-1))*.5,w=g.x+E*I,A=g.z+b*I,N=g.x-E*I,k=g.z-b*I;if(l.push(w,this.heightAt(w,A)+i,A),l.push(N,this.heightAt(N,k)+i,k),x>0&&(d+=Math.hypot(g.x-_.x,g.z-_.z)),h.push(0,d*.45,1,d*.45),x<c.length-1){let Y=x*2;u.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}let m=new me;m.setAttribute("position",new qt(l,3)),m.setAttribute("uv",new qt(h,2)),m.setIndex(u),ya(m);let p=new dt(m,n);return p.receiveShadow=!0,p}buildPaths(){let t=r=>.74+.22*Math.sin(r*9.1+1.7)+.1*Math.sin(r*21);for(let r of this.paths){let o=this.ribbon(r.p,a=>r.w*t(a)*(r===this.paths[0]?1+1.15*Math.exp(-8*a):1),v.dirt,.014,30);o.name="path",this.root.add(o)}let e=new Ye("path-edge"),n=zt(730),i=new Me(1,0);for(let r of this.paths){let o=new Fn(r.p.map(([a,c])=>new T(a,0,c)));for(let a=0;a<65;a++){let c=n(),l=o.getPoint(c),h=o.getTangent(c),u=(n()<.5?-1:1)*r.w*t(c)*(.38+n()*.32),d=l.x+h.z*u,m=l.z-h.x*u,p=.014+n()*.032;e.put(i,v.stoneDark,[d,this.heightAt(d,m)+.012,m],[0,n()*Rt,0],[p,p*.46,p*.8])}}e.build(this.root)}buildStream(){let i=[],r=[],o=[],a=0,c=null;for(let u=0;u<=150;u++){let d=u/150,m=Pt(-11.42,11.42,d),p=this.stream.zAt(m),x=Bi(m)*.92;if(i.push(m,tr,p-x),i.push(m,tr,p+x),c&&(a+=Math.hypot(m-c.x,p-c.z)),c={x:m,z:p},r.push(0,a*.22,1,a*.22),u<150){let g=u*2;o.push(g,g+1,g+2,g+1,g+3,g+2)}}let l=new me;l.setAttribute("position",new qt(i,3)),l.setAttribute("uv",new qt(r,2)),l.setIndex(o),ya(l);let h=new dt(l,v.water);h.name="water",h.receiveShadow=!1,h.renderOrder=3,this.root.add(h),this.water=h}buildDome(){let t=B.world.domeR,e=l=>new xn({uniforms:{uColor:{value:new yt(14676223)},uRim:{value:new yt(12575999)},uStrength:{value:l===Ke?.19:.14},uTime:{value:0},uGlow:{value:1}},vertexShader:`
        varying vec3 vN; varying vec3 vV; varying vec3 vWp; varying vec2 vUv;
        void main(){
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position,1.0);
          vWp = wp.xyz;
          vN = normalize(mat3(modelMatrix) * normal);
          vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        uniform vec3 uColor; uniform vec3 uRim; uniform float uStrength; uniform float uTime; uniform float uGlow;
        varying vec3 vN; varying vec3 vV; varying vec3 vWp; varying vec2 vUv;
        void main(){
          vec3 N = normalize(vN);
          vec3 V = normalize(vV);
          float f = pow(1.0 - clamp(dot(N,V),0.0,1.0), 2.6);
          // \u5F27\u5F62\u9AD8\u5149\u5E26
          float band = pow(max(0.0, sin(vWp.x*0.42 + vWp.z*0.31 + 1.2)), 22.0);
          float band2 = pow(max(0.0, sin(vWp.x*0.9 - vWp.z*0.5 - 2.1)), 34.0);
          float spec = (band*0.05 + band2*0.035) * f * uGlow;
          // \u9876\u90E8\u6E10\u4EAE
          float top = smoothstep(0.0, 1.0, vUv.y) * 0.10;
          vec3 c = mix(uColor, uRim, f) * (f*1.15 + 0.10 + top) + vec3(spec);
          float a = clamp((f * uStrength + 0.012) * uGlow + spec*0.6, 0.0, 1.0);
          gl_FragColor = vec4(c, a);
        }`,transparent:!0,depthWrite:!1,side:l,blending:gn});this.glassOuter=new dt(new ee(t,48,26,0,Rt,0,Math.PI/2),e(ri)),this.glassInner=new dt(new ee(t-.05,38,20,0,Rt,0,Math.PI/2),e(Ke)),this.glassOuter.renderOrder=6,this.glassInner.renderOrder=5,this.root.add(this.glassOuter,this.glassInner);let n=new Jt,i=[new Z(.001,0),new Z(.16,0),new Z(.14,.1),new Z(.2,.2),new Z(.12,.3),new Z(.19,.4),new Z(.11,.5),new Z(.001,.54)],r=new Ir(i,20),o=new dt(r,v.brass);o.position.y=t-.02,o.castShadow=!0,n.add(o);let a=new dt(new ee(.13,16,12),v.brass);a.position.y=t+.66,n.add(a),this.root.add(n),this.knob=n;let c=new dt(new ee(t*.985,48,28),new Ce({map:Md(),transparent:!0,opacity:.5,side:Ke,depthWrite:!1}));c.material.color.setHex(12572390),c.renderOrder=-1,this.root.add(c),this.smudge=c}makeTreeShape(t,e=1){let n=zt(t),i=(2.55+n()*.95)*e,r=(.195+n()*.055)*e,o=r*.34,a=(n()-.5)*.2,c=n()*Rt,l=12,h=new et(o,r,i,11,l,!1),u=h.attributes.position;for(let M=0;M<u.count;M++){let R=u.getY(M)+i/2,E=Gt(R/i,0,1),b=a*E*E*i*.55,I=Math.cos(c)*b,w=Math.sin(c)*b,A=Math.sin(E*6.3+t)*.035*E,N=Math.cos(E*5.1+t*1.7)*.028*E,k=1+(1-Qe(0,.1,E))*.75;u.setX(M,u.getX(M)*k+I+A),u.setZ(M,u.getZ(M)*k+w+N)}h.computeVertexNormals();let d=[],m=[],p=T,x=new p(0,1,0),g=(M,R,E,b,I=6)=>{let w=R.clone().sub(M),A=w.length();if(A<.02)return;let N=new et(b,E,A,I,1,!0),k=new fe().setFromUnitVectors(x,w.clone().normalize());N.applyMatrix4(new Dt().compose(M.clone().add(R).multiplyScalar(.5),k,new p(1,1,1))),d.push(N)},f=(M,R,E,b,I)=>{let w=M.clone().addScaledVector(R,E);if(g(M,w,b,b*.62,I>0?6:5),I<=0){m.push({pos:w.clone(),r:(.34+n()*.22)*e});return}let A=I>=2?3:2;for(let N=0;N<A;N++){let k=N/A*Rt+n()*1.2,Y=R.clone().add(new p(Math.cos(k)*(.62+n()*.4),.22+n()*.3,Math.sin(k)*(.62+n()*.4))).normalize();f(w,Y,E*(.6+n()*.16),b*(.58+n()*.08),I-1),I===2&&n()>.5&&m.push({pos:w.clone(),r:(.24+n()*.14)*e})}},_=3+Math.floor(n()*2);for(let M=0;M<_;M++){let R=.52+M/_*.4,E=i*R,b=M/_*Rt+n()*.9,I=Math.cos(c)*a*R*R*i*.55,w=Math.sin(c)*a*R*R*i*.55,A=new p(I,E,w),N=new p(Math.cos(b)*.78,.72+n()*.3,Math.sin(b)*.78).normalize();f(A,N,(.95+n()*.4)*e,(.062+n()*.02)*e,2)}let y=new p(Math.cos(c)*a*i*.55,i,Math.sin(c)*a*i*.55);g(new p(y.x,i*.86,y.z),y,r*.4,r*.24,5);for(let M=0;M<5;M++){let R=M/5*Rt+n();m.push({pos:new p(y.x+Math.cos(R)*.22,i+.1+n()*.22,y.z+Math.sin(R)*.22),r:(.36+n()*.2)*e})}return{trunkGeo:h,branchGeos:d,blobs:m,trunkH:i,leanDir:c,lean:a}}leafCardGeo(){let e=[],n=[];for(let o=0;o<7;o++){let a=o/7*Rt,c=.5*(.68+.5*Math.abs(Math.sin(a*2.5)));e.push(Math.cos(a)*c,Math.sin(a)*c*.56,0),n.push(.5+Math.cos(a)*.5,.5+Math.sin(a)*.5)}e.push(0,0,.03),n.push(.5,.5);let i=[];for(let o=0;o<7;o++)i.push(o,(o+1)%7,7);let r=new me;return r.setAttribute("position",new qt(e,3)),r.setAttribute("uv",new qt(n,2)),r.setIndex(i),r.computeVertexNormals(),r}buildTrees(){let t=new Ye("trunks");this.blobGeo=dd(new Me(1,1));{let u=this.blobGeo.attributes.position,d=zr(777);for(let m=0;m<u.count;m++){let p=new T(u.getX(m),u.getY(m),u.getZ(m)),x=1+hs(d,p.x*1.7+3,p.z*1.7+p.y,2)*.26;p.multiplyScalar(x),u.setXYZ(m,p.x,p.y,p.z)}this.blobGeo.computeVertexNormals()}this.trees=[],this.canopyData=[],B.layout.stumps.forEach(([u,d],m)=>{let p=.92+m%3*.1,x=this.makeTreeShape(1e3+m*37,p),g=this.heightAt(u,d),f=m*2.1+.4,_=new Dt().compose(new T(u,g,d),new fe().setFromEuler(new Ee(0,f,0)),new T(1,1,1));t.add(x.trunkGeo,v.bark,_);for(let R of x.branchGeos)t.add(R,v.bark,_);let y=zt(700+m*13),M={x:u,z:d,y0:g,shape:x,m:_,alive:!0,regrowAt:0,count:0};for(let R of x.blobs){let E=R.pos.clone().applyMatrix4(_),b=new fe().setFromEuler(new Ee(y()*3,y()*3,y()*3));this.canopyData.push({pos:E,r:R.r,q:b,tree:m}),M.count++;for(let I=0;I<1;I++){let w=new T((y()-.5)*R.r*1.15,(y()-.4)*R.r*1,(y()-.5)*R.r*1.15);this.canopyData.push({pos:E.clone().add(w),r:R.r*(.52+y()*.3),q:b,tree:m}),M.count++}}this.trees.push(M),this.addContactShadow(u,d,1.7*p)}),this.trunkMesh=t.build(this.root,{cast:!0}),this.trunkMesh.name="trunks";let n=this.canopyData.length;this.canopyMesh=new Yn(this.blobGeo,v.canopy,n),this.canopyMesh.castShadow=!0,this.canopyMesh.receiveShadow=!0,this.canopyMesh.frustumCulled=!1,this.canopyMesh.instanceMatrix.setUsage(ls);let i=new yt,r=zt(31);for(let u=0;u<n;u++){let d=.84+r()*.32;i.setRGB(d,d*(.97+r()*.08),d*(.9+r()*.08)),this.canopyMesh.setColorAt(u,i)}this.canopyMesh.instanceColor.needsUpdate=!0,this.root.add(this.canopyMesh),this.treeVarColors=new Float32Array(n*3);for(let u=0;u<n;u++)this.treeVarColors[u*3]=this.canopyMesh.instanceColor.array[u*3],this.treeVarColors[u*3+1]=this.canopyMesh.instanceColor.array[u*3+1],this.treeVarColors[u*3+2]=this.canopyMesh.instanceColor.array[u*3+2];let o=[],a=zt(5150);for(let u of this.canopyData)for(let m=0;m<5;m++){let p=a()*Rt,x=Math.acos(a()*2-1),g=new T(Math.sin(x)*Math.cos(p),Math.cos(x)*.85,Math.sin(x)*Math.sin(p)),f=u.pos.clone().addScaledVector(g,u.r*(.86+a()*.3)),_=new fe().setFromEuler(new Ee(a()*Rt,a()*Rt,a()*Rt));o.push({pos:f,q:_,s:u.r*(.5+a()*.42),tree:u.tree})}this.leafData=o;let c=this.leafCardGeo();this.treeLeafMesh=new Yn(c,v.canopyLeaf,o.length),this.treeLeafMesh.castShadow=!0,this.treeLeafMesh.frustumCulled=!1,this.treeLeafMesh.instanceMatrix.setUsage(ls);let l=new yt,h=zt(6262);for(let u=0;u<o.length;u++){let d=.78+h()*.42;l.setRGB(d,d*(.95+h()*.1),d*(.86+h()*.12)),this.treeLeafMesh.setColorAt(u,l)}this.treeLeafMesh.instanceColor.needsUpdate=!0,this.root.add(this.treeLeafMesh),this.rebuildCanopy(1)}rebuildCanopy(t){if(!this.canopyMesh)return;let e=new Dt,n=new T;for(let i=0;i<this.canopyData.length;i++){let r=this.canopyData[i],o=this.trees[r.tree],a=o&&o.alive?1:0,c=Math.max(1e-4,r.r*t*a);n.set(c,c,c),e.compose(r.pos,r.q,n),this.canopyMesh.setMatrixAt(i,e)}if(this.canopyMesh.instanceMatrix.needsUpdate=!0,this.treeLeafMesh){let i=new T;for(let r=0;r<this.leafData.length;r++){let o=this.leafData[r],a=this.trees[o.tree],c=a&&a.alive?1:0,l=Math.max(1e-4,o.s*t*c);i.set(l,l,l),e.compose(o.pos,o.q,i),this.treeLeafMesh.setMatrixAt(r,e)}this.treeLeafMesh.instanceMatrix.needsUpdate=!0}}addContactShadow(t,e,n){let i=new Pe(n*2,n*2),r=new dt(i,v.shadow);return r.rotation.x=-Math.PI/2,r.position.set(t,this.heightAt(t,e)+.02,e),r.renderOrder=0,this.root.add(r),r}buildScatter(){let t=zt(20261),e=new me,n=[];for(let[p,x,g]of[[0,.25,.095],[2.3,.18,.11],[4.6,.32,.07]]){let f=(_,y)=>{let M=y*.018*(1-_),R=g*_*_;return[M*Math.cos(p)+R*Math.sin(p),x*_,R*Math.cos(p)-M*Math.sin(p)]};n.push(...f(0,-1),...f(0,1),...f(.55,1),...f(0,-1),...f(.55,1),...f(.55,-1),...f(.55,-1),...f(.55,1),...f(1,0))}e.setAttribute("position",new qt(n,3));let i=[];for(let p=0;p<n.length/3;p++)i.push(p%2,n[p*3+1]*2);e.setAttribute("uv",new qt(i,2)),e.computeVertexNormals(),this.bladeGeo=e;let r=[],o=3e3,a=0;for(;r.length<o&&a<o*8;){a++;let p=t()*Rt,x=Math.sqrt(t())*kn*.995,g=Math.cos(p)*x,f=Math.sin(p)*x;if(this.isExcluded(g,f))continue;let _=this.stream.zAt(g);if(Math.abs(f-_)<Bi(g)+.12)continue;let M=this.heightAt(g,f);r.push({p:[g,M,f],r:[0,t()*Rt,0],s:[1,(.42+t()*.6)*Gt(this.pathProximity(g,f),.45,1),1]})}this.grassMesh=Dn(e,v.grassBlade,r,{cast:!1,recv:!0}),this.grassMesh.name="grass";let c=new yt;for(let p=0;p<r.length;p++){let x=.62+t()*.34;c.setRGB(x,x*(.94+t()*.12),x*.86),this.grassMesh.setColorAt(p,c)}this.grassMesh.instanceColor.needsUpdate=!0,this.root.add(this.grassMesh);let l=new Me(1,0);{let p=l.attributes.position,x=zr(313);for(let g=0;g<p.count;g++){let f=new T(p.getX(g),p.getY(g),p.getZ(g));f.multiplyScalar(.72+Math.abs(hs(x,f.x*2.1,f.z*2.1+f.y,2))*.7),p.setXYZ(g,f.x,f.y*.72,f.z)}l.computeVertexNormals()}let h=[];for(let p=0;p<90;p++){let x=t()*Rt,g=Math.sqrt(t())*kn*.98,f=Math.cos(x)*g,_=Math.sin(x)*g,y=this.stream.zAt(f),R=Math.abs(_-y)<Bi(f)+1.1;if(!R&&t()>.45||this.isExcluded(f,_,.6))continue;let E=.07+t()*(R?.24:.16);h.push({p:[f,this.heightAt(f,_)+E*.25,_],r:[t()*3,t()*Rt,t()*3],s:[E*(1+t()*.5),E*(.6+t()*.4),E*(1+t()*.5)]})}this.rockMesh=Dn(l,v.rock,h,{cast:!0,recv:!0}),this.root.add(this.rockMesh);let u=[];for(let p=0;p<220;p++){let x=-8.4+t()*16.8,g=this.stream.zAt(x),f=Bi(x),_=t()>.5?1:-1,y=g+_*(f+t()*.55);this.isExcluded(x,y,.4)||u.push({p:[x,this.heightAt(x,y),y],r:[0,t()*Rt,0],s:[.8+t()*.6,.7+t()*.8,1]})}this.reedMesh=Dn(e,v.reed,u,{cast:!1}),this.root.add(this.reedMesh);{let p=new me;{let M=[],R=[];for(let b=0;b<7;b++){let I=b/7*Rt,w=.038*(.72+.4*Math.abs(Math.sin(I*2.5)));M.push(Math.cos(I)*w,Math.sin(I)*w*.62,Math.pow(Math.cos(I),2)*.012),R.push(.5+Math.cos(I)*.5,.5+Math.sin(I)*.5)}M.push(0,0,.016),R.push(.5,.5);let E=[];for(let b=0;b<7;b++)E.push(b,(b+1)%7,7);p.setAttribute("position",new qt(M,3)),p.setAttribute("uv",new qt(R,2)),p.setIndex(E),p.computeVertexNormals()}let x=[],g=zt(3311);for(let y=0;y<900;y++){let M=g()*Rt,R=Math.sqrt(g())*kn*.97,E=Math.cos(M)*R,b=Math.sin(M)*R;if(this.isExcluded(E,b,0))continue;let I=!1;for(let w of B.layout.stumps)Math.hypot(E-w[0],b-w[1])<3.2&&(I=!0);!I&&g()>.42||x.push({p:[E,this.heightAt(E,b)+.055,b],r:[-Math.PI/2+(g()-.5)*.4,0,g()*Rt],s:[.75+g()*.7,.75+g()*.7,1]})}this.leafMesh=Dn(p,v.leafOnGround,x,{cast:!1,recv:!0}),this.leafMesh.name="fallenLeaves";let f=new yt,_=zt(5521);for(let y=0;y<x.length;y++){let M=_();f.setHSL(.05+M*.08,.52+M*.26,.34+_()*.16,de),this.leafMesh.setColorAt(y,f)}this.leafMesh.instanceColor.needsUpdate=!0,this.root.add(this.leafMesh)}{let p=new Me(.024,0),x=[],g=zt(7788);for(let y=0;y<150;y++){let M=g()*Rt,R=Math.sqrt(g())*kn*.96,E=Math.cos(M)*R,b=Math.sin(M)*R;this.isExcluded(E,b,0)||x.push({p:[E,this.heightAt(E,b)+.16+g()*.1,b],s:[1,1,1]})}this.flowerMesh=Dn(p,v.flower,x,{cast:!1,recv:!1}),this.flowerMesh.name="flowers";let f=new yt,_=zt(9931);for(let y=0;y<x.length;y++)f.setHSL(_()>.5?.12:.02,.35,.88,de),this.flowerMesh.setColorAt(y,f);this.flowerMesh.instanceColor.needsUpdate=!0,this.root.add(this.flowerMesh)}{let p=[],x=[],g=zt(4419);for(let f=0;f<34;f++){let _=B.layout.stumps[f%B.layout.stumps.length],y=g()*Rt,M=1.1+g()*2.2,R=_[0]+Math.cos(y)*M,E=_[1]+Math.sin(y)*M;if(this.isExcluded(R,E,.2))continue;let b=this.heightAt(R,E),I=.7+g()*.7;x.push({p:[R,b,E],r:[0,g()*Rt,0],s:[I,I,I]}),p.push({p:[R,b+.045*I,E],r:[(g()-.5)*.3,g()*Rt,(g()-.5)*.3],s:[I,I,I]})}if(x.length){let f=new et(.008,.012,.05,5),_=new ee(.032,9,6,0,Rt,0,Math.PI*.55),y=new $t({color:15260868,roughness:.9}),M=new $t({color:12610122,roughness:.75,flatShading:!0});this.root.add(Dn(f,y,x,{cast:!1})),this.root.add(Dn(_,M,p,{cast:!0}))}}{let p=[],x=zt(6613);for(let _=0;_<90;_++){let y=x()*Rt,M=Math.sqrt(x())*kn*.96,R=Math.cos(y)*M,E=Math.sin(y)*M;if(this.isExcluded(R,E,.1))continue;let b=.14+x()*.24;p.push({p:[R,this.heightAt(R,E)+.012,E],r:[Math.PI/2+(x()-.5)*.2,x()*Rt,0],s:[1,b,1]})}let g=new et(.006,.009,1,4),f=new $t({color:7034176,roughness:.95});this.root.add(Dn(g,f,p,{cast:!1}))}let d=new Ye("steps"),m=[[-4.2,0],[-1.5,1],[1.1,2],[3.3,1]];for(let[p,x]of m){let g=this.stream.zAt(p)+(x-1)*.42,f=l.clone();f.scale(.46,.16,.4),d.put(f,v.stone,[p,tr+.08,g],[0,p*1.7,0])}d.build(this.root)}leafGeo(){if(this._leafGeoCache)return this._leafGeoCache;let t=7,e=[],n=[];for(let o=0;o<t;o++){let a=o/t*Rt,c=.5*(.68+.5*Math.abs(Math.sin(a*2.5)));e.push(Math.cos(a)*c,Math.sin(a)*c*.58,Math.pow(Math.cos(a),2)*.06),n.push(.5+Math.cos(a)*.5,.5+Math.sin(a)*.5)}e.push(0,0,.1),n.push(.5,.5);let i=[];for(let o=0;o<t;o++)i.push(o,(o+1)%t,t);let r=new me;return r.setAttribute("position",new qt(e,3)),r.setAttribute("uv",new qt(n,2)),r.setIndex(i),r.computeVertexNormals(),this._leafGeoCache=r,r}buildFallingLeaves(){this.fallMat=new $t({color:16777215,roughness:.9,side:he,transparent:!0,opacity:0}),this.fall=new Yn(this.leafGeo(),this.fallMat,30),this.fall.instanceMatrix.setUsage(ls),this.fall.frustumCulled=!1,this.fall.castShadow=!1,this.fallData=[];let e=zt(9911),n=new yt;for(let i=0;i<30;i++){let r=B.layout.stumps[i%B.layout.stumps.length];this.fallData.push({x:r[0],z:r[1],r:.5+e()*1.5,a:e()*Rt,y:1.4+e()*1.5,spd:.28+e()*.22,spin:(e()-.5)*3,rot:e()*Rt,tilt:e()*.8}),n.setHSL(.05+e()*.08,.55,.42+e()*.14,de),this.fall.setColorAt(i,n)}this.fall.instanceColor.needsUpdate=!0,this.root.add(this.fall)}buildFootprints(){let e=new Pe(.075,.11);e.rotateX(-Math.PI/2),this.printMat=new Ce({color:2761756,transparent:!0,opacity:.16,depthWrite:!1}),this.prints=new Yn(e,this.printMat,48),this.prints.instanceMatrix.setUsage(ls),this.prints.frustumCulled=!1,this.prints.renderOrder=2,this.printData=[];let n=new yt(0,0,0);for(let i=0;i<48;i++)this.printData.push({life:0,x:0,z:0,rot:0}),this.prints.setColorAt(i,n);this.prints.instanceColor.needsUpdate=!0,this.root.add(this.prints),this._printIdx=0,this._printAcc=0}addPrint(t,e,n){let i=this.printData[this._printIdx];this._printIdx=(this._printIdx+1)%this.printData.length,i.life=1,i.x=t,i.z=e,i.rot=n}buildShoreDetail(){let t=zt(3377),e=[];for(let r=0;r<90;r++){let o=-11.2+t()*22.4,a=this.stream.zAt(o),c=t()>.5?1:-1,l=a+c*(Bi(o)*.92+.06+t()*.34),h=.028+t()*.05;e.push({p:[o,this.heightAt(o,l)+h*.3,l],r:[t()*3,t()*Rt,t()*3],s:[h*1.3,h*.65,h*1.1]})}let n=new Me(1,0);this.root.add(Dn(n,v.rock,e,{cast:!1}));let i=new Pe(1,1);this.foams=[];for(let r of[-5.2,.6,4.8]){let o=this.stream.zAt(r);for(let a=0;a<3;a++){let c=new dt(i,new Ce({map:Ma(),color:15267583,transparent:!0,opacity:0,depthWrite:!1,blending:gn}));c.rotation.x=-Math.PI/2,c.position.set(r+(a-1)*.28,tr+.012,o+(a-1)*.18),c.scale.set(.5+a*.1,.32,1),c.renderOrder=4,this.root.add(c),this.foams.push(c)}}}isExcluded(t,e,n=0){let i=B.layout.cabin;if(Math.abs(t-i.x)<i.w*.55+n&&Math.abs(e-i.z)<i.d*.55+n)return!0;let r=B.layout.plots;if(Math.abs(t-r.x)<1.9+n&&Math.abs(e-r.z)<1.25+n)return!0;let o=B.layout.coop;return!!(Math.hypot(t-o.x,e-o.z)<1.5+n||Math.hypot(t-B.layout.bench.x,e-B.layout.bench.z)<.95+n||Math.hypot(t-B.layout.lamp.x,e-B.layout.lamp.z)<.5+n||this.pathProximity&&this.pathProximity(t,e)<.23+n)}buildLights(){this.sun=new kr(16773852,1.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(3072,3072);let t=13;this.sun.shadow.camera.left=-t,this.sun.shadow.camera.right=t,this.sun.shadow.camera.top=t,this.sun.shadow.camera.bottom=-t,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.028,this.sun.shadow.radius=2.2,this.root.add(this.sun,this.sun.target),this.hemi=new ua(14676212,10132604,.55),this.root.add(this.hemi),this.fill=new kr(9680088,.22),this.fill.position.set(-12,8,-10),this.root.add(this.fill),this.windowLight=new zi(16766874,0,8.5,2),this.windowLight.position.set(-1.6,1.35,-1.9),this.root.add(this.windowLight),this.fireLight=new zi(16747068,0,6,2),this.fireLight.position.set(-3.1,.75,-2.6),this.root.add(this.fireLight),this.lampLight=new zi(16760938,0,7.5,2),this.lampLight.position.set(B.layout.lamp.x,1.85,B.layout.lamp.z),this.root.add(this.lampLight),this.pmrem=this.renderer?new Ws(this.renderer):null,this.pmrem&&this.pmrem.compileEquirectangularShader(),this.envCanvas=document.createElement("canvas"),this.envCanvas.width=64,this.envCanvas.height=32,this.envTex=new nn(this.envCanvas),this.envTex.mapping=Er,this.envTex.colorSpace=de,this._envKey="",this._envTimer=0}updateEnv(t){if(!this.pmrem)return;let e=`${t.sky.getHexString()}${t.fog.getHexString()}${t.I*10|0}`;if(e===this._envKey)return;this._envKey=e;let n=this.envCanvas.getContext("2d"),i=n.createLinearGradient(0,0,0,32);i.addColorStop(0,"#"+t.sky.clone().offsetHSL(0,0,.04).getHexString()),i.addColorStop(.5,"#"+t.sky.getHexString()),i.addColorStop(.52,"#"+t.fog.getHexString()),i.addColorStop(1,"#3a3a30"),n.fillStyle=i,n.fillRect(0,0,64,32),this.envTex.needsUpdate=!0,this._envRT&&this._envRT.dispose(),this._envRT=this.pmrem.fromEquirectangular(this.envTex),this.scene.environment=this._envRT.texture}buildStars(){let e=zt(9091),n=new Float32Array(520*3);for(let r=0;r<520;r++){let o=e()*Rt,a=.12+e()*.85,c=62,l=Math.sin(a*Math.PI/2)*c*.95,h=Math.cos(a*Math.PI/2)*c;n[r*3]=Math.cos(o)*h,n[r*3+1]=l+2,n[r*3+2]=Math.sin(o)*h}let i=new me;i.setAttribute("position",new He(n,3)),this.starMat=new oi({size:.55,map:va(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,blending:gn,color:13623551}),this.stars=new Si(i,this.starMat),this.stars.frustumCulled=!1,this.root.add(this.stars)}buildWaterReflection(){this.reflEnabled=!0,this.reflRT=new In(2,2,{type:wi,minFilter:cn,magFilter:cn,depthBuffer:!0,stencilBuffer:!1,colorSpace:hn}),this.reflCam=new ln,this._normal=new T(0,1,0),this._mirrorPos=new T(0,tr,0),this._camWorldPos=new T,this._rotM=new Dt,this._lookAt=new T(0,0,-1),this._view=new T,this._target=new T,this._plane=new Ln,this._clip=new Re,this._q=new Re}setReflectionSize(t,e){this.reflRT.setSize(Math.max(2,Math.floor(t*.5)),Math.max(2,Math.floor(e*.5))),v.water.uniforms.uRefl.value=this.reflRT.texture}renderReflection(t,e){if(this.water&&(v.water.uniforms.uUseRefl.value=this.reflEnabled?1:0),!this.reflEnabled||!this.water)return;let n=this._normal;if(e.updateMatrixWorld(),this._camWorldPos.setFromMatrixPosition(e.matrixWorld),this._view.subVectors(this._mirrorPos,this._camWorldPos),this._view.dot(n)>0)return;this._view.reflect(n).negate(),this._view.add(this._mirrorPos),this._rotM.extractRotation(e.matrixWorld),this._lookAt.set(0,0,-1).applyMatrix4(this._rotM).add(this._camWorldPos),this._target.subVectors(this._mirrorPos,this._lookAt),this._target.reflect(n).negate(),this._target.add(this._mirrorPos);let i=this.reflCam;i.position.copy(this._view),i.up.set(0,1,0).applyMatrix4(this._rotM).reflect(n),i.lookAt(this._target),i.far=e.far,i.near=e.near,i.updateMatrixWorld(),i.projectionMatrix.copy(e.projectionMatrix);let r=v.water.uniforms.uTexMatrix.value;r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(i.projectionMatrix),r.multiply(i.matrixWorldInverse),this._plane.setFromNormalAndCoplanarPoint(n,this._mirrorPos),this._plane.applyMatrix4(i.matrixWorldInverse);let o=this._clip;o.set(this._plane.normal.x,this._plane.normal.y,this._plane.normal.z,this._plane.constant);let a=i.projectionMatrix,c=this._q;c.x=(Math.sign(o.x)+a.elements[8])/a.elements[0],c.y=(Math.sign(o.y)+a.elements[9])/a.elements[5],c.z=-1,c.w=(1+a.elements[10])/a.elements[14],o.multiplyScalar(2/o.dot(c)),a.elements[2]=o.x,a.elements[6]=o.y,a.elements[10]=o.z+1,a.elements[14]=o.w,this.water.visible=!1,this.leafMesh&&(this.leafMesh.visible=!1);let l=t.getRenderTarget();t.setRenderTarget(this.reflRT),t.clear(),t.render(this.scene,i),t.setRenderTarget(l),this.water.visible=!0,this.leafMesh&&(this.leafMesh.visible=v.leafOnGround.opacity>.04)}computeAnchors(){let t=B.layout.cabin,e=Math.cos(t.rot),n=Math.sin(t.rot),i=(u,d)=>[t.x+u*e+d*n,t.z+-u*n+d*e],[r,o]=i(1.05,t.d*.5+.55),a=new Z(n,e).normalize(),c=1.05,l=5.35+1.05+.55;this.anchors={door:new T(r,this.heightAt(r,o),o),doorLook:a,justOutsideDoor:new T(r+a.x*1.5,0,o+a.y*1.5),farm:new T(B.layout.plots.x-1.55,0,B.layout.plots.z+.2),coop:new T(B.layout.coop.x-1,0,B.layout.coop.z+.9),bench:new T(B.layout.bench.x,0,B.layout.bench.z),stream:new T(1.05,0,this.stream.zAt(1.05)+Bi(1.05)+.62),inside:new T(t.x+.9,0,t.z+.4),parcel:new T(r+a.x*.95,0,o+a.y*.95)};for(let u of Object.keys(this.anchors)){let d=this.anchors[u];d&&d.isVector3&&(d.y=this.heightAt(d.x,d.z))}this.paths=[{p:[[r,o],[r+n*.62,o+e*.62],[-.82,.55],[-.35,1.95],[.55,2.95],[1.32,3.85]],w:.66},{p:[[-.82,.55],[.25,.95],[1.55,.82],[2.1,.78]],w:.5},{p:[[1.6,.7],[3.2,.15],[4.4,-.65],[5.15,-1.25]],w:.46},{p:[[-3.1,-1.5],[-2.2,-1.35],[-1.4,-1.3],[r,o]],w:.5}];let h=this.paths.map(u=>u.p);this.pathProximity=(u,d)=>{let m=1/0;for(let p of h)for(let x=0;x<p.length-1;x++){let[g,f]=p[x],[_,y]=p[x+1],M=_-g,R=y-f,E=M*M+R*R||1e-6,b=((u-g)*M+(d-f)*R)/E;b=b<0?0:b>1?1:b;let I=g+M*b,w=f+R*b,A=Math.hypot(u-I,d-w);A<m&&(m=A)}return m}}applySeason(t){let{a:e,b:n}=this.time.blend,i=this.time.blend.t,r=B.season.colors[e],o=B.season.colors[n],a=d=>new yt(r[d]).lerp(new yt(o[d]),i);v.grass.color.copy(a("grass")).multiplyScalar(1.02),v.grassBlade.color.copy(a("grass")).multiplyScalar(1.06),v.canopy.color.copy(a("canopy")),v.canopyLeaf.color.copy(a("canopy")),v.reed.color.copy(a("grass")).lerp(new yt(9412704),.4),this.hemi&&(this.hemi.color.copy(a("hemiSky")),this.hemi.groundColor.copy(a("hemiGround")));let c=this.time.seasonWeight("winter"),l=this.time.seasonWeight("spring"),h=this.time.seasonWeight("autumn"),u=Gt(1-c*1.05,.02,1)*(.72+.28*(1-l*.3));if(Math.abs(u-(this._lastDensity||-1))>.004&&(this._lastDensity=u,this.rebuildCanopy(u)),this.canopyDensity=u,h>.01){let d=new yt(13203246);v.canopy.color.lerp(d,h*.86),v.canopyLeaf.color.lerp(d,h*.8)}if(this.leafMesh){let d=Gt(h*1.15,0,.95);v.leafOnGround.opacity=d,this.leafMesh.visible=d>.04}if(this.flowerMesh){let d=Gt(this.time.seasonWeight("spring")*1.2,0,.95);v.flower.opacity=d,this.flowerMesh.visible=d>.04}}update(t,e){this.applySeason(t);let n=e.light;this.updateSky(n),this.scene.fog.color.copy(n.fog);let i=Js.degToRad(e.altitude),r=e.azimuth,o=40,a=Math.max(.02,Math.sin(i))*o;this.sun.position.set(Math.sin(r)*Math.cos(i)*o,a+2,Math.cos(r)*Math.cos(i)*o*.55+6),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let c=Gt(e.altitude/30,0,1);this.sun.intensity=Pt(.06,n.I,c),this.sun.color.copy(n.color),this.hemi.intensity=Pt(.3,.55,c),this.fill.intensity=Pt(.1,.22,c),this.windowLight.intensity=e.windowOn*B.hour.window.I*(.7+.3*(1-c)),this.windowLight.position.set(-1.55,1.4,-1.85);let l=this.time.weather==="snow"?1:0;this.snowAmount=Pt(this.snowAmount,l,1-Math.exp(-.35*t));let h=this.time.seasonWeight("winter"),u=Math.max(this.snowAmount*Gt(h*1.3,0,1),Gt((h-.4)/.6,0,1)*.82);if(this.snowCover=u,v.snow.opacity=u*.96,u>.012&&!this.snowMesh.parent?this.root.add(this.snowMesh):u<=.012&&this.snowMesh.parent&&this.root.remove(this.snowMesh),this.grassMesh){let g=v.grassBlade.userData.shader;g&&(g.uniforms.uWindAmp.value=.05*(1-u*.6))}let d=v.water.uniforms;d.uTime.value+=t,d.uBright.value=Pt(.26,.82,c),d.uRain.value=this.time.weather==="rain"?1:0,d.uSunColor.value.copy(n.color),d.uDeep.value.setHex(1784386).multiplyScalar(Pt(.4,1,c)),d.uShallow.value.setHex(5078144).multiplyScalar(Pt(.4,1,c)),d.uSky.value.copy(n.sky),this.sun&&d.uSunDir.value.copy(this.sun.position).normalize(),v.grass.roughness=Pt(.95,B.weather.wetRough,this.time.weather==="rain"?.8:0),v.dirt.roughness=Pt(.97,.5,this.time.weather==="rain"?.8:0);let m=this.time.weather==="rain"?2.2:1.1;for(let g of[v.grassBlade,v.reed]){let f=g.userData.shader;f&&(f.uniforms.uTime.value+=t*m)}if(this.fall){let g=Gt(this.time.seasonWeight("autumn")*1.25,0,1);if(this.fallMat.opacity=g,this.fall.visible=g>.04,this.fall.visible){let f=new Dt,_=new fe,y=new Ee,M=new T,R=new T;for(let E=0;E<this.fallData.length;E++){let b=this.fallData[E];b.y-=b.spd*t,b.a+=t*.9,b.rot+=b.spin*t,b.y<.05&&(b.y=2.6+Math.random()*.8,b.a=Math.random()*Rt);let I=b.x+Math.cos(b.a)*b.r,w=b.z+Math.sin(b.a)*b.r,A=this.heightAt(I,w);M.set(I,Math.max(A+.03,b.y),w),y.set(b.rot*.7,b.rot,b.tilt+Math.sin(b.rot)*.4),_.setFromEuler(y),R.setScalar(.13),f.compose(M,_,R),this.fall.setMatrixAt(E,f)}this.fall.instanceMatrix.needsUpdate=!0}}if(this.prints){let g=new Dt,f=new fe,_=new yt,y=new T,M=new T,R=!1;for(let E=0;E<this.printData.length;E++){let b=this.printData[E];if(b.life<=0)continue;R=!0,b.life-=t*.055,b.life<0&&(b.life=0),f.setFromEuler(new Ee(0,b.rot,0)),y.set(b.x,this.heightAt(b.x,b.z)+.015,b.z),M.setScalar(.85+b.life*.25),g.compose(y,f,M),this.prints.setMatrixAt(E,g);let I=Math.max(0,b.life)*.5;_.setRGB(I,I,I),this.prints.setColorAt(E,_)}this.prints.visible=R,R&&(this.prints.instanceMatrix.needsUpdate=!0,this.prints.instanceColor&&(this.prints.instanceColor.needsUpdate=!0))}if(this.foams)for(let g=0;g<this.foams.length;g++){let f=this.foams[g];f.material.opacity=(.28+.16*Math.sin(this.t*3.2+g*1.7))*Pt(.35,1,c)}this.t=(this.t||0)+t;let p=1-c;if(this.starMat.opacity=Gt((p-.5)*1.6,0,.95),this.stars.rotation.y+=t*.004,this.glassOuter){this.glassOuter.material.uniforms.uTime.value+=t,this.glassInner.material.uniforms.uTime.value+=t;let g=.22+.78*c;this.glassOuter.material.uniforms.uGlow.value=g,this.glassInner.material.uniforms.uGlow.value=g;let f=this.glassOuter.material.uniforms.uColor.value;f.copy(n.sky).lerp(new yt(16777215),.45),this.glassInner.material.uniforms.uColor.value.copy(f)}this._envTimer+=t,this._envTimer>2&&(this._envTimer=0,this.updateEnv(n));let x=performance.now();for(let g of this.trees)!g.alive&&g.regrowAt&&x>g.regrowAt&&this.setTreeAlive(g,!0)}setTreeAlive(t,e){t.alive=e,this.rebuildCanopy(this.canopyDensity||1)}chopTree(t){let e=this.trees[t];return!e||!e.alive?!1:(e.alive=!1,this.rebuildCanopy(this.canopyDensity||1),e.regrowAt=performance.now()+B.tree.regrowDays*8e3,!0)}};var Ae=4.5,Tt=3.4,zn=.2,ai=2.05,Sd=.132,Ea=.175,hi=2.13,Tn=3.56,Zn=Tt/2+.36,ci=Math.atan2(Tn-hi,Zn),$r=Math.hypot(Zn,Tn-hi),Gi=(Ae+.72)/2;function zl(s,t){let e=s.attributes.uv;if(!e)return s;for(let n=0;n<e.count;n++)e.setXY(n,e.getX(n)*t,e.getY(n)*t);return e.needsUpdate=!0,s}var J=(s,t,e,n=2)=>zl(new Fe(s,t,e),n),li=(s,t,e,n=.03,i=.012,r=2)=>zl(Ll(s,t,e,n,i),r),Fl=[];function us(s){if(Fl[s])return Fl[s];let t=zt(s*977+13),e=new Me(1,0),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),o=n.getY(i),a=n.getZ(i),c=.82+t()*.3;n.setXYZ(i,r*c,o*c*.72,a*c)}return e.computeVertexNormals(),Fl[s]=e,e}function kl(s,t){let e=[[-s/2,s/2]];for(let[n,i]of t){let r=[];for(let[o,a]of e){if(i<=o||n>=a){r.push([o,a]);continue}n>o&&r.push([o,n]),i<a&&r.push([i,a])}e=r}return e.filter(([n,i])=>i-n>.05)}var ba=class{constructor(t){this.world=t,this.group=new Jt,this.group.name="cabin",t.root.add(this.group),this.level=1,this.doorPivot=null,this.glowMeshes=[],this.fireMeshes=[],this.snowSlabs=[],this.icicles=[],this.smoke=null,this.doorOpen=0,this.fireLit=!1,this.fireLevel=0,this.fireBurst=0,this.smokePower=0,this.tick=0,this.build(1)}clear(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.group.clear(),this.glowMeshes=[],this.fireMeshes=[],this.snowSlabs=[],this.icicles=[],this.doorPivot=null,this.smoke=null,this.sleepLump=null,this.zzz=null}setLevel(t){t!==this.level&&(this.level=t,this.build(t))}matFor(t){let e=this._matCache.get(t);return e||(e=t.clone(),e.clipShadows=!0,this._matCache.set(t,e)),e}setInterior(t){this.interior=t;let e=B.layout.cabin,n=Math.cos(e.rot),i=Math.sin(e.rot),r=new T(-i,0,-n).normalize(),o=new T(e.x+(Tt/2-.28)*i,0,e.z+(Tt/2-.28)*n);this.clipPlane=this.clipPlane||new Ln,this.clipPlane.setFromNormalAndCoplanarPoint(r,o);let a=t?[this.clipPlane]:null;this._sides=this._sides||new Map;for(let c of this._mats||[])this._sides.has(c)||this._sides.set(c,c.side),c.clippingPlanes=a,c.side=t?he:this._sides.get(c),c.needsUpdate=!0}localToWorld(t){return this.group.updateMatrixWorld(!0),t.clone().applyMatrix4(this.group.matrixWorld)}burstFire(){this.fireBurst=9}build(t){this.clear(),this.level=t,this._matCache=new Map;let e=new Ye("cabin-stat");e.remap=o=>this.matFor(o);let n=zt(4e3+t),i=B.layout.cabin;this.group.position.set(i.x,0,i.z),this.group.rotation.y=i.rot,this.buildFoundation(e,n),this.buildWalls(e,n),this.buildRoof(e,n,t),this.buildChimney(e,n,t),this.buildDoorAndPorch(e,n),this.buildWindows(e),this.buildTrim(e),this.buildDetails(e,n),this.buildInterior(e,n),t>=2&&this.buildKitchen(e,n),t>=3&&this.buildAttic(e,n);let r=e.build(this.group,{cast:!0,recv:!0});r.name="cabin-static",this.buildDynamic(t),this.firePos=this.localToWorld(new T(-1.05,.58,-Tt/2+.36)),this._mats=[],this.group.traverse(o=>{let a=o.material;if(a&&!this._mats.includes(a)&&this._mats.push(a),Array.isArray(a))for(let c of a)this._mats.includes(c)||this._mats.push(c)}),this.interior&&this.setInterior(!0),this.localAnchors={window:new T(-1.15,1.36,Tt/2+.04),door:new T(1.05,.95,Tt/2+.02),chimneyTop:new T(-1.15,t>=2?4.5:4.06,-Tt/2-.02)}}buildFoundation(t,e){let n=Ae+.3,i=Tt+.3;t.put(J(n-.06,zn+.02,i-.06,2),v.mortar,[0,zn/2-.04,0]);let r=o=>{let a=[{len:n,place:(c,l,h)=>[c,l,h]},{len:n,place:(c,l,h)=>[c,l,-h]},{len:i,place:(c,l,h)=>[h,l,c]},{len:i,place:(c,l,h)=>[-h,l,c]}];for(let c of a){let l=-c.len/2;for(;l<c.len/2-.02;){let h=Math.min(c.len/2-l,.24+e()*.3),u=l+h/2,d=(c.len===n?i:n)/2,m=c.place(u,o?zn*.5:zn*.86,d);t.put(us(Math.floor(e()*8)+1),e()>.35?v.stone:v.stoneDark,m,[0,e()*Rt,0],[h*.62,.052+e()*.014,.075]),l+=h+.012}}};r(!0),r(!1);for(let o=0;o<14;o++){let a=-n/2+(o+.5)*(n/14);t.put(J(n/14-.02,.035,.2,2.4),v.stoneDark,[a,zn+.02,i/2]),t.put(J(n/14-.02,.035,.2,2.4),v.stoneDark,[a,zn+.02,-i/2])}for(let o=0;o<10;o++){let a=-i/2+(o+.5)*(i/10);t.put(J(.2,.035,i/10-.02,2.4),v.stoneDark,[n/2,zn+.02,a]),t.put(J(.2,.035,i/10-.02,2.4),v.stoneDark,[-n/2,zn+.02,a])}}buildWalls(t,e){let r=1.72+zn,o=-1.15,a=.38,c=1.06,l=1.66,h=-.42,u=.3,d=1.1,m=1.58,p=Math.floor((ai-zn)/Ea),x=new et(1,1,1,10,1,!1);x.rotateZ(Math.PI/2);let g=(f,_,y,M,R,E,b)=>{let I=new Dt().compose(new T(_,y,M),new fe().setFromEuler(new Ee(0,b?Math.PI/2:0,(e()-.5)*.015)),new T(R,E,E));t.add(x,f,I)};for(let f=0;f<=p;f++){let _=zn+f*Ea;if(_>ai-.03)break;for(let M of[1,-1]){let R=M*(Tt/2),E=[];M===1?(_>.1&&_<r&&E.push([1.05-.44,1.05+.44]),_>c&&_<l&&E.push([o-a,o+a])):_>c&&_<l&&E.push([.6,1.2]);for(let[I,w]of kl(Ae+.46,E))g(v.wood,(I+w)/2,_,R,w-I,Sd*(1+(e()-.5)*.04),!1);let b=E.filter(([I,w])=>w-I>.05);for(let[I,w]of kl(Ae+.3,b)){let A=w-I;A<.1||t.put(J(A,.032,.05,1.4),v.chinking,[(I+w)/2,_+Ea/2,M*(Tt/2+.035)])}}let y=_+Ea*.5;if(y<ai-.03)for(let M of[1,-1]){let R=M*(Ae/2),E=M===1&&y>d&&y<m?[[h-u,h+u]]:[];for(let[b,I]of kl(Tt+.3,E))g(v.wood,R,y,(b+I)/2,I-b,Sd*(1+(e()-.5)*.04),!0)}}for(let f of[-1,1])for(let _ of[-1,1]){let M=ai+.36;t.put(new et(.155,.175,M-.02,10,1),v.woodTrim,[f*(Ae/2+.02),(.02+M)/2,_*(Tt/2+.02)]),t.put(us(3),v.stoneDark,[f*(Ae/2+.02),.07,_*(Tt/2+.02)],[0,f*_,0],[.2,.1,.2])}t.put(J(Ae+.5,.12,.16,1.4),v.woodTrim,[0,ai+.02,Tt/2+.01]),t.put(J(Ae+.5,.12,.16,1.4),v.woodTrim,[0,ai+.02,-Tt/2-.01]),t.put(J(.16,.12,Tt+.2,1.4),v.woodTrim,[Ae/2+.01,ai+.02,0]),t.put(J(.16,.12,Tt+.2,1.4),v.woodTrim,[-Ae/2-.01,ai+.02,0]);for(let f of[-1,1]){let _=f*(Ae/2)+f*.055,y=.215,M=-(Tt/2+.34);for(;M<Tt/2+.34;){let R=M+y/2,E=Math.max(0,Tn-Math.abs(R)*((Tn-1.94)/(Zn+.06))-1.94);E>.05&&t.put(J(.075,E,y-.014,1.5),v.woodV,[_,1.94+E/2,R]),M+=y}t.put(J(.1,.075,2.1,1.5),v.woodTrim,[f*(Ae/2+.03),2.62,0])}}buildRoof(t,e,n){let i=[v.shingleA,v.shingleB,v.shingleC],r=Math.sin(ci),o=Math.cos(ci);for(let c of[1,-1]){t.put(J(Ae+.86,.03,$r+.1,1),v.woodDark,[0,(hi+Tn)/2,c*Zn/2],[c*ci,0,0]);let l=13,h=$r/l;for(let u=0;u<l;u++){let d=u*h+h*.52,m=hi+d*r+.035,p=c*(Zn-d*o),x=-Gi;for(;x<Gi-.03;){let g=Math.min(Gi-x,.2+e()*.19),f=x+g/2;t.put(J(g-.006,.032,h*1.85,.8),i[e()<.72?1:f<0?0:2],[f,m+(e()-.5)*.006,p],[c*ci+(u===0?.045*Math.sin(f*9):0)+(e()-.5)*.012,(e()-.5)*.012,(e()-.5)*.016]),x+=g}}for(let u=0;u<10;u++){let d=(u/9-.5)*(Ae+.42);t.put(J(.05,.065,.7,1.2),v.woodTrim,[d,hi+.03,c*(Zn-.26)],[c*-ci*.16,0,0])}t.put(J(Ae+.9,.1,.045,1.6),v.woodTrim,[0,hi-.03,c*(Zn-.005)]),t.put(J(Ae+.86,.055,.028,1.6),v.ironRust,[0,hi-.12,c*(Zn+.09)]),t.put(J(Ae+.86,.02,.11,1.6),v.ironRust,[0,hi-.15,c*(Zn+.045)]);for(let u of[-(Ae+.86)/2,(Ae+.86)/2])t.put(J(.02,.09,.14,2),v.ironRust,[u,hi-.12,c*(Zn+.05)]);for(let u of[-1,1]){let d=u*(Gi+.01),m=c>0?-(Math.PI/2-ci):Math.PI/2-ci;t.put(J(.035,$r+.1,.15,1.6),v.woodTrim,[d,(hi+Tn)/2+.02,c*Zn/2],[m,0,0])}}let a=20;for(let c=0;c<a;c++){let l=-Gi+(c+.5)*(Gi*2/a);for(let h of[1,-1])t.put(J(Gi*2/a-.006,.05,.34,.9),i[Math.floor(e()*3)],[l,Tn+.075,h*.13],[h*(ci-.35),0,(e()-.5)*.02])}t.put(J(Gi*2,.05,.07,1.6),v.woodTrim,[0,Tn+.11,0]),this.snowSlabs=[];for(let c of[1,-1]){let l=$r*.5,h=Tn-l*r+.105,u=c*l*o,d=J(Ae+.8,.085,$r*.96,1),m=v.snowCap.clone();m.transparent=!0,m.opacity=0;let p=new dt(d,m);p.position.set(0,h,u),p.rotation.x=c>0?ci:-ci,p.castShadow=!0,p.receiveShadow=!0,this.group.add(p),this.snowSlabs.push(p)}}buildChimney(t,e,n){let r=-Tt/2-.02,o=n>=2?4.44:4.02,a=.06,c=.155,l=Math.round((o-a)/c);for(let h=0;h<l;h++){let u=a+h*c+c/2;for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=-.3;for(;p<.3;){let x=Math.min(.3-p,.19+e()*.13),g=p+x/2,f=-1.15+(d?d*.3:g),_=r+(m?m*.3:g);t.put(us(1+(h+Math.floor(p*10))%7),e()>.55?v.stone:v.stoneDark,[f,u,_],[0,d?Math.PI/2:0,0],[x*.66,c*.56,.082]),p+=x+.014}}t.put(J(.56,c,.56,2),v.mortar,[-1.15,u,r])}t.put(J(.76,.07,.76,2.2),v.stoneDark,[-1.15,o+.02,r]),t.put(J(.82,.05,.82,2.2),v.stone,[-1.15,o+.075,r]),t.put(new et(.13,.15,.22,12,1),v.ironRust,[-1.15,o+.2,r]),t.put(new et(.16,.16,.03,12,1),v.ironRust,[-1.15,o+.31,r]),t.put(new Le(.17,.09,12),v.ironRust,[-1.15,o+.36,r]),n>=3&&t.put(new ge(.34,.016,6,22),v.brass,[-1.15,o-.4,r],[Math.PI/2,0,0]);for(let h of[-1,1])t.put(J(.1,.08,.1,2.4),v.stoneDark,[-1.15+h*.42,o-.5,r])}buildDoorAndPorch(t,e){let r=[.5650000000000001,1.535],o=1.72+zn;t.put(J(.44*2+.3,.09,.32,2.4),v.stoneDark,[1.05,.045,Tt/2+.11]),t.put(li(1.38,.08,.32,.08,.016,2.4),v.stone,[1.05,.015,Tt/2+1.07]),t.put(li(1.5,.07,.36,.1,.016,2.4),v.stoneDark,[1.05,-.009,Tt/2+1.32]);for(let p of r)t.put(J(.095,o+.12,.14,2.2),v.woodTrim,[p,(o+.12)/2,Tt/2+.03]);t.put(J(.44*2+.36,.13,.17,2.2),v.woodTrim,[1.05,o+.06,Tt/2+.03]),t.put(J(.66,.15,.05,2.4),v.woodLight,[1.05,o+.29,Tt/2+.11],[0,0,-.02]),t.put(J(1.14,.04,.3,1),v.shingleB,[1.05,o+.4,Tt/2+.09],[.22,0,0]),this.doorPivot=new Jt,this.doorPivot.position.set(r[0]+.02,0,Tt/2+.03),this.group.add(this.doorPivot);let a=new Ye("door");a.remap=p=>this.matFor(p);let c=.44*2-.03,l=o-.02,h=4;for(let p=0;p<h;p++){let x=c/h;a.put(li(x-.012,l,.052,.006,.004,2.2),v.woodLight,[x*(p+.5),l/2,0]),p>0&&a.put(J(.008,l-.03,.054,2.2),v.woodDark,[x*p,l/2,.001])}a.put(J(c-.03,.095,.038,2),v.woodDark,[c/2,l*.78,.056]),a.put(J(c-.03,.095,.038,2),v.woodDark,[c/2,l*.22,.056]);{let p=Math.hypot(c-.06,l*.56),x=Math.atan2(l*.56,c-.06);a.put(J(p,.075,.032,2),v.woodDark,[c/2,l*.5,.056],[0,0,-x])}for(let p of[l*.78,l*.22]){a.put(J(.3,.045,.014,2),v.iron,[.16,p,.078]);for(let x=0;x<3;x++)a.put(new et(.008,.008,.016,6),v.iron,[.06+x*.09,p,.085],[Math.PI/2,0,0]);a.put(J(.05,.075,.03,2),v.iron,[.02,p,.074])}a.put(J(.14,.028,.016,2.4),v.iron,[c-.16,l*.46,.076]),a.put(J(.022,.09,.014,2.4),v.iron,[c-.105,l*.46,.078]),a.put(new et(.047,.052,.045,14),v.copper,[c-.15,l*.6+.03,.047],[Math.PI/2,0,0]),a.put(new ge(.042,.007,6,14),v.brass,[c-.15,l*.6,.078]),a.build(this.doorPivot);let u=new Me(1,0);for(let p of[-1,1])for(let x=0;x<5;x++)t.put(u,v.canopy,[1.05+p*(.61+x*.018),.034,Tt/2+1.04+x*.043],[0,x,0],[.05,.012,.034]);let d=Tt/2+.78;for(let p of[1.05-.72,1.05+.72])t.put(new et(.052,.062,1.95,8,1),v.woodTrim,[p,1.95/2,d],[0,0,(p-1.05)*.02]),t.put(new Le(.082,.085,8),v.woodTrim,[p,1.95+.04,d]),t.put(J(.045,.045,.5,2.2),v.woodTrim,[p,1.95-.24,d+.2],[.72,0,0]),t.put(us(5),v.stoneDark,[p,.03,d],[0,p*3,0],[.13,.06,.13]);t.put(J(1.66,.085,.11,1.6),v.woodTrim,[1.05,1.965,d]),t.put(J(1.66,.06,.08,1.6),v.woodTrim,[1.05,2.06,d-.01]),t.put(J(1.78,.045,.92,1),v.shingleA,[1.05,2.03,Tt/2+.42],[.19,0,0]);for(let p=0;p<7;p++)t.put(J(.23,.03,.9,1),v.shingleB,[1.05-.75+p*.25,2.05,Tt/2+.42],[.19,0,0]);for(let p=0;p<7;p++)t.put(li(1.72,.045,.115,.018,.008,2.2),v.woodLight,[1.05,.055,Tt/2+.17+p*.125]);t.put(J(1.78,.06,.9,2.2),v.woodTrim,[1.05,.012,Tt/2+.55]),t.put(J(.05,.05,.2,2),v.iron,[r[1]+.24,1.64,Tt/2+.12]),t.put(new et(.011,.011,.09,5),v.iron,[r[1]+.24,1.62,Tt/2+.24]),t.put(new Le(.085,.06,8),v.iron,[r[1]+.24,1.585,Tt/2+.24]);let m=new dt(new et(.055,.07,.14,10,1,!0),new Ce({color:16761976,transparent:!0,opacity:0}));m.position.set(r[1]+.24,1.5,Tt/2+.24),this.group.add(m),this.doorLamp=m;for(let p=0;p<4;p++){let x=p/4*Rt+.4;t.put(J(.01,.15,.01,2.4),v.iron,[r[1]+.24+Math.cos(x)*.065,1.5,Tt/2+.24+Math.sin(x)*.065])}}buildWindows(t){this.makeWindow(t,new T(-1.15,1.36,Tt/2+.02),0,.86,.72,!0),this.makeWindow(t,new T(.9,1.36,-Tt/2-.02),Math.PI,.7,.6,!1),this.makeWindow(t,new T(Ae/2+.02,1.34,-.42),Math.PI/2,.7,.58,!1)}makeWindow(t,e,n,i,r,o){let a=new Dt().compose(e,new fe().setFromEuler(new Ee(0,n,0)),new T(1,1,1)),c=(p,x,g)=>new T(p,x,g).applyMatrix4(a),l=new fe().setFromEuler(new Ee(0,n,0)),h=new T(1,1,1),u=.085;t.add(J(i+u*2,u,.15,2.6),v.woodTrim,new Dt().compose(c(0,r/2+u/2,.06),l,h)),t.add(J(i+u*2,u,.15,2.6),v.woodTrim,new Dt().compose(c(0,-r/2-u/2,.06),l,h));for(let p of[-1,1])t.add(J(u,r+u*2,.15,2.6),v.woodTrim,new Dt().compose(c(p*(i/2+u/2),0,.06),l,h));t.add(J(i+.36,.05,.22,2.6),v.woodLight,new Dt().compose(c(0,-r/2-u-.03,.12),l,h)),t.add(J(i+.3,.02,.19,2.6),v.woodDark,new Dt().compose(c(0,-r/2-u-.062,.12),l,h));let d=new dt(new Pe(i,r),v.glassPane);d.position.copy(c(0,0,-.012)),d.rotation.y=n,this.group.add(d),t.add(J(.028,r,.05,2.6),v.woodTrim,new Dt().compose(c(0,0,.048),l,h)),t.add(J(i,.028,.05,2.6),v.woodTrim,new Dt().compose(c(0,0,.048),l,h)),t.add(J(i,.02,.04,2.6),v.woodTrim,new Dt().compose(c(0,r/2-.02,.048),l,h));let m=new dt(new Pe(i*1.05,r*1.05),new Ce({color:16763265,transparent:!0,opacity:0,side:he}));if(m.position.copy(c(0,0,-.12)),m.rotation.y=n,this.group.add(m),this.glowMeshes.push(m),o){let x=new Le(i*.72,2.4,16,1,!0);x.rotateX(Math.PI/2),x.translate(0,0,2.4/2);let g=new Ce({color:16760952,transparent:!0,opacity:0,side:he,blending:gn,depthWrite:!1}),f=new dt(x,g);f.position.copy(c(0,0,.06)),f.rotation.set(.16,n,0),f.renderOrder=5,this.group.add(f),this.shaft=f;let _=new dt(new Ti(i*.9,20),new Ce({color:16759144,transparent:!0,opacity:0,blending:gn,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.copy(c(0,-r/2-.6,1)),_.position.y=.02,this.group.add(_),this.lightPool=_}for(let p of[-1,1]){let x=new Pe(i*.34,r*1.02,10,8),g=x.attributes.position;for(let _=0;_<g.count;_++){let y=g.getX(_),M=g.getY(_),R=p<0?Math.exp(-((M/r+.1)**2)*16):0;g.setX(_,y*(1-.55*R)+p*i*.072*R),g.setZ(_,.017*Math.cos(y/i*52)*(1-.5*R))}x.computeVertexNormals();let f=new dt(x,v.curtain);f.position.copy(c(p*(i/2-i*.17),0,-.05)),f.rotation.y=n,this.group.add(f)}if(o)for(let p of[-1,1]){let x=i*.5,g=new Jt;g.position.copy(c(p*(i/2+u+x/2+.02),0,.1)),g.rotation.y=n+p*-.28;let f=new Ye("shutter");f.remap=_=>this.matFor(_),f.put(J(x,r+.06,.032,2.2),v.woodDark,[0,0,0]);for(let _=0;_<8;_++)f.put(J(x*.88,.024,.018,3),v.woodTrim,[0,-r/2+.05+_*(r/7.6),.026]);f.put(J(x+.03,.03,.04,2.2),v.woodTrim,[0,r/2+.02,.006]),f.put(J(x+.03,.03,.04,2.2),v.woodTrim,[0,-r/2-.02,.006]),f.build(g),this.group.add(g)}}buildTrim(t){for(let e of[-1,1])for(let n of[-1,1])t.put(J(.07,ai-.1,.07,2.4),v.woodTrim,[e*(Ae/2+.14),ai/2+.05,n*(Tt/2+.14)]);t.put(J(Ae+.9,.04,.05,2),v.woodTrim,[0,1.88,Tt/2+.2])}buildDetails(t,e){let i=Tt/2+.44;for(let a=0;a<4;a++){let c=6-a;for(let l=0;l<c;l++){let h=.052+e()*.018,u=.7+e()*.14,d=new et(h,h*.94,u,8,1);d.rotateZ(Math.PI/2),zl(d,2),t.put(d,v.bark,[-1.95+(e()-.5)*.05,.055+h+a*h*1.85,i+(l-(c-1)/2)*(h*2.05)],[(e()-.5)*.06,(e()-.5)*.1,0]),t.put(new Ti(h*.92,7),v.woodLight,[-1.95+u/2-.005,.055+h+a*h*1.85,i+(l-(c-1)/2)*(h*2.05)],[0,Math.PI/2,0])}}t.put(J(.92,.035,.7,1),v.shingleC,[-1.95,.52,i-.05],[.07,0,0]);for(let a=0;a<4;a++)t.put(J(.22,.028,.68,1),v.shingleB,[-1.95-.33+a*.22,.53,i-.05],[.07,0,0]);{let c=Tt/2+1.05;t.put(us(3),v.soil,[-2.55,.004,c],[0,.3,0],[.32,.026,.31]),t.put(new et(.22,.25,.3,12,1),v.bark,[-2.55,.15,c]),t.put(new et(.215,.215,.02,12),v.woodLight,[-2.55,.3,c]),t.put(new et(.016,.019,.44,6,1),v.woodDark,[-2.55+.02,.5,c],[0,0,.4]),t.put(J(.03,.16,.09,2),v.iron,[-2.55-.11,.31,c],[0,0,.4]),t.put(J(.05,.02,.11,2.4),v.iron,[-2.55-.16,.27,c],[0,0,.4])}{let c=Tt/2+.55;t.put(new et(.09,.1,.16,10,1),v.copper,[2.05,.08,c]),t.put(new ge(.085,.008,5,12),v.iron,[2.05,.15,c],[Math.PI/2,0,0]),t.put(new et(.018,.026,.22,7,1),v.copper,[2.05+.13,.13,c],[0,0,-.7]),t.put(new et(.035,.028,.03,8,1),v.copper,[2.05+.225,.2,c],[0,0,-.7])}t.put(J(.52,.02,.32,3),v.fabricCream,[1,.1,Tt/2+.62]);for(let a of[-.2,.06]){let c=li(.11,.15,.23,.045,.014,3);t.put(c,v.woodDark,[1+a+.5,.175,Tt/2+.68],[0,.24+a,0]),t.put(J(.1,.02,.08,3),v.charcoal,[1+a+.5,.1,Tt/2+.76])}t.put(new et(.11,.09,.22,12,1,!0),v.woodDark,[.15,.11,Tt/2+.62]),t.put(new et(.1,.1,.015,12),v.iron,[.15,.225,Tt/2+.62]),t.put(new ge(.1,.007,5,14),v.iron,[.15,.2,Tt/2+.62],[Math.PI/2,0,0]);for(let a=0;a<4;a++)t.put(new Le(.048,.25,6,1,!0),v.reed,[-2.2+a*.085,1.61,Tt/2+.1],[.32,0,(a-1.5)*.1]);t.put(new ge(.03,.006,5,10),v.iron,[-2.07,1.75,Tt/2+.1],[0,0,0]);{let l=Tt/2+.19;t.put(J(.86,.14,.19,2.2),v.woodDark,[-1.15,.93,l]),t.put(J(.86-.07,.02,.15,2.2),v.chinking,[-1.15,.93+.075,l]);for(let h=0;h<11;h++)t.put(new Me(.032+e()*.022,1),e()>.55?v.canopyLight:v.canopy,[-1.15-.86/2+.07+h*((.86-.14)/10),.93+.115+e()*.04,l+(e()-.5)*.07]);for(let h=0;h<7;h++)t.put(us(2),v.canopy,[-1.49+h*.105,.93+.086,l+.092],[.35,h*.4,.18],[.024,.019,.09]);for(let h of[-1,1])t.put(J(.03,.09,.2,2.4),v.woodDark,[-1.15+h*(.86/2+.01),.93,l])}t.put(new et(.011,.011,.44,5),v.iron,[.35,Tn+.33,0]),t.put(new Le(.05,.055,4),v.brass,[.35,Tn+.58,0]);{let a=new Le(.032,.12,3);a.rotateZ(-Math.PI/2),t.put(a,v.iron,[.42,Tn+.46,0])}t.put(J(.12,.011,.011,2),v.iron,[.35,Tn+.46,0]),t.put(new ge(.05,.006,5,12),v.iron,[.35,Tn+.28,0]);{let a=Ae/2+.16,c=.9,l=2.2,h=.2;for(let u of[-.16,.16])t.put(J(.035,l,.035,2.4),v.woodTrim,[a+Math.sin(h)*l*.5,l*.5,c+u],[0,0,h]);for(let u=0;u<9;u++){let d=.18+u*.2;t.put(J(.028,.026,.34,2.4),v.woodTrim,[a+Math.sin(h)*d,d,c],[0,0,h])}}{let l=this.world.heightAt(3.15,-1.15);t.put(new et(.04,.05,1.3,6),v.woodTrim,[3.15,l+.65,-1.15]),t.put(J(.26,.22,.22,2.4),v.woodV,[3.15,l+1.38,-1.15]),t.put(J(.32,.04,.3,1),v.shingleB,[3.15,l+1.5,-1.15],[.1,0,0]),t.put(new Ti(.045,10),v.charcoal,[3.15,l+1.38,-1.15+.115]),t.put(new et(.012,.012,.07,5),v.woodDark,[3.15,l+1.32,-1.15+.15],[Math.PI/2,0,0])}this.icicles=[];let r=new $t({color:14676479,roughness:.12,metalness:.1,transparent:!0,opacity:0,flatShading:!0}),o=new Le(.02,1,5,1);o.rotateX(Math.PI);for(let a=0;a<18;a++){let c=new dt(o,r),l=.1+e()*.26;c.position.set(-2.1+a*.26+(e()-.5)*.05,2.09-l/2,Tt/2+.42),c.scale.set(1,l,1),this.group.add(c),this.icicles.push(c)}this.iceMat=r}buildInterior(t,e){t.put(J(Ae-.16,.05,Tt-.16,2.2),v.woodLight,[0,.05,0]);let n=-1.05,i=-Tt/2+.34;for(let f of[-1,1])t.put(J(.18,1.16,.48),v.stone,[n+f*.58,.6,i+.08]);t.put(J(1.34,.22,.48),v.stone,[n,1.08,i+.08]),t.put(J(1.02,.9,.22,2.6),v.charcoal,[n,.54,i-.16]);for(let f=0;f<7;f++){let _=Math.PI*(.08+f*.13);t.put(us(2),v.stoneDark,[n+Math.cos(_)*.5,.98+Math.sin(_)*.1,i+.19],[0,0,0],[.1,.07,.06])}t.put(J(1.14,.1,.52,2.4),v.stoneDark,[n,.05,i+.3]),t.put(J(1.54,.09,.46,2.2),v.woodTrim,[n,1.21,i+.1]);for(let f of[-.38,.3])t.put(new et(.055,.075,.17,10),v.copper,[n+f,1.34,i+.06]),t.put(new ge(.056,.008,5,12),v.copper,[n+f,1.42,i+.06],[Math.PI/2,0,0]);t.put(J(.72,.05,.24,3),v.ash,[n,.26,i+.1]);for(let f=0;f<3;f++){let _=new et(.042,.042,.46,7,1);_.rotateZ(Math.PI/2),_.rotateY(e()*.4),t.put(_,v.bark,[n+(f-1)*.02,.31+f*.055,i+.12],[0,.25*(f-1),0]),t.put(new Ti(.038,7),v.charcoal,[n+.235+(f-1)*.02,.31+f*.055,i+.12],[0,Math.PI/2,0])}for(let f of[-.32,.32])t.put(J(.02,.24,.02,2.4),v.iron,[n+f,.3,i+.22]),t.put(J(.02,.02,.16,2.4),v.iron,[n+f,.42,i+.22]);this.fireMeshes=[];let r=[{w:.52,h:.46,c:16734738,x:0,z:.12,ry:0},{w:.46,h:.4,c:16747052,x:.05,z:.15,ry:1.57},{w:.38,h:.5,c:16755018,x:-.06,z:.14,ry:.75},{w:.34,h:.36,c:16763256,x:.02,z:.16,ry:-.75},{w:.3,h:.3,c:16769702,x:-.03,z:.17,ry:.3}];for(let f of r){let _=new dt(new Pe(f.w,f.h),new Ce({color:f.c,transparent:!0,opacity:0,side:he,blending:gn,depthWrite:!1}));_.position.set(n+f.x,.3+f.h/2,i+f.z),_.rotation.y=f.ry,_.renderOrder=4,this.group.add(_),this.fireMeshes.push(_)}let o=new dt(new Pe(.7,.18),new Ce({color:16734740,transparent:!0,opacity:0,side:he,blending:gn,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(n,.2,i+.12),o.renderOrder=4,this.group.add(o),this.emberMesh=o;let a=1.46,c=-.3;this.bedSpot=new T(a,0,c),t.put(J(1.02,.11,1.86,2.2),v.woodTrim,[a,.27,c]);for(let f of[-1,1])for(let _ of[-1,1])t.put(new et(.035,.045,.3,7),v.woodDark,[a+f*.46,.15,c+_*.86]);t.put(J(.96,.08,1.52,2.2),v.woodDark,[a,.38,c+.1]),t.put(li(.9,.16,1.42,.06,.022,1.8),v.fabricCream,[a,.5,c+.1]);let l=new Pe(1.04,1.02,24,22);l.rotateX(-Math.PI/2);let h=l.attributes.position;for(let f=0;f<h.count;f++){let _=h.getX(f),y=h.getZ(f),M=Math.max(0,Math.abs(_)-.39);h.setXYZ(f,_-Math.sign(_)*M*.45,.026*Math.cos(_*5)+.009*Math.sin(y*13+_*7)-M*1.4-.12*Math.max(0,y-.38),y)}l.computeVertexNormals(),t.put(l,v.fabricRed,[a,.635,c+.32]),t.put(li(.86,.052,.13,.04,.016),v.fabricCream,[a,.665,c-.13],[0,.025,0]);let u=new ee(1,24,16),d=u.attributes.position;for(let f=0;f<d.count;f++){let _=d.getX(f),y=d.getY(f),M=d.getZ(f);d.setY(f,y-Math.max(0,y)*.38*Math.exp(-6*(_*_+M*M)))}u.computeVertexNormals(),t.put(u,v.fabricCream,[a,.62,c-.5],[0,.07,0],[.32,.095,.17]),t.put(J(1.04,.54,.07,2.2),v.woodTrim,[a,.63,c-.94]);for(let f of[-1,1])t.put(new et(.028,.034,.58,7),v.woodTrim,[a+f*.46,.61,c-.94]),t.put(new ee(.032,8,6),v.woodTrim,[a+f*.46,.91,c-.94]);let m=-1.55,p=.95;t.put(J(.66,.055,.66,2.4),v.woodLight,[m,.63,p]);for(let f of[-1,1])for(let _ of[-1,1])t.put(new et(.026,.022,.61,6),v.woodDark,[m+f*.25,.32,p+_*.25]);t.put(new et(.09,.06,.06,12),v.copper,[m-.05,.69,p-.06]),t.put(new et(.055,.05,.09,10),v.copper,[m+.2,.71,p+.06]),t.put(new et(.018,.02,.13,8),v.fabricCream,[m-.16,.72,p+.14]),t.put(new Le(.02,.05,5),v.iron,[m-.16,.66,p+.14]),t.put(li(.18,.012,.26,.015,.003),v.fabricCream,[m+.16,.667,p+.075],[0,.12,0]),t.put(J(.14,.022,.1,2.4),v.fabricRed,[m+.16,.66,p-.2],[0,.3,0]),t.put(J(.13,.02,.095,2.4),v.fabricCream,[m+.15,.684,p-.195],[0,.22,0]);let x=-.78,g=1.09;t.put(li(.36,.05,.36,.03,.012,2.6),v.woodLight,[x,.42,g]);for(let f of[-1,1])for(let _ of[-1,1])t.put(new et(.02,.018,.41,5),v.woodDark,[x+f*.13,.2,g+_*.13]);t.put(J(1.62,.02,1.14,1.2),v.fabricRed,[.05,.1,.15]),t.put(J(1.44,.022,.96,1.2),v.fabricCream,[.05,.112,.15]),t.put(J(1.26,.024,.8,1.2),v.fabricRed,[.05,.124,.15]),t.put(J(.94,.04,.16,2.2),v.woodTrim,[.45,1.44,-Tt/2+.13]),t.put(J(.1,.1,.12,2.2),v.woodTrim,[.01,1.39,-Tt/2+.13]),t.put(J(.1,.1,.12,2.2),v.woodTrim,[.89,1.39,-Tt/2+.13]);for(let f of[-.32,-.02,.28])t.put(new et(.042,.05,.12,9),v.copper,[.45+f,1.52,-Tt/2+.13]);for(let f=0;f<3;f++)t.put(new et(.012,.012,.05,5),v.iron,[-1.95+f*0+f*.22,1.58,-Tt/2+.15],[Math.PI/2,0,0]),t.put(new ee(.016,6,5),v.iron,[-1.95+f*.22,1.58,-Tt/2+.2]);t.put(li(.3,.58,.14,.05,.02,2),v.fabricRed,[-1.75,1.22,-Tt/2+.24]),t.put(new et(.15,.12,.16,12,1,!0),v.reed,[.2,.16,-1.1]),t.put(new ge(.15,.014,5,14),v.reed,[.2,.24,-1.1],[Math.PI/2,0,0]);for(let f=0;f<4;f++)t.put(new Me(.04,0),v.chinking,[.13+f%2*.1,.2+(f>1?.07:0),-1.14+f%3*.06]);for(let f=0;f<4;f++){let _=new et(.035,.035,.3,6,1);_.rotateZ(Math.PI/2),t.put(_,v.bark,[-.42,.14+f*.03,-1.18+(f-1.5)*.03],[0,f*.4,0])}t.put(J(.44,.3,.3,2.2),v.woodTrim,[1.9,.24,1.3]),t.put(J(.46,.04,.32,2.2),v.woodDark,[1.9,.41,1.3]),t.put(J(.02,.06,.34,2.2),v.iron,[1.9,.33,1.35]),t.put(new et(.014,.016,1,5),v.woodDark,[-2,.55,1.3],[0,0,.16]);for(let f=0;f<5;f++)t.put(new Le(.018,.24,4),v.reed,[-2.05+f*.012,.14,1.3],[.1,f,.16]);for(let f=0;f<3;f++)t.put(new et(.075,.075,.012,12),v.copper,[1.95,1.5-f*.16,-Tt/2+.06],[Math.PI/2,0,0])}buildKitchen(t,e){let n=-(Ae/2)-.95,i=.15,r=1.9,o=2.1,a=1.95;t.put(J(r,a,.12,2.2),v.woodV,[n,a/2,i+o/2]),t.put(J(.12,a,o,2.2),v.woodV,[n-r/2,a/2,i]),t.put(J(r,a,.12,2.2),v.woodV,[n,a/2,i-o/2]),t.put(J(r+.5,.05,o+.55,1),v.shingleC,[n,a+.24,i],[0,0,.34]);for(let l=0;l<6;l++)t.put(J(r/6-.01,.035,o+.5,1),v.shingleA,[n-r/2+(l+.5)*(r/6),a+.26,i],[0,0,.34]);t.put(J(r+.5,.05,.09,1.4),v.woodTrim,[n,a+.06,i+o/2+.24]),t.put(new et(.125,.135,1.55,12,1,!0),v.ironRust,[n-.4,a+.78,i-.3]),t.put(new ge(.135,.018,6,14),v.ironRust,[n-.4,a+1.5,i-.3],[Math.PI/2,0,0]),t.put(new Le(.16,.1,12),v.ironRust,[n-.4,a+1.58,i-.3]),t.put(J(.46,.4,.05,2.6),v.woodTrim,[n,1.35,i+o/2+.02]),t.put(J(.02,.4,.06,2.6),v.woodTrim,[n,1.35,i+o/2+.04]),t.put(J(.46,.02,.06,2.6),v.woodTrim,[n,1.35,i+o/2+.04]);let c=new dt(new Pe(.4,.34),new Ce({color:16763265,transparent:!0,opacity:0,side:he}));c.position.set(n,1.35,i+o/2+.03),this.group.add(c),this.glowMeshes.push(c),t.put(J(.72,.5,.52,2.4),v.stone,[n-.35,.25,i-.2]),t.put(J(.44,.05,.36,2.4),v.iron,[n-.35,.53,i-.2]),t.put(new et(.11,.09,.13,12),v.iron,[n-.35,.6,i-.2]),t.put(new ge(.1,.012,5,14),v.iron,[n-.35,.67,i-.2],[Math.PI/2,0,0]),t.put(J(.5,.34,.36,2.2),v.woodTrim,[n+.55,.17,i+.6])}buildAttic(t,e){let i=Tt/2+.3,r=.96,o=.66,a=2.5;t.put(J(r,o,.56,2.2),v.woodV,[.55,a+o/2,i-.05]),t.put(J(r+.2,.06,.76,1.2),v.shingleB,[.55,a+o+.03,i-.05],[.12,0,0]),t.put(J(.44,.36,.05,2.6),v.woodTrim,[.55,a+o/2,i+.24]),t.put(J(.02,.36,.06,2.6),v.woodTrim,[.55,a+o/2,i+.26]),t.put(J(.44,.02,.06,2.6),v.woodTrim,[.55,a+o/2,i+.26]);let c=new dt(new Pe(.36,.28),new Ce({color:16765066,transparent:!0,opacity:0,side:he}));c.position.set(.55,a+o/2,i+.27),this.group.add(c),this.glowMeshes.push(c),this.atticGlow=c;for(let l of[-1,1])t.put(new Le(.055,.2,5),v.woodTrim,[l*(Ae/2+.44),2.62,0])}ensureSleepProps(){if(this.sleepLump)return;let t=new dt(new rs(.26,.62,4,10),new $t({map:v.fabricRed.map,color:14195082,roughness:.92}));t.rotation.z=Math.PI/2,t.rotation.y=Math.PI/2;let e=this.bedSpot||new T(1.46,0,-.3);t.position.set(e.x,.72,e.z+.12),t.scale.set(.9,1,.85),t.castShadow=!0,t.visible=!1,this.group.add(t),this.sleepLump=t;let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(240,232,214,0.95)",i.font="bold 92px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("z",64,70);let r=new nn(n);r.colorSpace=de;let o=new qs(new ss({map:r,transparent:!0,opacity:0,depthWrite:!1}));o.position.set(e.x+.1,1.25,e.z),o.scale.set(.22,.22,.22),this.group.add(o),this.zzz=o}setSleeping(t){this.ensureSleepProps(),this.asleep=t,this.sleepLump&&(this.sleepLump.visible=t)}buildDynamic(t){let n=new me;n.setAttribute("position",new He(new Float32Array(90),3));let i=new oi({size:.44,map:Ma(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,color:14210252}),r=new Si(n,i);r.frustumCulled=!1,this.smoke={pts:r,mat:i,N:30,t:0,geo:n,phases:new Float32Array(30).map(()=>Math.random())},this.group.add(r)}localToWorld(t){return this.group.updateMatrixWorld(!0),t.clone().applyMatrix4(this.group.matrixWorld)}burstFire(){this.fireBurst=9}update(t,e,n){let i=n&&n.doorOpen!==void 0?n.doorOpen:.36;this.doorOpen=Pt(this.doorOpen,i,1-Math.exp(-3.2*t)),this.doorPivot&&(this.doorPivot.rotation.y=-this.doorOpen);let r=e.windowOn;for(let h of this.glowMeshes)h.material.opacity=r*.92;this.shaft&&(this.shaft.material.opacity=r*.028*(.85+.15*Math.sin(this.tick*1.7))),this.lightPool&&(this.lightPool.material.opacity=r*0),this.doorLamp&&(this.doorLamp.material.opacity=r*.85);let o=this.fireLit?1:0;this.fireLevel=Pt(this.fireLevel,o,1-Math.exp(-2*t));let a=this.fireLevel,c=this.world;if(c.fireLight){let h=.82+.12*Math.sin(this.tick*9.3)+.06*Math.sin(this.tick*23.7);c.fireLight.position.copy(this.firePos),c.fireLight.intensity=a*2.6*h+(this.fireBurst||0),this.fireBurst=Math.max(0,(this.fireBurst||0)-t*7),c.fireLight.distance=7.5}for(let h of this.glowMeshes)h.material.color.setHex(16763265).lerp(new yt(16748348),a*.85);this.tick+=t;for(let h=0;h<this.fireMeshes.length;h++){let u=this.fireMeshes[h],d=.7+.3*Math.sin(this.tick*(6.5+h*2.7)+h*2.1)*Math.sin(this.tick*(3.1+h*.4)+h);u.material.opacity=a*(.3+h*.07)*d,u.scale.set(1+.12*Math.sin(this.tick*6+h),.82+.34*d,1),u.position.y=.3+u.geometry.parameters.height*(.82+.34*d)/2,u.visible=a>.02}if(this.emberMesh){let h=.55+.45*Math.sin(this.tick*2.3)*Math.sin(this.tick*5.7);this.emberMesh.material.opacity=a*.55*h,this.emberMesh.visible=a>.02}let l=this.world.snowCover||0;for(let h of this.snowSlabs)h.material.opacity=l*.95,h.visible=l>.02;for(let h of this.icicles)h.visible=l>.3;this.iceMat&&(this.iceMat.opacity=Gt((l-.28)*1.6,0,.9)),this.updateSmoke(t,e,n),this.zzz&&(this.zzz.material.opacity=this.asleep?.55+.35*Math.sin(this.tick*1.6):0,this.zzz.position.y=1.25+Math.sin(this.tick*.9)*.05)}updateSmoke(t,e,n){if(!this.smoke)return;let i=e.hour>10.5&&e.hour<13.5,o=(this.level>=2&&(i||this.fireLit)?1:this.fireLit?.8:0)*(this.level>=3?1:.75);this.smokePower=Pt(this.smokePower,o,1-Math.exp(-1.2*t));let a=this.smoke;a.t+=t;let c=a.geo.attributes.position.array,l=this.localAnchors.chimneyTop;for(let h=0;h<a.N;h++){let u=(a.phases[h]+a.t*.22)%1,d=u*u*.9;c[h*3]=l.x+Math.sin(u*5+h)*.09+d*.45,c[h*3+1]=l.y+u*1.9,c[h*3+2]=l.z+Math.cos(u*4+h*1.7)*.09+d*.16}a.geo.attributes.position.needsUpdate=!0,a.mat.opacity=this.smokePower*.5*(.6+.4*Math.sin(e.hour)),a.pts.visible=this.smokePower>.02}worldPos(t){return t.clone().applyMatrix4(this.group.matrixWorld)}windowWorld(){return this.group.updateMatrixWorld(!0),this.worldPos(this.localAnchors.window)}doorWorld(){return this.group.updateMatrixWorld(!0),this.worldPos(this.localAnchors.door)}};function n1(s,t){let e=s.attributes.uv;if(e)for(let n=0;n<e.count;n++)e.setXY(n,e.getX(n)*t,e.getY(n)*t);return s}var ye=(s,t,e,n=1.6)=>n1(new Fe(s,t,e),n);function i1(s,t,e,n,i){let r=new Dt().compose(new T(t,e,n),new fe().setFromEuler(new Ee(0,i,0)),new T(1,1,1)),o=1.34,a=(c,l,h,u,d)=>{let m=new Dt().compose(new T(h[0],h[1],h[2]).applyMatrix4(r),new fe().setFromEuler(new Ee(u?u[0]:0,u?u[1]:0,u?u[2]:0)).premultiply(new fe().setFromEuler(new Ee(0,i,0))),new T(d?d[0]:1,d?d[1]:1,d?d[2]:1));s.add(c,l,m)};for(let c=0;c<3;c++)a(ye(o,.055,.135,2.4),v.woodLight,[0,.44,-.16+c*.16]);for(let c=0;c<3;c++)a(ye(o,.12,.05,2.4),v.woodLight,[0,.66+c*.17,-.235-c*.028],[-.26,0,0]);for(let c of[-1,1])a(ye(.06,.46,.06,3),v.iron,[c*(o/2-.09),.22,.12],[.1,0,c*.06]),a(ye(.06,.46,.06,3),v.iron,[c*(o/2-.09),.22,-.22],[-.1,0,c*.06]),a(ye(.07,.05,.42,3),v.woodDark,[c*(o/2-.02),.62,-.02],[0,0,0]),a(ye(.05,.2,.05,3),v.iron,[c*(o/2-.02),.53,.16]),a(new et(.014,.014,.02,6),v.brass,[c*(o/2-.09),.48,.02],[0,0,Math.PI/2]);a(ye(o-.2,.04,.04,3),v.iron,[0,.3,.04])}function s1(s,t,e,n){s.put(new et(.2,.24,.14,12),v.stoneDark,[t,e+.07,n]),s.put(new et(.075,.1,.12,12),v.iron,[t,e+.19,n]),s.put(new et(.045,.055,1.55,10),v.iron,[t,e+1,n]),s.put(new ge(.07,.016,6,14),v.iron,[t,e+1.72,n],[Math.PI/2,0,0]);let i=new Fn([new T(0,0,0),new T(.01,.08,0),new T(.1,.14,0),new T(.22,.14,0)]),r=new $s(i,10,.026,6,!1);s.put(r,v.iron,[t,e+1.74,n]);let o=t+.3,a=e+1.66;s.put(new et(.09,.11,.05,8),v.iron,[o,a+.13,n]),s.put(new Le(.15,.12,8),v.iron,[o,a+.22,n]);for(let l=0;l<4;l++){let h=l/4*Rt+.4;s.put(ye(.014,.26,.014,3),v.iron,[o+Math.cos(h)*.105,a-.03,n+Math.sin(h)*.105])}s.put(new et(.1,.1,.02,10),v.iron,[o,a-.17,n]),s.put(new ee(.03,8,6),v.brass,[o,a+.3,n]);let c=new dt(new et(.095,.095,.26,10,1,!0),new Ce({color:16760938,transparent:!0,opacity:0,side:he}));return c.position.set(o,a-.02,n),c}function r1(s,t,e,n,i,r){let o=Math.hypot(n-t,i-e),a=Math.max(2,Math.round(o/.86)),c=(n-t)/a,l=(i-e)/a,h=Math.atan2(c,l),u=zt(919),d=[];for(let m=0;m<=a;m++){let p=t+c*m,x=e+l*m,g=r.heightAt(p,x);if(Math.abs(x-r.stream.zAt(p))<1.5){d.push(null);continue}d.push([p,g,x]),s.put(new et(.035,.045,.82+u()*.06,6,1),v.woodDark,[p,g+.4,x],[(u()-.5)*.04,u()*.6,(u()-.5)*.04]),s.put(new Le(.045,.07,6),v.woodDark,[p,g+.83,x])}for(let m=0;m<a;m++){let p=d[m],x=d[m+1];if(!p||!x)continue;let g=(p[0]+x[0])/2,f=(p[2]+x[2])/2,_=(p[1]+x[1])/2,y=Math.hypot(x[0]-p[0],x[2]-p[2]);for(let M of[.28,.58])s.put(ye(.03,.055,y,2.4),v.woodLight,[g,_+M,f],[0,h,0],[1,1,1])}}function o1(s,t,e,n){let i=zt(4242),r=8;for(let o=0;o<r;o++){let a=o/r,c=Pt(.42,.24,a);s.put(new et(c*.92,c,.32,8,1),v.woodV,[t,e+.16+o*.31,n])}return s.put(new Le(.32,.3,8),v.shingle,[t,e+2.62,n]),s.put(new et(.05,.05,.34,8),v.iron,[t,e+2.4,n+.28],[Math.PI/2,0,0]),new T(t,e+2.4,n+.42)}function a1(s){let t=new Jt;t.position.copy(s);let e=new Ye("blades"),n=new et(.055,.055,.09,8);n.rotateX(Math.PI/2),e.put(n,v.iron,[0,0,0]);for(let r=0;r<4;r++){let o=r/4*Rt,a=new Jt;a.rotation.z=o;let c=new Ye("blade"+r);c.put(ye(.055,1.05,.035,2),v.woodLight,[0,.56,0]),c.put(ye(.44,.72,.022,1.4),v.fabricCream,[.24,.64,.01]);for(let h=0;h<5;h++)c.put(ye(.44,.014,.026,3),v.woodDark,[.24,.34+h*.15,.025]);let l=c.build(a);t.add(a),a.children.forEach(h=>{h.castShadow=!0})}let i=e.build(t);return t}function c1(s,t,e,n,i){for(let o=0;o<14;o++){let a=o/14*Rt,c=.1+i()*.03;s.put(new Me(c,0),v.stone,[t+Math.cos(a)*.52,e+.14,n+Math.sin(a)*.52],[0,a,0],[1.2,.9,1]),s.put(new Me(c*.9,0),v.stoneDark,[t+Math.cos(a)*.52,e+.34,n+Math.sin(a)*.52],[0,a+.3,0],[1.2,.9,1])}s.put(new et(.52-.03,.52-.03,.06,18),v.charcoal,[t,e+.24,n]),s.put(new et(.52-.06,.52-.06,.02,18),v.barrelWater,[t,e+.13,n]);for(let o of[-1,1])s.put(ye(.07,1.25,.07,2.4),v.woodTrim,[t+o*.5,e+.66,n]);s.put(ye(1.16,.06,.1,2.2),v.woodTrim,[t,e+1.3,n]),s.put(ye(1.3,.05,.72,1),v.shingleB,[t,e+1.46,n],[.4,0,0]),s.put(ye(1.3,.05,.72,1),v.shingleC,[t,e+1.46,n],[-.4,0,0]),s.put(ye(1.34,.04,.09,1.4),v.woodDark,[t,e+1.56,n]),s.put(new et(.06,.06,.9,10),v.woodDark,[t,e+1.2,n],[0,0,Math.PI/2]),s.put(new et(.012,.012,.5,5),v.iron,[t+.02,e+.95,n]),s.put(new et(.1,.085,.16,10,1,!0),v.woodDark,[t+.02,e+.62,n]),s.put(new ge(.1,.008,5,12),v.iron,[t+.02,e+.7,n],[Math.PI/2,0,0])}function l1(s,t,e,n,i,r){let o=Math.cos(i),a=Math.sin(i),c=2.6,l=[t-o*c/2,n+a*c/2],h=[t+o*c/2,n-a*c/2];for(let p of[l,h])s.put(new et(.035,.045,1.5,7),v.woodTrim,[p[0],e+.75,p[1]]),s.put(new et(.02,.02,.5,5),v.woodTrim,[p[0],e+1.42,p[1]],[0,0,.5]);let u=[];for(let p=0;p<=10;p++){let x=p/10;u.push(new T(l[0]+(h[0]-l[0])*x,e+1.5-Math.sin(x*Math.PI)*.16,l[1]+(h[1]-l[1])*x))}let d=new Fn(u);s.put(new $s(d,14,.008,4,!1),v.chinking);let m=[v.fabricRed,v.fabricCream,v.fabricRed];for(let p=0;p<3;p++){let x=.28+p*.22,g=l[0]+(h[0]-l[0])*x,f=l[1]+(h[1]-l[1])*x,_=e+1.5-Math.sin(x*Math.PI)*.16,y=.26+p%2*.1;s.put(ye(y,.4,.012,1.4),m[p],[g,_-.22,f],[0,i+.1,(p-1)*.04]),s.put(new et(.012,.012,.05,5),v.woodDark,[g-y/2+.02,_-.02,f],[0,0,Math.PI/2]),s.put(new et(.012,.012,.05,5),v.woodDark,[g+y/2-.02,_-.02,f],[0,0,Math.PI/2])}}function h1(s,t,e,n,i){let r=Math.cos(i),o=Math.sin(i);for(let a of[-1,1]){let c=t+r*a*.85,l=n-o*a*.85;s.put(new et(.045,.055,1.9,8),v.woodTrim,[c,e+.95,l],[o*a*.16,0,-r*a*.16]),s.put(u1(4),v.stoneDark,[c,e+.04,l],[0,a,0],[.16,.07,.16])}s.put(new et(.045,.045,1.8,8),v.woodTrim,[t,e+1.92,n],[Math.PI/2,0,-i])}function u1(s){return new Me(1,0)}function d1(s,t,e,n){let i=new Jt;i.position.set(s,t+1.9,e),i.rotation.y=n;let r=new Ye("swingseat");for(let o of[-.28,.28])r.put(new et(.008,.008,1.35,4),v.chinking,[o,-.69,0]);r.put(ye(.76,.05,.26,2.2),v.woodLight,[0,-1.38,0]);for(let o of[-.28,.28])r.put(new et(.014,.014,.05,5),v.iron,[o,-1.35,0],[Math.PI/2,0,0]);return r.build(i),i}function f1(s,t,e,n,i,r){let o=new Jt,a=[],c=14;for(let m=0;m<=c;m++){let p=m/c;a.push(new T(s+(e-s)*p,i+(r-i)*p-Math.sin(p*Math.PI)*.42,t+(n-t)*p))}let l=new Fn(a),h=new dt(new $s(l,24,.006,4,!1),new $t({color:3814188,roughness:.9}));h.castShadow=!1,o.add(h);let u=new Ce({color:16766874,transparent:!0,opacity:0}),d=[];for(let m=1;m<c;m++){let p=l.getPoint(m/c),x=new dt(new ee(.028,7,6),u);x.position.copy(p).add(new T(0,-.03,0)),o.add(x),d.push(x)}return o.userData.bulbMat=u,o}function p1(s,t,e,n,i){for(let a=0;a<16;a++){let c=a/16*Rt;s.put(new Me(.07+i()*.03,0),v.stone,[t+Math.cos(c)*.95,e+.04,n+Math.sin(c)*.95*.75],[0,c,0],[1.3,.7,1])}s.put(new et(.95-.1,.95-.1,.05,16),v.dirt,[t,e+.03,n],[0,0,0]),s.scale=1;let o=[15251112,15786672,14263232,15790304];for(let a=0;a<22;a++){let c=i()*Rt,l=Math.sqrt(i())*(.95-.16),h=t+Math.cos(c)*l,u=n+Math.sin(c)*l*.75;s.put(new et(.008,.01,.17,4),v.grassBlade,[h,e+.11,u]);let d=new $t({color:o[a%o.length],roughness:.75});s.put(new Me(.052,0),d,[h,e+.2,u])}}function m1(s,t,e,n){s.put(new et(.2,.26,.07,12),v.stoneDark,[t,e+.035,n]),s.put(new et(.08,.11,.62,10),v.stone,[t,e+.36,n]),s.put(new et(.34,.2,.1,16),v.stone,[t,e+.7,n]),s.put(new et(.28,.28,.02,16),v.barrelWater,[t,e+.74,n]),s.put(new ge(.3,.012,5,18),v.stoneDark,[t,e+.76,n],[Math.PI/2,0,0])}function g1(s,t,e){let n=[[-1.68,-1.9],[-1.55,-.9],[-1.12,.55],[-.35,1.95],[.55,2.95],[1.32,3.85]];for(let i=0;i<n.length-1;i++){let r=n[i],o=n[i+1],a=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.max(2,Math.round(a/.5));for(let l=0;l<c;l++){let h=(l+.5)/c,u=r[0]+(o[0]-r[0])*h+(e()-.5)*.16,d=r[1]+(o[1]-r[1])*h+(e()-.5)*.16,m=t.heightAt(u,d);s.put(new Me(.13+e()*.05,0),v.stone,[u,m+.02,d],[0,e()*Rt,0],[1.25,.42,1.05])}}}var Sa=class{constructor(t){this.world=t,this.group=new Jt,t.root.add(this.group),this.built=null,this.lampGlass=null,this.blades=null,this.benchMesh=null,this.lampMesh=null,this.fenceMesh=null}refresh(t){let e=t.slice().sort().join(",");if(e===this.built)return;this.built=e,this.group.clear();let n=new Ye("props"),i=this.world,r=c=>t.includes(c);if(r("bench")){let c=B.layout.bench;i1(n,c.x,i.heightAt(c.x,c.z),c.z,c.rot),i.addContactShadow(c.x,c.z,1.1)}if(r("lamp")){let c=B.layout.lamp;this.lampGlass=s1(n,c.x,i.heightAt(c.x,c.z),c.z),this.group.add(this.lampGlass),i.addContactShadow(c.x,c.z,.6)}if(r("fence")){let c=[[-8.3,-1.2],[-7.4,-3.6],[-5.6,-5.6],[-3.2,-7],[-.4,-7.6],[2.6,-7.2],[5.2,-6.2],[7,-4.4],[8.1,-2.2]];for(let l=0;l<c.length-1;l++)r1(n,c[l][0],c[l][1],c[l+1][0],c[l+1][1],i)}let o=zt(771);if(r("well")){let c=B.layout.well;c1(n,c.x,i.heightAt(c.x,c.z),c.z,o),i.addContactShadow(c.x,c.z,.9)}if(r("clothesline")){let c=B.layout.clothesline;l1(n,c.x,i.heightAt(c.x,c.z),c.z,c.rot,o),i.addContactShadow(c.x,c.z,1.4)}if(r("swing")){let c=B.layout.swing,l=i.heightAt(c.x,c.z);h1(n,c.x,l,c.z,c.rot),this.swingSeatObj=d1(c.x,l,c.z,c.rot),this.group.add(this.swingSeatObj),i.addContactShadow(c.x,c.z,1.2)}if(r("lights")){let c=B.layout.lights,l=i.heightAt(c.a[0],c.a[1])+1.9,h=i.heightAt(c.b[0],c.b[1])+1.9;for(let[u,d]of[c.a,c.b]){let m=i.heightAt(u,d);n.put(new et(.035,.045,1.95,7),v.woodTrim,[u,m+.97,d]),n.put(new Le(.06,.08,6),v.woodDark,[u,m+1.98,d])}this.lightsObj=f1(c.a[0],c.a[1],c.b[0],c.b[1],l,h),this.group.add(this.lightsObj)}if(r("flowerbed")){let c=B.layout.flowerbed;p1(n,c.x,i.heightAt(c.x,c.z),c.z,o)}if(r("birdbath")){let c=B.layout.birdbath;m1(n,c.x,i.heightAt(c.x,c.z),c.z),i.addContactShadow(c.x,c.z,.5)}r("stonepath")&&g1(n,i,o);{let c=B.layout.cabin,l=(u,d)=>[c.x+u*Math.cos(c.rot)+d*Math.sin(c.rot),c.z-u*Math.sin(c.rot)+d*Math.cos(c.rot)],h=(u,d,m)=>{let[p,x]=l(u,m);return[p,d,x]};if(r("bookshelf")){let[u,,d]=h(-2.02,0,-.5),m=c.rot+Math.PI/2;for(let p of[-1,1])n.put(ye(.04,1.15,.34,2.4),v.woodTrim,[u+Math.cos(m)*p*.42,.62,d-Math.sin(m)*p*.42],[0,m,0]);for(let p=0;p<4;p++){n.put(ye(.86,.035,.32,2.2),v.woodTrim,[u,.16+p*.32,d],[0,m,0]);let x=-.36;for(;x<.36;){let g=.04+(p*7+Math.floor(x*40))%3*.012,f=.18+(p+Math.floor(x*30))%4*.03,_=[9259580,4872811,8022602,5925458][(p+Math.floor(x*25))%4],y=new $t({color:_,roughness:.9});n.put(ye(g,f,.24,2.4),y,[u+Math.cos(m)*(x+g/2),.19+p*.32+f/2,d-Math.sin(m)*(x+g/2)],[0,m,0]),x+=g+.012}}n.put(ye(.02,1.15,.34,2.4),v.woodDark,[u+Math.cos(m)*0,.62,d],[0,m,0])}if(r("clock")){let[u,,d]=h(.95,0,-1.6);n.put(new et(.17,.17,.05,18),v.woodTrim,[u,1.72,d],[Math.PI/2,0,0]),n.put(new et(.15,.15,.02,18),v.fabricCream,[u,1.72,d+.03],[Math.PI/2,0,0]),n.put(ye(.006,.11,.006,2),v.charcoal,[u,1.77,d+.05]),n.put(ye(.08,.006,.006,2),v.charcoal,[u+.04,1.72,d+.05])}if(r("pot")){let[u,,d]=h(-1.15,0,-1.1);n.put(new et(.15,.13,.16,14),v.copper,[u,.82,d]),n.put(new ge(.14,.012,5,14),v.copper,[u,.9,d],[Math.PI/2,0,0]),n.put(ye(.36,.02,.02,2),v.iron,[u,1.12,d],[0,0,0]);for(let m of[-1,1])n.put(new et(.006,.006,.24,4),v.iron,[u+m*.15,1.02,d])}if(r("rug")){let[u,,d]=h(.3,0,-.3),m=c.rot;n.put(ye(2,.014,1.3,1.2),v.fabricRed,[u,.088,d],[0,m,0]),n.put(ye(1.78,.016,1.1,1.2),v.fabricCream,[u,.094,d],[0,m,0]),n.put(ye(1.5,.018,.86,1.2),v.fabricRed,[u,.1,d],[0,m,0])}}if(r("windmill")){let c=B.layout.windmill,l=o1(n,c.x,i.heightAt(c.x,c.z),c.z);this.blades=a1(l),this.group.add(this.blades),i.addContactShadow(c.x,c.z,1.2)}{let h=i.heightAt(.85,3.35);n.put(new et(.045,.05,1,6),v.woodDark,[.85,h+.5,3.35]),n.put(ye(.5,.16,.035,2.4),v.woodLight,[.85+.1,h+.94,3.35],[0,.6,0]),n.put(ye(.34,.12,.03,2.4),v.woodLight,[.85-.02,h+.74,3.35],[0,.5,0]),i.addContactShadow(.85,3.35,.4)}{let c=B.layout.barrel.x,l=B.layout.barrel.z,h=i.heightAt(c,l);n.put(new et(.3,.26,.56,14,1),v.woodDark,[c,h+.28,l]);for(let u of[.14,.42])n.put(new ge(.285,.018,5,16),v.iron,[c,h+u,l],[Math.PI/2,0,0]);n.put(new et(.3,.3,.06,14),v.wood,[c,h+.6,l]),n.put(new et(.28,.28,.02,14),v.barrelWater,[c,h+.585,l]),i.addContactShadow(c,l,.55)}let a=n.build(this.group,{cast:!0,recv:!0});a.name="props-static",this.staticMesh=a}update(t,e,n){if(this.swingSeatObj){this.swingT=(this.swingT||0)+t;let o=Math.sin(this.swingT*1.25)*.1+Math.sin(this.swingT*.44)*.04;this.swingSeatObj.rotation.x=o}if(this.lightsObj){let o=e.windowOn;this.lightsObj.userData.bulbMat.opacity=o,this.lightsObj.userData.bulbMat.color.setRGB(1,.84+.1*Math.sin(this.swingT*8||0),.6)}let r=n.owned.includes("lamp")?e.windowOn:0;this.lampGlass&&(this.lampGlass.material.opacity=r*.95),this.world.lampLight.intensity=r*1.9,this.glassDummy,this.blades&&(this.blades.rotation.z+=t*.55*(.4+.6*(e.weather==="rain"?1.4:1)))}};var Jn=B.layout.plots,x1=new yt(6967608);function y1(){let s=[],t=zt(31),e=new et(.008,.013,.28,5,1);e.translate(0,.14,0),s.push(e);let n=6;for(let i=0;i<n;i++){let r=i/n*Rt+t()*.4,o=new Pe(.15,.28,2,3),a=o.attributes.position;for(let l=0;l<a.count;l++){let h=a.getX(l),u=a.getY(l)+.14,d=Gt(u/.28,0,1);a.setX(l,h*(.07+.93*Math.sin(Math.PI*d)**.72)),a.setZ(l,-Math.pow(d,1.7)*.17+.014*(1-Math.abs(h)/.075)*Math.sin(Math.PI*d)),a.setY(l,u)}o.computeVertexNormals();let c=new Dt().compose(new T(0,.015,0),new fe().setFromEuler(new Ee(-.55-t()*.35,r,0)),new T(1,1,1));o.applyMatrix4(c),s.push(o)}return Pl(s)}var Ta=class{constructor(t){this.world=t,this.group=new Jt,t.root.add(this.group),this.leafMat=new $t({color:8364634,roughness:.8,side:he}),Br(this.leafMat,{amp:.03,speed:1.5,height:.42}),this.fruitMat=new $t({color:13918783,roughness:.6}),this.soilMat=new $t({map:jt.soilBed,color:11901560,roughness:.98,normalMap:v.dirt.normalMap,normalScale:new Z(1,1)}),this.edgingMat=v.woodLight,this.weedMat=v.reed,this.plantGeo=y1(),this.fruitGeo=new Me(.085,1),this.plotCount=-1,this.beds=[],this.plants=null,this.fruits=null,this.growthKey="",this.buildBedTemplate(),this.syncBeds(1)}bedAt(t){let e=t%3,n=Math.floor(t/3);return{x:Jn.x+(e-1)*(Jn.w+Jn.gap*2.2),z:Jn.z+(n-.5)*(Jn.d+Jn.gap*3.4)}}buildBedTemplate(){let t=new Ye("bed"),e=Jn.w,n=Jn.d,i=new Fe(e-.02,.15,n-.02);i.translate(0,.055,0),t.add(i,this.soilMat);for(let r of[-1,1]){let o=new Fe(e-.02,.07,.09);o.translate(0,.02,r*(n/2-.06)),t.add(o,this.soilMat)}for(let r of[-1,1]){let o=new Fe(.09,.07,n-.02);o.translate(r*(e/2-.06),.02,0),t.add(o,this.soilMat)}for(let r=-1;r<=1;r++){let o=new Fe(e-.16,.075,n*.2);o.translate(0,.165,r*(n*.29)),t.add(o,this.soilMat);for(let a=0;a<5;a++){let c=new Me(.02+a%3*.007,0);c.translate((a/4-.5)*(e-.26),.14,r*(n*.29)+(a%2?.055:-.055)),t.add(c,this.soilMat)}}for(let r of[-1,1]){let o=new Fe(e+.07,.07,.045);o.translate(0,.035,r*(n/2+.018)),t.add(o,this.edgingMat)}for(let r of[-1,1]){let o=new Fe(.045,.07,n+.07);o.translate(r*(e/2+.018),.035,0),t.add(o,this.edgingMat)}for(let r of[-1,1])for(let o of[-1,1]){let a=new et(.028,.034,.24,5);a.translate(r*(e/2+.018),.11,o*(n/2+.018)),t.add(a,this.edgingMat);let c=new Le(.034,.05,5);c.translate(r*(e/2+.018),.25,o*(n/2+.018)),t.add(c,this.edgingMat)}for(let r=0;r<10;r++){let o=new Le(.011,.07+r%3*.03,3);o.translate(Math.sin(r*2.3)*.42*e,.18,Math.cos(r*3.1)*.38*n),t.add(o,this.weedMat)}this.bedTemplate=t}syncBeds(t){if(t=Math.max(1,Math.min(t,6)),t!==this.plotCount){for(;this.beds.length>t;){let e=this.beds.pop();this.group.remove(e.group),e.group.traverse(n=>n.geometry&&n.geometry.dispose())}for(;this.beds.length<t;){let e=this.beds.length,{x:n,z:i}=this.bedAt(e),r=this.world.heightAt(n,i),o=Jn.rot+(e%3-1)*.03,a=new Ye("bed"+e),c=this.soilMat.clone();c.color.copy(this.soilMat.color),a.remap=u=>u===this.soilMat?c:u;let l=new Dt().compose(new T(n,r+.04,i),new fe().setFromEuler(new Ee(0,o,0)),new T(1,1,1));for(let[u,d]of this.bedTemplate.buckets)for(let m of d.geos)a.add(m,u,l);let h=a.build(this.group,{cast:!0,recv:!0});h.name="bed"+e,this.beds.push({x:n,y:r,z:i,rot:o,group:h,soilMat:c,wet:0}),this.world.addContactShadow(n,i,.8)}this.plotCount=t,this.growthKey=""}}ensureInstances(){if(this.plants)return;let t=36,e=()=>({p:[0,-50,0],s:[.001,.001,.001]});this.plants=Dn(this.plantGeo,this.leafMat,new Array(t).fill(0).map(e),{cast:!0}),this.fruits=Dn(this.fruitGeo,this.fruitMat,new Array(t).fill(0).map(e),{cast:!0}),this.plants.frustumCulled=!1,this.fruits.frustumCulled=!1,this.group.add(this.plants,this.fruits)}update(t,e,n){let i=e.t??0;this.syncBeds(n.plots.length);let r=Date.now(),o=e.season==="winter"?B.farm.winterMinutes:B.farm.growMinutes,a=e.weather==="rain"?B.farm.rainSpeedUp:1,c="",l=[];for(let g=0;g<this.plotCount;g++){let f=n.plots[g];if(!f||!f.plantedAt){l.push(null),c+="x";continue}let _=(r-f.plantedAt)/6e4*a,y=Gt(_/o+(f.water||0)*B.farm.waterBoost,0,1);l.push(y),c+=y.toFixed(2)}for(let g=0;g<this.beds.length;g++){let f=this.beds[g],_=n.plots[g],y=_&&_.wetUntil>r?1:0;f.wet+=(y-f.wet)*Math.min(1,t*1.4),f.soilMat&&f.soilMat.color.copy(this.soilMat.color).lerp(x1,f.wet*.8)}if(c===this.growthKey){this.updateWind(t);return}this.growthKey=c,this.ensureInstances();let h=new Dt,u=new fe,d=new Ee,m=new T(.001,.001,.001),p=new T(0,-50,0),x=0;for(let g=0;g<this.plotCount;g++){let f=this.beds[g],_=l[g];if(_==null){for(let E=0;E<6;E++)h.compose(p,u,m),this.plants.setMatrixAt(x,h),this.fruits.setMatrixAt(x,h),x++;continue}let y=Pt(.62,1.55,Math.pow(_,.7)),M=_>.985,R=1+Math.sin(i*2.2+g)*.02*(M?0:1);for(let E=0;E<2;E++)for(let b=0;b<3;b++){let I=(b-1)*(Jn.w/3),w=(E-.5)*(Jn.d*.46),A=Math.cos(f.rot),N=Math.sin(f.rot),k=f.x+I*A-w*N,Y=f.z+I*N+w*A,D=f.y+.12,H=y*(.86+(E*3+b)%4*.06)*R;d.set(0,(E*3+b)*1.7%Rt,0),u.setFromEuler(d),h.compose(new T(k,D,Y),u,new T(H,H,H)),this.plants.setMatrixAt(x,h),M?h.compose(new T(k,D+.2*H,Y),u,new T(H*.9,H*.9,H*.9)):h.compose(p,u,m),this.fruits.setMatrixAt(x,h),x++}}for(;x<36;x++)h.compose(p,u,m),this.plants.setMatrixAt(x,h),this.fruits.setMatrixAt(x,h);this.plants.instanceMatrix.needsUpdate=!0,this.fruits.instanceMatrix.needsUpdate=!0,this.leafMat.color.setHex(8364634).lerp(v.canopy.color,.3),this.updateWind(t)}updateWind(t){let e=this.leafMat.userData.shader;e&&(e.uniforms.uTime.value+=t*(this.world.time.weather==="rain"?2.2:1.4))}canWater(t){let e=Date.now(),n=B.farm.winterMinutes,i=0;for(let r of t.plots){if(!r.plantedAt)continue;Gt((e-r.plantedAt)/6e4/n+(r.water||0)*B.farm.waterBoost,0,1)<.999&&(r.water||0)<B.farm.waterMax&&i++}return i}water(t,e){let n=Date.now();for(let i of t.plots)if(i.plantedAt&&!((i.water||0)>=B.farm.waterMax))return i.water=(i.water||0)+(e?B.farm.waterCanBonus:1),i.wetUntil=n+9e4,this.growthKey="",!0;return!1}progress(t,e){let n=Date.now(),i=e.season==="winter"?B.farm.winterMinutes:B.farm.growMinutes,r=0;for(let o of t.plots){if(!o.plantedAt)continue;let a=Gt((n-o.plantedAt)/6e4/i+(o.water||0)*B.farm.waterBoost,0,1);r=Math.max(r,a)}return r}markWet(t,e){let n=t.plots[e];n&&(n.wetUntil=Date.now()+6e4,n.water=0),this.growthKey=""}readyCount(t,e){let n=Date.now(),i=e.season==="winter"?B.farm.winterMinutes:B.farm.growMinutes,r=e.weather==="rain"?B.farm.rainSpeedUp:1,o=0;for(let a of t.plots)a.plantedAt&&(n-a.plantedAt)/6e4*r/i+(a.water||0)*B.farm.waterBoost>=1&&o++;return o}harvestOne(t,e){let n=Date.now(),i=e.season==="winter"?B.farm.winterMinutes:B.farm.growMinutes,r=e.weather==="rain"?B.farm.rainSpeedUp:1;for(let o of t.plots)if(o.plantedAt&&(n-o.plantedAt)/6e4*r/i+(o.water||0)*B.farm.waterBoost>=1)return o.plantedAt=null,o.stage=0,o.water=0,o.wetUntil=0,this.growthKey="",!0;return!1}};var Be=B.layout.coop;function _1(s,t){let e=s.attributes.uv;if(e)for(let n=0;n<e.count;n++)e.setXY(n,e.getX(n)*t,e.getY(n)*t);return s}var ui=(s,t,e,n=1.8)=>_1(new Fe(s,t,e),n);function v1(s,t){let e=t.heightAt(Be.x,Be.z),n=new Dt().compose(new T(Be.x,e,Be.z),new fe().setFromEuler(new Ee(0,Be.rot,0)),new T(1,1,1)),i=(l,h,u,d,m)=>{let p=new Dt().compose(new T(u[0],u[1],u[2]).applyMatrix4(n),new fe().setFromEuler(new Ee(d?d[0]:0,d?d[1]:0,d?d[2]:0)).premultiply(new fe().setFromEuler(new Ee(0,Be.rot,0))),new T(m?m[0]:1,m?m[1]:1,m?m[2]:1));s.add(l,h,p)};for(let l of[-1,1])for(let h of[-1,1])i(new et(.028,.032,.22,5),v.woodDark,[l*.42,.11,h*.3]);i(ui(1.02,.62,.78,1.6),v.woodV,[0,.52,0]),i(ui(1.24,.045,.56,1),v.shingle,[0,.94,.22],[-.42,0,0]),i(ui(1.24,.045,.56,1),v.shingle,[0,.94,-.22],[.42,0,0]),i(ui(1.26,.05,.1,1.4),v.woodDark,[0,1.05,0]),i(new Ti(.15,14),v.charcoal,[0,.5,.395]),i(new ge(.15,.018,5,16),v.woodDark,[0,.5,.4]),i(ui(.34,.03,.62,2.2),v.woodLight,[0,.28,.66],[-.42,0,0]);for(let l=0;l<4;l++)i(ui(.34,.018,.03,3),v.woodDark,[0,.15+l*.1,.42+l*.11]);i(ui(.36,.3,.36,1.8),v.woodV,[-.62,.42,.05]),i(ui(.38,.04,.38,1.6),v.shingle,[-.62,.58,.05]);let r=1.55,o=[],a=[[-r,-r*.7],[r,-r*.7],[r,r*.8],[-r,r*.8]];for(let[l,h]of a)i(new et(.026,.03,.7,5),v.woodDark,[l,.35,h]);for(let l=0;l<4;l++){let h=a[l],u=a[(l+1)%4],d=Math.hypot(u[0]-h[0],u[1]-h[1]),m=(h[0]+u[0])/2,p=(h[1]+u[1])/2,x=Math.atan2(u[0]-h[0],u[1]-h[1]);for(let f of[.14,.34,.54])i(ui(.012,.012,d,1),v.iron,[m,f,p],[0,x,0]);let g=Math.round(d/.62);for(let f=1;f<g;f++){let _=f/g;i(new et(.018,.02,.68,5),v.woodDark,[Pt(h[0],u[0],_),.34,Pt(h[1],u[1],_)])}}let c=zt(88);for(let l=0;l<26;l++){let h=(c()-.5)*2.4,u=(c()-.5)*2;i(ui(.14,.008,.012,1),v.fabricCream,[h,.02,u],[0,c()*Rt,(c()-.5)*.2])}return t.addContactShadow(Be.x,Be.z,1.7),e}function M1(s,t){let e=new Jt,n=new $t({color:t,roughness:.85}),i=new $t({color:12731695,roughness:.7}),r=new $t({color:14721340,roughness:.6}),o=new $t({color:14197322,roughness:.7}),a=new Ye("chicken"),c=new ee(.13,12,9);c.scale(1.15,.98,1),a.put(c,n,[0,.14,0]);let l=new ee(.072,10,8);a.put(l,n,[0,.265,.07]);let h=new Le(.025,.06,5);h.rotateX(Math.PI/2),a.put(h,r,[0,.252,.145]);for(let u=0;u<3;u++)a.put(new ee(.022-u*.003,6,5),i,[0,.322-u*.004,.065+u*.026]);a.put(new ee(.016,6,5),i,[0,.222,.12]);for(let u=0;u<3;u++){let d=new Le(.032,.16-u*.02,4);d.rotateX(-1),a.put(d,n,[0,.19+u*.02,-.12-u*.008],[-.5,(u-1)*.3,0])}for(let u of[-1,1]){let d=new ee(.075,8,6);d.scale(.45,.85,1.15),a.put(d,n,[u*.115,.15,-.01],[0,0,u*.2])}for(let u of[-1,1])a.put(new et(.011,.009,.1,4),o,[u*.045,.055,.005]),a.put(new Le(.022,.012,3),o,[u*.045,.006,.03],[Math.PI,0,0]);return a.build(e),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),e}function w1(){let s=new Jt,t=new $t({color:15262422,roughness:.96,flatShading:!0}),e=new $t({color:4867136,roughness:.9}),n=new Ye("sheep"),i=zt(3131);for(let o=0;o<8;o++){let a=o/8*Rt,c=.13+i()*.05;n.put(new Me(c,1),t,[Math.cos(a)*.13,.3+Math.sin(a*2)*.035,Math.sin(a)*.19-.02],[i()*3,i()*3,i()*3])}n.put(new Me(.14,1),t,[0,.31,-.02]);let r=new ee(.075,9,7);r.scale(.85,1,1.25),n.put(r,e,[0,.33,.235]);for(let o of[-1,1]){let a=new ee(.038,7,5);a.scale(1.2,.45,.8),n.put(a,e,[o*.075,.355,.215],[0,0,o*.5])}n.put(new Me(.062,1),t,[0,.385,.205]);for(let o of[-1,1])for(let a of[-1,1])n.put(new et(.021,.017,.22,5),e,[o*.085,.11,a*.1]);return n.put(new Me(.05,0),t,[0,.3,-.21]),n.build(s),s.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),s}var Aa=class{constructor(t){this.world=t,this.group=new Jt,t.root.add(this.group),this.coop=null,this.chickens=[],this.sheep=[],this.lastCounts="-1",this.eggBasket=null}refresh(t,e){let n=`${t}|${e}`;if(n===this.lastCounts)return;if(this.lastCounts=n,t>0&&!this.coop){let r=new Ye("coop"),o=v1(r,this.world);this.coopGroup=r.build(this.group,{cast:!0,recv:!0}),this.coopGroup.position.set(0,0,0)}for(t<=0&&this.coopGroup&&(this.group.remove(this.coopGroup),this.coopGroup=null);this.chickens.length>t;){let r=this.chickens.pop();this.group.remove(r.mesh)}let i=[15327695,14201994,13609103,15127470];for(;this.chickens.length<t;){let r=this.chickens.length,o=M1(r,i[r%i.length]);this.group.add(o),this.chickens.push({mesh:o,t:Math.random()*10,state:"idle",timer:Math.random()*3,target:new T,pos:new T,rot:Math.random()*Rt,peck:0}),this.resetChickenPos(this.chickens[this.chickens.length-1])}for(;this.sheep.length>e;){let r=this.sheep.pop();this.group.remove(r.mesh)}for(;this.sheep.length<e;){let r=w1();this.group.add(r),this.sheep.push({mesh:r,t:Math.random()*10,pos:new T(Be.x-1.9+Math.random()*1.2,0,Be.z+1.9+Math.random()*.9),target:new T,rot:Math.random()*Rt,state:"graze",timer:2+Math.random()*4})}}resetChickenPos(t){let e=Math.random()*Rt,n=Math.random()*1.15;t.pos.set(Be.x+Math.cos(e)*n,0,Be.z+Math.sin(e)*n*.8),t.pos.y=this.world.heightAt(t.pos.x,t.pos.z)+.02,t.target.copy(t.pos)}update(t,e,n){let i=e.hour>=20||e.hour<6.5,r=e.weather==="rain"||e.weather==="snow";for(let o of this.chickens){if(o.t+=t,o.timer-=t,o.timer<=0){o.timer=1.4+Math.random()*3.2;let h=Math.random();if(h<.42)o.state="peck";else if(h<.85){o.state="walk";let u=Math.random()*Rt,d=Math.random()*1.15;o.target.set(Be.x+Math.cos(u)*d,0,Be.z+Math.sin(u)*d*.78),o.target.y=this.world.heightAt(o.target.x,o.target.z)+.02}else o.state="idle"}if((i||r)&&(o.state="idle"),o.state==="walk")if(o.pos.distanceTo(o.target)>.06){let u=o.target.clone().sub(o.pos).normalize();o.pos.addScaledVector(u,t*.42),o.rot=Math.atan2(u.x,u.z)}else o.state="idle";let a=0,c=0;o.state==="peck"?(o.peck+=t,c=Math.max(0,Math.sin(o.peck*7))*.75,a=-Math.abs(Math.sin(o.peck*7))*.012):o.state==="walk"?a=Math.abs(Math.sin(o.t*9))*.014:a=Math.sin(o.t*2.2)*.004;let l=i?new T(Be.x,this.world.heightAt(Be.x,Be.z),Be.z):o.pos;o.mesh.position.lerp(i?l:o.pos,1-Math.exp(-4*t)),o.mesh.position.y+=a,o.mesh.rotation.y=Pt(o.mesh.rotation.y,o.rot,1-Math.exp(-6*t)),o.mesh.rotation.x=Pt(o.mesh.rotation.x,c,1-Math.exp(-10*t)),o.mesh.visible=!i}for(let o of this.sheep){if(o.t+=t,o.timer-=t,o.timer<=0&&(o.timer=3+Math.random()*5,o.state=Math.random()<.6?"graze":"walk",o.state==="walk"&&(o.target.set(Be.x-1.9+Math.random()*1.8,0,Be.z+1.7+Math.random()*1.3),o.target.y=this.world.heightAt(o.target.x,o.target.z))),o.state==="walk")if(o.pos.distanceTo(o.target)>.08){let l=o.target.clone().sub(o.pos).normalize();o.pos.addScaledVector(l,t*.3),o.rot=Math.atan2(l.x,l.z)}else o.state="graze";let a=o.state==="graze"?Math.max(0,Math.sin(o.t*1.6)):0;o.mesh.position.copy(o.pos),o.mesh.position.y+=Math.sin(o.t*1.4)*.004,o.mesh.rotation.y=Pt(o.mesh.rotation.y,o.rot,1-Math.exp(-3*t)),o.mesh.rotation.x=Pt(o.mesh.rotation.x,a*.14,1-Math.exp(-4*t))}}eggSpot(){return new T(Be.x-.62,this.world.heightAt(Be.x,Be.z)+.55,Be.z+.05)}};var Zr=class{constructor(t,e={}){this.obj=t,this.k=e.k||26,this.d=e.d||5.2,this.max=e.max||.45,this.grav=e.grav||0,this.wind=e.wind||.06,this.phase=Math.random()*Math.PI*2,this.a={x:0,y:0},this.v={x:0,y:0},this.rest={x:t.rotation.z,y:t.rotation.x},this.axis=e.axis||"z"}update(t,e,n,i){let r=Math.min(t,.033),o=this.k,a=this.d;this.v.x+=((e-this.a.x)*o-a*this.v.x)*r*6,this.v.y+=((n+this.grav-this.a.y)*o-a*this.v.y)*r*6,this.a.x+=this.v.x*r,this.a.y+=this.v.y*r,this.a.x>this.max&&(this.a.x=this.max,this.v.x*=-.3),this.a.x<-this.max&&(this.a.x=-this.max,this.v.x*=-.3),this.a.y>this.max&&(this.a.y=this.max,this.v.y*=-.3),this.a.y<-this.max&&(this.a.y=-this.max,this.v.y*=-.3);let c=Math.sin(i*1.7+this.phase)*this.wind;this.obj.rotation.z=this.rest.x+this.a.x+c*.5,this.obj.rotation.x=this.rest.y+this.a.y}},Ra=class{constructor(){this.list=[]}add(t){return this.list.push(t),t}update(t,e,n,i){for(let r of this.list)r.update(t,e,n,i)}};function E1(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ff9db1",e.beginPath();let n=64/2,i=64/2+4;e.moveTo(n,i+16),e.bezierCurveTo(n-26,i-6,n-12,i-24,n,i-10),e.bezierCurveTo(n+12,i-24,n+26,i-6,n,i+16),e.fill();let r=new nn(t);return r.colorSpace=de,r}var Ca=class{constructor(t,e){this.world=t,this.cabin=e,this.springs=new Ra,this._prevVel=new Z,this._vel=new Z,this.group=new Jt,this.group.name="littling",t.root.add(this.group),this.pos=new T,this.facing=0,this.action="idle",this.actionT=0,this.moveTarget=null,this.path=[],this.walking=!1,this.speed=1.35,this.override=null,this.hidden=!1,this.indoors=!1,this.carrying=null,this.hearts=[],this.p={legLx:0,legRx:0,armLx:0,armRx:0,armLz:0,armRz:0,bodyY:0,leanX:0,headX:0,headY:0,twist:0},this.target={...this.p},this.build(),this.spawnAtDoor()}build(){let t=wd(),e=Ed(),n=bd(),i=(ft,pt,mt,Ut,L)=>{let nt=new $t({color:mt,roughness:Ut,metalness:0,map:ft.clone(),normalMap:pt.clone()});return nt.map.repeat.set(1.6,1.6),nt.normalMap.repeat.set(1.6,1.6),nt.normalScale.set(L,L),nt},r=new $t({color:15716276,roughness:.78,metalness:0}),o=new $t({color:15122852,roughness:.8}),a=i(t.map,t.normalMap,7031348,.97,.9),c=i(t.map,t.normalMap,5519399,.97,.8),l=i(e.map,e.normalMap,15722196,.92,.7),h=i(e.map,e.normalMap,7308951,.9,.85),u=i(e.map,e.normalMap,6189955,.9,.8),d=i(e.map,e.normalMap,15327954,.94,.5),m=i(n.map,n.normalMap,6046e3,.55,1),p=new $t({color:3089179,roughness:.88}),x=i(e.map,e.normalMap,11030858,.88,.6),g=new $t({color:2825496,roughness:.22}),f=new Ce({color:16777215}),_=new $t({color:14716804,roughness:.9,transparent:!0,opacity:.5});this.mats={skin:r,hairMat:a},this.body=new Jt,this.group.add(this.body),this.legL=this.makeLeg(-1,d,m,p),this.legR=this.makeLeg(1,d,m,p),this.body.add(this.legL,this.legR),this.skirtSlices=[];let y=(ft,pt,mt,Ut)=>{let L=new Pe(1,1,4,5),nt=L.attributes.position;for(let X=0;X<nt.count;X++){let ct=.5-nt.getY(X);nt.setX(X,nt.getX(X)*Pt(ft,pt,ct)),nt.setY(X,-ct*mt),nt.setZ(X,Math.pow(ct,1.4)*Ut)}return L.computeVertexNormals(),L},M=8,R=.076,E=.14;for(let ft=0;ft<M;ft++){let pt=ft/M*Rt,mt=new Jt;mt.position.set(Math.sin(pt)*R,.355,Math.cos(pt)*R),mt.rotation.y=pt,mt.rotation.x=.16,this.body.add(mt);let Ut=new dt(y(.07,.128,E,.028),h);Ut.material=h.clone(),Ut.material.side=he,Ut.castShadow=!0,mt.add(Ut);let L=new dt(y(.126,.13,.018,.004),l);L.position.y=-E+.004,L.material=l.clone(),L.material.side=he,mt.add(L),this.skirtSlices.push(mt);let nt=new Zr(mt,{k:30,d:6.4,max:.2,wind:.035});nt.rest={x:0,y:.16},this.springs.add(nt)}let b=new dt(new rs(.072,.1,5,14),h);b.position.y=.44,b.castShadow=!0,this.body.add(b);let I=new dt(new et(.05,.062,.035,14),l);I.position.y=.512,this.body.add(I);let w=new Pe(1,1,8,10);{let ft=w.attributes.position;for(let pt=0;pt<ft.count;pt++){let mt=ft.getY(pt)+.5,Ut=.146-mt*.065,L=ft.getX(pt);ft.setX(pt,L*Ut),ft.setZ(pt,.009+.034*(1-mt)**2-.025*L*L+.003*Math.cos(L*12)*(1-mt)),ft.setY(pt,-.055+mt*.175)}w.computeVertexNormals()}let A=new dt(w,l);A.position.set(0,.385,.069),A.castShadow=!0,this.body.add(A);let N=new dt(new et(.074,.076,.018,16),u);N.position.y=.375,this.body.add(N);for(let ft of[-1,1]){let pt=new dt(new ee(.026,8,6),x);pt.position.set(ft*.035,.378,-.07),pt.scale.set(1.35,.86,.62),pt.rotation.z=ft*.4,this.body.add(pt);let mt=new dt(new ee(1,10,8),x);mt.scale.set(.012,.033,.006),mt.position.set(ft*.018,.345,-.084),mt.rotation.z=ft*.34,this.body.add(mt)}this.armL=this.makeArm(-1,l,r),this.armR=this.makeArm(1,l,r),this.body.add(this.armL,this.armR),this.head=new Jt,this.head.position.y=.585,this.body.add(this.head);let k=.125,Y=.075;this.faceOpen=Ol(!1),this.faceClosed=Ol(!0),this.headMat=new $t({map:this.faceOpen,roughness:.8,metalness:0});let D=new dt(new ee(k,40,28),this.headMat);D.position.y=Y,D.scale.set(1,1.03,.98),D.castShadow=!0,this.head.add(D);for(let ft of[-1,1]){let pt=new dt(new ee(.024,8,6),r);pt.position.set(ft*.122,.05,.004),pt.scale.set(.4,1,.8),this.head.add(pt)}let H=new dt(new ee(k+.006,20,14,0,Rt,0,Math.PI*.5),a);H.position.set(0,Y+.002,-.004),H.rotation.x=-.18,H.castShadow=!0,this.head.add(H);let W=(ft,pt,mt,Ut)=>{let L=new Pe(1,1,4,5),nt=L.attributes.position;for(let X=0;X<nt.count;X++){let ct=.5-nt.getY(X);nt.setX(X,nt.getX(X)*Pt(ft,pt,ct)),nt.setY(X,-ct*mt),nt.setZ(X,-Math.pow(ct,1.6)*Ut+.009*(1-(nt.getX(X)/ft*2)**2))}return L.computeVertexNormals(),L},tt=(ft,pt,mt,Ut,L,nt,X,ct,K,Ht)=>{let _t=new Jt;_t.position.set(ft,pt,mt),_t.rotation.y=Ut,_t.rotation.x=L,this.head.add(_t);let C=new dt(W(nt,X,ct,K),Ht);C.material=Ht.clone(),C.material.side=he,C.castShadow=!0,_t.add(C);let S=new Zr(_t,{k:26,d:5.4,max:.34,wind:.045});return S.rest={x:0,y:L},this.springs.add(S),_t};for(let ft=0;ft<5;ft++){let pt=ft/4-.5;tt(pt*.175,Y+.061,.123-.078*pt*pt,pt*.5,.12,.058,.014,.055+.024*Math.abs(pt+.25),-.006,a)}for(let ft of[-1,1])tt(ft*.108,Y+.03,.012,ft*.5,.05,.055,.013,.205,.02,a);for(let ft=0;ft<4;ft++){let pt=ft/3-.5;tt(pt*.13,Y+.075,-.091,Math.PI+pt*.5,-.12,.07,.04,.3,-.04,a)}for(let ft=0;ft<3;ft++)tt((ft-1)*.09,Y+.09,-.02,(ft-1)*.5,-.35,.026,.01,.12,.05,a);let Q=new Jt;Q.position.set(.112,Y+.045,-.03),Q.rotation.set(.15,-.7,.4);for(let ft of[-1,1]){let pt=new dt(new ee(.03,10,8),x);pt.position.x=ft*.032,pt.scale.set(1.1,.7,.4),Q.add(pt)}let $=new dt(new ee(.015,8,6),x);Q.add($),this.head.add(Q),this.hat=new Jt;let ot=new $t({color:12867407,roughness:.95,flatShading:!0}),rt=new dt(new ee(k+.022,18,14,0,Rt,0,Math.PI*.5),ot);rt.position.y=Y-.012,rt.castShadow=!0,this.hat.add(rt);let vt=new dt(new ge(k+.014,.022,7,22),ot);vt.rotation.x=Math.PI/2,vt.position.y=Y-.01,this.hat.add(vt);let q=new dt(new ee(.036,10,8),new $t({color:15985888,roughness:.95}));q.position.y=Y+.15,this.hat.add(q),this.hat.visible=!1,this.head.add(this.hat),this.scarfMat=x,this.scarf=new Jt;let it=new dt(new ge(.056,.026,7,16),x);it.rotation.x=Math.PI/2,it.position.y=.518,this.scarf.add(it);let Mt=new dt(new Fe(.045,.12,.026),x);Mt.position.set(.042,.455,.05),Mt.rotation.x=.18,this.scarf.add(Mt),this.body.add(this.scarf),this.scarf.visible=!1;let Lt=new dt(new rs(.28,.44,4,8),new Ce({transparent:!0,opacity:0,depthWrite:!1}));Lt.position.y=.44,Lt.renderOrder=-1,this.pickProxy=Lt,this.body.add(Lt),this.shadow=new dt(new Pe(.6,.6),v.shadow.clone()),this.shadow.rotation.x=-Math.PI/2,this.shadow.material.opacity=.42,this.group.add(this.shadow);let At=new ss({map:E1(),transparent:!0,depthWrite:!1,opacity:0});this.heart=new qs(At),this.heart.scale.set(.18,.18,.18),this.group.add(this.heart),this.group.traverse(ft=>{ft.isMesh&&(ft.castShadow=!0)}),this.shadow.castShadow=!1,this.pickProxy&&(this.pickProxy.castShadow=!1),this.addOutline()}addOutline(){let t=new xn({uniforms:{uW:{value:.0085},uC:{value:new yt(2826522)}},vertexShader:`
        uniform float uW;
        void main() {
          vec3 p = position + normalize(normal) * uW;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 uC;
        void main() { gl_FragColor = vec4(uC, 1.0); }`,side:Ke}),e=[];this.body.traverse(n=>{!n.isMesh||n.userData.isOutline||n.material.transparent||n.material.blending===gn||(n.geometry.computeBoundingSphere(),n.geometry.boundingSphere.radius*Math.max(n.scale.x,n.scale.y,n.scale.z)<.058)||e.push(n)});for(let n of e){let i=new dt(n.geometry,t);i.position.copy(n.position),i.quaternion.copy(n.quaternion),i.scale.copy(n.scale),i.castShadow=!1,i.receiveShadow=!1,i.userData.isOutline=!0,i.renderOrder=-1,n.parent.add(i)}this.outlineMat=t}makeArm(t,e,n){let i=new Jt;i.position.set(t*.082,.478,0);let r=new dt(new ee(.031,12,9),e);r.position.y=-.008,r.scale.set(1,1.08,1),r.castShadow=!0,i.add(r);let o=new dt(new et(.024,.018,.019,10),e);o.position.y=-.03,i.add(o);let a=new dt(new et(.015,.019,.088,10),n);a.position.y=-.072,a.castShadow=!0,i.add(a);let c=new dt(new ee(.022,10,8),n);c.position.y=-.122,c.scale.set(.81,1.13,.92);let l=new dt(new ee(.01,8,6),n);l.position.set(-t*.017,.002,.011),c.add(l),c.castShadow=!0,i.add(c),i.userData.hand=c;let h=new dt(new ee(.027,10,8),new $t({color:12867407,roughness:.92}));return h.position.y=-.122,h.scale.set(1,1.1,1),h.visible=!1,i.add(h),i.userData.mitt=h,i}makeLeg(t,e,n,i){let r=new Jt;r.position.set(t*.042,.3,0);let o=new dt(new et(.03,.028,.13,10),e);o.position.y=-.07,o.castShadow=!0,r.add(o);let a=new dt(new ee(.045,12,9),n);a.position.set(0,-.155,.012),a.scale.set(.78,.72,1.15),a.castShadow=!0,r.add(a);let c=new dt(new ee(.03,10,8),n);c.position.set(0,-.165,.055),c.scale.set(.9,.62,.8),r.add(c);let l=new dt(new ge(.034,.008,5,12),e);l.rotation.x=Math.PI/2,l.position.y=-.122,r.add(l);let h=new dt(new Fe(.058,.014,.1),i);return h.position.set(0,-.192,.02),r.add(h),r}enterHouse(){this.indoors=!0,this.cmd=null,this.path=[],this.group.visible=!1}leaveHouse(t){this.indoors=!1,this.group.visible=!0,t&&this.pos.copy(t),this.path=[]}sleepNow(){this.asleep=!0,this.cmd=null,this.path=[],this.group.visible=!1}wakeUp(t){this.asleep=!1,this.group.visible=!0,this.cmd=null,t&&this.pos.copy(t),this.path=[]}spawnAtDoor(){let t=this.world.anchors.door;this.pos.set(t.x+.6,t.y,t.z+.5),this.facing=.2}teleport(t){this.pos.copy(t),this.path=[],this.moveTarget=null}boxAvoid(t,e){let n=B.layout.cabin,i=n.w/2+.55,r=n.d/2+.55,o=n.x,a=n.z,c=o-i,l=o+i,h=a-r,u=a+r;if(!((g,f)=>{let _=f.x-g.x,y=f.z-g.z,M=0,R=1,E=(b,I,w,A)=>{if(Math.abs(I)<1e-9)return b>=w&&b<=A;let N=(w-b)/I,k=(A-b)/I;if(N>k){let Y=N;N=k,k=Y}return M=Math.max(M,N),R=Math.min(R,k),M<=R};return!E(t.x,_,c,l)||!E(t.z,y,h,u)?!1:M<=R&&R>0&&M<1})(t,e))return[e];let m=[new T(c-.5,0,u+.5),new T(l+.5,0,u+.5),new T(l+.5,0,h-.5),new T(c-.5,0,h-.5)],p=null,x=1/0;for(let g of m){let f=t.distanceTo(g)+g.distanceTo(e);f<x&&(x=f,p=g)}return p.y=this.world.heightAt(p.x,p.z),[p,e]}goTo(t,e){let n=new T(t,this.world.heightAt(t,e),e),i=this.boxAvoid(this.pos,n);this.path=i,this.moveTarget=n}stepMovement(t,e){if(!this.path.length){this.walking=!1;return}let n=this.path[0],i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z),r=this.speed*(e<B.mood.low?.62:1)*(this.carrying?.92:1);if(i<.05){this.path.shift(),this.walking=this.path.length>0;return}let o=(n.x-this.pos.x)/i,a=(n.z-this.pos.z)/i;this.pos.x+=o*r*t,this.pos.z+=a*r*t,this.pos.y=this.world.heightAt(this.pos.x,this.pos.z),this.facing=this.angleLerp(this.facing,Math.atan2(o,a),1-Math.exp(-9*t)),this.walking=!0}command(t,e,n,i,r,o={}){this.goTo(t,e),this.cmd={x:t,z:e,action:n,t:0,dur:i||1.6,onDone:r,started:!1,faceAt:o.faceAt||null},this.override=null}cancelCommand(){this.cmd=null}get busy(){return!!this.cmd}setAction(t){this.action!==t&&(this.action=t,this.actionT=0)}play(t,e,n={}){this.override={action:t,until:performance.now()+e*1e3,anchor:n.anchor||null,onDone:n.onDone||null,lookAt:n.lookAt||null},this.setAction(t),n.anchor&&(this.pos.copy(n.anchor),this.path=[],this.moveTarget=null)}scheduledAction(t){let e=this.world.time.hour,n=this.world.time;return n.weather==="rain"||n.weather==="snow"?{anchor:"door",action:"watchRain"}:e>=6&&e<8?{anchor:"door",action:"stretch"}:e>=8&&e<11?{anchor:"farm",action:"water"}:e>=11&&e<13?{anchor:"doorway",action:"cook"}:e>=13&&e<15?t&&t.owned.includes("bench")?{anchor:"bench",action:"sit"}:{anchor:"doorway",action:"sit"}:e>=15&&e<17?{anchor:"coop",action:"chop"}:e>=17&&e<19?{anchor:"stream",action:"sitWater"}:e>=19&&e<22?{anchor:"doorway",action:"sit"}:{anchor:"doorway",action:"doze"}}anchorPos(t){let n=this.world.anchors;switch(t){case"door":return n.door;case"doorway":return n.justOutsideDoor;case"farm":return n.farm;case"bench":return n.bench;case"coop":return n.coop;case"stream":return n.stream;case"parcel":return n.parcel;case"sleep":return n.inside;default:return n.door}}update(t,e,n,i={}){if(this.asleep||this.indoors){this.group.visible=!1;return}this.actionT+=t;{let h=Math.max(t,1e-4),u=(this.pos.x-(this._lx??this.pos.x))/h,d=(this.pos.z-(this._lz??this.pos.z))/h;this._lx=this.pos.x,this._lz=this.pos.z;let m=Math.cos(this.facing),p=Math.sin(this.facing),x=u*m-d*p,g=u*p+d*m,f=.075,_=Gt(-x*f,-.34,.34),y=Gt(-g*f,-.3,.3);this.springs.update(t,_,y,this.actionT)}let r=performance.now();this.override&&r>this.override.until&&(this.override.onDone&&this.override.onDone(),this.override=null);let o=i.mood!==void 0?i.mood:70,a=!1;if(this.cmd){let h=this.cmd,u=Math.hypot(h.x-this.pos.x,h.z-this.pos.z);if(!h.started&&!this.path.length&&u>.5&&(h.retry=(h.retry||0)+t,h.retry>.7&&(h.retry=0,h.tries=(h.tries||0)+1,h.tries>3?(h.started=!0,this.setAction(h.action)):this.goTo(h.x,h.z))),!h.started&&!this.path.length&&u<.5)h.started=!0,this.path=[],this.moveTarget=null,this.setAction(h.action),h.faceAt&&(this.facing=Math.atan2(h.faceAt.x-this.pos.x,h.faceAt.z-this.pos.z));else if(h.started){if(this.setAction(h.action),h.t+=t,h.t>h.dur){let d=h.onDone;this.cmd=null,d&&d()}}else this.stepMovement(t,o),this.walking&&this.setAction("walk");this.applyPose(t,e,o),this.group.position.copy(this.pos),this.group.rotation.y=this.facing,this.updateHeart(t),this.shadow.position.y=.012;return}let c=null;if(this.override?c={action:this.override.action,anchor:null}:i.busyAnchor?c={action:i.busyAction||"idle",anchor:i.busyAnchor}:c=this.scheduledAction(n),this.hidden&&(this.hidden=!1,this.group.visible=!0),!this.hidden&&c){if(c.anchor&&!this.override){let h=this.anchorPos(c.anchor);h&&this.pos.distanceTo(h)>.28&&(!this.moveTarget||this.moveTarget.distanceTo(h)>.15)&&this.goTo(h.x,h.z)}if(this.stepMovement(t,o),!this.walking&&!this.override){let h=this.lookTarget(c.anchor);h!==null&&(this.facing=this.angleLerp(this.facing,h,1-Math.exp(-2.2*t))),this.setAction(c.action)}}else this.hidden&&(this.walking=!1);if(this.walking&&this.setAction("walk"),this.animSpeed=o<B.mood.low?.55:1,this.applyPose(t,e,o),this.group.position.copy(this.pos),this.group.rotation.y=this.facing,this.shadow.position.y=.012,this.walking&&this.world.addPrint&&(this._pc=(this._pc||0)+t,this._pc>.34)){this._pc=0,this._ps=this._ps||1,this._ps=-this._ps;let h=this._ps*.05;this.world.addPrint(this.pos.x+Math.cos(this.facing)*h,this.pos.z-Math.sin(this.facing)*h,this.facing)}let l=e.seasonWeight("winter")>.45;this.scarf.visible=l,this.hat&&(this.hat.visible=l);for(let h of[this.armL,this.armR])h.userData.mitt&&(h.userData.mitt.visible=l,h.userData.hand.visible=!l);this.updateHeart(t)}angleLerp(t,e,n){let i=(e-t+Math.PI)%Rt-Math.PI;return i<-Math.PI&&(i+=Rt),t+i*n}lookTarget(t){let e=this.world;switch(t){case"door":return Math.atan2(e.anchors.doorLook.x,e.anchors.doorLook.y);case"doorway":return Math.atan2(e.anchors.doorLook.x,e.anchors.doorLook.y)+.15;case"farm":return-1.9;case"bench":return 1.9;case"coop":return-1.4;case"stream":return Math.PI*.98;default:return null}}applyPose(t,e,n){let i=this.target,o={...{legLx:0,legRx:0,armLx:0,armRx:0,armLz:.08,armRz:-.08,bodyY:0,leanX:0,headX:0,headY:0,twist:0}},a=this.actionT*this.animSpeed,c=n>B.mood.high,l=n<B.mood.low;switch(this.action){case"walk":{let d=Math.sin(a*7.2);o.legLx=d*.62,o.legRx=-d*.62,o.armLx=-d*.5,o.armRx=d*.5,o.bodyY=Math.abs(Math.sin(a*7.2))*.018,o.leanX=.06;break}case"water":{o.bodyY=-.035,o.legLx=-.22,o.legRx=.12,o.leanX=.22,o.armRx=-.9+Math.sin(a*4.4)*.35,o.armRz=-.22,o.armLx=-.18,o.headX=.22,o.armRx=-1.05-Math.max(0,Math.sin(a*3.1))*.25;break}case"chop":{let d=a*1.35%1,m=Qe(0,.42,d),p=Qe(.42,.62,d),x=Pt(-2.3,-.35,p)*(1-Qe(.62,1,d)*0);o.armLx=m*Pt(-.2,x,p),o.armRx=m*Pt(-.2,x,p),o.armLz=.02,o.armRz=-.02,o.leanX=.1+p*.16*(1-Qe(.62,.9,d)),o.bodyY=-.02*p,o.legLx=.12,o.legRx=-.12;break}case"stretch":{let d=Math.sin(a*.9);o.armLx=-2.55,o.armRx=-2.55,o.armLz=.32,o.armRz=-.32,o.leanX=-.14+d*.05,o.headX=-.2,o.bodyY=.01+d*.006;break}case"sit":{o.bodyY=-.155,o.legLx=1.35,o.legRx=1.3,o.legLz=.1,o.legRz=-.1,o.armLx=-.35,o.armRx=-.4,o.leanX=.04+Math.sin(a*1.1)*.01,o.headX=.02,l&&(o.headX=.3,o.armLx=-.1,o.armRx=-.1);break}case"sitWater":{o.bodyY=-.24,o.legLx=1.62,o.legRx=1.55,o.leanX=.18,o.armLx=.55,o.armRx=.5,o.armLz=.26,o.armRz=-.26,o.headX=.16,o.legLx=1.55+Math.sin(a*2.4)*.16,o.legRx=1.6-Math.sin(a*2.4)*.16;break}case"watchRain":{o.armLx=-.28,o.armRx=-.28,o.armLz=.1,o.armRz=-.1,o.leanX=.02,o.headX=-.06,o.bodyY=Math.sin(a*1.2)*.004;break}case"doze":{o.bodyY=-.2,o.legLx=1.25,o.legRx=1.1,o.legLz=.16,o.legRz=-.16,o.armLx=.55,o.armRx=.5,o.armLz=.5,o.armRz=-.5,o.leanX=.06,o.headX=.5+Math.sin(a*.55)*.06,o.headY=Math.sin(a*.3)*.1,o.bodyY+=Math.sin(a*.9)*.005;break}case"cook":{o.armLx=-1.15+Math.sin(a*1.8)*.2,o.armRx=-1.1+Math.cos(a*1.6)*.2,o.leanX=.1,o.headX=.18;break}case"water":{o.leanX=.3,o.headX=.34,o.armLx=-1.32+Math.sin(a*3.1)*.13,o.armRx=-1.32+Math.sin(a*3.1+1.2)*.13,o.armLz=.22,o.armRz=-.22;break}case"open":{let d=Gt(this.actionT/.55,0,1);o.bodyY=-.14*Math.sin(d*Math.PI),o.legLx=.9*Math.sin(d*Math.PI),o.legRx=-.6*Math.sin(d*Math.PI),o.leanX=.42*Math.sin(d*Math.PI),o.armLx=-1.3*Math.sin(d*Math.PI),o.armRx=-1.3*Math.sin(d*Math.PI),o.headX=.4*Math.sin(d*Math.PI);break}case"carry":{if(o.armLx=-1.35,o.armRx=-1.35,o.armLz=.16,o.armRz=-.16,o.leanX=.05,o.headX=-.05,this.walking){let d=Math.sin(a*7.2);o.legLx=d*.5,o.legRx=-d*.5,o.bodyY=Math.abs(d)*.014}break}case"lookUp":{o.headX=-.42,o.leanX=-.1,o.armLx=-.5,o.armRx=-.55;break}case"idle":{o.bodyY=Math.sin(a*1.6)*.004,o.headY=Math.sin(a*.37)*.62,this.microT===void 0&&(this.microT=4),this.microT-=1/60,this.microT<=0&&(this.microT=5+Math.random()*5,this.microKind=Math.floor(Math.random()*3)),this.microKind===1&&(o.armLx=-.25,o.armRx=-.25,o.headY=Math.sin(a*2)*.5),this.microKind===2&&(o.legRx=-.5+Math.sin(a*6)*.4,o.leanX=.08),o.armLx=l?.06:0,o.armRx=l?.06:0,o.headX=l?.26:Math.sin(a*.7)*.04,c&&(o.armLz=.2,o.armRz=-.2,o.headY=Math.sin(a*.5)*.3);break}default:o.bodyY=Math.sin(a*1.6)*.004,o.headY=Math.sin(a*.4)*.25}if(e.seasonWeight("winter")>.5&&!this.cabin.fireLit&&(this.action==="idle"||this.action==="sit"||this.action==="watchRain")){let d=Math.sin(a*22)*.02;o.bodyY+=d,o.armLz=.34,o.armRz=-.34,o.armLx=.3,o.armRx=.3,o.headX=.2}let h=1-Math.exp(-11*t);for(let d of Object.keys(o))i[d]=Pt(i[d]!==void 0?i[d]:0,o[d],h);let u=Math.sin(this.actionT*2.1)*.006;if(this.body.scale.y=1+u,this._blink=(this._blink||0)-t,this._blink<0&&(this._blink=2.2+Math.random()*3.8,this._blinkT=.14),this._blinkT>0){this._blinkT-=t;let d=Math.max(.12,Math.abs(Math.cos((.14-this._blinkT)/.14*Math.PI)));this.headMat&&(this.headMat.map=this.faceClosed)}else this.headMat&&(this.headMat.map=this.faceOpen);this.legL.rotation.x=i.legLx,this.legR.rotation.x=i.legRx,this.legL.rotation.z=i.legLz||0,this.legR.rotation.z=i.legRz||0,this.armL.rotation.x=i.armLx,this.armR.rotation.x=i.armRx,this.armL.rotation.z=i.armLz,this.armR.rotation.z=i.armRz,this.body.position.y=i.bodyY,this.body.rotation.x=i.leanX,this.head.rotation.x=i.headX,this.head.rotation.y=i.headY}showHeart(){this.heartT=0,this.heart.material.opacity=0}updateHeart(t){if(this.heartT===void 0){this.heart.material.opacity=0;return}this.heartT+=t;let e=this.heartT,n=Math.min(1,e/.9)*.42;this.heart.position.set(0,.93+n,0);let i=e<.18?e/.18:Math.max(0,1-(e-.6)/.9);this.heart.material.opacity=i;let r=.13+Math.min(.09,e*.16);this.heart.scale.set(r,r,r),e>1.6&&(this.heart.material.opacity=0)}carry(t){this.carrying&&this.body.remove(this.carrying),this.carrying=t,t&&(t.position.set(0,.455,.15),t.rotation.set(0,0,0),this.body.add(t))}get headWorld(){return new T(this.pos.x,this.pos.y+.84,this.pos.z)}};var Pa=class{constructor(t,e,n){this.scene=t,this.world=e,this.time=n,this.group=new Jt,t.add(this.group),this.rainAmt=0,this.snowAmt=0,this.buildRain(),this.buildSnow(),this.buildRipples()}buildRain(){let t=B.weather.rainCount,e=new Float32Array(t*3),n=new Float32Array(t),i=zt(1717);for(let o=0;o<t;o++)e[o*3]=(i()-.5)*27,e[o*3+1]=i()*15,e[o*3+2]=(i()-.5)*27,n[o]=10+i()*6;let r=new me;r.setAttribute("position",new He(e,3)),this.rainVel=n,this.rainMat=new oi({size:.72,map:vd(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,color:13624575,blending:ni}),this.rain=new Si(r,this.rainMat),this.rain.frustumCulled=!1,this.group.add(this.rain)}buildSnow(){let t=B.weather.snowCount,e=new Float32Array(t*3),n=new Float32Array(t),i=zt(2727);for(let o=0;o<t;o++)e[o*3]=(i()-.5)*26,e[o*3+1]=i()*15,e[o*3+2]=(i()-.5)*26,n[o]=i()*Rt;let r=new me;r.setAttribute("position",new He(e,3)),this.snowPhase=n,this.snowMat=new oi({size:.22,map:va(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,color:16777215,blending:gn}),this.snow=new Si(r,this.snowMat),this.snow.frustumCulled=!1,this.group.add(this.snow)}buildRipples(){let e=new Ys(.72,1,18,1);e.rotateX(-Math.PI/2),this.rippleMat=new Ce({color:12376298,transparent:!0,opacity:.55,blending:gn,depthWrite:!1,side:he});let n=new Yn(e,this.rippleMat,44);n.frustumCulled=!1,n.instanceMatrix.setUsage(ls);let i=new yt(0,0,0);for(let r=0;r<44;r++)n.setColorAt(r,i);this.ripples={mesh:n,N:44,life:new Float32Array(44),max:new Float32Array(44),pos:new Float32Array(132)};for(let r=0;r<44;r++)this.ripples.life[r]=1,this.ripples.max[r]=1;this.group.add(n)}rippleAt(t,e,n){let i=this.ripples;for(let r=0;r<i.N;r++)if(i.life[r]>=i.max[r]){i.life[r]=0,i.max[r]=.55+Math.random()*.5,i.pos[r*3]=t,i.pos[r*3+1]=e+.006,i.pos[r*3+2]=n;return}}update(t,e){let n=e.weather==="rain",i=e.weather==="snow",r=n?1:0,o=i?1:0;if(this.rainAmt=Pt(this.rainAmt,r,1-Math.exp(-2.4*t)),this.snowAmt=Pt(this.snowAmt,o,1-Math.exp(-2.4*t)),this.rain.visible=this.rainAmt>.02,this.rainMat.opacity=this.rainAmt*.8,this.rain.visible){let p=this.rain.geometry.attributes.position.array;for(let x=0;x<p.length/3;x++)p[x*3+1]-=this.rainVel[x]*t,p[x*3]+=1.35*t,p[x*3+1]<-.4&&(p[x*3+1]=13+Math.random()*3,p[x*3]=(Math.random()-.5)*27,p[x*3+2]=(Math.random()-.5)*27),p[x*3]>13.5&&(p[x*3]-=27);this.rain.geometry.attributes.position.needsUpdate=!0}if(this.snow.visible=this.snowAmt>.02,this.snowMat.opacity=this.snowAmt*.95,this.snow.visible){let p=this.snow.geometry.attributes.position.array,x=performance.now()*.001;for(let g=0;g<p.length/3;g++)p[g*3+1]-=(.85+g%7*.06)*t,p[g*3]+=Math.sin(x*.9+this.snowPhase[g])*.32*t,p[g*3+2]+=Math.cos(x*.7+this.snowPhase[g]*1.3)*.26*t,p[g*3+1]<-.2&&(p[g*3+1]=13+Math.random()*3,p[g*3]=(Math.random()-.5)*26,p[g*3+2]=(Math.random()-.5)*26);this.snow.geometry.attributes.position.needsUpdate=!0}let a=Math.max(this.rainAmt,this.snowAmt*.3);if(a>.05){if(Math.random()<t*26*a){let p=(Math.random()-.5)*17,x=this.world.stream.zAt(p)+(Math.random()-.5)*2.4;this.rippleAt(p,this.world.waterY,x)}if(Math.random()<t*8*a){let p=Math.random()*Rt,x=Math.sqrt(Math.random())*9.5,g=Math.cos(p)*x,f=Math.sin(p)*x;this.rippleAt(g,this.world.heightAt(g,f)+.01,f)}}let c=this.ripples,l=new Dt,h=new fe,u=new yt,d=!1;for(let p=0;p<c.N;p++){c.life[p]+=t;let x=c.life[p]/c.max[p];if(x>=1){l.compose(new T(0,-90,0),h,new T(.001,.001,.001)),c.mesh.setMatrixAt(p,l);continue}d=!0;let g=.05+x*.34;l.compose(new T(c.pos[p*3],c.pos[p*3+1],c.pos[p*3+2]),h,new T(g,1,g)),c.mesh.setMatrixAt(p,l);let f=(1-x)*(1-x)*.55*a;u.setRGB(f,f,f),c.mesh.setColorAt(p,u)}c.mesh.instanceMatrix.needsUpdate=!0,c.mesh.instanceColor&&(c.mesh.instanceColor.needsUpdate=!0),c.mesh.visible=d&&a>.03;let m=this.scene.fog;m&&(m.density=Pt(m.density,.0082+(n?.006:i?.01:0),1-Math.exp(-.6*t)))}};var di={linear:s=>s,quadIn:s=>s*s,quadOut:s=>s*(2-s),quadInOut:s=>s<.5?2*s*s:-1+(4-2*s)*s,cubicIn:s=>s*s*s,cubicOut:s=>1-Math.pow(1-s,3),cubicInOut:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,backOut:s=>1+2.2*Math.pow(s-1,3)+1.4*Math.pow(s-1,2),elasticOut:s=>s===0?0:s===1?1:Math.pow(2,-9*s)*Math.sin((s*10-.75)*(2*Math.PI/3))+1,sineInOut:s=>-(Math.cos(Math.PI*s)-1)/2},Vi=new Set;function Kn(s,t,e={}){let n={t:-(e.delay||0),d:Math.max(1e-4,s),fn:t,ease:e.ease||di.quadOut,onDone:e.onDone,tag:e.tag||null,dead:!1,kill(){n.dead=!0,Vi.delete(n)}};return e.tag&&Bl(e.tag),Vi.add(n),n}function Bl(s){for(let t of Vi)t.tag===s&&(t.dead=!0);for(let t of[...Vi])t.dead&&Vi.delete(t)}function Td(s){for(let t of[...Vi]){if(t.dead){Vi.delete(t);continue}if(t.t+=s,t.t<0)continue;let e=Math.min(1,t.t/t.d);t.fn(t.ease(e),e),e>=1&&(Vi.delete(t),t.onDone&&t.onDone())}}var Ad=new $t({color:15250506,roughness:.28,metalness:.95}),b1=new $t({color:13610621,roughness:.88}),Rd=new $t({color:9071429,roughness:.9}),S1=new $t({color:15524554,roughness:.9,side:he});function Cd(){let s=new Jt,t=new dt(new Fe(.26,.2,.22),b1);t.castShadow=!0,s.add(t);for(let n of[0,Math.PI/2]){let i=new dt(new ge(.145,.011,5,4),Rd);i.rotation.set(Math.PI/2,0,0),i.rotation.y=n,i.scale.set(1,1,.78),i.position.y=.001,s.add(i)}let e=new dt(new ee(.022,6,5),Rd);return e.position.y=.105,s.add(e),s}function T1(){let s=new Jt,t=new dt(new et(.055,.055,.014,18),Ad);t.rotation.x=Math.PI/2,t.castShadow=!0,s.add(t);let e=new dt(new ge(.055,.006,5,18),Ad);return s.add(e),s}var La=class{constructor(t,e,n,i,r={}){this.parts=[],this.scene=t;for(let o=0;o<e;o++){let a=new dt(n,i);a.visible=!1,a.castShadow=!1,t.add(a),this.parts.push({mesh:a,v:new T,life:0,max:1})}this.opts=r}emit(t,e,n=1,i={}){let r=0;for(let o of this.parts){if(o.life>0)continue;o.mesh.position.copy(t),o.mesh.visible=!0,o.life=i.life||.5+Math.random()*.35,o.max=o.life;let a=Math.random()*Math.PI*2,c=(.5+Math.random())*n;if(o.v.set(Math.cos(a)*c*.45,(.8+Math.random())*c,Math.sin(a)*c*.45),o.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),o.spin=new T((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),o.scale0=i.scale||1,o.mesh.scale.setScalar(o.scale0),++r>=e)break}}update(t){for(let e of this.parts){if(e.life<=0)continue;e.life-=t,e.v.y-=5.2*t,e.mesh.position.addScaledVector(e.v,t),e.mesh.rotation.x+=e.spin.x*t,e.mesh.rotation.y+=e.spin.y*t,e.mesh.rotation.z+=e.spin.z*t;let n=Gt(e.life/e.max,0,1);e.mesh.scale.setScalar(e.scale0*(.4+n*.8)),e.life<=0&&(e.mesh.visible=!1)}}},Ia=class{constructor({world:t,littling:e,cabin:n,sound:i,onCoins:r,onItem:o}){this.world=t,this.littling=e,this.cabin=n,this.sound=i,this.onCoins=r||(()=>{}),this.onItem=o||(()=>{}),this.queue=[],this.busy=!1,this.t=0,this.parcel=null,this.coin=null;let a=new ee(1,5,4),c=new $t({color:12562067,roughness:1,transparent:!0,opacity:.75});this.dust=new La(t.root,14,a,c,{scale:.03});let l=new Pe(.045,.06);this.scraps=new La(t.root,12,l,S1,{scale:1}),this.resting=[],this._parcelPool=[]}enqueue(t,e=null){this.queue.push({coins:t,item:e})}get pending(){return this.queue.length}update(t,e){if(this.dust.update(t),this.scraps.update(t),!this.busy&&this.queue.length&&!this.littling.hidden){let n=this.queue.shift();this.start(n,e)}if(!this.busy&&!this.littling.hidden&&this.resting.length&&this.littling.action!=="walk"){let n=this.resting.shift();n&&(this.world.root.remove(n),n.traverse(r=>r.geometry&&r.geometry.dispose()));let i=this.queue.shift()||{coins:1,item:null};this.start(i,e)}}dropOffline(t){let e=this.world.anchors.parcel,n=Cd();if(n.position.set(e.x+(Math.random()-.5)*.5,e.y+.12,e.z+(Math.random()-.5)*.4),n.rotation.y=Math.random()*3,n.scale.setScalar(.9),this.world.root.add(n),this.resting.push(n),this.resting.length>3){let i=this.resting.shift();this.world.root.remove(i)}}start(t,e){this.busy=!0,this.t=0;let n=this.world,i=this.littling,r=n.anchors.parcel;i.cancelCommand&&i.cancelCommand();let o=Cd(),a=r.y+B.settle.dropFrom;o.position.set(r.x+.15,a,r.z+.1),o.scale.setScalar(.9),n.root.add(o),this.parcel=o;let c=B.settle.drop/1e3;Kn(c,l=>{let h=di.quadIn(l);o.position.y=Pt(a,r.y+.11,h),o.position.x=Pt(r.x+.15,r.x,l),o.position.z=Pt(r.z+.1,r.z,l),o.rotation.y=l*2.4,o.rotation.z=Math.sin(l*Math.PI)*.3},{ease:l=>l,onDone:()=>{this.sound.drop(),this.dust.emit(new T(r.x,r.y+.06,r.z),12,1.1,{scale:.035,life:.5}),i&&(i.indoors=!1,i.asleep=!1,i.group.visible=!0,i.facing=Math.atan2(o.position.x-i.pos.x,o.position.z-i.pos.z),i.speed=2.7,i.setAction("walk"),i.goTo(o.position.x,o.position.z+.32)),this.chase(o,()=>this.openParcel(o,t))}})}chase(t,e){let n=this.littling,i=0,r=()=>{if(!this.busy||!n)return;if(i+=.06,Math.hypot(n.pos.x-t.position.x,n.pos.z-t.position.z)>.48&&i<4.5){setTimeout(r,60);return}n.speed=1.35,n.path=[],n.facing=Math.atan2(t.position.x-n.pos.x,t.position.z-n.pos.z),n.setAction("open"),n.play("open",.42),this.sound.tear(),setTimeout(e,300)};setTimeout(r,80)}openParcel(t,e){let n=this.world,i=this.littling;this.scraps.emit(t.position.clone().setY(t.position.y+.24),10,.9,{scale:1,life:.9});let r=T1();r.position.copy(t.position).setY(t.position.y+.22),n.root.add(r),this.coin=r;let o=B.settle.pop/1e3;Kn(o,c=>{r.position.y=t.position.y+.22+di.backOut(c)*.34,r.rotation.y=c*9,r.scale.setScalar(.5+c*.7)},{ease:c=>c,onDone:()=>{this.sound.coin(),this.onCoins(e.coins,r);let c=r.position.clone();Kn(.55,l=>{let h=di.quadIn(l);r.position.lerpVectors(c,new T(c.x+1.2,c.y+4.2,c.z+2.2),h),r.scale.setScalar(1.2*(1-h*.9)),r.rotation.y+=.4},{onDone:()=>{n.root.remove(r),r.traverse(l=>l.geometry&&l.geometry.dispose())}})}}),i&&(t.scale.setScalar(.68),i.carry(t),i.setAction("carry"),i.goTo(n.anchors.justOutsideDoor.x,n.anchors.justOutsideDoor.z));let a=t.scale.x;Kn(.95,c=>{t.scale.setScalar(a*(1-Math.max(0,(c-.72)/.28)))},{onDone:()=>{i&&i.carrying===t&&i.carry(null),t.removeFromParent()}}),setTimeout(()=>{this.busy=!1,this.parcel=null,this.coin=null,i&&i.setAction("walk")},900)}};var A1=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,R1=`
uniform sampler2D tSrc; uniform float uThreshold; uniform float uKnee;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(tSrc, vUv).rgb;
  float l = max(max(c.r, c.g), c.b);
  float s = clamp((l - uThreshold) / max(uKnee, 0.0001), 0.0, 1.0);
  gl_FragColor = vec4(c * s * s, 1.0);
}`,C1=`
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
void main(){
  vec3 sum = vec3(0.0);
  float w[5];
  w[0]=0.227027; w[1]=0.1945946; w[2]=0.1216216; w[3]=0.054054; w[4]=0.016216;
  sum += texture2D(tSrc, vUv).rgb * w[0];
  for(int i=1;i<5;i++){
    vec2 o = uDir * float(i) * 1.35;
    sum += texture2D(tSrc, vUv + o).rgb * w[i];
    sum += texture2D(tSrc, vUv - o).rgb * w[i];
  }
  gl_FragColor = vec4(sum, 1.0);
}`,P1=`
uniform sampler2D tSrc; varying vec2 vUv;
void main(){ gl_FragColor = vec4(texture2D(tSrc, vUv).rgb, 1.0); }`,L1=`
uniform sampler2D tScene; uniform sampler2D tBloom; uniform sampler2D tBlur;
uniform vec2 uRes;
uniform float uTime, uFocus, uTilt, uBloom, uVignette, uGrain, uExposure, uSat;
varying vec2 vUv;

vec3 aces(vec3 x){
  const float a=2.51, b=0.03, c=2.43, d=0.59, e=0.14;
  return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c){
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(0.41666)) - 0.055, step(0.0031308, c));
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec3 col = texture2D(tScene, vUv).rgb;
  vec3 blur = texture2D(tBlur, vUv).rgb;

  // \u79FB\u8F74\uFF1A\u79BB\u7126\u70B9\u8D8A\u8FDC\u8D8A\u7CCA
  float d = abs(vUv.y - uFocus);
  float amt = smoothstep(0.10, 0.72, d) * uTilt;
  col = mix(col, blur, amt);

  // \u8272\u6563\uFF08\u8FB9\u7F18\u8F7B\u5FAE\uFF09
  float ca = 0.0016 * amt;
  col.r = mix(col.r, texture2D(tScene, vUv + vec2(ca, 0.0)).r, 0.5);
  col.b = mix(col.b, texture2D(tScene, vUv - vec2(ca, 0.0)).b, 0.5);

  // Bloom
  col += texture2D(tBloom, vUv).rgb * uBloom;

  // \u66DD\u5149
  col *= uExposure;

  // \u6697\u89D2
  vec2 q = vUv - 0.5;
  float vig = 1.0 - dot(q, q) * uVignette;
  col *= vig;

  // \u8272\u8C03
  col = aces(col);
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSat);
  col = toSRGB(col);

  // \u5206\u79BB\u8272\u8C03\uFF1A\u6697\u90E8\u504F\u51B7\u3001\u4EAE\u90E8\u504F\u6696\uFF08\u7535\u5F71\u611F\uFF09
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= mix(vec3(0.90, 0.965, 1.09), vec3(1.075, 1.012, 0.925), smoothstep(0.12, 0.88, lum));
  // \u8F7B\u5FAE S \u66F2\u7EBF
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.16);

  // \u9897\u7C92
  float g = hash(vUv * uRes + fract(uTime) * 143.0) - 0.5;
  col += g * uGrain;

  gl_FragColor = vec4(col, 1.0);
}`,Gl=class{constructor(){this.scene=new Xs,this.cam=new Vs(-1,1,1,-1,0,1),this.mesh=new dt(new Pe(2,2),null),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}mat(t){return this.mesh.material=t,this}render(t,e){t.setRenderTarget(e||null),t.render(this.scene,this.cam)}};function Da(s,t){return new xn({vertexShader:A1,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1})}var Ua=class{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.quad=new Gl,this.enabled=!0,this.params={focus:.52,tilt:.4,bloom:.38,vignette:1,grain:.028,exposure:1.02,sat:1.14,threshold:.8,knee:.55},this.mBright=Da(R1,{tSrc:{value:null},uThreshold:{value:.85},uKnee:{value:.6}}),this.mBlur=Da(C1,{tSrc:{value:null},uDir:{value:new Z}}),this.mCopy=Da(P1,{tSrc:{value:null}}),this.mComp=Da(L1,{tScene:{value:null},tBloom:{value:null},tBlur:{value:null},uRes:{value:new Z(1,1)},uTime:{value:0},uFocus:{value:.52},uTilt:{value:.4},uBloom:{value:.38},uVignette:{value:1},uGrain:{value:.028},uExposure:{value:1.02},uSat:{value:1.14}}),this.rt=null,this.setSize(1,1)}makeRT(t,e,n={}){return new In(Math.max(1,t),Math.max(1,e),{type:wi,minFilter:cn,magFilter:cn,depthBuffer:n.depth!==!1,stencilBuffer:!1,samples:n.samples||0,colorSpace:hn})}setSize(t,e){this.w=t,this.h=e;let n=Math.max(1,Math.floor(t/2)),i=Math.max(1,Math.floor(e/2)),r=Math.max(1,Math.floor(t/4)),o=Math.max(1,Math.floor(e/4));this.dispose(),this.sceneRT=this.makeRT(t,e,{samples:this.renderer.capabilities.isWebGL2?4:0}),this.halfA=this.makeRT(n,i,{depth:!1}),this.halfB=this.makeRT(n,i,{depth:!1}),this.quartA=this.makeRT(r,o,{depth:!1}),this.quartB=this.makeRT(r,o,{depth:!1}),this.mComp.uniforms.uRes.value.set(t,e)}dispose(){for(let t of["sceneRT","halfA","halfB","quartA","quartB"])this[t]&&(this[t].dispose(),this[t]=null)}blur(t,e,n,i){let r=t.width,o=t.height;this.mBlur.uniforms.tSrc.value=t.texture,this.mBlur.uniforms.uDir.value.set(i/r,0),this.quad.mat(this.mBlur).render(this.renderer,e),this.mBlur.uniforms.tSrc.value=e.texture,this.mBlur.uniforms.uDir.value.set(0,i/o),this.quad.mat(this.mBlur).render(this.renderer,n)}render(t,e){let n=this.renderer,i=this.params;if(!this.enabled){n.setRenderTarget(null),n.render(this.scene,this.camera);return}n.setRenderTarget(this.sceneRT),n.clear(),n.render(this.scene,this.camera),this.mBright.uniforms.tSrc.value=this.sceneRT.texture,this.mBright.uniforms.uThreshold.value=i.threshold,this.mBright.uniforms.uKnee.value=i.knee,this.quad.mat(this.mBright).render(n,this.halfA),this.blur(this.halfA,this.halfB,this.halfA,1),this.blur(this.halfB,this.halfA,this.halfB,2),this.mCopy.uniforms.tSrc.value=this.sceneRT.texture,this.quad.mat(this.mCopy).render(n,this.quartA),this.blur(this.quartA,this.quartB,this.quartA,1.4),this.blur(this.quartB,this.quartA,this.quartB,2.2);let r=this.mComp.uniforms;r.tScene.value=this.sceneRT.texture,r.tBloom.value=this.halfA.texture,r.tBlur.value=this.quartA.texture,r.uTime.value=e,r.uFocus.value=i.focus,r.uTilt.value=i.tilt,r.uBloom.value=i.bloom,r.uVignette.value=i.vignette,r.uGrain.value=i.grain,r.uExposure.value=i.exposure,r.uSat.value=i.sat,this.quad.mat(this.mComp).render(n,null)}};var Pd=[{id:"farm",name:"\u7530\u5730"},{id:"home",name:"\u5C4B\u91CC"},{id:"animal",name:"\u6D3B\u7269"},{id:"yard",name:"\u9662\u5B50"},{id:"house",name:"\u623F\u5B50"}];function Na(s){let t=B.price,e=s.chickens===0?t.chickenFirst:t.chicken;return[{id:"seedPack",page:"farm",name:"\u79CD\u5B50\u5305",price:t.seedPack,desc:"\u4E09\u9897\u3002\u79CD\u4E0B\u5C31\u4E0D\u7528\u7BA1\u3002",repeat:!0,max:8},{id:"plot",page:"farm",name:"\u5F00\u4E00\u5757\u5730",price:t.plot,desc:`\u73B0\u5728\u662F ${s.plots.length} / ${B.farm.plotsMax} \u5757`,repeat:!0,max:B.farm.plotsMax,owned:s.plots.length>=B.farm.plotsMax},{id:"can",page:"farm",name:"\u6C34\u58F6",price:t.can,desc:"\u6D47\u6C34\u5FEB\u4E00\u70B9\u3002\u53EA\u662F\u597D\u770B\u3002",once:!0},{id:"axe",page:"farm",name:"\u67F4\u5200",price:t.axe,desc:"\u4E00\u68F5\u6811\u780D\u4E24\u6839\u67F4\u3002",once:!0},{id:"wood",page:"home",name:"\u4E00\u6839\u67F4",price:t.wood,desc:`\u4F60\u73B0\u5728\u6709 ${s.wood} \u6839\u3002`,repeat:!0,max:99},{id:"clock",page:"home",name:"\u4E00\u53EA\u6302\u949F",price:22,desc:"\u5899\u4E0A\u5C31\u6709\u65F6\u95F4\u7684\u75D5\u8FF9\u4E86\u3002",once:!0},{id:"pot",page:"home",name:"\u4E00\u53E3\u9505",price:16,desc:"\u540A\u5728\u7089\u706B\u4E0A\u9762\u3002",once:!0},{id:"chicken",page:"animal",name:"\u4E00\u53EA\u9E21",price:e,desc:s.chickens===0?"\u9E21\u820D\u4F1A\u4E00\u8D77\u51FA\u73B0\u3002\u4E24\u5929\u4E00\u4E2A\u86CB\u3002":"\u518D\u6DFB\u4E00\u53EA\u3002",repeat:!0,max:3,owned:s.chickens>=3},{id:"sheep",page:"animal",name:"\u4E00\u53EA\u7F8A",price:t.sheep,desc:"\u4E09\u5929\u526A\u4E00\u6B21\u6BDB\u3002",repeat:!0,max:2,owned:s.sheep>=2},{id:"bench",page:"yard",name:"\u957F\u6905",price:t.bench,desc:"\u4ED6\u4F1A\u5750\u4E0A\u53BB\u3002",once:!0},{id:"well",page:"yard",name:"\u4E00\u53E3\u6C34\u4E95",price:40,desc:"\u77F3\u780C\u7684\uFF0C\u6709\u6C34\u3002",once:!0},{id:"clothesline",page:"yard",name:"\u667E\u8863\u7EF3",price:18,desc:"\u6302\u7740\u4E09\u4EF6\u8863\u670D\u3002",once:!0},{id:"swing",page:"yard",name:"\u79CB\u5343",price:35,desc:"\u4F1A\u81EA\u5DF1\u8F7B\u8F7B\u6446\u3002",once:!0},{id:"lights",page:"yard",name:"\u4E00\u4E32\u706F",price:28,desc:"\u591C\u91CC\u4EAE\u8D77\u6765\u3002",once:!0},{id:"flowerbed",page:"yard",name:"\u82B1\u5703",price:14,desc:"\u77F3\u5934\u56F4\u7684\u4E00\u5C0F\u5708\u82B1\u3002",once:!0},{id:"birdbath",page:"yard",name:"\u9E1F\u6D74\u76C6",price:22,desc:"\u7ED9\u9E1F\u7559\u7684\u6C34\u3002",once:!0},{id:"stonepath",page:"yard",name:"\u94FA\u4E00\u6761\u77F3\u5F84",price:16,desc:"\u95E8\u53E3\u90A3\u6761\u8DEF\u94FA\u4E0A\u77F3\u5B50\u3002",once:!0},{id:"fence",page:"yard",name:"\u6805\u680F",price:t.fence,desc:"\u9662\u5B50\u6709\u8FB9\u754C\u4E86\u3002",once:!0},{id:"lamp",page:"yard",name:"\u8DEF\u706F",price:t.lamp,desc:"\u591C\u91CC\u6709\u5149\u3002",once:!0},{id:"windmill",page:"yard",name:"\u98CE\u8F66",price:t.windmill,desc:"\u4F1A\u8F6C\u3002\u7EAF\u597D\u770B\u3002",once:!0},{id:"bookshelf",page:"house",name:"\u4E66\u67B6",price:26,desc:"\u9760\u5728\u540E\u5899\u3002",once:!0},{id:"rug",page:"house",name:"\u4E00\u5F20\u5730\u6BEF",price:12,desc:"\u5730\u4E0A\u5C31\u4E0D\u90A3\u4E48\u7A7A\u4E86\u3002",once:!0},{id:"house2",page:"house",name:"\u52A0\u4E00\u95F4\u53A8\u623F",price:t.house2,desc:"\u4E2D\u5348\u5C4B\u9876\u5F00\u59CB\u5192\u70DF\u3002",once:!0,needLevel:1},{id:"house3",page:"house",name:"\u52A0\u4E00\u95F4\u9601\u697C",price:t.house3,desc:"\u58C1\u7089\u5E38\u71C3\u3002\u51AC\u5929\u4E0D\u6015\u51B7\u3002",once:!0,needLevel:2}]}var Ha=class{constructor(t){this.save=t}canAfford(t){let e=Na(this.save).find(n=>n.id===t);return!e||e.owned?!1:this.save.coins>=e.price}buy(t){let e=Na(this.save).find(i=>i.id===t);if(!e)return{ok:!1,reason:"nope"};if(e.owned)return{ok:!1,reason:"owned"};if(e.needLevel&&this.save.houseLevel<e.needLevel)return{ok:!1,reason:"level"};if(this.save.coins<e.price)return{ok:!1,reason:"poor"};this.save.coins-=e.price;let n=this.save;switch(t){case"seedPack":n.seeds+=3;break;case"plot":n.plots.length<B.farm.plotsMax&&n.plots.push({plantedAt:null,stage:0});break;case"can":n.owned.push("can");break;case"axe":n.owned.push("axe");break;case"wood":n.wood+=1;break;case"chicken":n.chickens+=1;break;case"sheep":n.sheep+=1;break;case"bench":case"fence":case"lamp":case"windmill":case"well":case"clothesline":case"swing":case"lights":case"flowerbed":case"birdbath":case"stonepath":case"bookshelf":case"rug":case"clock":case"pot":n.owned.push(t);break;case"house2":n.houseLevel=2;break;case"house3":n.houseLevel=3,n.pillars.warmth=Math.min(100,n.pillars.warmth+20);break}return{ok:!0,item:e}}earn(t){this.save.coins+=t}spend(t){return this.save.coins<t?!1:(this.save.coins-=t,!0)}};var Ld={seed:'<path d="M12 21c0-5 2-8 7-10-1 6-3 8-7 10z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 21C7 18 5 14 6 8c4 2 6 5 6 13z" stroke="currentColor" stroke-width="1.3" fill="none"/>',land:'<path d="M3 17h18M6 17V9m4 8V9m4 8V9m4 8V9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',tool:'<path d="M14.5 5.5l4 4-9 9-4-4 9-9z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M13 7l4 4" stroke="currentColor" stroke-width="1.3"/>',wood:'<path d="M4 14l7-7 9 9-7 7-9-9z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M8 14l4-4" stroke="currentColor" stroke-width="1.2"/>',chicken:'<path d="M8 17a4 4 0 114-4c0 3-1.5 5-4 5z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 9l1-3M15 8l2-2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',sheep:'<path d="M6 13a3 3 0 013-3 3 3 0 015 0 3 3 0 013 3v2a3 3 0 01-3 3H9a3 3 0 01-3-3v-2z" stroke="currentColor" stroke-width="1.3" fill="none"/><circle cx="9" cy="9" r="1" fill="currentColor"/>',bench:'<path d="M4 13h16M6 13v6M18 13v6M6 9h12v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/>',fence:'<path d="M4 20V9l3-4 3 4v11M14 20V9l3-4 3 4v11" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M3 12h18" stroke="currentColor" stroke-width="1.2"/>',lamp:'<path d="M12 3v3M9 6h6M8 9h8l-1 8H9L8 9z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 17v3" stroke="currentColor" stroke-width="1.3"/>',windmill:'<path d="M12 12l6-6M12 12l-6-6M12 12l-4 7M12 12l8-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',house:'<path d="M4 20V11l8-6 8 6v9" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M10 20v-5h4v5" stroke="currentColor" stroke-width="1.3"/>',well:'<ellipse cx="12" cy="9" rx="5" ry="2.2" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M7 9v6.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V9" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 3v4" stroke="currentColor" stroke-width="1.3"/>',cloth:'<path d="M9 5l3 2 3-2 3 3-2 2v9H8v-9L6 8l3-3z" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linejoin="round"/>',swing:'<path d="M12 3v7" stroke="currentColor" stroke-width="1.3"/><path d="M7 10h10M8 10l1 6M16 10l-1 6" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M8 16h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',lights:'<path d="M4 7c4 3 12 3 16 0" stroke="currentColor" stroke-width="1.2" fill="none"/><circle cx="8" cy="9.6" r="1.3" fill="currentColor"/><circle cx="12" cy="10.4" r="1.3" fill="currentColor"/><circle cx="16" cy="9.6" r="1.3" fill="currentColor"/>',flower:'<circle cx="12" cy="9" r="2.2" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 11.5V19M12 15.5l3-2M12 16.5l-3-2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',bird:'<path d="M5 14c3 0 5-2 6-4 1 3 3 4 5 4l3-2-1 5c-4 2-9 1-11-1l-2-2z" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linejoin="round"/>',stones:'<ellipse cx="8" cy="15" rx="3" ry="1.8" stroke="currentColor" stroke-width="1.2" fill="none"/><ellipse cx="15" cy="10" rx="2.6" ry="1.6" stroke="currentColor" stroke-width="1.2" fill="none"/>',book:'<path d="M5 5h6v14H5zM13 5h6v14h-6z" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M8 9h1M16 9h1" stroke="currentColor" stroke-width="1.2"/>',rug:'<rect x="4" y="8" width="16" height="9" rx="1.5" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M8 8v9M12 8v9M16 8v9" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>',clock:'<circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M12 8v4.5l3 1.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',pot:'<path d="M6 10h12l-1.4 7.5H7.4L6 10z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M9 10V7.5A3 3 0 0112 5a3 3 0 013 2.5V10" stroke="currentColor" stroke-width="1.2" fill="none"/>'},I1={seedPack:"seed",plot:"land",can:"tool",axe:"tool",wood:"wood",chicken:"chicken",sheep:"sheep",bench:"bench",fence:"fence",lamp:"lamp",windmill:"windmill",house2:"house",house3:"house",well:"well",clothesline:"cloth",swing:"swing",lights:"lights",flowerbed:"flower",birdbath:"bird",stonepath:"stones",bookshelf:"book",rug:"rug"};var Oa=class{constructor(t){this.s=t,this.$=e=>document.getElementById(e),this.drawerOpen=!1,this.shopOpen=!1,this.shopPage="farm",this.weight="small",this.bind(),this.renderAll()}bind(){let t=this.$;t("tasksbtn").onclick=()=>this.toggleDrawer(),t("closedrawer").onclick=()=>this.toggleDrawer(!1),t("addbtn").onclick=()=>this.addTask(),t("newtask").addEventListener("keydown",e=>{e.key==="Enter"&&this.addTask()}),document.querySelectorAll("#weights .wbtn").forEach(e=>{e.onclick=()=>{document.querySelectorAll("#weights .wbtn").forEach(n=>n.classList.remove("on")),e.classList.add("on"),this.weight=e.dataset.w}}),t("shopbtn").onclick=()=>this.openShop(),t("closeshop").onclick=()=>this.closeShop(),t("shop").addEventListener("click",e=>{e.target.id==="shop"&&this.closeShop()}),t("quest").querySelector(".q-box").onclick=()=>this.s.callbacks.onQuestCheck?.(),t("peekbtn").onclick=()=>{this.s.callbacks.onPeek?.(),this.$("peekbtn").classList.toggle("on",!!this.s.callbacks.isPeek?.())},t("mutebtn").onclick=()=>{let e=!this.s.save.muted;this.s.save.muted=e,this.s.sound.setMuted(e),this.$("muteWave").style.opacity=e?"0.15":"1",this.s.callbacks.onPersist?.()},t("muteWave").style.opacity=this.s.save.muted?"0.15":"1"}toggleDrawer(t){this.drawerOpen=t===void 0?!this.drawerOpen:t,this.$("drawer").classList.toggle("open",this.drawerOpen),this.drawerOpen&&setTimeout(()=>this.$("newtask").focus(),120)}addTask(){let t=this.$("newtask"),e=t.value.trim();e&&(this.s.save.tasks.push({id:"t"+Date.now()+Math.floor(Math.random()*999),title:e.slice(0,40),weight:this.weight,done:!1,doneAt:null,createdAt:Date.now(),repeat:"none"}),t.value="",this.s.sound.check?.(),this.renderTasks(),this.s.callbacks.onChange?.())}async toggleTask(t){let e=this.s.save.tasks.find(i=>i.id===t);if(!e)return;if(e.done){e.done=!1,e.doneAt=null,this.renderTasks(),this.s.callbacks.onChange?.();return}let n=document.querySelector(`[data-task="${t}"] .checkbox`);n&&n.animate([{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:220,easing:"cubic-bezier(.2,1.4,.4,1)"}),e.done=!0,e.doneAt=Date.now(),this.renderTasks(),this.s.callbacks.onCheck?.(e)}renderTasks(){let t=this.$("tasklist"),e=this.s.save,n=e.dailyQuest,i=e.tasks,r=i.filter(x=>!x.done),o=i.filter(x=>x.done),a=[...r,...o],c={small:1,normal:3,big:8},l=`
      <div class="task quest ${n.done?"done":""}" data-quest="1">
        <div class="checkbox">
          <svg viewBox="0 0 12 12" fill="none"><path d="M2 6.4l2.6 2.6L10 3.4" stroke="#e0b878" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="txt"><span class="tag">\u59D4\u6258</span>${Id(n.text)}</div>
        <div class="w">+3</div>
      </div>`,h=a.map(x=>`
        <div class="task ${x.done?"done":""}" data-task="${x.id}">
          <div class="checkbox">
            <svg viewBox="0 0 12 12" fill="none"><path d="M2 6.4l2.6 2.6L10 3.4" stroke="#e0b878" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <div class="txt">${Id(x.title)}</div>
          <div class="w gain">+${c[x.weight]||1}</div>
        </div>`).join(""),u=a.length?"":'<div id="empty">\u8FD8\u6CA1\u6709\u522B\u7684\u4E8B\u3002<br>\u6162\u6162\u6765\u3002</div>';t.innerHTML=l+u+h,t.querySelector("[data-quest]").onclick=()=>{n.done?this.toast("\u4ECA\u5929\u7684\u59D4\u6258\u505A\u8FC7\u4E86\u3002"):this.s.callbacks.onQuestCheck?.()},t.querySelectorAll("[data-task]").forEach(x=>{x.onclick=()=>this.toggleTask(x.dataset.task)});let d=this.$("taskfoot");d&&(d.innerHTML=`<span>\u4ECA\u5929 <b>${r.length}</b> \u4EF6\u6CA1\u505A \xB7 <b>${o.length}</b> \u4EF6\u505A\u5B8C</span>
        <span>\u5171\u6512\u4E0B <b>${e.coins}</b> \u5E01</span>`);let m=r.length;this.$("taskcount").textContent=m===0?i.length||n.done?"\u90FD\u505A\u5B8C\u4E86":"\u8FD8\u6CA1\u6709\u4E8B\u60C5":`${m} \u4EF6\u4E8B`;let p=this.$("tasksbtn");p&&p.classList.toggle("alert",m>0||!n.done),this.renderRingArc()}setWeather(t,e){let n=this.$("weatherchip");if(n){if(!t){n.style.display="none";return}n.style.display="flex",this.$("wtext").textContent=t,n.querySelector("#wtext").style.color=e==="rain"?"#9fc2dd":e==="snow"?"#dfeaf2":e==="overcast"?"#b3ada2":"#e8d3a8"}}renderCoins(t){if(this.$("coins").textContent=this.s.save.coins,t){let e=this.$("coinpill");e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}renderHeart(){let t=this.s.mood.compute(),e=this.$("heartfill");e&&(e.style.width=Math.max(3,t)+"%",e.style.background=t>B.mood.high?"linear-gradient(90deg,#d98a86,#f0bda8)":t<B.mood.low?"linear-gradient(90deg,#7d6f7a,#a3909c)":"linear-gradient(90deg,#c98372,#e8b3a0)");let n=this.$("heartchip")&&this.$("heartchip").querySelector("svg path");n&&(n.style.fill=t>B.mood.high?"#e8a08e":t<B.mood.low?"#8d7d86":"#d98a86")}renderRingArc(){let t=this.$("ringarc");if(!t)return;let e=this.s.save.tasks,n=this.s.save.dailyQuest,i=e.length+1,r=e.filter(c=>c.done).length+(n.done?1:0),o=i?r/i:0,a=2*Math.PI*16;t.setAttribute("stroke-dasharray",a.toFixed(1)),t.setAttribute("stroke-dashoffset",(a*(1-o)).toFixed(1))}renderQuest(){let t=this.s.save.dailyQuest;this.$("questtext").textContent=t.text,this.$("quest").classList.toggle("done",!!t.done),this.$("quest").classList.toggle("show",!t.done||!0)}renderAll(){this.renderTasks(),this.renderCoins(!1),this.renderHeart(),this.renderQuest()}openShop(t){this.shopOpen=!0,this.shopPage=t||this.shopPage,this.$("shop").classList.add("open"),this.renderShop(),this.s.sound.check?.()}closeShop(){this.shopOpen=!1,this.$("shop").classList.remove("open"),this.s.callbacks.onPersist?.()}renderShop(){let t=this.$("shoptabs");t.innerHTML=Pd.map(i=>`<button data-p="${i.id}" class="${i.id===this.shopPage?"on":""}">${i.name}</button>`).join(""),t.querySelectorAll("button").forEach(i=>{i.onclick=()=>{this.shopPage=i.dataset.p,this.renderShop()}});let e=Na(this.s.save).filter(i=>i.page===this.shopPage),n=this.$("shopitems");n.innerHTML=e.map(i=>{let r=this.s.save.coins<i.price,o=i.owned;return`<div class="item ${o?"locked":""}" data-id="${i.id}">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" style="color:#e0b878">${Ld[I1[i.id]]||Ld.tool}</svg></div>
        <div class="meta">
          <div class="nm">${i.name}</div>
          <div class="ds">${i.desc||""}</div>
        </div>
        <div class="pr ${o?"own":r?"poor":""}">${o?"\u5DF2\u6709":i.price+" \u5E01"}</div>
      </div>`}).join("")||'<div id="empty">\u8FD9\u4E00\u9875\u6682\u65F6\u6CA1\u4EC0\u4E48\u3002</div>',n.querySelectorAll(".item").forEach(i=>{i.onclick=()=>{i.classList.contains("locked")||this.s.callbacks.onBuy?.(i.dataset.id)}})}RING_ICON={plant:"\u79CD",water:"\u6D47",harvest:"\u6536",chop:"\u780D",fire:"\u706B",eat:"\u5403",sleep:"\u7761",parcel:"\u62C6",pat:"\u6478",wake:"\u9192"};showRing(t){let e=this.$("ring");if(!e)return;if(!t){e.classList.remove("show"),this._ringOpen=!1;return}e.innerHTML="";let n=t.length,i=84;t.forEach((r,o)=>{let a=-Math.PI/2+o/n*Math.PI*2,c=document.createElement("button");c.dataset.act=r.id,c.style.left=Math.cos(a)*i+"px",c.style.top=Math.sin(a)*i+"px",c.innerHTML=`<span class="ic">${this.RING_ICON[r.id]||"\xB7"}</span><span class="nm">${r.label}</span>`,c.disabled=!r.enabled,r.reason&&(c.title=r.reason),c.onclick=l=>{l.stopPropagation(),c.disabled||this.s.callbacks.onCommand?.(r.id)},e.appendChild(c)}),e.classList.add("show"),this._ringOpen=!0}get ringOpen(){return!!this._ringOpen}updateRingPos(t,e){let n=this.$("ring");n&&(n.style.transform=`translate(${t}px, ${e}px)`)}toast(t,e=1900){let n=this.$("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),e)}};function Id(s){return String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var Fa=class{constructor(t=!1){this.muted=t,this.ctx=null,this.ready=!1,this.rainLevel=0,this.fireLevel=0}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*3,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;this.noiseBuf=n,this.rainSrc=this.ctx.createBufferSource(),this.rainSrc.buffer=n,this.rainSrc.loop=!0,this.rainBP=this.ctx.createBiquadFilter(),this.rainBP.type="bandpass",this.rainBP.frequency.value=1400,this.rainBP.Q.value=.55,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainSrc.connect(this.rainBP).connect(this.rainGain).connect(this.master),this.rainSrc.start(),this.fireSrc=this.ctx.createBufferSource(),this.fireSrc.buffer=n,this.fireSrc.loop=!0,this.fireLP=this.ctx.createBiquadFilter(),this.fireLP.type="lowpass",this.fireLP.frequency.value=420,this.fireGain=this.ctx.createGain(),this.fireGain.gain.value=0,this.fireSrc.connect(this.fireLP).connect(this.fireGain).connect(this.master),this.fireSrc.start(),this.ready=!0}resume(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.55)}update(t,e,n){if(!this.ready)return;let i=e.weather==="rain"?.2:e.weather==="snow"?.03:0;this.rainLevel+=(i-this.rainLevel)*Math.min(1,t*.8),this.rainGain.gain.value=this.rainLevel;let r=n?.07:0;this.fireLevel+=(r-this.fireLevel)*Math.min(1,t*1.2),this.fireGain.gain.value=this.fireLevel}blip(t=520,e=.09,n="sine",i=.22,r=0){if(!this.ready||this.muted)return;let o=this.ctx.currentTime,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(t,o),r&&a.frequency.exponentialRampToValueAtTime(Math.max(40,t*r),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(8e-4,o+e),a.connect(c).connect(this.master),a.start(o),a.stop(o+e+.02)}noiseBurst(t=.16,e=900,n=1.2,i=.22,r="bandpass"){if(!this.ready||this.muted)return;let o=this.ctx.currentTime,a=this.ctx.createBufferSource();a.buffer=this.noiseBuf,a.playbackRate.value=1.6;let c=this.ctx.createBiquadFilter();c.type=r,c.frequency.value=e,c.Q.value=n;let l=this.ctx.createGain();l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(8e-4,o+t),a.connect(c).connect(l).connect(this.master),a.start(o,Math.random()*1.5,t+.05)}check(){this.blip(660,.07,"sine",.16,1.5),setTimeout(()=>this.blip(990,.06,"sine",.1),60)}drop(){this.blip(120,.18,"sine",.3,.5),this.noiseBurst(.09,320,.8,.16,"lowpass")}tear(){this.noiseBurst(.22,2400,.9,.14)}coin(){this.blip(1180,.1,"triangle",.14),setTimeout(()=>this.blip(1560,.12,"triangle",.12),70)}pat(){this.blip(392,.24,"sine",.13,1.02),setTimeout(()=>this.blip(523,.28,"sine",.1),100)}hum(){if(!this.ready||this.muted)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),i=this.ctx.createOscillator(),r=this.ctx.createGain();e.type="triangle",e.frequency.value=196,i.frequency.value=5.2,r.gain.value=4,i.connect(r).connect(e.frequency),n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(.06,t+.1),n.gain.exponentialRampToValueAtTime(8e-4,t+1.2),e.connect(n).connect(this.master),e.start(t),i.start(t),e.stop(t+1.3),i.stop(t+1.3)}chirp(){if(!this.ready||this.muted)return;let t=2200+Math.random()*1200;this.blip(t,.06,"sine",.05,1.4),setTimeout(()=>this.blip(t*1.2,.05,"sine",.04,.8),80),setTimeout(()=>this.blip(t*1.05,.06,"sine",.035,1.3),150)}build(){this.blip(320,.4,"triangle",.12,1.6),this.noiseBurst(.5,1600,.7,.1)}fire(){this.noiseBurst(.7,700,.6,.12,"lowpass"),this.blip(90,.6,"sine",.1,1.4)}};var Vl="nothing-today.save.v3";function za(){return{version:3,coins:0,completedCount:0,heart:70,pillars:{satiety:72,warmth:66,activity:58},houseLevel:1,plots:[{plantedAt:null,stage:0,water:0,wetUntil:0}],chickens:0,sheep:0,wood:0,eggs:0,wool:0,food:0,seeds:0,owned:[],fireLit:!1,treePlanted:!1,lastOpen:Date.now(),lastMoodDay:new Date().toDateString(),lastPatDay:"",dust:0,muted:!1,tasks:[],dailyQuest:{date:"",text:"\u6574\u7406\u684C\u9762",done:!1},stats:{pats:0,parcels:0,daysPlayed:1}}}function Dd(){try{let s=localStorage.getItem(Vl);if(!s)return za();let t=JSON.parse(s),e=za(),n={...e,...t};n.pillars={...e.pillars,...t.pillars||{}},n.stats={...e.stats,...t.stats||{}},(!Array.isArray(n.plots)||!n.plots.length)&&(n.plots=e.plots);for(let i of n.plots)i.water===void 0&&(i.water=0),i.wetUntil===void 0&&(i.wetUntil=0);return Array.isArray(n.owned)||(n.owned=[]),Array.isArray(n.tasks)||(n.tasks=[]),n}catch(s){return console.warn("[save] \u8BFB\u53D6\u5931\u8D25\uFF0C\u4F7F\u7528\u9ED8\u8BA4",s),za()}}var ka=null;function sn(s){try{s.lastOpen=Date.now(),localStorage.setItem(Vl,JSON.stringify(s))}catch{}}function er(s){ka&&clearTimeout(ka),ka=setTimeout(()=>{ka=null,sn(s)},240)}function Ud(){try{localStorage.removeItem(Vl)}catch{}return za()}function Nd(s,t){let e=new Date(s).setHours(0,0,0,0),n=new Date(t).setHours(0,0,0,0);return Math.round((n-e)/864e5)}var Ba=class{constructor(t,e){this.save=t,this.time=e}pillars(){let t=this.save.pillars;return{satiety:Gt(t.satiety,0,100),warmth:Gt(t.warmth,0,100),activity:Gt(t.activity,0,100)}}compute(){let t=this.pillars();return Gt(t.satiety*.34+t.warmth*.34+t.activity*.32,0,100)}dayDecay(t,e,n){let i=t.pillars,r=e.season==="winter",o=e.seasonWeight("winter"),a=t.houseLevel>=3,c=t.owned.includes("lamp"),l=t.plots.filter(h=>h.plantedAt).length*6+t.chickens*8+t.sheep*8+(t.owned.includes("bench")?8:0);for(let h=0;h<n;h++){i.satiety-=13,i.activity-=10-l*.42;let u=o>.5?24:15;t.fireLit&&(u=0),a&&(u*=.35),c&&(u-=3),i.warmth-=u,i.satiety=Gt(i.satiety,0,100),i.warmth=Gt(i.warmth,0,100),i.activity=Gt(i.activity,0,100)}t.fireLit=!1}tick(){let t=this.save,e=new Date().toDateString();if(t.lastMoodDay===e)return 0;let n=Math.max(1,Nd(t.lastMoodDay,e)),i=Math.min(n,30);return this.dayDecay(t,this.time,i),t.lastMoodDay=e,t.stats.daysPlayed+=i,i}add(t,e){let n=this.save.pillars;n[t]!==void 0&&(n[t]=Gt(n[t]+e,0,100))}pat(){let t=new Date().toDateString();return this.save.lastPatDay===t?!1:(this.save.lastPatDay=t,this.save.stats.pats++,this.add("satiety",3),this.add("warmth",5),this.add("activity",7),!0)}bigTask(){this.add("activity",8),this.add("warmth",4)}eat(t){t==="crop"?this.add("satiety",22):this.add("satiety",12)}lightFire(){this.save.fireLit=!0,this.add("warmth",45)}};var Hd="nothing-today.weather.v2";function D1(s,t,e){return s===0||s===1?"clear":s===2?e>65?"overcast":"clear":s===3||s===45||s===48?"overcast":s>=51&&s<=57?"rain":s===61||s===63||s===65||s===66||s===67?t<=1?"snow":"rain":s>=71&&s<=77?"snow":s>=80&&s<=82?t<=1?"snow":"rain":s===85||s===86?"snow":s>=95?"rain":e>60?"overcast":"clear"}function Wl(){try{let s=JSON.parse(localStorage.getItem(Hd));if(s&&Date.now()-s.t<9e5)return s}catch{}return null}async function Od(s=!1){if(!s){let e=Wl();if(e)return e}let t=`https://api.open-meteo.com/v1/forecast?latitude=${34.1555}&longitude=${108.9425}&current=temperature_2m,weather_code,cloud_cover,is_day,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FShanghai`;try{let e=new AbortController,n=setTimeout(()=>e.abort(),6e3),i=await fetch(t,{signal:e.signal,cache:"no-store"});if(clearTimeout(n),!i.ok)return null;let o=(await i.json()).current||{},a={t:Date.now(),temp:typeof o.temperature_2m=="number"?Math.round(o.temperature_2m*10)/10:null,code:o.weather_code??0,cloud:o.cloud_cover??0,humidity:o.relative_humidity_2m??null,wind:o.wind_speed_10m??null,isDay:o.is_day===1};a.kind=D1(a.code,a.temp??10,a.cloud);try{localStorage.setItem(Hd,JSON.stringify(a))}catch{}return a}catch{return null}}var U1={clear:"\u6674",overcast:"\u9634",rain:"\u96E8",snow:"\u96EA"};function Fd(s){return!s||s.temp===null?"":`${U1[s.kind]||""} ${Math.round(s.temp)}\xB0`}var Xd="v5 \xB7 2026-11-24 \xB7 \u5C0F\u5973\u5B69/\u5F39\u7C27\u9AA8/\u5934\u9876\u6247\u73AF/\u5546\u5E97\u62BD\u5C49";console.log("%c\u4ECA\u65E5\u65E0\u4E8B "+Xd,"color:#e0b878");var _e=new URLSearchParams(location.search),N1=_e.get("demo")==="1",pe={dist:_e.get("dist")?parseFloat(_e.get("dist")):null,yaw:_e.get("yaw")?parseFloat(_e.get("yaw")):null,pitch:_e.get("pitch")?parseFloat(_e.get("pitch")):null,tx:_e.get("tx")?parseFloat(_e.get("tx")):null,tz:_e.get("tz")?parseFloat(_e.get("tz")):null,hour:_e.get("hour")?parseFloat(_e.get("hour")):null,season:_e.get("season")||null,weather:_e.get("weather")||null,hide:(_e.get("hide")||"").split(",").filter(Boolean),sun:_e.get("sun")?parseFloat(_e.get("sun")):null,hemi:_e.get("hemi")?parseFloat(_e.get("hemi")):null,exp:_e.get("exp")?parseFloat(_e.get("exp")):null,sat:_e.get("sat")?parseFloat(_e.get("sat")):null,bloom:_e.get("bloom")?parseFloat(_e.get("bloom")):null,hud:_e.get("hud")!=="0"},H1=document.getElementById("stage"),ve=new Cr({antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});ve.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ve.setSize(window.innerWidth,window.innerHeight);ve.toneMapping=ii;ve.outputColorSpace=de;ve.shadowMap.enabled=!0;ve.shadowMap.type=Ml;ve.shadowMap.autoUpdate=!0;H1.appendChild(ve.domElement);var eo=new Xs,un=new ln(B.camera.fov,window.innerWidth/window.innerHeight,.5,220),kt={yaw:-.16,pitch:Js.degToRad(B.camera.pitch),dist:B.camera.zoom[1]-2,targetDist:B.camera.dist,target:new T(0,B.camera.targetY,-.2),yawBase:-.16,drift:0};un.position.set(0,20,30);var j=Dd(),Ie=new Fa(j.muted),Yt=new _a,kd=Wl();kd&&(Yt.realWeather=kd,Yt.update());async function qd(s){!Yt.realWeather&&st&&st.setWeather("\u2014","clear");try{let t=await Od(s);t?(Yt.realWeather=t,Yt.update(),st&&st.setWeather(Fd(t),t.kind)):st&&st.setWeather("\u2014","clear")}catch{st&&st.setWeather("\u2014","clear")}}var Ot=new wa(eo,Yt,ve),$e=new ba(Ot),Wa=new Sa(Ot),bn=new Ta(Ot),Xa=new Aa(Ot),Ge=new Ca(Ot,$e),Yd=new Pa(eo,Ot,Yt),An=new Ba(j,Yt),ds=new Ha(j),Ai=new Ua(ve,eo,un);function $d(){let s=$e.windowWorld();Ot.windowLight.position.set(s.x,s.y+.1,s.z+.4),Ot.fireLight.position.set($e.group.position.x+.2,.72,$e.group.position.z-.95)}$d();$e.fireLit=j.fireLit;$e.setLevel(j.houseLevel);Wa.refresh(j.owned);Xa.refresh(j.chickens,j.sheep);var Qn=new Ia({world:Ot,littling:Ge,cabin:$e,sound:Ie,onCoins:s=>{ds.earn(s),Ie.coin(),st.renderCoins(!0),st.renderHeart(),er(j)}}),st=null;st=new Oa({save:j,economy:ds,mood:An,sound:Ie,callbacks:{onChange:()=>er(j),onPersist:()=>sn(j),onCheck:s=>V1(s),onBuy:s=>X1(s),onQuestCheck:()=>W1()}});qd(!1);setInterval(()=>qd(!0),900*1e3);var zd=new fa,Zl=new Z,to=!1,Qr=0,nr=null,Zd=0,ir={x:0,y:0},Wi=new T;function O1(s,t){let e=$e.doorWorld();if(Wi.copy(e).project(un),Wi.z>1)return!1;let n=(Wi.x*.5+.5)*window.innerWidth,i=(-Wi.y*.5+.5)*window.innerHeight,o=(e.clone().add(new T(.6,0,0)).project(un).x*.5+.5)*window.innerWidth,a=Math.max(16,Math.abs(o-n)*1.05);return Math.hypot(s-n,t-i)<a*1.25}var F1=!1;function Jd(s){Zl.x=s.clientX/window.innerWidth*2-1,Zl.y=-(s.clientY/window.innerHeight)*2+1}ve.domElement.addEventListener("pointerdown",s=>{Ie.resume(),to=!0,Qr=0,nr={x:s.clientX,y:s.clientY},Zd=performance.now(),kt.drift=0,ve.domElement.setPointerCapture(s.pointerId)});ve.domElement.addEventListener("pointermove",s=>{if(Jd(s),to&&nr){let t=s.clientX-nr.x,e=s.clientY-nr.y;Qr=Math.max(Qr,Math.hypot(t,e)),Qr>4&&(kt.yaw-=t*.0042,kt.pitch=Gt(kt.pitch+e*.0032,.16,1.3),nr={x:s.clientX,y:s.clientY})}else F1=!0});window.addEventListener("pointerup",s=>{if(!to)return;to=!1;let t=performance.now()-Zd;Qr<6&&t<420&&(Jd(s),ir.x=s.clientX,ir.y=s.clientY,z1()),nr=null});ve.domElement.addEventListener("wheel",s=>{s.preventDefault();let t=B.camera.zoom;kt.targetDist=Gt(kt.targetDist+s.deltaY*.014,t[0],t[1])},{passive:!1});var jr=null;ve.domElement.addEventListener("touchstart",s=>{s.touches.length===2&&(jr=Math.hypot(s.touches[0].clientX-s.touches[1].clientX,s.touches[0].clientY-s.touches[1].clientY))},{passive:!0});ve.domElement.addEventListener("touchmove",s=>{if(s.touches.length===2&&jr){let t=Math.hypot(s.touches[0].clientX-s.touches[1].clientX,s.touches[0].clientY-s.touches[1].clientY),e=B.camera.zoom;kt.targetDist=Gt(kt.targetDist-(t-jr)*.06,e[0],e[1]),jr=t}},{passive:!0});ve.domElement.addEventListener("touchend",()=>{jr=null},{passive:!0});function k1(){let s=[];Ge.pickProxy&&s.push({obj:Ge.pickProxy,type:"littling"}),s.push({obj:Ge.body,type:"littling"}),bn.bedMesh&&s.push({obj:bn.bedMesh,type:"plot"});let t=Ot.root.getObjectByName("ground");return t&&s.push({obj:t,type:"ground"}),s}function z1(){zd.setFromCamera(Zl,un);let s=k1(),t=null,e=1/0;for(let n of s){let i=zd.intersectObject(n.obj,!0);i.length&&i[0].distance<e&&(e=i[0].distance,t={...n,point:i[0].point})}if(!t||t.type!=="littling"){let n=Ge.pos.clone();if(n.y+=.45,n.project(un),n.z<1){let i=(n.x*.5+.5)*window.innerWidth,r=(-n.y*.5+.5)*window.innerHeight;Math.hypot(ir.x-i,ir.y-r)<30&&(t={type:"littling"})}}if(t&&t.type==="littling"){st.actionsOpen?st.showRing(null):st.showRing(Jl());return}if(O1(ir.x,ir.y)){st.showRing(null),sr(!fi);return}st.showRing(null),t&&(t.type==="plot"?G1():t.type)}function B1(){if(Ge.hidden){st.toast("\u4ED6\u7761\u7740\u4E86\u3002");return}if(!An.pat()){st.toast("\u4ECA\u5929\u6478\u8FC7\u4E86\u3002");return}Ge.showHeart(),Ge.play("lookUp",1.1,{onDone:()=>{}}),Ge.override.until=performance.now()+900,Ie.pat(),An.compute()>70&&setTimeout(()=>Ie.hum(),500),st.renderHeart(),er(j)}function G1(){if(j.seeds>0){let s=j.plots.find(t=>!t.plantedAt);if(!s){st.toast("\u5730\u90FD\u79CD\u6EE1\u4E86\u3002");return}s.plantedAt=Date.now(),s.stage=1,j.seeds-=1,bn.growthKey="",Ie.tear(),st.toast("\u79CD\u4E0B\u4E86\u3002"),Ge.play("open",.9,{anchor:new T(B.layout.plots.x-.9,0,B.layout.plots.z+.6)}),Ge.override.until=performance.now()+1600,An.add("activity",6),sn(j)}else st.openShop("farm")}var Xl=new Set;function V1(s){let t=B.reward[s.weight]||1;Ie.check(),setTimeout(()=>{Ge.hidden?(Qn.enqueue(t,null),Qn.dropOffline(Yt),st.toast("\u4ED6\u7761\u4E86\u3002\u5305\u88F9\u653E\u5728\u95E8\u53E3\u3002")):Qn.enqueue(t,null),s.weight==="big"&&An.bigTask()},90),j.completedCount++,j.tasks.filter(n=>!n.done).length===0&&j.tasks.length>0&&!Xl.has("allclear")&&(Xl.add("allclear"),setTimeout(()=>{ds.earn(B.reward.allClear),st.renderCoins(!0),st.toast("\u4ECA\u5929\u90FD\u505A\u5B8C\u4E86\u3002"),$e.smokeBonus=1,sn(j)},900),setTimeout(()=>Xl.delete("allclear"),4e3)),Ie.resume(),er(j),st.renderHeart()}function W1(){let s=j.dailyQuest;s.done||(s.done=!0,Ie.check(),ds.earn(B.reward.daily),An.add("activity",6),st.renderTasks(),st.renderQuest(),st.renderCoins(!0),st.renderHeart(),setTimeout(()=>Qn.enqueue(B.reward.daily,null),120),sn(j))}function X1(s){let t=ds.buy(s);if(!t.ok){t.reason==="poor"&&(st.toast("\u8FD8\u5DEE\u70B9\u5E01\u3002"),Ie.blip(180,.14,"sine",.12,.7)),t.reason==="level"&&st.toast("\u5148\u628A\u623F\u5B50\u5347\u5230\u4E0A\u4E00\u7EA7\u3002");return}Ie.build(),st.renderCoins(!0),st.renderShop(),st.renderHeart(),q1(s),Wa.refresh(j.owned),Xa.refresh(j.chickens,j.sheep),(s==="house2"||s==="house3")&&($e.setLevel(j.houseLevel),$d()),s==="chicken"&&j.chickens===1&&setTimeout(()=>st.toast("\u4ED6\u65E9\u4E0A\u4F1A\u5148\u53BB\u9E21\u820D\u3002"),1200),s==="seedPack"&&st.toast("\u4E09\u9897\u79CD\u5B50\u3002\u70B9\u83DC\u5730\u79CD\u4E0B\u53BB\u3002"),s==="plot"&&st.toast("\u591A\u4E86\u4E00\u5757\u5730\u3002"),s==="house3"&&st.toast("\u58C1\u7089\u5E38\u71C3\u4E86\u3002"),bn.growthKey="",sn(j),Jr()}function q1(s){let e={bench:B.layout.bench,lamp:B.layout.lamp,windmill:B.layout.windmill,fence:{x:0,z:-7.2},plot:B.layout.plots,chicken:B.layout.coop,sheep:B.layout.coop,house2:B.layout.cabin,house3:B.layout.cabin,seedPack:B.layout.plots,wood:B.layout.woodpile,can:B.layout.plots,axe:B.layout.woodpile}[s]||{x:0,z:0},n=new Jt,i=new $t({color:13610621,roughness:.85}),r=new dt(new Fe(.3,.22,.26),i);r.castShadow=!0,n.add(r);let o=new dt(new ge(.17,.012,5,4),new $t({color:9071429,roughness:.9}));o.rotation.x=Math.PI/2,n.add(o);let a=Ot.heightAt(e.x,e.z)+5.5;n.position.set(e.x,a,e.z),Ot.root.add(n),Kn(.55,c=>{let l=di.quadIn(c);n.position.y=a-l*(a-(Ot.heightAt(e.x,e.z)+.12)),n.rotation.y=c*3},{ease:c=>c,onDone:()=>{Qn.dust.emit(n.position.clone(),10,1,{scale:.03,life:.5}),Ie.drop(),Kn(.35,c=>{n.scale.setScalar(1-c)},{onDone:()=>{Ot.root.remove(n),n.traverse(c=>c.geometry&&c.geometry.dispose())}})}})}window.addEventListener("keydown",s=>{let t=(s.target.tagName||"").toLowerCase(),e=t==="input"||t==="textarea";if(s.key==="Escape"){if(st.$("shop")&&st.$("shop").classList.contains("open")){st.openShop(null);return}if(st.ringOpen){st.showRing(null);return}st.$("drawer").classList.contains("open")&&st.toggleDrawer(!1),fi&&sr(!1);return}s.key===" "&&!e&&(s.preventDefault(),st.toggleDrawer())});var Bd="nothing-today.guide.v1";localStorage.getItem(Bd)||setTimeout(()=>{let s=document.createElement("div");s.id="guide",s.innerHTML=`
      <div class="g-title">\u4ECA\u5929\u53EA\u505A\u4E09\u4EF6\u4E8B</div>
      <ol>
        <li><b>\u52A0</b>\u4E00\u4EF6\u60F3\u505A\u7684\u5C0F\u4E8B</li>
        <li><b>\u6253\u52FE</b>\uFF0C\u5979\u4F1A\u8DD1\u53BB\u62FF\u5305\u88F9</li>
        <li>\u6512\u591F\u5E01\uFF0C\u53BB<b>\u5546\u5E97</b>\u7ED9\u9662\u5B50\u6DFB\u70B9\u4E1C\u897F</li>
      </ol>
      <button id="guideok">\u77E5\u9053\u4E86</button>`,document.body.appendChild(s),s.querySelector("#guideok").onclick=()=>{localStorage.setItem(Bd,"1"),s.classList.add("out"),setTimeout(()=>s.remove(),400)}},3200);!j.tasks.length&&j.completedCount===0&&setTimeout(()=>{st.toggleDrawer(!0),st.showRing(null)},2400);function Jl(){if(Ge.asleep)return[{id:"wake",label:"\u53EB\u9192\u4ED6",enabled:!0}];let s=bn.readyCount(j,Yt),t=Ot.trees.filter(i=>i.alive).length,e=new Date().toDateString(),n=Qn.resting.length>0||Qn.queue.length>0;return[{id:"plant",label:"\u79CD\u5730",enabled:j.seeds>0&&j.plots.some(i=>!i.plantedAt),reason:j.seeds<=0?"\u6CA1\u6709\u79CD\u5B50":"\u5730\u90FD\u79CD\u6EE1\u4E86"},{id:"water",label:"\u6D47\u6C34",enabled:bn.canWater(j)>0,reason:"\u6CA1\u6709\u9700\u8981\u6D47\u7684\u5730"},{id:"harvest",label:"\u6536\u83DC",enabled:s>0,reason:"\u8FD8\u6CA1\u719F"},{id:"chop",label:"\u780D\u67F4",enabled:t>0,reason:"\u6811\u90FD\u780D\u5149\u4E86"},{id:"fire",label:"\u751F\u706B",enabled:j.wood>0&&!j.fireLit,reason:j.wood<=0?"\u6CA1\u6709\u67F4":"\u7089\u5B50\u6B63\u7740\u7740"},{id:"eat",label:"\u5403\u996D",enabled:j.food+j.eggs>0,reason:"\u6CA1\u6709\u5403\u7684"},{id:"sleep",label:"\u7761\u89C9",enabled:!0},{id:"parcel",label:"\u62C6\u5305\u88F9",enabled:n,reason:"\u6CA1\u6709\u5305\u88F9"},{id:"pat",label:"\u6478\u6478\u5934",enabled:j.lastPatDay!==e,reason:"\u4ECA\u5929\u6478\u8FC7\u4E86"}]}function Jr(){st.ringOpen?st.showRing(null):st.showRing(Jl())}function Y1(s){let t=Ge;if(s==="wake"){$1();return}if(!t.asleep){if(t.busy){st.toast("\u4ED6\u6B63\u5FD9\u7740\u3002");return}if(s==="pat"){st.showRing(null),B1();return}if(s==="plant"){if(!j.plots.some(n=>!n.plantedAt))return st.toast("\u5730\u90FD\u79CD\u6EE1\u4E86\u3002");if(j.seeds<=0)return st.toast("\u6CA1\u6709\u79CD\u5B50\uFF0C\u53BB\u5546\u5E97\u4E70\u4E00\u5305\u3002");let e=Ot.anchors.farm;st.showRing(null),t.command(e.x,e.z,"open",1.7,()=>{let n=j.plots.find(i=>!i.plantedAt);!n||j.seeds<=0||(n.plantedAt=Date.now(),n.stage=1,n.water=0,j.seeds--,bn.markWet(j,j.plots.indexOf(n)),bn.growthKey="",Ie.tear(),An.add("activity",5),st.toast(`\u79CD\u4E0B\u4E86\u3002\u8FD8\u5269 ${j.seeds} \u9897\u3002`),st.renderHeart(),sn(j))});return}if(s==="water"){if(bn.canWater(j)<=0)return st.toast("\u73B0\u5728\u6CA1\u6709\u9700\u8981\u6D47\u6C34\u7684\u5730\u3002");let e=Ot.anchors.farm;st.showRing(null),t.command(e.x,e.z,"water",2,()=>{let n=j.owned.includes("can");if(bn.water(j,n)){Ie.noiseBurst(.6,900,.5,.06,"bandpass");let i=bn.progress(j,Yt);st.toast(i>=.999?"\u6D47\u900F\u4E86\uFF0C\u53EF\u4EE5\u6536\u4E86\u3002":`\u6D47\u8FC7\u6C34\u4E86 \xB7 \u8FD8\u80FD\u518D\u6D47 ${B.farm.waterMax-j.plots.find(r=>r.plantedAt).water} \u6B21`),sn(j),Jr()}},{faceAt:{x:e.x,z:e.z}});return}if(s==="harvest"){let e=Ot.anchors.farm;st.showRing(null),t.command(e.x,e.z,"open",1.5,()=>{bn.harvestOne(j,Yt)?(j.food+=1,Ie.tear(),An.add("satiety",6),st.toast("\u6536\u4E86 1 \u4EFD\u83DC\u3002"),st.renderHeart(),sn(j)):st.toast("\u8FD8\u6CA1\u719F\u3002")});return}if(s==="chop"){let e=Ot.trees.findIndex(l=>l.alive);if(e<0)return st.toast("\u6811\u90FD\u780D\u5149\u4E86\u3002");let n=Ot.trees[e];st.showRing(null);let i=t.pos.x-n.x,r=t.pos.z-n.z,o=Math.hypot(i,r)||1;i/=o,r/=o;let a=n.x+i*.62,c=n.z+r*.62;t.command(a,c,"chop",2.6,()=>{if(!Ot.trees[e].alive)return;Ot.chopTree(e);let l=j.owned.includes("axe")?4:2;j.wood+=l,Ie.blip(170,.2,"triangle",.18),Ie.noiseBurst(.12,500,.8,.12),st.toast(`\u780D\u4E86 ${l} \u6839\u67F4\u3002`),sn(j),Jr()},{faceAt:{x:n.x,z:n.z}});return}if(s==="fire"){if(j.wood<=0)return st.toast("\u6CA1\u6709\u67F4\u3002");let e=Ot.anchors.door;st.showRing(null),t.command(e.x,e.z,"walk",.15,()=>{t.enterHouse(),Ie.noiseBurst(.5,320,.6,.1,"lowpass"),st.toast("\u4ED6\u8FDB\u5C4B\u4E86\u2026"),setTimeout(()=>{j.wood-=1,j.fireLit=!0,$e.fireLit=!0,$e.burstFire(),An.lightFire(),Ie.fire(),st.toast("\u706B\u751F\u8D77\u6765\u4E86\u3002"),st.renderHeart(),sn(j),Jr(),setTimeout(()=>{t.leaveHouse(Ot.anchors.justOutsideDoor.clone())},1100)},1700)},{faceAt:{x:e.x,z:e.z}});return}if(s==="eat"){let e=Ot.anchors.door;st.showRing(null),t.command(e.x,e.z,"walk",.15,()=>{t.enterHouse(),setTimeout(()=>{t.leaveHouse(Ot.anchors.justOutsideDoor.clone()),j.food>0?(j.food-=1,An.eat("crop"),st.toast("\u5403\u4E86\u996D\u3002")):j.eggs>0&&(j.eggs-=1,An.eat("egg"),st.toast("\u5403\u4E86\u4E2A\u86CB\u3002")),st.renderHeart(),sn(j),Jr()},1900)},{faceAt:{x:e.x,z:e.z}});return}if(s==="sleep"){let e=Ot.anchors.justOutsideDoor;st.showRing(null),t.command(Ot.anchors.door.x,Ot.anchors.door.z,"walk",.15,()=>{t.enterHouse(),t.leaveHouse(null),t.sleepNow(),$e.setSleeping(!0),Ie.hum(),setTimeout(()=>{fi||sr(!0)},600),st.toast("\u4ED6\u8EBA\u4E0B\u4E86\u3002\u70B9\u95E8\u53EF\u4EE5\u8FDB\u51FA\u3002"),st.showRing(Jl()),sn(j)});return}if(s==="parcel"){let e=Ot.anchors.parcel;st.showRing(null),t.command(e.x,e.z+.4,"walk",.3,()=>{});return}}}function $1(){Ge.wakeUp(Ot.anchors.justOutsideDoor.clone()),$e.setSleeping(!1),st.showRing(null),fi&&sr(!1),Ie.blip(520,.12,"sine",.1,1.2),st.toast("\u4ED6\u9192\u4E86\u3002"),sn(j)}var Kr=B.layout.cabin;function Kd(s,t,e){let n=Math.cos(Kr.rot),i=Math.sin(Kr.rot);return new T(Kr.x+s*n+e*i,t,Kr.z-s*i+e*n)}var Va=new zi(16769208,0,6,2);Va.position.copy(Kd(.2,1.75,-.1));Ot.root.add(Va);ve.localClippingEnabled=!0;var fi=!1,Ga={yaw:kt.yaw,pitch:kt.pitch,dist:B.camera.dist,target:new T(0,B.camera.targetY,-.2)};function sr(s){fi=s,Bl("intro");let t={yaw:kt.yaw,pitch:kt.pitch,dist:kt.dist,target:kt.target.clone()},e=s?{yaw:Kr.rot,pitch:Js.degToRad(12),dist:5.2,target:Kd(.1,1.05,-.35)}:{yaw:Ga.yaw,pitch:Ga.pitch,dist:Math.max(B.camera.dist,kt.targetDist),target:Ga.target.clone()};s&&(Ga.yaw=t.yaw),$e.setInterior(s);let n=(e.yaw-t.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;Kn(.85,i=>{kt.yaw=t.yaw+n*i,kt.pitch=Pt(t.pitch,e.pitch,i),kt.dist=Pt(t.dist,e.dist,i),kt.targetDist=kt.dist,kt.target.lerpVectors(t.target,e.target,i)},{ease:di.cubicInOut,onDone:()=>{kt.yawBase=kt.yaw,kt.targetDist=e.dist}}),s&&Ge.play("idle",1.2),Ie.blip(s?520:380,.12,"sine",.1,s?1.3:.8)}st.s.callbacks.onCommand=s=>Y1(s);st.s.callbacks.onPeek=()=>sr(!fi);st.s.callbacks.isPeek=()=>fi;_e.get("peek")==="1"&&setTimeout(()=>{sr(!0),st.$("peekbtn").classList.add("on")},1200);if(N1){document.getElementById("demo").classList.add("show");let s=document.getElementById("demoseason");s.querySelectorAll("button").forEach(n=>{n.onclick=()=>{s.querySelectorAll("button").forEach(i=>i.classList.remove("on")),n.classList.add("on"),Yt.forceSeasonKey(n.dataset.s),Ot.applySeason(1),bn.growthKey="",er(j)}});let t=document.getElementById("demoweather");t.querySelectorAll("button").forEach(n=>{n.onclick=()=>{t.querySelectorAll("button").forEach(i=>i.classList.remove("on")),n.classList.add("on"),Yt.forceWeather=n.dataset.w||null,Yt.update()}});let e=document.getElementById("demotime");e.querySelectorAll("button").forEach(n=>{n.onclick=()=>{e.querySelectorAll("button").forEach(i=>i.classList.remove("on")),n.classList.add("on"),Yt.forceHour(parseFloat(n.dataset.h))}}),document.getElementById("demoday").onclick=()=>{Yt.setOffsetDays(1),Kl(!0)},document.getElementById("demofive").onclick=()=>{for(let n=0;n<5;n++)j.tasks.push({id:"demo"+n+Date.now(),title:["\u559D\u4E00\u676F\u6C34","\u8BFB\u5341\u9875\u4E66","\u8D70\u4E94\u5343\u6B65","\u6574\u7406\u684C\u9762","\u5199\u4E09\u884C\u5B57"][n],weight:n===4?"big":"normal",done:!1,doneAt:null,createdAt:Date.now(),repeat:"none"});ds.earn(24),st.renderTasks(),st.renderCoins(!0),st.renderShop()},document.getElementById("demoreset").onclick=()=>{let n=Ud();location.reload()}}var Gd=Yt.dateKey;function Kl(s){if(j.dailyQuest.date!==Yt.dateKey&&(j.dailyQuest={date:Yt.dateKey,text:Yt.quest,done:!1},st.renderQuest()),Yt.season==="winter"?j.wood>0?(j.wood-=1,j.fireLit||(j.fireLit=!0,j.stats.fireStarted||(j.stats.fireStarted=!0,setTimeout(()=>st.toast("\u7B2C\u4E00\u6B21\u751F\u706B\u3002"),600)))):j.fireLit=!1:Yt.hour>=17&&j.wood>0&&!j.fireLit&&(j.wood-=1,j.fireLit=!0),$e.fireLit=j.fireLit,j.chickens>0){let e=Yt.season==="winter"?B.animal.eggDaysWinter:B.animal.eggDays;Math.random()<1/e&&(j.eggs+=1)}j.sheep>0&&Math.random()<.34&&(j.wool+=1);let t=An.tick();t>0&&(st.renderHeart(),!s&&t>3&&st.toast("\u4ED6\u8FD8\u662F\u8001\u6837\u5B50\u3002",2600)),sn(j)}function Qd(){if(j.stats.daysPlayed>=B.milestone.treeDay&&!j.treePlanted){j.treePlanted=!0;let s=Ot.anchors.justOutsideDoor,t=new Jt,e=new dt(new et(.03,.045,.55,6),v.bark);e.position.y=.27;let n=new dt(new Me(.26,1),v.canopy);n.position.y=.68,t.add(e,n),t.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),t.position.set(s.x+.9,Ot.heightAt(s.x+.9,s.z),s.z+.3),Ot.root.add(t),Kn(1.4,i=>{t.scale.setScalar(.1+i*.9)},{ease:di.backOut}),st.toast("\u7B2C 60 \u5929\u3002\u4ED6\u5728\u95E8\u53E3\u79CD\u4E86\u4E00\u68F5\u6811\u3002",3200),sn(j)}}j.dailyQuest.date!==Yt.dateKey&&(j.dailyQuest={date:Yt.dateKey,text:Yt.quest,done:!1});Kl(!1);Qd();var Vd=performance.now(),ql=0,Yl=0,$l=0,Wd=!1;pe.dist?(kt.dist=pe.dist,Wd=!0):(kt.dist=B.camera.zoom[1],Kn(3.2,s=>{kt.dist=Pt(B.camera.zoom[1],B.camera.dist,s)},{ease:di.cubicInOut,tag:"intro",onDone:()=>{Wd=!0}}));setTimeout(()=>document.getElementById("loader").classList.add("hide"),260);function jd(s){requestAnimationFrame(jd);let t=(s-Vd)/1e3;Vd=s;let e=Math.min(.06,Math.max(1e-4,t));$l+=e,ql+=e,ql>.25&&(ql=0,Yt.update()),Yt.dateKey!==Gd&&(Gd=Yt.dateKey,Kl(!1)),kt.dist=Qs(kt.dist,kt.targetDist,6,e),to||(kt.drift=Math.min(1,kt.drift+e*.12));let n=Math.sin($l*.12)*.02*kt.drift,i=kt.yaw+n,r=Math.sin(i)*Math.cos(kt.pitch)*kt.dist,o=Math.sin(kt.pitch)*kt.dist,a=Math.cos(i)*Math.cos(kt.pitch)*kt.dist;un.position.x=Qs(un.position.x,kt.target.x+r,8,e),un.position.y=Qs(un.position.y,kt.target.y+o,8,e),un.position.z=Qs(un.position.z,kt.target.z+a,8,e),un.lookAt(kt.target),ve.info.autoReset=!1,ve.info.reset(),Ot.update(e,Yt);let c=Ge.pos.distanceTo(Ot.anchors.justOutsideDoor)<1.4;$e.update(e,Yt,{doorOpen:c?1.05:.42,smokeBonus:$e.smokeBonus||0}),$e.smokeBonus&&($e.smokeBonus=Math.max(0,$e.smokeBonus-e*.05)),Wa.update(e,Yt,j),bn.update(e,Yt,j),Xa.update(e,Yt,j),Ge.update(e,Yt,j,{mood:An.compute(),busyAnchor:Qn.busy?Ge.pos.clone():null,busyAction:Qn.busy?Ge.action:null}),Yd.update(e,Yt),Qn.update(e,Yt),Td(e),Ie.update(e,Yt,j.fireLit),st.ringOpen&&(Wi.set(Ge.pos.x,Ge.pos.y+.95,Ge.pos.z).project(un),Wi.z<1&&st.updateRingPos((Wi.x*.5+.5)*window.innerWidth,(-Wi.y*.5+.5)*window.innerHeight)),Yl+=e,Yl>.5&&(Yl=0,st.renderHeart(),st.renderCoins(!1)),Va.intensity=Qs(Va.intensity,fi?1.9:0,4,e),fi&&(kt.target.y=Pt(kt.target.y,1.02,1-Math.exp(-2*e))),Ot.reflEnabled&&Ot.renderReflection(ve,un);let l=Gt(Yt.altitude/25,0,1);Ai.params.exposure=pe.exp!==null?pe.exp:Pt(1.42,1.04,l),Ai.params.bloom=pe.bloom!==null?pe.bloom:Pt(.6,.32,l),pe.sat!==null&&(Ai.params.sat=pe.sat),pe.sun!==null&&(Ot.sun.intensity*=pe.sun),pe.hemi!==null&&(Ot.hemi.intensity*=pe.hemi),Ai.params.tilt=.4,Ai.params.grain=.032,Ai.render(e,$l)}requestAnimationFrame(jd);window.addEventListener("resize",()=>{let s=window.innerWidth,t=window.innerHeight;un.aspect=s/t,un.updateProjectionMatrix(),ve.setSize(s,t),Ai.setSize(s,t),Ot.setReflectionSize(s,t)});Ai.setSize(window.innerWidth,window.innerHeight);Ot.setReflectionSize(window.innerWidth,window.innerHeight);document.addEventListener("visibilitychange",()=>{document.hidden?sn(j):(Yt.update(),Qd())});window.addEventListener("beforeunload",()=>sn(j));setInterval(()=>{!document.hidden&&!Yt.isNight()&&Yt.weather==="clear"&&Math.random()<.5&&Ie.chirp()},11e3);["pointerdown","keydown","touchstart"].forEach(s=>window.addEventListener(s,()=>Ie.resume(),{once:!0}));pe.hour!==null&&Yt.forceHour(pe.hour);pe.season&&Yt.forceSeasonKey(pe.season);pe.weather&&(Yt.forceWeather=pe.weather,Yt.update());pe.dist&&(kt.dist=pe.dist,kt.targetDist=pe.dist);pe.yaw!==null&&(kt.yaw=pe.yaw,kt.yawBase=pe.yaw);pe.pitch!==null&&(kt.pitch=Js.degToRad(pe.pitch));pe.tx!==null&&(kt.target.x=pe.tx);pe.tz!==null&&(kt.target.z=pe.tz);if(pe.hide.length){eo.traverse(s=>{pe.hide.includes(s.name)&&(s.visible=!1)});for(let s of pe.hide)Ot[s]&&(Ot[s].visible=!1),v[s]&&(v[s].visible=!1)}_e.get("noshadow")==="1"&&(ve.shadowMap.enabled=!1);_e.get("norefl")==="1"&&(Ot.reflEnabled=!1);(window.innerWidth<700||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&(Ot.reflEnabled=!1);pe.hud||(document.getElementById("topbar").style.display="none",document.getElementById("bottom").style.display="none",document.getElementById("quest").style.display="none");window.__NT={build:Xd,scene:eo,camera:un,renderer:ve,world:Ot,cabin:$e,littling:Ge,timeSys:Yt,save:j,ui:st,settle:Qn,postfx:Ai,cam:kt,peekState:()=>fi,mood:An,economy:ds,farm:bn,animals:Xa,props:Wa,weather:Yd,sound:Ie,moodless:null,rendererInfo:()=>({calls:ve.info.render.calls,tris:ve.info.render.triangles,programs:ve.info.programs.length})};_e.get("info")==="1"&&setTimeout(()=>{let s=new qn().setFromObject(Ot.water);console.log("DBG water",JSON.stringify({y:Ot.waterY,min:s.min.toArray().map(t=>+t.toFixed(2)),max:s.max.toArray().map(t=>+t.toFixed(2)),vis:Ot.water.visible,opacity:Ot.water.material.opacity})),console.log("DBG floor",Ot.heightAt(1.35,Ot.stream.zAt(1.35)).toFixed(3),"water surface",Ot.waterY),console.log("DBG calls",ve.info.render.calls,"tris",ve.info.render.triangles,"programs",ve.info.programs.length,"badShader",ve.info.programs.filter(t=>t.diagnostics).length)},1800);})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
