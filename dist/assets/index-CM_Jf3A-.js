(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="170",iu=0,bc=1,su=2,Al=1,ou=2,ei=3,Ci=0,cn=1,Ot=2,oi=0,Cs=1,dn=2,wc=3,Ec=4,au=5,Gi=100,ru=101,lu=102,cu=103,hu=104,du=200,uu=201,fu=202,pu=203,Pr=204,Or=205,mu=206,gu=207,xu=208,vu=209,yu=210,_u=211,Su=212,Mu=213,bu=214,Ir=0,Lr=1,Nr=2,Is=3,Dr=4,Fr=5,Hr=6,Br=7,$h=0,wu=1,Eu=2,wi=0,Kh=1,Xh=2,Yh=3,Rl=4,Cu=5,Jh=6,Zh=7,jh=300,Ls=301,Ns=302,Ur=303,kr=304,ba=306,Yt=1e3,Wi=1001,zr=1002,Nn=1003,Tu=1004,No=1005,qn=1006,Oa=1007,qi=1008,ci=1009,Qh=1010,ed=1011,mo=1012,Pl=1013,Ki=1014,ii=1015,ai=1016,Ol=1017,Il=1018,Ds=1020,td=35902,nd=1021,id=1022,Ln=1023,sd=1024,od=1025,Ts=1026,Fs=1027,ad=1028,Ll=1029,rd=1030,Nl=1031,Dl=1033,ca=33776,ha=33777,da=33778,ua=33779,Gr=35840,Vr=35841,Wr=35842,qr=35843,$r=36196,Kr=37492,Xr=37496,Yr=37808,Jr=37809,Zr=37810,jr=37811,Qr=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,ol=37818,al=37819,rl=37820,ll=37821,fa=36492,cl=36494,hl=36495,ld=36283,dl=36284,ul=36285,fl=36286,Au=3200,Ru=3201,cd=0,Pu=1,Mi="",ft="srgb",ks="srgb-linear",wa="linear",wt="srgb",es=7680,Cc=519,Ou=512,Iu=513,Lu=514,hd=515,Nu=516,Du=517,Fu=518,Hu=519,pl=35044,Tc="300 es",si=2e3,ga=2001;class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,ml=180/Math.PI;function ri(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Bu(s,e){return(s%e+e)%e}function La(s,e,t){return(1-t)*s+t*e}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class B{constructor(e=0,t=0){B.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*i+e.x,this.y=o*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,i,o,a,r,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c)}set(e,t,n,i,o,a,r,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=r,d[3]=t,d[4]=o,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],v=i[0],p=i[3],m=i[6],g=i[1],y=i[4],_=i[7],A=i[2],T=i[5],R=i[8];return o[0]=a*v+r*g+l*A,o[3]=a*p+r*y+l*T,o[6]=a*m+r*_+l*R,o[1]=c*v+d*g+h*A,o[4]=c*p+d*y+h*T,o[7]=c*m+d*_+h*R,o[2]=u*v+f*g+x*A,o[5]=u*p+f*y+x*T,o[8]=u*m+f*_+x*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*r*c-n*o*d+n*r*l+i*o*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=d*a-r*c,u=r*l-d*o,f=c*o-a*l,x=t*h+n*u+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(i*c-d*n)*v,e[2]=(r*n-i*a)*v,e[3]=u*v,e[4]=(d*t-i*l)*v,e[5]=(i*o-r*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+e,-i*c,i*l,-i*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new it;function dd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){const s=xa("canvas");return s.style.display="block",s}const Ac={};function co(s){s in Ac||(Ac[s]=!0,console.warn(s))}function ku(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function zu(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const mt={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Oc=[.3127,.329],Ic=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[ks]:{primaries:Rc,whitePoint:Oc,transfer:wa,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:Rc,whitePoint:Oc,transfer:wt,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}});let ts;class Vu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=xa("canvas")),ts.width=e.width,ts.height=e.height;const n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=li(o[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wu=0;class ud{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(Da(i[a].image)):o.push(Da(i[a]))}else o=Da(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qu=0;class hn extends zs{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=Wi,i=Wi,o=qn,a=qi,r=Ln,l=ci,c=hn.DEFAULT_ANISOTROPY,d=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ri(),this.name="",this.source=new ud(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=jh;hn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,n=0,i=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],x=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,A=(m+1)/2,T=(d+u)/4,R=(h+v)/4,I=(x+p)/4;return y>_&&y>A?y<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(y),i=T/n,o=R/n):_>A?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=T/i,o=I/i):A<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(A),n=R/o,i=I/o),this.set(n,i,o,t),this}let g=Math.sqrt((p-x)*(p-x)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(g)<.001&&(g=1),this.x=(p-x)/g,this.y=(h-v)/g,this.z=(u-d)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $u extends zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ud(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends $u{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fd extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ku extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bo{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,a,r){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=o[a+0],f=o[a+1],x=o[a+2],v=o[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(h!==v||l!==u||c!==f||d!==x){let p=1-r;const m=l*u+c*f+d*x+h*v,g=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,m*g);p=Math.sin(p*T)/A,r=Math.sin(r*T)/A}const _=r*g;if(l=l*p+u*_,c=c*p+f*_,d=d*p+x*_,h=h*p+v*_,p===1-r){const A=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=A,c*=A,d*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,o,a){const r=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=o[a],u=o[a+1],f=o[a+2],x=o[a+3];return e[t]=r*x+d*h+l*f-c*u,e[t+1]=l*x+d*u+c*h-r*f,e[t+2]=c*x+d*f+r*u-l*h,e[t+3]=d*x-r*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(i/2),h=r(o/2),u=l(n/2),f=l(i/2),x=l(o/2);switch(a){case"XYZ":this._x=u*d*h+c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h+u*f*x;break;case"YZX":this._x=u*d*h+c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h-u*f*x;break;case"XZY":this._x=u*d*h-c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(a-i)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(o+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(o-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(a-i)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*r+i*c-o*l,this._y=i*d+a*l+o*r-n*c,this._z=o*d+a*c+n*l-i*r,this._w=a*d-n*r-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*e._w+n*e._x+i*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*i-r*n),d=2*(r*t-o*i),h=2*(o*n-a*t);return this.x=t+l*c+a*h-r*d,this.y=n+l*d+r*c-o*h,this.z=i+l*h+o*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new E,Nc=new bo;class wo{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(o,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}const i=e.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Fo.subVectors(this.max,Js),ns.subVectors(e.a,Js),is.subVectors(e.b,Js),ss.subVectors(e.c,Js),mi.subVectors(is,ns),gi.subVectors(ss,is),Ii.subVectors(ns,ss);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ii.z,Ii.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ii.z,0,-Ii.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ii.y,Ii.x,0];return!Ha(t,ns,is,ss,Fo)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,ns,is,ss,Fo))?!1:(Ho.crossVectors(mi,gi),t=[Ho.x,Ho.y,Ho.z],Ha(t,ns,is,ss,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new E,new E,new E,new E,new E,new E,new E,new E],Rn=new E,Do=new wo,ns=new E,is=new E,ss=new E,mi=new E,gi=new E,Ii=new E,Js=new E,Fo=new E,Ho=new E,Li=new E;function Ha(s,e,t,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){Li.fromArray(s,o);const r=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),d=n.dot(Li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const Xu=new wo,Zs=new E,Ba=new E;class Fl{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xu.setFromPoints(e).getCenter(n);let i=0;for(let o=0,a=e.length;o<a;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const t=Zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Ba)),this.expandByPoint(Zs.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new E,Ua=new E,Bo=new E,xi=new E,ka=new E,Uo=new E,za=new E;class pd{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ua.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(Ua);const o=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),r=xi.dot(this.direction),l=-xi.dot(Bo),c=xi.lengthSq(),d=Math.abs(1-a*a);let h,u,f,x;if(d>0)if(h=a*l-r,u=a*r-l,x=o*d,h>=0)if(u>=-x)if(u<=x){const v=1/d;h*=v,u*=v,f=h*(h+a*u+2*r)+u*(a*h+u+2*l)+c}else u=o,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-a*o+r)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(a*o+r)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=a>0?-o:o,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ua).addScaledVector(Bo,u),f}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);const n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,o=e.radius*e.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,a,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(o=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(o=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),h>=0?(r=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,i,o){ka.subVectors(t,e),Uo.subVectors(n,e),za.crossVectors(ka,Uo);let a=this.direction.dot(za),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;xi.subVectors(this.origin,e);const l=r*this.direction.dot(Uo.crossVectors(xi,Uo));if(l<0)return null;const c=r*this.direction.dot(ka.cross(xi));if(c<0||l+c>a)return null;const d=-r*xi.dot(za);return d<0?null:this.at(d/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,i,o,a,r,l,c,d,h,u,f,x,v,p){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c,d,h,u,f,x,v,p)}set(e,t,n,i,o,a,r,l,c,d,h,u,f,x,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/os.setFromMatrixColumn(e,0).length(),o=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const u=a*d,f=a*h,x=r*d,v=r*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=u-v*c,t[9]=-r*l,t[2]=v-u*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,x=c*d,v=c*h;t[0]=u+v*r,t[4]=x*r-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-r,t[2]=f*r-x,t[6]=v+u*r,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,x=c*d,v=c*h;t[0]=u-v*r,t[4]=-a*h,t[8]=x+f*r,t[1]=f+x*r,t[5]=a*d,t[9]=v-u*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*h,x=r*d,v=r*h;t[0]=l*d,t[4]=x*c-f,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=f*c-x,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*d,t[4]=v-u*h,t[8]=x*h+f,t[1]=h,t[5]=a*d,t[9]=-r*d,t[2]=-c*d,t[6]=f*h+x,t[10]=u-v*h}else if(e.order==="XZY"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+v,t[5]=a*d,t[9]=f*h-x,t[2]=x*h-f,t[6]=r*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,Ju)}lookAt(e,t,n){const i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),vi.crossVectors(n,mn),vi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),vi.crossVectors(n,mn)),vi.normalize(),ko.crossVectors(mn,vi),i[0]=vi.x,i[4]=ko.x,i[8]=mn.x,i[1]=vi.y,i[5]=ko.y,i[9]=mn.y,i[2]=vi.z,i[6]=ko.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],v=n[6],p=n[10],m=n[14],g=n[3],y=n[7],_=n[11],A=n[15],T=i[0],R=i[4],I=i[8],b=i[12],M=i[1],O=i[5],U=i[9],H=i[13],V=i[2],$=i[6],q=i[10],ie=i[14],K=i[3],me=i[7],Me=i[11],Re=i[15];return o[0]=a*T+r*M+l*V+c*K,o[4]=a*R+r*O+l*$+c*me,o[8]=a*I+r*U+l*q+c*Me,o[12]=a*b+r*H+l*ie+c*Re,o[1]=d*T+h*M+u*V+f*K,o[5]=d*R+h*O+u*$+f*me,o[9]=d*I+h*U+u*q+f*Me,o[13]=d*b+h*H+u*ie+f*Re,o[2]=x*T+v*M+p*V+m*K,o[6]=x*R+v*O+p*$+m*me,o[10]=x*I+v*U+p*q+m*Me,o[14]=x*b+v*H+p*ie+m*Re,o[3]=g*T+y*M+_*V+A*K,o[7]=g*R+y*O+_*$+A*me,o[11]=g*I+y*U+_*q+A*Me,o[15]=g*b+y*H+_*ie+A*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],x=e[3],v=e[7],p=e[11],m=e[15];return x*(+o*l*h-i*c*h-o*r*u+n*c*u+i*r*f-n*l*f)+v*(+t*l*f-t*c*u+o*a*u-i*a*f+i*c*d-o*l*d)+p*(+t*c*h-t*r*f-o*a*h+n*a*f+o*r*d-n*c*d)+m*(-i*r*d-t*l*h+t*r*u+i*a*h-n*a*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],x=e[12],v=e[13],p=e[14],m=e[15],g=h*p*c-v*u*c+v*l*f-r*p*f-h*l*m+r*u*m,y=x*u*c-d*p*c-x*l*f+a*p*f+d*l*m-a*u*m,_=d*v*c-x*h*c+x*r*f-a*v*f-d*r*m+a*h*m,A=x*h*l-d*v*l-x*r*u+a*v*u+d*r*p-a*h*p,T=t*g+n*y+i*_+o*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=g*R,e[1]=(v*u*o-h*p*o-v*i*f+n*p*f+h*i*m-n*u*m)*R,e[2]=(r*p*o-v*l*o+v*i*c-n*p*c-r*i*m+n*l*m)*R,e[3]=(h*l*o-r*u*o-h*i*c+n*u*c+r*i*f-n*l*f)*R,e[4]=y*R,e[5]=(d*p*o-x*u*o+x*i*f-t*p*f-d*i*m+t*u*m)*R,e[6]=(x*l*o-a*p*o-x*i*c+t*p*c+a*i*m-t*l*m)*R,e[7]=(a*u*o-d*l*o+d*i*c-t*u*c-a*i*f+t*l*f)*R,e[8]=_*R,e[9]=(x*h*o-d*v*o-x*n*f+t*v*f+d*n*m-t*h*m)*R,e[10]=(a*v*o-x*r*o+x*n*c-t*v*c-a*n*m+t*r*m)*R,e[11]=(d*r*o-a*h*o-d*n*c+t*h*c+a*n*f-t*r*f)*R,e[12]=A*R,e[13]=(d*v*i-x*h*i+x*n*u-t*v*u-d*n*p+t*h*p)*R,e[14]=(x*r*i-a*v*i-x*n*l+t*v*l+a*n*p-t*r*p)*R,e[15]=(a*h*i-d*r*i+d*n*l-t*h*l-a*n*u+t*r*u)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,a=e.x,r=e.y,l=e.z,c=o*a,d=o*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,d*r+n,d*l-i*a,0,c*l-i*r,d*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,a){return this.set(1,n,o,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,d=a+a,h=r+r,u=o*c,f=o*d,x=o*h,v=a*d,p=a*h,m=r*h,g=l*c,y=l*d,_=l*h,A=n.x,T=n.y,R=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+_)*A,i[2]=(x-y)*A,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+m))*T,i[6]=(p+g)*T,i[7]=0,i[8]=(x+y)*R,i[9]=(p-g)*R,i[10]=(1-(u+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let o=os.set(i[0],i[1],i[2]).length();const a=os.set(i[4],i[5],i[6]).length(),r=os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],Pn.copy(this);const c=1/o,d=1/a,h=1/r;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,t.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=r,this}makePerspective(e,t,n,i,o,a,r=si){const l=this.elements,c=2*o/(t-e),d=2*o/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i);let f,x;if(r===si)f=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(r===ga)f=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,a,r=si){const l=this.elements,c=1/(t-e),d=1/(n-i),h=1/(a-o),u=(t+e)*c,f=(n+i)*d;let x,v;if(r===si)x=(a+o)*h,v=-2*h;else if(r===ga)x=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const os=new E,Pn=new At,Yu=new E(0,0,0),Ju=new E(1,1,1),vi=new E,ko=new E,mn=new E,Dc=new At,Fc=new bo;class Un{constructor(e=0,t=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],a=i[4],r=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zu=0;const Hc=new E,as=new bo,Zn=new At,zo=new E,js=new E,ju=new E,Qu=new bo,Bc=new E(1,0,0),Uc=new E(0,1,0),kc=new E(0,0,1),zc={type:"added"},ef={type:"removed"},rs={type:"childadded",child:null},Ga={type:"childremoved",child:null};class Jt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new E,t=new Un,n=new bo,i=new E(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new it}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zo.copy(e):zo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(js,zo,this.up):Zn.lookAt(zo,js,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Zn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));i.material=r}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Jt.DEFAULT_UP=new E(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new E,jn=new E,Va=new E,Qn=new E,ls=new E,cs=new E,Gc=new E,Wa=new E,qa=new E,$a=new E,Ka=new Tt,Xa=new Tt,Ya=new Tt;class En{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){On.subVectors(i,t),jn.subVectors(n,t),Va.subVectors(e,t);const a=On.dot(On),r=On.dot(jn),l=On.dot(Va),c=jn.dot(jn),d=jn.dot(Va),h=a*c-r*r;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-r*d)*u,x=(a*d-r*l)*u;return o.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,o,a,r,l){return this.getBarycoord(e,t,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(r,Qn.z),l)}static getInterpolatedAttribute(e,t,n,i,o,a){return Ka.setScalar(0),Xa.setScalar(0),Ya.setScalar(0),Ka.fromBufferAttribute(e,t),Xa.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ka,o.x),a.addScaledVector(Xa,o.y),a.addScaledVector(Ya,o.z),a}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),jn.subVectors(e,t),On.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),On.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return En.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let a,r;ls.subVectors(i,n),cs.subVectors(o,n),Wa.subVectors(e,n);const l=ls.dot(Wa),c=cs.dot(Wa);if(l<=0&&c<=0)return t.copy(n);qa.subVectors(e,i);const d=ls.dot(qa),h=cs.dot(qa);if(d>=0&&h<=d)return t.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(ls,a);$a.subVectors(e,o);const f=ls.dot($a),x=cs.dot($a);if(x>=0&&f<=x)return t.copy(o);const v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return r=c/(c-x),t.copy(n).addScaledVector(cs,r);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return Gc.subVectors(o,i),r=(h-d)/(h-d+(f-x)),t.copy(i).addScaledVector(Gc,r);const m=1/(p+v+u);return a=v*m,r=u*m,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Ja(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Bu(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=Ja(a,o,e+1/3),this.g=Ja(a,o,e),this.b=Ja(a,o,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=ft){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){const n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return mt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Xt(nn.r*255,0,255))*65536+Math.round(Xt(nn.g*255,0,255))*256+Math.round(Xt(nn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(nn.copy(this),t);const n=nn.r,i=nn.g,o=nn.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,c;const d=(r+a)/2;if(r===a)l=0,c=0;else{const h=a-r;switch(c=d<=.5?h/(a+r):h/(2-a-r),a){case n:l=(i-o)/h+(i<o?6:0);break;case i:l=(o-n)/h+2;break;case o:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ft){mt.fromWorkingColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,i=nn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Go);const n=La(yi.h,Go.h,t),i=La(yi.s,Go.s,t),o=La(yi.l,Go.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ve;Ve.NAMES=md;let tf=0;class Gs extends zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ri(),this.name="",this.blending=Cs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Or,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pr&&(n.blendSrc=this.blendSrc),this.blendDst!==Or&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(t){const o=i(e.textures),a=i(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ie extends Gs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new E,Vo=new B;class Fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),o=Ct(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class gd extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xd extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let nf=0;const Sn=new At,Za=new Jt,hs=new E,gn=new wo,Qs=new wo,Kt=new E;class Wt extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?xd:gd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new it().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];gn.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];Qs.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(gn.min,Qs.min),gn.expandByPoint(Kt),Kt.addVectors(gn.max,Qs.max),gn.expandByPoint(Kt)):(gn.expandByPoint(Qs.min),gn.expandByPoint(Qs.max))}gn.getCenter(n);let i=0;for(let o=0,a=e.count;o<a;o++)Kt.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Kt.fromBufferAttribute(r,c),l&&(hs.fromBufferAttribute(e,c),Kt.add(hs)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let I=0;I<n.count;I++)r[I]=new E,l[I]=new E;const c=new E,d=new E,h=new E,u=new B,f=new B,x=new B,v=new E,p=new E;function m(I,b,M){c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(o,I),f.fromBufferAttribute(o,b),x.fromBufferAttribute(o,M),d.sub(c),h.sub(c),f.sub(u),x.sub(u);const O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(O),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(O),r[I].add(v),r[b].add(v),r[M].add(v),l[I].add(p),l[b].add(p),l[M].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,b=g.length;I<b;++I){const M=g[I],O=M.start,U=M.count;for(let H=O,V=O+U;H<V;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new E,_=new E,A=new E,T=new E;function R(I){A.fromBufferAttribute(i,I),T.copy(A);const b=r[I];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(T,b);const O=_.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,b=g.length;I<b;++I){const M=g[I],O=M.start,U=M.count;for(let H=O,V=O+U;H<V;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new E,o=new E,a=new E,r=new E,l=new E,c=new E,d=new E,h=new E;if(e)for(let u=0,f=e.count;u<f;u+=3){const x=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,o),h.subVectors(i,o),d.cross(h),r.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),r.add(d),l.add(d),c.add(d),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,o),h.subVectors(i,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let f=0,x=0;for(let v=0,p=l.length;v<p;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*d;for(let m=0;m<d;m++)u[x++]=c[f++]}return new Fn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=e(l,n);t.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const o=e.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new At,Ni=new pd,Wo=new Fl,Wc=new E,qo=new E,$o=new E,Ko=new E,ja=new E,Xo=new E,qc=new E,Yo=new E;class S extends Jt{constructor(e=new Wt,t=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const r=this.morphTargetInfluences;if(o&&r){Xo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=r[l],h=o[l];d!==0&&(ja.fromBufferAttribute(h,e),a?Xo.addScaledVector(ja,d):Xo.addScaledVector(ja.sub(t),d))}t.add(Xo)}return t}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(o),Ni.copy(e.ray).recast(e.near),!(Wo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Wo,Wc)===null||Ni.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Vc.copy(o).invert(),Ni.copy(e.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=a[p.materialIndex],g=Math.max(p.start,f.start),y=Math.min(r.count,Math.min(p.start+p.count,f.start+f.count));for(let _=g,A=y;_<A;_+=3){const T=r.getX(_),R=r.getX(_+1),I=r.getX(_+2);i=Jo(this,m,e,n,c,d,h,T,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const g=r.getX(p),y=r.getX(p+1),_=r.getX(p+2);i=Jo(this,a,e,n,c,d,h,g,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=a[p.materialIndex],g=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=g,A=y;_<A;_+=3){const T=_,R=_+1,I=_+2;i=Jo(this,m,e,n,c,d,h,T,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const g=p,y=p+1,_=p+2;i=Jo(this,a,e,n,c,d,h,g,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function sf(s,e,t,n,i,o,a,r){let l;if(e.side===cn?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,e.side===Ci,r),l===null)return null;Yo.copy(r),Yo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:s}}function Jo(s,e,t,n,i,o,a,r,l,c){s.getVertexPosition(r,qo),s.getVertexPosition(l,$o),s.getVertexPosition(c,Ko);const d=sf(s,e,t,n,qo,$o,Ko,qc);if(d){const h=new E;En.getBarycoord(qc,qo,$o,Ko,h),i&&(d.uv=En.getInterpolatedAttribute(i,r,l,c,h,new B)),o&&(d.uv1=En.getInterpolatedAttribute(o,r,l,c,h,new B)),a&&(d.normal=En.getInterpolatedAttribute(a,r,l,c,h,new E),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new E,materialIndex:0};En.getNormal(qo,$o,Ko,u.normal),d.face=u,d.barycoord=h}return d}class re extends Wt{constructor(e=1,t=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,o,0),x("z","y","x",1,-1,n,t,-e,a,o,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,o,4),x("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(h,2));function x(v,p,m,g,y,_,A,T,R,I,b){const M=_/R,O=A/I,U=_/2,H=A/2,V=T/2,$=R+1,q=I+1;let ie=0,K=0;const me=new E;for(let Me=0;Me<q;Me++){const Re=Me*O-H;for(let $e=0;$e<$;$e++){const lt=$e*M-U;me[v]=lt*g,me[p]=Re*y,me[m]=V,c.push(me.x,me.y,me.z),me[v]=0,me[p]=0,me[m]=T>0?1:-1,d.push(me.x,me.y,me.z),h.push($e/R),h.push(1-Me/I),ie+=1}}for(let Me=0;Me<I;Me++)for(let Re=0;Re<R;Re++){const $e=u+Re+$*Me,lt=u+Re+$*(Me+1),Z=u+(Re+1)+$*(Me+1),he=u+(Re+1)+$*Me;l.push($e,lt,he),l.push(lt,Z,he),K+=6}r.addGroup(f,K,b),f+=K,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){const e={};for(let t=0;t<s.length;t++){const n=Hs(s[t]);for(const i in n)e[i]=n[i]}return e}function of(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const go={clone:Hs,merge:an};var af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Gs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yd extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new E,$c=new B,Kc=new B;class xn extends yd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Kc),t.subVectors(Kc,$c)}setViewOffset(e,t,n,i,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ds=-90,us=1;class lf extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(ds,us,e,t);i.layers=this.layers,this.add(i);const o=new xn(ds,us,e,t);o.layers=this.layers,this.add(o);const a=new xn(ds,us,e,t);a.layers=this.layers,this.add(a);const r=new xn(ds,us,e,t);r.layers=this.layers,this.add(r);const l=new xn(ds,us,e,t);l.layers=this.layers,this.add(l);const c=new xn(ds,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,a,r,l]=t;for(const c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class _d extends hn{constructor(e,t,n,i,o,a,r,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,n,i,o,a,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cf extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _d(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new re(5,5,5),o=new rn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:oi});o.uniforms.tEquirect.value=t;const a=new S(i,o),r=t.minFilter;return t.minFilter===qi&&(t.minFilter=qn),new lf(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(o)}}const Qa=new E,hf=new E,df=new it;class Ui{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Qa.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||df.getNormalMatrix(e),i=this.coplanarPoint(Qa).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Fl,Zo=new E;class Bl{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,o=new Ui,a=new Ui){this.planes=[e,t,n,i,o,a]}set(e,t,n,i,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){const n=this.planes,i=e.elements,o=i[0],a=i[1],r=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],x=i[9],v=i[10],p=i[11],m=i[12],g=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-o,u-c,p-f,_-m).normalize(),n[1].setComponents(l+o,u+c,p+f,_+m).normalize(),n[2].setComponents(l+a,u+d,p+x,_+g).normalize(),n[3].setComponents(l-a,u-d,p-x,_-g).normalize(),n[4].setComponents(l-r,u-h,p-v,_-y).normalize(),t===si)n[5].setComponents(l+r,u+h,p+v,_+y).normalize();else if(t===ga)n[5].setComponents(r,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sd(){let s=null,e=!1,t=null,n=null;function i(o,a){t(o,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function uf(s){const e=new WeakMap;function t(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),r.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,r),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],v=h[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const v=h[f];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(s.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:o,update:a}}class st extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,a=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,d=l+1,h=e/r,u=t/l,f=[],x=[],v=[],p=[];for(let m=0;m<d;m++){const g=m*u-a;for(let y=0;y<c;y++){const _=y*h-o;x.push(_,-g,0),v.push(0,0,1),p.push(y/r),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<r;g++){const y=g+c*m,_=g+c*(m+1),A=g+1+c*(m+1),T=g+1+c*m;f.push(y,_,T),f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new pt(x,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.width,e.height,e.widthSegments,e.heightSegments)}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,D0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,U0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:yf,aomap_pars_fragment:_f,batching_pars_vertex:Sf,batching_vertex:Mf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Ef,iridescence_fragment:Cf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Of,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Nf,color_vertex:Df,common:Ff,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Uf,displacementmap_vertex:kf,emissivemap_fragment:zf,emissivemap_pars_fragment:Gf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:qf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Kf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:op,envmap_vertex:Yf,fog_vertex:Jf,fog_pars_vertex:Zf,fog_fragment:jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:rp,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:dp,lights_fragment_begin:up,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:Sp,map_particle_pars_fragment:Mp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ep,morphcolor_vertex:Cp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Op,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Np,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Up,opaque_fragment:kp,packing:zp,premultiplied_alpha_fragment:Gp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:qp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Zp,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:r0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:d0,background_vert:u0,background_frag:f0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:v0,depth_frag:y0,distanceRGBA_vert:_0,distanceRGBA_frag:S0,equirect_vert:M0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:C0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:R0,meshmatcap_vert:P0,meshmatcap_frag:O0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:N0,meshphong_frag:D0,meshphysical_vert:F0,meshphysical_frag:H0,meshtoon_vert:B0,meshtoon_frag:U0,points_vert:k0,points_frag:z0,shadow_vert:G0,shadow_frag:V0,sprite_vert:W0,sprite_frag:q0},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Vn={basic:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:an([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:an([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:an([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:an([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:an([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:an([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:an([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:an([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:an([Ce.common,Ce.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:an([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const jo={r:0,b:0,g:0},Fi=new Un,$0=new At;function K0(s,e,t,n,i,o,a){const r=new Ve(0);let l=o===!0?0:1,c,d,h=null,u=0,f=null;function x(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function v(g){let y=!1;const _=x(g);_===null?m(r,l):_&&_.isColor&&(m(_,1),y=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(g,y){const _=x(y);_&&(_.isCubeTexture||_.mapping===ba)?(d===void 0&&(d=new S(new re(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Hs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Fi.copy(y.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Fi)),d.material.toneMapped=mt.getTransfer(_.colorSpace)!==wt,(h!==_||u!==_.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new S(new st(2,2),new rn({name:"BackgroundMaterial",uniforms:Hs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,y){g.getRGB(jo,vd(s)),n.buffers.color.setClear(jo.r,jo.g,jo.b,y,a)}return{getClearColor:function(){return r},setClearColor:function(g,y=1){r.set(g),l=y,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(r,l)},render:v,addToRenderList:p}}function X0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,a=!1;function r(M,O,U,H,V){let $=!1;const q=h(H,U,O);o!==q&&(o=q,c(o.object)),$=f(M,H,U,V),$&&x(M,H,U,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(M,O,U,H),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function d(M){return s.deleteVertexArray(M)}function h(M,O,U){const H=U.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let $=V[O.id];$===void 0&&($={},V[O.id]=$);let q=$[H];return q===void 0&&(q=u(l()),$[H]=q),q}function u(M){const O=[],U=[],H=[];for(let V=0;V<t;V++)O[V]=0,U[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,O,U,H){const V=o.attributes,$=O.attributes;let q=0;const ie=U.getAttributes();for(const K in ie)if(ie[K].location>=0){const Me=V[K];let Re=$[K];if(Re===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Re=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Re=M.instanceColor)),Me===void 0||Me.attribute!==Re||Re&&Me.data!==Re.data)return!0;q++}return o.attributesNum!==q||o.index!==H}function x(M,O,U,H){const V={},$=O.attributes;let q=0;const ie=U.getAttributes();for(const K in ie)if(ie[K].location>=0){let Me=$[K];Me===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Me=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Me=M.instanceColor));const Re={};Re.attribute=Me,Me&&Me.data&&(Re.data=Me.data),V[K]=Re,q++}o.attributes=V,o.attributesNum=q,o.index=H}function v(){const M=o.newAttributes;for(let O=0,U=M.length;O<U;O++)M[O]=0}function p(M){m(M,0)}function m(M,O){const U=o.newAttributes,H=o.enabledAttributes,V=o.attributeDivisors;U[M]=1,H[M]===0&&(s.enableVertexAttribArray(M),H[M]=1),V[M]!==O&&(s.vertexAttribDivisor(M,O),V[M]=O)}function g(){const M=o.newAttributes,O=o.enabledAttributes;for(let U=0,H=O.length;U<H;U++)O[U]!==M[U]&&(s.disableVertexAttribArray(U),O[U]=0)}function y(M,O,U,H,V,$,q){q===!0?s.vertexAttribIPointer(M,O,U,V,$):s.vertexAttribPointer(M,O,U,H,V,$)}function _(M,O,U,H){v();const V=H.attributes,$=U.getAttributes(),q=O.defaultAttributeValues;for(const ie in $){const K=$[ie];if(K.location>=0){let me=V[ie];if(me===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){const Me=me.normalized,Re=me.itemSize,$e=e.get(me);if($e===void 0)continue;const lt=$e.buffer,Z=$e.type,he=$e.bytesPerElement,be=Z===s.INT||Z===s.UNSIGNED_INT||me.gpuType===Pl;if(me.isInterleavedBufferAttribute){const z=me.data,ce=z.stride,Ne=me.offset;if(z.isInstancedInterleavedBuffer){for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze,z.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ze=0;ze<K.locationSize;ze++)p(K.location+ze);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let ze=0;ze<K.locationSize;ze++)y(K.location+ze,Re/K.locationSize,Z,Me,ce*he,(Ne+Re/K.locationSize*ze)*he,be)}else{if(me.isInstancedBufferAttribute){for(let z=0;z<K.locationSize;z++)m(K.location+z,me.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let z=0;z<K.locationSize;z++)p(K.location+z);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let z=0;z<K.locationSize;z++)y(K.location+z,Re/K.locationSize,Z,Me,Re*he,Re/K.locationSize*z*he,be)}}else if(q!==void 0){const Me=q[ie];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(K.location,Me);break;case 3:s.vertexAttrib3fv(K.location,Me);break;case 4:s.vertexAttrib4fv(K.location,Me);break;default:s.vertexAttrib1fv(K.location,Me)}}}}g()}function A(){I();for(const M in n){const O=n[M];for(const U in O){const H=O[U];for(const V in H)d(H[V].object),delete H[V];delete O[U]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const O=n[M.id];for(const U in O){const H=O[U];for(const V in H)d(H[V].object),delete H[V];delete O[U]}delete n[M.id]}function R(M){for(const O in n){const U=n[O];if(U[M.id]===void 0)continue;const H=U[M.id];for(const V in H)d(H[V].object),delete H[V];delete U[M.id]}}function I(){b(),a=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:g}}function Y0(s,e,t){let n;function i(c){n=c}function o(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function r(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];t.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let x=0;for(let v=0;v<h;v++)x+=d[v]*u[v];t.update(x,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function J0(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==Ln&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const I=R===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ci&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ii&&!I)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function Z0(s){const e=this;let t=null,n=0,i=!1,o=!1;const a=new Ui,r=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||x===null||x.length===0||o&&!p)o?d(null):c();else{const g=o?0:n,y=g*4;let _=m.clippingState||null;l.value=_,_=d(x,u,y,f);for(let A=0;A!==y;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,x){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,x!==!0||p===null){const m=f+v*4,g=u.matrixWorldInverse;r.getNormalMatrix(g),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(g,r),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function j0(s){let e=new WeakMap;function t(a,r){return r===Ur?a.mapping=Ls:r===kr&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Ur||r===kr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cf(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class Ul extends yd{constructor(e=-1,t=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,a=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ws=4,Xc=[.125,.215,.35,.446,.526,.582],Vi=20,er=new Ul,Yc=new Ve;let tr=null,nr=0,ir=0,sr=!1;const ki=(1+Math.sqrt(5))/2,fs=1/ki,Jc=[new E(-ki,fs,0),new E(ki,fs,0),new E(-fs,0,ki),new E(fs,0,ki),new E(0,ki,-fs),new E(0,ki,fs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){tr=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tr,nr,ir),this._renderer.xr.enabled=sr,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tr=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:ai,format:Ln,colorSpace:ks,depthBuffer:!1},i=Zc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(o)),this._blurMaterial=em(o,e,t)}return i}_compileMaterial(e){const t=new S(this._lodPlanes[0],e);this._renderer.compile(t,er)}_sceneToCubeUV(e,t,n,i){const r=new xn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Yc),d.toneMapping=wi,d.autoClear=!1;const f=new Ie({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),x=new S(new re,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(Yc),v=!0);for(let m=0;m<6;m++){const g=m%3;g===0?(r.up.set(0,l[m],0),r.lookAt(c[m],0,0)):g===1?(r.up.set(0,0,l[m]),r.lookAt(0,c[m],0)):(r.up.set(0,l[m],0),r.lookAt(0,0,c[m]));const y=this._cubeSize;Qo(i,g*y,m>2?y:0,y,y),d.setRenderTarget(i),v&&d.render(x,r),d.render(e,r)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ls||e.mapping===Ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new S(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const l=this._cubeSize;Qo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,er)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Jc[(i-o-1)%Jc.length];this._blur(e,o-1,o,a,r)}t.autoClear=n}_blur(e,t,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",o),this._halfBlur(a,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new S(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),v=o/x,p=isFinite(o)?1+Math.floor(d*v):Vi;p>Vi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vi}`);const m=[];let g=0;for(let R=0;R<Vi;++R){const I=R/v,b=Math.exp(-I*I/2);m.push(b),R===0?g+=b:R<p&&(g+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/g;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-n;const _=this._sizeLods[i],A=3*_*(i>y-ws?i-y+ws:0),T=4*(this._cubeSize-_);Qo(t,A,T,3*_,2*_),l.setRenderTarget(t),l.render(h,er)}}function Q0(s){const e=[],t=[],n=[];let i=s;const o=s-ws+1+Xc.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);t.push(r);let l=1/r;a>s-ws?l=Xc[a-s+ws-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,v=3,p=2,m=1,g=new Float32Array(v*x*f),y=new Float32Array(p*x*f),_=new Float32Array(m*x*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,I=T>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];g.set(b,v*x*T),y.set(u,p*x*T);const M=[T,T,T,T,T,T];_.set(M,m*x*T)}const A=new Wt;A.setAttribute("position",new Fn(g,v)),A.setAttribute("uv",new Fn(y,p)),A.setAttribute("faceIndex",new Fn(_,m)),e.push(A),i>ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zc(s,e,t){const n=new Dn(s,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function em(s,e,t){const n=new Float32Array(Vi),i=new E(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Qc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function tm(s){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Ur||l===kr,d=l===Ls||l===Ns;if(c||d){let h=e.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new gl(s)),h=c?t.fromEquirectangular(r,h):t.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||d&&f&&i(f)?(t===null&&(t=new gl(s)),h=c?t.fromEquirectangular(r):t.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),r.addEventListener("dispose",o),h.texture):null}}}return r}function i(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function nm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function im(s,e,t,n){const i={},o=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);for(const x in u.morphAttributes){const v=u.morphAttributes[x];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}u.removeEventListener("dispose",a),delete i[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const x in u)e.update(u[x],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const v=f[x];for(let p=0,m=v.length;p<m;p++)e.update(v[p],s.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,x=h.attributes.position;let v=0;if(f!==null){const g=f.array;v=f.version;for(let y=0,_=g.length;y<_;y+=3){const A=g[y+0],T=g[y+1],R=g[y+2];u.push(A,T,T,R,R,A)}}else if(x!==void 0){const g=x.array;v=x.version;for(let y=0,_=g.length/3-1;y<_;y+=3){const A=y+0,T=y+1,R=y+2;u.push(A,T,T,R,R,A)}}else return;const p=new(dd(u)?xd:gd)(u,1);p.version=v;const m=o.get(h);m&&e.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function sm(s,e,t){let n;function i(u){n=u}let o,a;function r(u){o=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*a),t.update(f,n,1)}function c(u,f,x){x!==0&&(s.drawElementsInstanced(n,f,o,u*a,x),t.update(f,n,x))}function d(u,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];t.update(p,n,1)}function h(u,f,x,v){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,x);let m=0;for(let g=0;g<x;g++)m+=f[g]*v[g];t.update(m,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function om(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=r*(o/3);break;case s.LINES:t.lines+=r*(o/2);break;case s.LINE_STRIP:t.lines+=r*(o-1);break;case s.LINE_LOOP:t.lines+=r*o;break;case s.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function am(s,e,t){const n=new WeakMap,i=new Tt;function o(a,r,l){const c=a.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let M=function(){I.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const x=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,p=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],g=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let _=0;x===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let A=r.attributes.position.count*_,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const R=new Float32Array(A*T*4*h),I=new fd(R,A,T,h);I.type=ii,I.needsUpdate=!0;const b=_*4;for(let O=0;O<h;O++){const U=m[O],H=g[O],V=y[O],$=A*T*4*O;for(let q=0;q<U.count;q++){const ie=q*b;x===!0&&(i.fromBufferAttribute(U,q),R[$+ie+0]=i.x,R[$+ie+1]=i.y,R[$+ie+2]=i.z,R[$+ie+3]=0),v===!0&&(i.fromBufferAttribute(H,q),R[$+ie+4]=i.x,R[$+ie+5]=i.y,R[$+ie+6]=i.z,R[$+ie+7]=0),p===!0&&(i.fromBufferAttribute(V,q),R[$+ie+8]=i.x,R[$+ie+9]=i.y,R[$+ie+10]=i.z,R[$+ie+11]=V.itemSize===4?i.w:1)}}u={count:h,texture:I,size:new B(A,T)},n.set(r,u),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const v=r.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function rm(s,e,t,n){let i=new WeakMap;function o(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}class Md extends hn{constructor(e,t,n,i,o,a,r,l,c,d=Ts){if(d!==Ts&&d!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ts&&(n=Ki),n===void 0&&d===Fs&&(n=Ds),super(null,i,o,a,r,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const bd=new hn,eh=new Md(1,1),wd=new fd,Ed=new Ku,Cd=new _d,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function Vs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=th[i];if(o===void 0&&(o=new Float32Array(i),th[i]=o),e!==0){n.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,s[a].toArray(o,r)}return o}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ea(s,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Vt(t,e)}}function hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Vt(t,e)}}function dm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Vt(t,e)}}function um(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;oh.set(n),s.uniformMatrix2fv(this.addr,!1,oh),Vt(t,n)}}function fm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;sh.set(n),s.uniformMatrix3fv(this.addr,!1,sh),Vt(t,n)}}function pm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;ih.set(n),s.uniformMatrix4fv(this.addr,!1,ih),Vt(t,n)}}function mm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Vt(t,e)}}function xm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Vt(t,e)}}function vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Vt(t,e)}}function ym(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _m(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Vt(t,e)}}function Sm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Vt(t,e)}}function Mm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Vt(t,e)}}function bm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(eh.compareFunction=hd,o=eh):o=bd,t.setTexture2D(e||o,i)}function wm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ed,i)}function Em(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cd,i)}function Cm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wd,i)}function Tm(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return dm;case 35674:return um;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return vm;case 5125:return ym;case 36294:return _m;case 36295:return Sm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Cm}}function Am(s,e){s.uniform1fv(this.addr,e)}function Rm(s,e){const t=Vs(e,this.size,2);s.uniform2fv(this.addr,t)}function Pm(s,e){const t=Vs(e,this.size,3);s.uniform3fv(this.addr,t)}function Om(s,e){const t=Vs(e,this.size,4);s.uniform4fv(this.addr,t)}function Im(s,e){const t=Vs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lm(s,e){const t=Vs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Nm(s,e){const t=Vs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Dm(s,e){s.uniform1iv(this.addr,e)}function Fm(s,e){s.uniform2iv(this.addr,e)}function Hm(s,e){s.uniform3iv(this.addr,e)}function Bm(s,e){s.uniform4iv(this.addr,e)}function Um(s,e){s.uniform1uiv(this.addr,e)}function km(s,e){s.uniform2uiv(this.addr,e)}function zm(s,e){s.uniform3uiv(this.addr,e)}function Gm(s,e){s.uniform4uiv(this.addr,e)}function Vm(s,e,t){const n=this.cache,i=e.length,o=Ea(t,i);Gt(n,o)||(s.uniform1iv(this.addr,o),Vt(n,o));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||bd,o[a])}function Wm(s,e,t){const n=this.cache,i=e.length,o=Ea(t,i);Gt(n,o)||(s.uniform1iv(this.addr,o),Vt(n,o));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ed,o[a])}function qm(s,e,t){const n=this.cache,i=e.length,o=Ea(t,i);Gt(n,o)||(s.uniform1iv(this.addr,o),Vt(n,o));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Cd,o[a])}function $m(s,e,t){const n=this.cache,i=e.length,o=Ea(t,i);Gt(n,o)||(s.uniform1iv(this.addr,o),Vt(n,o));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wd,o[a])}function Km(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Pm;case 35666:return Om;case 35674:return Im;case 35675:return Lm;case 35676:return Nm;case 5124:case 35670:return Dm;case 35667:case 35671:return Fm;case 35668:case 35672:return Hm;case 35669:case 35673:return Bm;case 5125:return Um;case 36294:return km;case 36295:return zm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return $m}}class Xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tm(t.type)}}class Ym{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}}class Jm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(e,t[r.id],n)}}}const or=/(\w+)(\])?(\[|\.)?/g;function ah(s,e){s.seq.push(e),s.map[e.id]=e}function Zm(s,e,t){const n=s.name,i=n.length;for(or.lastIndex=0;;){const o=or.exec(n),a=or.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){ah(t,c===void 0?new Xm(r,s,e):new Ym(r,s,e));break}else{let h=t.map[r];h===void 0&&(h=new Jm(r),ah(t,h)),t=h}}}class pa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=e.getActiveUniform(t,i),a=e.getUniformLocation(t,o.name);Zm(o,a,this)}}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,a=t.length;o!==a;++o){const r=t[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function rh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const jm=37297;let Qm=0;function eg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}const lh=new it;function tg(s){mt._getMatrix(lh,mt.workingColorSpace,s);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case wa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ch(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+eg(s.getShaderSource(e),a)}else return i}function ng(s,e){const t=tg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ig(s,e){let t;switch(e){case Kh:t="Linear";break;case Xh:t="Reinhard";break;case Yh:t="Cineon";break;case Rl:t="ACESFilmic";break;case Jh:t="AgX";break;case Zh:t="Neutral";break;case Cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new E;function sg(){mt.getLuminanceCoefficients(ea);const s=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function ag(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:s.getAttribLocation(e,a),locationSize:r}}return t}function ho(s){return s!==""}function hh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(s){return s.replace(lg,hg)}const cg=new Map;function hg(s,e){let t=ot[e];if(t===void 0){const n=cg.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}const dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(s){return s.replace(dg,ug)}function ug(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function fh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ls:case Ns:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function gg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $h:e="ENVMAP_BLENDING_MULTIPLY";break;case wu:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function xg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vg(s,e,t,n){const i=s.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=fg(t),c=pg(t),d=mg(t),h=gg(t),u=xg(t),f=og(t),x=ag(o),v=i.createProgram();let p,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?ot.tonemapping_pars_fragment:"",t.toneMapping!==wi?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=xl(a),a=hh(a,t),a=dh(a,t),r=xl(r),r=hh(r,t),r=dh(r,t),a=uh(a),r=uh(r),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+p+a,_=g+m+r,A=rh(i,i.VERTEX_SHADER,y),T=rh(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(O){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),H=i.getShaderInfoLog(A).trim(),V=i.getShaderInfoLog(T).trim();let $=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,T);else{const ie=ch(i,A,"vertex"),K=ch(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+U+`
`+ie+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||V==="")&&(q=!1);q&&(O.diagnostics={runnable:$,programLog:U,vertexShader:{log:H,prefix:p},fragmentShader:{log:V,prefix:m}})}i.deleteShader(A),i.deleteShader(T),I=new pa(i,v),b=rg(i,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}let yg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Sg(e),t.set(e,n)),n}}class Sg{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}}function Mg(s,e,t,n,i,o,a){const r=new Hl,l=new _g,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,O,U,H){const V=U.fog,$=H.geometry,q=b.isMeshStandardMaterial?U.environment:null,ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),K=ie&&ie.mapping===ba?ie.image.height:null,me=x[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Re=Me!==void 0?Me.length:0;let $e=0;$.morphAttributes.position!==void 0&&($e=1),$.morphAttributes.normal!==void 0&&($e=2),$.morphAttributes.color!==void 0&&($e=3);let lt,Z,he,be;if(me){const Ze=Vn[me];lt=Ze.vertexShader,Z=Ze.fragmentShader}else lt=b.vertexShader,Z=b.fragmentShader,l.update(b),he=l.getVertexShaderID(b),be=l.getFragmentShaderID(b);const z=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),Ne=H.isInstancedMesh===!0,ze=H.isBatchedMesh===!0,ke=!!b.map,Y=!!b.matcap,fe=!!ie,L=!!b.aoMap,Fe=!!b.lightMap,oe=!!b.bumpMap,Ae=!!b.normalMap,pe=!!b.displacementMap,Ke=!!b.emissiveMap,Oe=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,k=b.clearcoat>0,J=b.dispersion>0,se=b.iridescence>0,j=b.sheen>0,De=b.transmission>0,we=w&&!!b.anisotropyMap,Pe=k&&!!b.clearcoatMap,at=k&&!!b.clearcoatNormalMap,de=k&&!!b.clearcoatRoughnessMap,xe=se&&!!b.iridescenceMap,Ye=se&&!!b.iridescenceThicknessMap,Je=j&&!!b.sheenColorMap,Le=j&&!!b.sheenRoughnessMap,rt=!!b.specularMap,et=!!b.specularColorMap,St=!!b.specularIntensityMap,N=De&&!!b.transmissionMap,ye=De&&!!b.thicknessMap,X=!!b.gradientMap,ne=!!b.alphaMap,Ee=b.alphaTest>0,Te=!!b.alphaHash,tt=!!b.extensions;let Rt=wi;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Rt=s.toneMapping);const Pt={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:Z,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ze,batchingColor:ze&&H._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&H.instanceColor!==null,instancingMorph:Ne&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ks,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:Y,envMap:fe,envMapMode:fe&&ie.mapping,envMapCubeUVHeight:K,aoMap:L,lightMap:Fe,bumpMap:oe,normalMap:Ae,displacementMap:u&&pe,emissiveMap:Ke,normalMapObjectSpace:Ae&&b.normalMapType===Pu,normalMapTangentSpace:Ae&&b.normalMapType===cd,metalnessMap:Oe,roughnessMap:P,anisotropy:w,anisotropyMap:we,clearcoat:k,clearcoatMap:Pe,clearcoatNormalMap:at,clearcoatRoughnessMap:de,dispersion:J,iridescence:se,iridescenceMap:xe,iridescenceThicknessMap:Ye,sheen:j,sheenColorMap:Je,sheenRoughnessMap:Le,specularMap:rt,specularColorMap:et,specularIntensityMap:St,transmission:De,transmissionMap:N,thicknessMap:ye,gradientMap:X,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:Ee,alphaHash:Te,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:Fe&&v(b.lightMap.channel),bumpMapUv:oe&&v(b.bumpMap.channel),normalMapUv:Ae&&v(b.normalMap.channel),displacementMapUv:pe&&v(b.displacementMap.channel),emissiveMapUv:Ke&&v(b.emissiveMap.channel),metalnessMapUv:Oe&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:we&&v(b.anisotropyMap.channel),clearcoatMapUv:Pe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(b.sheenRoughnessMap.channel),specularMapUv:rt&&v(b.specularMap.channel),specularColorMapUv:et&&v(b.specularColorMap.channel),specularIntensityMapUv:St&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:ye&&v(b.thicknessMap.channel),alphaMapUv:ne&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ae||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(ke||ne),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ce,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:$e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:Ke&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ot,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&b.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)M.push(O),M.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(g(M,b),y(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),b.push(r.mask)}function _(b){const M=x[b.type];let O;if(M){const U=Vn[M];O=go.clone(U.uniforms)}else O=b.uniforms;return O}function A(b,M){let O;for(let U=0,H=d.length;U<H;U++){const V=d[U];if(V.cacheKey===M){O=V,++O.usedTimes;break}}return O===void 0&&(O=new vg(s,M,b,o),d.push(O)),O}function T(b){if(--b.usedTimes===0){const M=d.indexOf(b);d[M]=d[d.length-1],d.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:d,dispose:I}}function bg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function wg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ph(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mh(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function a(h,u,f,x,v,p){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:v,group:p},s[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function r(h,u,f,x,v,p){const m=a(h,u,f,x,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(h,u,f,x,v,p){const m=a(h,u,f,x,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,u){t.length>1&&t.sort(h||wg),n.length>1&&n.sort(u||ph),i.length>1&&i.sort(u||ph)}function d(){for(let h=e,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:d,sort:c}}function Eg(){let s=new WeakMap;function e(n,i){const o=s.get(n);let a;return o===void 0?(a=new mh,s.set(n,[a])):i>=o.length?(a=new mh,o.push(a)):a=o[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Cg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ve};break;case"SpotLight":t={position:new E,direction:new E,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new E,halfWidth:new E,halfHeight:new E};break}return s[e.id]=t,t}}}function Tg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ag=0;function Rg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Pg(s){const e=new Cg,t=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,o=new At,a=new At;function r(c){let d=0,h=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,x=0,v=0,p=0,m=0,g=0,y=0,_=0,A=0,T=0,R=0;c.sort(Rg);for(let b=0,M=c.length;b<M;b++){const O=c[b],U=O.color,H=O.intensity,V=O.distance,$=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)d+=U.r*H,h+=U.g*H,u+=U.b*H;else if(O.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(O.sh.coefficients[q],H);R++}else if(O.isDirectionalLight){const q=e.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ie=O.shadow,K=t.get(O);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=O.shadow.matrix,g++}n.directional[f]=q,f++}else if(O.isSpotLight){const q=e.get(O);q.position.setFromMatrixPosition(O.matrixWorld),q.color.copy(U).multiplyScalar(H),q.distance=V,q.coneCos=Math.cos(O.angle),q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),q.decay=O.decay,n.spot[v]=q;const ie=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,ie.updateMatrices(O),O.castShadow&&T++),n.spotLightMatrix[v]=ie.matrix,O.castShadow){const K=t.get(O);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=$,_++}v++}else if(O.isRectAreaLight){const q=e.get(O);q.color.copy(U).multiplyScalar(H),q.halfWidth.set(O.width*.5,0,0),q.halfHeight.set(0,O.height*.5,0),n.rectArea[p]=q,p++}else if(O.isPointLight){const q=e.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),q.distance=O.distance,q.decay=O.decay,O.castShadow){const ie=O.shadow,K=t.get(O);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,K.shadowCameraNear=ie.camera.near,K.shadowCameraFar=ie.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=O.shadow.matrix,y++}n.point[x]=q,x++}else if(O.isHemisphereLight){const q=e.get(O);q.skyColor.copy(O.color).multiplyScalar(H),q.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[m]=q,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==g||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=f,I.pointLength=x,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=g,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=R,n.version=Ag++)}function l(c,d){let h=0,u=0,f=0,x=0,v=0;const p=d.matrixWorldInverse;for(let m=0,g=c.length;m<g;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),h++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:r,setupView:l,state:n}}function gh(s){const e=new Pg(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function r(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Og(s){let e=new WeakMap;function t(i,o=0){const a=e.get(i);let r;return a===void 0?(r=new gh(s),e.set(i,[r])):o>=a.length?(r=new gh(s),a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}class Ig extends Gs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lg extends Gs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Fg(s,e,t){let n=new Bl;const i=new B,o=new B,a=new Tt,r=new Ig({depthPacking:Ru}),l=new Lg,c={},d=t.maxTextureSize,h={[Ci]:cn,[cn]:Ci,[Ot]:Ot},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Ng,fragmentShader:Dg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Wt;x.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new S(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let m=this.type;this.render=function(T,R,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),U=s.state;U.setBlending(oi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=m!==ei&&this.type===ei,V=m===ei&&this.type!==ei;for(let $=0,q=T.length;$<q;$++){const ie=T[$],K=ie.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const me=K.getFrameExtents();if(i.multiply(me),o.copy(K.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/me.x),i.x=o.x*me.x,K.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/me.y),i.y=o.y*me.y,K.mapSize.y=o.y)),K.map===null||H===!0||V===!0){const Re=this.type!==ei?{minFilter:Nn,magFilter:Nn}:{};K.map!==null&&K.map.dispose(),K.map=new Dn(i.x,i.y,Re),K.map.texture.name=ie.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const Me=K.getViewportCount();for(let Re=0;Re<Me;Re++){const $e=K.getViewport(Re);a.set(o.x*$e.x,o.y*$e.y,o.x*$e.z,o.y*$e.w),U.viewport(a),K.updateMatrices(ie,Re),n=K.getFrustum(),_(R,I,K.camera,ie,this.type)}K.isPointLightShadow!==!0&&this.type===ei&&g(K,I),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,M,O)};function g(T,R){const I=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,I,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,I,f,v,null)}function y(T,R,I,b){let M=null;const O=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)M=O;else if(M=I.isPointLight===!0?l:r,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=M.uuid,H=R.uuid;let V=c[U];V===void 0&&(V={},c[U]=V);let $=V[H];$===void 0&&($=M.clone(),V[H]=$,R.addEventListener("dispose",A)),M=$}if(M.visible=R.visible,M.wireframe=R.wireframe,b===ei?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=I}return M}function _(T,R,I,b,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const H=e.update(T),V=T.material;if(Array.isArray(V)){const $=H.groups;for(let q=0,ie=$.length;q<ie;q++){const K=$[q],me=V[K.materialIndex];if(me&&me.visible){const Me=y(T,me,b,M);T.onBeforeShadow(s,T,R,I,H,Me,K),s.renderBufferDirect(I,null,H,Me,T,K),T.onAfterShadow(s,T,R,I,H,Me,K)}}}else if(V.visible){const $=y(T,V,b,M);T.onBeforeShadow(s,T,R,I,H,$,null),s.renderBufferDirect(I,null,H,$,T,null),T.onAfterShadow(s,T,R,I,H,$,null)}}const U=T.children;for(let H=0,V=U.length;H<V;H++)_(U[H],R,I,b,M)}function A(T){T.target.removeEventListener("dispose",A);for(const I in c){const b=c[I],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Hg={[Ir]:Lr,[Nr]:Hr,[Dr]:Br,[Is]:Fr,[Lr]:Ir,[Hr]:Nr,[Br]:Dr,[Fr]:Is};function Bg(s,e){function t(){let N=!1;const ye=new Tt;let X=null;const ne=new Tt(0,0,0,0);return{setMask:function(Ee){X!==Ee&&!N&&(s.colorMask(Ee,Ee,Ee,Ee),X=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,Te,tt,Rt,Pt){Pt===!0&&(Ee*=Rt,Te*=Rt,tt*=Rt),ye.set(Ee,Te,tt,Rt),ne.equals(ye)===!1&&(s.clearColor(Ee,Te,tt,Rt),ne.copy(ye))},reset:function(){N=!1,X=null,ne.set(-1,0,0,0)}}}function n(){let N=!1,ye=!1,X=null,ne=null,Ee=null;return{setReversed:function(Te){if(ye!==Te){const tt=e.get("EXT_clip_control");ye?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);const Rt=Ee;Ee=null,this.setClear(Rt)}ye=Te},getReversed:function(){return ye},setTest:function(Te){Te?z(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Te){X!==Te&&!N&&(s.depthMask(Te),X=Te)},setFunc:function(Te){if(ye&&(Te=Hg[Te]),ne!==Te){switch(Te){case Ir:s.depthFunc(s.NEVER);break;case Lr:s.depthFunc(s.ALWAYS);break;case Nr:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case Dr:s.depthFunc(s.EQUAL);break;case Fr:s.depthFunc(s.GEQUAL);break;case Hr:s.depthFunc(s.GREATER);break;case Br:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=Te}},setLocked:function(Te){N=Te},setClear:function(Te){Ee!==Te&&(ye&&(Te=1-Te),s.clearDepth(Te),Ee=Te)},reset:function(){N=!1,X=null,ne=null,Ee=null,ye=!1}}}function i(){let N=!1,ye=null,X=null,ne=null,Ee=null,Te=null,tt=null,Rt=null,Pt=null;return{setTest:function(Ze){N||(Ze?z(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(Ze){ye!==Ze&&!N&&(s.stencilMask(Ze),ye=Ze)},setFunc:function(Ze,Zt,pn){(X!==Ze||ne!==Zt||Ee!==pn)&&(s.stencilFunc(Ze,Zt,pn),X=Ze,ne=Zt,Ee=pn)},setOp:function(Ze,Zt,pn){(Te!==Ze||tt!==Zt||Rt!==pn)&&(s.stencilOp(Ze,Zt,pn),Te=Ze,tt=Zt,Rt=pn)},setLocked:function(Ze){N=Ze},setClear:function(Ze){Pt!==Ze&&(s.clearStencil(Ze),Pt=Ze)},reset:function(){N=!1,ye=null,X=null,ne=null,Ee=null,Te=null,tt=null,Rt=null,Pt=null}}}const o=new t,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],x=null,v=!1,p=null,m=null,g=null,y=null,_=null,A=null,T=null,R=new Ve(0,0,0),I=0,b=!1,M=null,O=null,U=null,H=null,V=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ie=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ie>=2);let me=null,Me={};const Re=s.getParameter(s.SCISSOR_BOX),$e=s.getParameter(s.VIEWPORT),lt=new Tt().fromArray(Re),Z=new Tt().fromArray($e);function he(N,ye,X,ne){const Ee=new Uint8Array(4),Te=s.createTexture();s.bindTexture(N,Te),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<X;tt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ye+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Te}const be={};be[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),z(s.DEPTH_TEST),a.setFunc(Is),oe(!1),Ae(bc),z(s.CULL_FACE),L(oi);function z(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function ce(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function Ne(N,ye){return h[N]!==ye?(s.bindFramebuffer(N,ye),h[N]=ye,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ye),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function ze(N,ye){let X=f,ne=!1;if(N){X=u.get(ye),X===void 0&&(X=[],u.set(ye,X));const Ee=N.textures;if(X.length!==Ee.length||X[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,tt=Ee.length;Te<tt;Te++)X[Te]=s.COLOR_ATTACHMENT0+Te;X.length=Ee.length,ne=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,ne=!0);ne&&s.drawBuffers(X)}function ke(N){return x!==N?(s.useProgram(N),x=N,!0):!1}const Y={[Gi]:s.FUNC_ADD,[ru]:s.FUNC_SUBTRACT,[lu]:s.FUNC_REVERSE_SUBTRACT};Y[cu]=s.MIN,Y[hu]=s.MAX;const fe={[du]:s.ZERO,[uu]:s.ONE,[fu]:s.SRC_COLOR,[Pr]:s.SRC_ALPHA,[yu]:s.SRC_ALPHA_SATURATE,[xu]:s.DST_COLOR,[mu]:s.DST_ALPHA,[pu]:s.ONE_MINUS_SRC_COLOR,[Or]:s.ONE_MINUS_SRC_ALPHA,[vu]:s.ONE_MINUS_DST_COLOR,[gu]:s.ONE_MINUS_DST_ALPHA,[_u]:s.CONSTANT_COLOR,[Su]:s.ONE_MINUS_CONSTANT_COLOR,[Mu]:s.CONSTANT_ALPHA,[bu]:s.ONE_MINUS_CONSTANT_ALPHA};function L(N,ye,X,ne,Ee,Te,tt,Rt,Pt,Ze){if(N===oi){v===!0&&(ce(s.BLEND),v=!1);return}if(v===!1&&(z(s.BLEND),v=!0),N!==au){if(N!==p||Ze!==b){if((m!==Gi||_!==Gi)&&(s.blendEquation(s.FUNC_ADD),m=Gi,_=Gi),Ze)switch(N){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dn:s.blendFunc(s.ONE,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,y=null,A=null,T=null,R.set(0,0,0),I=0,p=N,b=Ze}return}Ee=Ee||ye,Te=Te||X,tt=tt||ne,(ye!==m||Ee!==_)&&(s.blendEquationSeparate(Y[ye],Y[Ee]),m=ye,_=Ee),(X!==g||ne!==y||Te!==A||tt!==T)&&(s.blendFuncSeparate(fe[X],fe[ne],fe[Te],fe[tt]),g=X,y=ne,A=Te,T=tt),(Rt.equals(R)===!1||Pt!==I)&&(s.blendColor(Rt.r,Rt.g,Rt.b,Pt),R.copy(Rt),I=Pt),p=N,b=!1}function Fe(N,ye){N.side===Ot?ce(s.CULL_FACE):z(s.CULL_FACE);let X=N.side===cn;ye&&(X=!X),oe(X),N.blending===Cs&&N.transparent===!1?L(oi):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),o.setMask(N.colorWrite);const ne=N.stencilWrite;r.setTest(ne),ne&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?z(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function Ae(N){N!==iu?(z(s.CULL_FACE),N!==O&&(N===bc?s.cullFace(s.BACK):N===su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),O=N}function pe(N){N!==U&&(q&&s.lineWidth(N),U=N)}function Ke(N,ye,X){N?(z(s.POLYGON_OFFSET_FILL),(H!==ye||V!==X)&&(s.polygonOffset(ye,X),H=ye,V=X)):ce(s.POLYGON_OFFSET_FILL)}function Oe(N){N?z(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+$-1),me!==N&&(s.activeTexture(N),me=N)}function w(N,ye,X){X===void 0&&(me===null?X=s.TEXTURE0+$-1:X=me);let ne=Me[X];ne===void 0&&(ne={type:void 0,texture:void 0},Me[X]=ne),(ne.type!==N||ne.texture!==ye)&&(me!==X&&(s.activeTexture(X),me=X),s.bindTexture(N,ye||be[N]),ne.type=N,ne.texture=ye)}function k(){const N=Me[me];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(N){lt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function Le(N){Z.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function rt(N,ye){let X=c.get(ye);X===void 0&&(X=new WeakMap,c.set(ye,X));let ne=X.get(N);ne===void 0&&(ne=s.getUniformBlockIndex(ye,N.name),X.set(N,ne))}function et(N,ye){const ne=c.get(ye).get(N);l.get(ye)!==ne&&(s.uniformBlockBinding(ye,ne,N.__bindingPointIndex),l.set(ye,ne))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},me=null,Me={},h={},u=new WeakMap,f=[],x=null,v=!1,p=null,m=null,g=null,y=null,_=null,A=null,T=null,R=new Ve(0,0,0),I=0,b=!1,M=null,O=null,U=null,H=null,V=null,lt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:z,disable:ce,bindFramebuffer:Ne,drawBuffers:ze,useProgram:ke,setBlending:L,setMaterial:Fe,setFlipSided:oe,setCullFace:Ae,setLineWidth:pe,setPolygonOffset:Ke,setScissorTest:Oe,activeTexture:P,bindTexture:w,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:se,texImage2D:xe,texImage3D:Ye,updateUBOMapping:rt,uniformBlockBinding:et,texStorage2D:at,texStorage3D:de,texSubImage2D:j,texSubImage3D:De,compressedTexSubImage2D:we,compressedTexSubImage3D:Pe,scissor:Je,viewport:Le,reset:St}}function xh(s,e,t,n){const i=Ug(n);switch(t){case nd:return s*e;case sd:return s*e;case od:return s*e*2;case ad:return s*e/i.components*i.byteLength;case Ll:return s*e/i.components*i.byteLength;case rd:return s*e*2/i.components*i.byteLength;case Nl:return s*e*2/i.components*i.byteLength;case id:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case Dl:return s*e*4/i.components*i.byteLength;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case da:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vr:case qr:return Math.max(s,16)*Math.max(e,8)/4;case Gr:case Wr:return Math.max(s,8)*Math.max(e,8)/2;case $r:case Kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fa:case cl:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ld:case dl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ul:case fl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(s){switch(s){case ci:case Qh:return{byteLength:1,components:1};case mo:case ed:case ai:return{byteLength:2,components:1};case Ol:case Il:return{byteLength:2,components:4};case Ki:case Pl:case ii:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function kg(s,e,t,n,i,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new B,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return f?new OffscreenCanvas(P,w):xa("canvas")}function v(P,w,k){let J=1;const se=Oe(P);if((se.width>k||se.height>k)&&(J=k/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(J*se.width),De=Math.floor(J*se.height);h===void 0&&(h=x(j,De));const we=w?x(j,De):h;return we.width=j,we.height=De,we.getContext("2d").drawImage(P,0,0,j,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+De+")."),we}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,w,k,J,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=w;if(w===s.RED&&(k===s.FLOAT&&(j=s.R32F),k===s.HALF_FLOAT&&(j=s.R16F),k===s.UNSIGNED_BYTE&&(j=s.R8)),w===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.R8UI),k===s.UNSIGNED_SHORT&&(j=s.R16UI),k===s.UNSIGNED_INT&&(j=s.R32UI),k===s.BYTE&&(j=s.R8I),k===s.SHORT&&(j=s.R16I),k===s.INT&&(j=s.R32I)),w===s.RG&&(k===s.FLOAT&&(j=s.RG32F),k===s.HALF_FLOAT&&(j=s.RG16F),k===s.UNSIGNED_BYTE&&(j=s.RG8)),w===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RG8UI),k===s.UNSIGNED_SHORT&&(j=s.RG16UI),k===s.UNSIGNED_INT&&(j=s.RG32UI),k===s.BYTE&&(j=s.RG8I),k===s.SHORT&&(j=s.RG16I),k===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGB8UI),k===s.UNSIGNED_SHORT&&(j=s.RGB16UI),k===s.UNSIGNED_INT&&(j=s.RGB32UI),k===s.BYTE&&(j=s.RGB8I),k===s.SHORT&&(j=s.RGB16I),k===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),k===s.UNSIGNED_INT&&(j=s.RGBA32UI),k===s.BYTE&&(j=s.RGBA8I),k===s.SHORT&&(j=s.RGBA16I),k===s.INT&&(j=s.RGBA32I)),w===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),w===s.RGBA){const De=se?wa:mt.getTransfer(J);k===s.FLOAT&&(j=s.RGBA32F),k===s.HALF_FLOAT&&(j=s.RGBA16F),k===s.UNSIGNED_BYTE&&(j=De===wt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,w){let k;return P?w===null||w===Ki||w===Ds?k=s.DEPTH24_STENCIL8:w===ii?k=s.DEPTH32F_STENCIL8:w===mo&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===Ds?k=s.DEPTH_COMPONENT24:w===ii?k=s.DEPTH_COMPONENT32F:w===mo&&(k=s.DEPTH_COMPONENT16),k}function A(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){const w=P.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&d.delete(w)}function R(P){const w=P.target;w.removeEventListener("dispose",R),M(w)}function I(P){const w=n.get(P);if(w.__webglInit===void 0)return;const k=P.source,J=u.get(k);if(J){const se=J[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(P),Object.keys(J).length===0&&u.delete(k)}n.remove(P)}function b(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const k=P.source,J=u.get(k);delete J[w.__cacheKey],a.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let se=0;se<w.__webglFramebuffer[J].length;se++)s.deleteFramebuffer(w.__webglFramebuffer[J][se]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=P.textures;for(let J=0,se=k.length;J<se;J++){const j=n.get(k[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(P)}let O=0;function U(){O=0}function H(){const P=O;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),O+=1,P}function V(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function $(P,w){const k=n.get(P);if(P.isVideoTexture&&pe(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,P,w);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+w)}function q(P,w){const k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+w)}function ie(P,w){const k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,w);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+w)}function K(P,w){const k=n.get(P);if(P.version>0&&k.__version!==P.version){he(k,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+w)}const me={[Yt]:s.REPEAT,[Wi]:s.CLAMP_TO_EDGE,[zr]:s.MIRRORED_REPEAT},Me={[Nn]:s.NEAREST,[Tu]:s.NEAREST_MIPMAP_NEAREST,[No]:s.NEAREST_MIPMAP_LINEAR,[qn]:s.LINEAR,[Oa]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},Re={[Ou]:s.NEVER,[Hu]:s.ALWAYS,[Iu]:s.LESS,[hd]:s.LEQUAL,[Lu]:s.EQUAL,[Fu]:s.GEQUAL,[Nu]:s.GREATER,[Du]:s.NOTEQUAL};function $e(P,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===Oa||w.magFilter===No||w.magFilter===qi||w.minFilter===qn||w.minFilter===Oa||w.minFilter===No||w.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,me[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,me[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,me[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Me[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==No&&w.minFilter!==qi||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function lt(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));const J=w.source;let se=u.get(J);se===void 0&&(se={},u.set(J,se));const j=V(w);if(j!==P.__cacheKey){se[j]===void 0&&(se[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),se[j].usedTimes++;const De=se[P.__cacheKey];De!==void 0&&(se[P.__cacheKey].usedTimes--,De.usedTimes===0&&b(w)),P.__cacheKey=j,P.__webglTexture=se[j].texture}return k}function Z(P,w,k){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const se=lt(P,w),j=w.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+k);const De=n.get(j);if(j.version!==De.__version||se===!0){t.activeTexture(s.TEXTURE0+k);const we=mt.getPrimaries(mt.workingColorSpace),Pe=w.colorSpace===Mi?null:mt.getPrimaries(w.colorSpace),at=w.colorSpace===Mi||we===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let de=v(w.image,!1,i.maxTextureSize);de=Ke(w,de);const xe=o.convert(w.format,w.colorSpace),Ye=o.convert(w.type);let Je=y(w.internalFormat,xe,Ye,w.colorSpace,w.isVideoTexture);$e(J,w);let Le;const rt=w.mipmaps,et=w.isVideoTexture!==!0,St=De.__version===void 0||se===!0,N=j.dataReady,ye=A(w,de);if(w.isDepthTexture)Je=_(w.format===Fs,w.type),St&&(et?t.texStorage2D(s.TEXTURE_2D,1,Je,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Je,de.width,de.height,0,xe,Ye,null));else if(w.isDataTexture)if(rt.length>0){et&&St&&t.texStorage2D(s.TEXTURE_2D,ye,Je,rt[0].width,rt[0].height);for(let X=0,ne=rt.length;X<ne;X++)Le=rt[X],et?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Le.width,Le.height,xe,Ye,Le.data):t.texImage2D(s.TEXTURE_2D,X,Je,Le.width,Le.height,0,xe,Ye,Le.data);w.generateMipmaps=!1}else et?(St&&t.texStorage2D(s.TEXTURE_2D,ye,Je,de.width,de.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de.width,de.height,xe,Ye,de.data)):t.texImage2D(s.TEXTURE_2D,0,Je,de.width,de.height,0,xe,Ye,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){et&&St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Je,rt[0].width,rt[0].height,de.depth);for(let X=0,ne=rt.length;X<ne;X++)if(Le=rt[X],w.format!==Ln)if(xe!==null)if(et){if(N)if(w.layerUpdates.size>0){const Ee=xh(Le.width,Le.height,w.format,w.type);for(const Te of w.layerUpdates){const tt=Le.data.subarray(Te*Ee/Le.data.BYTES_PER_ELEMENT,(Te+1)*Ee/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,Te,Le.width,Le.height,1,xe,tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Le.width,Le.height,de.depth,xe,Le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Je,Le.width,Le.height,de.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Le.width,Le.height,de.depth,xe,Ye,Le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Je,Le.width,Le.height,de.depth,0,xe,Ye,Le.data)}else{et&&St&&t.texStorage2D(s.TEXTURE_2D,ye,Je,rt[0].width,rt[0].height);for(let X=0,ne=rt.length;X<ne;X++)Le=rt[X],w.format!==Ln?xe!==null?et?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,Le.width,Le.height,xe,Le.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Le.width,Le.height,xe,Ye,Le.data):t.texImage2D(s.TEXTURE_2D,X,Je,Le.width,Le.height,0,xe,Ye,Le.data)}else if(w.isDataArrayTexture)if(et){if(St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Je,de.width,de.height,de.depth),N)if(w.layerUpdates.size>0){const X=xh(de.width,de.height,w.format,w.type);for(const ne of w.layerUpdates){const Ee=de.data.subarray(ne*X/de.data.BYTES_PER_ELEMENT,(ne+1)*X/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,de.width,de.height,1,xe,Ye,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,xe,Ye,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,de.width,de.height,de.depth,0,xe,Ye,de.data);else if(w.isData3DTexture)et?(St&&t.texStorage3D(s.TEXTURE_3D,ye,Je,de.width,de.height,de.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,xe,Ye,de.data)):t.texImage3D(s.TEXTURE_3D,0,Je,de.width,de.height,de.depth,0,xe,Ye,de.data);else if(w.isFramebufferTexture){if(St)if(et)t.texStorage2D(s.TEXTURE_2D,ye,Je,de.width,de.height);else{let X=de.width,ne=de.height;for(let Ee=0;Ee<ye;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Je,X,ne,0,xe,Ye,null),X>>=1,ne>>=1}}else if(rt.length>0){if(et&&St){const X=Oe(rt[0]);t.texStorage2D(s.TEXTURE_2D,ye,Je,X.width,X.height)}for(let X=0,ne=rt.length;X<ne;X++)Le=rt[X],et?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,xe,Ye,Le):t.texImage2D(s.TEXTURE_2D,X,Je,xe,Ye,Le);w.generateMipmaps=!1}else if(et){if(St){const X=Oe(de);t.texStorage2D(s.TEXTURE_2D,ye,Je,X.width,X.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ye,de)}else t.texImage2D(s.TEXTURE_2D,0,Je,xe,Ye,de);p(w)&&m(J),De.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function he(P,w,k){if(w.image.length!==6)return;const J=lt(P,w),se=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const j=n.get(se);if(se.version!==j.__version||J===!0){t.activeTexture(s.TEXTURE0+k);const De=mt.getPrimaries(mt.workingColorSpace),we=w.colorSpace===Mi?null:mt.getPrimaries(w.colorSpace),Pe=w.colorSpace===Mi||De===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const at=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!at&&!de?xe[ne]=v(w.image[ne],!0,i.maxCubemapSize):xe[ne]=de?w.image[ne].image:w.image[ne],xe[ne]=Ke(w,xe[ne]);const Ye=xe[0],Je=o.convert(w.format,w.colorSpace),Le=o.convert(w.type),rt=y(w.internalFormat,Je,Le,w.colorSpace),et=w.isVideoTexture!==!0,St=j.__version===void 0||J===!0,N=se.dataReady;let ye=A(w,Ye);$e(s.TEXTURE_CUBE_MAP,w);let X;if(at){et&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,rt,Ye.width,Ye.height);for(let ne=0;ne<6;ne++){X=xe[ne].mipmaps;for(let Ee=0;Ee<X.length;Ee++){const Te=X[Ee];w.format!==Ln?Je!==null?et?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Te.width,Te.height,Je,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,rt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Te.width,Te.height,Je,Le,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,rt,Te.width,Te.height,0,Je,Le,Te.data)}}}else{if(X=w.mipmaps,et&&St){X.length>0&&ye++;const ne=Oe(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,rt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(de){et?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Je,Le,xe[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,xe[ne].width,xe[ne].height,0,Je,Le,xe[ne].data);for(let Ee=0;Ee<X.length;Ee++){const tt=X[Ee].image[ne].image;et?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,tt.width,tt.height,Je,Le,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,rt,tt.width,tt.height,0,Je,Le,tt.data)}}else{et?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Je,Le,xe[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,Je,Le,xe[ne]);for(let Ee=0;Ee<X.length;Ee++){const Te=X[Ee];et?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,Je,Le,Te.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,rt,Je,Le,Te.image[ne])}}}p(w)&&m(s.TEXTURE_CUBE_MAP),j.__version=se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function be(P,w,k,J,se,j){const De=o.convert(k.format,k.colorSpace),we=o.convert(k.type),Pe=y(k.internalFormat,De,we,k.colorSpace),at=n.get(w),de=n.get(k);if(de.__renderTarget=w,!at.__hasExternalTextures){const xe=Math.max(1,w.width>>j),Ye=Math.max(1,w.height>>j);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Pe,xe,Ye,w.depth,0,De,we,null):t.texImage2D(se,j,Pe,xe,Ye,0,De,we,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ae(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,se,de.__webglTexture,0,oe(w)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,se,de.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(P,w,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,se=J&&J.isDepthTexture?J.type:null,j=_(w.stencilBuffer,se),De=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=oe(w);Ae(w)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,j,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,j,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,j,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,P)}else{const J=w.textures;for(let se=0;se<J.length;se++){const j=J[se],De=o.convert(j.format,j.colorSpace),we=o.convert(j.type),Pe=y(j.internalFormat,De,we,j.colorSpace),at=oe(w);k&&Ae(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Pe,w.width,w.height):Ae(w)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Pe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);const se=J.__webglTexture,j=oe(w);if(w.depthTexture.format===Ts)Ae(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(w.depthTexture.format===Fs)Ae(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ne(P){const w=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ce(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),z(w.__webglDepthbuffer[J],P,!1);else{const se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),z(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(P,w,k){const J=n.get(P);w!==void 0&&be(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ne(P)}function ke(P){const w=P.texture,k=n.get(P),J=n.get(w);P.addEventListener("dispose",R);const se=P.textures,j=P.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[we]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)k.__webglFramebuffer[we][Pe]=s.createFramebuffer()}else k.__webglFramebuffer[we]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)k.__webglFramebuffer[we]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(De)for(let we=0,Pe=se.length;we<Pe;we++){const at=n.get(se[we]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Ae(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let we=0;we<se.length;we++){const Pe=se[we];k.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[we]);const at=o.convert(Pe.format,Pe.colorSpace),de=o.convert(Pe.type),xe=y(Pe.internalFormat,at,de,Pe.colorSpace,P.isXRRenderTarget===!0),Ye=oe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,xe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,k.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),z(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),$e(s.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)be(k.__webglFramebuffer[we][Pe],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe);else be(k.__webglFramebuffer[we],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let we=0,Pe=se.length;we<Pe;we++){const at=se[we],de=n.get(at);t.bindTexture(s.TEXTURE_2D,de.__webglTexture),$e(s.TEXTURE_2D,at),be(k.__webglFramebuffer,P,at,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),p(at)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let we=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,J.__webglTexture),$e(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)be(k.__webglFramebuffer[Pe],P,w,s.COLOR_ATTACHMENT0,we,Pe);else be(k.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,we,0);p(w)&&m(we),t.unbindTexture()}P.depthBuffer&&Ne(P)}function Y(P){const w=P.textures;for(let k=0,J=w.length;k<J;k++){const se=w[k];if(p(se)){const j=g(P),De=n.get(se).__webglTexture;t.bindTexture(j,De),m(j),t.unbindTexture()}}}const fe=[],L=[];function Fe(P){if(P.samples>0){if(Ae(P)===!1){const w=P.textures,k=P.width,J=P.height;let se=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(P),we=w.length>1;if(we)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),we){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const at=n.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,k,J,0,0,k,J,se,s.NEAREST),l===!0&&(fe.length=0,L.length=0,fe.push(s.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(fe.push(j),L.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const at=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,at,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function oe(P){return Math.min(i.maxSamples,P.samples)}function Ae(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(P){const w=a.render.frame;d.get(P)!==w&&(d.set(P,w),P.update())}function Ke(P,w){const k=P.colorSpace,J=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==ks&&k!==Mi&&(mt.getTransfer(k)===wt?(J!==Ln||se!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=ie,this.setTextureCube=K,this.rebindTextures=ze,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ae}function zg(s,e){function t(n,i=Mi){let o;const a=mt.getTransfer(i);if(n===ci)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===td)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return s.BYTE;if(n===ed)return s.SHORT;if(n===mo)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===Ki)return s.UNSIGNED_INT;if(n===ii)return s.FLOAT;if(n===ai)return s.HALF_FLOAT;if(n===nd)return s.ALPHA;if(n===id)return s.RGB;if(n===Ln)return s.RGBA;if(n===sd)return s.LUMINANCE;if(n===od)return s.LUMINANCE_ALPHA;if(n===Ts)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===ad)return s.RED;if(n===Ll)return s.RED_INTEGER;if(n===rd)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===ca||n===ha||n===da||n===ua)if(a===wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gr||n===Vr||n===Wr||n===qr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Gr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$r||n===Kr||n===Xr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===$r||n===Kr)return a===wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Xr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yr||n===Jr||n===Zr||n===jr||n===Qr||n===el||n===tl||n===nl||n===il||n===sl||n===ol||n===al||n===rl||n===ll)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Yr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===cl||n===hl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===fa)return a===wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===dl||n===ul||n===fl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===fa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Gg extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xe extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new hn,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new rn({vertexShader:Wg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S(new st(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kg extends zs{constructor(e,t){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,x=null;const v=new $g,p=t.getContextAttributes();let m=null,g=null;const y=[],_=[],A=new B;let T=null;const R=new xn;R.viewport=new Tt;const I=new xn;I.viewport=new Tt;const b=[R,I],M=new Gg;let O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=y[Z];return he===void 0&&(he=new ar,y[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=y[Z];return he===void 0&&(he=new ar,y[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=y[Z];return he===void 0&&(he=new ar,y[Z]=he),he.getHandSpace()};function H(Z){const he=_.indexOf(Z.inputSource);if(he===-1)return;const be=y[he];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<y.length;Z++){const he=_[Z];he!==null&&(_[Z]=null,y[Z].disconnect(he))}O=null,U=null,v.reset(),e.setRenderTarget(m),f=null,u=null,h=null,i=null,g=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const he={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Dn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let he=null,be=null,z=null;p.depth&&(z=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=p.stencil?Fs:Ts,be=p.stencil?Ds:Ki);const ce={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:o};h=new XRWebGLBinding(i,t),u=h.createProjectionLayer(ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Dn(u.textureWidth,u.textureHeight,{format:Ln,type:ci,depthTexture:new Md(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Z){for(let he=0;he<Z.removed.length;he++){const be=Z.removed[he],z=_.indexOf(be);z>=0&&(_[z]=null,y[z].disconnect(be))}for(let he=0;he<Z.added.length;he++){const be=Z.added[he];let z=_.indexOf(be);if(z===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=_.length){_.push(be),z=Ne;break}else if(_[Ne]===null){_[Ne]=be,z=Ne;break}if(z===-1)break}const ce=y[z];ce&&ce.connect(be)}}const q=new E,ie=new E;function K(Z,he,be){q.setFromMatrixPosition(he.matrixWorld),ie.setFromMatrixPosition(be.matrixWorld);const z=q.distanceTo(ie),ce=he.projectionMatrix.elements,Ne=be.projectionMatrix.elements,ze=ce[14]/(ce[10]-1),ke=ce[14]/(ce[10]+1),Y=(ce[9]+1)/ce[5],fe=(ce[9]-1)/ce[5],L=(ce[8]-1)/ce[0],Fe=(Ne[8]+1)/Ne[0],oe=ze*L,Ae=ze*Fe,pe=z/(-L+Fe),Ke=pe*-L;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ke),Z.translateZ(pe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Oe=ze+pe,P=ke+pe,w=oe-Ke,k=Ae+(z-Ke),J=Y*ke/P*Oe,se=fe*ke/P*Oe;Z.projectionMatrix.makePerspective(w,k,J,se,Oe,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function me(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let he=Z.near,be=Z.far;v.texture!==null&&(v.depthNear>0&&(he=v.depthNear),v.depthFar>0&&(be=v.depthFar)),M.near=I.near=R.near=he,M.far=I.far=R.far=be,(O!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,U=M.far),R.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;const z=Z.parent,ce=M.cameras;me(M,z);for(let Ne=0;Ne<ce.length;Ne++)me(ce[Ne],z);ce.length===2?K(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),Me(Z,M,z)};function Me(Z,he,be){be===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ml*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Re=null;function $e(Z,he){if(d=he.getViewerPose(c||a),x=he,d!==null){const be=d.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let z=!1;be.length!==M.cameras.length&&(M.cameras.length=0,z=!0);for(let Ne=0;Ne<be.length;Ne++){const ze=be[Ne];let ke=null;if(f!==null)ke=f.getViewport(ze);else{const fe=h.getViewSubImage(u,ze);ke=fe.viewport,Ne===0&&(e.setRenderTargetTextures(g,fe.colorTexture,u.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(g))}let Y=b[Ne];Y===void 0&&(Y=new xn,Y.layers.enable(Ne),Y.viewport=new Tt,b[Ne]=Y),Y.matrix.fromArray(ze.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ze.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ke.x,ke.y,ke.width,ke.height),Ne===0&&(M.matrix.copy(Y.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),z===!0&&M.cameras.push(Y)}const ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")){const Ne=h.getDepthInformation(be[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(e,Ne,i.renderState)}}for(let be=0;be<y.length;be++){const z=_[be],ce=y[be];z!==null&&ce!==void 0&&ce.update(z,he,c||a)}Re&&Re(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),x=null}const lt=new Sd;lt.setAnimationLoop($e),this.setAnimationLoop=function(Z){Re=Z},this.dispose=function(){}}}const Hi=new Un,Xg=new At;function Yg(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,g,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?l(p,m,g,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const g=e.get(m),y=g.envMap,_=g.envMapRotation;y&&(p.envMap.value=y,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),p.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Hi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,g,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*g,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,g){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const g=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jg(s,e,t,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){const _=y.program;n.uniformBlockBinding(g,_)}function c(g,y){let _=i[g.id];_===void 0&&(x(g),_=d(g),i[g.id]=_,g.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(g,A);const T=e.render.frame;o[g.id]!==T&&(u(g),o[g.id]=T)}function d(g){const y=h();g.__bindingPointIndex=y;const _=s.createBuffer(),A=g.__size,T=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let g=0;g<r;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(g){const y=i[g.id],_=g.uniforms,A=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,R=_.length;T<R;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=I.length;b<M;b++){const O=I[b];if(f(O,T,b,A)===!0){const U=O.__offset,H=Array.isArray(O.value)?O.value:[O.value];let V=0;for(let $=0;$<H.length;$++){const q=H[$],ie=v(q);typeof q=="number"||typeof q=="boolean"?(O.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,U+V,O.__data)):q.isMatrix3?(O.__data[0]=q.elements[0],O.__data[1]=q.elements[1],O.__data[2]=q.elements[2],O.__data[3]=0,O.__data[4]=q.elements[3],O.__data[5]=q.elements[4],O.__data[6]=q.elements[5],O.__data[7]=0,O.__data[8]=q.elements[6],O.__data[9]=q.elements[7],O.__data[10]=q.elements[8],O.__data[11]=0):(q.toArray(O.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(g,y,_,A){const T=g.value,R=y+"_"+_;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{const I=A[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function x(g){const y=g.uniforms;let _=0;const A=16;for(let R=0,I=y.length;R<I;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,O=b.length;M<O;M++){const U=b[M],H=Array.isArray(U.value)?U.value:[U.value];for(let V=0,$=H.length;V<$;V++){const q=H[V],ie=v(q),K=_%A,me=K%ie.boundary,Me=K+me;_+=me,Me!==0&&A-Me<ie.storage&&(_+=A-Me),U.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ie.storage}}}const T=_%A;return T>0&&(_+=A-T),g.__size=_,g.__cache={},this}function v(g){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function p(g){const y=g.target;y.removeEventListener("dispose",p);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete o[y.id]}function m(){for(const g in i)s.deleteBuffer(i[g]);a=[],i={},o={}}return{bind:l,update:c,dispose:m}}class Zg{constructor(e={}){const{canvas:t=Uu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this.toneMapping=wi,this.toneMappingExposure=1;const _=this;let A=!1,T=0,R=0,I=null,b=-1,M=null;const O=new Tt,U=new Tt;let H=null;const V=new Ve(0);let $=0,q=t.width,ie=t.height,K=1,me=null,Me=null;const Re=new Tt(0,0,q,ie),$e=new Tt(0,0,q,ie);let lt=!1;const Z=new Bl;let he=!1,be=!1;const z=new At,ce=new At,Ne=new E,ze=new Tt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function fe(){return I===null?K:1}let L=n;function Fe(C,D){return t.getContext(C,D)}try{const C={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){const D="webgl2";if(L=Fe(D,C),L===null)throw Fe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,Ae,pe,Ke,Oe,P,w,k,J,se,j,De,we,Pe,at,de,xe,Ye,Je,Le,rt,et,St,N;function ye(){oe=new nm(L),oe.init(),et=new zg(L,oe),Ae=new J0(L,oe,e,et),pe=new Bg(L,oe),Ae.reverseDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),Ke=new om(L),Oe=new bg,P=new kg(L,oe,pe,Oe,Ae,et,Ke),w=new j0(_),k=new tm(_),J=new uf(L),St=new X0(L,J),se=new im(L,J,Ke,St),j=new rm(L,se,J,Ke),Je=new am(L,Ae,P),de=new Z0(Oe),De=new Mg(_,w,k,oe,Ae,St,de),we=new Yg(_,Oe),Pe=new Eg,at=new Og(oe),Ye=new K0(_,w,k,pe,j,f,l),xe=new Fg(_,j,Ae),N=new Jg(L,Ke,Ae,pe),Le=new Y0(L,oe,Ke),rt=new sm(L,oe,Ke),Ke.programs=De.programs,_.capabilities=Ae,_.extensions=oe,_.properties=Oe,_.renderLists=Pe,_.shadowMap=xe,_.state=pe,_.info=Ke}ye();const X=new Kg(_,L);this.xr=X,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(q,ie,!1))},this.getSize=function(C){return C.set(q,ie)},this.setSize=function(C,D,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,ie=D,t.width=Math.floor(C*K),t.height=Math.floor(D*K),G===!0&&(t.style.width=C+"px",t.style.height=D+"px"),this.setViewport(0,0,C,D)},this.getDrawingBufferSize=function(C){return C.set(q*K,ie*K).floor()},this.setDrawingBufferSize=function(C,D,G){q=C,ie=D,K=G,t.width=Math.floor(C*G),t.height=Math.floor(D*G),this.setViewport(0,0,C,D)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,D,G,W){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,D,G,W),pe.viewport(O.copy(Re).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,D,G,W){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,D,G,W),pe.scissor(U.copy($e).multiplyScalar(K).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){pe.setScissorTest(lt=C)},this.setOpaqueSort=function(C){me=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(C=!0,D=!0,G=!0){let W=0;if(C){let F=!1;if(I!==null){const ge=I.texture.format;F=ge===Dl||ge===Nl||ge===Ll}if(F){const ge=I.texture.type,ve=ge===ci||ge===Ki||ge===mo||ge===Ds||ge===Ol||ge===Il,He=Ye.getClearColor(),Be=Ye.getClearAlpha(),je=He.r,Qe=He.g,Ue=He.b;ve?(x[0]=je,x[1]=Qe,x[2]=Ue,x[3]=Be,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=je,v[1]=Qe,v[2]=Ue,v[3]=Be,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}D&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Pe.dispose(),at.dispose(),Oe.dispose(),w.dispose(),k.dispose(),j.dispose(),St.dispose(),N.dispose(),De.dispose(),X.dispose(),X.removeEventListener("sessionstart",Po),X.removeEventListener("sessionend",Ji),$t.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=Ke.autoReset,D=xe.enabled,G=xe.autoUpdate,W=xe.needsUpdate,F=xe.type;ye(),Ke.autoReset=C,xe.enabled=D,xe.autoUpdate=G,xe.needsUpdate=W,xe.type=F}function Te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){const D=C.target;D.removeEventListener("dispose",tt),Rt(D)}function Rt(C){Pt(C),Oe.remove(C)}function Pt(C){const D=Oe.get(C).programs;D!==void 0&&(D.forEach(function(G){De.releaseProgram(G)}),C.isShaderMaterial&&De.releaseShaderCache(C))}this.renderBufferDirect=function(C,D,G,W,F,ge){D===null&&(D=ke);const ve=F.isMesh&&F.matrixWorld.determinant()<0,He=Oi(C,D,G,W,F);pe.setMaterial(W,ve);let Be=G.index,je=1;if(W.wireframe===!0){if(Be=se.getWireframeAttribute(G),Be===void 0)return;je=2}const Qe=G.drawRange,Ue=G.attributes.position;let dt=Qe.start*je,Et=(Qe.start+Qe.count)*je;ge!==null&&(dt=Math.max(dt,ge.start*je),Et=Math.min(Et,(ge.start+ge.count)*je)),Be!==null?(dt=Math.max(dt,0),Et=Math.min(Et,Be.count)):Ue!=null&&(dt=Math.max(dt,0),Et=Math.min(Et,Ue.count));const bt=Et-dt;if(bt<0||bt===1/0)return;St.setup(F,W,He,G,Be);let Qt,xt=Le;if(Be!==null&&(Qt=J.get(Be),xt=rt,xt.setIndex(Qt)),F.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*fe()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(F.isLine){let Ge=W.linewidth;Ge===void 0&&(Ge=1),pe.setLineWidth(Ge*fe()),F.isLineSegments?xt.setMode(L.LINES):F.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else F.isPoints?xt.setMode(L.POINTS):F.isSprite&&xt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)xt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))xt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ge=F._multiDrawStarts,vn=F._multiDrawCounts,vt=F._multiDrawCount,Q=Be?J.get(Be).bytesPerElement:1,ae=Oe.get(W).currentProgram.getUniforms();for(let ue=0;ue<vt;ue++)ae.setValue(L,"_gl_DrawID",ue),xt.render(Ge[ue]/Q,vn[ue])}else if(F.isInstancedMesh)xt.renderInstances(dt,bt,F.count);else if(G.isInstancedBufferGeometry){const Ge=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,vn=Math.min(G.instanceCount,Ge);xt.renderInstances(dt,bt,vn)}else xt.render(dt,bt)};function Ze(C,D,G){C.transparent===!0&&C.side===Ot&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,Pi(C,D,G),C.side=Ci,C.needsUpdate=!0,Pi(C,D,G),C.side=Ot):Pi(C,D,G)}this.compile=function(C,D,G=null){G===null&&(G=C),m=at.get(G),m.init(D),y.push(m),G.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),C!==G&&C.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const W=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ge=F.material;if(ge)if(Array.isArray(ge))for(let ve=0;ve<ge.length;ve++){const He=ge[ve];Ze(He,G,F),W.add(He)}else Ze(ge,G,F),W.add(ge)}),y.pop(),m=null,W},this.compileAsync=function(C,D,G=null){const W=this.compile(C,D,G);return new Promise(F=>{function ge(){if(W.forEach(function(ve){Oe.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){F(C);return}setTimeout(ge,10)}oe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Zt=null;function pn(C){Zt&&Zt(C)}function Po(){$t.stop()}function Ji(){$t.start()}const $t=new Sd;$t.setAnimationLoop(pn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(C){Zt=C,X.setAnimationLoop(C),C===null?$t.stop():$t.start()},X.addEventListener("sessionstart",Po),X.addEventListener("sessionend",Ji),this.render=function(C,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,D,I),m=at.get(C,y.length),m.init(D),y.push(m),ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Z.setFromProjectionMatrix(ce),be=this.localClippingEnabled,he=de.init(this.clippingPlanes,be),p=Pe.get(C,g.length),p.init(),g.push(p),X.enabled===!0&&X.isPresenting===!0){const ge=_.xr.getDepthSensingMesh();ge!==null&&Zi(ge,D,-1/0,_.sortObjects)}Zi(C,D,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(me,Me),Y=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Y&&Ye.addToRenderList(p,C),this.info.render.frame++,he===!0&&de.beginShadows();const G=m.state.shadowsArray;xe.render(G,C,D),he===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,F=p.transmissive;if(m.setupLights(),D.isArrayCamera){const ge=D.cameras;if(F.length>0)for(let ve=0,He=ge.length;ve<He;ve++){const Be=ge[ve];ji(W,F,C,Be)}Y&&Ye.render(C);for(let ve=0,He=ge.length;ve<He;ve++){const Be=ge[ve];Ks(p,C,Be,Be.viewport)}}else F.length>0&&ji(W,F,C,D),Y&&Ye.render(C),Ks(p,C,D);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,D),St.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],he===!0&&de.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function Zi(C,D,G,W){if(C.visible===!1)return;if(C.layers.test(D.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(D);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){W&&ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);const ve=j.update(C),He=C.material;He.visible&&p.push(C,ve,He,G,ze.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const ve=j.update(C),He=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ze.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ze.copy(ve.boundingSphere.center)),ze.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(He)){const Be=ve.groups;for(let je=0,Qe=Be.length;je<Qe;je++){const Ue=Be[je],dt=He[Ue.materialIndex];dt&&dt.visible&&p.push(C,ve,dt,G,ze.z,Ue)}}else He.visible&&p.push(C,ve,He,G,ze.z,null)}}const ge=C.children;for(let ve=0,He=ge.length;ve<He;ve++)Zi(ge[ve],D,G,W)}function Ks(C,D,G,W){const F=C.opaque,ge=C.transmissive,ve=C.transparent;m.setupLightsView(G),he===!0&&de.setGlobalState(_.clippingPlanes,G),W&&pe.viewport(O.copy(W)),F.length>0&&Ri(F,D,G),ge.length>0&&Ri(ge,D,G),ve.length>0&&Ri(ve,D,G),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ji(C,D,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Dn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?ai:ci,minFilter:qi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const ge=m.state.transmissionRenderTarget[W.id],ve=W.viewport||O;ge.setSize(ve.z,ve.w);const He=_.getRenderTarget();_.setRenderTarget(ge),_.getClearColor(V),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Y&&Ye.render(G);const Be=_.toneMapping;_.toneMapping=wi;const je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),he===!0&&de.setGlobalState(_.clippingPlanes,W),Ri(C,G,W),P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ue=0,dt=D.length;Ue<dt;Ue++){const Et=D[Ue],bt=Et.object,Qt=Et.geometry,xt=Et.material,Ge=Et.group;if(xt.side===Ot&&bt.layers.test(W.layers)){const vn=xt.side;xt.side=cn,xt.needsUpdate=!0,Xs(bt,G,W,Qt,xt,Ge),xt.side=vn,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge))}_.setRenderTarget(He),_.setClearColor(V,$),je!==void 0&&(W.viewport=je),_.toneMapping=Be}function Ri(C,D,G){const W=D.isScene===!0?D.overrideMaterial:null;for(let F=0,ge=C.length;F<ge;F++){const ve=C[F],He=ve.object,Be=ve.geometry,je=W===null?ve.material:W,Qe=ve.group;He.layers.test(G.layers)&&Xs(He,D,G,Be,je,Qe)}}function Xs(C,D,G,W,F,ge){C.onBeforeRender(_,D,G,W,F,ge),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(_,D,G,W,C,ge),F.transparent===!0&&F.side===Ot&&F.forceSinglePass===!1?(F.side=cn,F.needsUpdate=!0,_.renderBufferDirect(G,D,W,F,C,ge),F.side=Ci,F.needsUpdate=!0,_.renderBufferDirect(G,D,W,F,C,ge),F.side=Ot):_.renderBufferDirect(G,D,W,F,C,ge),C.onAfterRender(_,D,G,W,F,ge)}function Pi(C,D,G){D.isScene!==!0&&(D=ke);const W=Oe.get(C),F=m.state.lights,ge=m.state.shadowsArray,ve=F.state.version,He=De.getParameters(C,F.state,ge,D,G),Be=De.getProgramCacheKey(He);let je=W.programs;W.environment=C.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(C.isMeshStandardMaterial?k:w).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?D.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",tt),je=new Map,W.programs=je);let Qe=je.get(Be);if(Qe!==void 0){if(W.currentProgram===Qe&&W.lightsStateVersion===ve)return jt(C,He),Qe}else He.uniforms=De.getUniforms(C),C.onBeforeCompile(He,_),Qe=De.acquireProgram(He,Be),je.set(Be,Qe),W.uniforms=He.uniforms;const Ue=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=de.uniform),jt(C,He),W.needsLights=Io(C),W.lightsStateVersion=ve,W.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Qe,W.uniformsList=null,Qe}function Qi(C){if(C.uniformsList===null){const D=C.currentProgram.getUniforms();C.uniformsList=pa.seqWithValue(D.seq,C.uniforms)}return C.uniformsList}function jt(C,D){const G=Oe.get(C);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Oi(C,D,G,W,F){D.isScene!==!0&&(D=ke),P.resetTextureUnits();const ge=D.fog,ve=W.isMeshStandardMaterial?D.environment:null,He=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ks,Be=(W.isMeshStandardMaterial?k:w).get(W.envMap||ve),je=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!G.morphAttributes.position,dt=!!G.morphAttributes.normal,Et=!!G.morphAttributes.color;let bt=wi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=_.toneMapping);const Qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=Qt!==void 0?Qt.length:0,Ge=Oe.get(W),vn=m.state.lights;if(he===!0&&(be===!0||C!==M)){const ut=C===M&&W.id===b;de.setState(W,C,ut)}let vt=!1;W.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==vn.state.version||Ge.outputColorSpace!==He||F.isBatchedMesh&&Ge.batching===!1||!F.isBatchedMesh&&Ge.batching===!0||F.isBatchedMesh&&Ge.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ge.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ge.instancing===!1||!F.isInstancedMesh&&Ge.instancing===!0||F.isSkinnedMesh&&Ge.skinning===!1||!F.isSkinnedMesh&&Ge.skinning===!0||F.isInstancedMesh&&Ge.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ge.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ge.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ge.instancingMorph===!1&&F.morphTexture!==null||Ge.envMap!==Be||W.fog===!0&&Ge.fog!==ge||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==de.numPlanes||Ge.numIntersection!==de.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==Qe||Ge.morphTargets!==Ue||Ge.morphNormals!==dt||Ge.morphColors!==Et||Ge.toneMapping!==bt||Ge.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,Ge.__version=W.version);let Q=Ge.currentProgram;vt===!0&&(Q=Pi(W,D,F));let ae=!1,ue=!1,le=!1;const Se=Q.getUniforms(),We=Ge.uniforms;if(pe.useProgram(Q.program)&&(ae=!0,ue=!0,le=!0),W.id!==b&&(b=W.id,ue=!0),ae||M!==C){pe.buffers.depth.getReversed()?(z.copy(C.projectionMatrix),zu(z),Gu(z),Se.setValue(L,"projectionMatrix",z)):Se.setValue(L,"projectionMatrix",C.projectionMatrix),Se.setValue(L,"viewMatrix",C.matrixWorldInverse);const Dt=Se.map.cameraPosition;Dt!==void 0&&Dt.setValue(L,Ne.setFromMatrixPosition(C.matrixWorld)),Ae.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ue=!0,le=!0)}if(F.isSkinnedMesh){Se.setOptional(L,F,"bindMatrix"),Se.setOptional(L,F,"bindMatrixInverse");const ut=F.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Se.setValue(L,"boneTexture",ut.boneTexture,P))}F.isBatchedMesh&&(Se.setOptional(L,F,"batchingTexture"),Se.setValue(L,"batchingTexture",F._matricesTexture,P),Se.setOptional(L,F,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",F._indirectTexture,P),Se.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",F._colorsTexture,P));const yt=G.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&Je.update(F,G,Q),(ue||Ge.receiveShadow!==F.receiveShadow)&&(Ge.receiveShadow=F.receiveShadow,Se.setValue(L,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(We.envMap.value=Be,We.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&D.environment!==null&&(We.envMapIntensity.value=D.environmentIntensity),ue&&(Se.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&Oo(We,le),ge&&W.fog===!0&&we.refreshFogUniforms(We,ge),we.refreshMaterialUniforms(We,W,K,ie,m.state.transmissionRenderTarget[C.id]),pa.upload(L,Qi(Ge),We,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pa.upload(L,Qi(Ge),We,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(L,"center",F.center),Se.setValue(L,"modelViewMatrix",F.modelViewMatrix),Se.setValue(L,"normalMatrix",F.normalMatrix),Se.setValue(L,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ut=W.uniformsGroups;for(let Dt=0,Ft=ut.length;Dt<Ft;Dt++){const yn=ut[Dt];N.update(yn,Q),N.bind(yn,Q)}}return Q}function Oo(C,D){C.ambientLightColor.needsUpdate=D,C.lightProbe.needsUpdate=D,C.directionalLights.needsUpdate=D,C.directionalLightShadows.needsUpdate=D,C.pointLights.needsUpdate=D,C.pointLightShadows.needsUpdate=D,C.spotLights.needsUpdate=D,C.spotLightShadows.needsUpdate=D,C.rectAreaLights.needsUpdate=D,C.hemisphereLights.needsUpdate=D}function Io(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,D,G){Oe.get(C.texture).__webglTexture=D,Oe.get(C.depthTexture).__webglTexture=G;const W=Oe.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,D){const G=Oe.get(C);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(C,D=0,G=0){I=C,T=D,R=G;let W=!0,F=null,ge=!1,ve=!1;if(C){const Be=Oe.get(C);if(Be.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Be.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Be.__hasExternalTextures)P.rebindTextures(C,Oe.get(C.texture).__webglTexture,Oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ue=C.depthTexture;if(Be.__boundDepthTexture!==Ue){if(Ue!==null&&Oe.has(Ue)&&(C.width!==Ue.image.width||C.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ve=!0);const Qe=Oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[D])?F=Qe[D][G]:F=Qe[D],ge=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?F=Oe.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?F=Qe[G]:F=Qe,O.copy(C.viewport),U.copy(C.scissor),H=C.scissorTest}else O.copy(Re).multiplyScalar(K).floor(),U.copy($e).multiplyScalar(K).floor(),H=lt;if(pe.bindFramebuffer(L.FRAMEBUFFER,F)&&W&&pe.drawBuffers(C,F),pe.viewport(O),pe.scissor(U),pe.setScissorTest(H),ge){const Be=Oe.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Be.__webglTexture,G)}else if(ve){const Be=Oe.get(C.texture),je=D||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,G||0,je)}b=-1},this.readRenderTargetPixels=function(C,D,G,W,F,ge,ve){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(He=He[ve]),He){pe.bindFramebuffer(L.FRAMEBUFFER,He);try{const Be=C.texture,je=Be.format,Qe=Be.type;if(!Ae.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=C.width-W&&G>=0&&G<=C.height-F&&L.readPixels(D,G,W,F,et.convert(je),et.convert(Qe),ge)}finally{const Be=I!==null?Oe.get(I).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,D,G,W,F,ge,ve){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(He=He[ve]),He){const Be=C.texture,je=Be.format,Qe=Be.type;if(!Ae.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=C.width-W&&G>=0&&G<=C.height-F){pe.bindFramebuffer(L.FRAMEBUFFER,He);const Ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),L.readPixels(D,G,W,F,et.convert(je),et.convert(Qe),0);const dt=I!==null?Oe.get(I).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,dt);const Et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ku(L,Et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(Ue),L.deleteSync(Et),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,D=null,G=0){C.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,C=arguments[1]);const W=Math.pow(2,-G),F=Math.floor(C.image.width*W),ge=Math.floor(C.image.height*W),ve=D!==null?D.x:0,He=D!==null?D.y:0;P.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ve,He,F,ge),pe.unbindTexture()},this.copyTextureToTexture=function(C,D,G=null,W=null,F=0){C.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],D=arguments[2],F=arguments[3]||0,G=null);let ge,ve,He,Be,je,Qe,Ue,dt,Et;const bt=C.isCompressedTexture?C.mipmaps[F]:C.image;G!==null?(ge=G.max.x-G.min.x,ve=G.max.y-G.min.y,He=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,je=G.min.y,Qe=G.isBox3?G.min.z:0):(ge=bt.width,ve=bt.height,He=bt.depth||1,Be=0,je=0,Qe=0),W!==null?(Ue=W.x,dt=W.y,Et=W.z):(Ue=0,dt=0,Et=0);const Qt=et.convert(D.format),xt=et.convert(D.type);let Ge;D.isData3DTexture?(P.setTexture3D(D,0),Ge=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),Ge=L.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),Ge=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);const vn=L.getParameter(L.UNPACK_ROW_LENGTH),vt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Q=L.getParameter(L.UNPACK_SKIP_PIXELS),ae=L.getParameter(L.UNPACK_SKIP_ROWS),ue=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe);const le=C.isDataArrayTexture||C.isData3DTexture,Se=D.isDataArrayTexture||D.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const We=Oe.get(C),yt=Oe.get(D),ut=Oe.get(We.__renderTarget),Dt=Oe.get(yt.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,ut.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ft=0;Ft<He;Ft++)le&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,F,Qe+Ft),C.isDepthTexture?(Se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(D).__webglTexture,F,Et+Ft),L.blitFramebuffer(Be,je,ge,ve,Ue,dt,ge,ve,L.DEPTH_BUFFER_BIT,L.NEAREST)):Se?L.copyTexSubImage3D(Ge,F,Ue,dt,Et+Ft,Be,je,ge,ve):L.copyTexSubImage2D(Ge,F,Ue,dt,Et+Ft,Be,je,ge,ve);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Se?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ge,F,Ue,dt,Et,ge,ve,He,Qt,xt,bt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Ge,F,Ue,dt,Et,ge,ve,He,Qt,bt.data):L.texSubImage3D(Ge,F,Ue,dt,Et,ge,ve,He,Qt,xt,bt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Ue,dt,ge,ve,Qt,xt,bt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Ue,dt,bt.width,bt.height,Qt,bt.data):L.texSubImage2D(L.TEXTURE_2D,F,Ue,dt,ge,ve,Qt,xt,bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,vn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Q),L.pixelStorei(L.UNPACK_SKIP_ROWS,ae),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ue),F===0&&D.generateMipmaps&&L.generateMipmap(Ge),pe.unbindTexture()},this.copyTextureToTexture3D=function(C,D,G=null,W=null,F=0){return C.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,C=arguments[2],D=arguments[3],F=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,D,G,W,F)},this.initRenderTarget=function(C){Oe.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,pe.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}class zl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Td extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class jg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new E;class va{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),o=Ct(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new va(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zn extends Gs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ps;const eo=new E,ms=new E,gs=new E,xs=new B,to=new B,Ad=new At,ta=new E,no=new E,na=new E,vh=new B,rr=new B,yh=new B;class ti extends Jt{constructor(e=new zn){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Wt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jg(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new va(n,3,0,!1)),ps.setAttribute("uv",new va(n,2,3,!1))}this.geometry=ps,this.material=e,this.center=new B(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const a=this.center;ia(ta.set(-.5,-.5,0),gs,a,ms,i,o),ia(no.set(.5,-.5,0),gs,a,ms,i,o),ia(na.set(.5,.5,0),gs,a,ms,i,o),vh.set(0,0),rr.set(1,0),yh.set(1,1);let r=e.ray.intersectTriangle(ta,no,na,!1,eo);if(r===null&&(ia(no.set(-.5,.5,0),gs,a,ms,i,o),rr.set(0,1),r=e.ray.intersectTriangle(ta,na,no,!1,eo),r===null))return;const l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||t.push({distance:l,point:eo.clone(),uv:En.getInterpolation(eo,ta,no,na,vh,rr,yh,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ia(s,e,t,n,i,o){xs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(to.x=o*xs.x-i*xs.y,to.y=i*xs.x+o*xs.y):to.copy(xs),s.copy(e),s.x+=to.x,s.y+=to.y,s.applyMatrix4(Ad)}class Mt extends hn{constructor(e,t,n,i,o,a,r,l,c){super(e,t,n,i,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const o=n.length;let a;t?a=t:a=e*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const d=n[i],u=n[i+1]-d,f=(a-d)/u;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=t||(a.isVector2?new B:new E);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,i=[],o=[],a=[],r=new E,l=new At;for(let f=0;f<=e;f++){const x=f/e;i[f]=this.getTangentAt(x,new E)}o[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(i[f-1],i[f]),r.length()>Number.EPSILON){r.normalize();const x=Math.acos(Xt(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,x))}a[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(Xt(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(r.crossVectors(o[0],o[e]))>0&&(f=-f);for(let x=1;x<=e;x++)o[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],o[x])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Gl extends Kn{constructor(e=0,t=0,n=1,i=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new B){const n=t,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(a?o=0:o=i),this.aClockwise===!0&&!a&&(o===i?o=-i:o=o-i);const r=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qg extends Gl{constructor(e,t,n,i,o,a){super(e,t,n,n,i,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let s=0,e=0,t=0,n=0;function i(o,a,r,l){s=o,e=r,t=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){i(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,d,h){let u=(a-o)/c-(r-o)/(c+d)+(r-a)/d,f=(r-a)/d-(l-a)/(d+h)+(l-r)/h;u*=d,f*=d,i(a,r,u,f)},calc:function(o){const a=o*o,r=a*o;return s+e*o+t*a+n*r}}}const sa=new E,lr=new Vl,cr=new Vl,hr=new Vl;class Eo extends Kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,o=i.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,d;this.closed||r>0?c=i[(r-1)%o]:(sa.subVectors(i[0],i[1]).add(i[0]),c=sa);const h=i[r%o],u=i[(r+1)%o];if(this.closed||r+2<o?d=i[(r+2)%o]:(sa.subVectors(i[o-1],i[o-2]).add(i[o-1]),d=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),lr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,x,v,p),cr.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,x,v,p),hr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,x,v,p)}else this.curveType==="catmullrom"&&(lr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),cr.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),hr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(lr.calc(l),cr.calc(l),hr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _h(s,e,t,n,i){const o=(n-e)*.5,a=(i-t)*.5,r=s*s,l=s*r;return(2*t-2*n+o+a)*l+(-3*t+3*n-2*o-a)*r+o*s+t}function ex(s,e){const t=1-s;return t*t*e}function tx(s,e){return 2*(1-s)*s*e}function nx(s,e){return s*s*e}function uo(s,e,t,n){return ex(s,e)+tx(s,t)+nx(s,n)}function ix(s,e){const t=1-s;return t*t*t*e}function sx(s,e){const t=1-s;return 3*t*t*s*e}function ox(s,e){return 3*(1-s)*s*s*e}function ax(s,e){return s*s*s*e}function fo(s,e,t,n,i){return ix(s,e)+sx(s,t)+ox(s,n)+ax(s,i)}class Rd extends Kn{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(fo(e,i.x,o.x,a.x,r.x),fo(e,i.y,o.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rx extends Kn{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(fo(e,i.x,o.x,a.x,r.x),fo(e,i.y,o.y,a.y,r.y),fo(e,i.z,o.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pd extends Kn{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lx extends Kn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Od extends Kn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(uo(e,i.x,o.x,a.x),uo(e,i.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wl extends Kn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(uo(e,i.x,o.x,a.x),uo(e,i.y,o.y,a.y),uo(e,i.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new B){const n=t,i=this.points,o=(i.length-1)*e,a=Math.floor(o),r=o-a,l=i[a===0?a:a-1],c=i[a],d=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(_h(r,l.x,c.x,d.x,h.x),_h(r,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new B().fromArray(i))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:Qg,CatmullRomCurve3:Eo,CubicBezierCurve:Rd,CubicBezierCurve3:rx,EllipseCurve:Gl,LineCurve:Pd,LineCurve3:lx,QuadraticBezierCurve:Od,QuadraticBezierCurve3:Wl,SplineCurve:Id});class cx extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const a=i[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const a=o[i],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ya[i.type]().fromJSON(i))}return this}}class vl extends cx{constructor(e){super(),this.type="Path",this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Pd(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const o=new Od(this.currentPoint.clone(),new B(e,t),new B(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,a){const r=new Rd(this.currentPoint.clone(),new B(e,t),new B(n,i),new B(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Id(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,i,o,a),this}absarc(e,t,n,i,o,a){return this.absellipse(e,t,n,n,i,o,a),this}ellipse(e,t,n,i,o,a,r,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,o,a,r,l),this}absellipse(e,t,n,i,o,a,r,l){const c=new Gl(e,t,n,i,o,a,r,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sn extends Wt{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],d=1/t,h=new E,u=new B,f=new E,x=new E,v=new E;let p=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:p=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let g=0;g<=t;g++){const y=n+g*d*i,_=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*A,a.push(h.x,h.y,h.z),u.x=g/t,u.y=T/(e.length-1),r.push(u.x,u.y);const R=l[3*T+0]*_,I=l[3*T+1],b=l[3*T+0]*A;c.push(R,I,b)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const _=y+g*e.length,A=_,T=_+e.length,R=_+e.length+1,I=_+1;o.push(A,T,I),o.push(R,I,T)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(r,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.points,e.segments,e.phiStart,e.phiLength)}}class Rs extends sn{constructor(e=1,t=1,n=4,i=8){const o=new vl;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Rs(e.radius,e.length,e.capSegments,e.radialSegments)}}class Co extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],a=[],r=[],l=[],c=new E,d=new B;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class te extends Wt{constructor(e=1,t=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const v=[],p=n/2;let m=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function g(){const _=new E,A=new E;let T=0;const R=(t-e)/n;for(let I=0;I<=o;I++){const b=[],M=I/o,O=M*(t-e)+e;for(let U=0;U<=i;U++){const H=U/i,V=H*l+r,$=Math.sin(V),q=Math.cos(V);A.x=O*$,A.y=-M*n+p,A.z=O*q,h.push(A.x,A.y,A.z),_.set($,R,q).normalize(),u.push(_.x,_.y,_.z),f.push(H,1-M),b.push(x++)}v.push(b)}for(let I=0;I<i;I++)for(let b=0;b<o;b++){const M=v[b][I],O=v[b+1][I],U=v[b+1][I+1],H=v[b][I+1];(e>0||b!==0)&&(d.push(M,O,H),T+=3),(t>0||b!==o-1)&&(d.push(O,U,H),T+=3)}c.addGroup(m,T,0),m+=T}function y(_){const A=x,T=new B,R=new E;let I=0;const b=_===!0?e:t,M=_===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),x++;const O=x;for(let U=0;U<=i;U++){const V=U/i*l+r,$=Math.cos(V),q=Math.sin(V);R.x=b*q,R.y=p*M,R.z=b*$,h.push(R.x,R.y,R.z),u.push(0,M,0),T.x=$*.5+.5,T.y=q*.5*M+.5,f.push(T.x,T.y),x++}for(let U=0;U<i;U++){const H=A+U,V=O+U;_===!0?d.push(V,V+1,H):d.push(V+1,V,H),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new te(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ni extends te{constructor(e=1,t=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new ni(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class To extends Wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],a=[];r(i),c(n),d(),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(o.slice(),3)),this.setAttribute("uv",new pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(g){const y=new E,_=new E,A=new E;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],A),l(y,_,A,g)}function l(g,y,_,A){const T=A+1,R=[];for(let I=0;I<=T;I++){R[I]=[];const b=g.clone().lerp(_,I/T),M=y.clone().lerp(_,I/T),O=T-I;for(let U=0;U<=O;U++)U===0&&I===T?R[I][U]=b:R[I][U]=b.clone().lerp(M,U/O)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){const M=Math.floor(b/2);b%2===0?(u(R[I][M+1]),u(R[I+1][M]),u(R[I][M])):(u(R[I][M+1]),u(R[I+1][M+1]),u(R[I+1][M]))}}function c(g){const y=new E;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(g),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function d(){const g=new E;for(let y=0;y<o.length;y+=3){g.x=o[y+0],g.y=o[y+1],g.z=o[y+2];const _=p(g)/2/Math.PI+.5,A=m(g)/Math.PI+.5;a.push(_,1-A)}x(),h()}function h(){for(let g=0;g<a.length;g+=6){const y=a[g+0],_=a[g+2],A=a[g+4],T=Math.max(y,_,A),R=Math.min(y,_,A);T>.9&&R<.1&&(y<.2&&(a[g+0]+=1),_<.2&&(a[g+2]+=1),A<.2&&(a[g+4]+=1))}}function u(g){o.push(g.x,g.y,g.z)}function f(g,y){const _=g*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){const g=new E,y=new E,_=new E,A=new E,T=new B,R=new B,I=new B;for(let b=0,M=0;b<o.length;b+=9,M+=6){g.set(o[b+0],o[b+1],o[b+2]),y.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),T.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),A.copy(g).add(y).add(_).divideScalar(3);const O=p(A);v(T,M+0,g,O),v(R,M+2,y,O),v(I,M+4,_,O)}}function v(g,y,_,A){A<0&&g.x===1&&(a[y]=g.x-1),_.x===0&&_.z===0&&(a[y]=A/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.vertices,e.indices,e.radius,e.details)}}class ql extends To{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ql(e.radius,e.detail)}}class $l extends vl{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new vl().fromJSON(i))}return this}}const hx={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let o=Ld(s,0,i,t,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,d,h,u,f;if(n&&(o=mx(s,e,o,t)),s.length>80*t){r=c=s[0],l=d=s[1];for(let x=t;x<i;x+=t)h=s[x],u=s[x+1],h<r&&(r=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);f=Math.max(c-r,d-l),f=f!==0?32767/f:0}return xo(o,a,t,r,l,f,0),a}};function Ld(s,e,t,n,i){let o,a;if(i===Cx(s,e,t,n)>0)for(o=e;o<t;o+=n)a=Sh(o,s[o],s[o+1],a);else for(o=t-n;o>=e;o-=n)a=Sh(o,s[o],s[o+1],a);return a&&Ca(a,a.next)&&(yo(a),a=a.next),a}function Xi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ca(t,t.next)||Ht(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(s,e,t,n,i,o,a){if(!s)return;!a&&o&&_x(s,n,i,o);let r=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?ux(s,n,i,o):dx(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),yo(s),s=c.next,r=c.next;continue}if(s=c,s===r){a?a===1?(s=fx(Xi(s),e,t),xo(s,e,t,n,i,o,2)):a===2&&px(s,e,t,n,i,o):xo(Xi(s),e,t,n,i,o,1);break}}}function dx(s){const e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;const i=e.x,o=t.x,a=n.x,r=e.y,l=t.y,c=n.y,d=i<o?i<a?i:a:o<a?o:a,h=r<l?r<c?r:c:l<c?l:c,u=i>o?i>a?i:a:o>a?o:a,f=r>l?r>c?r:c:l>c?l:c;let x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=f&&Es(i,r,o,l,a,c,x.x,x.y)&&Ht(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ux(s,e,t,n){const i=s.prev,o=s,a=s.next;if(Ht(i,o,a)>=0)return!1;const r=i.x,l=o.x,c=a.x,d=i.y,h=o.y,u=a.y,f=r<l?r<c?r:c:l<c?l:c,x=d<h?d<u?d:u:h<u?h:u,v=r>l?r>c?r:c:l>c?l:c,p=d>h?d>u?d:u:h>u?h:u,m=yl(f,x,e,t,n),g=yl(v,p,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=g;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=p&&y!==i&&y!==a&&Es(r,d,l,h,c,u,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=x&&_.y<=p&&_!==i&&_!==a&&Es(r,d,l,h,c,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=p&&y!==i&&y!==a&&Es(r,d,l,h,c,u,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=p&&_!==i&&_!==a&&Es(r,d,l,h,c,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fx(s,e,t){let n=s;do{const i=n.prev,o=n.next.next;!Ca(i,o)&&Nd(i,n,n.next,o)&&vo(i,o)&&vo(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),yo(n),yo(n.next),n=s=o),n=n.next}while(n!==s);return Xi(n)}function px(s,e,t,n,i,o){let a=s;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&bx(a,r)){let l=Dd(a,r);a=Xi(a,a.next),l=Xi(l,l.next),xo(a,e,t,n,i,o,0),xo(l,e,t,n,i,o,0);return}r=r.next}a=a.next}while(a!==s)}function mx(s,e,t,n){const i=[];let o,a,r,l,c;for(o=0,a=e.length;o<a;o++)r=e[o]*n,l=o<a-1?e[o+1]*n:s.length,c=Ld(s,r,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Mx(c));for(i.sort(gx),o=0;o<i.length;o++)t=xx(i[o],t);return t}function gx(s,e){return s.x-e.x}function xx(s,e){const t=vx(s,e);if(!t)return e;const n=Dd(t,s);return Xi(n,n.next),Xi(t,t.next)}function vx(s,e){let t=e,n=-1/0,i;const o=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===o))return i}t=t.next}while(t!==e);if(!i)return null;const r=i,l=i.x,c=i.y;let d=1/0,h;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&Es(a<c?o:n,a,l,c,a<c?n:o,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(o-t.x),vo(t,s)&&(h<d||h===d&&(t.x>i.x||t.x===i.x&&yx(i,t)))&&(i=t,d=h)),t=t.next;while(t!==r);return i}function yx(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function _x(s,e,t,n){let i=s;do i.z===0&&(i.z=yl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Sx(i)}function Sx(s){let e,t,n,i,o,a,r,l,c=1;do{for(t=s,s=null,o=null,a=0;t;){for(a++,n=t,r=0,e=0;e<c&&(r++,n=n.nextZ,!!n);e++);for(l=c;r>0||l>0&&n;)r!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,r--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(a>1);return s}function yl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Mx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Es(s,e,t,n,i,o,a,r){return(i-a)*(e-r)>=(s-a)*(o-r)&&(s-a)*(n-r)>=(t-a)*(e-r)&&(t-a)*(o-r)>=(i-a)*(n-r)}function bx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!wx(s,e)&&(vo(s,e)&&vo(e,s)&&Ex(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||Ca(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ca(s,e){return s.x===e.x&&s.y===e.y}function Nd(s,e,t,n){const i=aa(Ht(s,e,t)),o=aa(Ht(s,e,n)),a=aa(Ht(t,n,s)),r=aa(Ht(t,n,e));return!!(i!==o&&a!==r||i===0&&oa(s,t,e)||o===0&&oa(s,n,e)||a===0&&oa(t,s,n)||r===0&&oa(t,e,n))}function oa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function aa(s){return s>0?1:s<0?-1:0}function wx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vo(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function Ex(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dd(s,e){const t=new _l(s.i,s.x,s.y),n=new _l(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Sh(s,e,t,n){const i=new _l(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _l(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cx(s,e,t,n){let i=0;for(let o=e,a=t-n;o<t;o+=n)i+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return i}class po{static area(e){const t=e.length;let n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return po.area(e)<0}static triangulateShape(e,t){const n=[],i=[],o=[];Mh(e),bh(n,e);let a=e.length;t.forEach(Mh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,bh(n,t[l]);const r=hx.triangulate(n,i);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function Mh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function bh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ta extends Wt{constructor(e=new $l([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],o=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];a(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(o,2)),this.computeVertexNormals();function a(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Tx;let y,_=!1,A,T,R,I;m&&(y=m.getSpacedPoints(d),_=!0,u=!1,A=m.computeFrenetFrames(d,!1),T=new E,R=new E,I=new E),u||(p=0,f=0,x=0,v=0);const b=r.extractPoints(c);let M=b.shape;const O=b.holes;if(!po.isClockWise(M)){M=M.reverse();for(let Y=0,fe=O.length;Y<fe;Y++){const L=O[Y];po.isClockWise(L)&&(O[Y]=L.reverse())}}const H=po.triangulateShape(M,O),V=M;for(let Y=0,fe=O.length;Y<fe;Y++){const L=O[Y];M=M.concat(L)}function $(Y,fe,L){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(fe,L)}const q=M.length,ie=H.length;function K(Y,fe,L){let Fe,oe,Ae;const pe=Y.x-fe.x,Ke=Y.y-fe.y,Oe=L.x-Y.x,P=L.y-Y.y,w=pe*pe+Ke*Ke,k=pe*P-Ke*Oe;if(Math.abs(k)>Number.EPSILON){const J=Math.sqrt(w),se=Math.sqrt(Oe*Oe+P*P),j=fe.x-Ke/J,De=fe.y+pe/J,we=L.x-P/se,Pe=L.y+Oe/se,at=((we-j)*P-(Pe-De)*Oe)/(pe*P-Ke*Oe);Fe=j+pe*at-Y.x,oe=De+Ke*at-Y.y;const de=Fe*Fe+oe*oe;if(de<=2)return new B(Fe,oe);Ae=Math.sqrt(de/2)}else{let J=!1;pe>Number.EPSILON?Oe>Number.EPSILON&&(J=!0):pe<-Number.EPSILON?Oe<-Number.EPSILON&&(J=!0):Math.sign(Ke)===Math.sign(P)&&(J=!0),J?(Fe=-Ke,oe=pe,Ae=Math.sqrt(w)):(Fe=pe,oe=Ke,Ae=Math.sqrt(w/2))}return new B(Fe/Ae,oe/Ae)}const me=[];for(let Y=0,fe=V.length,L=fe-1,Fe=Y+1;Y<fe;Y++,L++,Fe++)L===fe&&(L=0),Fe===fe&&(Fe=0),me[Y]=K(V[Y],V[L],V[Fe]);const Me=[];let Re,$e=me.concat();for(let Y=0,fe=O.length;Y<fe;Y++){const L=O[Y];Re=[];for(let Fe=0,oe=L.length,Ae=oe-1,pe=Fe+1;Fe<oe;Fe++,Ae++,pe++)Ae===oe&&(Ae=0),pe===oe&&(pe=0),Re[Fe]=K(L[Fe],L[Ae],L[pe]);Me.push(Re),$e=$e.concat(Re)}for(let Y=0;Y<p;Y++){const fe=Y/p,L=f*Math.cos(fe*Math.PI/2),Fe=x*Math.sin(fe*Math.PI/2)+v;for(let oe=0,Ae=V.length;oe<Ae;oe++){const pe=$(V[oe],me[oe],Fe);z(pe.x,pe.y,-L)}for(let oe=0,Ae=O.length;oe<Ae;oe++){const pe=O[oe];Re=Me[oe];for(let Ke=0,Oe=pe.length;Ke<Oe;Ke++){const P=$(pe[Ke],Re[Ke],Fe);z(P.x,P.y,-L)}}}const lt=x+v;for(let Y=0;Y<q;Y++){const fe=u?$(M[Y],$e[Y],lt):M[Y];_?(R.copy(A.normals[0]).multiplyScalar(fe.x),T.copy(A.binormals[0]).multiplyScalar(fe.y),I.copy(y[0]).add(R).add(T),z(I.x,I.y,I.z)):z(fe.x,fe.y,0)}for(let Y=1;Y<=d;Y++)for(let fe=0;fe<q;fe++){const L=u?$(M[fe],$e[fe],lt):M[fe];_?(R.copy(A.normals[Y]).multiplyScalar(L.x),T.copy(A.binormals[Y]).multiplyScalar(L.y),I.copy(y[Y]).add(R).add(T),z(I.x,I.y,I.z)):z(L.x,L.y,h/d*Y)}for(let Y=p-1;Y>=0;Y--){const fe=Y/p,L=f*Math.cos(fe*Math.PI/2),Fe=x*Math.sin(fe*Math.PI/2)+v;for(let oe=0,Ae=V.length;oe<Ae;oe++){const pe=$(V[oe],me[oe],Fe);z(pe.x,pe.y,h+L)}for(let oe=0,Ae=O.length;oe<Ae;oe++){const pe=O[oe];Re=Me[oe];for(let Ke=0,Oe=pe.length;Ke<Oe;Ke++){const P=$(pe[Ke],Re[Ke],Fe);_?z(P.x,P.y+y[d-1].y,y[d-1].x+L):z(P.x,P.y,h+L)}}}Z(),he();function Z(){const Y=i.length/3;if(u){let fe=0,L=q*fe;for(let Fe=0;Fe<ie;Fe++){const oe=H[Fe];ce(oe[2]+L,oe[1]+L,oe[0]+L)}fe=d+p*2,L=q*fe;for(let Fe=0;Fe<ie;Fe++){const oe=H[Fe];ce(oe[0]+L,oe[1]+L,oe[2]+L)}}else{for(let fe=0;fe<ie;fe++){const L=H[fe];ce(L[2],L[1],L[0])}for(let fe=0;fe<ie;fe++){const L=H[fe];ce(L[0]+q*d,L[1]+q*d,L[2]+q*d)}}n.addGroup(Y,i.length/3-Y,0)}function he(){const Y=i.length/3;let fe=0;be(V,fe),fe+=V.length;for(let L=0,Fe=O.length;L<Fe;L++){const oe=O[L];be(oe,fe),fe+=oe.length}n.addGroup(Y,i.length/3-Y,1)}function be(Y,fe){let L=Y.length;for(;--L>=0;){const Fe=L;let oe=L-1;oe<0&&(oe=Y.length-1);for(let Ae=0,pe=d+p*2;Ae<pe;Ae++){const Ke=q*Ae,Oe=q*(Ae+1),P=fe+Fe+Ke,w=fe+oe+Ke,k=fe+oe+Oe,J=fe+Fe+Oe;Ne(P,w,k,J)}}}function z(Y,fe,L){l.push(Y),l.push(fe),l.push(L)}function ce(Y,fe,L){ze(Y),ze(fe),ze(L);const Fe=i.length/3,oe=g.generateTopUV(n,i,Fe-3,Fe-2,Fe-1);ke(oe[0]),ke(oe[1]),ke(oe[2])}function Ne(Y,fe,L,Fe){ze(Y),ze(fe),ze(Fe),ze(fe),ze(L),ze(Fe);const oe=i.length/3,Ae=g.generateSideWallUV(n,i,oe-6,oe-3,oe-2,oe-1);ke(Ae[0]),ke(Ae[1]),ke(Ae[3]),ke(Ae[1]),ke(Ae[2]),ke(Ae[3])}function ze(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function ke(Y){o.push(Y.x),o.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ax(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,a=e.shapes.length;o<a;o++){const r=t[e.shapes[o]];n.push(r)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ya[i.type]().fromJSON(i)),new Ta(n,e.options)}}const Tx={generateTopUV:function(s,e,t,n,i){const o=e[t*3],a=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[i*3],d=e[i*3+1];return[new B(o,a),new B(r,l),new B(c,d)]},generateSideWallUV:function(s,e,t,n,i,o){const a=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[i*3],f=e[i*3+1],x=e[i*3+2],v=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(r-d)<Math.abs(a-c)?[new B(a,1-l),new B(c,1-h),new B(u,1-x),new B(v,1-m)]:[new B(r,1-l),new B(d,1-h),new B(f,1-x),new B(p,1-m)]}};function Ax(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Aa extends To{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Aa(e.radius,e.detail)}}class Kl extends To{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kl(e.radius,e.detail)}}class Hn extends Wt{constructor(e=.5,t=1,n=32,i=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],d=[];let h=e;const u=(t-e)/i,f=new E,x=new B;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=o+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,d.push(x.x,x.y)}h+=u}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const g=m+p,y=g,_=g+n+1,A=g+n+2,T=g+1;r.push(y,_,T),r.push(_,A,T)}}this.setIndex(r),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ln extends Wt{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const d=[],h=new E,u=new E,f=[],x=[],v=[],p=[];for(let m=0;m<=n;m++){const g=[],y=m/n;let _=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const T=A/t;h.x=-e*Math.cos(i+T*o)*Math.sin(a+y*r),h.y=e*Math.cos(a+y*r),h.z=e*Math.sin(i+T*o)*Math.sin(a+y*r),x.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(T+_,1-y),g.push(c++)}d.push(g)}for(let m=0;m<n;m++)for(let g=0;g<t;g++){const y=d[m][g+1],_=d[m][g],A=d[m+1][g],T=d[m+1][g+1];(m!==0||a>0)&&f.push(y,_,T),(m!==n-1||l<Math.PI)&&f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new pt(x,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class It extends Wt{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],d=new E,h=new E,u=new E;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){const v=x/i*o,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),r.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(x/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){const v=(i+1)*f+x-1,p=(i+1)*(f-1)+x-1,m=(i+1)*(f-1)+x,g=(i+1)*f+x;a.push(v,p,g),a.push(p,m,g)}this.setIndex(a),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yi extends Wt{constructor(e=new Wl(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};const a=e.computeFrenetFrames(t,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new E,l=new E,c=new B;let d=new E;const h=[],u=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let y=0;y<t;y++)p(y);p(o===!1?t:0),g(),m()}function p(y){d=e.getPointAt(y/t,d);const _=a.normals[y],A=a.binormals[y];for(let T=0;T<=i;T++){const R=T/i*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*_.x+I*A.x,l.y=b*_.y+I*A.y,l.z=b*_.z+I*A.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=d.x+n*l.x,r.y=d.y+n*l.y,r.z=d.z+n*l.z,h.push(r.x,r.y,r.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const A=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),R=(i+1)*y+_,I=(i+1)*(y-1)+_;x.push(A,T,I),x.push(T,R,I)}}function g(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yi(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rx extends rn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class ee extends Gs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xl extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Px extends Xl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const dr=new At,wh=new E,Eh=new E;class Fd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),dr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ch=new At,io=new E,ur=new E;class Ox extends Fd{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),io.setFromMatrixPosition(e.matrixWorld),n.position.copy(io),ur.copy(n.position),ur.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ur),n.updateMatrixWorld(),i.makeTranslation(-io.x,-io.y,-io.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}}class _o extends Xl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ox}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ix extends Fd{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lx extends Xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Ix}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Th();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Th(){return performance.now()}const Ah=new At;class Nx{constructor(e,t,n=0,i=1/0){this.ray=new pd(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(e,t=!0,n=[]){return Sl(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)Sl(e[i],this,n,t);return n.sort(Rh),n}}function Rh(s,e){return s.distance-e.distance}function Sl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)Sl(o[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);const Bd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ws{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dx=new Ul(-1,1,1,-1,0,1);class Fx extends Wt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const Hx=new Fx;class Yl{constructor(e){this._mesh=new S(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bx extends Ws{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=go.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Yl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ph extends Ws{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class Ux extends Ws{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class kx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bx(Bd),this.copyPass.material.blending=oi,this.clock=new Hd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ph!==void 0&&(a instanceof Ph?n=!0:a instanceof Ux&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class zx extends Ws{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Gx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Bs extends Ws{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new B(e.x,e.y):new B(256,256),this.clearColor=new Ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(o,a,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Dn(o,a,{type:ai});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Dn(o,a,{type:ai});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=Gx;this.highPassUniforms=go.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new B(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Bd;this.copyUniforms=go.clone(d.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ve,this.oldClearAlpha=1,this.basic=new Ie,this.fsQuad=new Yl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new B(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Bs.BlurDirectionX=new B(1,0);Bs.BlurDirectionY=new B(0,1);const Vx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Wx extends Ws{constructor(){super();const e=Vx;this.uniforms=go.clone(e.uniforms),this.material=new Rx({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Yl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class qx{constructor(){this.ctx=null,this.noiseBuffer=null,this.waterSource=null,this.waterGain=null,this.hums={},this.muted=!1}toggleMute(){var e,t;if(this.muted=!this.muted,this.muted&&this.waterGain&&this.ctx&&this.waterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05),this.muted&&this.ctx)for(const n of Object.values(this.hums))(t=(e=n.gain)==null?void 0:e.gain)==null||t.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return this.muted}setHumLoop(e,t,n=220,i="lowpass",o=.03){if(this.muted&&(t=!1),t){const a=this.ensure();if(!a||!this.noiseBuffer)return;if(!this.hums[e]){const r=a.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const l=a.createBiquadFilter();l.type=i,l.frequency.value=n,i==="bandpass"&&(l.Q.value=1.4);const c=a.createGain();c.gain.setValueAtTime(1e-4,a.currentTime),r.connect(l),l.connect(c),c.connect(a.destination),r.start(),this.hums[e]={src:r,gain:c}}this.hums[e].gain.gain.setTargetAtTime(o,a.currentTime,.12)}else if(this.hums[e]&&this.ctx){const a=this.hums[e];delete this.hums[e],a.gain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.1),setTimeout(()=>{var r,l;try{(r=a.src)==null||r.stop()}catch{}try{(l=a.gain)==null||l.disconnect()}catch{}},280)}}ensure(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e;const t=this.ctx.sampleRate*1.5,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;this.noiseBuffer=n}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playGlassClink(e=1){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createOscillator(),a=t.createGain();i.type="sine",o.type="triangle",i.frequency.setValueAtTime(2100*e,n),o.frequency.setValueAtTime(3680*e,n),a.gain.setValueAtTime(.075,n),a.gain.exponentialRampToValueAtTime(5e-4,n+.14),i.connect(a),o.connect(a),a.connect(t.destination),i.start(n),o.start(n),i.stop(n+.15),o.stop(n+.15)}playPour(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1280,t+.36),i.Q.value=3.5;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.13,t+.06),o.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.4)}playIgnite(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(1100,t),i.frequency.exponentialRampToValueAtTime(220,t+.35);const o=e.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.38)}playExplosion(e=1){const t=this.ensure();if(!t||!this.noiseBuffer)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(135,n),i.frequency.exponentialRampToValueAtTime(32,n+.45),o.gain.setValueAtTime(.28*e,n),o.gain.exponentialRampToValueAtTime(.001,n+.5),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.52);const a=t.createBufferSource();a.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(280,n+.65);const l=t.createGain();l.gain.setValueAtTime(.22*e,n),l.gain.exponentialRampToValueAtTime(.001,n+.68),a.connect(r),r.connect(l),l.connect(t.destination),a.start(n),a.stop(n+.7)}playFizz(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="highpass",i.frequency.value=2800;const o=e.createGain();o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.52)}playVisorBoot(){const e=this.ensure();if(!e)return;const t=e.currentTime;[520,780,1180,1560].forEach((i,o)=>{const a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(i,t+o*.06),r.gain.setValueAtTime(.045,t+o*.06),r.gain.exponentialRampToValueAtTime(.001,t+o*.06+.14),a.connect(r),r.connect(e.destination),a.start(t+o*.06),a.stop(t+o*.06+.15)})}playBeep(e=1280){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(e,n),o.gain.setValueAtTime(.055,n),o.gain.exponentialRampToValueAtTime(.001,n+.09),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.1)}playScanLock(){const e=this.ensure();if(!e)return;const t=e.currentTime;[940,1420].forEach((n,i)=>{const o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(n,t+i*.045),a.gain.setValueAtTime(.032,t+i*.045),a.gain.exponentialRampToValueAtTime(8e-4,t+i*.045+.08),o.connect(a),a.connect(e.destination),o.start(t+i*.045),o.stop(t+i*.045+.09)})}setWaterRunning(e,t=1){const n=this.ensure();if(!(!n||!this.noiseBuffer)){if(e){if(!this.waterSource){const o=n.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1150,a.Q.value=.7;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=3400;const l=n.createGain();l.gain.setValueAtTime(.001,n.currentTime),o.connect(a),a.connect(r),r.connect(l),l.connect(n.destination),o.start(),this.waterSource=o,this.waterGain=l}const i=Math.max(.001,Math.min(.11,.085*t));this.waterGain.gain.setTargetAtTime(i,n.currentTime,.08)}else if(this.waterGain){this.waterGain.gain.setTargetAtTime(1e-4,n.currentTime,.08);const i=this.waterSource,o=this.waterGain;this.waterSource=null,this.waterGain=null,setTimeout(()=>{try{i==null||i.stop()}catch{}try{o==null||o.disconnect()}catch{}},250)}}}}const qe=new qx,ct={H2O:{id:"H2O",name:"Deionized Water",formula:"H₂O",molarity:55.5,density:1,color:13363703,opacity:.2,state:"liquid",pH:7,kind:"solvent",bottleType:"clear",hazard:"0-0-0",shelf:"island"},H2O2:{id:"H2O2",name:"Hydrogen Peroxide (30%)",formula:"H₂O₂",molarity:9.8,density:1.11,color:14677503,opacity:.26,state:"liquid",pH:5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-2",shelf:"hood"},Ethanol:{id:"Ethanol",name:"Absolute Ethanol",formula:"C₂H₅OH",molarity:17.1,density:.79,color:15661311,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Acetone:{id:"Acetone",name:"Propanone (Acetone)",formula:"CH₃COCH₃",molarity:13.6,density:.79,color:15858175,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Glycerin:{id:"Glycerin",name:"Glycerol (Anhydrous)",formula:"C₃H₈O₃",molarity:13.7,density:1.26,color:16054524,opacity:.32,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-1-0",shelf:"hood"},HCl:{id:"HCl",name:"Hydrochloric Acid (3M)",formula:"HCl",molarity:3,density:1.05,color:15398655,opacity:.24,state:"liquid",pH:.5,kind:"acid",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},H2SO4:{id:"H2SO4",name:"Sulfuric Acid (2M)",formula:"H₂SO₄",molarity:2,density:1.12,color:15792127,opacity:.28,state:"liquid",pH:.3,kind:"acid",strength:1.5,bottleType:"clear",hazard:"3-0-2",shelf:"island"},HNO3:{id:"HNO3",name:"Nitric Acid (6M)",formula:"HNO₃",molarity:6,density:1.19,color:16774870,opacity:.3,state:"liquid",pH:.2,kind:"acid",strength:1,bottleType:"amber",hazard:"3-0-2",shelf:"hood"},CH3COOH:{id:"CH3COOH",name:"Acetic Acid (2M)",formula:"CH₃COOH",molarity:2,density:1.02,color:15529983,opacity:.24,state:"liquid",pH:2.4,kind:"acid",strength:.15,bottleType:"clear",hazard:"2-2-0",shelf:"organic"},H2C2O4:{id:"H2C2O4",name:"Oxalic Acid (0.5M)",formula:"H₂C₂O₄",molarity:.5,density:1.03,color:15792639,opacity:.25,state:"liquid",pH:1.6,kind:"acid",strength:.4,bottleType:"clear",hazard:"2-0-0",shelf:"island"},NaOH:{id:"NaOH",name:"Sodium Hydroxide (2M)",formula:"NaOH",molarity:2,density:1.08,color:15398399,opacity:.24,state:"liquid",pH:13.8,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},KOH:{id:"KOH",name:"Potassium Hydroxide (2M)",formula:"KOH",molarity:2,density:1.09,color:15595263,opacity:.24,state:"liquid",pH:13.9,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},NH3:{id:"NH3",name:"Aqueous Ammonia (4M)",formula:"NH₄OH",molarity:4,density:.96,color:15595775,opacity:.24,state:"liquid",pH:11.8,kind:"base",strength:.45,bottleType:"clear",hazard:"2-1-0",shelf:"island"},CaOH2:{id:"CaOH2",name:"Limewater (Sat.)",formula:"Ca(OH)₂",molarity:.02,density:1.01,color:15923967,opacity:.24,state:"liquid",pH:12.2,kind:"base",strength:.2,bottleType:"clear",hazard:"2-0-0",shelf:"salt"},Phenolphthalein:{id:"Phenolphthalein",name:"Phenolphthalein",formula:"C₂₀H₁₄O₄",molarity:.03,density:.85,color:16120319,opacity:.25,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethylOrange:{id:"MethylOrange",name:"Methyl Orange",formula:"C₁₄H₁₄N₃NaO₃S",molarity:.02,density:.98,color:16347926,opacity:.84,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"2-0-0",shelf:"island"},UniversalInd:{id:"UniversalInd",name:"Universal pH Indicator",formula:"pH Mix",molarity:.05,density:.9,color:1096065,opacity:.78,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethyleneBlue:{id:"MethyleneBlue",name:"Methylene Blue Indicator",formula:"C₁₆H₁₈ClN₃S",molarity:.01,density:1,color:1920728,opacity:.88,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-0-0",shelf:"organic"},Starch:{id:"Starch",name:"Starch Indicator (1%)",formula:"(C₆H₁₀O₅)ₙ",molarity:.05,density:1,color:15857145,opacity:.42,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"0-0-0",shelf:"organic"},KMnO4:{id:"KMnO4",name:"Potassium Permanganate",formula:"KMnO₄",molarity:.1,density:1.02,color:10295117,opacity:.92,state:"liquid",pH:7,kind:"oxidizer",bottleType:"amber",hazard:"2-0-2",shelf:"island"},K2Cr2O7:{id:"K2Cr2O7",name:"Potassium Dichromate",formula:"K₂Cr₂O₇",molarity:.2,density:1.04,color:15357964,opacity:.88,state:"liquid",pH:4.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},K2CrO4:{id:"K2CrO4",name:"Potassium Chromate",formula:"K₂CrO₄",molarity:.2,density:1.03,color:16436245,opacity:.82,state:"liquid",pH:8.6,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"salt"},Iodine:{id:"Iodine",name:"Lugol Iodine Solution",formula:"I₂ / KI",molarity:.1,density:1.02,color:7877903,opacity:.88,state:"liquid",pH:6.5,kind:"oxidizer",bottleType:"amber",hazard:"2-0-0",shelf:"organic"},BromineWater:{id:"BromineWater",name:"Bromine Water (Sat.)",formula:"Br₂ (aq)",molarity:.2,density:1.03,color:12730636,opacity:.82,state:"liquid",pH:5.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},Na2S2O3:{id:"Na2S2O3",name:"Sodium Thiosulfate",formula:"Na₂S₂O₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:7.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"organic"},Tollens:{id:"Tollens",name:"Tollens Reagent",formula:"[Ag(NH₃)₂]⁺",molarity:.15,density:1.02,color:15988731,opacity:.26,state:"liquid",pH:11.2,kind:"organic",bottleType:"amber",hazard:"2-0-1",shelf:"organic"},FehlingA:{id:"FehlingA",name:"Fehling Solution A+B",formula:"Cu²⁺ Tartrate",molarity:.3,density:1.05,color:165063,opacity:.78,state:"liquid",pH:12,kind:"organic",bottleType:"clear",hazard:"2-0-0",shelf:"organic"},Glucose:{id:"Glucose",name:"D-Glucose Solution",formula:"C₆H₁₂O₆",molarity:.5,density:1.03,color:16054783,opacity:.28,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"0-0-0",shelf:"organic"},Phenol:{id:"Phenol",name:"Phenol Solution (5%)",formula:"C₆H₅OH",molarity:.5,density:1.02,color:16642808,opacity:.3,state:"liquid",pH:5.8,kind:"organic",bottleType:"amber",hazard:"3-2-0",shelf:"organic"},Luminol:{id:"Luminol",name:"Luminol Reagent (Alkaline)",formula:"C₈H₇N₃O₂",molarity:.05,density:1.02,color:14742270,opacity:.32,state:"liquid",pH:11,kind:"organic",bottleType:"amber",hazard:"1-0-0",shelf:"organic"},CuSO4:{id:"CuSO4",name:"Copper(II) Sulfate",formula:"CuSO₄",molarity:.5,density:1.08,color:959977,opacity:.68,state:"liquid",pH:4.8,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:2293657,shelf:"island"},CuCl2:{id:"CuCl2",name:"Copper(II) Chloride",formula:"CuCl₂",molarity:.5,density:1.07,color:889992,opacity:.72,state:"liquid",pH:4.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:3003583,shelf:"salt"},FeCl3:{id:"FeCl3",name:"Iron(III) Chloride",formula:"FeCl₃",molarity:.5,density:1.07,color:14251782,opacity:.74,state:"liquid",pH:2.2,kind:"salt",bottleType:"amber",hazard:"2-0-0",shelf:"island"},FeSO4:{id:"FeSO4",name:"Iron(II) Sulfate",formula:"FeSO₄",molarity:.5,density:1.06,color:8843180,opacity:.52,state:"liquid",pH:4,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},K4FeCN6:{id:"K4FeCN6",name:"Pot. Ferrocyanide",formula:"K₄[Fe(CN)₆]",molarity:.3,density:1.04,color:16639626,opacity:.52,state:"liquid",pH:7.2,kind:"salt",bottleType:"amber",hazard:"1-0-0",shelf:"island"},KSCN:{id:"KSCN",name:"Pot. Thiocyanate",formula:"KSCN",molarity:.5,density:1.03,color:15857663,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},PbNO3:{id:"PbNO3",name:"Lead(II) Nitrate",formula:"Pb(NO₃)₂",molarity:.3,density:1.09,color:15857663,opacity:.28,state:"liquid",pH:4.5,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"island"},KI:{id:"KI",name:"Potassium Iodide",formula:"KI",molarity:.6,density:1.07,color:16054783,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"amber",hazard:"1-0-0",flameColor:12616956,shelf:"island"},KBr:{id:"KBr",name:"Potassium Bromide",formula:"KBr",molarity:.6,density:1.06,color:16054783,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:12616956,shelf:"salt"},AgNO3:{id:"AgNO3",name:"Silver Nitrate",formula:"AgNO₃",molarity:.2,density:1.03,color:16054783,opacity:.26,state:"liquid",pH:5.5,kind:"salt",bottleType:"amber",hazard:"3-0-1",shelf:"salt"},BaCl2:{id:"BaCl2",name:"Barium Chloride",formula:"BaCl₂",molarity:.4,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:6.8,kind:"salt",bottleType:"clear",hazard:"3-0-0",flameColor:8702998,shelf:"salt"},CaCl2:{id:"CaCl2",name:"Calcium Chloride",formula:"CaCl₂",molarity:.5,density:1.06,color:15923455,opacity:.25,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16347926,shelf:"salt"},Na2CO3:{id:"Na2CO3",name:"Sodium Carbonate",formula:"Na₂CO₃",molarity:1,density:1.09,color:15857663,opacity:.26,state:"liquid",pH:11.4,kind:"base",strength:.4,bottleType:"clear",hazard:"2-0-0",flameColor:16498468,shelf:"salt"},NaHCO3:{id:"NaHCO3",name:"Sodium Bicarbonate",formula:"NaHCO₃",molarity:.8,density:1.05,color:16054783,opacity:.24,state:"liquid",pH:8.4,kind:"base",strength:.15,bottleType:"clear",hazard:"0-0-0",flameColor:16498468,shelf:"salt"},Na2S:{id:"Na2S",name:"Sodium Sulfide (S²⁻)",formula:"Na₂S",molarity:.4,density:1.05,color:16710083,opacity:.34,state:"liquid",pH:12.1,kind:"salt",bottleType:"amber",hazard:"3-1-1",shelf:"salt"},Na2SO3:{id:"Na2SO3",name:"Sodium Sulfite (SO₃²⁻)",formula:"Na₂SO₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:9.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},NaNO2:{id:"NaNO2",name:"Sodium Nitrite (NO₂⁻)",formula:"NaNO₂",molarity:.5,density:1.05,color:16579555,opacity:.28,state:"liquid",pH:7.8,kind:"salt",bottleType:"amber",hazard:"2-0-2",shelf:"salt"},NaCl:{id:"NaCl",name:"Sodium Chloride",formula:"NaCl",molarity:1,density:1.04,color:15529983,opacity:.24,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"0-0-0",flameColor:16758531,shelf:"salt"},SrCl2:{id:"SrCl2",name:"Strontium Chloride",formula:"SrCl₂",molarity:.5,density:1.06,color:15857919,opacity:.26,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:15680580,shelf:"salt"},LiCl:{id:"LiCl",name:"Lithium Chloride",formula:"LiCl",molarity:.5,density:1.04,color:15857919,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16007006,shelf:"salt"},CoCl2:{id:"CoCl2",name:"Cobalt(II) Chloride",formula:"CoCl₂",molarity:.4,density:1.05,color:16007006,opacity:.64,state:"liquid",pH:5.5,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},NiSO4:{id:"NiSO4",name:"Nickel(II) Sulfate",formula:"NiSO₄",molarity:.4,density:1.06,color:1096065,opacity:.64,state:"liquid",pH:5.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},MnSO4:{id:"MnSO4",name:"Manganese(II) Sulfate",formula:"MnSO₄",molarity:.4,density:1.06,color:16574451,opacity:.36,state:"liquid",pH:5.6,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},ZnSO4:{id:"ZnSO4",name:"Zinc Sulfate (Zn²⁺)",formula:"ZnSO₄",molarity:.5,density:1.07,color:15857663,opacity:.26,state:"liquid",pH:5.2,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},AlCl3:{id:"AlCl3",name:"Aluminium Chloride",formula:"AlCl₃",molarity:.5,density:1.06,color:15792127,opacity:.26,state:"liquid",pH:3.4,kind:"salt",bottleType:"clear",hazard:"2-0-1",shelf:"salt"},ZnGranules:{id:"ZnGranules",name:"Zinc Metal Granules",formula:"Zn (s)",molarity:15,density:7.14,color:9741240,opacity:.95,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-1-0",shelf:"hood"},CuTurnings:{id:"CuTurnings",name:"Copper Turnings",formula:"Cu (s)",molarity:14,density:8.96,color:14251845,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-0-0",flameColor:2293657,shelf:"hood"},MgRibbon:{id:"MgRibbon",name:"Magnesium Ribbon",formula:"Mg (s)",molarity:12,density:1.74,color:14870768,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-3-1",flameColor:16777215,shelf:"hood"},AlPowder:{id:"AlPowder",name:"Aluminium Powder",formula:"Al (s)",molarity:14,density:2.7,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-2-1",shelf:"hood"},LiMetal:{id:"LiMetal",name:"Lithium Metal",formula:"Li (s)",molarity:10,density:.53,color:13751771,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16007006,shelf:"hood"},NaMetal:{id:"NaMetal",name:"Sodium Metal (in Oil)",formula:"Na (s)",molarity:10,density:.97,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16498468,shelf:"hood"},KMetal:{id:"KMetal",name:"Potassium Metal",formula:"K (s)",molarity:9,density:.86,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-3",flameColor:12616956,shelf:"hood"},CaC2:{id:"CaC2",name:"Calcium Carbide",formula:"CaC₂ (s)",molarity:8,density:2.22,color:4674921,opacity:.96,state:"solid",pH:7,kind:"salt",bottleType:"jar",hazard:"2-3-2",shelf:"hood"},MnO2:{id:"MnO2",name:"Manganese(IV) Oxide",formula:"MnO₂ (s)",molarity:8,density:5.03,color:1976635,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},Fe2O3:{id:"Fe2O3",name:"Iron(III) Oxide (Thermite)",formula:"Fe₂O₃ (s)",molarity:7,density:5.24,color:10033947,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-1",shelf:"hood"},NH4Cr2O7:{id:"NH4Cr2O7",name:"Ammonium Dichromate",formula:"(NH₄)₂Cr₂O₇",molarity:5,density:2.15,color:16347926,opacity:.96,state:"solid",pH:4.5,kind:"oxidizer",bottleType:"jar",hazard:"3-2-2",shelf:"hood"},KClO3:{id:"KClO3",name:"Potassium Chlorate",formula:"KClO₃ (s)",molarity:6,density:2.34,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-3",shelf:"hood"},KNO3Solid:{id:"KNO3Solid",name:"Potassium Nitrate (Saltpeter)",formula:"KNO₃ (s)",molarity:6,density:2.11,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-2",shelf:"hood"},Sucrose:{id:"Sucrose",name:"Sucrose Crystals",formula:"C₁₂H₂₂O₁₁ (s)",molarity:4,density:1.59,color:16777215,opacity:.95,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-1-0",shelf:"hood"},IodineSolid:{id:"IodineSolid",name:"Iodine Crystals",formula:"I₂ (s)",molarity:5,density:4.93,color:3223169,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},KMnO4Solid:{id:"KMnO4Solid",name:"KMnO₄ Crystals (Solid)",formula:"KMnO₄ (s)",molarity:6,density:2.7,color:8591427,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-2",shelf:"hood"},Sulfur:{id:"Sulfur",name:"Sulfur Powder",formula:"S₈ (s)",molarity:8,density:2.07,color:16436245,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-2-0",shelf:"hood"},Charcoal:{id:"Charcoal",name:"Activated Carbon / Charcoal",formula:"C (s)",molarity:10,density:1.8,color:1579035,opacity:.98,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-2-0",shelf:"hood"},CaMetal:{id:"CaMetal",name:"Calcium Metal Turnings",formula:"Ca (s)",molarity:10,density:1.55,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"2-2-2",flameColor:16347926,shelf:"hood"}},_a=[{cat:"JEE Salt Analysis",name:"Fe³⁺ Blood-Red Thiocyanate",eq:"FeCl₃ + 3 KSCN → [Fe(SCN)(H₂O)₅]²⁺ (Blood Red)",note:"Confirmatory test for Group III Fe³⁺ ion."},{cat:"JEE Salt Analysis",name:"Prussian Blue Synthesis (Fe³⁺)",eq:"4 FeCl₃ + 3 K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃↓ + 12 KCl",note:"Intense royal Prussian Blue precipitate confirms Fe³⁺."},{cat:"JEE Salt Analysis",name:"Turnbull Blue (Fe²⁺ + Ferrocyanide)",eq:"FeSO₄ + K₄[Fe(CN)₆] → Bluish-White / Light Blue ↓",note:"Distinguishes Fe²⁺ from Fe³⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Ferrocyanide (Chocolate)",eq:"2 CuSO₄ + K₄[Fe(CN)₆] → Cu₂[Fe(CN)₆]↓ (Chocolate Brown)",note:"Classic JEE confirmatory test for Cu²⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Tetraammine Complex",eq:"[Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Deep Sapphire)",note:"Pale blue Cu(OH)₂ dissolves in excess NH₄OH."},{cat:"JEE Salt Analysis",name:"Copper(II) Hydroxide Precipitation",eq:"CuSO₄ + 2 NaOH → Cu(OH)₂↓ (Sky Blue) + Na₂SO₄",note:"Turns black CuO↓ on boiling (>70 °C)!"},{cat:"JEE Salt Analysis",name:"Copper(II) Sulfide Black Precipitate",eq:"CuSO₄ + Na₂S → CuS↓ (Black) + Na₂SO₄",note:"Group II black sulfide precipitate."},{cat:"JEE Salt Analysis",name:"Lead(II) Sulfide Black Precipitate",eq:"Pb(NO₃)₂ + Na₂S → PbS↓ (Black)",note:"Group I/II black sulfide."},{cat:"JEE Salt Analysis",name:"Lead(II) Chromate Yellow Test",eq:"Pb(NO₃)₂ + K₂CrO₄ → PbCrO₄↓ (Chrome Yellow)",note:"Confirmatory test for Pb²⁺."},{cat:"JEE Salt Analysis",name:"Lead(II) Iodide Golden Rain",eq:"Pb(NO₃)₂ + 2 KI → PbI₂↓ (Golden Crystals)",note:"Dissolves on heating >70 °C and recrystallizes."},{cat:"JEE Salt Analysis",name:"Silver Chloride White Precipitate",eq:"AgNO₃ + Cl⁻ → AgCl↓ (Curdy White)",note:"Confirms Cl⁻ anion; dissolves in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Bromide Pale Yellow",eq:"AgNO₃ + KBr → AgBr↓ (Pale Yellow)",note:"Confirms Br⁻ anion."},{cat:"JEE Salt Analysis",name:"Silver Iodide Bright Yellow",eq:"AgNO₃ + KI → AgI↓ (Yellow)",note:"Confirms I⁻ anion; insoluble in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Chromate Brick-Red",eq:"2 AgNO₃ + K₂CrO₄ → Ag₂CrO₄↓ (Brick Red)",note:"Used in Mohr titration endpoint."},{cat:"JEE Salt Analysis",name:"Sulfate Barium White Test",eq:"BaCl₂ + SO₄²⁻ → BaSO₄↓ (Dense White)",note:"Confirms SO₄²⁻; insoluble in conc. HCl."},{cat:"JEE Salt Analysis",name:"Barium Chromate Yellow",eq:"BaCl₂ + K₂CrO₄ → BaCrO₄↓ (Yellow)",note:"Confirms Ba²⁺ in Group V."},{cat:"JEE Salt Analysis",name:"Carbonate / Bicarbonate Effervescence",eq:"CO₃²⁻ / HCO₃⁻ + 2 H⁺ → H₂O + CO₂(g)↑",note:"Brisk colorless CO₂ effervescence."},{cat:"JEE Salt Analysis",name:"Limewater Milky Test",eq:"CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White)",note:"Confirms carbonate / CO₂."},{cat:"JEE Salt Analysis",name:"Sulfite SO₂ Evolution & KMnO₄ Bleach",eq:"SO₃²⁻ + 2 H⁺ → SO₂↑ + H₂O | SO₃²⁻ + MnO₄⁻ → Colorless",note:"Sulfite reduces purple permanganate & orange dichromate."},{cat:"JEE Salt Analysis",name:"Sulfide H₂S Rotten-Egg Gas Evolution",eq:"Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑",note:"Turns Pb(NO₃)₂ black."},{cat:"JEE Salt Analysis",name:"Nitrite Brown NO₂ Evolution",eq:"2 NaNO₂ + 2 HCl → NO↑ + NO₂↑ (Brown) + H₂O",note:"Dilute acid releases brown fumes from NO₂⁻!"},{cat:"JEE Salt Analysis",name:"Nitrite + KI Starch-Blue Oxidation",eq:"2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ + 2 H₂O",note:"Liberated I₂ turns Starch deep blue-black."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hydroxide Apple-Green",eq:"NiSO₄ + 2 NaOH → Ni(OH)₂↓ (Apple Green)",note:"Group IV Ni²⁺ test."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hexammine Violet-Blue",eq:"NiSO₄ + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Violet-Blue)",note:"Complexation of Ni²⁺ with excess ammonia."},{cat:"JEE Salt Analysis",name:"Manganese(II) Hydroxide Buff-Brown",eq:"MnSO₄ + 2 NaOH → Mn(OH)₂↓ (Buff → Brown)",note:"Group IV Mn²⁺ precipitates."},{cat:"JEE Salt Analysis",name:"Zinc Hydroxide Amphoteric Dissolve",eq:"ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White) → [Zn(OH)₄]²⁻",note:"Soluble in excess NaOH."},{cat:"JEE Salt Analysis",name:"Aluminium Hydroxide Gelatinous White",eq:"AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White)",note:"Group III Al³⁺ confirmatory test."},{cat:"JEE Salt Analysis",name:"Iron(III) Hydroxide Reddish-Brown",eq:"FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Red-Brown)",note:"Group III Fe³⁺ rust precipitate."},{cat:"JEE Salt Analysis",name:"Iron(II) Hydroxide Dirty-Green",eq:"FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green)",note:"Slowly oxidizes on air contact."},{cat:"JEE Salt Analysis",name:"Cobalt(II) Chloride Equilibrium Shift",eq:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue)",note:"Add HCl for blue; dilute with H₂O for pink!"},{cat:"Titrations & Redox",name:"Acid–Base Neutralization (Exothermic)",eq:"H⁺ + OH⁻ → H₂O  [ΔH = -57.3 kJ/mol]",note:"Sharp pH jump + heat release."},{cat:"Titrations & Redox",name:"Phenolphthalein Magenta Endpoint",eq:"HIn (Colorless, pH < 8.2) ↔ In⁻ (Magenta, pH ≥ 8.2)",note:"Standard +1/+2 titration indicator."},{cat:"Titrations & Redox",name:"Methyl Orange Acid-Base Shift",eq:"pH < 3.1 (Red) ↔ 3.1–4.4 (Orange) ↔ >4.4 (Yellow)",note:"Used for strong acid vs weak base (Na₂CO₃)."},{cat:"Titrations & Redox",name:"Universal Indicator Full pH Rainbow",eq:"pH 1 Red → 4 Orange → 7 Green → 10 Blue → 13 Violet",note:"Visual pH across 0–14 scale."},{cat:"Titrations & Redox",name:"KMnO₄ vs FeSO₄ Self-Titration",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O",note:"JEE classic redox titration."},{cat:"Titrations & Redox",name:"KMnO₄ vs Oxalic Acid (Warm >55 °C)",eq:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑",note:"Autocatalyzed by Mn²⁺ when warmed!"},{cat:"Titrations & Redox",name:"Chromate–Dichromate pH Equilibrium",eq:"2 CrO₄²⁻ (Yellow) + 2 H⁺ ⇌ Cr₂O₇²⁻ (Orange) + H₂O",note:"Reversible with acid/base (JEE Inorganic)."},{cat:"Titrations & Redox",name:"Chromium Pentoxide Butterfly Blue (CrO₅)",eq:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",note:"Famous JEE Advanced peroxide complex!"},{cat:"Titrations & Redox",name:"Chemical Chameleon (KMnO₄ + NaOH + Glucose)",eq:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",note:"Watch manganese step through 3 oxidation states!"},{cat:"Titrations & Redox",name:"Blue Bottle (Glucose + NaOH + Methylene Blue)",eq:"MB (Blue) + Glucose → Colorless  |  Swirl [T] + O₂ → Blue",note:"Shake/swirl [T] to re-oxidize back to deep blue!"},{cat:"Titrations & Redox",name:"Iodine–Thiosulfate Iodometric Bleaching",eq:"I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻",note:"Foundation of iodometric titrations."},{cat:"Titrations & Redox",name:"Dichromate + KI Iodine Liberation",eq:"Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O",note:"Liberates brown I₂."},{cat:"Organic Tests",name:"Tollens Silver Mirror (Aldehyde)",eq:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓",note:"Heat >42 °C to deposit reflective silver mirror!"},{cat:"Organic Tests",name:"Fehling Brick-Red Cu₂O Test",eq:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O↓ (Red)",note:"Distinguishes aldehydes/reducing sugars."},{cat:"Organic Tests",name:"Iodoform Yellow Crystals (Methyl Ketone)",eq:"CH₃COCH₃ / C₂H₅OH + I₂ + NaOH → CHI₃↓ (Yellow)",note:"Confirms CH₃-CO- or CH₃-CH(OH)- group."},{cat:"Organic Tests",name:"Bromine Water + Phenol Tribromophenol",eq:"C₆H₅OH + 3 Br₂(aq) → 2,4,6-Tribromophenol↓ (White)",note:"Instant decolorization + white precipitate."},{cat:"Organic Tests",name:"Neutral FeCl₃ + Phenol Violet Complex",eq:"6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Deep Violet)",note:"Classic +2 organic phenol test."},{cat:"Organic Tests",name:"Ethanol Oxidation by Acidified Dichromate",eq:"3 C₂H₅OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃CHO + 2 Cr³⁺ (Green)",note:"Orange Cr(VI) reduces to emerald Cr(III)."},{cat:"Organic Tests",name:"Iodine–Starch Helix Complex",eq:"I₂ + Amylose Starch → Deep Blue-Black Complex",note:"Sensitive indicator for trace iodine."},{cat:"Energetic & Metals",name:"Lithium + Water Crimson Fizz",eq:"2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Spark",note:"Group 1 reactivity series (#1)."},{cat:"Energetic & Metals",name:"Sodium + Water Golden Burst",eq:"2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Flash",note:"Group 1 reactivity series (#2)."},{cat:"Energetic & Metals",name:"Potassium + Water Lilac Ignition",eq:"2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Explosion",note:"Most vigorous Group 1 metal demo!"},{cat:"Energetic & Metals",name:"Thermite (Fe₂O₃ + Al + Mg Fuse) >80 °C",eq:"Fe₂O₃ + 2 Al —[Δ]→ 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",note:"Place in Crucible & heat on Bunsen Burner!"},{cat:"Energetic & Metals",name:"KMnO₄ + Glycerol Spontaneous Flame",eq:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → Fire + Steam + Mn₂O₃",note:"Self-igniting hypergolic oxidation!"},{cat:"Energetic & Metals",name:"KClO₃ + Sucrose Oxidation Plume",eq:"8 KClO₃ + C₁₂H₂₂O₁₁ —[Δ]→ 8 KCl + 12 CO₂↑ + Lilac Plume",note:"Heat >68 °C on Bunsen Burner."},{cat:"Energetic & Metals",name:"Saltpeter Sugar Smoke Bomb (KNO₃ + Sucrose)",eq:"KNO₃(s) + Sucrose —[Δ]→ Dense White Smoke Plume",note:"Heat on Bunsen/Hotplate >75 °C."},{cat:"Energetic & Metals",name:"Aluminium + Iodine Vapor Eruption",eq:"2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Dense Violet I₂ Vapor",note:"Water triggers instant purple vapor + sparks."},{cat:"Energetic & Metals",name:"Ammonium Dichromate Volcano",eq:"(NH₄)₂Cr₂O₇ —[Δ]→ Cr₂O₃ (Green Ash) + N₂↑ + Sparks",note:"Heat >82 °C for orange sparks & green ash."},{cat:"Energetic & Metals",name:"Catalytic Elephant Toothpaste (H₂O₂ + KI/MnO₂)",eq:"2 H₂O₂(30%) → 2 H₂O + O₂↑ + Hot Foam Column",note:"Vigorous oxygen foam eruption."},{cat:"Energetic & Metals",name:"Calcium Carbide Acetylene Burst",eq:"CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂↓ + Flash",note:"Miners carbide lamp chemistry."},{cat:"Energetic & Metals",name:"Copper + Conc. Nitric Acid NO₂ Plume",eq:"Cu + 4 HNO₃ → Cu(NO₃)₂ (Green-Blue) + 2 NO₂↑ (Brown)",note:"Run inside Walk-In Fume Hood!"},{cat:"Energetic & Metals",name:"Mg / Zn + Acid Hydrogen Effervescence",eq:"Mg / Zn + 2 HCl → MCl₂ + H₂↑ + Heat",note:"Exothermic hydrogen evolution."},{cat:"Energetic & Metals",name:"Aluminium Amphoteric NaOH Reaction",eq:"2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂↑",note:"Proves Al is amphoteric (JEE classic)."},{cat:"Titrations & Redox",name:"Iodine Clock Reaction",eq:"H₂O₂ + 2 I⁻ + 2 H⁺ → I₂ + 2 H₂O  |  S₂O₃²⁻ Delay → Blue-Black",note:"Wait ~3 s while colorless S₂O₃²⁻ depletes, then snaps jet-black with Starch!"},{cat:"Titrations & Redox",name:"Copper–Silver Nitrate Displacement Tree",eq:"Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓",note:"Classic electrochemical series single-displacement metal crystals."},{cat:"Organic Tests",name:"Fischer Esterification (Ethyl Acetate)",eq:"CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ + H₂O",note:"Heat >58 °C with acid catalyst for sweet fruity ester synthesis."},{cat:"Energetic & Metals",name:"Ghost Ammonium Chloride Smoke",eq:"HCl(aq) + NH₃(aq) → NH₄Cl(s) (Dense White Aerosol)",note:"Produces instant billowing white ammonium chloride vapor cloud!"},{cat:"Energetic & Metals",name:"Emerald / Crimson Fire Beaker",eq:"C₂H₅OH + CuCl₂ / SrCl₂ —[Δ]→ Spectral Fire Torch",note:"Heat Ethanol + Metal Salt on Bunsen/Hotplate >62 °C for colored fire!"},{cat:"JEE Salt Analysis",name:"Artificial Blood Vanishing Mask",eq:"[Fe(SCN)]²⁺ (Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Clear)",note:"Oxalate ligand displaces SCN⁻, instantly bleaching red Fe(SCN)²⁺ colorless."},{cat:"Energetic & Metals",name:"Zinc + Sulfur Rocket Propellant Flash",eq:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flash",note:"Amateur rocketry solid propellant reaction inside Crucible."},{cat:"Energetic & Metals",name:"Magnesium + Superheated Steam Ignition",eq:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV Flash",note:"Burning Mg reduces water directly to magnesium oxide & hydrogen gas!"},{cat:"Titrations & Redox",name:"KMnO₄ + FeSO₄ Redox Permanganometry",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺ + 4 H₂O",note:"Self-indicating volumetric titration (+2 CBSE / JEE practical)."},{cat:"JEE Salt Analysis",name:"Nitrate Brown Ring Test (NO₃⁻)",eq:"[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Junction)",note:"Add freshly prepared FeSO₄ + Nitrate salt + H₂SO₄ for classic brown ring!"}],So=[{category:"JEE Qualitative Analysis",items:[{id:"fe_kscn",title:"Fe³⁺ Blood-Red Thiocyanate Test",equation:"FeCl₃(aq) + 3 KSCN(aq) → [Fe(SCN)(H₂O)₅]²⁺ + 3 KCl",steps:"Dispense Iron(III) Chloride into a beaker or test tube, then add Potassium Thiocyanate (KSCN). An instant deep blood-red complex confirms Fe³⁺.",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) to confirm Fe³⁺",targetReagent:"KSCN"}]},{id:"cr_butterfly",title:"Chromium Pentoxide Blue Butterfly (CrO₅)",equation:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",steps:"Mix Potassium Dichromate + H₂SO₄ in a beaker, then add 30% Hydrogen Peroxide (H₂O₂) to form the vivid deep-blue CrO₅ peroxide complex!",arSteps:[{text:"Dispense Potassium Dichromate (K₂Cr₂O₇) into a beaker",targetReagent:"K2Cr2O7"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Add 30% Hydrogen Peroxide (H₂O₂) for blue CrO₅!",targetReagent:"H2O2"}]},{id:"ba_so4",title:"Sulfate (SO₄²⁻) Confirmation via BaCl₂",equation:"BaCl₂(aq) + CuSO₄(aq) → BaSO₄(s)↓ + CuCl₂(aq)",steps:"Dispense Copper(II) Sulfate into a beaker, then add Barium Chloride (BaCl₂). Dense white BaSO₄ crystals precipitate immediately.",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Barium Chloride (BaCl₂) for white BaSO₄↓",targetReagent:"BaCl2"}]},{id:"co_eq",title:"Cobalt(II) Chloride Equilibrium Shift",equation:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue) + 6 H₂O",steps:"Pour pink Cobalt(II) Chloride into a flask, then add Hydrochloric Acid (HCl) to drive equilibrium toward deep blue [CoCl₄]²⁻.",arSteps:[{text:"Pour Cobalt(II) Chloride (CoCl₂) into a flask",targetReagent:"CoCl2"},{text:"Add Hydrochloric Acid (HCl) to shift equilibrium blue",targetReagent:"HCl"}]},{id:"cu_nh3",title:"Copper(II) Tetraammine & UV-Vis Scan",equation:"[Cu(H₂O)₆]²⁺ + 4 NH₃(aq) → [Cu(NH₃)₄]²⁺ (Royal Sapphire)",steps:"Pour Copper(II) Sulfate into a beaker, add Aqueous Ammonia (NH₄OH) for sapphire-blue [Cu(NH₃)₄]²⁺, then scan on the UV-Vis Spectrophotometer!",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Aqueous Ammonia (NH₄OH) for sapphire complex",targetReagent:"NH3"},{text:"Place vessel on UV-Vis Spectrophotometer & scan [E]",targetEquip:"spectro"}]},{id:"flame_test",title:"Atomic Emission Flame Spectroscopy",equation:"Li⁺ Crimson | Sr²⁺ Red | Na⁺ Gold | Ba²⁺ Green | Cu²⁺ Emerald | K⁺ Lilac",steps:"Pick up the Platinum Flame Loop [E], coat it with SrCl₂ / CuSO₄ / BaCl₂ [F], ignite the Bunsen Burner [E], and hold the loop in the flame [F]!",arSteps:[{text:"Pick up the Platinum Flame Test Loop [E]",targetKind:"flameloop"},{text:"Aim at Strontium Chloride (SrCl₂) & press [F]",targetReagent:"SrCl2"},{text:"Ignite Bunsen Burner [E] & press [F] to see crimson flame",targetEquip:"bunsen"}]},{id:"brown_ring",title:"Nitrate Brown Ring Test (NO₃⁻)",equation:"NO₃⁻ + 3 Fe²⁺ + 4 H⁺ + [Fe(H₂O)₆]²⁺ → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring)",steps:"Combine Lead(II) Nitrate or KNO₃ with Iron(II) Sulfate (FeSO₄) in a test tube, then add Sulfuric Acid (H₂SO₄) to form the signature deep brown ring!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a vessel",targetReagent:"PbNO3"},{text:"Add Iron(II) Sulfate (FeSO₄)",targetReagent:"FeSO4"},{text:"Carefully pour Sulfuric Acid (H₂SO₄) to form Brown Ring!",targetReagent:"H2SO4"}]}]},{category:"+1 / +2 Practicals & Titrations",items:[{id:"hcl_naoh",title:"Acid–Base Titration (Phenolphthalein)",equation:"HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   [ΔH = -57.3 kJ/mol]",steps:"Add HCl + Phenolphthalein to a Titration Flask. Place it under the NaOH Burette and drip NaOH [E] until the vivid magenta endpoint appears at pH > 8.2.",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a flask",targetReagent:"HCl"},{text:"Add Phenolphthalein indicator into the same flask",targetReagent:"Phenolphthalein"},{text:"Place flask under NaOH Burette & drip [E] to pink endpoint",targetEquip:"burette"}]},{id:"golden_rain",title:"Golden Rain Crystallization (PbI₂)",equation:"Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)↓ + 2 KNO₃(aq)",steps:"Mix Lead(II) Nitrate with Potassium Iodide in a beaker. Shimmering golden PbI₂ crystals swirl and settle! Spin in the Centrifuge or heat >70 °C!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI) to form Golden Rain PbI₂↓",targetReagent:"KI"},{text:"Place on Centrifuge & press [E] to separate crystals",targetEquip:"centrifuge"}]},{id:"kmno4_oxalic",title:"JEE KMnO₄ vs Oxalic Acid Titration",equation:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O",steps:"Pour Oxalic Acid (H₂C₂O₄) + H₂SO₄ into a flask, warm on the Hotplate (>50 °C), and titrate with purple KMnO₄ until self-indicator decolorization!",arSteps:[{text:"Pour Oxalic Acid (H₂C₂O₄) into a flask",targetReagent:"H2C2O4"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Warm flask on Hotplate (>50 °C) & titrate with KMnO₄",targetEquip:"hotplate"}]},{id:"chameleon",title:"Chemical Chameleon (Mn Oxidation States)",equation:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",steps:"Mix D-Glucose + NaOH in a beaker, then add KMnO₄. Watch manganese step rapidly through violet, emerald green, and golden amber!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Potassium Permanganate (KMnO₄) to trigger color shift",targetReagent:"KMnO4"}]},{id:"rainbow_ph",title:"Universal Indicator Full pH Rainbow",equation:"pH 1 Red ↔ pH 4 Orange ↔ pH 7 Green ↔ pH 10 Blue ↔ pH 13 Violet",steps:"Add Universal Indicator + HCl to a 500 mL beaker, then slowly titrate or pour NaOH step-by-step to watch every color of the pH rainbow!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Universal pH Indicator (vivid crimson red)",targetReagent:"UniversalInd"},{text:"Gradually add NaOH [F] or use Burette to sweep rainbow!",targetReagent:"NaOH"}]},{id:"cryo_gold",title:"Cryo-Chilled Golden Rain Crystal Snow",equation:"PbI₂(aq, Hot >70 °C) —[Cryo -2 °C]→ PbI₂(s)↓ Shimmering Flakes",steps:"Mix Pb(NO₃)₂ + KI in a beaker, place on the Peltier Cryo Chiller (-2 °C) [E] to trigger sparkling golden crystal precipitation!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI)",targetReagent:"KI"},{text:"Cool on Peltier Cryo Chiller (-2 °C) [E] for crystal snow!",targetEquip:"chiller"}]},{id:"blood_magic",title:"Fake Blood & Oxalate Vanishing Trick",equation:"Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (Red) —[C₂O₄²⁻]→ [Fe(C₂O₄)₃]³⁻ (Clear)",steps:"Synthesize deep artificial blood with FeCl₃ + KSCN, then add Oxalic Acid (H₂C₂O₄) to snap the red complex completely clear!",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) for fake blood",targetReagent:"KSCN"},{text:"Add Oxalic Acid (H₂C₂O₄) to vanish the blood red!",targetReagent:"H2C2O4"}]}]},{category:"Organic & Analytical Chemistry",items:[{id:"tollens",title:"Tollens Silver Mirror Test (Aldehyde)",equation:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓ + NH₃",steps:"Mix D-Glucose with Tollens Reagent in a beaker, then heat on the Hotplate or Bunsen Burner (>42 °C) to coat the vessel with metallic silver!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Tollens Reagent [Ag(NH₃)₂]⁺",targetReagent:"Tollens"},{text:"Warm beaker on Hotplate or Bunsen Burner (>42 °C)",targetEquip:"hotplate"}]},{id:"phenol_fecl3",title:"Phenol Identification (Neutral FeCl₃ & Br₂)",equation:"6 C₆H₅OH + FeCl₃ → Violet Complex  |  C₆H₅OH + 3 Br₂ → White ↓",steps:"Test Phenol Solution with Iron(III) Chloride for a vivid violet complex, or with Bromine Water for white 2,4,6-tribromophenol precipitate!",arSteps:[{text:"Dispense Phenol Solution into a test tube/beaker",targetReagent:"Phenol"},{text:"Add Iron(III) Chloride (FeCl₃) for violet complex",targetReagent:"FeCl3"}]},{id:"blue_bottle",title:'Oscillating "Blue Bottle" Redox Clock',equation:"MB (Blue) + Glucose/OH⁻ → Colorless  |  Swirl [T] + O₂ → Blue",steps:"Mix Glucose + NaOH + Methylene Blue in a flask. It turns colorless on standing; press [T] to swirl/oxygenate and snap it back to deep sapphire blue!",arSteps:[{text:"Pour D-Glucose into a flask",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Methylene Blue Indicator & swirl [T]!",targetReagent:"MethyleneBlue"}]},{id:"fehling",title:"Fehling Reducing Sugar Test (Brick-Red Cu₂O)",equation:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O(s)↓ + 3 H₂O",steps:"Mix D-Glucose with Fehling Solution A+B and warm >45 °C on the Hotplate or Bunsen Burner to precipitate brick-red Cu₂O!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Fehling Solution A+B",targetReagent:"FehlingA"},{text:"Heat on Hotplate or Bunsen Burner (>45 °C)",targetEquip:"hotplate"}]}]},{category:"Energetic & Dramatic Demos (Fume Hood)",items:[{id:"thermite",title:"Thermite Crucible Ignition (Fe₂O₃ + Al + Mg)",equation:"Fe₂O₃(s) + 2 Al(s) —[Mg Fuse, Δ]→ 2 Fe(l) + Al₂O₃ + Spark Shower",steps:"Add Iron(III) Oxide (Fe₂O₃) + Aluminium Powder + Magnesium Ribbon into a Porcelain Crucible, place on the Bunsen Ring Stand, and ignite [E] for an incandescent spark shower!",arSteps:[{text:"Pick up a Porcelain Crucible or Hood beaker",targetKind:"vessel"},{text:"Add Iron(III) Oxide (Fe₂O₃)",targetReagent:"Fe2O3"},{text:"Add Aluminium Powder (Al) & Magnesium Ribbon (Mg)",targetReagent:"AlPowder"},{text:"Place on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"alkali_k",title:"Potassium Metal + Water Lilac Explosion",equation:"2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)↑ + Lilac Fireball",steps:"Engage Fume Hood fan [E]! Fill a 500 mL beaker with DI Water + Phenolphthalein, then drop Potassium Metal (K) for an instant lilac spark burst and magenta KOH!",arSteps:[{text:"Turn ON a Fume Hood exhaust fan [E]",targetEquip:"fumehood"},{text:"Pour Deionized Water (H₂O) into a Hood beaker",targetReagent:"H2O"},{text:"Drop Potassium Metal (K) for lilac ignition!",targetReagent:"KMetal"}]},{id:"kmno4_glycerin",title:"KMnO₄ + Glycerol Spontaneous Flame",equation:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → 7 K₂CO₃ + 7 Mn₂O₃ + Steam + Fire",steps:"Place solid KMnO₄ Crystals in a Fume Hood crucible/beaker and pour Glycerol to trigger spontaneous roaring flames & steam!",arSteps:[{text:"Add KMnO₄ Solid Crystals into a crucible or beaker",targetReagent:"KMnO4Solid"},{text:"Pour Glycerol onto the crystals!",targetReagent:"Glycerin"}]},{id:"al_iodine",title:"Aluminium + Iodine Violet Vapor Eruption",equation:"2 Al(s) + 3 I₂(s) —[H₂O cat.]→ 2 AlI₃ + Purple I₂ Plume + Sparks",steps:"Combine Aluminium Powder + Iodine Crystals in a Hood beaker, then add DI Water as catalyst to unleash billowing purple iodine vapor and sparks!",arSteps:[{text:"Add Aluminium Powder (Al) into a Hood beaker",targetReagent:"AlPowder"},{text:"Add Iodine Crystals (I₂)",targetReagent:"IodineSolid"},{text:"Add Deionized Water (H₂O) to trigger purple vapor!",targetReagent:"H2O"}]},{id:"smoke_bomb",title:"Saltpeter + Sugar Smoke Plume (KNO₃)",equation:"KNO₃(s) + C₁₂H₂₂O₁₁(s) —[Δ]→ K₂CO₃ + N₂↑ + Dense White Smoke",steps:"Combine Potassium Nitrate (KNO₃) + Sucrose in a crucible/beaker and heat on the Bunsen Burner (>75 °C) for a massive billowing white smoke cloud!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) to a vessel",targetReagent:"KNO3Solid"},{text:"Add Sucrose Crystals",targetReagent:"Sucrose"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"elephant_toothpaste",title:'Catalytic Oxygen Foam ("Elephant Toothpaste")',equation:"2 H₂O₂(30%) —[I⁻ / MnO₂]→ 2 H₂O + O₂(g)↑ + Overflowing Foam",steps:"Pour 30% Hydrogen Peroxide into a 500 mL beaker or tall cylinder and add MnO₂ or KI catalyst for an overflowing oxygen foam column!",arSteps:[{text:"Pour 30% Hydrogen Peroxide (H₂O₂) into a large vessel",targetReagent:"H2O2"},{text:"Add MnO₂ or KI catalyst for foam eruption!",targetReagent:"MnO2"}]},{id:"volcano",title:"Ammonium Dichromate Chemical Volcano",equation:"(NH₄)₂Cr₂O₇(s) —[Δ]→ Cr₂O₃(s) (Green Ash) + N₂↑ + Sparks",steps:"Put Ammonium Dichromate in a vessel on the Bunsen Ring Stand and ignite [E] to erupt incandescent sparks and green Cr₂O₃ ash!",arSteps:[{text:"Add Ammonium Dichromate (NH₄)₂Cr₂O₇ to a vessel",targetReagent:"NH4Cr2O7"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"black_powder",title:"Classic Black Powder Deflagration",equation:"2 KNO₃ + S + 3 C —[Δ]→ K₂S + N₂↑ + 3 CO₂↑ + Flash & Smoke",steps:"Mix Potassium Nitrate (KNO₃) + Sulfur Powder + Charcoal inside a Fume Hood Crucible, place on the Bunsen Ring Stand, and ignite [E]!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) into a Crucible",targetReagent:"KNO3Solid"},{text:"Add Charcoal (C) & Sulfur Powder (S₈)",targetReagent:"Charcoal"},{text:"Place Crucible on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"luminol_glow",title:"Luminol Electric-Blue Chemiluminescence",equation:"Luminol + H₂O₂ —[Cu²⁺ / Fe³⁺]→ 3-APA* → hν (425 nm Blue Glow)",steps:"Mix Luminol Reagent + 30% Hydrogen Peroxide (H₂O₂) + a splash of CuSO₄ or FeCl₃ catalyst to watch the solution emit brilliant cold blue chemiluminescence!",arSteps:[{text:"Dispense Luminol Reagent into a flask",targetReagent:"Luminol"},{text:"Add 30% Hydrogen Peroxide (H₂O₂)",targetReagent:"H2O2"},{text:"Add Copper(II) Sulfate (CuSO₄) catalyst for blue glow!",targetReagent:"CuSO4"}]},{id:"carbon_snake",title:"Dehydration Carbon Serpent (Sucrose + H₂SO₄)",equation:"C₁₂H₂₂O₁₁(s) + H₂SO₄ → 12 C(s) (Expanding Column) + 11 H₂O(g)↑",steps:"Add Sucrose Crystals to a beaker in the Fume Hood and pour Sulfuric Acid (H₂SO₄) to grow a steaming black carbon foam column!",arSteps:[{text:"Add Sucrose Crystals to a Hood beaker",targetReagent:"Sucrose"},{text:"Pour Sulfuric Acid (H₂SO₄) to erupt carbon foam!",targetReagent:"H2SO4"}]},{id:"iodine_clock",title:"Delayed Iodine Clock Oscillation Snap",equation:"H₂O₂ + 2 I⁻ + 2 H⁺ —[S₂O₃²⁻ + Starch]→ Sudden I₃⁻–Starch Blue-Black",steps:"Combine H₂SO₄ + KI + Na₂S₂O₃ + Starch + H₂O₂ in a beaker. Watch the clear solution hold steady for 3 seconds before snapping jet-black!",arSteps:[{text:"Dispense Potassium Iodide (KI) into a beaker",targetReagent:"KI"},{text:"Add Sodium Thiosulfate (Na₂S₂O₃) & Starch",targetReagent:"Na2S2O3"},{text:"Add Sulfuric Acid (H₂SO₄) & 30% H₂O₂ to start clock!",targetReagent:"H2O2"}]},{id:"nh4cl_smoke",title:"Ghost Smoke Cloud (HCl + NH₄OH)",equation:"HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol Cloud",steps:"Pour Hydrochloric Acid (HCl) into a 500 mL beaker, then add Aqueous Ammonia (NH₄OH) to unleash thick white ammonium chloride fog!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Aqueous Ammonia (NH₄OH) for white cloud!",targetReagent:"NH3"}]},{id:"green_fire",title:"Emerald Copper-Alcohol Fire Beaker",equation:"C₂H₅OH + CuCl₂ + O₂ —[Δ >62 °C]→ Emerald Green Spectral Flame",steps:"Mix Absolute Ethanol + Copper(II) Chloride (CuCl₂) in a beaker or crucible and heat on the Bunsen Burner or Hotplate for an intense green fire!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Copper(II) Chloride (CuCl₂) for copper ions",targetReagent:"CuCl2"},{text:"Heat on Bunsen Burner or Hotplate [E] to ignite!",targetEquip:"bunsen"}]},{id:"crimson_fire",title:"Strontium Crimson Fire Beaker",equation:"C₂H₅OH + SrCl₂ + O₂ —[Δ >62 °C]→ Deep Ruby Crimson Flame",steps:"Mix Absolute Ethanol + Strontium Chloride (SrCl₂) in a vessel and heat on the Bunsen Burner to burn with dazzling scarlet fireworks color!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Strontium Chloride (SrCl₂)",targetReagent:"SrCl2"},{text:"Heat on Bunsen Burner [E] to ignite crimson fire!",targetEquip:"bunsen"}]},{id:"zn_sulfur",title:"Zinc–Sulfur Rocket Propellant Flash",equation:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flare",steps:"Add Zinc Granules + Sulfur Powder to the Porcelain Crucible inside the Fume Hood, then ignite on the Bunsen Burner!",arSteps:[{text:"Add Zinc Metal Granules (Zn) into the Crucible",targetReagent:"ZnGranules"},{text:"Add Sulfur Powder (S₈) into the same Crucible",targetReagent:"Sulfur"},{text:"Heat on Bunsen Burner [E] to trigger rocket flash!",targetEquip:"bunsen"}]},{id:"mg_steam",title:"Magnesium + Superheated Steam Ignition",equation:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV White Flash",steps:"Place Magnesium Ribbon + Deionized Water in a beaker and heat above 88 °C on the Bunsen Burner or Hotplate for an intense white flash!",arSteps:[{text:"Pour Deionized Water (H₂O) into a beaker",targetReagent:"H2O"},{text:"Add Magnesium Ribbon (Mg)",targetReagent:"MgRibbon"},{text:"Heat >88 °C on Bunsen Burner [E] to ignite!",targetEquip:"bunsen"}]}]}],Sa=[{id:"ms_fecl3",label:"Mystery Sample α",reagentId:"FeCl3",cation:"Fe³⁺",anion:"Cl⁻",hint:"Test with KSCN (Blood-Red), K₄[Fe(CN)₆] (Prussian Blue), and AgNO₃ (White AgCl↓)."},{id:"ms_cuso4",label:"Mystery Sample β",reagentId:"CuSO4",cation:"Cu²⁺",anion:"SO₄²⁻",hint:"Test with NH₄OH (Sapphire Complex), BaCl₂ (White BaSO₄↓), and Bunsen Flame (Emerald Green)."},{id:"ms_pbno3",label:"Mystery Sample γ",reagentId:"PbNO3",cation:"Pb²⁺",anion:"NO₃⁻",hint:"Test with KI (Golden Rain PbI₂↓), K₂CrO₄ (Chrome Yellow), and Na₂S (Black PbS↓)."},{id:"ms_baCl2",label:"Mystery Sample δ",reagentId:"BaCl2",cation:"Ba²⁺",anion:"Cl⁻",hint:"Test with CuSO₄/H₂SO₄ (White BaSO₄↓), AgNO₃ (AgCl↓), and Flame Loop (Apple Green)."},{id:"ms_cocl2",label:"Mystery Sample ε",reagentId:"CoCl2",cation:"Co²⁺",anion:"Cl⁻",hint:"Add conc. HCl to shift Pink → Deep Blue [CoCl₄]²⁻, and test Cl⁻ with AgNO₃."},{id:"ms_na2co3",label:"Mystery Sample ζ",reagentId:"Na2CO3",cation:"Na⁺",anion:"CO₃²⁻",hint:"Test with HCl (CO₂↑ effervescence), Limewater (Milky CaCO₃↓), and Flame Loop (Golden Yellow)."}],Ml=[{id:"ar_visor",title:"Augmented Chemist",desc:"Equip the Northwind AI Smart Glasses",xp:50},{id:"first_flame",title:"Ignition Sequence",desc:"Ignite a Bunsen Burner",xp:40},{id:"precision_mass",title:"Milligram Precision",desc:"Weigh a vessel on the Analytical Balance",xp:50},{id:"titration_pro",title:"Endpoint Maestro",desc:"Reach the Phenolphthalein magenta endpoint",xp:100},{id:"golden_rain",title:"Alchemist’s Gold",desc:"Precipitate Golden Rain PbI₂ crystals",xp:90},{id:"jee_fe3",title:"JEE Analyst",desc:"Confirm Fe³⁺ with blood-red [Fe(SCN)]²⁺",xp:80},{id:"cr_butterfly",title:"Blue Butterfly",desc:"Synthesize deep-blue Chromium Pentoxide CrO₅",xp:110},{id:"chameleon_master",title:"Chameleon Chemist",desc:"Observe KMnO₄ step through multiple colors",xp:100},{id:"flame_spec",title:"Spectrum Hunter",desc:"Perform an atomic emission Flame Test",xp:75},{id:"silver_mirror",title:"Silver Mirror Artisan",desc:"Reduce Tollens Reagent to metallic Ag↓",xp:110},{id:"spectro_scan",title:"Beer–Lambert Explorer",desc:"Scan a sample on the UV-Vis Spectrophotometer",xp:80},{id:"centrifuge_spin",title:"6,000 RPM",desc:"Separate a precipitate in the Centrifuge",xp:70},{id:"thermite_forge",title:"Thermite Forge",desc:"Ignite a high-temperature Thermite reaction",xp:150},{id:"energetic_blast",title:"Thermochemical Daredevil",desc:"Trigger an energetic flash or smoke plume",xp:120},{id:"mystery_solver",title:"Unknown Salt Detective",desc:"Correctly identify a Mystery JEE Salt",xp:140},{id:"journal_author",title:"Lab Chronicler",desc:"Save an observation in your Lab Journal",xp:60}];class $x extends Td{constructor(){super();const e=new re;e.deleteAttribute("uv");const t=new ee({side:cn}),n=new ee,i=new _o(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const o=new S(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const a=new S(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const r=new S(e,n);r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),this.add(r);const l=new S(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new S(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new S(e,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const h=new S(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const u=new S(e,vs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new S(e,vs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const x=new S(e,vs(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);const v=new S(e,vs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new S(e,vs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new S(e,vs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function vs(s){const e=new Ie;return e.color.setScalar(s),e}function Lt(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}function Kx(){const e=Lt(512,512),t=Lt(512,512),n=Lt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#252c37",i.fillRect(0,0,512,512),o.fillStyle="#5c5c5c",o.fillRect(0,0,512,512),a.fillStyle="#888888",a.fillRect(0,0,512,512);for(let d=0;d<4800;d++){const h=Math.random()*512,u=Math.random()*512,f=.8+Math.random()*2.2,x=32+Math.floor(Math.random()*34);i.fillStyle=`rgb(${x},${x+5},${x+11})`,i.fillRect(h,u,f,f);const v=62+Math.floor(Math.random()*55);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u,f,f);const p=115+Math.floor(Math.random()*28);a.fillStyle=`rgb(${p},${p},${p})`,a.fillRect(h,u,f,f)}i.strokeStyle="rgba(12, 16, 22, 0.72)",i.lineWidth=3,o.strokeStyle="#d0d0d0",o.lineWidth=4,a.strokeStyle="#282828",a.lineWidth=5;for(const d of[0,512/2])for(const h of[i,o,a])h.beginPath(),h.moveTo(d,0),h.lineTo(d,512),h.moveTo(0,d),h.lineTo(512,d),h.stroke();const r=new Mt(e);r.wrapS=r.wrapT=Yt,r.repeat.set(13,10),r.colorSpace=ft,r.anisotropy=4;const l=new Mt(t);l.wrapS=l.wrapT=Yt,l.repeat.set(13,10);const c=new Mt(n);return c.wrapS=c.wrapT=Yt,c.repeat.set(13,10),{map:r,roughnessMap:l,bumpMap:c}}function Xx(){const e=Lt(512,512),t=Lt(512,512),n=Lt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#141a23",i.fillRect(0,0,512,512),o.fillStyle="#4e4e4e",o.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let d=0;d<4800;d++){const h=Math.random()*512,u=Math.random()*512,f=1+Math.random()*2.2,x=16+Math.floor(Math.random()*20);i.fillStyle=`rgb(${x},${x+5},${x+12})`,i.fillRect(h,u,f,f);const v=62+Math.floor(Math.random()*44);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u,f,f);const p=114+Math.floor(Math.random()*26);a.fillStyle=`rgb(${p},${p},${p})`,a.fillRect(h,u,f,f)}i.strokeStyle="rgba(7, 10, 14, 0.7)",i.lineWidth=2,i.strokeRect(1,1,510,510);const r=new Mt(e);r.wrapS=r.wrapT=Yt,r.repeat.set(5,2),r.colorSpace=ft;const l=new Mt(t);l.wrapS=l.wrapT=Yt,l.repeat.set(5,2);const c=new Mt(n);return c.wrapS=c.wrapT=Yt,c.repeat.set(5,2),{map:r,roughnessMap:l,bumpMap:c}}function Yx(){const e=Lt(256,256),t=Lt(256,256),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#1b222c",n.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<256;r++){const l=Math.sin(r*.25)*3+Math.random()*5,c=24+l,d=31+l*1.1,h=42+l*1.25;n.fillStyle=`rgb(${c},${d},${h})`,n.fillRect(0,r,256,1);const u=124+l*1.4;i.fillStyle=`rgb(${u},${u},${u})`,i.fillRect(0,r,256,1)}n.strokeStyle="rgba(56, 189, 248, 0.16)",n.lineWidth=3,n.strokeRect(4,4,248,248);const o=new Mt(e);o.wrapS=o.wrapT=Yt,o.colorSpace=ft;const a=new Mt(t);return a.wrapS=a.wrapT=Yt,{map:o,bumpMap:a}}function Jx(){const e=Lt(512,512),t=Lt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#37404c",n.fillRect(0,0,512,512),i.fillStyle="#828282",i.fillRect(0,0,512,512);for(let r=0;r<4200;r++){const l=Math.random()*512,c=Math.random()*512,d=48+Math.floor(Math.random()*20);n.fillStyle=`rgb(${d},${d+6},${d+14})`,n.fillRect(l,c,2,2);const h=114+Math.floor(Math.random()*28);i.fillStyle=`rgb(${h},${h},${h})`,i.fillRect(l,c,2,2)}n.strokeStyle="rgba(20, 25, 32, 0.72)",n.lineWidth=4,i.strokeStyle="#303030",i.lineWidth=5;for(const r of[n,i])r.strokeRect(2,2,508,508),r.beginPath(),r.moveTo(512/2,0),r.lineTo(512/2,512),r.stroke();const o=new Mt(e);o.wrapS=o.wrapT=Yt,o.repeat.set(8,2),o.colorSpace=ft;const a=new Mt(t);return a.wrapS=a.wrapT=Yt,a.repeat.set(8,2),{map:o,bumpMap:a}}function Zx(){const e=Lt(512,512),t=Lt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#202630",n.fillRect(0,0,512,512),i.fillStyle="#b4b4b4",i.fillRect(0,0,512,512);const o=128,a=64;for(let c=0;c<512;c+=a){const d=c/a%2*(o/2);for(let h=-o;h<512+o;h+=o){const u=34+Math.floor(Math.random()*10);n.fillStyle=`rgb(${u},${u+6},${u+14})`,n.fillRect(h+d+3,c+3,o-6,a-6)}}n.strokeStyle="#141920",n.lineWidth=3,i.strokeStyle="#303030",i.lineWidth=5;for(let c=0;c<512;c+=a){for(const h of[n,i])h.beginPath(),h.moveTo(0,c),h.lineTo(512,c),h.stroke();const d=c/a%2*(o/2);for(let h=d;h<=512;h+=o)for(const u of[n,i])u.beginPath(),u.moveTo(h,c),u.lineTo(h,c+a),u.stroke()}const r=new Mt(e);r.wrapS=r.wrapT=Yt,r.repeat.set(11,2.5),r.colorSpace=ft;const l=new Mt(t);return l.wrapS=l.wrapT=Yt,l.repeat.set(11,2.5),{map:r,bumpMap:l}}function jx(){const e=Lt(256,256),t=e.getContext("2d");t.fillStyle="#222833",t.fillRect(0,0,256,256),t.strokeStyle="#161b23",t.lineWidth=4,t.strokeRect(2,2,252,252);for(let i=0;i<600;i++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);const n=new Mt(e);return n.wrapS=n.wrapT=Yt,n.repeat.set(14,11),n.colorSpace=ft,n}function Qx(){const e=Lt(256,256),t=e.getContext("2d");t.fillStyle="#9aa6b5",t.fillRect(0,0,256,256);for(let i=0;i<256;i++){const o=138+Math.floor(Math.random()*26);t.fillStyle=`rgb(${o},${o+5},${o+10})`,t.fillRect(0,i,256,1)}const n=new Mt(e);return n.wrapS=n.wrapT=Yt,n.colorSpace=ft,n}function ev(){const s=Lt(1024,580),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#38bdf8",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#e2e8f0",e.font="bold 30px Segoe UI, sans-serif",e.fillText("PERIODIC TABLE OF THE ELEMENTS",32,54),e.fillStyle="#94a3b8",e.font="15px Segoe UI, sans-serif",e.fillText("NORTHWIND STUDIO • ALCHEMIA IUPAC REFERENCE",34,78);const t=[[1,1,"H","#38bdf8"],[18,1,"He","#a78bfa"],[1,2,"Li","#ef4444"],[2,2,"Be","#f97316"],[13,2,"B","#eab308"],[14,2,"C","#22c55e"],[15,2,"N","#22c55e"],[16,2,"O","#22c55e"],[17,2,"F","#14b8a6"],[18,2,"Ne","#a78bfa"],[1,3,"Na","#ef4444"],[2,3,"Mg","#f97316"],[13,3,"Al","#06b6d4"],[14,3,"Si","#eab308"],[15,3,"P","#22c55e"],[16,3,"S","#22c55e"],[17,3,"Cl","#14b8a6"],[18,3,"Ar","#a78bfa"],[1,4,"K","#ef4444"],[2,4,"Ca","#f97316"],[3,4,"Sc","#3b82f6"],[4,4,"Ti","#3b82f6"],[5,4,"V","#3b82f6"],[6,4,"Cr","#3b82f6"],[7,4,"Mn","#3b82f6"],[8,4,"Fe","#3b82f6"],[9,4,"Co","#3b82f6"],[10,4,"Ni","#3b82f6"],[11,4,"Cu","#3b82f6"],[12,4,"Zn","#3b82f6"],[13,4,"Ga","#06b6d4"],[14,4,"Ge","#eab308"],[15,4,"As","#eab308"],[16,4,"Se","#22c55e"],[17,4,"Br","#14b8a6"],[18,4,"Kr","#a78bfa"],[1,5,"Rb","#ef4444"],[2,5,"Sr","#f97316"],[3,5,"Y","#3b82f6"],[4,5,"Zr","#3b82f6"],[5,5,"Nb","#3b82f6"],[6,5,"Mo","#3b82f6"],[7,5,"Tc","#3b82f6"],[8,5,"Ru","#3b82f6"],[9,5,"Rh","#3b82f6"],[10,5,"Pd","#3b82f6"],[11,5,"Ag","#3b82f6"],[12,5,"Cd","#3b82f6"],[13,5,"In","#06b6d4"],[14,5,"Sn","#06b6d4"],[15,5,"Sb","#eab308"],[16,5,"Te","#eab308"],[17,5,"I","#14b8a6"],[18,5,"Xe","#a78bfa"],[1,6,"Cs","#ef4444"],[2,6,"Ba","#f97316"],[3,6,"La","#60a5fa"],[4,6,"Hf","#3b82f6"],[5,6,"Ta","#3b82f6"],[6,6,"W","#3b82f6"],[7,6,"Re","#3b82f6"],[8,6,"Os","#3b82f6"],[9,6,"Ir","#3b82f6"],[10,6,"Pt","#3b82f6"],[11,6,"Au","#3b82f6"],[12,6,"Hg","#3b82f6"],[13,6,"Tl","#06b6d4"],[14,6,"Pb","#06b6d4"],[15,6,"Bi","#06b6d4"],[16,6,"Po","#eab308"],[17,6,"At","#14b8a6"],[18,6,"Rn","#a78bfa"],[1,7,"Fr","#ef4444"],[2,7,"Ra","#f97316"],[3,7,"Ac","#818cf8"],[4,7,"Rf","#3b82f6"],[5,7,"Db","#3b82f6"],[6,7,"Sg","#3b82f6"],[7,7,"Bh","#3b82f6"],[8,7,"Hs","#3b82f6"],[9,7,"Mt","#3b82f6"],[10,7,"Ds","#3b82f6"],[11,7,"Rg","#3b82f6"],[12,7,"Cn","#3b82f6"],[13,7,"Nh","#06b6d4"],[14,7,"Fl","#06b6d4"],[15,7,"Mc","#06b6d4"],[16,7,"Lv","#06b6d4"],[17,7,"Ts","#14b8a6"],[18,7,"Og","#a78bfa"]],n=50,i=56,o=38,a=104;let r=1;for(const[c,d,h,u]of t){const f=o+(c-1)*(n+3),x=a+(d-1)*(i+3);e.fillStyle="#18202c",e.fillRect(f,x,n,i),e.strokeStyle=u,e.lineWidth=2,e.strokeRect(f,x,n,i),e.fillStyle="#94a3b8",e.font="10px Consolas, monospace",e.fillText(String(r++),f+4,x+13),e.fillStyle="#f8fafc",e.font="bold 20px Segoe UI, sans-serif",e.fillText(h,f+10,x+38)}const l=new Mt(s);return l.colorSpace=ft,l}function tv(){const s=Lt(960,560),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#10b981",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#34d399",e.font="bold 26px Segoe UI, sans-serif",e.fillText("JEE / +1 / +2 QUALITATIVE SALT ANALYSIS & FLAME CHART",30,52);const t=[["Cation / Anion","Confirmatory Reagent","Observation","#38bdf8"],["Fe³⁺ (Group III)","KSCN  or  K₄[Fe(CN)₆]","Blood-Red [Fe(SCN)]²⁺  |  Prussian Blue","#f87171"],["Cu²⁺ (Group II)","Excess NH₄OH (NH₃)","Deep Sapphire [Cu(NH₃)₄]²⁺ Complex","#60a5fa"],["Pb²⁺ (Group I/II)","KI (aq)","Golden Yellow PbI₂↓ (Dissolves >70 °C)","#facc15"],["SO₄²⁻ (Anion)","BaCl₂ (aq)","Dense White BaSO₄↓ (Insoluble in HCl)","#f1f5f9"],["CO₃²⁻ (Anion)","Dil. HCl + Limewater","Brisk CO₂↑ + Milky CaCO₃↓","#cbd5e1"],["Cl⁻ / I⁻ (Halides)","AgNO₃ (aq)","White AgCl↓  |  Yellow AgI↓","#fde047"],["Aldehyde / Sugar","Tollens / Fehling + Δ","Silver Mirror Ag↓  |  Brick-Red Cu₂O↓","#fb923c"],["Ethanol (R-OH)","K₂Cr₂O₇ + H₂SO₄","Orange Cr(VI) → Emerald Cr³⁺","#34d399"],["Flame Tests","Pt Wire Loop / Bunsen","Li⁺ Crimson • Na⁺ Gold • Ba²⁺ Green • Cu²⁺ Emerald","#fbbf24"]];let n=96;for(let o=0;o<t.length;o++){const[a,r,l,c]=t[o];e.fillStyle=o===0?"rgba(56, 189, 248, 0.14)":o%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.22)",e.fillRect(28,n,s.width-56,42),e.fillStyle=c,e.font=o===0?"bold 17px Segoe UI, sans-serif":"bold 16px Consolas, monospace",e.fillText(a,40,n+27),e.fillStyle="#e2e8f0",e.fillText(r,275,n+27),e.fillStyle="#a7f3d0",e.fillText(l,535,n+27),n+=45}const i=new Mt(s);return i.colorSpace=ft,i}const fr=new Map;function nv(s){if(fr.has(s.id))return fr.get(s.id);const e=Lt(512,256),t=e.getContext("2d");t.fillStyle="#edf2f7",t.fillRect(0,0,512,256);const n=s.kind==="acid"?"#b91c1c":s.kind==="base"?"#1d4ed8":s.kind==="oxidizer"?"#b45309":s.kind==="indicator"?"#0f766e":s.kind==="organic"?"#0369a1":"#047857";t.fillStyle=n,t.fillRect(0,0,512,34),t.fillStyle="#ffffff",t.font="bold 17px Segoe UI, sans-serif",t.fillText("ALCHEMIA ANALYTICAL GRADE",16,23),t.fillStyle="#0f172a",t.font="bold 40px Segoe UI, sans-serif",t.fillText(s.formula,18,90),t.fillStyle="#334155",t.font="bold 21px Segoe UI, sans-serif",t.fillText(s.name,18,126),t.fillStyle="#475569",t.font="18px Consolas, monospace",t.fillText(`Molarity: ${s.molarity} M  |  ρ: ${s.density} g/mL`,18,165),t.fillText(`Nominal pH: ${s.pH.toFixed(1)}`,18,196);const[i,o,a]=(s.hazard||"0-0-0").split("-"),r=438,l=148,c=28,d=(u,f,x,v)=>{t.save(),t.translate(r+u,l+f),t.rotate(Math.PI/4),t.fillStyle=x,t.fillRect(-c/2,-c/2,c,c),t.strokeStyle="#0f172a",t.lineWidth=2,t.strokeRect(-c/2,-c/2,c,c),t.restore(),t.fillStyle=x==="#facc15"?"#0f172a":"#ffffff",t.font="bold 18px Consolas, monospace",t.textAlign="center",t.fillText(v,r+u,l+f+6),t.textAlign="left"};d(-21,0,"#2563eb",i),d(0,-21,"#dc2626",o),d(21,0,"#facc15",a),d(0,21,"#ffffff",""),t.strokeStyle="#94a3b8",t.lineWidth=4,t.strokeRect(2,2,508,252);const h=new Mt(e);return h.colorSpace=ft,fr.set(s.id,h),h}let so=null;function iv(){if(so)return so;const s=Lt(256,256),e=s.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.9)",e.fillStyle="rgba(255, 255, 255, 0.92)",e.font="bold 14px Consolas, monospace",e.lineWidth=2;for(let t=0;t<10;t++){const n=215-t*19,i=t%2===0;e.beginPath(),e.moveTo(86,n),e.lineTo(i?132:112,n),e.stroke(),i&&e.fillText(`${(t/2+1)*50}`,138,n+5)}return e.font="bold 12px Segoe UI, sans-serif",e.fillText("PYREX BORO 3.3",82,238),e.fillStyle="rgba(255, 255, 255, 0.34)",e.fillRect(190,92,52,80),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1.5,e.strokeRect(190,92,52,80),so=new Mt(s),so.colorSpace=ft,so}let oo=null;function sv(){if(oo)return oo;const s=Lt(256,256),e=s.getContext("2d");e.fillStyle="#3f4752",e.fillRect(0,0,256,256),e.strokeStyle="#94a3b8",e.lineWidth=2;for(let n=0;n<256;n+=10)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=e.createRadialGradient(128,128,10,128,128,66);return t.addColorStop(0,"#f8fafc"),t.addColorStop(.85,"#cbd5e1"),t.addColorStop(1,"rgba(203,213,225,0)"),e.fillStyle=t,e.beginPath(),e.arc(128,128,66,0,Math.PI*2),e.fill(),oo=new Mt(s),oo.colorSpace=ft,oo}function fn(s=320,e=140){const t=Lt(s,e),n=t.getContext("2d"),i=new Mt(t);return i.colorSpace=ft,{canvas:t,ctx:n,texture:i,update(o){o(n,s,e),i.needsUpdate=!0}}}let ao=null;function Ao(){if(ao)return ao;const s=Lt(256,128),e=s.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,256,128);for(let t=14;t<118;t+=12)e.fillStyle="#090d14",e.fillRect(16,t,224,6),e.fillStyle="#475569",e.fillRect(16,t+6,224,1);return ao=new Mt(s),ao.colorSpace=ft,ao}const pr=new Map;function $n(s,e,t="#38bdf8",n=["START","ZERO","MODE"]){const i=`${s}|${e}|${t}|${n.join(",")}`;if(pr.has(i))return pr.get(i);const o=Lt(512,160),a=o.getContext("2d");a.fillStyle="#0b1220",a.fillRect(0,0,512,160),a.strokeStyle="#334155",a.lineWidth=4,a.strokeRect(2,2,508,156),a.fillStyle=t,a.fillRect(14,14,484,5),a.fillStyle="#f8fafc",a.font="bold 20px Segoe UI, sans-serif",a.fillText(s,18,44),a.fillStyle="#94a3b8",a.font="bold 13px Consolas, monospace",a.fillText(e,18,66),n.forEach((l,c)=>{const d=18+c*118;a.fillStyle=c===0?t:"#1e293b",a.fillRect(d,94,104,44),a.strokeStyle="#475569",a.lineWidth=2,a.strokeRect(d,94,104,44),a.fillStyle=c===0?"#040914":"#e2e8f0",a.font="bold 15px Consolas, monospace",a.fillText(l,d+14,122)}),a.fillStyle="#22c55e",a.beginPath(),a.arc(478,116,8,0,Math.PI*2),a.fill();const r=new Mt(o);return r.colorSpace=ft,pr.set(i,r),r}let ro=null;function ov(){if(ro)return ro;const s=Lt(128,128),e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(0, 0, 0, 0.72)"),t.addColorStop(.48,"rgba(0, 0, 0, 0.36)"),t.addColorStop(.82,"rgba(0, 0, 0, 0.09)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ro=new Mt(s),ro.colorSpace=ft,ro}let lo=null;function av(){if(lo)return lo;const s=Lt(128,256),e=s.getContext("2d");e.clearRect(0,0,128,256);for(let t=240;t>16;t-=2){const n=(240-t)/224,i=Math.sin(Math.pow(n,.55)*Math.PI)*44,o=e.createRadialGradient(64,t,1,64,t,Math.max(4,i)),a=Math.sin(n*Math.PI)*.24;o.addColorStop(0,`rgba(255, 255, 255, ${a})`),o.addColorStop(.45,`rgba(186, 230, 253, ${a*.68})`),o.addColorStop(1,"rgba(56, 189, 248, 0)"),e.fillStyle=o,e.beginPath(),e.arc(64,t,Math.max(4,i),0,Math.PI*2),e.fill()}return lo=new Mt(s),lo.colorSpace=ft,lo}function rv(s,e){const n=new gl(e).fromScene(new $x,.04).texture;s.environment=n,s.environmentIntensity=.65,s.background=new Ve(988188),s.fog=new zl(1120032,.014);const i=[],o=[],a=[],r=[],l=(Q,ae,ue,le)=>i.push({minX:Q,maxX:ae,minZ:ue,maxZ:le}),c=(Q,ae,ue,le,Se,We)=>o.push({name:Q,minX:ae,maxX:ue,minZ:le,maxZ:Se,y:We}),d=new Px(13358561,1975600,.72);s.add(d);const h=new Lx(16773596,1.25);h.position.set(4.5,7.8,5.5),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.5,h.shadow.camera.far=30,h.shadow.camera.left=-14,h.shadow.camera.right=14,h.shadow.camera.top=14,h.shadow.camera.bottom=-14,h.shadow.bias=-5e-4,s.add(h);for(const[Q,ae,ue]of[[-6,3.8,-3.5],[6,3.8,-3.5],[0,3.8,4.5]]){const le=new _o(16772825,13,22,1.4);le.position.set(Q,ae,ue),s.add(le)}const u=Kx(),f=new ee({map:u.map,roughnessMap:u.roughnessMap,bumpMap:u.bumpMap,bumpScale:.01,roughness:.48,metalness:.08}),x=Xx(),v=new ee({map:x.map,roughnessMap:x.roughnessMap,bumpMap:x.bumpMap,bumpScale:.005,roughness:.36,metalness:.1}),p=Yx(),m=new ee({map:p.map,bumpMap:p.bumpMap,bumpScale:.006,roughness:.62,metalness:.05}),g=Jx(),y=new ee({map:g.map,bumpMap:g.bumpMap,bumpScale:.01,roughness:.82,metalness:.04}),_=Zx(),A=new ee({map:_.map,bumpMap:_.bumpMap,bumpScale:.014,roughness:.32,metalness:.08}),T=new ee({map:jx(),roughness:.86,metalness:.04}),R=new ee({color:1975600,roughness:.55,metalness:.25}),I=Qx(),b=new ee({map:I,color:12766424,roughness:.28,metalness:.86}),M=new ee({color:13212746,roughness:.25,metalness:.88}),O=new ee({color:1317154,roughness:.42,metalness:.72}),U=new Bn({color:9684477,transparent:!0,opacity:.2,roughness:.05,metalness:.05,clearcoat:1,reflectivity:1,envMapIntensity:1.4,side:Ot,depthWrite:!1}),H=new S(new st(26.2,20.2),f);H.rotation.x=-Math.PI/2,H.receiveShadow=!0,s.add(H);const V=new S(new st(26.2,20.2),T);V.rotation.x=Math.PI/2,V.position.y=4.2,s.add(V);for(const Q of[-5.2,3.8]){const ae=new S(new re(23.5,.28,.52),b);ae.position.set(0,4.02,Q),s.add(ae)}const $=new ee({color:10033947,roughness:.4,metalness:.6}),q=new S(new te(.035,.035,24,10),$);q.rotation.z=Math.PI/2,q.position.set(0,3.92,-.8),s.add(q);const ie=new ee({color:16708551,emissive:16639626,emissiveIntensity:.92});for(const Q of[-9,-3,3,9])for(const ae of[-6,0,6]){const ue=new S(new re(1.78,.05,.73),O);ue.position.set(Q,4.185,ae),s.add(ue);const le=new S(new re(1.68,.04,.64),ie);le.position.set(Q,4.172,ae),s.add(le)}const K=(Q,ae,ue,le,Se,We=0)=>{const yt=new Xe;yt.position.set(ue,le,Se),yt.rotation.y=We;const ut=new S(new re(Q,ae-1.5,.18),y);ut.position.y=1.5+(ae-1.5)/2,ut.receiveShadow=!0,yt.add(ut);const Dt=new S(new re(Q,1.5,.2),A);Dt.position.y=.75,Dt.receiveShadow=!0,yt.add(Dt);const Ft=new S(new re(Q,.06,.23),b);Ft.position.y=1.5,yt.add(Ft);const yn=new S(new re(Q,.11,.24),O);yn.position.y=.055,yt.add(yn),s.add(yt)};K(26.2,4.2,0,0,-10.05,0),K(26.2,4.2,0,0,10.05,Math.PI),K(20.2,4.2,13.05,0,0,-Math.PI/2);const me=new Xe;me.position.set(-13.05,0,0),me.rotation.y=Math.PI/2;const Me=new S(new re(20.2,1.4,.2),A);Me.position.y=.7,me.add(Me);const Re=new S(new re(20.2,1.1,.2),y);Re.position.y=3.65,me.add(Re);const $e=new S(new re(5.1,1.7,.2),y);$e.position.set(-7.55,2.25,0),me.add($e);const lt=new S(new re(5.1,1.7,.2),y);lt.position.set(7.55,2.25,0),me.add(lt);const Z=new S(new re(10,1.7,.04),U);Z.position.set(0,2.25,0),me.add(Z);for(const Q of[-5,-1.66,1.66,5]){const ae=new S(new re(.07,1.72,.14),O);ae.position.set(Q,2.25,0),me.add(ae)}s.add(me);const he=new S(new st(20.2,4.2),new ee({color:397342,emissive:664898,emissiveIntensity:.55}));he.rotation.y=Math.PI/2,he.position.set(-15.8,2.1,0),s.add(he);const be=new Ie({color:3718648}),z=new ee({color:14870768,roughness:.72,metalness:.1});for(const Q of[-6.2,-2.1,2.1,6.2]){const ae=new S(new te(.34,.36,.14,24),O);ae.position.set(-14.6,.07,Q),s.add(ae);const ue=new S(new te(.28,.28,2.35,24),b);ue.position.set(-14.6,1.32,Q),s.add(ue);const le=new S(new ln(.28,24,12,0,Math.PI*2,0,Math.PI/2),z);le.position.set(-14.6,2.49,Q),s.add(le);const Se=new S(new It(.29,.022,10,24),O);Se.rotation.x=Math.PI/2,Se.position.set(-14.6,2.18,Q),s.add(Se);const We=new S(new It(.295,.008,8,24),be);We.rotation.x=Math.PI/2,We.position.set(-14.6,1.95,Q),s.add(We);const yt=new S(new te(.055,.065,.28,12),M);yt.position.set(-14.6,2.86,Q),s.add(yt);const ut=new S(new re(.04,3.6,.08),be);ut.position.set(-15.6,2.1,Q),s.add(ut)}const ce=ev(),Ne=new S(new st(3,1.7),new ee({map:ce,emissive:16777215,emissiveMap:ce,emissiveIntensity:.42,roughness:.35}));Ne.position.set(-5.8,2.6,-9.92),s.add(Ne);const ze=new S(new re(3.08,1.78,.04),O);ze.position.set(-5.8,2.6,-9.94),s.add(ze);const ke=tv(),Y=new S(new st(3,1.7),new ee({map:ke,emissive:16777215,emissiveMap:ke,emissiveIntensity:.42,roughness:.35}));Y.position.set(-2,2.6,-9.92),s.add(Y);const fe=new S(new re(3.08,1.78,.04),O);fe.position.set(-2,2.6,-9.94),s.add(fe);const L=new Ie({color:959977}),Fe=new ee({color:1579035,roughness:.45,metalness:.2}),oe=(Q,ae,ue,le,Se)=>{const We=new Xe;We.position.set(ae,0,ue);const yt=new S(new re(le-.16,.09,Se-.16),O);yt.position.y=.045,We.add(yt);const ut=new S(new re(le-.12,.014,Se-.12),L);ut.position.y=.082,We.add(ut);const Dt=new S(new re(le-.08,.79,Se-.08),R);Dt.position.y=.485,Dt.castShadow=!0,Dt.receiveShadow=!0,We.add(Dt);const Ft=new S(new re(le,.055,Se),v);Ft.position.y=.905,Ft.castShadow=!0,Ft.receiveShadow=!0,We.add(Ft);const yn=new S(new re(le+.014,.016,Se+.014),b);yn.position.y=.876,We.add(yn);const Ys=Math.max(2,Math.floor(le/.95)),di=(le-.18)/Ys;for(let ui=0;ui<Ys;ui++){const Xn=-le/2+.09+di*(ui+.5);for(const en of[-1,1]){const kn=en*((Se-.065)/2),fi=new S(new re(di-.06,.48,.025),m);fi.position.set(Xn,.36,kn),We.add(fi);const _n=new S(new re(di-.06,.17,.025),m);_n.position.set(Xn,.735,kn),We.add(_n);const Tn=new S(new re(.18,.014,.032),b);Tn.position.set(Xn,.735,kn+en*.016),We.add(Tn);const Ut=new S(new re(.014,.14,.032),b);Ut.position.set(Xn+di*.28,.48,kn+en*.016),We.add(Ut)}}if(le>=6&&Se>=1.4)for(const[ui,Xn]of[[-le*.28,Se*.5+.34],[le*.26,-Se*.5-.34]]){const en=new Xe;en.position.set(ui,0,Xn);const kn=new S(new te(.18,.17,.055,18),Fe);kn.position.y=.58,en.add(kn);const fi=new S(new te(.024,.028,.46,10),b);fi.position.y=.34,en.add(fi);const _n=new S(new It(.14,.008,6,18),b);_n.rotation.x=Math.PI/2,_n.position.y=.22,en.add(_n);for(let Tn=0;Tn<5;Tn++){const Ut=Tn/5*Math.PI*2,An=new S(new re(.22,.022,.022),b);An.rotation.y=Ut,An.position.set(Math.cos(Ut)*.1,.04,-Math.sin(Ut)*.1),en.add(An)}We.add(en)}return s.add(We),r.push({name:Q,x:ae,z:ue,w:le,d:Se,kind:"bench"}),l(ae-le/2,ae+le/2,ue-Se/2,ue+Se/2),c(Q,ae-le/2+.08,ae+le/2-.08,ue-Se/2+.08,ue+Se/2-.08,.933),We},Ae=(Q,ae,ue,le)=>{for(const yt of[-le*.45,-le*.15,le*.15,le*.45]){const ut=new S(new re(.05,.52,.08),O);ut.position.set(ae+yt,1.18,ue),s.add(ut)}const Se=new S(new re(le,.032,.38),v);Se.position.set(ae,1.44,ue),Se.castShadow=!0,Se.receiveShadow=!0,s.add(Se);for(const yt of[-.18,.18]){const ut=new S(new te(.005,.005,le,8),b);ut.rotation.z=Math.PI/2,ut.position.set(ae,1.505,ue+yt),s.add(ut)}const We=new S(new re(le-.2,.01,.04),new Ie({color:3718648}));We.position.set(ae,1.422,ue),s.add(We);for(const yt of[ae-le/2-.18,ae+le/2+.18]){const ut=new S(new te(.02,.028,.14,12),b);ut.position.set(yt,1,ue),s.add(ut);const Dt=new S(new re(.045,.014,.014),M);Dt.position.set(yt,1.08,ue),s.add(Dt);const Ft=new S(new te(.007,.01,.05,8),M);Ft.rotation.z=yt<ae?Math.PI/3:-Math.PI/3,Ft.position.set(yt+(yt<ae?.025:-.025),1.04,ue),s.add(Ft)}c(Q,ae-le/2+.06,ae+le/2-.06,ue-.16,ue+.16,1.455)};oe("Synthesis & Titration Island",0,.1,7.6,1.65),Ae("Central Reagent Riser",0,.1,6.6),oe("Organic & Salt Analysis Island",0,4.4,7.6,1.55),Ae("Salts & Organic Riser",0,4.4,6.6),oe("Analytical Instrumentation Bench",-3.4,-9.35,10.6,1.15),oe("Prep & Glassware Bench",-12.35,-.5,1.15,10.5),oe("Wet Sink Station",12.35,-.5,1.15,7.2);const pe=new Xe;pe.position.set(12.3,.933,-.5);const Ke=b,Oe=new ee({color:6583435,roughness:.24,metalness:.88}),P=new S(new re(.055,.125,.98),Ke);P.position.set(-.315,.0625,0),pe.add(P);const w=new S(new re(.16,.125,.98),Ke);w.position.set(.32,.0625,0),pe.add(w);const k=new S(new re(.58,.125,.06),Ke);k.position.set(0,.0625,-.46),pe.add(k);const J=new S(new re(.58,.125,.06),Ke);J.position.set(0,.0625,.46),pe.add(J);const se=new S(new re(.58,.014,.86),new Bn({color:3359061,roughness:.12,metalness:.85,clearcoat:.75}));se.position.set(-.02,.015,0),pe.add(se);const j=new S(new re(.56,.004,.84),Oe);j.position.set(-.02,.023,0),pe.add(j);const De=new S(new te(.048,.048,.008,18),b);De.position.set(.08,.027,0),pe.add(De);const we=new S(new te(.018,.018,.01,14),O);we.position.set(.08,.029,0),pe.add(we),s.add(pe);const Pe=new S(new re(.032,.76,.96),O);Pe.position.set(12.94,1.72,-.5),s.add(Pe);const at=new S(new re(.025,.7,.9),b);at.position.set(12.922,1.72,-.5),s.add(at);const de=new S(new re(.09,.025,.92),b);de.position.set(12.89,1.35,-.5),s.add(de);for(let Q=0;Q<3;Q++)for(let ae=0;ae<4;ae++){const ue=new S(new te(.006,.009,.13,10),O);ue.rotation.z=Math.PI/3.2;const le=1.5+Q*.2,Se=-.82+ae*.21;if(ue.position.set(12.86,le,Se),s.add(ue),Q===1&&(ae===1||ae===2)||Q===2&&ae===0){const We=new S(new ni(.044,.11,18),U);We.rotation.z=-Math.PI*.72,We.position.set(12.82,le+.02,Se),s.add(We)}}const xe=new Xe;xe.position.set(12.64,1.058,-.5);const Ye=new S(new re(.07,.016,.28),b);Ye.position.set(0,.008,0),xe.add(Ye);const Je=new S(new te(.018,.024,.28,14),b);Je.position.y=.14,xe.add(Je);const Le=new S(new It(.115,.015,10,20,Math.PI),b);Le.position.set(-.115,.28,0),xe.add(Le);const rt=new S(new te(.013,.016,.05,12),b);rt.position.set(-.23,.255,0),xe.add(rt);const et=new S(new te(.016,.015,.022,12),M);et.position.set(-.23,.224,0),xe.add(et);for(const[Q,ae]of[[-.095,2450411],[.095,14427686]]){const ue=new S(new te(.014,.016,.055,10),b);ue.position.set(0,.036,Q),xe.add(ue);const le=new S(new re(.075,.01,.014),b);le.position.set(-.028,.064,Q),xe.add(le);const Se=new S(new te(.008,.008,.012,8),new Ie({color:ae}));Se.position.set(0,.066,Q),xe.add(Se)}const St=document.createElement("canvas");St.width=64,St.height=128;const N=St.getContext("2d");N.fillStyle="rgba(186, 230, 253, 0.35)",N.fillRect(0,0,64,128);for(let Q=0;Q<18;Q++)N.fillStyle=Q%2===0?"rgba(255, 255, 255, 0.55)":"rgba(125, 211, 252, 0.42)",N.fillRect(Q*11%60,Q*19%100,3,28);const ye=new Mt(St);ye.wrapS=ye.wrapT=Yt,ye.repeat.set(2,2);const X=new Bn({color:14480639,map:ye,transparent:!0,opacity:.72,roughness:.04,metalness:.05,clearcoat:1,depthWrite:!1}),ne=new S(new te(.011,.019,.325,14,6,!0),X);ne.position.set(-.23,.058,0),ne.visible=!1,xe.add(ne);const Ee=new S(new te(.005,.009,.325,10),new Ie({color:14743551,map:ye,transparent:!0,opacity:.85,depthWrite:!1}));Ee.position.set(-.23,.058,0),Ee.visible=!1,xe.add(Ee);const Te=[],tt=new ln(.0055,6,6),Rt=new Ie({color:14743551,transparent:!0,opacity:.88});for(let Q=0;Q<6;Q++){const ae=new S(tt,Rt);ae.visible=!1,xe.add(ae),Te.push({mesh:ae,phase:Q/6,ox:(Math.random()-.5)*.012,oz:(Math.random()-.5)*.012})}const Pt=new S(new Hn(.025,.052,22),new Ie({color:12248829,transparent:!0,opacity:.5,side:Ot,depthWrite:!1}));Pt.rotation.x=-Math.PI/2,Pt.position.set(-.23,-.098,0),Pt.visible=!1,xe.add(Pt),s.add(xe);const Ze={type:"faucet",name:"Deionized Water Wash Faucet",badge:"WATER SUPPLY",isOpen:!1,_splashTimer:0,_splashPos:new E(12.41,.962,-.5),mesh:xe,getDetails:()=>`Status: ${Ze.isOpen?"RUNNING (2.4 L/min DI Water)":"CLOSED"}
Aim while holding a vessel and press [E] or [Q] to rinse clean.`,getActions:()=>["[E] Toggle Water / Rinse Vessel","[Q] Rinse Held Vessel"],interact:Q=>{if(Q.heldItem&&Q.heldItem.mixture){Q.heldItem.mixture.clear(),Q.heldItem.updateVisuals(),qe.playPour(),Q.notify("Rinsed vessel clean with deionized water at the sink.");return}Ze.isOpen=!Ze.isOpen,ne.visible=Ze.isOpen,Ee.visible=Ze.isOpen,Pt.visible=Ze.isOpen;for(const ae of Te)ae.mesh.visible=Ze.isOpen;qe.setWaterRunning(Ze.isOpen,1),Q.notify(`Sink water ${Ze.isOpen?"turned ON":"turned OFF"}.`)},update:(Q,ae,ue,le)=>{if(!Ze.isOpen)return;ye.offset.y+=Q*4.2;const Se=.9+Math.sin(ae*38)*.12+Math.cos(ae*57)*.08;ne.scale.set(Se,1,2-Se),ne.rotation.y+=Q*14,Ee.scale.set(.85+Math.cos(ae*44)*.18,1,.85+Math.sin(ae*44)*.18),Pt.scale.setScalar(1+ae*2.4%1*2.1),Pt.material.opacity=.58*(1-ae*2.4%1);for(const We of Te)We.phase=(We.phase+Q*3.8)%1,We.mesh.position.set(-.23+We.ox,.215-We.phase*.31,We.oz),We.mesh.scale.set(.8,1.5+We.phase*.8,.8);Ze._splashTimer+=Q,le&&Ze._splashTimer>=.07&&(Ze._splashTimer=0,le.trigger("splash",Ze._splashPos,12248829,4),Math.random()<.4&&le.trigger("ripple",Ze._splashPos,14742270,1))}};xe.traverse(Q=>{Q.userData.entity=Ze}),a.push(Ze);const Zt=[],pn=(Q,ae,ue)=>{const le=new Xe;le.position.set(ae,0,ue);const Se=new S(new re(2.6,.9,1.2),R);Se.position.y=.45,Se.castShadow=!0,le.add(Se);const We=new S(new re(2.54,.055,1.15),v);We.position.y=.925,We.receiveShadow=!0,le.add(We);const yt=new ee({color:3884114,roughness:.55,metalness:.2}),ut=new S(new re(.1,2,1.15),yt);ut.position.set(-1.25,1.95,0),le.add(ut);const Dt=new S(new re(.1,2,1.15),yt);Dt.position.set(1.25,2/2+.95,0),le.add(Dt);const Ft=new S(new re(2.5,2,.1),yt);Ft.position.set(0,1.95,-.52),le.add(Ft);const yn=new S(new te(.02,.02,2.4,10),b);yn.rotation.z=Math.PI/2,yn.position.set(0,.96,.56),le.add(yn);for(const An of[1.22,1.95,2.6]){const pi=new S(new re(2.2,.045,.04),O);pi.position.set(0,An,-.46),le.add(pi)}const Ys=new S(new re(.42,.03,.02),new Ie({color:3718648}));Ys.position.set(0,2.98,.59),le.add(Ys);const di=new S(new re(.11,.11,.012),new Ie({color:16436245}));di.rotation.z=Math.PI/4,di.position.set(-1.12,2.68,.59),le.add(di);const ui=new S(new re(2.6,.6,1.2),R);ui.position.set(0,3.22,0),le.add(ui);const Xn=new S(new te(.24,.24,.72,14),b);Xn.position.set(0,3.8,-.15),le.add(Xn);const en=new S(new re(2.38,.9,.03),U);en.position.set(0,2.08,.55),le.add(en);const kn=new S(new re(2.36,.04,.05),O);kn.position.set(0,-.45,0),en.add(kn);const fi=new _o(16773590,2.2,3.8);fi.position.set(0,2.68,0),le.add(fi);const _n=new S(new re(.17,.25,.07),O);_n.position.set(1.3,1.5,.54),le.add(_n);const Tn=new S(new ln(.025,10,10),new ee({color:15680580,emissive:15680580,emissiveIntensity:1.4}));Tn.position.set(0,.05,.04),_n.add(Tn),s.add(le),r.push({name:Q,x:ae,z:ue,w:2.6,d:1.2,kind:"hood"}),l(ae-1.32,ae+1.32,ue-.62,ue+.62),c(Q,ae-1.12,ae+1.12,ue-.44,ue+.44,.955);const Ut={type:"fumehood",equipKind:"fumehood",name:Q,badge:"VENTILATION",fanOn:!1,sashOpen:!0,mesh:_n,getDetails:()=>`Exhaust Fan: ${Ut.fanOn?"ACTIVE (120 FPM)":"STANDBY"}
Sash Position: ${Ut.sashOpen?"RAISED":"LOWERED"}`,getActions:()=>["[E] Toggle Exhaust Fan & Sash"],interact:An=>{Ut.fanOn=!Ut.fanOn,Ut.sashOpen=!Ut.fanOn,Tn.material.color.setHex(Ut.fanOn?1096065:15680580),Tn.material.emissive.setHex(Ut.fanOn?1096065:15680580);const pi=document.getElementById("hud-hood-status");if(pi){const Lo=Zt.some(nu=>nu.fanOn);pi.textContent=Lo?"Hood: ACTIVE":"Hood: OFF",pi.style.color=Lo?"#34d399":"#cbd5e1"}qe.setHumLoop("hood",Zt.some(Lo=>Lo.fanOn),165,"lowpass",.035),An.notify(`${Q} exhaust ${Ut.fanOn?"engaged & sash lowered":"turned off & sash raised"}.`)},update:An=>{const pi=Ut.sashOpen?2.08:1.56;en.position.y+=(pi-en.position.y)*Math.min(1,An*6)}};return _n.traverse(An=>{An.userData.entity=Ut}),a.push(Ut),Zt.push(Ut),Ut},Po=pn("Chemical Fume Hood A",3.6,-9.35);pn("Energetic Reactions Hood B",6.9,-9.35),pn("Containment Fume Hood C",10.2,-9.35);const Ji=new S(new st(9.6,.065),new Ie({color:16436245,side:Ot}));Ji.rotation.x=-Math.PI/2,Ji.position.set(6.9,.004,-8.52),s.add(Ji);const $t=new Xe;$t.position.set(12,0,6.8);const Zi=new ee({color:1409085,roughness:.35,metalness:.4}),Ks=new S(new te(.032,.035,2.65,12),Zi);Ks.position.y=1.325,$t.add(Ks);const ji=new S(new te(.025,.025,.55,10),Zi);ji.rotation.z=Math.PI/2,ji.position.set(-.27,2.55,0),$t.add(ji);const Ri=new S(new ni(.14,.12,14),b);Ri.position.set(-.52,2.47,0),$t.add(Ri);const Xs=new S(new te(.18,.12,.12,14),b);Xs.position.set(-.22,1.02,0),$t.add(Xs);const Pi=new S(new It(.06,.008,8,16),new ee({color:16436245,roughness:.3}));Pi.position.set(-.48,2.05,0),$t.add(Pi);const Qi=new S(new Hn(.42,.52,28),new Ie({color:16436245,side:Ot}));Qi.rotation.x=-Math.PI/2,Qi.position.set(-.42,.005,0),$t.add(Qi),s.add($t),l(11.65,12.35,6.5,7.1);const jt={type:"equipment",equipKind:"shower",name:"Emergency Deluge Shower & Eyewash",badge:"SAFETY DELUGE",active:!1,_timer:0,_sprayPos:new E(11.48,2.38,6.8),mesh:$t,getDetails:()=>`Status: ${jt.active?"DELUGE ACTIVE":"STANDBY — Pull Ring to Test"}`,getActions:()=>["[E] Pull Emergency Shower Ring"],interact:Q=>{jt.active=!jt.active,qe.setWaterRunning(jt.active,1.2),Q.notify(`Emergency Safety Shower ${jt.active?"ACTIVATED!":"shut off."}`,jt.active?"warn":"info")},update:(Q,ae,ue,le)=>{!jt.active||!le||(jt._timer+=Q,jt._timer>=.06&&(jt._timer=0,le.trigger("splash",jt._sprayPos,12248829,6)))}};$t.traverse(Q=>{Q.userData.entity=jt}),a.push(jt);const Oi=new Xe;Oi.position.set(2.05,0,-9.35);const Oo=new S(new te(.16,.16,.44,16),new ee({color:15857145,transparent:!0,opacity:.78,roughness:.35}));Oo.position.y=.22,Oi.add(Oo);const Io=new S(new te(.162,.162,.11,16),new Ie({color:14427686}));Io.position.y=.24,Oi.add(Io);const C=new S(new ni(.08,.1,14,1,!0),new ee({color:14427686,side:Ot}));C.rotation.x=Math.PI,C.position.y=.5,Oi.add(C),s.add(Oi);const D=[{x:-10.4,color:1976635,label:"N2"},{x:-10.85,color:1467700,label:"O2"},{x:-11.3,color:10033947,label:"H2"}];for(const Q of D){const ae=new Xe;ae.position.set(Q.x,0,-9.45);const ue=new S(new te(.14,.14,1.35,16),new ee({color:Q.color,roughness:.35,metalness:.45}));ue.position.y=.675,ue.castShadow=!0,ae.add(ue);const le=new S(new ln(.14,14,10,0,Math.PI*2,0,Math.PI/2),new ee({color:Q.color,roughness:.35,metalness:.45}));le.position.y=1.35,ae.add(le);const Se=new S(new te(.025,.028,.14,10),M);Se.position.y=1.52,ae.add(Se);const We=new S(new te(.04,.04,.025,12),b);We.rotation.x=Math.PI/2,We.position.set(.05,1.55,.03),ae.add(We),s.add(ae)}l(-11.55,-10.15,-9.75,-9.15);const G=fn(768,300),W=(Q="READY • PERFORM A REACTION TO VIEW TELEMETRY",ae="74 Reagents • 69+ Encyclopedia Reactions • JEE / +1 / +2 Suite")=>{G.update((ue,le,Se)=>{ue.fillStyle="#09090b",ue.fillRect(0,0,le,Se),ue.strokeStyle="#dc2626",ue.lineWidth=4,ue.strokeRect(5,5,le-10,Se-10),ue.fillStyle="#ef4444",ue.font="bold 21px Consolas, monospace",ue.fillText("NORTHWIND ALCHEMIA // LIVE REACTION TELEMETRY",24,42),ue.fillStyle="#ffffff",ue.font="bold 26px Segoe UI, sans-serif",ue.fillText(Q.slice(0,44),24,130),Q.length>44&&ue.fillText(Q.slice(44,88),24,168),ue.fillStyle="#a1a1aa",ue.font="19px Consolas, monospace",ue.fillText(ae.slice(0,62),24,248)})};W();const F=new S(new st(2.1,.86),new Ie({map:G.texture}));F.position.set(1,2.65,-9.91),s.add(F);const ge=new S(new re(2.18,.94,.05),O);ge.position.set(1,2.65,-9.94),s.add(ge);const ve=new Xe;ve.position.set(-3.45,.933,.58);const He=new S(new re(.24,.016,.12),O);He.position.y=.008,ve.add(He);for(const Q of[-.1,.1]){const ae=new S(new te(.007,.007,.23,10),b);ae.position.set(Q,.125,-.02),ve.add(ae)}const Be=new S(new re(.23,.014,.026),b);Be.position.set(0,.24,-.02),ve.add(Be);const je=[165063,3718648,14427686,16053493];for(let Q=0;Q<4;Q++){const ae=-.075+Q*.05,ue=new S(new te(.009,.006,.14,10),new ee({color:je[Q],roughness:.3}));ue.position.set(ae,.19,0),ve.add(ue);const le=new S(new ni(.0045,.055,8),U);le.rotation.x=Math.PI,le.position.set(ae,.095,0),ve.add(le);const Se=new S(new te(.005,.005,.028,8),O);Se.position.set(ae,.27,0),ve.add(Se)}const Qe=new S(new re(.11,.048,.075),new ee({color:165063,roughness:.25}));Qe.position.set(0,.024,.12),ve.add(Qe),s.add(ve);const Ue=new Ie({color:3718648});for(const Q of[-9,-3,3,9]){const ae=new S(new re(.3,4.2,.14),O);ae.position.set(Q,2.1,-10.04),s.add(ae);const ue=new S(new re(.025,3.8,.015),Ue);ue.position.set(Q,2.1,-9.965),s.add(ue);const le=new S(new re(.3,4.2,.14),O);le.position.set(Q,2.1,10.04),s.add(le);const Se=new S(new re(.025,3.8,.015),Ue);Se.position.set(Q,2.1,9.965),s.add(Se)}const dt=new S(new re(2.3,2.45,.14),O);dt.position.set(0,1.225,9.96),s.add(dt);const Et=new ee({color:2502976,roughness:.42,metalness:.3});for(const Q of[-.54,.54]){const ae=new S(new re(1.04,2.34,.08),Et);ae.position.set(Q,1.18,9.91),s.add(ae);const ue=new S(new re(.28,.65,.095),U);ue.position.set(Q,1.56,9.91),s.add(ue);const le=new S(new re(.75,.045,.06),b);le.position.set(Q,1.02,9.86),s.add(le)}for(const[Q,ae]of[[-2.5,.1],[2.4,.1],[-2.5,4.4],[2.4,4.4]]){const ue=new S(new te(.06,.06,1.5,10),O);ue.position.set(Q,3.42,ae),s.add(ue);const le=new S(new ni(.22,.22,14,1,!0),b);le.position.set(Q,2.6,ae),s.add(le)}const bt=new Xe;bt.position.set(12.82,.85,5.4);const Qt=new S(new te(.08,.08,.48,14),new ee({color:12131356,roughness:.3,metalness:.45}));bt.add(Qt);const xt=new S(new te(.025,.03,.08,10),O);xt.position.y=.27,bt.add(xt),s.add(bt);const Ge=new S(new re(.14,.44,.36),new ee({color:16053493,roughness:.35}));Ge.position.set(12.88,1.52,5.4),s.add(Ge);const vn=new S(new re(.15,.05,.16),new Ie({color:14427686}));vn.position.set(12.88,1.52,5.4),s.add(vn);const vt=new S(new re(.15,.16,.05),new Ie({color:14427686}));return vt.position.set(12.88,1.52,5.4),s.add(vt),{colliders:i,placeSurfaces:o,interactables:a,benchRects:r,fumeHoodState:Po,hoodStates:Zt,isAnyHoodActive:()=>Zt.some(Q=>Q.fanOn),faucetState:Ze,updateWallBoard:W}}function lv(s=128){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d");t.clearRect(0,0,s,s);const n=[[.5,.62,.34,.95,.6,1],[.42,.56,.24,.72,.45,.9],[.58,.58,.23,.68,.44,.85]];for(const[o,a,r,l,c,d]of n){t.save(),t.translate(o*s,a*s),t.scale(c,d);const h=t.createRadialGradient(0,0,s*.02,0,-s*.06,r*s);h.addColorStop(0,`rgba(255,255,255,${l})`),h.addColorStop(.28,`rgba(255,236,170,${l*.85})`),h.addColorStop(.62,`rgba(255,130,30,${l*.42})`),h.addColorStop(1,"rgba(255,60,0,0)"),t.fillStyle=h,t.fillRect(-s*.5,-s*.65,s,s),t.restore()}const i=new Mt(e);return i.colorSpace=ft,i}function cv(s=128){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d");t.clearRect(0,0,s,s);const n=[[.5,.5,.36,.32],[.36,.44,.28,.24],[.64,.46,.27,.22],[.44,.34,.25,.2],[.58,.64,.25,.2],[.34,.62,.22,.16],[.66,.36,.2,.15]];for(const[o,a,r,l]of n){const c=t.createRadialGradient(o*s,a*s,0,o*s,a*s,r*s);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.48,`rgba(235,242,250,${l*.48})`),c.addColorStop(1,"rgba(220,230,242,0)"),t.fillStyle=c,t.fillRect(0,0,s,s)}const i=new Mt(e);return i.colorSpace=ft,i}function hv(s=64){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.48);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(255,244,210,0.88)"),n.addColorStop(.6,"rgba(255,180,80,0.28)"),n.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=n,t.fillRect(0,0,s,s);const i=new Mt(e);return i.colorSpace=ft,i}function dv(s=64){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.48);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,240,180,0.85)"),n.addColorStop(1,"rgba(255,140,30,0)"),t.save(),t.translate(s*.5,s*.5),t.scale(.22,1),t.translate(-s*.5,-s*.5),t.fillStyle=n,t.fillRect(0,0,s,s),t.restore();const i=new Mt(e);return i.colorSpace=ft,i}function uv(s=64){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createRadialGradient(s*.45,s*.42,0,s*.5,s*.5,s*.48);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.4,"rgba(186,230,253,0.65)"),n.addColorStop(1,"rgba(125,211,252,0)"),t.fillStyle=n,t.fillRect(0,0,s,s);const i=new Mt(e);return i.colorSpace=ft,i}function fv(s=48){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=s/2;t.fillStyle="rgba(255,255,255,0.95)",t.beginPath(),t.moveTo(n,2),t.lineTo(n+4,n-4),t.lineTo(s-2,n),t.lineTo(n+4,n+4),t.lineTo(n,s-2),t.lineTo(n-4,n+4),t.lineTo(2,n),t.lineTo(n-4,n-4),t.closePath(),t.fill();const i=new Mt(e);return i.colorSpace=ft,i}class pv{constructor(e){this.scene=e,this.particles=[],this.shockwaves=[],this.spills=[],this.emitters=[],this.shakeIntensity=0,this.flameTex=lv(),this.smokeTex=cv(),this.glowTex=hv(),this.streakTex=dv(),this.dropTex=uv(),this.crystalTex=fv(),this.lightPool=[];for(let o=0;o<2;o++){const a=new _o(16755200,0,5.2,1.5);a.position.set(0,2,0),this.scene.add(a),this.lightPool.push({light:a,age:0,maxAge:1,peak:0})}this.streakGeo=new st(.016,.068),this.foamGeo=new Aa(.02,1),this.ringGeo=new Hn(.036,.048,36),this.rippleGeo=new Hn(.014,.022,24),this._up=new E(0,1,0),this._velDir=new E,this._tmpColor=new Ve;const t=new zn({map:this.flameTex,transparent:!0,blending:dn,depthWrite:!1}),n=new ti(t);n.position.set(0,-20,0),n.scale.set(.001,.001,.001),this.scene.add(n);const i=new S(this.foamGeo,new ee({color:16777215,roughness:.8}));i.position.set(0,-20,0),i.scale.setScalar(.001),this.scene.add(i)}_activateLight(e,t,n=5.5,i=2){let o=this.lightPool.find(a=>a.peak<=.01)||this.lightPool[0];o.light.position.set(e.x,e.y+.16,e.z),o.light.color.setHex(t),o.light.intensity=n,o.peak=n,o.age=0,o.maxAge=i}trigger(e,t,n=16755200,i=18){if(e==="thermite"||e==="explosion"||e==="volcano"||e==="vaporPlume"||e==="luminol"||e==="foamColumn"||e==="goldenRain"||e==="coloredFire"){const a=e==="thermite"?5:e==="volcano"?5.2:e==="luminol"||e==="goldenRain"?6:e==="coloredFire"?5.5:e==="vaporPlume"?4.6:4;this.emitters.push({kind:e,pos:t.clone(),color:n,age:0,duration:a,accum:0,smokeAccum:0,sparkAccum:0}),e==="thermite"||e==="explosion"?(this._activateLight(t,n,e==="thermite"?8.5:6.5,2.4),this.trigger("shockwave",t,n,1)):e==="luminol"||e==="coloredFire"?this._activateLight(t,n,4.4,4.5):e==="volcano"&&this._activateLight(t,n,5.2,3.6);return}if(e==="shockwave"){for(let a=0;a<2;a++){const r=new Ie({color:a===0?16777215:n,transparent:!0,opacity:a===0?.55:.35,side:Ot,blending:dn,depthWrite:!1}),l=new S(this.ringGeo,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,t.y+.025+a*.02,t.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:-a*.09,maxAge:.72,maxScale:a===0?4.8:7.2})}this.trigger("fireball",t,16777215,4),this.trigger("sparks",t,n,12),this.trigger("smoke",t,14870768,4),this.shakeIntensity=Math.min(.032,this.shakeIntensity+.016);return}if(e==="ripple"){const a=new Ie({color:n,transparent:!0,opacity:.58,side:Ot,depthWrite:!1}),r=new S(this.rippleGeo,a);r.rotation.x=-Math.PI/2,r.position.set(t.x,t.y+.004,t.z),this.scene.add(r),this.shockwaves.push({mesh:r,age:0,maxAge:.7,maxScale:6.5});return}if(e==="spill"){if(this.spills.length>=10){const c=this.spills.shift();this.scene.remove(c.mesh),c.mesh.material.dispose()}const a=new Bn({color:n,transparent:!0,opacity:.62,roughness:.06,clearcoat:1,depthWrite:!1}),r=.055+Math.random()*.04,l=new S(new Co(r,18),a);l.rotation.x=-Math.PI/2,l.position.set(t.x+(Math.random()-.5)*.05,t.y+.0025,t.z+(Math.random()-.5)*.05),this.scene.add(l),this.spills.push({mesh:l,age:0,maxAge:18});return}const o=Math.min(i,26);for(let a=0;a<o&&!(this.particles.length>360);a++)if(e==="fireball"){const r=new zn({map:this.flameTex,color:16777215,transparent:!0,opacity:.85,blending:dn,depthWrite:!1,rotation:(Math.random()-.5)*.35}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.04,t.y+.09+Math.random()*.025,t.z+(Math.random()-.5)*.04);const c=.052+Math.random()*.048,d=c*(1.55+Math.random()*.55);l.scale.set(c,d,1),this.scene.add(l),this.particles.push({kind:e,mesh:l,targetColor:n,vx:(Math.random()-.5)*.12,vy:.24+Math.random()*.32,vz:(Math.random()-.5)*.12,age:0,maxAge:.85+Math.random()*.65,startW:c,startH:d,baseOpacity:.85})}else if(e==="sparks"){const r=new zn({map:this.streakTex,color:a%4===0?16777215:n,transparent:!0,opacity:.96,blending:dn,depthWrite:!1}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.035,t.y+.12,t.z+(Math.random()-.5)*.035),l.scale.set(.018,.055,1),this.scene.add(l);const c=Math.random()*Math.PI*2,d=.5+Math.random()*1.5;this.particles.push({kind:e,mesh:l,vx:Math.cos(c)*d,vy:1.2+Math.random()*1.85,vz:Math.sin(c)*d,gravity:5,age:0,maxAge:.95+Math.random()*.8,floorY:t.y+.012,baseOpacity:.96})}else if(e==="smoke"){const r=new zn({map:this.smokeTex,color:n,transparent:!0,opacity:.44,depthWrite:!1,rotation:Math.random()*Math.PI*2}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.055,t.y+.13+Math.random()*.04,t.z+(Math.random()-.5)*.055);const c=.075+Math.random()*.065;l.scale.set(c,c,c),this.scene.add(l),this.particles.push({kind:e,mesh:l,vx:(Math.random()-.5)*.1,vy:.17+Math.random()*.18,vz:(Math.random()-.5)*.1,age:0,maxAge:3.2+Math.random()*2.2,startScale:c,baseOpacity:.44,rotSpeed:(Math.random()-.5)*.65})}else if(e==="plasma"){const r=new zn({map:this.glowTex,color:n,transparent:!0,opacity:.72,blending:dn,depthWrite:!1}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.055,t.y+.04+Math.random()*.09,t.z+(Math.random()-.5)*.055);const c=.042+Math.random()*.045;l.scale.set(c,c,c),this.scene.add(l),this.particles.push({kind:e,mesh:l,vx:(Math.random()-.5)*.06,vy:.05+Math.random()*.11,vz:(Math.random()-.5)*.06,age:0,maxAge:2+Math.random()*1.3,startScale:c,baseOpacity:.72})}else if(e==="splash"){const r=new zn({map:this.dropTex,color:n,transparent:!0,opacity:.82,depthWrite:!1}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.024,t.y+.015,t.z+(Math.random()-.5)*.024);const c=.014+Math.random()*.014;l.scale.set(c,c,c),this.scene.add(l);const d=Math.random()*Math.PI*2,h=.14+Math.random()*.32;this.particles.push({kind:e,mesh:l,vx:Math.cos(d)*h,vy:.25+Math.random()*.38,vz:Math.sin(d)*h,gravity:4.5,age:0,maxAge:.36+Math.random()*.22,floorY:t.y+.004,startScale:c,baseOpacity:.82})}else if(e==="crystals"){const r=new zn({map:this.crystalTex,color:n,transparent:!0,opacity:.92,blending:dn,depthWrite:!1}),l=new ti(r);l.position.set(t.x+(Math.random()-.5)*.045,t.y+.025+Math.random()*.07,t.z+(Math.random()-.5)*.045);const c=.014+Math.random()*.012;l.scale.set(c,c,c),this.scene.add(l),this.particles.push({kind:e,mesh:l,centerX:t.x,centerZ:t.z,ang:Math.random()*Math.PI*2,rad:.008+Math.random()*.028,vy:-.012-Math.random()*.012,age:0,maxAge:3.4+Math.random()*2,floorY:t.y+.009,startScale:c,baseOpacity:.92})}else if(e==="foam"){const r=new ee({color:n,roughness:n<3355443?.9:.45,transparent:!0,opacity:.92}),l=new S(this.foamGeo,r);l.position.set(t.x+(Math.random()-.5)*.04,t.y+.13,t.z+(Math.random()-.5)*.04),this.scene.add(l);const c=Math.random()*Math.PI*2;this.particles.push({kind:e,mesh:l,vx:Math.cos(c)*(.06+Math.random()*.14),vy:.18+Math.random()*.28,vz:Math.sin(c)*(.06+Math.random()*.14),gravity:.55,age:0,maxAge:3.2+Math.random()*1.8,floorY:t.y+.018})}}_stepEmitters(e){for(let t=this.emitters.length-1;t>=0;t--){const n=this.emitters[t];if(n.age+=e,n.age>=n.duration){this.emitters.splice(t,1);continue}const i=n.age/n.duration,o=i<.15?i/.15:1-Math.pow((i-.15)/.85,1.3);n.accum+=e*o,n.smokeAccum+=e,n.sparkAccum+=e*o,n.kind==="thermite"?(n.sparkAccum>=.045&&(n.sparkAccum=0,this.trigger("sparks",n.pos,i<.55?16707722:16347926,6)),n.accum>=.065&&i<.75&&(n.accum=0,this.trigger("fireball",n.pos,i<.35?16777215:16498468,3),this.trigger("plasma",n.pos,16096779,2)),n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,2))):n.kind==="explosion"?(n.accum>=.06&&i<.52&&(n.accum=0,this.trigger("fireball",n.pos,i<.25?16777215:n.color,4)),n.sparkAccum>=.055&&i<.68&&(n.sparkAccum=0,this.trigger("sparks",n.pos,n.color,6)),n.smokeAccum>=.1&&(n.smokeAccum=0,this.trigger("smoke",n.pos,13948120,3))):n.kind==="coloredFire"?(n.accum>=.075&&(n.accum=0,this.trigger("fireball",n.pos,n.color,3)),n.smokeAccum>=.22&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,1))):n.kind==="volcano"?(n.sparkAccum>=.065&&(n.sparkAccum=0,this.trigger("sparks",n.pos,16347926,4)),n.accum>=.09&&i<.8&&(n.accum=0,this.trigger("fireball",n.pos,16486972,2)),n.smokeAccum>=.16&&(n.smokeAccum=0,this.trigger("smoke",n.pos,11006928,1))):n.kind==="vaporPlume"?n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,n.color,2)):n.kind==="luminol"?n.accum>=.15&&(n.accum=0,this.trigger("plasma",n.pos,n.color,3)):n.kind==="goldenRain"?n.accum>=.18&&(n.accum=0,this.trigger("crystals",n.pos,n.color,3)):n.kind==="foamColumn"&&n.accum>=.12&&(n.accum=0,this.trigger("foam",n.pos,n.color,3),this.trigger("smoke",n.pos,15857145,1))}}update(e,t=null){this._stepEmitters(e),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*.045);for(const n of this.lightPool){if(n.peak<=.01){n.light.intensity=0;continue}n.age+=e;const i=n.age/n.maxAge;if(i>=1)n.light.intensity=0,n.peak=0;else{const o=.86+Math.sin(n.age*26)*.14;n.light.intensity=n.peak*Math.pow(1-i,1.3)*o}}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];if(i.age+=e,i.age<0)continue;const o=i.age/i.maxAge;o>=1?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.shockwaves.splice(n,1)):(i.mesh.scale.setScalar(1+o*i.maxScale),i.mesh.material.opacity=.72*Math.pow(1-o,1.6))}for(let n=this.spills.length-1;n>=0;n--){const i=this.spills[n];i.age+=e,i.age>=i.maxAge?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.spills.splice(n,1)):i.age>i.maxAge*.75&&(i.mesh.material.opacity=.62*(1-(i.age-i.maxAge*.75)/(i.maxAge*.25)))}for(let n=this.particles.length-1;n>=0;n--){const i=this.particles[n];i.age+=e;const o=i.age/i.maxAge;if(o>=1){this.scene.remove(i.mesh),i.mesh.material.dispose(),this.particles.splice(n,1);continue}if(i.kind==="fireball"){i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e,i.vy*=1-e*.35;const a=1+Math.sin(o*Math.PI)*.85;i.mesh.scale.set(i.startW*a,i.startH*a,1),o<.25?this._tmpColor.setHex(16777215).lerp(new Ve(i.targetColor),o/.25):this._tmpColor.setHex(i.targetColor).lerp(new Ve(15357964),Math.min(1,(o-.25)*.9)),i.mesh.material.color.copy(this._tmpColor);const r=o<.14?o/.14:Math.pow(1-(o-.14)/.86,1.25);i.mesh.material.opacity=i.baseOpacity*r}else if(i.kind==="sparks"){i.vy-=i.gravity*e,i.vx*=1-e*.5,i.vz*=1-e*.5,i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e,i.mesh.position.y<i.floorY&&(i.mesh.position.y=i.floorY,i.vy*=-.42,i.vx*=.72,i.vz*=.72),i.mesh.material.rotation=Math.atan2(-i.vx,i.vy);const a=Math.hypot(i.vx,i.vy,i.vz);i.mesh.scale.set(.016*(1-o*.35),Math.max(.025,Math.min(.085,a*.036)),1),i.mesh.material.opacity=i.baseOpacity*(1-o)}else if(i.kind==="splash")i.vy-=i.gravity*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(i.floorY,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e,i.mesh.material.opacity=i.baseOpacity*(1-o);else if(i.kind==="smoke"){i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e,i.mesh.material.rotation+=(i.rotSpeed||.4)*e;const a=i.startScale*(1+o*3.8);i.mesh.scale.set(a,a,a);const r=Math.min(1,o*4.5);i.mesh.material.opacity=i.baseOpacity*r*Math.pow(1-o,1.25)}else if(i.kind==="plasma"){i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e;const a=i.startScale*(.7+Math.sin(o*Math.PI)*.75);i.mesh.scale.set(a,a,a),i.mesh.material.opacity=i.baseOpacity*Math.sin(o*Math.PI)}else if(i.kind==="crystals"){i.ang+=e*1.8,i.mesh.position.x=i.centerX+Math.cos(i.ang)*i.rad,i.mesh.position.z=i.centerZ+Math.sin(i.ang)*i.rad,i.mesh.position.y=Math.max(i.floorY,i.mesh.position.y+i.vy*e);const a=i.startScale*(.7+.45*Math.abs(Math.sin(i.age*5)));i.mesh.scale.set(a,a,a),i.mesh.material.opacity=i.baseOpacity*(1-o*.5)}else if(i.kind==="foam"){i.vy-=i.gravity*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(i.floorY,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e;const a=.45+Math.sin(Math.min(1,o*2)*Math.PI*.5)*1.05;i.mesh.scale.setScalar(a*(1-o*.35)),i.mesh.material.opacity=.9*Math.pow(1-o,1.3)}}}}class mv{constructor(e=112.4,t=250){this.tareMass=e,this.capacityMl=t,this.components={},this.solidGrams={},this.precipitates=[],this.temperature=22,this.ambientTemp=22,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeColor=16777215,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.flashColor=16753920,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.stirSpeed=0,this.centrifuged=!1,this.color=new Ve(13363703),this.displayColor=new Ve(13363703),this.opacity=.22,this.lastReactionLog="",this.lastEquation="",this.pendingVfx=[],this.mysteryTag=null}get totalVolumeMl(){let e=0;for(const t of Object.values(this.components))e+=t;return e}get totalMassGrams(){let e=this.tareMass;for(const[t,n]of Object.entries(this.components)){const i=ct[t];i&&(e+=n*i.density)}for(const t of Object.values(this.solidGrams))e+=t;for(const t of this.precipitates)e+=t.grams;return e}clear(){this.components={},this.solidGrams={},this.precipitates=[],this.temperature=this.ambientTemp,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.centrifuged=!1,this.lastReactionLog="",this.lastEquation="",this.mysteryTag=null,this.pendingVfx=[],this.color.setHex(13363703),this.displayColor.setHex(13363703),this.opacity=.22}emitVfx(e,t=16755200,n=16){this.pendingVfx.push({kind:e,color:t,count:n})}addReagent(e,t=20,n=22,i=null){const o=ct[e];if(!o)return 0;if(o.state==="solid"){const h=Math.max(0,this.capacityMl-this.totalVolumeMl);if(h<1)return 0;const u=Math.min(t*.4,8);return this.solidGrams[e]=(this.solidGrams[e]||0)+u,this.components[e]=(this.components[e]||0)+Math.min(u/o.density,h),this.centrifuged=!1,this.evaluateReactions(i),this.recomputeVisuals(),u}const a=Math.max(0,this.capacityMl-this.totalVolumeMl),r=Math.min(t,a);if(r<=.02)return 0;const l=this.totalVolumeMl,c=this.temperature;this.components[e]=(this.components[e]||0)+r;const d=this.totalVolumeMl;return d>0&&(this.temperature=(c*l+n*r)/d),this.centrifuged=!1,e==="MethyleneBlue"&&(this.blueBottleTimer=6),this.evaluateReactions(i),this.recomputeVisuals(),r}pourInto(e,t=25,n=null){const i=this.totalVolumeMl;if(i<=.1)return 0;const o=Math.max(0,e.capacityMl-e.totalVolumeMl),a=Math.min(t,i,o);if(a<=.05)return 0;const r=a/i,l=e.totalVolumeMl;for(const[d,h]of Object.entries(this.components)){const u=h*r;u>.001&&(e.components[d]=(e.components[d]||0)+u,this.components[d]-=u,this.components[d]<.01&&delete this.components[d])}for(const[d,h]of Object.entries(this.solidGrams)){const u=h*r;u>.01&&(e.solidGrams[d]=(e.solidGrams[d]||0)+u,this.solidGrams[d]-=u,this.solidGrams[d]<.01&&delete this.solidGrams[d])}for(const d of this.precipitates){const h=d.grams*r;if(h>.01){const u=e.precipitates.find(f=>f.formula===d.formula);u?u.grams+=h:e.precipitates.push({...d,grams:h}),d.grams-=h}}this.precipitates=this.precipitates.filter(d=>d.grams>.02);const c=e.totalVolumeMl;return c>0&&(e.temperature=(e.temperature*l+this.temperature*a)/c),e.centrifuged=!1,this.mysteryTag&&!e.mysteryTag&&(e.mysteryTag=this.mysteryTag),this.recomputeVisuals(),e.evaluateReactions(n),e.recomputeVisuals(),a}has(e,t=.5){return(this.components[e]||0)>=t||(this.solidGrams[e]||0)>=t*.1}hasAny(e,t=.5){return e.find(n=>this.has(n,t))||null}consume(e,t){this.components[e]&&(this.components[e]=Math.max(0,this.components[e]-t),this.components[e]<.01&&delete this.components[e])}addPrecipitate(e,t,n,i){const o=this.precipitates.find(a=>a.formula===t);o?(o.grams+=i,o.settledRatio=.08):this.precipitates.push({name:e,formula:t,color:n,grams:i,settledRatio:.08}),this.emitVfx("crystals",n,18)}evaluateReactions(e=null){const t=(g,y="rxn",_=null,A="")=>{A?this.lastEquation=A:this.lastEquation=g,e&&g!==this.lastReactionLog&&(this.lastReactionLog=g,e(g,y,_,this.lastEquation))},n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"],a=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],r=this.has("Na2CO3",2)?"Na2CO3":this.has("NaHCO3",2)?"NaHCO3":null,l=this.hasAny(n,2);if(r&&l){const g=Math.min(this.components[r],this.components[l])*.7;this.consume(r,g),this.consume(l,g),this.components.H2O=(this.components.H2O||0)+g*1.3,this.components.NaCl=(this.components.NaCl||0)+g*.6,this.bubbleRate=Math.max(this.bubbleRate,.98),this.foamLevel=Math.max(this.foamLevel,.72),this.emitVfx("foam",16317180,12),t(`CO₃²⁻ / HCO₃⁻ + ${ct[l].formula} → CO₂↑ Foam Eruption!`,"rxn",null,`${ct[r].formula} + ${ct[l].formula} → Salt + H₂O + CO₂(g)↑`)}if(this.has("Na2CO3",2)&&this.has("CaOH2",2)){const g=Math.min(this.components.Na2CO3,this.components.CaOH2)*.75;this.consume("Na2CO3",g),this.consume("CaOH2",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Calcium Carbonate","CaCO₃",16317180,g*.14),t("Limewater Test: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky white solid)")}const c=this.hasAny(["HCl","H2SO4"],2);if(this.has("Na2S",2)&&c){const g=Math.min(this.components.Na2S,this.components[c])*.7;this.consume("Na2S",g),this.consume(c,g),this.components.H2O=(this.components.H2O||0)+g*1.4,this.bubbleRate=.85,this.fumeRate=.55,this.fumeColor=14870768,t("S²⁻ Anion: Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑ (Sulfurous gas)")}const d=this.hasAny(["HCl","H2SO4","CH3COOH"],2);if(this.has("NaNO2",2)&&d){const g=Math.min(this.components.NaNO2,this.components[d])*.7;this.consume("NaNO2",g),this.consume(d,g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.bubbleRate=.82,this.fumeRate=.92,this.fumeColor=11817737,t("NO₂⁻ Anion Confirmed: Dilute acid releases brown NO₂↑ fumes!","warn")}if(this.has("NaNO2",1.5)&&this.has("KI",1.5)&&this.hasAny(n,1.5)){const g=Math.min(this.components.NaNO2,this.components.KI)*.65;this.consume("NaNO2",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.4,t("NO₂⁻ + I⁻ Redox: Brown I₂ liberated (Add Starch for blue-black!)")}if(this.has("Na2SO3",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.Na2SO3,8)*.5;this.consume("Na2SO3",g),this.bubbleRate=.78,t("SO₃²⁻ Anion: SO₃²⁻ + 2 H⁺ → SO₂(g)↑ + H₂O")}if(this.has("Na2SO3",2)&&this.has("KMnO4",1)){const g=Math.min(this.components.KMnO4,this.components.Na2SO3*.5);this.consume("KMnO4",g),this.consume("Na2SO3",g*1.8),this.components.H2O=(this.components.H2O||0)+g*2,t("SO₃²⁻ Confirmed: Bleached purple KMnO₄ colorless!")}for(const g of n)for(const y of i)if(this.has(g,1.5)&&this.has(y,1.5)){const _=this.components[g]/1e3*ct[g].molarity*(ct[g].strength||1),A=this.components[y]/1e3*ct[y].molarity*(ct[y].strength||1),T=Math.min(_,A)*.72;if(T>.001){const R=Math.min(this.components[g],T/(ct[g].molarity*(ct[g].strength||1))*1e3),I=Math.min(this.components[y],T/(ct[y].molarity*(ct[y].strength||1))*1e3);this.consume(g,R),this.consume(y,I),this.components.H2O=(this.components.H2O||0)+(R+I)*.7,this.components.NaCl=(this.components.NaCl||0)+(R+I)*.3,this.temperature=Math.min(96,this.temperature+T*240),g==="HCl"&&y==="NH3"?(this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.addPrecipitate("Ammonium Chloride Mist","NH₄Cl",16317180,.45),t("GHOST SMOKE CLOUD: HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol!","rxn","energetic_blast")):t(`Neutralization: ${ct[g].formula} + ${ct[y].formula} → Salt + H₂O`)}}if(this.has("FeCl3",1)&&this.has("KSCN",1)){const g=Math.min(this.components.FeCl3,this.components.KSCN)*.8;this.consume("FeCl3",g),this.consume("KSCN",g*.8),this.components.FeSCNComplex=(this.components.FeSCNComplex||0)+g*1.7,t("JEE Cation Confirmed (Fe³⁺): [Fe(SCN)]²⁺ Blood-Red Complex!","rxn","jee_fe3")}if(this.has("FeSCNComplex",2)&&this.has("H2C2O4",2)){const g=this.components.FeSCNComplex;delete this.components.FeSCNComplex,this.consume("H2C2O4",4),this.components.H2O=(this.components.H2O||0)+g,t("Ligand Masking Trick: [Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)!")}if(this.has("FeCl3",1.5)&&this.has("Phenol",1.5)){const g=Math.min(this.components.FeCl3,this.components.Phenol)*.75;this.consume("FeCl3",g),this.consume("Phenol",g),this.components.PhenolFeViolet=(this.components.PhenolFeViolet||0)+g*1.8,t("Phenol Test Positive: [Fe(OC₆H₅)₆]³⁻ Deep Violet Complex!")}if(this.has("FeCl3",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeCl3,this.components.K4FeCN6)*.75;this.consume("FeCl3",g),this.consume("K4FeCN6",g),this.components.PrussianComplex=(this.components.PrussianComplex||0)+g*1.5,this.addPrecipitate("Prussian Blue","Fe₄[Fe(CN)₆]₃",993643,g*.15),t("Prussian Blue Pigment: Fe₄[Fe(CN)₆]₃ synthesized!")}if(this.has("FeCl3",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeCl3,this.components[g])*.7;this.consume("FeCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(III) Hydroxide","Fe(OH)₃",10105874,y*.14),t("Group III Fe³⁺: Reddish-Brown Fe(OH)₃↓ rust precipitate!")}if(this.has("FeSO4",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeSO4,this.components.K4FeCN6)*.7;this.consume("FeSO4",g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Turnbull Ferrocyanide","Fe₂[Fe(CN)₆]",6333946,g*.14),t("Fe²⁺ Confirmed: Light-blue / bluish-white Ferrocyanide precipitate!")}if(this.has("FeSO4",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeSO4,this.components[g])*.7;this.consume("FeSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(II) Hydroxide","Fe(OH)₂",1409085,y*.14),t("Fe²⁺ Hydroxide: Dirty-green Fe(OH)₂↓ precipitate!")}if((this.has("KNO3Solid",1)?"KNO3Solid":this.has("HNO3",1.5)?"HNO3":this.has("PbNO3",1.5)?"PbNO3":this.has("AgNO3",1.5)?"AgNO3":null)&&this.has("FeSO4",2)&&this.has("H2SO4",2)){const g=Math.min(this.components.FeSO4,this.components.H2SO4)*.65;this.consume("FeSO4",g),this.consume("H2SO4",g*.7),this.solidGrams.KNO3Solid&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid),this.components.BrownRingComplex=(this.components.BrownRingComplex||0)+g*1.9,this.temperature=Math.min(72,this.temperature+12),t("NITRATE BROWN RING (NO₃⁻): [Fe(H₂O)₅(NO)]²⁺ deep brown junction formed!","rxn","jee_fe3","NO₃⁻ + 3 Fe²⁺ + 4 H⁺ → NO + 3 Fe³⁺ + 2 H₂O  |  [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺")}const u=this.has("CuSO4",2)?"CuSO4":this.has("CuCl2",2)?"CuCl2":null;if(u&&this.has("NH3",2)){const g=Math.min(this.components[u],this.components.NH3)*.8;this.consume(u,g),this.consume("NH3",g*.8),this.components.CuNH3Complex=(this.components.CuNH3Complex||0)+g*1.6,t("Ligand Exchange: [Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Royal Sapphire)")}if(u&&this.has("K4FeCN6",2)){const g=Math.min(this.components[u],this.components.K4FeCN6)*.72;this.consume(u,g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Ferrocyanide","Cu₂[Fe(CN)₆]",7877903,g*.15),t("Cu²⁺ Confirmed: Chocolate-brown Cu₂[Fe(CN)₆]↓ precipitate!")}if(u&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components[u],this.components[g])*.72;this.consume(u,y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Copper(II) Hydroxide","Cu(OH)₂",3718648,y*.14),t("Cu(OH)₂↓ Sky-blue gelatinous precipitate formed!")}if(u&&this.has("Na2S",2)){const g=Math.min(this.components[u],this.components.Na2S)*.72;this.consume(u,g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Sulfide","CuS",988970,g*.15),t("Group II Cu²⁺: Black CuS↓ sulfide precipitate!")}const f=this.hasAny(a,2);if(this.has("BaCl2",2)&&f){const g=Math.min(this.components.BaCl2,this.components[f])*.72;this.consume("BaCl2",g),this.consume(f,g*.75),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Sulfate","BaSO₄",16777215,g*.16),t(`SO₄²⁻ Confirmed: BaCl₂ + ${ct[f].formula} → BaSO₄↓ (Dense white solid)`)}if(this.has("BaCl2",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.BaCl2,this.components.K2CrO4)*.72;this.consume("BaCl2",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Chromate","BaCrO₄",16707722,g*.15),t("Group V Ba²⁺ Confirmed: Pale-yellow BaCrO₄↓ precipitate!")}if(this.has("PbNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.PbNO3,this.components.KI)*.72;this.consume("PbNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.addPrecipitate("Lead(II) Iodide","PbI₂",16436245,g*.16),this.emitVfx("goldenRain",16436245,1),t("Golden Rain: Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmery yellow crystals)","rxn","golden_rain")}if(this.has("PbNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.PbNO3,this.components.K2CrO4)*.72;this.consume("PbNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Chromate","PbCrO₄",16096779,g*.15),t("Pb²⁺ Confirmed: Chrome-yellow PbCrO₄↓ pigment precipitate!")}if(this.has("PbNO3",2)&&this.has("Na2S",2)){const g=Math.min(this.components.PbNO3,this.components.Na2S)*.72;this.consume("PbNO3",g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Sulfide","PbS",592139,g*.15),t("Pb²⁺ + S²⁻ → Black PbS↓ precipitate!")}if(this.has("AgNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.AgNO3,this.components.K2CrO4)*.72;this.consume("AgNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Silver Chromate","Ag₂CrO₄",12131356,g*.15),t("Mohr Endpoint: 2 AgNO₃ + K₂CrO₄ → Brick-Red Ag₂CrO₄↓!")}if(this.has("AgNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.AgNO3,this.components.KI)*.72;this.consume("AgNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Iodide","AgI",16707722,g*.14),t("I⁻ Halide Confirmed: AgNO₃ + KI → Bright yellow AgI↓")}if(this.has("AgNO3",2)&&this.has("KBr",2)){const g=Math.min(this.components.AgNO3,this.components.KBr)*.72;this.consume("AgNO3",g),this.consume("KBr",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Bromide","AgBr",16710083,g*.14),t("Br⁻ Halide Confirmed: AgNO₃ + KBr → Pale-yellow AgBr↓")}const x=this.hasAny(o,2);if(this.has("AgNO3",2)&&x){const g=Math.min(this.components.AgNO3,this.components[x])*.72;this.consume("AgNO3",g),this.consume(x,g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Chloride","AgCl",15857145,g*.13),t("Cl⁻ Halide Confirmed: AgNO₃ + Cl⁻ → Curdy white AgCl↓")}if(this.has("CoCl2",2)&&this.has("HCl",8)){const g=Math.min(this.components.CoCl2,this.components.HCl*.4);this.consume("CoCl2",g),this.components.CoCl4Complex=(this.components.CoCl4Complex||0)+g*1.2,t("Le Chatelier Shift: [Co(H₂O)₆]²⁺ + 4 Cl⁻ → [CoCl₄]²⁻ (Deep Blue)")}if(this.has("NiSO4",2)&&this.has("NH3",2)){const g=Math.min(this.components.NiSO4,this.components.NH3)*.75;this.consume("NiSO4",g),this.consume("NH3",g*.8),this.components.NiNH3Complex=(this.components.NiNH3Complex||0)+g*1.6,t("Group IV Ni²⁺: [Ni(NH₃)₆]²⁺ Violet-Blue Complex!")}if(this.has("NiSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.NiSO4,this.components[g])*.7;this.consume("NiSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Nickel(II) Hydroxide","Ni(OH)₂",4906624,y*.14),t("Ni²⁺ + 2 OH⁻ → Apple-green Ni(OH)₂↓ precipitate!")}if(this.has("AlCl3",2)&&this.hasAny(["NH3","NaOH"],2)){const g=this.hasAny(["NH3","NaOH"],2),y=Math.min(this.components.AlCl3,this.components[g])*.7;this.consume("AlCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Aluminium Hydroxide","Al(OH)₃",16317180,y*.14),t("Group III Al³⁺: Gelatinous white Al(OH)₃↓ precipitate!")}if(this.has("MnSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.MnSO4,this.components[g])*.7;this.consume("MnSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Manganese Hydroxide","Mn(OH)₂",14070930,y*.14),t("Group IV Mn²⁺: Buff-brown Mn(OH)₂↓ precipitate!")}if(this.has("K2CrO4",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.K2CrO4,15)*.8;this.consume("K2CrO4",g),this.components.K2Cr2O7=(this.components.K2Cr2O7||0)+g,t("Chromate–Dichromate Shift: 2 CrO₄²⁻ (Yellow) + 2 H⁺ → Cr₂O₇²⁻ (Orange)")}if(this.has("K2Cr2O7",2)&&this.hasAny(["NaOH","KOH"],2)){const g=Math.min(this.components.K2Cr2O7,15)*.8;this.consume("K2Cr2O7",g),this.components.K2CrO4=(this.components.K2CrO4||0)+g,t("Chromate Shift: Cr₂O₇²⁻ (Orange) + 2 OH⁻ → 2 CrO₄²⁻ (Canary Yellow)")}if(this.has("K2Cr2O7",2)&&this.has("H2O2",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.H2O2)*.75;this.consume("K2Cr2O7",g),this.consume("H2O2",g),this.components.CrO5Blue=(this.components.CrO5Blue||0)+g*1.8,this.bubbleRate=Math.max(this.bubbleRate,.5),t("JEE Chromium Test: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → CrO₅ (Deep Butterfly Blue)!","rxn","cr_butterfly")}if(this.has("KMnO4",1.5)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.chameleonTimer=7.5,this.consume("KMnO4",this.components.KMnO4*.5),this.components.ChameleonState=10,t("Chemical Chameleon: MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)!","rxn","chameleon_master")),this.has("KMnO4",1)&&this.has("FeSO4",3)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.35);this.consume("KMnO4",g),this.consume("FeSO4",g*2.5),this.components.H2O=(this.components.H2O||0)+g*2.2,t("Permanganate Redox: MnO₄⁻ reduced by Fe²⁺ → Mn²⁺ (Colorless!)")}if(this.has("Iodine",1)&&this.has("Na2S2O3",2)){const g=Math.min(this.components.Iodine,this.components.Na2S2O3*.6);this.consume("Iodine",g),this.consume("Na2S2O3",g*1.5),this.components.H2O=(this.components.H2O||0)+g*2,t("Redox Titration: I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻ (Bleached colorless!)")}if(this.has("K2Cr2O7",2)&&this.has("KI",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.KI)*.7;this.consume("K2Cr2O7",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.5,t("Redox: Cr₂O₇²⁻ oxidized I⁻ → Brown I₂ (Add Starch for blue-black!)")}if(this.has("H2O2",2)&&this.has("KI",2)&&this.has("Na2S2O3",1)&&this.has("Starch",.4)&&this.hasAny(n,1)&&this.iodineClockTimer<=0&&!this.has("Iodine",1)&&(this.iodineClockTimer=3.2,t("Iodine Clock Initiated: Thiosulfate buffering I₃⁻... wait 3s for sudden snap!")),(this.solidGrams.CuTurnings||0)>.15&&this.has("AgNO3",3)){const g=Math.min(this.components.AgNO3,14);this.consume("AgNO3",g*.75),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-.5),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuSO4=(this.components.CuSO4||0)+g*.7,this.addPrecipitate("Silver Metal Crystals","Ag(s)",14870768,g*.16),t("Displacement: Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag↓ (Silver Tree!)")}if(this.hasAny(["Acetone","Ethanol"],2)&&this.has("Iodine",2)&&this.has("NaOH",2)){const g=this.has("Acetone",2)?"Acetone":"Ethanol",y=Math.min(this.components[g],this.components.Iodine)*.7;this.consume(g,y),this.consume("Iodine",y),this.consume("NaOH",y*.5),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iodoform","CHI₃",16707722,y*.14),t("Iodoform Test Positive: Pale yellow CHI₃↓ crystals!")}if(this.has("Phenol",2)&&this.has("BromineWater",2)){const g=Math.min(this.components.Phenol,this.components.BromineWater)*.75;this.consume("Phenol",g),this.consume("BromineWater",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("2,4,6-Tribromophenol","C₆H₂Br₃OH",16317180,g*.15),t("Phenol + Bromine Water: Decolorized → White 2,4,6-Tribromophenol↓!")}if(this.has("Ethanol",2)&&this.has("K2Cr2O7",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.Ethanol,this.components.K2Cr2O7)*.75;this.consume("Ethanol",g),this.consume("K2Cr2O7",g),this.components.Cr3Green=(this.components.Cr3Green||0)+g*1.8,this.temperature=Math.min(82,this.temperature+14),t("Alcohol Oxidation: Cr₂O₇²⁻ (Orange) → Cr³⁺ (Emerald Green)")}if(this.has("Tollens",2)&&this.has("Glucose",2)&&this.temperature>=42){const g=Math.min(this.components.Tollens,this.components.Glucose)*.7;this.consume("Tollens",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.silverMirror=Math.min(1,this.silverMirror+.85),this.addPrecipitate("Metallic Silver","Ag(s)",13751771,g*.14),t("Tollens Silver Mirror: [Ag(NH₃)₂]⁺ reduced → Reflective Ag(s) Mirror!","rxn","silver_mirror")}if(this.has("FehlingA",2)&&this.has("Glucose",2)&&this.temperature>=45){const g=Math.min(this.components.FehlingA,this.components.Glucose)*.75;this.consume("FehlingA",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Copper(I) Oxide","Cu₂O",12730636,g*.15),t("Fehling Test Positive: Brick-red Cu₂O↓ precipitate formed!")}if(this.has("KMnO4",1)&&this.has("H2C2O4",2)&&this.hasAny(["H2SO4","HCl"],1.5)&&this.temperature>=48){const g=Math.min(this.components.KMnO4,this.components.H2C2O4*.5);this.consume("KMnO4",g),this.consume("H2C2O4",g*1.6),this.components.H2O=(this.components.H2O||0)+g*2,this.bubbleRate=.7,t("JEE Redox Titration: MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ (Colorless) + CO₂↑!")}if((this.solidGrams.CuTurnings||0)>.2&&this.has("HNO3",4)){const g=Math.min(this.components.HNO3,14);this.consume("HNO3",g*.45),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-g*.08),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuNO3=(this.components.CuNO3||0)+g*.65,this.temperature=Math.min(92,this.temperature+18),this.bubbleRate=.92,this.fumeRate=1,this.fumeColor=11817737,this.emitVfx("smoke",11817737,14),t("Redox: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂↑ (Dense brown NO₂ — Fume Hood!)","warn")}const v=this.hasAny(["HCl","H2SO4"],3),p=(this.solidGrams.MgRibbon||0)>.2?"MgRibbon":(this.solidGrams.ZnGranules||0)>.2?"ZnGranules":null;if(p&&v){const g=Math.min(this.components[v],14);this.consume(v,g*.4),this.solidGrams[p]=Math.max(0,this.solidGrams[p]-g*.09),this.solidGrams[p]<.05&&(delete this.solidGrams[p],delete this.components[p]),this.components.H2O=(this.components.H2O||0)+g*.45,this.temperature=Math.min(94,this.temperature+(p==="MgRibbon"?28:14)),this.bubbleRate=1,this.steamRate=.5,t(`${p==="MgRibbon"?"Mg":"Zn"} + Acid → H₂(g)↑ + Heat`)}(this.solidGrams.AlPowder||0)>.2&&this.hasAny(["NaOH","KOH"],4)&&(this.solidGrams.AlPowder=Math.max(0,this.solidGrams.AlPowder-1.2),this.solidGrams.AlPowder<.05&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder),this.temperature=Math.min(95,this.temperature+26),this.bubbleRate=1,this.steamRate=.7,t("Amphoteric Al: 2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂(g)↑")),(this.solidGrams.AlPowder||0)>.15&&(this.solidGrams.IodineSolid||0)>.15&&this.has("H2O",1)&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.IodineSolid,delete this.components.IodineSolid,this.temperature=101,this.steamRate=1,this.fumeRate=1,this.fumeColor=9647082,this.flashTimer=4.2,this.flashColor=15235577,this.emitVfx("explosion",16498468,1),this.emitVfx("vaporPlume",9647082,1),t("EXOTHERMIC VAPOR: 2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Violet I₂ Plume & Sparks!","warn","energetic_blast"));const m=this.totalVolumeMl>6&&!this.has("Ethanol",this.totalVolumeMl*.75);if((this.solidGrams.LiMetal||0)>.1&&m&&(delete this.solidGrams.LiMetal,delete this.components.LiMetal,this.components.NaOH=(this.components.NaOH||0)+14,this.temperature=Math.min(92,this.temperature+28),this.bubbleRate=.95,this.steamRate=.75,this.flashTimer=2.6,this.flashColor=16007006,this.emitVfx("explosion",16007006,1),t("ALKALI SERIES: 2 Li + 2 H₂O → 2 LiOH + H₂↑ (Crimson Fizz!)","warn","energetic_blast")),(this.solidGrams.NaMetal||0)>.1&&m){const g=this.solidGrams.NaMetal;delete this.solidGrams.NaMetal,delete this.components.NaMetal,this.components.NaOH=(this.components.NaOH||0)+g*12,this.temperature=Math.min(99,this.temperature+46),this.bubbleRate=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=16317180,this.flashTimer=3.8,this.flashColor=16498468,this.emitVfx("explosion",16498468,1),t("EXOTHERMIC BURST: 2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Sparks!","warn","energetic_blast")}if((this.solidGrams.KMetal||0)>.1&&m&&(delete this.solidGrams.KMetal,delete this.components.KMetal,this.components.KOH=(this.components.KOH||0)+22,this.temperature=101.5,this.bubbleRate=1,this.steamRate=1,this.fumeRate=1,this.fumeColor=15324671,this.flashTimer=4.4,this.flashColor=14239471,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),t("ALKALI IGNITION: 2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Fireball!","warn","energetic_blast")),(this.solidGrams.CaC2||0)>.15&&this.has("H2O",3)&&(delete this.solidGrams.CaC2,delete this.components.CaC2,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(94,this.temperature+30),this.bubbleRate=1,this.steamRate=.75,this.emitVfx("explosion",16498468,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",15857145,1.2),t("Acetylene Generation: CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂!","warn","energetic_blast")),(this.solidGrams.KMnO4Solid||0)>.2&&this.has("Glycerin",3)&&(delete this.solidGrams.KMnO4Solid,delete this.components.KMnO4Solid,this.consume("Glycerin",6),this.temperature=101,this.steamRate=1,this.fumeRate=.95,this.fumeColor=15984895,this.flashTimer=4.8,this.flashColor=16096779,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Manganese(III) Oxide","Mn₂O₃",3359061,1.4),t("HYPERGOLIC IGNITION: KMnO₄(s) + Glycerol → Flame & Steam!","warn","energetic_blast")),(this.solidGrams.CaMetal||0)>.1&&m&&(delete this.solidGrams.CaMetal,delete this.components.CaMetal,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(84,this.temperature+22),this.bubbleRate=1,this.steamRate=.55,this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",16317180,1.1),t("ALKALINE EARTH: Ca(s) + 2 H₂O → Ca(OH)₂↓ + H₂(g)↑")),this.has("Luminol",1.5)&&this.has("H2O2",2)&&this.hasAny(["CuSO4","CuCl2","FeCl3","K4FeCN6"],.8)&&!this.has("LuminolGlow",8)&&(this.consume("Luminol",4),this.consume("H2O2",3),this.flashTimer=6.5,this.flashColor=3718648,this.components.LuminolGlow=(this.components.LuminolGlow||0)+18,this.bubbleRate=Math.max(this.bubbleRate,.35),this.emitVfx("luminol",3718648,1),t("CHEMILUMINESCENCE: Luminol + H₂O₂ → 425 nm Electric Blue Glow!","rxn","energetic_blast")),this.has("KMnO4",1)&&this.has("FeSO4",2)&&this.hasAny(["H2SO4","HCl"],1)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.4);this.consume("KMnO4",g),this.consume("FeSO4",g*2.2),this.components.H2O=(this.components.H2O||0)+g*2,this.temperature=Math.min(58,this.temperature+5),t("Permanganometry Redox: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺")}if((this.solidGrams.Sucrose||0)>.2&&this.has("H2SO4",3)&&(delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.consume("H2SO4",6),this.temperature=99,this.foamLevel=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=2565930,this.emitVfx("foamColumn",1579035,1),this.addPrecipitate("Carbon Foam Column","C(s)",592139,3.2),t("CARBON SERPENT: C₁₂H₂₂O₁₁ + H₂SO₄ → 12 C(s) Foam + Steam!","warn","energetic_blast")),this.has("H2O2",4)&&(this.has("KI",1)||(this.solidGrams.MnO2||0)>.1)){const g=Math.min(this.components.H2O2,28);this.consume("H2O2",g*.78),this.components.H2O=(this.components.H2O||0)+g*.78,this.temperature=Math.min(98,this.temperature+38),this.bubbleRate=1,this.foamLevel=1,this.steamRate=.95,this.fumeColor=16317180,this.fumeRate=.75,this.emitVfx("foamColumn",16317180,1),t("Catalytic Oxygen Eruption: 2 H₂O₂ → 2 H₂O + O₂↑ + Foam Column!","rxn","energetic_blast")}this.has("Phenolphthalein",.5)&&this.pH>=8.2&&this.has("NaCl",2)&&t("Titration Endpoint Reached (pH > 8.2 — Phenolphthalein Magenta)!","rxn","titration_pro")}recomputeVisuals(){const e=this.totalVolumeMl;if(e<=.05){this.pH=7,this.color.setHex(13363703),this.opacity=.22;return}let t=0,n=0;for(const[d,h]of Object.entries(this.components)){const u=ct[d];if(!u)continue;const f=h/1e3*u.molarity;u.kind==="acid"&&(t+=f*(u.strength||1)),u.kind==="base"&&(n+=f*(u.strength||1))}const i=Math.max(.001,e/1e3),o=(t-n)/i;o>1e-6?this.pH=Math.max(.1,Math.min(6.9,-Math.log10(o))):o<-1e-6?this.pH=Math.min(13.9,Math.max(7.1,14+Math.log10(-o))):this.pH=7;const a=new Ve(0,0,0);let r=0,l=0;const c={CuNH3Complex:{color:1920728,opacity:.9},CuNO3:{color:366185,opacity:.8},PrussianComplex:{color:1516884,opacity:.95},FeSCNComplex:{color:10033947,opacity:.92},PhenolFeViolet:{color:7153881,opacity:.88},CoCl4Complex:{color:1981066,opacity:.84},NiNH3Complex:{color:4405450,opacity:.84},Cr3Green:{color:292951,opacity:.84},CrO5Blue:{color:1920728,opacity:.92},BrownRingComplex:{color:4528643,opacity:.94},LuminolGlow:{color:3718648,opacity:.92}};for(const[d,h]of Object.entries(this.components)){const u=ct[d],f=u||c[d];if(!f||u&&u.state==="solid")continue;const x=h*(f.opacity>.45?4:1),v=new Ve(f.color);a.r+=v.r*x,a.g+=v.g*x,a.b+=v.b*x,r+=x,l+=f.opacity*h}if(r>0&&(a.multiplyScalar(1/r),this.color.copy(a),this.opacity=Math.min(.95,Math.max(.22,l/e))),this.chameleonTimer>0&&(this.chameleonTimer>5?this.color.setHex(8266446):this.chameleonTimer>2.5?this.color.setHex(366185):this.color.setHex(11817737),this.opacity=.88),this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.blueBottleTimer>.4?(this.color.lerp(new Ve(1920728),.9),this.opacity=.88):(this.color.lerp(new Ve(15660799),.92),this.opacity=.24)),this.has("Starch",.5)&&this.has("Iodine",.5)&&(this.color.lerp(new Ve(1120322),.92),this.opacity=.94),this.has("Phenolphthalein",.5)&&this.pH>=8.2){const d=Math.min(1,(this.pH-8)/2.2);this.color.lerp(new Ve(14753140),.78*d+.16),this.opacity=Math.max(this.opacity,.74)}if(this.has("MethylOrange",.5)){const d=this.pH<3.2?15680580:this.pH<4.5?16347926:16436245;this.color.lerp(new Ve(d),.85),this.opacity=Math.max(this.opacity,.78)}if(this.has("UniversalInd",.5)){let d=1096065;this.pH<3?d=15680580:this.pH<5.5?d=16347926:this.pH<6.5?d=15381256:this.pH<7.8?d=1096065:this.pH<9.5?d=440020:this.pH<11.5?d=3900150:d=1920728,this.color.lerp(new Ve(d),.88),this.opacity=Math.max(this.opacity,.8)}if(this.precipitates.length>0&&!this.centrifuged){const d=this.precipitates[0],h=Math.max(0,1-d.settledRatio);h>.1&&(this.color.lerp(new Ve(d.color),.48*h),this.opacity=Math.min(.96,this.opacity+.35*h))}}getFlameColorHex(){var e,t;for(const n of Object.keys(this.components))if((e=ct[n])!=null&&e.flameColor)return ct[n].flameColor;for(const n of Object.keys(this.solidGrams))if((t=ct[n])!=null&&t.flameColor)return ct[n].flameColor;return null}step(e,t=0,n=0,i=null){if(this.stirSpeed=n,this.flashTimer>0&&(this.flashTimer=Math.max(0,this.flashTimer-e)),this.displayColor.lerp(this.color,Math.min(1,e*2.1)),this.chameleonTimer>0&&(this.chameleonTimer=Math.max(0,this.chameleonTimer-e),this.recomputeVisuals()),this.iodineClockTimer>0&&(this.iodineClockTimer-=e,this.iodineClockTimer<=0&&(this.iodineClockTimer=0,this.has("KI",1)&&this.has("Starch",.3)&&(delete this.components.Na2S2O3,this.components.Iodine=(this.components.Iodine||0)+12,this.emitVfx("plasma",3223169,20),this.lastEquation="H₂O₂ + 2 I⁻ + 2 H⁺ + Starch → I₃⁻–Starch (Instant Snap)",this.recomputeVisuals(),i&&i("IODINE CLOCK SNAP: Instant Blue-Black Starch Complex!","rxn",null,this.lastEquation)))),this.blueBottleTimer>0?(this.blueBottleTimer=Math.max(0,this.blueBottleTimer-e),n>80&&(this.blueBottleTimer=6),this.recomputeVisuals()):n>80&&this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&(this.blueBottleTimer=6,this.recomputeVisuals()),this.totalVolumeMl>.1||Object.keys(this.solidGrams).length>0){const o=Math.max(15,this.totalVolumeMl);if(t>0){const r=t/(o*4.18)*e*1.6;if(this.temperature=Math.min(102,this.temperature+r),this.temperature>42&&this.has("Tollens",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>45&&this.has("FehlingA",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>48&&this.has("KMnO4",1)&&this.has("H2C2O4",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>58&&this.has("Ethanol",2)&&this.has("CH3COOH",2)&&this.has("H2SO4",1)){const l=Math.min(this.components.Ethanol,this.components.CH3COOH)*.6;this.consume("Ethanol",l),this.consume("CH3COOH",l),this.components.H2O=(this.components.H2O||0)+l*1.4,this.steamRate=Math.max(this.steamRate,.4),this.lastEquation="CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ (Sweet Fruity Ester) + H₂O",this.recomputeVisuals(),i&&i("Fischer Esterification: Sweet-smelling Ethyl Acetate synthesized!","rxn",null,this.lastEquation)}if(this.temperature>62&&this.has("Ethanol",4)&&!this.has("CH3COOH",1)){const l=this.getFlameColorHex()||3718648;this.consume("Ethanol",Math.min(this.components.Ethanol,12)),this.flashTimer=5.4,this.flashColor=l,this.steamRate=.7,this.emitVfx("coloredFire",l,1);const c=l===2293657||l===3003583?"EMERALD COPPER":l===15680580||l===16007006?"CRIMSON STRONTIUM":"COBALT ALCOHOL";this.lastEquation=`C₂H₅OH + O₂ —[${c} ION]→ Colored Spectral Fire`,this.recomputeVisuals(),i&&i(`${c} FIRE TORCH: Ethanol ignites with spectral emission!`,"warn","energetic_blast",this.lastEquation)}if(this.temperature>70&&this.precipitates.some(l=>l.formula==="Cu(OH)₂")){const l=this.precipitates.find(c=>c.formula==="Cu(OH)₂");l.name="Copper(II) Oxide",l.formula="CuO",l.color=1120295,i&&i("Thermal Dehydration: Cu(OH)₂(Blue) —[Δ]→ CuO(Black) + H₂O","rxn",null)}this.temperature>56&&this.temperature<=80&&(this.solidGrams.Fe2O3&&this.solidGrams.AlPowder||this.solidGrams.NH4Cr2O7||this.solidGrams.KNO3Solid&&this.solidGrams.Charcoal)&&(this.steamRate=Math.max(this.steamRate,.32),Math.random()<e*3.5&&this.emitVfx("sparks",16347926,2)),this.temperature>80&&(this.solidGrams.Fe2O3||0)>.2&&(this.solidGrams.AlPowder||0)>.2&&(delete this.solidGrams.Fe2O3,delete this.components.Fe2O3,delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.flashTimer=5.4,this.flashColor=16777215,this.steamRate=1,this.fumeRate=1,this.fumeColor=16708551,this.emitVfx("thermite",16707722,1),this.addPrecipitate("Molten Iron Slag","Fe(l)",16347926,2.8),this.lastEquation="Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",this.recomputeVisuals(),i&&i("THERMITE IGNITION: Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower!","warn","thermite_forge",this.lastEquation)),this.temperature>72&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Charcoal||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Charcoal,delete this.components.Charcoal,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.6,this.flashColor=16498468,this.steamRate=1,this.fumeRate=1,this.fumeColor=15000807,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",13948120,1),this.addPrecipitate("Potassium Sulfide Ash","K₂S/K₂CO₃",2565930,1.9),this.lastEquation="2 KNO₃ + S + 3 C → K₂S + N₂↑ + 3 CO₂↑",this.recomputeVisuals(),i&&i("BLACK POWDER DEFLAGRATION: 2 KNO₃ + S + 3 C → Flash, Sparks & Smoke!","warn","energetic_blast",this.lastEquation)),this.temperature>74&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4,this.flashColor=16347926,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.emitVfx("explosion",16498468,1),this.addPrecipitate("Potassium Carbonate Ash","K₂CO₃",3359061,1.8),this.lastEquation="KNO₃ + Sucrose → N₂ + CO₂ + H₂O Dense Plume",this.recomputeVisuals(),i&&i("SMOKE PLUME: KNO₃ + Sucrose → Dense White N₂/CO₂/Steam Cloud!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.KClO3||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KClO3,delete this.components.KClO3,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4.4,this.flashColor=15235577,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Carbon Char","C(s)",1976635,2),this.lastEquation="8 KClO₃ + C₁₂H₂₂O₁₁ → 8 KCl + 12 CO₂↑ + Lilac Fire",this.recomputeVisuals(),i&&i("SCREAMING OXIDATION: 8 KClO₃ + Sucrose → Lilac Fire Plume!","warn","energetic_blast",this.lastEquation)),this.temperature>82&&(this.solidGrams.NH4Cr2O7||0)>.2&&(delete this.solidGrams.NH4Cr2O7,delete this.components.NH4Cr2O7,this.flashTimer=5.6,this.flashColor=16739072,this.steamRate=1,this.fumeRate=.95,this.fumeColor=11006928,this.emitVfx("volcano",16347926,1),this.addPrecipitate("Chromium(III) Oxide","Cr₂O₃",1409085,2.4),this.lastEquation="(NH₄)₂Cr₂O₇ → Cr₂O₃(s) + N₂↑ + 4 H₂O↑",this.recomputeVisuals(),i&&i("CHEMICAL VOLCANO: (NH₄)₂Cr₂O₇ → Cr₂O₃ (Green Ash) + Sparks!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.ZnGranules||0)>.2&&(this.solidGrams.Sulfur||0)>.2&&(delete this.solidGrams.ZnGranules,delete this.components.ZnGranules,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.8,this.flashColor=3462041,this.steamRate=1,this.fumeRate=1,this.fumeColor=14870768,this.emitVfx("coloredFire",3462041,1),this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Zinc Sulfide","ZnS",15857145,2.2),this.lastEquation="Zn(s) + S(s) —[Δ]→ ZnS(s) + Green-Blue Rocket Flash",this.recomputeVisuals(),i&&i("ROCKET PROPELLANT FLASH: Zn + S → ZnS + Emerald-Blue Flare!","warn","energetic_blast",this.lastEquation)),this.temperature>88&&(this.solidGrams.MgRibbon||0)>.2&&this.has("H2O",5)&&(delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.consume("H2O",Math.min(this.components.H2O,8)),this.flashTimer=4.2,this.flashColor=16777215,this.steamRate=1,this.bubbleRate=1,this.emitVfx("explosion",16777215,1),this.addPrecipitate("Magnesium Oxide","MgO",16317180,1.5),this.lastEquation="Mg(s) + H₂O(g) —[Δ]→ MgO(s) + H₂↑ + Brilliant White UV Flash",this.recomputeVisuals(),i&&i("STEAM IGNITION: Mg + H₂O(g) → MgO + H₂↑ + White Flare!","warn","energetic_blast",this.lastEquation))}else if(t<0){const r=t/(o*4.18)*e*1.8;this.temperature=Math.max(-2,this.temperature+r),this.precipitates.find(c=>c.formula==="PbI₂")&&this.temperature<35&&Math.random()<e*2.5&&this.emitVfx("crystals",16436245,8)}else this.temperature+=(this.ambientTemp-this.temperature)*.08*e;if(this.totalVolumeMl>1&&this.temperature>=96){const r=Math.min(1,(this.temperature-95)/5);this.bubbleRate=Math.max(this.bubbleRate,r),this.steamRate=Math.max(this.steamRate,r*.92)}else this.totalVolumeMl>1&&this.temperature>65?this.steamRate=Math.max(this.steamRate*.98,(this.temperature-65)/35*.35):this.steamRate=Math.max(0,this.steamRate-e*.25);const a=this.precipitates.find(r=>r.formula==="PbI₂");a&&this.temperature>72&&(a.settledRatio=Math.min(1,a.settledRatio+e*.16))}else this.temperature+=(this.ambientTemp-this.temperature)*.2*e,this.bubbleRate=0,this.steamRate=0;this.bubbleRate=Math.max(0,this.bubbleRate-e*.036),this.fumeRate=Math.max(0,this.fumeRate-e*.028),this.foamLevel=Math.max(0,this.foamLevel-e*.024);for(const o of this.precipitates)n>40?(o.settledRatio=Math.max(.05,o.settledRatio-e*.45),this.centrifuged=!1):o.settledRatio<1&&(o.settledRatio=Math.min(1,o.settledRatio+e*.035))}getSummaryLines(){var o,a,r;const e=this.totalVolumeMl,t=Object.values(this.solidGrams).some(l=>l>.05);if(this.mysteryTag&&e>1)return[`UNKNOWN SAMPLE [?] • ${e.toFixed(1)} mL • ${this.temperature.toFixed(1)} °C`,"Test with reagents, pH meter & Flame Loop to identify!"];if(e<=.1&&!t&&this.precipitates.length===0)return[`Empty • Capacity ${this.capacityMl} mL`,`Tare: ${this.tareMass.toFixed(2)} g • Temp: ${this.temperature.toFixed(1)} °C`];const n=[];for(const[l,c]of Object.entries(this.components))c>.4&&((o=ct[l])==null?void 0:o.state)!=="solid"&&n.push(`${((a=ct[l])==null?void 0:a.formula)||l}(${c.toFixed(0)}mL)`);for(const[l,c]of Object.entries(this.solidGrams))c>.05&&n.push(`${((r=ct[l])==null?void 0:r.formula)||l}(${c.toFixed(1)}g)`);for(const l of this.precipitates)n.push(`${l.formula}↓(${l.grams.toFixed(1)}g)`);const i=[`${e.toFixed(1)}/${this.capacityMl} mL • pH ${this.pH.toFixed(2)} • ${this.temperature.toFixed(1)} °C`,`Mass: ${this.totalMassGrams.toFixed(2)} g`];return n.length>0&&i.push(n.slice(0,4).join(" + ")),i}predictMix(e){if(!e)return null;const t=r=>this.has(r,.5),n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],a=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"];return e==="KSCN"&&t("FeCl3")||e==="FeCl3"&&t("KSCN")?"Blood-Red [Fe(SCN)]²⁺ complex (Fe³⁺ confirmed)":e==="Phenol"&&t("FeCl3")||e==="FeCl3"&&t("Phenol")?"Deep Violet Phenol–Fe(III) complex":e==="BromineWater"&&t("Phenol")||e==="Phenol"&&t("BromineWater")?"White 2,4,6-Tribromophenol↓ + Br₂ decolorizes":e==="KI"&&t("PbNO3")||e==="PbNO3"&&t("KI")?"Golden Rain PbI₂↓ shimmering yellow crystals":e==="K2CrO4"&&t("PbNO3")||e==="PbNO3"&&t("K2CrO4")?"Chrome-Yellow PbCrO₄↓ precipitate":e==="K4FeCN6"&&t("FeCl3")||e==="FeCl3"&&t("K4FeCN6")?"Royal Prussian Blue Fe₄[Fe(CN)₆]₃↓ pigment":e==="BaCl2"&&o.some(t)||o.includes(e)&&t("BaCl2")?"Dense white BaSO₄↓ precipitate (SO₄²⁻ test)":e==="AgNO3"&&a.some(t)||a.includes(e)&&t("AgNO3")?"Curdy white AgCl↓ precipitate (Cl⁻ test)":e==="NH3"&&(t("CuSO4")||t("CuCl2"))||(e==="CuSO4"||e==="CuCl2")&&t("NH3")?"Deep sapphire [Cu(NH₃)₄]²⁺ complex":e==="HCl"&&t("CoCl2")||e==="CoCl2"&&t("HCl")?"Pink → Blue [CoCl₄]²⁻ equilibrium shift":e==="H2O2"&&t("K2Cr2O7")&&t("H2SO4")?"Deep Blue Chromium Pentoxide (CrO₅) Butterfly!":e==="KMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("KMetal")?"CAUTION: Explosive Lilac K + H₂O Fireball!":e==="NaMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("NaMetal")?"CAUTION: Vigorous Na + H₂O golden spark burst!":e==="Glycerin"&&t("KMnO4Solid")||e==="KMnO4Solid"&&t("Glycerin")?"CAUTION: Spontaneous KMnO₄ + Glycerol ignition!":e==="HNO3"&&t("CuTurnings")||e==="CuTurnings"&&t("HNO3")?"CAUTION: Toxic brown NO₂↑ gas evolution (Use Hood)":e==="H2O2"&&(t("KI")||t("MnO2"))||(e==="KI"||e==="MnO2")&&t("H2O2")?"Rapid catalytic O₂↑ Elephant Toothpaste foam!":e==="Tollens"&&t("Glucose")||e==="Glucose"&&t("Tollens")?"Heat >42 °C for Reflective Silver Mirror Ag↓":e==="FehlingA"&&t("Glucose")||e==="Glucose"&&t("FehlingA")?"Heat >45 °C for Brick-Red Cu₂O↓":e==="Na2CO3"&&n.some(t)||n.includes(e)&&t("Na2CO3")?"Brisk CO₂↑ gas effervescence":n.includes(e)&&i.some(t)||i.includes(e)&&n.some(t)?"Exothermic Acid–Base Neutralization":null}}function Nt(s,e){s.traverse(t=>{t.userData.entity=e})}let mr=null;function qt(s,e,t=e,n=.62){mr||(mr=new st(2,2));const i=new Ie({map:ov(),transparent:!0,opacity:n,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new S(mr,i);return o.rotation.x=-Math.PI/2,o.scale.set(e,t,1),o.position.y=.0012,s.add(o),o}let gr=null,xr=null,vr=null,yr=null,_r=null,Sr=null,Oh=null;const Mr=new Map,br=new Map;function _t(s,e,t,n=.012){const i=`${s.toFixed(3)}_${e.toFixed(3)}_${t.toFixed(3)}_${n.toFixed(3)}`;if(br.has(i))return br.get(i);const o=s/2-n,a=t/2-n,r=new $l;r.moveTo(-o,-a-n),r.lineTo(o,-a-n),r.quadraticCurveTo(o+n,-a-n,o+n,-a),r.lineTo(o+n,a),r.quadraticCurveTo(o+n,a+n,o,a+n),r.lineTo(-o,a+n),r.quadraticCurveTo(-o-n,a+n,-o-n,a),r.lineTo(-o-n,-a),r.quadraticCurveTo(-o-n,-a-n,-o,-a-n);const l=Math.min(.008,n*.45),c=new Ta(r,{depth:Math.max(.01,e-l*2),bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:2,curveSegments:6});return c.rotateX(Math.PI/2),c.center(),br.set(i,c),c}function hi(){return gr||(gr=new Bn({color:15464703,transparent:!0,opacity:.28,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:2.1,side:Ot,depthWrite:!1})),gr}function Ei(){return xr||(xr=new Bn({color:14217471,transparent:!0,opacity:.54,roughness:.05,metalness:.08,clearcoat:1,envMapIntensity:1.9})),xr}function Ud(s){return s==="amber"||s==="dropper"?(yr||(yr=new ee({color:8138002,transparent:!0,opacity:.76,roughness:.1,metalness:.08,envMapIntensity:1.4})),yr):(vr||(vr=new ee({color:15135999,transparent:!0,opacity:.36,roughness:.08,metalness:.1,envMapIntensity:1.5})),vr)}function kd(){return _r||(_r=new ee({color:16317180,roughness:.22,metalness:.04})),_r}function gt(s=13358561,e=.24){return new ee({color:s,roughness:e,metalness:.88})}function qs(s,e,t=null){const n={beaker250:{name:"250 mL Borosilicate Beaker",cap:250,tare:112.4,rBottom:.048,rTop:.049,h:.125},beaker500:{name:"500 mL Borosilicate Beaker",cap:500,tare:176.2,rBottom:.062,rTop:.064,h:.155},flask250:{name:"250 mL Erlenmeyer Flask",cap:250,tare:124.8,rBottom:.056,rTop:.02,h:.165},volumetric250:{name:"250 mL Volumetric Flask",cap:250,tare:138,rBottom:.052,rTop:.014,h:.21},roundbottom500:{name:"500 mL Round-Bottom Flask",cap:500,tare:162.5,rBottom:.06,rTop:.019,h:.185},crucible:{name:"50 mL Porcelain Crucible",cap:50,tare:42.5,rBottom:.024,rTop:.036,h:.055},cylinder100:{name:"100 mL Graduated Cylinder",cap:100,tare:96.5,rBottom:.024,rTop:.024,h:.24},testtube:{name:"25 mL Glass Test Tube",cap:25,tare:24.1,rBottom:.014,rTop:.014,h:.14}},i=n[s]||n.beaker250,o=new mv(i.tare,i.cap),a=new Xe;a.position.copy(e);const r=s==="crucible",l=r?kd():hi();let c,d;if(s==="flask250"){const z=[new B(.001,.002),new B(i.rBottom,.004),new B(i.rBottom,.024),new B(.02,.115),new B(.02,.162),new B(.025,.166)];c=new sn(z,28);const ce=[new B(.001,.005),new B(i.rBottom-.004,.007),new B(i.rBottom-.004,.022),new B(.021,.108),new B(.001,.108)];d=new sn(ce,24)}else if(s==="volumetric250"){const z=[new B(.001,.002),new B(.044,.004),new B(.052,.036),new B(.038,.082),new B(.014,.11),new B(.014,.205),new B(.018,.21)];c=new sn(z,28);const ce=[new B(.001,.005),new B(.041,.006),new B(.049,.036),new B(.034,.08),new B(.012,.108),new B(.001,.108)];d=new sn(ce,22)}else if(s==="roundbottom500"){const z=[new B(.001,.004),new B(.045,.018),new B(.06,.062),new B(.048,.108),new B(.019,.132),new B(.019,.18),new B(.024,.185)];c=new sn(z,28);const ce=[new B(.001,.007),new B(.042,.02),new B(.056,.062),new B(.042,.104),new B(.001,.104)];d=new sn(ce,22)}else if(s==="crucible"){const z=[new B(.001,.001),new B(i.rBottom,.002),new B(i.rTop,i.h),new B(i.rTop+.003,i.h)];c=new sn(z,24),d=new te(i.rTop*.8,i.rBottom*.88,i.h*.72,20),d.translate(0,i.h*.72/2+.004,0)}else if(s==="testtube"){const z=[new B(.001,.002),new B(.011,.006),new B(i.rBottom,.018),new B(i.rTop,i.h),new B(i.rTop+.0025,i.h+.002)];c=new sn(z,20),d=new te(i.rBottom-.002,i.rBottom-.002,i.h*.78,16),d.translate(0,i.h*.78/2+.005,0)}else{const z=[new B(.001,.002),new B(i.rBottom,.003),new B(i.rTop,i.h),new B(i.rTop+.0035,i.h+.003)];c=new sn(z,28),d=new te(i.rBottom-.003,i.rBottom-.003,i.h*.84,24),d.translate(0,i.h*.84/2+.005,0)}const h=new S(c,l);if(h.castShadow=!1,h.renderOrder=4,a.add(h),s==="roundbottom500"){const z=new S(new It(.036,.008,8,22),new ee({color:8738874,roughness:.88}));z.rotation.x=Math.PI/2,z.position.y=.008,a.add(z)}if(!r&&s!=="testtube"){const z=new S(new te(i.rBottom*.99,i.rBottom*1.01,.006,26),Ei());z.position.y=.003,a.add(z);const ce=new S(new It(i.rTop+.0014,.0024,8,26),Ei());if(ce.rotation.x=Math.PI/2,ce.position.y=i.h+.0015,a.add(ce),s==="beaker250"||s==="beaker500"||s==="cylinder100"){const Ne=new S(new ni(.0065,.013,8,1,!0),Ei());Ne.rotation.z=-Math.PI/2.6,Ne.position.set(i.rTop+.003,i.h+.0015,0),a.add(Ne)}}if(s==="volumetric250"){const z=new S(new It(.0145,9e-4,6,20),new Ie({color:3718648}));z.rotation.x=Math.PI/2,z.position.y=.165,a.add(z)}if(s==="beaker250"||s==="beaker500"||s==="cylinder100"){const z=new S(new te(i.rTop+6e-4,i.rBottom+6e-4,i.h*.72,24,1,!0,0,Math.PI*.75),new Ie({map:iv(),transparent:!0,opacity:.9,side:Ot,depthWrite:!1}));z.position.y=i.h*.46,z.renderOrder=5,a.add(z)}if(s==="cylinder100"){const z=new S(new te(.04,.042,.01,6),new ee({color:1976635,roughness:.4}));z.position.y=.005,a.add(z)}const u=new Bn({color:13363703,transparent:!0,opacity:.36,roughness:.04,metalness:.04,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8,depthWrite:!1}),f=new S(d,u);f.visible=!1,f.renderOrder=2,a.add(f);const x=new Bn({color:16708551,transparent:!0,opacity:.44,roughness:.04,clearcoat:1,depthWrite:!1}),v=new S(new te(i.rBottom*.9,i.rBottom*.9,i.h*.16,20),x);v.visible=!1,v.renderOrder=3,a.add(v);const p=new ee({color:15857145,metalness:.98,roughness:.06,transparent:!0,opacity:0,side:Ot}),m=new S(new te(i.rBottom*.92,i.rBottom*.92,i.h*.58,22,1,!0),p);m.position.y=i.h*.31,m.visible=!1,a.add(m);const g=new S(new Hn(i.rBottom*.65,i.rBottom*.92,20),new Ie({color:16777215,transparent:!0,opacity:.25,side:Ot,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.visible=!1,a.add(g);const y=new E;let _=0;const A=new S(new te(i.rBottom*.85,i.rBottom*.88,.012,20),new ee({color:16436245,roughness:.65}));A.position.y=.01,A.visible=!1,A.renderOrder=1,a.add(A);const T=new Xe,R=new Xe,I=new ql(.0052,0),b=new ee({color:9741240,metalness:.85,roughness:.3});for(let z=0;z<6;z++){const ce=new S(I,b),Ne=z/6*Math.PI*2;ce.position.set(Math.cos(Ne)*i.rBottom*.4,.009,Math.sin(Ne)*i.rBottom*.4),R.add(ce)}T.add(R);const M=new ee({color:16436245,roughness:.94,metalness:.05}),O=new S(new ni(i.rBottom*.68,i.h*.16,18),M);O.position.y=i.h*.08+.004,O.visible=!1,T.add(O),T.visible=!1,a.add(T);const U=qt(a,i.rBottom*1.48,i.rBottom*1.48,.56),H=new S(new Rs(.0034,.015,4,8),new ee({color:16317180,roughness:.2}));H.rotation.z=Math.PI/2,H.position.y=.009,H.visible=s!=="testtube"&&s!=="cylinder100"&&s!=="crucible",a.add(H);const V=new ee({color:16436245,transparent:!0,opacity:0,roughness:.75,depthWrite:!1}),$=new S(new te(i.rBottom*.82,i.rBottom*.84,i.h*.55,16),V);$.position.y=i.h*.3,$.visible=!1,a.add($);const q=new Xe,ie=new ee({color:16317180,roughness:.88}),K=new Aa(i.rTop*.44,1),me=[];for(let z=0;z<12;z++){const ce=new S(K,ie),Ne=z/11,ze=z*1.45;ce.position.set(Math.cos(ze)*i.rTop*.22*(1-Ne*.3),i.h*.22+Ne*i.h*1.35,Math.sin(ze)*i.rTop*.22*(1-Ne*.3));const ke=.72+Math.sin(Ne*Math.PI)*.55;ce.userData.baseS=ke,ce.userData.thresh=Ne*.75,q.add(ce),me.push(ce)}q.visible=!1,a.add(q);let Me=0;const Re=new Ie({color:3718648,transparent:!0,opacity:0,blending:dn,depthWrite:!1}),$e=new S(new It(i.rBottom*.42,i.rBottom*.14,8,20),Re);$e.rotation.x=Math.PI/2,$e.position.y=i.h*.25,$e.visible=!1,a.add($e),Sr||(Sr=new ln(.0021,5,5)),Oh||(Oh=new ln(.018,6,6));const lt=[],Z=new Ie({color:16777215,transparent:!0,opacity:.68}),he=new Xe;for(let z=0;z<18;z++){const ce=new S(Sr,Z);ce.visible=!1,he.add(ce),lt.push({mesh:ce,phase:Math.random(),r:Math.random()*i.rBottom*.66,ang:Math.random()*Math.PI*2})}a.add(he);const be={type:"vessel",kind:s,name:t||i.name,badge:r?"CERAMIC":"BOROSILICATE",mesh:a,mixture:o,spec:i,placedSlot:null,heatReceivedWatts:0,stirRpmReceived:0,moveTiltX:0,moveTiltZ:0,contactShadow:U,stirBar:H,updateVisuals(){const z=o.totalVolumeMl,ce=Math.min(1,z/i.cap);if(ce>.005){f.visible=!0,f.scale.y=Math.max(.05,ce),u.color.copy(o.displayColor),u.opacity=Math.max(.28,o.opacity),(s==="beaker250"||s==="beaker500"||s==="cylinder100")&&(g.visible=!0,g.position.y=.005+ce*i.h*.84);const ke=(o.components.BromineWater||0)+(o.components.Glycerin||0)+(o.components.Acetone||0),Y=(o.components.H2O||0)+(o.components.H2SO4||0)+(o.components.NaCl||0);ke>=2&&Y>=5&&ce>.08&&!r?(v.visible=!0,v.position.y=Math.max(.015,ce*i.h*.84-i.h*.075),x.color.setHex(o.components.BromineWater?12730636:o.components.Glycerin?16317180:14412542)):v.visible=!1}else f.visible=!1,v.visible=!1,g.visible=!1;if(o.silverMirror>.05?(m.visible=!0,p.opacity=Math.min(.88,o.silverMirror)):m.visible=!1,o.precipitates.length>0){const ke=o.precipitates[0];A.visible=ke.settledRatio>.1||o.centrifuged,A.material.color.setHex(ke.color),A.scale.y=Math.min(2.4,.5+ke.grams*.25);const Y=Math.max(0,1-ke.settledRatio);Y>.08&&!o.centrifuged&&ce>.05?($.visible=!0,V.color.setHex(ke.color),V.opacity=Math.min(.55,Y*.62),$.scale.y=Math.max(.15,ce),$.position.y=ce*i.h*.55*.52):$.visible=!1}else A.visible=!1,$.visible=!1;const Ne=Object.values(o.solidGrams).some(ke=>ke>.05);if(T.visible=Ne,Ne){const ke=(o.solidGrams.AlPowder||0)>.05||(o.solidGrams.Sulfur||0)>.05||(o.solidGrams.Fe2O3||0)>.05||(o.solidGrams.Sucrose||0)>.05||(o.solidGrams.KNO3Solid||0)>.05||(o.solidGrams.KClO3||0)>.05||(o.solidGrams.NH4Cr2O7||0)>.05||(o.solidGrams.MnO2||0)>.05||(o.solidGrams.Charcoal||0)>.05||(o.solidGrams.KMnO4Solid||0)>.05,Y=o.solidGrams.CuTurnings?14251845:o.solidGrams.NH4Cr2O7?16347926:o.solidGrams.Fe2O3?10033947:o.solidGrams.KMnO4Solid?8591427:o.solidGrams.IodineSolid?3223169:o.solidGrams.Sulfur?16436245:o.solidGrams.Charcoal?1579035:o.solidGrams.MnO2||o.solidGrams.CaC2?1976635:14870768;R.visible=!ke,O.visible=ke,b.color.setHex(Y),M.color.setHex(Y)}if(o.has("LuminolGlow",2)?(u.emissive.setHex(165063),u.emissiveIntensity=1.6):o.flashTimer>0?(u.emissive.setHex(o.flashColor),u.emissiveIntensity=.85):u.emissiveIntensity=0,(o.foamLevel>.1?o.foamLevel:0)>.05){q.visible=!0,ie.color.setHex(o.precipitates.some(ke=>ke.formula==="C(s)")?1579035:16317180);for(const ke of me){const Y=Math.max(0,Math.min(1,(Me-ke.userData.thresh)/.28));ke.visible=Y>.02,ke.scale.setScalar(ke.userData.baseS*Y)}}else q.visible=!1},update(z,ce,Ne,ze){if(o.step(z,be.heatReceivedWatts,be.stirRpmReceived,Ne),be.heatReceivedWatts=0,be.stirRpmReceived=0,o.foamLevel>.12?Me=Math.min(1,Me+z*.36):Me=Math.max(0,Me-z*.45),be.updateVisuals(),ze&&o.pendingVfx.length>0)for(a.getWorldPosition(y);o.pendingVfx.length>0;){const L=o.pendingVfx.shift();ze.trigger(L.kind,y,L.color,L.count)}const ke=Math.max(o.steamRate,o.fumeRate);if(ze&&ke>.22&&(_+=z,_>=.14)){_=0,a.getWorldPosition(y),y.y+=i.h*.42;const L=o.fumeRate>o.steamRate?o.fumeColor:14870768;ze.trigger("smoke",y,L,1)}if(f.visible){const L=o.stirSpeed>10?Math.cos(ce*18)*.025:0,Fe=o.stirSpeed>10?Math.sin(ce*18)*.025:0,oe=Math.max(-.14,Math.min(.14,L+be.moveTiltX)),Ae=Math.max(-.14,Math.min(.14,Fe+be.moveTiltZ));f.rotation.x+=(oe-f.rotation.x)*Math.min(1,z*12),f.rotation.z+=(Ae-f.rotation.z)*Math.min(1,z*12),g.visible&&(g.rotation.x=Math.PI/2+f.rotation.x,g.rotation.y=f.rotation.z),be.moveTiltX*=Math.exp(-8*z),be.moveTiltZ*=Math.exp(-8*z)}if(f.visible&&(o.bubbleRate>.12||o.flashTimer>0||o.chameleonTimer>0)){if($e.visible=!0,Re.color.copy(o.flashTimer>0?new Ve(o.flashColor):o.displayColor),Re.opacity=Math.min(.42,.14+o.bubbleRate*.25+(o.flashTimer>0?.22:0)),$e.rotation.z+=z*4.5,$e.position.y=Math.max(.014,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.45),g.visible){const L=1+Math.sin(ce*22)*.03*Math.min(1,o.bubbleRate+.3);g.scale.setScalar(L)}}else $e.visible=!1,g.scale.setScalar(1);H.visible&&o.stirSpeed>10&&(H.rotation.y+=z*(o.stirSpeed*.06));const Y=o.bubbleRate,fe=Math.max(.02,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.82);for(const L of lt)Y>.06&&o.totalVolumeMl>2?(L.mesh.visible=!0,L.phase=(L.phase+z*(.55+Y*1.35))%1,L.mesh.position.set(Math.cos(L.ang+ce*1.4)*L.r,.008+L.phase*fe,Math.sin(L.ang+ce*1.4)*L.r)):L.mesh.visible=!1},getDetails:()=>o.getSummaryLines().join(`
`),getActions:z=>{if(z.heldItem&&z.heldItem!==be){if(z.heldItem.type==="bottle")return[`[F] Dispense ${z.heldItem.reagent.formula} (${z.pourVolume} mL)`,"[E] Place / Swap"];if(z.heldItem.type==="vessel")return[`[F] Pour (${z.pourVolume} mL)`,"[E] Pick up"];if(z.heldItem.type==="flameloop")return["[G] / [F] Dip Pt Wire in sample"]}return["[E] Pick up","[T] Swirl / Stir","[Q] Rinse clean"]}};return Nt(a,be),be}function Jl(s,e){const t=ct[s],n=new Xe;n.position.copy(e);const i=t.bottleType==="dropper",o=t.bottleType==="jar",a=i?.022:o?.036:.038,r=i?.095:o?.115:.155,l=`${t.bottleType}_${a}_${r}`;if(!Mr.has(l)){const y=[new B(.001,0),new B(a,.003),new B(a,r*.68),new B(a*.48,r*.84),new B(a*.48,r),new B(a*.54,r)];Mr.set(l,{body:new sn(y,18),fill:new te(a*.88,a*.88,r*.56,14),cap:new te(a*.56,a*.56,.026,14),collar:new It(a*.5,.0025,6,14),label:new te(a+8e-4,a+8e-4,r*.44,18,1,!0,-Math.PI*.55,Math.PI*1.1)})}const c=Mr.get(l),d=new S(c.body,Ud(t.bottleType));n.add(d);const h=new S(c.collar,gt(9741240,.4));h.rotation.x=Math.PI/2,h.position.y=r*.85,n.add(h);const u=new S(c.fill,new ee({color:t.color,transparent:!0,opacity:Math.max(.48,t.opacity),roughness:.16}));u.position.y=r*.31,n.add(u);const f=t.kind==="acid"?14427686:t.kind==="base"?2450411:t.kind==="oxidizer"?14251782:t.kind==="indicator"?1013358:t.kind==="organic"?223649:1579035,x=new S(c.cap,new ee({color:f,roughness:.35}));if(x.position.y=r+.01,n.add(x),i){const y=new S(new ln(.011,8,8),new ee({color:1579035,roughness:.6}));y.position.y=r+.03,n.add(y)}const v=nv(t),p=new S(c.label,new ee({map:v,roughness:.45,side:Ot}));p.position.y=r*.38,n.add(p);const m=qt(n,a*1.52,a*1.52,.58),g={type:"bottle",reagentId:s,reagent:t,name:t.name,badge:t.formula,mesh:n,capMesh:x,capHomeY:r+.01,contactShadow:m,placedSlot:null,getDetails:()=>`${t.formula} • ${t.molarity} M • ρ = ${t.density} g/mL
Nominal pH: ${t.pH.toFixed(1)} • NFPA: ${t.hazard}`,getActions:y=>y.heldItem===g?[`[F] Dispense (${y.pourVolume} mL)`,"[E] Place back"]:["[E] Pick up reagent bottle"]};return Nt(n,g),g}function gv(s){const e=new Xe;e.position.copy(s);const t=new S(new te(.006,.007,.14,12),new ee({color:165063,roughness:.35}));t.rotation.z=Math.PI/2,t.position.y=.008,e.add(t);const n=new S(new te(.0012,.0012,.12,8),gt(14870768,.15));n.rotation.z=Math.PI/2,n.position.set(.12,.008,0),e.add(n);const i=new S(new It(.006,.0012,6,14),gt(16317180,.1));i.position.set(.184,.008,0),e.add(i);const o={type:"flameloop",name:"Platinum Flame Test Loop",badge:"FLAME TEST",mesh:e,dippedSalt:null,dippedColor:null,placedSlot:null,getDetails:()=>o.dippedSalt?`Sample on Loop: ${o.dippedSalt}
Aim at lit Bunsen Burner & press [F] or [G] for atomic emission!`:"Pick up [E], aim at a salt bottle/vessel & press [F] to coat loop, then test in Bunsen flame!",getActions:()=>["[E] Pick up / Place Platinum Loop","[F] Coat loop / Test in Flame"]};return Nt(e,o),o}function zd(s){const e=new Xe;e.position.copy(s);const t=new ee({color:1976635,roughness:.65,metalness:.55}),n=gt(),i=gt(13936719,.22),o=new S(new re(.24,.018,.32),t);o.position.y=.009,o.castShadow=!0,e.add(o);const a=new S(new te(.008,.008,.52,12),n);a.position.set(0,.26,-.11),e.add(a);const r=.22,l=new S(new It(.078,.006,8,22),n);l.rotation.x=Math.PI/2,l.position.set(0,r,.01),e.add(l);const c=new S(new te(.005,.005,.12,8),n);c.rotation.x=Math.PI/2,c.position.set(0,r,-.055),e.add(c);const d=new S(new re(.024,.026,.028),t);d.position.set(0,r,-.11),e.add(d);const h=new S(new re(.15,.004,.15),new ee({map:sv(),roughness:.65,metalness:.45}));h.position.set(0,r+.006,.01),e.add(h);const u=new Ie({color:16347926,transparent:!0,opacity:0,blending:dn,depthWrite:!1}),f=new S(new Co(.042,18),u);f.rotation.x=-Math.PI/2,f.position.set(0,r+.009,.01),e.add(f);const x=new S(new te(.042,.052,.018,16),t);x.position.set(0,.026,.01),e.add(x);const v=new S(new te(.009,.011,.12,14),i);v.position.set(0,.09,.01),e.add(v);const p=new S(new te(.0125,.0125,.024,12),n);p.position.set(0,.048,.01),e.add(p);const m=new Eo([new E(-.04,.032,.01),new E(-.12,.016,-.04),new E(-.18,.012,-.14)]),g=new S(new Yi(m,12,.006,8,!1),new ee({color:1579035,roughness:.85}));e.add(g);const y=new S(new te(.012,.012,.02,12),new ee({color:14427686,roughness:.35}));y.rotation.z=Math.PI/2,y.position.set(.035,.035,.01),e.add(y);const _=av(),A=new zn({map:_,color:3718648,transparent:!0,opacity:.88,blending:dn,depthWrite:!1}),T=new ti(A);T.position.set(0,.195,.01),T.scale.set(.068,.135,1),T.visible=!1,e.add(T);const R=new zn({map:_,color:14742270,transparent:!0,opacity:.96,blending:dn,depthWrite:!1}),I=new ti(R);I.position.set(0,.174,.01),I.scale.set(.032,.068,1),I.visible=!1,e.add(I);const b=new S(new ln(.044,10,10),new Ie({color:3718648,transparent:!0,opacity:.18,blending:dn,depthWrite:!1}));b.position.set(0,.185,.01),b.visible=!1,e.add(b),qt(e,.18,.22,.65);const M=new _o(3718648,0,2.4);M.position.set(0,.21,.01),e.add(M);const O={owner:null,worldPos:new E(s.x,s.y+r+.008,s.z+.01),occupant:null},U={type:"equipment",equipKind:"bunsen",name:"Bunsen Burner & Ring Stand",badge:"HEATING",mesh:e,isLit:!1,loopFlameTimer:0,loopFlameColor:3718648,slot:O,getDetails:()=>{const H=O.occupant?`${O.occupant.name} (${O.occupant.mixture.temperature.toFixed(1)} °C)`:"No vessel on gauze";return`Gas Valve: ${U.isLit?"OPEN — FLAME ACTIVE (950 °C)":"CLOSED"}
Mounted: ${H}`},getActions:H=>{var V,$;return((V=H.heldItem)==null?void 0:V.type)==="flameloop"?["[F] Test Platinum Loop in Flame","[E] Toggle Gas Valve"]:(($=H.heldItem)==null?void 0:$.type)==="vessel"&&!O.occupant?["[E] Place vessel on ring stand"]:[`[E] ${U.isLit?"Extinguish":"Ignite"} Bunsen Burner`]},interact:H=>{var V,$;if(((V=H.heldItem)==null?void 0:V.type)==="vessel"&&!O.occupant){H.placeHeldInSlot(O);return}U.isLit=!U.isLit,T.visible=U.isLit,I.visible=U.isLit,b.visible=U.isLit,M.intensity=U.isLit?2.6:0,y.rotation.x+=Math.PI/2,U.isLit?(qe.playIgnite(),qe.setHumLoop("bunsen",!0,320,"bandpass",.024),($=H.unlockAchievement)==null||$.call(H,"first_flame")):(qe.setHumLoop("bunsen",!1),qe.playBeep(640)),H.notify(`Bunsen Burner ${U.isLit?"ignited":"extinguished"}.`)},update:(H,V)=>{if(U.loopFlameTimer>0&&(U.loopFlameTimer-=H),U.isLit){const $=.92+Math.sin(V*28)*.08+Math.cos(V*43)*.05;T.scale.set(.068*(.94+Math.cos(V*31)*.06),.135*$,1),I.scale.set(.032,.068*(.95+Math.sin(V*35)*.06),1);let q=3718648;if(U.loopFlameTimer>0)q=U.loopFlameColor;else if(O.occupant){O.occupant.heatReceivedWatts=520;const ie=O.occupant.mixture.getFlameColorHex();ie&&(q=ie)}A.color.setHex(q),R.color.setHex(q===3718648?14742270:q),b.material.color.setHex(q),M.color.setHex(q),M.intensity=2.5*$,u.opacity=.42*$}else u.opacity*=.92}};return O.owner=U,Nt(e,U),{entity:U,slot:O}}function Gd(s){const e=new Xe;e.position.copy(s),qt(e,.16,.18,.62);const t=new S(_t(.24,.075,.28,.014),new ee({color:1976635,roughness:.36,metalness:.45}));t.position.y=.042,t.castShadow=!0,e.add(t);const n=new S(new st(.18,.045),new ee({map:Ao(),roughness:.5}));n.rotation.y=Math.PI/2,n.position.set(.121,.042,0),e.add(n);const i=new ee({color:592139,roughness:.9});for(const[p,m]of[[-.1,-.11],[.1,-.11],[-.1,.11],[.1,.11]]){const g=new S(new te(.012,.014,.008,8),i);g.position.set(p,.004,m),e.add(g)}const o=new ee({color:14427686,roughness:.3,metalness:.3}),a=[];for(const p of[-.095,.095]){const m=new S(new te(.014,.015,.018,12),o);m.rotation.x=Math.PI/2,m.position.set(p,.044,.145);const g=new S(new re(.003,.02,.01),new Ie({color:16777215}));g.position.set(0,.006,-.008),m.add(g),e.add(m),a.push(m)}const r=new ee({color:15857145,emissive:16726784,emissiveIntensity:0,roughness:.25}),l=new S(new re(.19,.014,.19),r);l.position.set(0,.086,-.025),e.add(l);const c=new Ie({color:16729344,transparent:!0,opacity:0}),d=new S(new Hn(.045,.068,24),c);d.rotation.x=-Math.PI/2,d.position.set(0,.094,-.025),e.add(d);const h=fn(300,110),u=new S(new st(.14,.048),new Ie({map:h.texture}));u.position.set(0,.046,.141),e.add(u);const f={owner:null,worldPos:new E(s.x,s.y+.089,s.z-.025),occupant:null},x=[{label:"STANDBY",rpm:0,watts:0,targetC:22},{label:"STIR 500 RPM",rpm:500,watts:0,targetC:22},{label:"STIR + HEAT (85°C)",rpm:650,watts:280,targetC:85},{label:"MAX BOIL (220°C)",rpm:800,watts:560,targetC:120}],v={type:"equipment",equipKind:"hotplate",name:"Magnetic Stirrer / Hotplate",badge:"STIR & HEAT",mesh:e,modeIdx:0,slot:f,getDetails:()=>{const p=x[v.modeIdx],m=f.occupant?`${f.occupant.name} (${f.occupant.mixture.temperature.toFixed(1)} °C)`:"Plate Empty";return`Mode: ${p.label}
On Plate: ${m}`},getActions:p=>{var m;return((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant?["[E] Place vessel on hotplate"]:["[E] Cycle Stir / Heat Mode"]},interact:p=>{var m;if(((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant){p.placeHeldInSlot(f);return}v.modeIdx=(v.modeIdx+1)%x.length,a.forEach((g,y)=>{g.rotation.y=(y===0?1:-1)*v.modeIdx*.65}),qe.playBeep(980+v.modeIdx*120),p.notify(`Hotplate set to: ${x[v.modeIdx].label}`)},update:(p,m)=>{const g=x[v.modeIdx],y=g.watts>0?.25+g.watts/560*.55:0;if(r.emissiveIntensity+=(y-r.emissiveIntensity)*Math.min(1,p*3),c.opacity+=((g.watts>0?.65:0)-c.opacity)*Math.min(1,p*3),f.occupant&&(f.occupant.heatReceivedWatts=g.watts,f.occupant.stirRpmReceived=g.rpm),Math.floor(m*6)!==Math.floor((m-p)*6)){const _=f.occupant?f.occupant.mixture.temperature:g.targetC;h.update((A,T,R)=>{A.fillStyle="#071324",A.fillRect(0,0,T,R),A.fillStyle=g.watts>0?"#fb7185":"#38bdf8",A.font="bold 26px Consolas, monospace",A.fillText(`TEMP: ${_.toFixed(1)} C`,14,42),A.fillStyle="#34d399",A.fillText(`STIR: ${g.rpm} RPM`,14,86)})}}};return f.owner=v,Nt(e,v),{entity:v,slot:f}}function xv(s){const e=new Xe;e.position.copy(s),qt(e,.18,.22,.64);const t=new S(_t(.28,.08,.34,.016),new ee({color:15857145,roughness:.26,metalness:.22}));t.position.y=.04,t.castShadow=!0,e.add(t);for(const[p,m]of[[-.12,-.15],[.12,-.15],[-.12,.15],[.12,.15]]){const g=new S(new te(.011,.014,.012,8),gt(1976635));g.position.set(p,.006,m),e.add(g)}const n=new S(_t(.26,.058,.06,.009),new ee({color:988970,roughness:.3,metalness:.4}));n.position.set(0,.036,.175),n.rotation.x=-.45,e.add(n);const i=hi(),o=new S(new re(.008,.2,.22),i);o.position.set(-.11,.18,-.02),e.add(o);const a=new S(new re(.008,.2,.22),i);a.position.set(.11,.18,-.02),e.add(a);const r=new S(new re(.22,.2,.008),i);r.position.set(0,.18,-.13),e.add(r);const l=new S(new re(.22,.008,.22),i);l.position.set(0,.28,-.02),e.add(l);const c=gt(6583435,.35);for(const[p,m]of[[-.11,-.13],[.11,-.13],[-.11,.09],[.11,.09]]){const g=new S(new re(.012,.205,.012),c);g.position.set(p,.18,m),e.add(g)}const d=new S(new It(.074,.004,6,22),gt(1976635));d.rotation.x=Math.PI/2,d.position.set(0,.084,-.02),e.add(d);const h=new S(new te(.068,.068,.008,22),gt());h.position.set(0,.086,-.02),e.add(h);const u=fn(320,110),f=new S(new st(.19,.048),new Ie({map:u.texture}));f.position.set(0,.052,.2),f.rotation.x=-.45,e.add(f);const x={owner:null,worldPos:new E(s.x,s.y+.09,s.z-.02),occupant:null},v={type:"equipment",equipKind:"balance",name:"Digital Analytical Balance (0.001 g)",badge:"MASS",mesh:e,tareOffset:0,slot:x,getDetails:()=>{const p=x.occupant?x.occupant.mixture.totalMassGrams:0;return`Reading: ${Math.max(0,p-v.tareOffset).toFixed(3)} g
Sample: ${x.occupant?x.occupant.name:"Pan Empty"}`},getActions:p=>{var m;return((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!x.occupant?["[E] Place on weighing pan"]:["[E] Zero / Tare Balance"]},interact:p=>{var m,g;if(((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!x.occupant){p.placeHeldInSlot(x),(g=p.unlockAchievement)==null||g.call(p,"precision_mass");return}v.tareOffset=x.occupant?x.occupant.mixture.totalMassGrams:0,qe.playBeep(1450),p.notify("Analytical Balance tared to 0.000 g.")},update:(p,m)=>{if(Math.floor(m*6)!==Math.floor((m-p)*6)){const g=x.occupant?x.occupant.mixture.totalMassGrams:0,y=Math.max(0,g-v.tareOffset);u.update((_,A,T)=>{_.fillStyle="#071c16",_.fillRect(0,0,A,T),_.fillStyle="#4ade80",_.font="bold 42px Consolas, monospace",_.fillText(`${y.toFixed(3)} g`,18,62),_.font="16px Segoe UI, sans-serif",_.fillStyle="#86efac",_.fillText(x.occupant?"STABLE • ANALYTICAL":"READY • PLACE SAMPLE",18,94)})}}};return x.owner=v,Nt(e,v),{entity:v,slot:x}}function vv(s){const e=new Xe;e.position.copy(s),qt(e,.15,.15,.6);const t=new S(new re(.18,.11,.18),new ee({color:988970,roughness:.35}));t.position.set(-.08,.055,0),t.castShadow=!0,e.add(t);const n=fn(280,140),i=new S(new st(.15,.075),new Ie({map:n.texture}));i.position.set(-.08,.065,.091),e.add(i);const o=new S(new te(.065,.065,.014,20),gt(4674921));o.position.set(.11,.007,0),e.add(o);const a=new S(new te(.007,.007,.32,10),gt());a.position.set(.04,.16,-.05),e.add(a);const r=new Xe;r.position.set(.04,.28,-.05);const l=new S(new re(.09,.012,.014),gt());l.position.set(.04,0,.025),r.add(l);const c=new S(new te(.006,.006,.17,10),new ee({color:3718648,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const d=new S(new ln(.007,8,8),Ei());d.position.set(.07,-.168,.05),r.add(d),e.add(r);const h=new Eo([new E(-.08,.07,-.08),new E(-.02,.22,-.12),new E(.11,.29,0)]),u=new S(new Yi(h,12,.0035,6,!1),new ee({color:592139,roughness:.8}));e.add(u);const f={owner:null,worldPos:new E(s.x+.11,s.y+.014,s.z),occupant:null},x={type:"equipment",equipKind:"phmeter",name:"Digital pH / mV Meter",badge:"ELECTRODE",mesh:e,probeDipped:!1,slot:f,getDetails:()=>{if(!f.occupant)return"Place a beaker/flask on the pH stage to measure.";const v=f.occupant.mixture.pH,p=(7-v)*59.16;return`Live pH: ${v.toFixed(2)}  (${p>=0?"+":""}${p.toFixed(1)} mV)
Temp: ${f.occupant.mixture.temperature.toFixed(1)} °C`},getActions:v=>{var p;return((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant?["[E] Place vessel on pH stage"]:["[E] Dip / Raise Glass Electrode"]},interact:v=>{var p;if(((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant){v.placeHeldInSlot(f),x.probeDipped=!0;return}x.probeDipped=!x.probeDipped,qe.playBeep(1180),x.probeDipped&&f.occupant&&v.notify(`pH Probe reading: pH ${f.occupant.mixture.pH.toFixed(2)}`)},update:(v,p)=>{const m=x.probeDipped&&f.occupant?.21:.285;if(r.position.y+=(m-r.position.y)*Math.min(1,v*8),Math.floor(p*6)!==Math.floor((p-v)*6)){const g=f.occupant&&f.occupant.mixture.totalVolumeMl>1,y=g?f.occupant.mixture.pH:7,_=g?(7-y)*59.16:0;n.update((A,T,R)=>{A.fillStyle="#08182b",A.fillRect(0,0,T,R),A.fillStyle=y<6.5?"#fb7185":y>7.5?"#60a5fa":"#34d399",A.font="bold 46px Consolas, monospace",A.fillText(g?`pH ${y.toFixed(2)}`:"pH --.--",16,62),A.fillStyle="#cbd5e1",A.font="20px Consolas, monospace",A.fillText(`${_>=0?"+":""}${_.toFixed(1)} mV`,18,108)})}}};return f.owner=x,Nt(e,x),{entity:x,slot:f}}function yv(s){const e=new Xe;e.position.copy(s),qt(e,.19,.14,.6);const t=new S(_t(.2,.1,.18,.014),new ee({color:988970,roughness:.32,metalness:.35}));t.position.set(-.07,.05,0),t.castShadow=!0,e.add(t);const n=fn(280,140),i=new S(new st(.16,.075),new Ie({map:n.texture}));i.position.set(-.07,.062,.091),e.add(i);const o=new S(new te(.065,.068,.014,22),gt(4674921));o.position.set(.12,.007,0),e.add(o);const a=new S(new te(.007,.007,.32,10),gt());a.position.set(.05,.16,-.05),e.add(a);const r=new Xe;r.position.set(.05,.275,-.05);const l=new S(new re(.09,.012,.014),gt());l.position.set(.04,0,.025),r.add(l);const c=new S(new te(.008,.007,.16,10),new ee({color:165063,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const d=new S(new te(.006,.006,.02,10),gt(14870768));d.position.set(.07,-.165,.05),r.add(d),e.add(r);const h=new S(new Yi(new Eo([new E(-.07,.07,-.08),new E(-.01,.21,-.12),new E(.12,.285,0)]),10,.0035,6,!1),new ee({color:592139,roughness:.85}));e.add(h);const u={owner:null,worldPos:new E(s.x+.12,s.y+.014,s.z),occupant:null};function f(v){if(!v||v.totalVolumeMl<1)return 0;let p=0;for(const[m,g]of Object.entries(v.components)){const y=ct[m];if(!y){p+=g*.45;continue}y.kind==="acid"||y.kind==="base"?p+=g*y.molarity*(y.strength||1)*.35:y.kind==="salt"&&(p+=g*y.molarity*.42)}return Math.min(240,p/v.totalVolumeMl*85)}const x={type:"equipment",equipKind:"conductivity",name:"Digital Conductivity / TDS Meter",badge:"ELECTROLYTE",mesh:e,slot:u,getDetails:()=>{if(!u.occupant)return"Place a solution to measure ionic conductivity (mS/cm).";const v=f(u.occupant.mixture);return`Conductivity: ${v.toFixed(2)} mS/cm
TDS: ${(v*640).toFixed(0)} ppm`},getActions:v=>{var p;return((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!u.occupant?["[E] Place sample on conductivity stage"]:["[E] Measure Conductivity"]},interact:v=>{var p;if(((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!u.occupant){v.placeHeldInSlot(u);return}if(u.occupant){const m=f(u.occupant.mixture);qe.playBeep(1360),v.notify(`Conductivity: ${m.toFixed(2)} mS/cm (${m>20?"Strong Electrolyte":m>2?"Weak Electrolyte":"Non-Electrolyte"})`)}},update:(v,p)=>{if(Math.floor(p*5)!==Math.floor((p-v)*5)){const m=u.occupant?f(u.occupant.mixture):0;n.update((g,y,_)=>{g.fillStyle="#091526",g.fillRect(0,0,y,_),g.fillStyle="#38bdf8",g.font="bold 34px Consolas, monospace",g.fillText(`${m.toFixed(2)} mS/cm`,16,62),g.fillStyle="#93c5fd",g.font="18px Consolas, monospace",g.fillText(`TDS: ${(m*640).toFixed(0)} ppm`,16,108)})}}};return u.owner=x,Nt(e,x),{entity:x,slot:u}}function _v(s){const e=new Xe;e.position.copy(s),qt(e,.24,.22,.66);const t=new S(_t(.46,.15,.34,.022),new ee({color:15857145,roughness:.26,metalness:.2}));t.position.y=.075,t.castShadow=!0,e.add(t);const n=new S(new st(.38,.065),new ee({map:$n("ALCHEMIA UV-1900i","DUAL-BEAM SPECTROPHOTOMETER","#38bdf8",["SCAN","ZERO","LAMP"])}));n.position.set(0,.058,.171),e.add(n);const i=new S(_t(.21,.042,.26,.014),new ee({color:1976635,roughness:.3,metalness:.5}));i.position.set(-.09,.165,-.02),e.add(i);const o=new S(_t(.14,.015,.14,.008),new ee({color:592139,roughness:.55}));o.position.set(-.09,.186,0),e.add(o);const a=new S(new It(.052,.004,8,22),new Ie({color:3718648}));a.rotation.x=Math.PI/2,a.position.set(-.09,.195,0),e.add(a);const r=new S(_t(.22,.125,.024,.01),new ee({color:988970,roughness:.3}));r.position.set(.1,.175,.04),r.rotation.x=-Math.PI/3.2,e.add(r);const l=fn(360,200);l.update((u,f,x)=>{u.fillStyle="#040b16",u.fillRect(0,0,f,x);const v=u.createLinearGradient(25,0,f-20,0);v.addColorStop(0,"#6366f1"),v.addColorStop(.28,"#38bdf8"),v.addColorStop(.52,"#22c55e"),v.addColorStop(.75,"#eab308"),v.addColorStop(1,"#ef4444"),u.fillStyle=v,u.fillRect(25,x-22,f-45,8),u.strokeStyle="#38bdf8",u.lineWidth=2.5,u.beginPath();for(let p=25;p<=f-20;p+=5){const m=x-36-Math.exp(-Math.pow((p-190)/48,2))*80;p===25?u.moveTo(p,m):u.lineTo(p,m)}u.stroke(),u.fillStyle="#e0f2fe",u.font="bold 16px Consolas, monospace",u.fillText("UV-VIS READY • LOAD SAMPLE [E]",22,26)});const c=new S(new st(.19,.105),new Ie({map:l.texture}));c.position.set(.1,.189,.049),c.rotation.x=-Math.PI/3.2,e.add(c);const d={owner:null,worldPos:new E(s.x-.09,s.y+.194,s.z),occupant:null},h={type:"equipment",equipKind:"spectro",name:"UV-Vis Spectrophotometer",badge:"OPTICS 380–750nm",mesh:e,lastScanPeak:null,slot:d,getDetails:()=>d.occupant?`Sample: ${d.occupant.name}
${h.lastScanPeak?`Peak λ_max: ${h.lastScanPeak} nm`:"Press [E] to run wavelength scan"}`:"Place a filled sample vessel on the optical bay and press [E] to scan.",getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!d.occupant?["[E] Load sample onto optical bay"]:["[E] Run UV-Vis Absorbance Scan"]},interact:u=>{var g,y;if(((g=u.heldItem)==null?void 0:g.type)==="vessel"&&!d.occupant){u.placeHeldInSlot(d);return}if(!d.occupant||d.occupant.mixture.totalVolumeMl<1){u.notify("Place a filled sample vessel on the Spectrophotometer first.","warn");return}const f=d.occupant.mixture,x=f.components||{},v=[];if((x.KMnO4||0)>.2&&v.push([525,1.35,22],[546,1.25,24]),(x.FeSCNComplex||0)>.2&&v.push([462,1.45,36]),(x.CuNH3Complex||0)>.2&&v.push([612,1.38,44]),((x.CuSO4||0)>.5||(x.CuCl2||0)>.5)&&v.push([710,.95,58]),(x.CrO5Blue||0)>.2&&v.push([582,1.42,34]),(x.CoCl2||0)>.2&&v.push([512,.92,30]),(x.CoCl4Complex||0)>.2&&v.push([665,1.36,36]),(x.BrownRingComplex||0)>.2&&v.push([452,1.4,42]),(x.LuminolGlow||0)>.2&&v.push([425,1.5,28]),(x.NiSO4||0)>.4&&v.push([395,.85,32],[655,.65,42]),v.length===0){const _=f.color,A=1-_.r,T=1-_.g,R=1-_.b,I=A>=T&&A>=R?635:T>=A&&T>=R?530:435;v.push([I,Math.min(1.6,.35+f.opacity*1.2),46])}let p=v[0][0],m=0;for(const[_,A]of v)A>m&&(m=A,p=_);h.lastScanPeak=p,l.update((_,A,T)=>{_.fillStyle="#040b16",_.fillRect(0,0,A,T),_.strokeStyle="#1e3a5f",_.lineWidth=1;for(let I=30;I<A;I+=50)_.beginPath(),_.moveTo(I,16),_.lineTo(I,T-28),_.stroke();const R=_.createLinearGradient(25,0,A-15,0);R.addColorStop(0,"#6366f1"),R.addColorStop(.28,"#38bdf8"),R.addColorStop(.52,"#22c55e"),R.addColorStop(.75,"#eab308"),R.addColorStop(1,"#ef4444"),_.fillStyle=R,_.fillRect(25,T-22,A-40,7),_.strokeStyle="#38bdf8",_.lineWidth=3,_.beginPath();for(let I=25;I<=A-15;I+=4){const b=380+(I-25)/(A-40)*370;let M=0;for(const[U,H,V]of v){const $=(b-U)/V;M+=Math.exp(-$*$)*H}M=Math.min(1.85,M);const O=T-32-M*74;I===25?_.moveTo(I,O):_.lineTo(I,O)}_.stroke(),_.fillStyle="#e2e8f0",_.font="bold 16px Consolas, monospace",_.fillText(`λ_max=${p}nm | A=${m.toFixed(2)} | BEER-LAMBERT`,18,22)}),qe.playBeep(1560),(y=u.unlockAchievement)==null||y.call(u,"spectro_scan"),u.notify(`UV-Vis Scan Complete: Peak absorbance at λ = ${p} nm`)},update:()=>{}};return d.owner=h,Nt(e,h),{entity:h,slot:d}}function Sv(s){const e=new Xe;e.position.copy(s),qt(e,.19,.19,.64);const t=new S(new te(.145,.16,.17,22),new ee({color:14870768,roughness:.35,metalness:.2}));t.position.y=.085,t.castShadow=!0,e.add(t);const n=new S(new te(.1,.11,.03,12),gt(3359061));n.position.y=.175;for(let x=0;x<6;x++){const v=x/6*Math.PI*2,p=new S(new te(.015,.015,.034,8),new ee({color:592139,roughness:.6}));p.position.set(Math.cos(v)*.068,.004,Math.sin(v)*.068),n.add(p);const m=new S(new te(.01,.006,.04,8),Ei());m.position.set(Math.cos(v)*.068,.022,Math.sin(v)*.068),n.add(m);const g=new S(new te(.011,.011,.006,8),new ee({color:165063,roughness:.35}));g.position.set(Math.cos(v)*.068,.044,Math.sin(v)*.068),n.add(g)}e.add(n);const i=new S(_t(.18,.068,.04,.008),new ee({color:988970,roughness:.3}));i.position.set(0,.06,.145),i.rotation.x=-.35,e.add(i);const o=fn(240,84);o.update((x,v,p)=>{x.fillStyle="#041224",x.fillRect(0,0,v,p),x.fillStyle="#38bdf8",x.font="bold 24px Consolas, monospace",x.fillText("6000 RPM",14,38),x.fillStyle="#bae6fd",x.font="14px Consolas, monospace",x.fillText("ROTOR LOCKED • READY",14,66)});const a=new S(new st(.14,.048),new Ie({map:o.texture}));a.position.set(0,.064,.166),a.rotation.x=-.35,e.add(a);const r=new Ie({color:3718648}),l=new S(new It(.146,.003,6,28),r);l.rotation.x=Math.PI/2,l.position.y=.172,e.add(l);const c=new Xe;c.position.set(0,.175,-.14);const d=[new B(.142,0),new B(.142,.08),new B(.11,.145),new B(.03,.165),new B(.001,.168)],h=new S(new sn(d,24),hi());h.position.set(0,0,.14),c.add(h),c.rotation.x=-Math.PI*.48,e.add(c);const u={owner:null,worldPos:new E(s.x,s.y+.185,s.z),occupant:null},f={type:"equipment",equipKind:"centrifuge",name:"Benchtop Centrifuge (6,000 RPM)",badge:"SEPARATION",mesh:e,spinning:!1,spinTimer:0,slot:u,getDetails:()=>`Status: ${f.spinning?`SPINNING 6,000 RPM (${f.spinTimer.toFixed(1)}s)`:"IDLE"}
Sample: ${u.occupant?u.occupant.name:"Rotor Empty"}`,getActions:x=>{var v;return((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant?["[E] Load tube/vessel into rotor"]:["[E] Start / Stop Centrifuge"]},interact:x=>{var v,p;if(((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant){x.placeHeldInSlot(u);return}if(!u.occupant){x.notify("Load a sample vessel into the centrifuge first.","warn");return}f.spinning=!f.spinning,f.spinTimer=f.spinning?4:0,qe.playBeep(f.spinning?1320:720),f.spinning&&((p=x.unlockAchievement)==null||p.call(x,"centrifuge_spin"),x.notify("Centrifuge spinning up to 6,000 RPM..."))},update:x=>{const v=f.spinning?0:-Math.PI*.45;if(c.rotation.x+=(v-c.rotation.x)*Math.min(1,x*10),f.spinning&&(n.rotation.y+=x*32,u.occupant&&(u.occupant.mesh.rotation.y+=x*32),f.spinTimer-=x,f.spinTimer<=0)){if(f.spinning=!1,u.occupant){u.occupant.mixture.centrifuged=!0;for(const p of u.occupant.mixture.precipitates)p.settledRatio=1;u.occupant.mixture.recomputeVisuals(),u.occupant.updateVisuals()}qe.playBeep(1640)}}};return u.owner=f,Nt(e,f),{entity:f,slot:u}}function Mv(s){const e=new Xe;e.position.copy(s),qt(e,.12,.12,.58);const t=new S(new te(.075,.095,.11,20),new ee({color:988970,roughness:.38,metalness:.35}));t.position.y=.055,t.castShadow=!0,e.add(t);const n=new S(new te(.042,.032,.025,18),new ee({color:165063,roughness:.55}));n.position.y=.12,e.add(n);const i={owner:null,worldPos:new E(s.x,s.y+.128,s.z),occupant:null},o={type:"equipment",equipKind:"vortex",name:"Vortex Orbital Mixer (2,800 RPM)",badge:"MIXING",mesh:e,active:!1,slot:i,getDetails:()=>`Status: ${o.active?"MIXING 2,800 RPM":"STANDBY"}
Sample: ${i.occupant?i.occupant.name:"Empty"}`,getActions:a=>{var r;return((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant?["[E] Place tube/vessel on cup"]:["[E] Toggle Vortex Mixing"]},interact:a=>{var r;if(((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant){a.placeHeldInSlot(i),o.active=!0;return}o.active=!o.active,qe.playBeep(o.active?1420:680),a.notify(`Vortex Mixer ${o.active?"started (2,800 RPM)":"stopped"}.`)},update:(a,r)=>{o.active?(n.position.x=Math.cos(r*55)*.005,n.position.z=Math.sin(r*55)*.005,i.occupant&&(i.occupant.stirRpmReceived=1800,i.occupant.mesh.position.x=i.worldPos.x+n.position.x,i.occupant.mesh.position.z=i.worldPos.z+n.position.z)):(n.position.x=0,n.position.z=0,i.occupant&&(i.occupant.mesh.position.x=i.worldPos.x,i.occupant.mesh.position.z=i.worldPos.z))}};return i.owner=o,Nt(e,o),{entity:o,slot:i}}function Vd(s,e="NaOH",t=null){const n=new Xe;n.position.copy(s);const i=ct[e]||ct.NaOH,o=new S(_t(.24,.02,.28,.012),new ee({color:14870768,roughness:.32,metalness:.15}));o.position.y=.01,o.castShadow=!0,n.add(o);const a=new S(_t(.16,.006,.16,.008),new ee({color:16317180,roughness:.18}));a.position.set(0,.022,.01),n.add(a);const r=new S(new te(.008,.008,.68,10),gt());r.position.set(0,.35,-.1),n.add(r);const l=new S(new re(.055,.018,.11),gt(4674921));l.position.set(0,.48,-.045),n.add(l);for(const g of[-.016,.016]){const y=new S(new re(.008,.022,.026),gt(9741240));y.position.set(g,.48,.01),n.add(y)}const c=new S(new te(.01,.01,.46,14),hi());c.position.set(0,.44,.01),n.add(c);const d=new S(new te(.017,.01,.024,14,1,!0),hi());d.position.set(0,.68,.01),n.add(d);const h=new Xe;h.position.set(0,.235,.01);const u=new S(new te(.0075,.0075,.4,12),new ee({color:i.color,transparent:!0,opacity:Math.max(.55,i.opacity)}));u.position.y=.2,h.add(u),n.add(h);const f=new S(new re(.038,.012,.012),new ee({color:e==="KMnO4"?8266446:165063,roughness:.3}));f.position.set(0,.22,.01),n.add(f);const x=new S(new te(.005,.0022,.032,10),Ei());x.position.set(0,.195,.01),n.add(x);const v=new S(new ln(.0048,8,8),new Ie({color:i.color}));v.position.set(0,.17,.01),v.visible=!1,n.add(v),qt(n,.16,.19,.62);const p={owner:null,worldPos:new E(s.x,s.y+.022,s.z+.01),occupant:null},m={type:"equipment",equipKind:"burette",name:`Titration Burette (${i.formula})`,badge:"TITRATION",mesh:n,remainingMl:50,dispensedMl:0,curvePoints:[],dropAnim:0,slot:p,getDetails:()=>{const g=m.curvePoints.length?`
Curve (${m.curvePoints.length} pts): ${m.curvePoints.slice(-4).map(y=>`${y.vol.toFixed(1)}mL→pH ${y.ph.toFixed(1)}`).join(" | ")}`:"";return`Titrant: ${i.name} (${m.remainingMl.toFixed(2)} mL left • ΔV = ${m.dispensedMl.toFixed(2)} mL)
Flask Below: ${p.occupant?`${p.occupant.name} (pH ${p.occupant.mixture.pH.toFixed(2)})`:"Place flask on white tile"}${g}`},getActions:g=>{var y;return((y=g.heldItem)==null?void 0:y.type)==="vessel"&&!p.occupant?["[E] Place flask under burette"]:[`[E] Drip 2.0 mL ${i.formula}`,"[F] Micro-Drip 0.25 mL","[R] Refill Burette"]},_doDrip:(g,y)=>{if(m.remainingMl<y){m.remainingMl=50,m.dispensedMl=0,m.curvePoints=[],g.notify(`Refilled 50.0 mL Burette with ${i.formula}.`);return}m.remainingMl-=y,m.dispensedMl+=y,m.dropAnim=.25,f.rotation.y+=Math.PI/2,qe.playPour(),p.occupant?(p.occupant.mixture.addReagent(e,y,22,t),p.occupant.updateVisuals(),m.curvePoints.push({vol:m.dispensedMl,ph:p.occupant.mixture.pH}),m.curvePoints.length>36&&m.curvePoints.shift(),g.notify(`+${y.toFixed(2)} mL ${i.formula} (Total ${m.dispensedMl.toFixed(2)} mL) → pH ${p.occupant.mixture.pH.toFixed(2)}`)):g.notify(`Dripped ${y.toFixed(2)} mL ${i.formula} onto titration plate.`,"warn")},interact:g=>{var y;if(((y=g.heldItem)==null?void 0:y.type)==="vessel"&&!p.occupant){g.placeHeldInSlot(p);return}m._doDrip(g,2)},dripPrecision:g=>{m._doDrip(g,.25)},update:(g,y,_,A)=>{if(h.scale.y=Math.max(.02,m.remainingMl/50),m.dropAnim>0){const T=m.dropAnim;m.dropAnim-=g,v.visible=!0;const R=1-m.dropAnim/.25;v.position.y=.18-R*.11,T>.04&&m.dropAnim<=.04&&A&&p.occupant&&A.trigger("splash",p.worldPos.clone().add(new E(0,.06,0)),i.color,4)}else v.visible=!1}};return p.owner=m,Nt(n,m),{entity:m,slot:p}}function bv(s){const e=new Xe;e.position.copy(s);const t=new ee({color:988970,roughness:.22,metalness:.85}),n=gt(3718648,.2),i=new Bn({color:3718648,emissive:165063,emissiveIntensity:.35,transparent:!0,opacity:.42,roughness:.04,clearcoat:1,envMapIntensity:2}),o=new S(new te(.068,.068,.032,20,1,!0,-Math.PI*.34,Math.PI*.68),i);o.position.set(0,.024,-.014),e.add(o);const a=new S(new te(.07,.07,.008,20,1,!0,-Math.PI*.36,Math.PI*.72),t);a.position.set(0,.042,-.014),e.add(a);for(const c of[-1,1]){const d=new S(new re(.012,.014,.032),n);d.position.set(c*.068,.032,.01),e.add(d);const h=new S(new re(.006,.009,.125),t);h.position.set(c*.068,.032,-.055),e.add(h)}const r=new S(new ln(.0045,8,8),new Ie({color:3718648}));r.position.set(.071,.035,.024),e.add(r);const l={type:"smartglasses",name:"Northwind AI Smart Glasses",badge:"AR VISOR",mesh:e,getDetails:()=>`Wearable Sci-Fi AR Lab Assistant Glasses
Projects live 3D holographic waypoints, telemetry, reaction previews & step guidance.`,getActions:()=>["[E] Put On AI Smart Glasses"],interact:c=>{c.wearSmartGlasses(l)}};return Nt(e,l),l}function wv(s){const e=new Xe;e.position.copy(s);const t=new S(_t(.24,.12,.24,.012),new ee({color:1975600,roughness:.38,metalness:.38}));t.position.y=.06,t.castShadow=!0,e.add(t);const n=new S(new st(.18,.036),new Ie({map:$n("MELT-PT // 400°C","CAPILLARY OPTICAL BLOCK","#f97316",["RAMP","HOLD","READ"])}));n.position.set(0,.022,.121),e.add(n);const i=new S(new te(.055,.06,.022,24),gt(4674921));i.position.set(0,.128,-.02),e.add(i);const o=new S(new It(.048,.004,8,24),new Ie({color:16347926}));o.rotation.x=Math.PI/2,o.position.set(0,.139,-.02),e.add(o);const a=fn(300,120),r=new S(new st(.16,.055),new Ie({map:a.texture}));r.position.set(0,.075,.121),e.add(r);const l={owner:null,worldPos:new E(s.x,s.y+.14,s.z-.02),occupant:null},c={type:"equipment",equipKind:"melting",name:"Digital Thermal / Boiling Analyzer",badge:"THERMAL",mesh:e,heating:!1,slot:l,getDetails:()=>`Heating Ramp: ${c.heating?"ACTIVE (150 W)":"STANDBY"}
Sample: ${l.occupant?`${l.occupant.name} (${l.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:d=>{var h;return((h=d.heldItem)==null?void 0:h.type)==="vessel"&&!l.occupant?["[E] Place sample on thermal block"]:["[E] Toggle Thermal Ramp"]},interact:d=>{var h;if(((h=d.heldItem)==null?void 0:h.type)==="vessel"&&!l.occupant){d.placeHeldInSlot(l);return}c.heating=!c.heating,qe.playBeep(c.heating?1240:660),d.notify(`Thermal Analyzer ${c.heating?"ramping temperature":"stopped"}.`)},update:(d,h)=>{if(c.heating&&l.occupant&&(l.occupant.heatReceivedWatts=340),Math.floor(h*5)!==Math.floor((h-d)*5)){const u=l.occupant?l.occupant.mixture.temperature:22;a.update((f,x,v)=>{f.fillStyle="#091018",f.fillRect(0,0,x,v),f.fillStyle=c.heating?"#f59e0b":"#38bdf8",f.font="bold 34px Consolas, monospace",f.fillText(`${u.toFixed(1)} °C`,20,56),f.fillStyle="#94a3b8",f.font="16px Segoe UI, sans-serif",f.fillText(c.heating?"RAMPING • THERMAL":"IDLE • READY",20,96)})}}};return l.owner=c,Nt(e,c),{entity:c,slot:l}}function Ev(s,e){const t=new Xe;t.position.copy(s),qt(t,.18,.16,.62);const n=new S(_t(.28,.14,.24,.014),new ee({color:1315864,roughness:.32,metalness:.52}));n.position.y=.07,n.castShadow=!0,t.add(n);const i=new S(_t(.284,.016,.244,.004),new ee({color:14427686,roughness:.28}));i.position.y=.142,t.add(i);const o=new S(new st(.22,.042),new Ie({map:$n("UNKNOWN-ID // QUAL","SALT & ANION ASSAY","#ef4444",["SAMPLE","VERIFY","HINT"])}));o.position.set(0,.098,.121),t.add(o);const a=fn(300,120);a.update((c,d,h)=>{c.fillStyle="#09090b",c.fillRect(0,0,d,h),c.fillStyle="#ef4444",c.font="bold 24px Consolas, monospace",c.fillText("JEE UNKNOWN [?]",20,46),c.fillStyle="#f4f4f5",c.font="16px Segoe UI, sans-serif",c.fillText("PRESS [E] TO DISPENSE",20,88)});const r=new S(new st(.2,.08),new Ie({map:a.texture}));r.position.set(0,.075,.122),t.add(r);const l={type:"equipment",equipKind:"mystery",name:"JEE Unknown Salt Generator [?]",badge:"CHALLENGE",mesh:t,getDetails:()=>`Generates a blind Unknown Salt sample in a clean beaker.
Test it with reagents, Flame Loop & pH meter, then submit your answer in Lab Book [L]!`,getActions:()=>["[E] Generate Blind Mystery Salt Beaker"],interact:c=>{qe.playBeep(1520),e&&e(c)},update:()=>{}};return Nt(t,l),l}function Wd(s,e=3){const t=new Xe;t.position.copy(s),qt(t,.14,.06,.52);const n=new ee({color:1975600,roughness:.35,metalness:.65}),i=gt(13358561,.25),o=new ee({color:959977,roughness:.5}),a=e===3?.07:.08,r=Math.max(.18,e*a+.05),l=new S(_t(r,.012,.07,.008),n);l.position.y=.006,t.add(l);for(const u of[-.025,.025]){const f=new S(_t(r,.008,.016,.004),n);f.position.set(0,.095,u),t.add(f)}const c=[],d=-((e-1)*a)/2;for(let u=0;u<e;u++){const f=d+u*a,x=new S(new It(.018,.0032,8,20),i);x.rotation.x=Math.PI/2,x.position.set(f,.095,0),t.add(x);const v=new S(new It(.014,.0028,6,16),o);v.rotation.x=Math.PI/2,v.position.set(f,.013,0),t.add(v),c.push({owner:null,worldPos:new E(s.x+f,s.y+.012,s.z),occupant:null})}for(const u of[-r/2+.012,r/2-.012]){const f=new S(new te(.0055,.0055,.092,10),i);f.position.set(u,.052,0),t.add(f)}const h={type:"equipment",equipKind:"rack",name:`Test Tube Holder Rack (${e}-Slot)`,badge:"GLASSWARE RACK",mesh:t,slots:c,getDetails:()=>`Capacity: ${c.filter(u=>u.occupant).length} / ${e} test tubes seated cleanly.
Hold a Test Tube & press [E] to rack it safely!`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.kind)==="testtube"?["[E] Snap Test Tube into Rack Ring"]:["Hold a Test Tube & press [E] to store"]},interact:u=>{var x;const f=c.find(v=>!v.occupant);((x=u.heldItem)==null?void 0:x.kind)==="testtube"&&f?u.placeHeldInSlot(f):u.notify(f?"Hold a Test Tube to snap it into an open rack ring.":"Test Tube Rack is currently full.","warn")}};return c.forEach(u=>{u.owner=h}),Nt(t,h),t.userData.rackEntity=h,t}function Cv(s){const e=new Xe;e.position.copy(s),qt(e,.17,.18,.62);const t=new S(_t(.26,.09,.28,.012),new ee({color:988970,roughness:.32,metalness:.55}));t.position.y=.045,t.castShadow=!0,e.add(t);const n=new S(new st(.2,.055),new ee({map:Ao(),roughness:.5,metalness:.4}));n.rotation.y=Math.PI/2,n.position.set(.131,.045,0),e.add(n);const i=new S(new st(.18,.042),new Ie({map:$n("CRYO-BATH // -20°C","PELTIER CHILLER","#38bdf8",["COOL","SET"])}));i.position.set(0,.045,.141),e.add(i);const o=new ee({color:12248829,emissive:165063,emissiveIntensity:.15,roughness:.18,metalness:.4}),a=new S(new te(.088,.092,.018,22),o);a.position.set(0,.096,-.02),e.add(a);const r=new S(new It(.092,.006,8,24),new ee({color:14742270,roughness:.85}));r.rotation.x=Math.PI/2,r.position.set(0,.095,-.02),e.add(r);const l=fn(280,110),c=new S(new st(.16,.052),new Ie({map:l.texture}));c.position.set(0,.048,.141),e.add(c);const d={owner:null,worldPos:new E(s.x,s.y+.105,s.z-.02),occupant:null},h={type:"equipment",equipKind:"chiller",name:"Peltier Cryo Ice-Bath Chiller (-2 °C)",badge:"CRYOGENIC",mesh:e,active:!1,slot:d,getDetails:()=>`Cryo Stage: ${h.active?"COOLING (-2 °C Active)":"STANDBY"}
Vessel: ${d.occupant?`${d.occupant.name} (${d.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!d.occupant?["[E] Place vessel on cryo stage"]:[`[E] ${h.active?"Disable":"Activate"} Cryo Chiller (-2 °C)`]},interact:u=>{var f;if(((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!d.occupant){u.placeHeldInSlot(d),h.active=!0;return}h.active=!h.active,qe.playBeep(h.active?1080:620),u.notify(`Peltier Cryo Chiller ${h.active?"cooling to -2 °C":"on standby"}.`)},update:(u,f)=>{if(o.emissiveIntensity+=((h.active?.55:.05)-o.emissiveIntensity)*Math.min(1,u*4),h.active&&d.occupant&&(d.occupant.heatReceivedWatts=-460),Math.floor(f*5)!==Math.floor((f-u)*5)){const x=d.occupant?d.occupant.mixture.temperature:22;l.update((v,p,m)=>{v.fillStyle="#041322",v.fillRect(0,0,p,m),v.fillStyle=h.active?"#38bdf8":"#94a3b8",v.font="bold 34px Consolas, monospace",v.fillText(`${x.toFixed(1)} °C`,18,54),v.font="15px Segoe UI, sans-serif",v.fillText(h.active?"CRYO ACTIVE • -2.0 °C":"STANDBY • CHILLER",18,92)})}}};return d.owner=h,Nt(e,h),{entity:h,slot:d}}function Tv(s){const e=new Xe;e.position.copy(s),qt(e,.14,.14,.58);const t=new S(_t(.22,.02,.22,.012),new ee({color:1975600,roughness:.45,metalness:.4}));t.position.y=.01,e.add(t);const n=[new B(.001,.02),new B(.058,.022),new B(.058,.04),new B(.022,.135),new B(.022,.175)],i=new S(new sn(n,24),hi());e.add(i);const o=new S(new te(.006,.006,.04,8),hi());o.rotation.z=Math.PI/2,o.position.set(.04,.145,0),e.add(o);const a=new Eo([new E(.06,.145,0),new E(.11,.09,-.04),new E(.12,.02,-.08)]),r=new S(new Yi(a,10,.0055,8,!1),new ee({color:592139,roughness:.85}));e.add(r);const l=new S(new te(.042,.014,.055,20),kd());l.position.set(0,.205,0),e.add(l);const c=new S(new te(.038,.038,.003,18),new ee({color:16777215,roughness:.9}));c.position.set(0,.233,0),e.add(c);const d={type:"equipment",equipKind:"filter",name:"Büchner Vacuum Filtration Unit",badge:"FILTRATION",mesh:e,getDetails:()=>`Separates insoluble crystals & precipitates from aqueous filtrate.
Aim while holding a vessel containing precipitate and press [E] to filter!`,getActions:h=>{var u;return((u=h.heldItem)==null?void 0:u.type)==="vessel"?["[E] Vacuum Filter Held Suspension"]:["Hold a vessel with precipitate & press [E]"]},interact:h=>{var x;if(((x=h.heldItem)==null?void 0:x.type)!=="vessel"){h.notify("Hold a beaker/flask with precipitate and press [E] to vacuum-filter.","warn");return}const u=h.heldItem.mixture;if(u.precipitates.length===0){h.notify("No precipitate present in vessel to filter.","warn");return}const f=u.precipitates.map(v=>`${v.formula} (${v.grams.toFixed(2)} g)`).join(", ");c.material.color.setHex(u.precipitates[0].color),u.precipitates=[],u.recomputeVisuals(),h.heldItem.updateVisuals(),h.updateHeldHud(),qe.playPour(),h.notify(`Vacuum filtered clear! Collected solid cake on filter: ${f}`,"rxn")},update:()=>{}};return Nt(e,d),d}function Av(s){const e=new Xe;e.position.copy(s),qt(e,.14,.18,.62);const t=new ee({color:15857145,roughness:.22,metalness:.24}),n=new ee({color:988970,roughness:.32,metalness:.45}),i=gt(13358561,.18),o=new S(_t(.19,.038,.25,.014),t);o.position.y=.019,o.castShadow=!0,e.add(o);const a=new S(new re(.16,.008,.22),n);a.position.y=.004,e.add(a);const r=new S(_t(.056,.26,.075,.012),t);r.position.set(0,.15,-.08),r.castShadow=!0,e.add(r);const l=new S(_t(.058,.055,.14,.01),t);l.position.set(0,.27,-.03),e.add(l);for(const A of[-.04,.04]){const T=new S(new te(.022,.022,.018,18),n);T.rotation.z=Math.PI/2,T.position.set(A,.11,-.07),e.add(T);const R=new S(new te(.012,.012,.026,16),i);R.rotation.z=Math.PI/2,R.position.set(A*1.15,.11,-.07),e.add(R)}const c=new S(new te(.028,.032,.018,20),n);c.position.set(0,.235,.02),e.add(c);const d=new S(new st(.14,.028),new Ie({map:$n("OPTICS // 1000X","TRINOCULAR LAB","#38bdf8",["LED","SCAN"])}));d.position.set(0,.02,.126),e.add(d);const h=new S(new re(.075,.06,.13),t);h.position.set(0,.275,-.02),e.add(h);for(const A of[-.018,.018]){const T=new S(new te(.011,.012,.085,10),n);T.rotation.x=Math.PI/3.8,T.position.set(A,.315,.06),e.add(T)}const u=new S(new te(.026,.026,.018,14),i);u.position.set(0,.238,.01),e.add(u);for(let A=0;A<3;A++){const T=A/3*Math.PI*2,R=new S(new te(.007,.005,.042,8),i);R.position.set(Math.cos(T)*.015,.212,.01+Math.sin(T)*.015),e.add(R)}const f=new S(new re(.14,.012,.13),n);f.position.set(0,.128,.005),e.add(f);const x=new S(new te(.016,.016,.006,14),new Ie({color:3718648}));x.position.set(0,.038,.005),e.add(x);for(const A of[-.036,.036]){const T=new S(new te(.02,.02,.014,12),n);T.rotation.z=Math.PI/2,T.position.set(A,.095,-.08),e.add(T)}const v=new S(new re(.04,.16,.04),n);v.position.set(.22,.08,-.04),e.add(v);const p=new S(new re(.24,.16,.018),n);p.position.set(.22,.19,-.03),e.add(p);const m=fn(300,200),g=new S(new st(.215,.14),new Ie({map:m.texture}));g.position.set(.22,.19,-.019),e.add(g);const y=(A="OPTICAL IDLE • 400×",T="#38bdf8",R=12)=>{m.update((I,b,M)=>{I.fillStyle="#030c18",I.fillRect(0,0,b,M),I.strokeStyle="rgba(56,189,248,0.22)",I.beginPath(),I.arc(b/2,M/2+8,68,0,Math.PI*2),I.stroke();for(let O=0;O<R;O++){const U=75+O*53%150,H=50+O*37%100;I.fillStyle=T,I.fillRect(U,H,8,18)}I.fillStyle="#e0f2fe",I.font="bold 14px Consolas, monospace",I.fillText(A,12,20)})};y();const _={type:"equipment",equipKind:"microscope",name:"Digital Trinocular Microscope (1000×)",badge:"MICROSCOPY",mesh:e,lastSample:"Ready (No slide)",getDetails:()=>`Magnification: 1000× Oil Immersion
Last Scan: ${_.lastSample}
Hold a vessel with crystals/precipitate & press [E] to image!`,getActions:A=>{var T;return((T=A.heldItem)==null?void 0:T.type)==="vessel"?["[E] Image Held Sample Crystal Morphology"]:["[E] Scan Stage Calibration Slide"]},interact:A=>{var T;if(qe.playScanLock(),((T=A.heldItem)==null?void 0:T.type)==="vessel"){const R=A.heldItem.mixture.precipitates[0],I=R?`#${R.color.toString(16).padStart(6,"0")}`:"#38bdf8";_.lastSample=R?`${R.formula} Crystals (${R.grams.toFixed(2)}g)`:`${A.heldItem.name} Solution`,y(`LIVE 1000×: ${R?R.formula:"AQUEOUS"}`,I,R?24:6),A.notify(`Microscope 1000× Imaging: ${_.lastSample}`,"rxn")}else _.lastSample="Grid Micrometer Calibrated",y("CALIBRATED • 10 µm/DIV","#34d399",16),A.notify("Digital Microscope calibrated (1000× Plan Apochromat).")},update:()=>{}};return Nt(e,_),_}function Rv(s){const e=new Xe;e.position.copy(s),qt(e,.25,.22,.68);const t=new ee({color:15857145,roughness:.28,metalness:.2}),n=new ee({color:1976635,roughness:.32,metalness:.48}),i=[["PUMP-A // BINARY","240 BAR • 1.2 mL/min"],["AUTOSAMPLER","96-VIAL CAROUSEL"],["COLUMN OVEN","40.0 °C • C18 RP"],["UV-PDA + MS","254 nm / TIC SCAN"]];for(let h=0;h<4;h++){const u=new S(_t(.42,.1,.36,.012),t);u.position.y=.052+h*.106,u.castShadow=!0,e.add(u);const f=new S(_t(.386,.082,.016,.005),n);f.position.set(0,.052+h*.106,.18),e.add(f);const x=new S(new st(.17,.056),new Ie({map:$n(i[h][0],i[h][1],"#38bdf8",["RUN","PURGE"])}));x.position.set(-.095,.052+h*.106,.189),e.add(x);const v=new S(new st(.28,.068),new ee({map:Ao(),roughness:.5,metalness:.4}));v.rotation.y=Math.PI/2,v.position.set(.211,.052+h*.106,0),e.add(v)}const o=new S(new te(.0045,.0045,.44,10),gt(14870768,.15));o.position.set(-.18,.25,.186),e.add(o);const a=new S(_t(.4,.022,.32,.006),n);a.position.y=.435,e.add(a);for(let h=0;h<3;h++){const u=new S(new te(.036,.036,.12,16),Ud(h===1?"amber":"clear"));u.position.set(-.11+h*.11,.505,0),e.add(u);const f=new S(new te(.016,.016,.018,12),new ee({color:h===0?165063:14427686,roughness:.3}));f.position.set(-.11+h*.11,.574,0),e.add(f)}const r=fn(340,140),l=new S(new st(.18,.072),new Ie({map:r.texture}));l.position.set(.095,.265,.192),e.add(l);const c=(h="HPLC READY • 1.2 mL/min",u=[.4,.2])=>{r.update((f,x,v)=>{f.fillStyle="#040d18",f.fillRect(0,0,x,v),f.strokeStyle="#38bdf8",f.lineWidth=2.5,f.beginPath();for(let p=14;p<x-14;p+=3){let m=v-22;u.forEach((g,y)=>{const _=70+y*72,A=(p-_)/14;m-=Math.exp(-A*A)*(g*85)}),p===14?f.moveTo(p,m):f.lineTo(p,m)}f.stroke(),f.fillStyle="#e2e8f0",f.font="bold 15px Consolas, monospace",f.fillText(h,12,22)})};c();const d={type:"equipment",equipKind:"hplc",name:"HPLC–MS Analytical Chromatograph Stack",badge:"CHROMATOGRAPHY",mesh:e,getDetails:()=>`Dual-Pump High-Performance Liquid Chromatograph
Hold a sample vessel and press [E] to run a multi-component separation!`,getActions:h=>{var u;return((u=h.heldItem)==null?void 0:u.type)==="vessel"?["[E] Inject Sample into HPLC–MS"]:["[E] Run Baseline Purge"]},interact:h=>{var u;if(qe.playBeep(1480),((u=h.heldItem)==null?void 0:u.type)==="vessel"){const f=Object.keys(h.heldItem.mixture.components),x=f.slice(0,4).map((v,p)=>.35+p*37%55/100);c(`INJECT: ${f.length} SPECIES`,x.length?x:[.25]),h.notify(`HPLC Chromatogram: Resolved ${f.length} chemical components (${f.join(", ")||"Blank"}).`,"rxn")}else c("PURGE OK • 240 BAR",[.15]),h.notify("HPLC Pump Pressure 240 bar — Column equilibrated.")},update:()=>{}};return Nt(e,d),d}function Pv(s){const e=new Xe;e.position.copy(s);const t=new ee({color:14870768,roughness:.32,metalness:.45}),n=new ee({color:988970,roughness:.35}),i=new S(_t(.46,.56,.04,.01),t);i.position.set(0,.28,-.18),e.add(i);for(const v of[-.22,.22]){const p=new S(_t(.03,.56,.4,.01),t);p.position.set(v,.28,0),e.add(p)}const o=new S(new st(.32,.36),new ee({map:Ao(),roughness:.48,metalness:.45}));o.rotation.y=Math.PI/2,o.position.set(.236,.28,0),e.add(o);const a=new S(_t(.46,.1,.4,.012),n);a.position.set(0,.52,0),e.add(a);const r=new S(_t(.46,.04,.4,.01),t);r.position.set(0,.02,0),e.add(r);const l=new S(new st(.18,.065),new Ie({map:$n("CO2 INCUBATOR","HEPA / WATER-JACKET","#38bdf8",["TEMP","CO2"])}));l.position.set(-.115,.52,.202),e.add(l);const c=new S(new st(.38,.42),new Ie({color:805486,transparent:!0,opacity:.72}));c.position.set(0,.25,-.15),e.add(c);for(const v of[.14,.26,.38]){const p=new S(new re(.38,.008,.32),gt());p.position.set(0,v,0),e.add(p);const m=new S(new te(.038,.038,.014,16),Ei());m.position.set(-.08+v*1.4%.16,v+.012,.02),e.add(m)}const d=new S(new re(.4,.42,.015),hi());d.position.set(0,.25,.19),e.add(d);const h=new S(new te(.008,.008,.22,12),gt(14870768,.12));h.position.set(.175,.25,.212),e.add(h);const u=fn(280,90),f=new S(new st(.21,.065),new Ie({map:u.texture}));f.position.set(.105,.52,.205),e.add(f);const x={type:"equipment",equipKind:"incubator",name:"CO₂ Thermal Incubator (37 °C)",badge:"INCUBATOR",mesh:e,highTemp:!1,updateLcd(){u.update((v,p,m)=>{v.fillStyle="#041222",v.fillRect(0,0,p,m),v.fillStyle="#38bdf8",v.font="bold 28px Consolas, monospace",v.fillText(x.highTemp?"55.0 °C • KINETIC":"37.0 °C • 5% CO₂",14,54)})},getDetails:()=>`Chamber: ${x.highTemp?"55.0 °C Kinetics Mode":"37.0 °C / 5.0% CO₂"}
Maintains precision uniform thermal environment.`,getActions:()=>["[E] Toggle 37 °C / 55 °C Incubation"],interact:v=>{x.highTemp=!x.highTemp,x.updateLcd(),qe.playBeep(1120),v.notify(`CO₂ Incubator set to ${x.highTemp?"55.0 °C Kinetic Mode":"37.0 °C Standard Mode"}.`)},update:()=>{}};return x.updateLcd(),Nt(e,x),x}function Ov(s){const e=new Xe;e.position.copy(s),qt(e,.28,.26,.7);const t=gt(13751771,.24),n=new ee({color:988970,roughness:.35}),i=new S(_t(.48,.56,.45,.018),t);i.position.y=.28,i.castShadow=!0,e.add(i);const o=new S(_t(.45,.1,.02,.006),n);o.position.set(0,.48,.222),e.add(o);const a=new S(new st(.26,.072),new Ie({map:$n("AUTOCLAVE // 121°C","15 PSI SATURATED STEAM","#38bdf8",["STERILIZE","EXHAUST","DRY"])}));a.position.set(-.075,.48,.233),e.add(a);const r=new S(new st(.32,.34),new ee({map:Ao(),roughness:.5,metalness:.45}));r.rotation.y=Math.PI/2,r.position.set(.241,.27,0),e.add(r);const l=new S(new te(.024,.028,.045,16),gt(9741240));l.position.set(-.14,.58,-.06),e.add(l);const c=new S(new It(.165,.016,12,32),n);c.position.set(0,.24,.222),e.add(c);const d=new Xe;d.position.set(-.2,.24,.23);const h=new S(new te(.16,.16,.036,28),gt(9741240,.18));h.rotation.x=Math.PI/2,h.position.set(.2,0,0),d.add(h);const u=new S(new te(.125,.125,.04,24),t);u.rotation.x=Math.PI/2,u.position.set(.2,0,.004),d.add(u);const f=new S(new It(.065,.009,10,22),n);f.position.set(.2,0,.034),d.add(f);for(let m=0;m<3;m++){const g=new S(new re(.12,.01,.01),gt(14870768));g.rotation.z=m*Math.PI/3,g.position.set(.2,0,.034),d.add(g)}e.add(d);const x=new S(new te(.038,.038,.022,18),gt(14870768));x.rotation.x=Math.PI/2,x.position.set(.14,.48,.228),e.add(x);const v=new S(new Co(.032,18),new Ie({map:$n("15 PSI","OK","#22c55e",[])}));v.position.set(.14,.48,.241),e.add(v);const p={type:"equipment",equipKind:"autoclave",name:"Steam Sterilization Autoclave (121 °C)",badge:"STERILIZER",mesh:e,running:!1,timer:0,getDetails:()=>`Chamber: ${p.running?`121 °C • 15 PSI (${p.timer.toFixed(1)}s)`:"STANDBY — Ready"}
Press [E] to sterilize held vessel or purge steam!`,getActions:()=>["[E] Run 121 °C Steam Sterilization"],interact:m=>{var g;p.running=!0,p.timer=3.2,qe.playIgnite(),(g=m.heldItem)!=null&&g.mixture&&(m.heldItem.mixture.temperature=98,m.heldItem.updateVisuals()),m.notify("Autoclave sealed: Injecting 121 °C saturated steam at 15 PSI...","rxn")},update:(m,g,y,_)=>{const A=p.running?0:-Math.PI*.32;if(d.rotation.y+=(A-d.rotation.y)*Math.min(1,m*8),p.running&&(p.timer-=m,p.timer<=0&&(p.running=!1,qe.playFizz(),_))){const T=new E;e.getWorldPosition(T),T.y+=.36,_.trigger("vaporPlume",T,16317180,1)}}};return Nt(e,p),p}function Iv(s,e=null){const t=new Xe;t.position.copy(s),qt(t,.25,.16,.65);const n=new ee({color:988970,roughness:.34,metalness:.45}),i=gt(),o=new S(_t(.2,.11,.2,.016),n);o.position.set(-.14,.055,0),o.castShadow=!0,t.add(o);const a=new S(new st(.16,.044),new Ie({map:$n("DISTILL // 78.3°C","LIEBIG CONDENSER RIG","#f97316",["REFLUX","DISTILL"])}));a.position.set(-.14,.055,.101),t.add(a);const r=new Ie({color:16347926,transparent:!0,opacity:.12}),l=new S(new te(.068,.05,.03,20),r);l.position.set(-.14,.12,0),t.add(l);const c=[new B(.001,0),new B(.058,.038),new B(.064,.088),new B(.022,.13),new B(.022,.21)],d=new S(new sn(c,24),hi());d.position.set(-.14,.12,0),t.add(d);const h=new ee({color:12248829,transparent:!0,opacity:.55,roughness:.15}),u=new S(new ln(.054,18,12,0,Math.PI*2,Math.PI*.35,Math.PI*.65),h);u.position.set(-.14,.185,0),t.add(u);const f=new S(new te(.007,.007,.44,10),i);f.position.set(.04,.22,-.07),t.add(f);const x=new Xe;x.position.set(-.01,.275,0),x.rotation.z=-Math.PI/6.5;const v=new S(new te(.008,.008,.29,12),Ei());v.rotation.z=Math.PI/2,x.add(v);const p=new S(new te(.02,.02,.22,16),new Bn({color:8246268,transparent:!0,opacity:.38,roughness:.05,clearcoat:1}));p.rotation.z=Math.PI/2,x.add(p);for(const A of[-.085,.085]){const T=new S(new te(.005,.005,.024,8),i);T.position.set(A,.024,0),x.add(T)}t.add(x);const m=new S(_t(.14,.016,.14,.01),n);m.position.set(.16,.008,0),t.add(m);const g=new S(new ln(.005,8,8),new Ie({color:14742270}));g.position.set(.14,.19,0),g.visible=!1,t.add(g);const y={owner:null,worldPos:new E(s.x+.16,s.y+.018,s.z),occupant:null},_={type:"equipment",equipKind:"distill",name:"Liebig Reflux & Fractional Distillation Rig",badge:"DISTILLATION",mesh:t,running:!1,timer:0,slot:y,getDetails:()=>`Condenser Coolant: FLOWING (14 °C) | Status: ${_.running?`DISTILLING (${_.timer.toFixed(1)}s left)`:"STANDBY"}
Load an Ethanol/Acetic Acid mixture or place a receiving flask [E].`,getActions:A=>{var T;return((T=A.heldItem)==null?void 0:T.type)==="vessel"&&!y.occupant?["[E] Place Receiving Flask under Condenser"]:[`[E] ${_.running?"Stop":"Run"} 78 °C Reflux / Distillation Cycle`]},interact:A=>{var T;if(((T=A.heldItem)==null?void 0:T.type)==="vessel"&&!y.occupant){A.placeHeldInSlot(y);return}_.running=!_.running,_.running?(_.timer=4.5,qe.playIgnite(),A.notify("Heating Mantle Active (78.3 °C): Vapor condensing down Liebig jacket...","rxn")):qe.playBeep(640)},update:(A,T,R,I)=>{if(r.opacity+=((_.running?.72:.08)-r.opacity)*Math.min(1,A*6),_.running){if(_.timer-=A,g.visible=!0,g.position.y=.21-T*2.4%1*.12,_.timer<=0){if(_.running=!1,g.visible=!1,qe.playPour(),y.occupant){const b=y.occupant.mixture,M=b.has("Ethanol",1)||b.has("CH3COOH",1);b.addReagent("Ethanol",18,52,e),b.lastEquation=M?"CH₃COOH + C₂H₅OH —[Liebig Reflux, 78°C]→ CH₃COOC₂H₅ (Pure Distillate) + H₂O":"Ethanol Fractional Distillation (78.3 °C Azeotrope Collected)",y.occupant.updateVisuals(),e&&e(`Distillate Collected: ${b.lastEquation}`,"rxn",null,b.lastEquation)}if(I){const b=new E;t.getWorldPosition(b),b.y+=.28,I.trigger("vaporPlume",b,14742270,1)}}}else g.visible=!1}};return y.owner=_,Nt(t,_),{entity:_,slot:y}}function Lv(s){const e=new Xe;e.position.copy(s);const t=new S(_t(.03,.022,.11,.006),new ee({color:1976635,roughness:.42}));t.position.set(0,.011,0),e.add(t);const n=fn(200,90);n.update((r,l,c)=>{r.fillStyle="#041222",r.fillRect(0,0,l,c),r.fillStyle="#38bdf8",r.font="bold 34px Consolas, monospace",r.fillText("22.0 °C",18,56)});const i=new S(new st(.024,.045),new Ie({map:n.texture}));i.rotation.x=-Math.PI/2,i.position.set(0,.023,-.015),e.add(i);const o=new S(new te(.0018,.0012,.14,8),gt(14870768,.12));o.rotation.x=Math.PI/2,o.position.set(0,.011,-.12),e.add(o);const a={type:"thermocouple",name:"K-Type Digital Thermocouple & Stir Probe",badge:"TEMP PROBE",mesh:e,lastTemp:22,placedSlot:null,measureVessel(r,l){const c=r.mixture.temperature;a.lastTemp=c,r.stirRpmReceived=550,r.mixture.evaluateReactions(l.onReaction),r.mixture.recomputeVisuals(),r.updateVisuals(),n.update((d,h,u)=>{d.fillStyle="#041222",d.fillRect(0,0,h,u),d.fillStyle=c>65?"#f97316":c<10?"#38bdf8":"#34d399",d.font="bold 34px Consolas, monospace",d.fillText(`${c.toFixed(1)} °C`,16,56)}),qe.playBeep(1340),l.notify(`Thermocouple Probe Stir & Read (${r.name}): ${c.toFixed(1)} °C • pH ${r.mixture.pH.toFixed(2)}`)},getDetails:()=>`Range: -50 °C to +1200 °C (±0.1 °C)
Last Reading: ${a.lastTemp.toFixed(1)} °C
Pick up [E], then aim at any vessel & press [F] to stir & measure temperature!`,getActions:()=>["[E] Pick up / Place Thermocouple","[F] Stir & Measure Vessel Temp"]};return Nt(e,a),a}const wr=[1,2.5,5,10,25,50];class Nv{constructor(e,t,n,i,o,a){this.camera=e,this.scene=t,this.domElement=n,this.colliders=i.colliders,this.placeSurfaces=i.placeSurfaces,this.benchRects=i.benchRects||[],this.entities=o,this.onReaction=a,this.camera.position.set(0,1.66,2.25),this.yaw=0,this.pitch=-.14,this.targetYaw=0,this.targetPitch=-.14,this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.velocity=new E,this.walkPhase=0,this.keys=new Set,this.isLocked=!1,this.hasEntered=!1,this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.heldItem=null,this.aimedEntity=null,this.aimedPoint=null,this.aimedSurface=null,this.pourTilt=0,this.swirlAnim=0,this.pourStepIdx=4,this.vfxSystem=null,this.cutsceneEl=document.getElementById("cutscene-bars"),this.cutsceneCapEl=document.getElementById("cutscene-caption"),this.detailEl=document.getElementById("ar-detail-modal"),this.arLookBar=document.getElementById("ar-look-bar"),this.arLookName=document.getElementById("ar-look-name"),this.glassesOwned=!1,this.visorOn=!1,this.activeExperiment=null,this.activeStepIdx=0,this.manualGpsTarget=null,this.lastReactionSummary="",this.unlockedAch=new Set(JSON.parse(localStorage.getItem("alchemia_ach")||"[]")),this.xp=Number(localStorage.getItem("alchemia_xp")||"0"),this.onAchievementChange=null,this.raycaster=new Nx,this.raycaster.far=3.8,this.placeRing=new S(new Hn(.045,.062,24),new Ie({color:16777215,side:Ot,transparent:!0,opacity:.85})),this.placeRing.rotation.x=-Math.PI/2,this.placeRing.visible=!1,this.scene.add(this.placeRing),this.aimHalo=new S(new Hn(.055,.068,24),new Ie({color:15680580,side:Ot,transparent:!0,opacity:.9})),this.aimHalo.rotation.x=-Math.PI/2,this.aimHalo.visible=!1,this.scene.add(this.aimHalo),this.pourStreamMat=new Bn({color:14870768,transparent:!0,opacity:.82,roughness:.05,clearcoat:1,depthWrite:!1}),this.pourStream=new S(new Wt,this.pourStreamMat),this.pourStream.visible=!1,this.scene.add(this.pourStream),this.pourTargetVessel=null,this.pourSplashColor=14870768,this.pourSplashAccum=0,this.pourTimer=0,this.gloveGroup=new Xe;const r=new ee({color:165063,roughness:.44,metalness:.06,clearcoat:.25}),l=new $l;l.moveTo(-.028,-.022),l.quadraticCurveTo(-.034,.018,-.024,.044),l.quadraticCurveTo(0,.052,.026,.044),l.quadraticCurveTo(.034,.016,.028,-.022),l.closePath();const c=new Ta(l,{depth:.028,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:3});c.center();const d=new S(c,r);d.rotation.y=Math.PI/2.2,d.position.set(.022,-.018,.046),this.gloveGroup.add(d);for(let v=0;v<4;v++){const p=new Xe,m=new S(new Rs(.0068,.026,5,10),r);m.rotation.z=Math.PI/2.15,m.position.set(-.012,0,0),p.add(m);const g=new S(new Rs(.0058,.02,5,10),r);g.rotation.z=Math.PI/1.55,g.position.set(-.034,-.006,0),p.add(g),p.position.set(-.006,-.024+v*.014,.012+(v===0||v===3?.006:0)),p.rotation.y=-.18,this.gloveGroup.add(p)}const h=new S(new Rs(.0078,.026,5,10),r);h.rotation.set(.55,.35,.72),h.position.set(-.006,.02,.048),this.gloveGroup.add(h);const u=new ee({color:15857145,roughness:.78}),f=new S(new It(.031,.005,8,18),r);f.position.set(.032,-.03,.088),this.gloveGroup.add(f);const x=new S(new te(.032,.039,.16,16),u);x.rotation.x=Math.PI/2.1,x.rotation.z=-.12,x.position.set(.038,-.044,.165),this.gloveGroup.add(x),this.gloveGroup.visible=!1,this.scene.add(this.gloveGroup),this.arBeacon=new S(new Kl(.052,0),new Ie({color:3718648,wireframe:!0})),this.arBeacon.visible=!1,this.scene.add(this.arBeacon),this.arBeaconRing=new S(new Hn(.06,.075,24),new Ie({color:3718648,transparent:!0,opacity:.72,side:Ot})),this.arBeaconRing.rotation.x=-Math.PI/2,this.arBeaconRing.visible=!1,this.scene.add(this.arBeaconRing),this.arTargetEntity=null,this.arContextHint="",this.zoomFov=18,this._lastScanEnt=null,this.cutscene={active:!1,returning:!1,timer:0,duration:.9,fov:38,yaw:0,pitch:0,targetPos:new E,orbitBaseAngle:0,orbitRad:.65,orbitHeight:1.24,camPos:new E,savedPos:new E,savedYaw:0,savedPitch:-.14},this.hudEl=document.getElementById("hud"),this.overlayEl=document.getElementById("overlay-screen"),this.notebookEl=document.getElementById("notebook-modal"),this.mapEl=document.getElementById("map-modal"),this.visorEl=document.getElementById("ar-visor"),this.visorBtn=document.getElementById("btn-visor-hud"),this.pinnedEl=document.getElementById("pinned-book"),this.crosshairEl=document.getElementById("crosshair"),this.inspectCard=document.getElementById("inspect-card"),this.inspectName=document.getElementById("inspect-name"),this.inspectBadge=document.getElementById("inspect-badge"),this.inspectDetails=document.getElementById("inspect-details"),this.inspectActions=document.getElementById("inspect-actions"),this.heldCard=document.getElementById("held-card"),this.heldName=document.getElementById("held-name"),this.heldContents=document.getElementById("held-contents"),this.zoneEl=document.getElementById("hud-zone"),this.pourHudEl=document.getElementById("hud-pour"),this.fpsHudEl=document.getElementById("hud-fps"),this.xpEl=document.getElementById("hud-xp"),this.rankEl=document.getElementById("hud-rank"),this.worldMarkerEl=document.getElementById("ar-world-marker"),this.markerNameEl=document.getElementById("ar-marker-name"),this.markerDistEl=document.getElementById("ar-marker-dist"),this.markerHintEl=document.getElementById("ar-marker-hint"),this.edgeArrowEl=document.getElementById("ar-edge-arrow"),this.edgeGlyphEl=document.getElementById("ar-edge-glyph"),this.edgeLabelEl=document.getElementById("ar-edge-label"),this.arContextEl=document.getElementById("ar-context-action"),this.arPredictEl=document.getElementById("ar-predict"),this.arRadarTargetEl=document.getElementById("ar-radar-target"),this.radarCanvas=document.getElementById("ar-radar"),this.radarCtx=this.radarCanvas?this.radarCanvas.getContext("2d"):null,this._hudTimer=0,this._radarTimer=0,this._fpsFrames=0,this._fpsTimer=0,this._lastInspectKey="",this._tmpVec=new E,this._tmpVec2=new E,this._tmpProj=new E,this._tmpFwd=new E,this._tmpRight=new E,this._tmpIn=new E,this.arTeleEl=document.getElementById("ar-telemetry"),this.arTelePhEl=document.getElementById("ar-tele-ph"),this.arTeleTempEl=document.getElementById("ar-tele-temp"),this.arTeleHazEl=document.getElementById("ar-tele-haz"),this.arPhFillEl=document.getElementById("ar-ph-fill"),this.arLastRxnEl=document.getElementById("ar-last-rxn"),this.arBearingEl=document.getElementById("ar-bearing"),this.arCompassDirEl=document.getElementById("ar-compass-dir"),this._bindEvents(),this._updatePourHud(),this._updateRankHud()}get pourVolume(){return wr[this.pourStepIdx]}_updatePourHud(){this.pourHudEl&&(this.pourHudEl.textContent=`${this.pourVolume} mL`)}_updateRankHud(){this.xpEl&&(this.xpEl.textContent=`${this.xp} XP`);const e=this.xp>=600?"ALCHEMIA MASTER":this.xp>=380?"PRINCIPAL INVESTIGATOR":this.xp>=200?"SENIOR CHEMIST":this.xp>=90?"JEE ANALYST":"LAB APPRENTICE";this.rankEl&&(this.rankEl.textContent=e)}unlockAchievement(e){if(!e||this.unlockedAch.has(e))return;const t=Ml.find(n=>n.id===e);t&&(this.unlockedAch.add(e),this.xp+=t.xp,localStorage.setItem("alchemia_ach",JSON.stringify([...this.unlockedAch])),localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),qe.playBeep(1760),this.notify(`Achievement Unlocked: ${t.title} (+${t.xp} XP)`,"ach"),this.onAchievementChange&&this.onAchievementChange())}_cyclePour(e){this.pourStepIdx=Math.max(0,Math.min(wr.length-1,this.pourStepIdx+e)),this._updatePourHud(),qe.playBeep(880+this.pourStepIdx*90)}_bindEvents(){document.addEventListener("pointerlockchange",()=>{var e,t,n;this.isLocked=document.pointerLockElement===this.domElement,this.isLocked?(this.hasEntered=!0,this.overlayEl.classList.remove("visible"),this.hudEl.classList.remove("hidden")):!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&(this.hasEntered&&((e=document.getElementById("btn-enter-lab"))==null||e.classList.add("hidden"),(t=document.getElementById("btn-resume-lab"))==null||t.classList.remove("hidden"),(n=document.getElementById("btn-reset-lab"))==null||n.classList.remove("hidden")),this.overlayEl.classList.add("visible"),this.hudEl.classList.add("hidden"))}),document.addEventListener("mousemove",e=>{if(!this.isLocked||this.cutscene.active)return;const n=.00175*(this.keys.has("KeyC")?this.zoomFov/64*.75:1);this.targetYaw-=e.movementX*n,this.targetPitch=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,this.targetPitch-e.movementY*n))}),window.addEventListener("wheel",e=>{this.isLocked&&(this.keys.has("KeyC")?this.zoomFov=Math.max(12,Math.min(50,this.zoomFov+(e.deltaY>0?4:-4))):this._cyclePour(e.deltaY<0?1:-1))},{passive:!0}),window.addEventListener("keydown",e=>{var i,o,a,r;const t=(i=document.activeElement)==null?void 0:i.tagName;if(t==="TEXTAREA"||t==="INPUT"){e.code==="Escape"&&document.activeElement.blur();return}const n=e.code;if(this.keys.add(n),n==="F11"){e.preventDefault(),(o=window.alchemiaDesktop)==null||o.toggleFullscreen();return}if(n==="KeyK"){const l=qe.toggleMute(),c=document.getElementById("btn-audio-hud");c&&(c.textContent=l?"SOUND: OFF [K]":"SOUND: ON [K]"),this.notify(l?"Lab Audio Muted [K]":"Lab Audio Enabled [K]");return}if(n==="KeyL"){this.toggleNotebook();return}if(n==="KeyM"){this.toggleMap();return}if(n==="KeyV"){this.toggleSmartGlasses();return}if(n==="KeyI"){this.toggleInspectDetail();return}if(n==="KeyN"&&this.visorOn&&((a=this.activeExperiment)!=null&&a.arSteps)){this.activeStepIdx=Math.min(this.activeExperiment.arSteps.length,this.activeStepIdx+1),this._renderArSteps(),this._resolveArTarget(),qe.playBeep(1420);return}if(n==="KeyB"&&this.visorOn&&((r=this.activeExperiment)!=null&&r.arSteps)){this.activeStepIdx=Math.max(0,this.activeStepIdx-1),this._renderArSteps(),this._resolveArTarget(),qe.playBeep(980);return}if(n==="KeyX"&&this.visorOn&&this.arTargetEntity){this.teleportNearTarget(this.arTargetEntity);return}if(n==="Space"&&this.cutscene.active){e.preventDefault(),this.endCutscene();return}if(n==="Tab"){e.preventDefault(),this.notebookOpen?this.pinBookAndPlay():this.pinnedEl.classList.contains("hidden")?this.activeExperiment&&this.pinnedEl.classList.remove("hidden"):this.pinnedEl.classList.add("hidden");return}if(n==="Escape"){this.detailOpen?this.toggleInspectDetail(!1):this.notebookOpen?this.toggleNotebook(!1):this.mapOpen&&this.toggleMap(!1);return}if(this.isLocked){if(n==="KeyE")this.handleInteract();else if(n==="KeyF"||n==="KeyG")this.handlePour();else if(n==="KeyQ")this.handleRinse();else if(n==="KeyR")this.handleDropOrReset();else if(n==="KeyT")this.handleSwirl();else if(n==="BracketLeft")this._cyclePour(-1);else if(n==="BracketRight")this._cyclePour(1);else if(/^Digit[1-6]$/.test(n)){const l=Number(n.slice(5))-1;l>=0&&l<wr.length&&(this.pourStepIdx=l,this._updatePourHud(),qe.playBeep(880+l*90))}}}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),this.domElement.addEventListener("mousedown",e=>{!this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.overlayEl.classList.contains("visible")?this.lock():this.isLocked&&(e.button===0?this.handleInteract():e.button===2&&this.handlePour())}),this.domElement.addEventListener("contextmenu",e=>e.preventDefault())}lock(){var e;this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),(e=this.detailEl)==null||e.classList.add("hidden"),this.domElement.requestPointerLock()}triggerCutscene(e,t,n=.9,i=38){if(this.cutscenesEnabled===!1||!e||!this.isLocked)return;!this.cutscene.active&&!this.cutscene.returning&&(this.cutscene.savedPos.copy(this.camera.position),this.cutscene.savedYaw=this.yaw,this.cutscene.savedPitch=this.pitch);const o=this.cutscene.savedPos.clone().sub(e);o.y=0;const a=o.length();a>.05?o.divideScalar(a):o.set(0,0,1);const r=new E(-o.z,0,o.x).multiplyScalar(.16),l=e.clone().addScaledVector(o,Math.min(.62,Math.max(.42,a*.55))).add(r);l.y=Math.max(1.12,e.y+.28);const c=e.x-l.x,d=e.z-l.z,h=e.y+.07-l.y,u=Math.max(.01,Math.hypot(c,d));this.cutscene.active=!0,this.cutscene.returning=!1,this.cutscene.timer=n,this.cutscene.duration=n,this.cutscene.fov=i,this.cutscene.targetPos.copy(e),this.cutscene.orbitRad=Math.min(.72,Math.max(.48,a*.6)),this.cutscene.orbitBaseAngle=Math.atan2(l.x-e.x,l.z-e.z),this.cutscene.orbitHeight=l.y,this.cutscene.camPos.copy(l),this.cutscene.yaw=Math.atan2(-c,-d),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(h,u))),this.hudEl.classList.add("hidden"),this.cutsceneEl&&this.cutsceneEl.classList.remove("hidden"),this.cutsceneCapEl&&(this.cutsceneCapEl.textContent=t)}endCutscene(e=!1){var t,n;if(!(!this.cutscene.active&&!this.cutscene.returning)){if(e){this.cutscene.active=!1,this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),(t=this.cutsceneEl)==null||t.classList.add("hidden"),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden");return}this.cutscene.active=!1,this.cutscene.returning=!0,this.cutscene.timer=.34,(n=this.cutsceneEl)==null||n.classList.add("hidden")}}toggleInspectDetail(e=null){var i,o;const t=this.aimedEntity||this.heldItem,n=e!==null?e:!this.detailOpen;if(n&&!t){this.notify("Aim at or hold a reagent, vessel, or equipment to inspect [I].","warn");return}this.detailOpen=n,this.notebookOpen=!1,this.mapOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),n?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),(i=this.detailEl)==null||i.classList.remove("hidden"),this._renderInspectDetail(t)):((o=this.detailEl)==null||o.classList.add("hidden"),this.lock())}_renderInspectDetail(e){var o;const t=document.getElementById("detail-badge"),n=document.getElementById("detail-title"),i=document.getElementById("detail-body");if(!(!t||!n||!i))if(t.textContent=`SMART GLASSES SCAN // ${e.badge||e.type.toUpperCase()}`,n.textContent=e.name,e.type==="bottle"){const a=e.reagent,[r,l,c]=(a.hazard||"0-0-0").split("-"),d=_a.filter(h=>h.eq.includes(a.formula)||h.name.includes(a.formula)||h.note.includes(a.formula)).slice(0,6);i.innerHTML=`
        <div class="detail-grid">
          <div class="detail-stat"><div class="detail-stat-k">FORMULA &amp; STATE</div><div class="detail-stat-v">${a.formula} (${a.state})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">CONCENTRATION</div><div class="detail-stat-v">${a.molarity} M • ρ = ${a.density} g/mL</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NOMINAL pH</div><div class="detail-stat-v">${a.pH.toFixed(1)} (${a.kind.toUpperCase()})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NFPA 704 HAZARD</div><div class="detail-stat-v">Health ${r} • Fire ${l} • React ${c}</div></div>
        </div>
        <div class="detail-rxn-list">
          <b>COMPATIBLE LAB REACTIONS:</b><br/><br/>
          ${d.length?d.map(h=>`• <b>${h.name}</b>: ${h.eq}`).join("<br/>"):"• Universal reagent / solvent for dilutions & aqueous tests."}
        </div>
      `}else if(e.type==="vessel"){const a=e.mixture,r=Object.entries(a.components).map(([c,d])=>`${c}: ${d.toFixed(1)} mL`).join(" | ")||"Empty",l=a.precipitates.map(c=>`${c.name} (${c.formula}, ${c.grams.toFixed(2)} g)`).join(", ")||"None";i.innerHTML=`
        <div class="detail-grid">
          <div class="detail-stat"><div class="detail-stat-k">VOLUME &amp; CAPACITY</div><div class="detail-stat-v">${a.totalVolumeMl.toFixed(1)} / ${a.capacityMl} mL</div></div>
          <div class="detail-stat"><div class="detail-stat-k">LIVE pH &amp; TEMP</div><div class="detail-stat-v">pH ${a.pH.toFixed(2)} • ${a.temperature.toFixed(1)} °C</div></div>
          <div class="detail-stat"><div class="detail-stat-k">ANALYTICAL MASS</div><div class="detail-stat-v">${a.totalMassGrams.toFixed(3)} g</div></div>
          <div class="detail-stat"><div class="detail-stat-k">PRECIPITATES</div><div class="detail-stat-v">${l}</div></div>
        </div>
        <div class="detail-rxn-list">
          <b>INTERNAL COMPOSITION:</b><br/>${r}
          ${a.lastEquation?`<br/><br/><b>LAST REACTION:</b><br/>${a.lastEquation}`:""}
        </div>
      `}else{let a="";if(e.equipKind==="burette"&&((o=e.curvePoints)==null?void 0:o.length)>=2){const r=e.curvePoints,l=Math.max(20,r[r.length-1].vol);a=`
          <div class="detail-rxn-list" style="margin-top:8px;">
            <b>LIVE TITRATION CURVE (pH vs mL TITRANT):</b><br/>
            <svg viewBox="0 0 300 126" style="width:100%;height:130px;margin-top:6px;background:#040b16;border-radius:4px;">
              <line x1="18" y1="64" x2="282" y2="64" stroke="#1e293b" stroke-dasharray="3,3"/>
              <line x1="18" y1="16" x2="18" y2="112" stroke="#475569"/>
              <line x1="18" y1="112" x2="282" y2="112" stroke="#475569"/>
              <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${r.map(d=>{const h=18+d.vol/l*264,u=112-Math.max(0,Math.min(14,d.ph))/14*96;return`${h.toFixed(1)},${u.toFixed(1)}`}).join(" ")}"/>
              <text x="22" y="24" fill="#94a3b8" font-size="10">pH 14</text>
              <text x="22" y="108" fill="#94a3b8" font-size="10">pH 0 • V=${l.toFixed(1)}mL</text>
            </svg>
          </div>`}i.innerHTML=`
        <div class="detail-rxn-list">
          <b>INSTRUMENT / APPARATUS TELEMETRY:</b><br/><br/>
          ${(e.getDetails?e.getDetails():e.name).replace(/\n/g,"<br/>")}
        </div>
        ${a}
      `}}toggleNotebook(e=null){const t=e!==null?e:!this.notebookOpen;this.notebookOpen=t,this.mapOpen=!1,this.mapEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.notebookEl.classList.remove("hidden"),this.hudEl.classList.remove("hidden")):(this.notebookEl.classList.add("hidden"),this.lock())}pinBookAndPlay(){if(!this.activeExperiment){this.notify("Select an experiment in the Lab Book first to pin it.","warn");return}document.getElementById("pinned-title").textContent=this.activeExperiment.title,document.getElementById("pinned-eq").textContent=this.activeExperiment.equation,this._renderPinnedChecklist(),this.pinnedEl.classList.remove("hidden"),this.toggleNotebook(!1)}_renderPinnedChecklist(){const e=document.getElementById("pinned-steps"),t=document.getElementById("pinned-prog-fill");if(!e||!this.activeExperiment)return;const n=this.activeExperiment.arSteps||[];if(t&&n.length>0&&(t.style.width=`${Math.min(100,Math.round(this.activeStepIdx/n.length*100))}%`),n.length===0){e.textContent=this.activeExperiment.steps;return}e.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":`${o+1}.`;return`<div class="pinned-step-row ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join("")}teleportNearTarget(e){if(!(e!=null&&e.mesh))return;const t=new E;e.mesh.getWorldPosition(t);const n=[[t.x,t.z+1.05],[t.x,t.z-1.05],[t.x+1.05,t.z],[t.x-1.05,t.z],[t.x+.85,t.z+.85],[t.x-.85,t.z+.85]];let i=t.x,o=t.z+1.1;for(const[r,l]of n)if(!this._collides(r,l)){i=r,o=l;break}const a=Math.atan2(i-t.x,o-t.z);this.camera.position.set(i,1.66,o),this.velocity.set(0,0,0),this.yaw=a,this.targetYaw=a,this.pitch=-.22,this.targetPitch=-.22,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.updateZoneLabel(),qe.playScanLock(),this.notify(`Moved to ${e.name}.`)}toggleMap(e=null){const t=e!==null?e:!this.mapOpen;this.mapOpen=t,this.notebookOpen=!1,this.notebookEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.mapEl.classList.remove("hidden"),this.hudEl.classList.add("hidden")):(this.mapEl.classList.add("hidden"),this.lock())}wearSmartGlasses(e){var t;e&&(e.mesh.visible=!1),this.glassesOwned=!0,this.visorOn=!0,this.visorEl.classList.remove("hidden"),(t=this.visorBtn)==null||t.classList.add("active"),this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget(),this.notify("Northwind AI Smart Glasses equipped! Radar & 3D AR Navigation online.")}toggleSmartGlasses(){var e;this.glassesOwned=!0,this.visorOn=!this.visorOn,this.visorEl.classList.toggle("hidden",!this.visorOn),(e=this.visorBtn)==null||e.classList.toggle("active",this.visorOn),this.visorOn&&(this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget()),qe.playBeep(this.visorOn?1480:740)}_playVisorBoot(){const e=document.getElementById("ar-boot-seq");qe.playVisorBoot(),e&&(e.classList.remove("hidden"),clearTimeout(this._bootSeqTimer),this._bootSeqTimer=setTimeout(()=>e.classList.add("hidden"),650))}setGpsWaypoint(e){this.manualGpsTarget=e,this.activeExperiment=null,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.toggleMap(!1),this.notify(`Smart Glasses GPS locked onto: ${e.name}`)}startGuidedExperiment(e){this.manualGpsTarget=null,this.activeExperiment=e,this.activeStepIdx=0,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.notify(`Smart Glasses Tracking: ${e.title}`)}_renderArSteps(){const e=document.getElementById("ar-exp-name"),t=document.getElementById("ar-step-list");if(this.manualGpsTarget){e.textContent=`GPS: ${this.manualGpsTarget.name}`,t.innerHTML=`<div class="ar-step current"><span>▸</span><span>Follow the Blue AR Marker &amp; Radar vector to ${this.manualGpsTarget.name}.</span></div>`;return}if(!this.activeExperiment){e.textContent="FREE EXPLORATION",t.innerHTML='<div class="ar-step">Choose a protocol in Lab Book [L] or lock a target in GPS [M].</div>';return}e.textContent=this.activeExperiment.title;const n=this.activeExperiment.arSteps||[];t.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":"○";return`<div class="ar-step ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join(""),this._renderPinnedChecklist()}_describeLocation(e){if(!(e!=null&&e.mesh))return"Lab";const t=e.mesh.position;return t.z<-7.5?t.x>2?"Fume Hoods":"Analytical Bench":t.z>2.5?"Salt & Organic Island":t.x<-8?"Prep Bench":t.x>8?"Wet Sink Bench":"Central Island"}_findNearestEntity(e){let t=null,n=1/0;for(const i of this.entities)if(!(!i.mesh||!i.mesh.visible||i===this.heldItem)&&e(i)){const o=this.camera.position.distanceTo(i.mesh.position);o<n&&(n=o,t=i)}return t}_resolveArTarget(){var i,o,a;if(this.manualGpsTarget){this.arTargetEntity=this.manualGpsTarget,this.arContextHint=`Walk to ${this.manualGpsTarget.name} & press [E]`,this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=this.manualGpsTarget.badge||"GPS");return}if(!this.activeExperiment||!this.activeExperiment.arSteps){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Open Lab Book [L] or GPS [M] to set a Smart Glasses target.",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="IDLE");return}const e=this.activeExperiment.arSteps[this.activeStepIdx];if(!e){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Protocol Complete! Record notes in Lab Journal [L].",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="DONE");return}let t=null,n=e.text;e.targetReagent?((i=this.heldItem)==null?void 0:i.type)==="bottle"&&this.heldItem.reagentId===e.targetReagent?(t=this._findNearestEntity(r=>r.type==="vessel"),n=`Aim at this vessel & press [F] to dispense ${this.heldItem.reagent.formula}`):(t=this._findNearestEntity(r=>r.type==="bottle"&&r.reagentId===e.targetReagent),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text):e.targetEquip?(t=this._findNearestEntity(r=>r.equipKind===e.targetEquip),((o=this.heldItem)==null?void 0:o.type)==="vessel"&&t&&!((a=t.slot)!=null&&a.occupant)?n=`Place vessel onto ${t.name} (${this._describeLocation(t)}) [E]`:t&&(n=`Use ${t.name} (${this._describeLocation(t)}) [E / F] or [X] Go`)):e.targetKind&&(t=this._findNearestEntity(r=>r.type===e.targetKind),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text),this.arTargetEntity=t,this.arContextHint=n,this.arContextEl&&(this.arContextEl.textContent=n),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=t?t.badge||"LOCK":"SCAN")}checkArProgress({reagentId:e=null,equipKind:t=null,kind:n=null}){var a;if(this.manualGpsTarget&&this.aimedEntity===this.manualGpsTarget){this.manualGpsTarget=null,this._renderArSteps(),this._resolveArTarget();return}if(!((a=this.activeExperiment)!=null&&a.arSteps))return;const i=this.activeExperiment.arSteps[this.activeStepIdx];if(!i)return;(i.targetReagent&&e===i.targetReagent||i.targetEquip&&t===i.targetEquip||i.targetKind&&n===i.targetKind)&&(this.activeStepIdx++,qe.playBeep(1640),this.activeStepIdx>=this.activeExperiment.arSteps.length&&(this.xp+=35,localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`,"ach")),this._renderArSteps()),this._resolveArTarget()}teleportTo(e,t,n=0){this.camera.position.set(e,1.66,t),this.velocity.set(0,0,0),this.yaw=n,this.targetYaw=n,this.pitch=-.14,this.targetPitch=-.14,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.toggleMap(!1),this.updateZoneLabel()}notify(e,t="info"){(t==="rxn"||t==="warn")&&(this.lastReactionSummary=e);const n=document.getElementById("reaction-feed");if(!n)return;const i=document.createElement("div");for(i.className=`reaction-toast ${t}`,i.textContent=e,n.prepend(i);n.children.length>4;)n.removeChild(n.lastChild);setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.4s",setTimeout(()=>i.remove(),400)},5200)}pickUp(e){this.heldItem||(e.placedSlot&&(e.placedSlot.occupant=null,e.placedSlot=null),e.mesh.rotation.set(0,0,0),e.contactShadow&&(e.contactShadow.visible=!1),this.heldItem=e,qe.playGlassClink(1.1),this.updateHeldHud(),this.checkArProgress({kind:e.type}),this._resolveArTarget())}placeHeldInSlot(e){if(!this.heldItem||e.occupant)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=e,e.occupant=t,t.mesh.position.copy(e.worldPos),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),qe.playGlassClink(.92),this.updateHeldHud(),this.notify(`Placed ${t.name} onto ${e.owner.name}.`),this.checkArProgress({equipKind:e.owner.equipKind}),this._resolveArTarget()}placeHeldAt(e){if(!this.heldItem)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=null,t.mesh.position.copy(e),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),t.capMesh&&t.capMesh.position.set(0,t.capHomeY,0),qe.playGlassClink(.95),this.updateHeldHud(),this._resolveArTarget()}handleInteract(){const e=this.aimedEntity;if(e){if(e.type==="smartglasses"){e.interact(this);return}if(e.type==="equipment"||e.type==="fumehood"||e.type==="faucet"){e.interact(this),this.updateHeldHud(),this.checkArProgress({equipKind:e.equipKind});return}if(e.type==="vessel"||e.type==="bottle"||e.type==="flameloop"||e.type==="thermocouple"){if(!this.heldItem){this.pickUp(e);return}if(this.aimedSurface&&this.aimedPoint){this.placeHeldAt(this.aimedPoint);return}}}this.heldItem&&this.aimedSurface&&this.aimedPoint&&this.placeHeldAt(this.aimedPoint)}handlePour(){const e=this.aimedEntity;if(!this.heldItem){(e==null?void 0:e.equipKind)==="burette"&&e.dripPrecision&&e.dripPrecision(this);return}if(this.heldItem.type==="thermocouple"){if((e==null?void 0:e.type)==="vessel"){this.heldItem.measureVessel(e,this),this.pourTilt=.65;return}this.notify("Aim at a beaker, flask, or test tube & press [F] to measure temperature!","warn");return}if(this.heldItem.type==="flameloop"){if((e==null?void 0:e.type)==="bottle"){const t=e.reagent;this.heldItem.dippedSalt=t.formula,this.heldItem.dippedColor=t.flameColor||3718648,qe.playGlassClink(1.4),this.notify(`Coated Pt loop with ${t.formula}.`),this.updateHeldHud(),this.checkArProgress({reagentId:t.id});return}if((e==null?void 0:e.type)==="vessel"){const t=e.mixture.getFlameColorHex();this.heldItem.dippedSalt=e.name,this.heldItem.dippedColor=t||3718648,qe.playGlassClink(1.3),this.notify(`Dipped Pt loop into ${e.name}.`),this.updateHeldHud();return}if((e==null?void 0:e.equipKind)==="bunsen"){if(!e.isLit){this.notify("Ignite the Bunsen Burner [E] before testing the loop!","warn");return}if(!this.heldItem.dippedSalt){this.notify("Dip the loop into a salt bottle or solution first!","warn");return}e.loopFlameColor=this.heldItem.dippedColor||3718648,e.loopFlameTimer=2.8,qe.playIgnite(),this.unlockAchievement("flame_spec"),this.checkArProgress({equipKind:"bunsen"});const t=new E;e.mesh.getWorldPosition(t),this.triggerCutscene(t,`FLAME EMISSION TEST // ${this.heldItem.dippedSalt}`,1.25,38),this.notify(`Flame Emission (${this.heldItem.dippedSalt}): Atomic spectrum visible!`);return}return}if(!e||e.type!=="vessel"||e===this.heldItem){this.notify("Aim at a beaker, flask, crucible, cylinder, or test tube.","warn");return}if(this.heldItem.type==="bottle"){const t=this.heldItem.reagent,n=t.state==="solid"?Math.min(6,Math.max(.5,this.pourVolume*.15)):t.bottleType==="dropper"?Math.min(2.5,Math.max(.25,this.pourVolume*.12)):this.pourVolume,i=e.mixture.addReagent(t.id,n,22,this.onReaction);if(i>0){e.updateVisuals(),this.pourTilt=1,this.triggerPourStream(e,t.color),t.state==="solid"?qe.playGlassClink(1.4):qe.playPour();const o=t.state==="solid"?`${i.toFixed(1)} g`:t.bottleType==="dropper"?`${Math.max(1,Math.round(i*10))} drops (${i.toFixed(2)} mL)`:`${i.toFixed(1)} mL`;this.notify(`Dispensed ${o} ${t.formula} → ${e.name}`),this.checkArProgress({reagentId:t.id})}else this.notify(`${e.name} is full!`,"warn");return}if(this.heldItem.type==="vessel"){const t=this.heldItem.mixture.pourInto(e.mixture,this.pourVolume,this.onReaction);t>0?(this.heldItem.updateVisuals(),e.updateVisuals(),this.pourTilt=1,this.triggerPourStream(e,this.heldItem.mixture.color.getHex()),qe.playPour(),this.updateHeldHud(),this.notify(`Poured ${t.toFixed(1)} mL → ${e.name}`)):this.notify("Nothing to pour or target vessel is full.","warn")}}handleSwirl(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(this.swirlAnim=1,e.stirRpmReceived=650,e.mixture.evaluateReactions(this.onReaction),e.mixture.recomputeVisuals(),e.updateVisuals(),qe.playPour(),this.notify(`Swirled ${e.name} to mix contents.`))}triggerPourStream(e,t){this.pourTargetVessel=e,this.pourSplashColor=t,this.pourSplashAccum=.08,this.pourStreamMat.color.setHex(t),this.pourStream.visible=!0,this.pourTimer=.42,this._updatePourArcGeometry()}_updatePourArcGeometry(){var c;if(!this.heldItem||!this.pourTargetVessel)return;const e=this.pourTargetVessel.mesh.getWorldPosition(this._tmpVec),t=this.heldItem.mesh.getWorldPosition(this._tmpVec2),n=e.y+(((c=this.pourTargetVessel.spec)==null?void 0:c.h)||.14)*.88,i=new E(t.x,t.y+.08,t.z),o=new E(e.x,n,e.z),a=i.clone().lerp(o,.45);a.y+=.04;const r=new Wl(i,a,o),l=this.pourStream.geometry;this.pourStream.geometry=new Yi(r,12,.0052,7,!1),l.dispose()}handleRinse(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(e.mixture.clear(),e.updateVisuals(),qe.playPour(),this.updateHeldHud(),this.notify(`Emptied & rinsed ${e.name} clean.`))}handleDropOrReset(){var e;if(((e=this.aimedEntity)==null?void 0:e.equipKind)==="burette"&&!this.heldItem){this.aimedEntity.remainingMl=50,this.notify("Refilled Titration Burette to 50.0 mL.");return}if(this.heldItem)if(this.aimedSurface&&this.aimedPoint)this.placeHeldAt(this.aimedPoint);else{const t=new E(0,0,-.7).applyEuler(new Un(0,this.yaw,0)),n=this.camera.position.clone().add(t),i=this.placeSurfaces.find(o=>n.x>=o.minX&&n.x<=o.maxX&&n.z>=o.minZ&&n.z<=o.maxZ);n.y=i?i.y:0,this.placeHeldAt(n)}}updateHeldHud(){if(!this.heldItem){this.heldCard.classList.add("hidden");return}this.heldCard.classList.remove("hidden"),this.heldName.textContent=this.heldItem.name,this.heldItem.type==="vessel"?this.heldContents.textContent=this.heldItem.mixture.getSummaryLines().join(" • "):this.heldItem.type==="flameloop"?this.heldContents.textContent=this.heldItem.dippedSalt?`Coated: ${this.heldItem.dippedSalt}`:"Clean Platinum Loop":this.heldItem.type==="thermocouple"?this.heldContents.textContent=`Last Probe: ${this.heldItem.lastTemp.toFixed(1)} °C ([F] Measure Vessel)`:this.heldContents.textContent=`${this.heldItem.reagent.formula} (${this.heldItem.reagent.molarity} M)`}_collides(e,t){if(e<-12.5||e>12.5||t<-9.5||t>9.5)return!0;for(const i of this.colliders)if(e+.34>i.minX&&e-.34<i.maxX&&t+.34>i.minZ&&t-.34<i.maxZ)return!0;return!1}updateZoneLabel(){const e=this.camera.position;let t="SYNTHESIS ISLAND";e.z<-5&&e.x>2?t="WALK-IN FUME HOODS":e.z<-5?t="ANALYTICAL SUITE":e.z>2.4?t="ORGANIC & SALT ISLAND":e.x>7.5?t="WET SINK STATION":e.x<-7.5&&(t="GLASSWARE VAULT"),this.zoneEl.textContent=t}_findAimedEntity(){this.raycaster.setFromCamera(new B(0,0),this.camera);const e=[];for(const a of this.entities)a!==this.heldItem&&a.mesh&&a.mesh.visible&&e.push(a.mesh);const t=this.raycaster.intersectObjects(e,!0);for(const a of t){let r=a.object;for(;r&&!r.userData.entity;)r=r.parent;if(r!=null&&r.userData.entity&&r.userData.entity!==this.heldItem)return r.userData.entity}const n=new E(0,0,-1).applyQuaternion(this.camera.quaternion);let i=null,o=.9991;for(const a of this.entities){if(a===this.heldItem||!a.mesh||!a.mesh.visible||a.type==="fumehood"||a.type==="faucet")continue;const r=this._tmpVec;a.mesh.getWorldPosition(r),r.y+=.06;const l=r.sub(this.camera.position),c=l.length();if(c>3.1||c<.25)continue;const d=l.divideScalar(c).dot(n);d>o&&(o=d,i=a)}return i}_updateSmartGlassesProjection(){var h,u;if(!this.visorOn||!this.arTargetEntity||!this.arTargetEntity.mesh.visible){(h=this.worldMarkerEl)==null||h.classList.add("hidden"),(u=this.edgeArrowEl)==null||u.classList.add("hidden"),this.arBeacon.visible=!1,this.arBeaconRing.visible=!1;return}const e=this._tmpVec;this.arTargetEntity.mesh.getWorldPosition(e);const t=this.camera.position.distanceTo(e);this.arBeacon.visible=!0,this.arBeacon.position.set(e.x,e.y+.3,e.z),this.arBeaconRing.visible=!0,this.arBeaconRing.position.set(e.x,e.y+.012,e.z);const n=e.clone();n.y+=.14,n.project(this.camera);const i=window.innerWidth,o=window.innerHeight,a=n.z<1,r=(n.x*.5+.5)*i,l=(-n.y*.5+.5)*o,c=a&&r>=60&&r<=i-60&&l>=60&&l<=o-60,d=this.arTargetEntity.badge||this.arTargetEntity.name;if(c)this.worldMarkerEl.classList.remove("hidden"),this.edgeArrowEl.classList.add("hidden"),this.worldMarkerEl.style.left=`${r}px`,this.worldMarkerEl.style.top=`${l}px`,this.markerNameEl.textContent=d,this.markerDistEl.textContent=`${t.toFixed(1)}m`,this.markerHintEl.textContent=this.arContextHint||"[E] Interact";else{this.worldMarkerEl.classList.add("hidden"),this.edgeArrowEl.classList.remove("hidden");let f=r,x=l;a||(f=i-r,x=o-70);const v=72;f=Math.max(v,Math.min(i-v,f)),x=Math.max(v+20,Math.min(o-v,x)),this.edgeArrowEl.style.left=`${f}px`,this.edgeArrowEl.style.top=`${x}px`;let p="▲";f<=v+2?p="◀":f>=i-v-2?p="▶":x>=o-v-2&&(p="▼"),this.edgeGlyphEl.textContent=p,this.edgeLabelEl.textContent=`${d} • ${t.toFixed(1)}m`}}_drawRadar(){const e=this.radarCtx;if(!e||!this.visorOn)return;const t=this.radarCanvas.width,n=this.radarCanvas.height,i=h=>(h+13)/26*t,o=h=>(h+10)/20*n;e.fillStyle="#040d1a",e.fillRect(0,0,t,n),e.strokeStyle="rgba(56, 189, 248, 0.1)",e.lineWidth=1;for(let h=0;h<t;h+=26)e.beginPath(),e.moveTo(h,0),e.lineTo(h,n),e.stroke();for(let h=0;h<n;h+=26)e.beginPath(),e.moveTo(0,h),e.lineTo(t,h),e.stroke();for(const h of this.benchRects){const u=i(h.x-h.w/2),f=o(h.z-h.d/2),x=h.w/26*t,v=h.d/20*n;e.fillStyle=h.kind==="hood"?"rgba(239, 68, 68, 0.22)":"rgba(56, 189, 248, 0.16)",e.fillRect(u,f,x,v),e.strokeStyle=h.kind==="hood"?"rgba(239, 68, 68, 0.65)":"rgba(56, 189, 248, 0.42)",e.strokeRect(u,f,x,v)}const a=i(this.camera.position.x),r=o(this.camera.position.z);if(this.arTargetEntity&&this.arTargetEntity.mesh.visible){this.arTargetEntity.mesh.getWorldPosition(this._tmpVec2);const h=i(this._tmpVec2.x),u=o(this._tmpVec2.z);e.setLineDash([4,3]),e.strokeStyle="#38bdf8",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,r),e.lineTo(h,u),e.stroke(),e.setLineDash([]),e.fillStyle="#38bdf8",e.beginPath(),e.arc(h,u,4.5,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.2,e.stroke()}const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),d=Math.atan2(c,l);e.fillStyle="rgba(56, 189, 248, 0.22)",e.beginPath(),e.moveTo(a,r),e.arc(a,r,24,d-.5,d+.5),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(a,r,3.5,0,Math.PI*2),e.fill()}update(e,t){var r,l,c,d,h,u,f,x,v;if(this._fpsFrames++,this._fpsTimer+=e,this._fpsTimer>=.5&&(this.fpsHudEl&&(this.fpsHudEl.textContent=`${Math.round(this._fpsFrames/this._fpsTimer)} FPS`),this._fpsFrames=0,this._fpsTimer=0),this.cutscene.active){this.cutscene.timer-=e;const p=Math.max(0,this.cutscene.duration-this.cutscene.timer),m=this.cutscene.orbitBaseAngle+p*.24,g=this.cutscene.targetPos;this.cutscene.camPos.set(g.x+Math.sin(m)*this.cutscene.orbitRad,this.cutscene.orbitHeight,g.z+Math.cos(m)*this.cutscene.orbitRad);const y=g.x-this.cutscene.camPos.x,_=g.z-this.cutscene.camPos.z,A=g.y+.08-this.cutscene.camPos.y;this.cutscene.yaw=Math.atan2(-y,-_),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(A,Math.max(.01,Math.hypot(y,_)))));const T=1-Math.exp(-13.5*e);this.camera.position.lerp(this.cutscene.camPos,T);let R=this.cutscene.yaw-this.yaw;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;this.yaw+=R*T,this.pitch+=(this.cutscene.pitch-this.pitch)*T,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.cutscene.timer<=0&&this.endCutscene(!1)}else if(this.cutscene.returning){this.cutscene.timer-=e;const p=1-Math.exp(-10*e);this.camera.position.lerp(this.cutscene.savedPos,p),this.yaw+=(this.cutscene.savedYaw-this.yaw)*p,this.pitch+=(this.cutscene.savedPitch-this.pitch)*p,this.targetYaw=this.yaw,this.targetPitch=this.pitch,(this.cutscene.timer<=0||this.camera.position.distanceTo(this.cutscene.savedPos)<.015)&&(this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden"))}else{const p=1-Math.exp(-30*e);this.yaw+=(this.targetYaw-this.yaw)*p,this.pitch+=(this.targetPitch-this.pitch)*p}const n=this.vfxSystem?this.vfxSystem.shakeIntensity:0,i=n>0?(Math.random()-.5)*n:0,o=n>0?(Math.random()-.5)*n:0;this.camera.rotation.y=this.yaw+i,this.camera.rotation.x=this.pitch+o;const a=this.cutscene.active?this.cutscene.fov:this.keys.has("KeyC")&&this.isLocked?this.zoomFov:64;if(Math.abs(this.camera.fov-a)>.08&&(this.camera.fov+=(a-this.camera.fov)*(1-Math.exp(-12*e)),this.camera.updateProjectionMatrix()),!this.cutscene.active&&!this.cutscene.returning){const p=this._tmpFwd.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),m=this._tmpRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this._tmpIn.set(0,0,0);this.isLocked&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&g.add(p),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&g.sub(p),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&g.add(m),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&g.sub(m));const y=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6:3.3,_=1-Math.exp(-16*e);if(g.lengthSq()>0)g.normalize().multiplyScalar(y),this.velocity.x+=(g.x-this.velocity.x)*_,this.velocity.z+=(g.z-this.velocity.z)*_,this.walkPhase+=e*(y*2.2);else{const A=Math.exp(-14*e);this.velocity.x*=A,this.velocity.z*=A}if(this.velocity.lengthSq()>4e-4){const A=this.camera.position.x+this.velocity.x*e,T=this.camera.position.z+this.velocity.z*e;this._collides(A,this.camera.position.z)?this.velocity.x=0:this.camera.position.x=A,this._collides(this.camera.position.x,T)?this.velocity.z=0:this.camera.position.z=T,this.camera.position.y=1.66+Math.sin(this.walkPhase)*.009*Math.min(1,this.velocity.length()/3),this.updateZoneLabel()}else this.camera.position.y+=(1.66-this.camera.position.y)*Math.min(1,e*8)}if(this.heldItem){this.pourTilt=Math.max(0,this.pourTilt-e*2.4),this.swirlAnim=Math.max(0,this.swirlAnim-e*2);const p=this.swirlAnim>0?Math.cos(t*22)*.03*this.swirlAnim:0,m=this.swirlAnim>0?Math.sin(t*22)*.03*this.swirlAnim:0,g=Math.sin(this.pourTilt*Math.PI)*.14,y=new E(.26-g*.65+p,-.22+g*.55,-.48-g*1.15+m);y.applyQuaternion(this.camera.quaternion);const _=this.camera.position.clone().add(y);if(this.heldItem.mesh.position.lerp(_,Math.min(1,e*26)),this.heldItem.mesh.quaternion.copy(this.camera.quaternion),this.heldItem.mesh.rotateZ(this.pourTilt*.92),this.heldItem.mesh.rotateX(-this.pourTilt*.48),this.gloveGroup.visible=!0,this.gloveGroup.position.copy(this.heldItem.mesh.position),this.gloveGroup.quaternion.copy(this.heldItem.mesh.quaternion),this.heldItem.type==="vessel"&&(this.heldItem.moveTiltX=-this.velocity.z*.028,this.heldItem.moveTiltZ=this.velocity.x*.028),this.heldItem.type==="bottle"&&this.heldItem.capMesh){const A=this.pourTilt>.05?.032:0;this.heldItem.capMesh.position.y=this.heldItem.capHomeY+A,this.heldItem.capMesh.position.x=A*.8}}else this.gloveGroup.visible=!1;if(this.pourTimer>0){if(this.pourTimer-=e,this._updatePourArcGeometry(),this.pourSplashAccum+=e,this.vfxSystem&&this.pourTargetVessel&&this.pourSplashAccum>=.085){this.pourSplashAccum=0;const p=this._tmpVec;this.pourTargetVessel.mesh.getWorldPosition(p),p.y+=(((r=this.pourTargetVessel.spec)==null?void 0:r.h)||.14)*.45,this.vfxSystem.trigger("splash",p,this.pourSplashColor,4)}this.pourTimer<=0&&(this.pourStream.visible=!1,this.pourTargetVessel=null)}if(this.aimedEntity=this._findAimedEntity(),this.aimedEntity&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle"||this.aimedEntity.type==="flameloop"||this.aimedEntity.type==="thermocouple"||this.aimedEntity.type==="smartglasses")){const p=new E;this.aimedEntity.mesh.getWorldPosition(p),this.aimHalo.position.set(p.x,p.y+.004,p.z),this.aimHalo.visible=!0}else this.aimHalo.visible=!1;if(this.aimedSurface=null,this.aimedPoint=null,this.placeRing.visible=!1,this.heldItem){const p=this.raycaster.ray.origin,m=this.raycaster.ray.direction;if(m.y<-.05)for(const g of this.placeSurfaces){const y=(g.y-p.y)/m.y;if(y>.3&&y<3){const _=p.x+m.x*y,A=p.z+m.z*y;_>=g.minX&&_<=g.maxX&&A>=g.minZ&&A<=g.maxZ&&(!this.aimedPoint||y<p.distanceTo(this.aimedPoint))&&(this.aimedSurface=g,this.aimedPoint=new E(_,g.y,A))}}this.aimedPoint&&(!this.aimedEntity||this.aimedEntity.type==="fumehood")&&(this.placeRing.position.set(this.aimedPoint.x,this.aimedPoint.y+.004,this.aimedPoint.z),this.placeRing.visible=!0)}if(this._updateSmartGlassesProjection(),this.arBeacon.visible){this.arBeacon.rotation.y+=e*2.4;const p=1+Math.sin(t*4.5)*.22;this.arBeaconRing.scale.setScalar(p)}if(this.visorOn&&this.arBearingEl){const p=Math.round((-this.yaw*180/Math.PI%360+360)%360);if(this.arBearingEl.textContent=`${String(p).padStart(3,"0")}°`,this.arCompassDirEl){const m=["N","NE","E","SE","S","SW","W","NW"];this.arCompassDirEl.textContent=m[Math.round(p/45)%8]}}if(this._radarTimer+=e,this._radarTimer>=.066&&(this._radarTimer=0,this._drawRadar()),this._hudTimer+=e,this._hudTimer>=.1){if(this._hudTimer=0,this.visorOn&&((l=this.heldItem)==null?void 0:l.type)==="bottle"&&((c=this.aimedEntity)==null?void 0:c.type)==="vessel"){const p=this.aimedEntity.mixture.predictMix(this.heldItem.reagentId);p?(this.arPredictEl.classList.remove("hidden"),this.arPredictEl.textContent=`PREDICTED: ${p}`):this.arPredictEl.classList.add("hidden")}else(d=this.arPredictEl)==null||d.classList.add("hidden");if(this.aimedEntity){if(this.visorOn&&this._lastScanEnt!==this.aimedEntity&&(this._lastScanEnt=this.aimedEntity,qe.playScanLock()),this.visorOn&&this.arLookBar&&(this.arLookBar.classList.remove("hidden"),this.arLookName.textContent=`SCAN: ${this.aimedEntity.name}`),this.visorOn&&this.arTeleEl&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle")){this.arTeleEl.classList.remove("hidden");const y=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.pH:this.aimedEntity.reagent.pH,_=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.temperature:22,A=this.aimedEntity.type==="bottle"?`NFPA ${this.aimedEntity.reagent.hazard}`:`${this.aimedEntity.mixture.totalVolumeMl.toFixed(0)} mL`;this.arTelePhEl.textContent=`pH ${y.toFixed(2)}`,this.arTeleTempEl.textContent=`${_.toFixed(1)} °C`,this.arTeleHazEl.textContent=A,this.arPhFillEl.style.left=`${Math.max(4,Math.min(96,y/14*100))}%`}else(h=this.arTeleEl)==null||h.classList.add("hidden");if(this.visorOn&&this.arLastRxnEl){const y=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.lastEquation:"";y?(this.arLastRxnEl.classList.remove("hidden"),this.arLastRxnEl.textContent=`EQ: ${y}`):this.arLastRxnEl.classList.add("hidden")}this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const p=this.aimedEntity.getDetails?this.aimedEntity.getDetails():"",m=this.aimedEntity.getActions?this.aimedEntity.getActions(this):[],g=`${this.aimedEntity.name}|${p}|${m.join(",")}`;g!==this._lastInspectKey&&(this._lastInspectKey=g,this.inspectName.textContent=this.aimedEntity.name,this.inspectBadge.textContent=this.aimedEntity.badge||"LAB",this.inspectDetails.innerText=p,this.inspectActions.innerHTML=m.map(y=>`<span class="action-pill">${y}</span>`).join(""))}else if(this.aimedPoint&&this.heldItem){this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const p=`surf|${this.aimedSurface.name}|${this.heldItem.name}`;p!==this._lastInspectKey&&(this._lastInspectKey=p,this.inspectName.textContent=this.aimedSurface.name,this.inspectBadge.textContent="WORKSURFACE",this.inspectDetails.innerText=`Place ${this.heldItem.name} on benchtop`,this.inspectActions.innerHTML='<span class="action-pill">[E] Place Here</span>')}else this._lastScanEnt=null,(u=this.arLookBar)==null||u.classList.add("hidden"),(f=this.arTeleEl)==null||f.classList.add("hidden"),(x=this.arLastRxnEl)==null||x.classList.add("hidden"),this._lastInspectKey="",this.crosshairEl.classList.remove("active"),this.inspectCard.classList.add("hidden");((v=this.heldItem)==null?void 0:v.type)==="vessel"&&this.updateHeldHud()}}}const qd=document.getElementById("lab-canvas"),zt=new Zg({canvas:qd,antialias:!0,powerPreference:"high-performance"});zt.setSize(window.innerWidth,window.innerHeight);zt.setPixelRatio(Math.min(window.devicePixelRatio,1.35));zt.shadowMap.enabled=!0;zt.shadowMap.type=Al;zt.toneMapping=Rl;zt.toneMappingExposure=1.04;const nt=new Td,Ti=new xn(64,window.innerWidth/window.innerHeight,.05,65),$s=new kx(zt);$s.addPass(new zx(nt,Ti));const Zl=new Bs(new B(window.innerWidth,window.innerHeight),.22,.28,1.24);$s.addPass(Zl);$s.addPass(new Wx);let ma=!0;const jl=Wd(new E(1.38,.933,-.35),3),Ql=Wd(new E(2.45,.933,3.92),2);nt.add(jl);nt.add(Ql);const Us=rv(nt,zt),Mo=new pv(nt),ht=[...Us.interactables,jl.userData.rackEntity,Ql.userData.rackEntity],Bt=[...Us.interactables],Cn=[],bi=[];let zi=100,_e=null;const Ro=(s,e="rxn",t=null,n="")=>{var o,a,r,l;if(Us.updateWallBoard(n||s,s),bi.unshift({time:new Date().toLocaleTimeString(),text:n||s}),bi.length>20&&bi.pop(),(e==="warn"||s.includes("NO₂")||s.includes("H₂S")||s.includes("THERMITE")||s.includes("BLACK POWDER"))&&_e){const c=Us.isAnyHoodActive(),d=_e.camera.position.z<-6.2,h=document.getElementById("hud-safety"),u=document.getElementById("hazard-vignette");c&&d?(zi=Math.min(100,zi+5),h&&(h.textContent=`SAFE: ${zi}%`,h.style.color="#34d399")):c||(zi=Math.max(20,zi-10),h&&(h.textContent=`SAFE: ${zi}%`,h.style.color="#f87171"),u&&(u.classList.remove("hidden"),setTimeout(()=>u.classList.add("hidden"),1800)),_e.notify("SAFETY ALERT: Hazardous fumes detected! Switch ON Fume Hood Exhaust Fan [E]!","warn"))}if(t==="energetic_blast"||t==="thermite_forge"?qe.playExplosion(1):e==="warn"&&qe.playFizz(),e==="warn"||t==="energetic_blast"){const c=((o=_e==null?void 0:_e.aimedEntity)==null?void 0:o.type)==="vessel"?_e.aimedEntity:Cn.find(d=>d.mixture.flashTimer>.1);if(c!=null&&c.mesh){const d=c.mesh.position.clone();Mo.trigger("spill",d,c.mixture.flashColor||3718648,1)}}if(_e&&(_e.notify(s,e),t&&_e.unlockAchievement(t),t||e==="warn")){const c=new E,d=((a=_e.aimedEntity)==null?void 0:a.type)==="vessel"?_e.aimedEntity:(l=(r=_e.aimedEntity)==null?void 0:r.slot)!=null&&l.occupant?_e.aimedEntity.slot.occupant:Cn.find(h=>h.mixture.flashTimer>.2)||_e.heldItem;if(d!=null&&d.mesh){d.mesh.getWorldPosition(c);const h=t==="thermite_forge"||t==="energetic_blast"?2.85:2.1;_e.triggerCutscene(c,n||s,h,38)}}},ec=zd(new E(-2.6,.933,.58));nt.add(ec.entity.mesh);ht.push(ec.entity);Bt.push(ec.entity);const tc=Gd(new E(-1.55,.933,.58));nt.add(tc.entity.mesh);ht.push(tc.entity);Bt.push(tc.entity);const nc=Vd(new E(-.55,.933,.58),"NaOH",Ro);nt.add(nc.entity.mesh);ht.push(nc.entity);Bt.push(nc.entity);const ic=Vd(new E(.45,.933,.58),"KMnO4",Ro);nt.add(ic.entity.mesh);ht.push(ic.entity);Bt.push(ic.entity);const $d=bv(new E(0,.933,.68));nt.add($d.mesh);ht.push($d);const Kd=gv(new E(-3.05,.933,.58));nt.add(Kd.mesh);ht.push(Kd);const Xd=Lv(new E(-2.15,.933,.35));nt.add(Xd.mesh);ht.push(Xd);const Yd=Tv(new E(2.95,.933,-.35));nt.add(Yd.mesh);ht.push(Yd);const Dv=[["beaker250",new E(-2.05,.933,.64),"250 mL Synthesis Beaker A"],["beaker250",new E(-1.05,.933,.64),"250 mL Synthesis Beaker B"],["beaker500",new E(1.15,.933,.6),"500 mL Reaction Beaker"],["flask250",new E(1.65,.933,.6),"250 mL Titration Flask A"],["flask250",new E(2.1,.933,.6),"250 mL Titration Flask B"],["volumetric250",new E(2.55,.933,.6),"250 mL Volumetric Flask"],["cylinder100",new E(3,.933,.6),"100 mL Graduated Cylinder"],["testtube",new E(1.31,.945,-.35),"Test Tube 1"],["testtube",new E(1.38,.945,-.35),"Test Tube 2"],["testtube",new E(1.45,.945,-.35),"Test Tube 3"]];for(const[s,e,t]of Dv){const n=qs(s,e,t);nt.add(n.mesh),ht.push(n),Bt.push(n),Cn.push(n)}const Ai=qs("beaker250",new E(-1.55,.933,-.35),"DI Water Supply Beaker");Ai.mixture.addReagent("H2O",140);Ai.updateVisuals();nt.add(Ai.mesh);ht.push(Ai);Bt.push(Ai);Cn.push(Ai);const sc=zd(new E(-2.6,.933,3.92));nt.add(sc.entity.mesh);ht.push(sc.entity);Bt.push(sc.entity);const oc=Gd(new E(-1.55,.933,3.92));nt.add(oc.entity.mesh);ht.push(oc.entity);Bt.push(oc.entity);const ac=Mv(new E(-.55,.933,3.92));nt.add(ac.entity.mesh);ht.push(ac.entity);Bt.push(ac.entity);const rc=Cv(new E(-3.3,.933,3.92));nt.add(rc.entity.mesh);ht.push(rc.entity);Bt.push(rc.entity);const Ra=Iv(new E(-2.7,.933,4.92),Ro);Ra.entity.mesh.rotation.y=Math.PI;nt.add(Ra.entity.mesh);ht.push(Ra.entity);Bt.push(Ra.entity);const Fv=[["beaker250",new E(.35,.933,3.92),"Salt Analysis Beaker 1"],["beaker250",new E(.85,.933,3.92),"Salt Analysis Beaker 2"],["roundbottom500",new E(1.38,.933,3.92),"500 mL Round-Bottom Flask"],["crucible",new E(1.92,.933,3.92),"Porcelain Crucible A"],["testtube",new E(2.41,.945,3.92),"Salt Test Tube A"],["testtube",new E(2.49,.945,3.92),"Salt Test Tube B"],["flask250",new E(2.95,.933,3.92),"Organic Reaction Flask"]];for(const[s,e,t]of Fv){const n=qs(s,e,t);nt.add(n.mesh),ht.push(n),Bt.push(n),Cn.push(n)}for(const s of[jl.userData.rackEntity,Ql.userData.rackEntity])for(const e of s.slots){const t=Cn.find(n=>n.kind==="testtube"&&n.mesh.position.distanceTo(e.worldPos)<.05);t&&(e.occupant=t,t.placedSlot=e)}const lc=[],cc=[],hc=[];for(const s of Object.values(ct))s.shelf==="island"?lc.push(s.id):s.shelf==="hood"?hc.push(s.id):cc.push(s.id);const bl=Math.max(1,Math.ceil(lc.length/2)),Ih=bl>1?Math.min(.62,6/(bl-1)):0;lc.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((bl-1)*Ih)/2+n*Ih,o=t===0?.01:.19,a=Jl(s,new E(i,1.455,o));nt.add(a.mesh),ht.push(a)});const wl=Math.max(1,Math.ceil(cc.length/2)),Lh=wl>1?Math.min(.41,6.15/(wl-1)):0;cc.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((wl-1)*Lh)/2+n*Lh,o=t===0?4.3:4.5,a=Jl(s,new E(i,1.455,o));a.mesh.rotation.y=Math.PI,nt.add(a.mesh),ht.push(a)});const dc=xv(new E(-7.4,.933,-9.3));nt.add(dc.entity.mesh);ht.push(dc.entity);Bt.push(dc.entity);const Jd=Rv(new E(-8.32,.933,-9.35));nt.add(Jd.mesh);ht.push(Jd);const uc=Av(new E(-12.35,.933,3.45));uc.mesh.rotation.y=Math.PI/2;nt.add(uc.mesh);ht.push(uc);const fc=Pv(new E(12.35,.933,-2.5));fc.mesh.rotation.y=-Math.PI/2;nt.add(fc.mesh);ht.push(fc);const Pa=Ov(new E(12.35,.933,1.4));Pa.mesh.rotation.y=-Math.PI/2;nt.add(Pa.mesh);ht.push(Pa);Bt.push(Pa);const pc=vv(new E(-6.1,.933,-9.3));nt.add(pc.entity.mesh);ht.push(pc.entity);Bt.push(pc.entity);const mc=yv(new E(-4.5,.933,-9.3));nt.add(mc.entity.mesh);ht.push(mc.entity);Bt.push(mc.entity);const gc=_v(new E(-2.75,.933,-9.3));nt.add(gc.entity.mesh);ht.push(gc.entity);Bt.push(gc.entity);const xc=Sv(new E(-1.1,.933,-9.3));nt.add(xc.entity.mesh);ht.push(xc.entity);Bt.push(xc.entity);const vc=wv(new E(.2,.933,-9.3));nt.add(vc.entity.mesh);ht.push(vc.entity);Bt.push(vc.entity);let $i=Sa[0];const un=qs("beaker250",new E(1.15,.933,-9.3),"Mystery JEE Sample [?]");nt.add(un.mesh);ht.push(un);Bt.push(un);Cn.push(un);function El(s){$i=Sa[Math.floor(Math.random()*Sa.length)],un.mixture.clear(),un.mixture.addReagent($i.reagentId,80),un.mixture.mysteryTag=$i.id,un.updateVisuals(),s.notify(`${$i.label} dispensed into Mystery Beaker! Test it and answer in Lab Book [L].`,"rxn")}const Zd=Ev(new E(1.5,.933,-9.3),El);nt.add(Zd.mesh);ht.push(Zd);const Hv=[["flask250",new E(2.95,.955,-9.15),"Hood A Reaction Flask"],["beaker500",new E(3.55,.955,-9.15),"Hood A 500 mL Beaker"],["crucible",new E(6.25,.955,-9.15),"Hood B Thermite Crucible"],["beaker500",new E(6.85,.955,-9.15),"Hood B Heavy Beaker"],["crucible",new E(9.55,.955,-9.15),"Hood C Containment Crucible"],["beaker500",new E(10.15,.955,-9.15),"Hood C Containment Beaker"]];for(const[s,e,t]of Hv){const n=qs(s,e,t);nt.add(n.mesh),ht.push(n),Bt.push(n),Cn.push(n)}const Bv=[3.6,6.9,10.2],Nh=Math.ceil(hc.length/3);hc.forEach((s,e)=>{const t=Math.min(2,Math.floor(e/Nh)),n=e-t*Nh,i=Math.floor(n/4),o=n%4,a=Bv[t]-.54+o*.36,r=i===0?-9.62:-9.42,l=Jl(s,new E(a,.955,r));nt.add(l.mesh),ht.push(l)});const Uv=[["beaker250",new E(-12.3,.933,-4),"Reserve 250 mL Beaker"],["beaker500",new E(-12.3,.933,-3.1),"Reserve 500 mL Beaker"],["flask250",new E(-12.3,.933,-2.2),"Reserve Erlenmeyer Flask"],["volumetric250",new E(-12.3,.933,-1.3),"Reserve Volumetric Flask"],["roundbottom500",new E(-12.3,.933,-.4),"Reserve Round-Bottom Flask"],["crucible",new E(-12.3,.933,.5),"Reserve Porcelain Crucible"],["cylinder100",new E(-12.3,.933,1.4),"Reserve 100 mL Cylinder"],["testtube",new E(-12.3,.933,2.3),"Reserve Test Tube"]];for(const[s,e,t]of Uv){const n=qs(s,e,t);nt.add(n.mesh),ht.push(n),Bt.push(n),Cn.push(n)}_e=new Nv(Ti,nt,qd,Us,ht,Ro);_e.vfxSystem=Mo;const yc=document.getElementById("notebook-tabs"),Si=document.getElementById("book-left-content"),ys=document.getElementById("book-right-content"),_s=document.getElementById("book-left-folio"),Ss=document.getElementById("book-right-folio");let Gn=0,Mn=So[0].items[0],Er="",Cr="",Ms=_a[0],Bi=JSON.parse(localStorage.getItem("alchemia_journal")||"[]"),bn=!1,ra=0;function wn(){var a,r;if(yc.querySelectorAll(".nb-tab").forEach(l=>{l.classList.toggle("active",l.dataset.tab===String(Gn))}),Gn==="catalog"){_s.textContent=`REACTION ENCYCLOPEDIA (${_a.length} REACTIONS)`,Ss.textContent="REACTION MECHANISM & NOTES",Si.innerHTML=`<input id="cat-search" class="book-search" placeholder="Filter reactions (e.g. Fe3+, Tollens, Thermite, CrO5, AgNO3)..." value="${Cr.replace(/"/g,"&quot;")}" />`;const l=document.createElement("div"),c=Cr.trim().toLowerCase(),d=_a.filter(h=>!c||`${h.cat} ${h.name} ${h.eq} ${h.note}`.toLowerCase().includes(c));for(const h of d){const u=document.createElement("div");u.className=`book-item ${h===Ms?"selected":""}`,u.innerHTML=`<div class="book-item-title">${h.name}</div><div class="book-item-eq">${h.eq}</div>`,u.addEventListener("click",()=>{Ms=h,wn()}),l.appendChild(u)}Si.appendChild(l),document.getElementById("cat-search").addEventListener("input",h=>{Cr=h.target.value,wn();const u=document.getElementById("cat-search");u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))}),ys.innerHTML=`
      <div class="proto-title">${Ms.name}</div>
      <div class="proto-eq">${Ms.eq}</div>
      <div class="proto-desc"><b>Category:</b> ${Ms.cat}<br/><br/><b>Mechanism &amp; Lab Note:</b><br/>${Ms.note}</div>
    `;return}if(Gn==="mystery"){_s.textContent=bn?"JEE PRACTICAL EXAM MODE (TIMED)":"JEE UNKNOWN SALT CHALLENGE",Ss.textContent="SUBMIT IDENTIFICATION & VIVA";const l=bn?Math.floor((Date.now()-ra)/1e3):0;Si.innerHTML=`
      <div class="proto-title">${bn?`Timed Practical Exam (${l}s elapsed)`:"Unknown Sample Analyzer"}</div>
      <div class="proto-desc">
        Walk to the <b>JEE Unknown Salt Generator [?]</b> in the Analytical Suite (or dispense right here) to fill the Mystery Beaker with an unlabeled salt.<br/><br/>
        Use reagents (KSCN, BaCl₂, AgNO₃, NH₄OH, KI, HCl), the <b>pH Meter</b>, and the <b>Platinum Flame Test Loop</b> to identify both Cation and Anion!
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="btn-dispense-mystery" class="btn-ar-guide">Dispense Mystery Salt [?]</button>
        <button id="btn-toggle-exam" class="j-btn">${bn?"Switch to Practice Hints":"Start Timed Exam Mode (No Hints)"}</button>
      </div>
    `,document.getElementById("btn-dispense-mystery").addEventListener("click",()=>{El(_e),bn&&(ra=Date.now()),wn()}),document.getElementById("btn-toggle-exam").addEventListener("click",()=>{bn=!bn,ra=Date.now(),bn&&!un.mixture.mysteryTag&&El(_e),wn()});const c=[["Why add dilute HCl/Fe²⁺ + H₂SO₄ in Brown Ring Test?","Reduces NO₃⁻ to NO forming [Fe(H₂O)₅(NO)]²⁺",!0],["Why must Na/K + H₂O run inside an active Fume Hood?","Generates explosive H₂↑ gas and caustic alkali mist",!0]],d=c[$i.id.length%c.length];ys.innerHTML=`
      <div class="proto-title">${un.mixture.mysteryTag?$i.label:"No Active Sample Yet"}</div>
      <div class="proto-eq">${un.mixture.mysteryTag?bn?"EXAM MODE: Hints Locked! Test physically with reagents.":`Hint: ${$i.hint}`:'Click "Dispense Mystery Salt" on the left page to begin!'}</div>
      <div class="proto-desc">1. Select the matching Salt Identity:</div>
      <div class="quiz-grid" id="quiz-grid"></div>
      <div class="calc-card" style="margin-top:12px;">
        <div class="calc-title">CBSE / JEE Viva Oral Check (+25 Bonus XP)</div>
        <div style="font-size:12px;color:#27272a;margin-bottom:6px;"><b>Q:</b> ${d[0]}</div>
        <button id="btn-viva-ans" class="j-btn primary">${d[1]}</button>
      </div>
    `,(a=document.getElementById("btn-viva-ans"))==null||a.addEventListener("click",()=>{_e.xp+=25,localStorage.setItem("alchemia_xp",String(_e.xp)),_e._updateRankHud(),_e.notify("Viva Check Passed (+25 XP)!","ach")});const h=document.getElementById("quiz-grid");Sa.forEach(u=>{const f=document.createElement("button");f.className="quiz-btn",f.textContent=`${ct[u.reagentId].formula} (${u.cation} / ${u.anion})`,f.addEventListener("click",()=>{if(!un.mixture.mysteryTag){_e.notify("Dispense a Mystery Salt first!","warn");return}if(u.id===un.mixture.mysteryTag){const x=bn?Math.max(1,Math.floor((Date.now()-ra)/1e3)):0,v=bn?80:45;un.mixture.mysteryTag=null,_e.unlockAchievement("mystery_solver"),_e.xp+=v,localStorage.setItem("alchemia_xp",String(_e.xp)),_e._updateRankHud(),_e.notify(bn?`EXAM PASSED (Grade A+ in ${x}s): Identified ${ct[u.reagentId].name} (+${v} XP)!`:`CORRECT! Identified ${ct[u.reagentId].name} (+45 XP)!`,"ach"),wn()}else _e.notify(`Not ${ct[u.reagentId].formula} — run another confirmatory test!`,"warn")}),h.appendChild(f)});return}if(Gn==="journal"){_s.textContent="SAVED LAB LOGS",Ss.textContent="PERSONAL RESEARCH JOURNAL",Si.innerHTML=Bi.length===0?'<div class="proto-desc">No saved observations yet. Write your titration volumes, flame colors, or reaction logs on the right page!</div>':Bi.map(l=>`<div class="journal-entry"><div class="journal-date">${l.date}</div><div class="journal-text">${l.text.replace(/</g,"&lt;")}</div></div>`).join(""),ys.innerHTML=`
      <div class="proto-title">Record Lab Observation</div>
      <textarea id="journal-input" class="journal-area" placeholder="Record molarities, observed colors, precipitates, temperature changes, or JEE test confirmations..."></textarea>
      <div class="journal-btns">
        <button id="btn-insert-rxn" class="j-btn">Insert Last Reaction</button>
        <button id="btn-save-journal" class="j-btn primary">Save Entry (+XP)</button>
        <button id="btn-export-report" class="j-btn">Export Report (.md)</button>
      </div>
      ${bi.length?`<div class="calc-card" style="margin-top:12px;"><div class="calc-title">Auto-Captured Session Reactions (Click Save to record)</div><div style="font-family:var(--mono);font-size:11px;color:#3f3f46;line-height:1.5;">${bi.slice(0,6).map(l=>`• [${l.time}] ${l.text.replace(/</g,"&lt;")}`).join("<br/>")}</div></div>`:""}
    `,(r=document.getElementById("btn-export-report"))==null||r.addEventListener("click",()=>{var h;const l=["# Alchemia Laboratory Report",`**Researcher Rank:** ${((h=document.getElementById("hud-rank"))==null?void 0:h.textContent)||"Chem"} | **XP:** ${_e.xp} | **Safety Score:** ${zi}%`,"",`## Auto-Captured Reactions (${bi.length})`,...bi.length?bi.map(u=>`- [${u.time}] ${u.text}`):["- None yet"],"",`## Saved Lab Journal Notes (${Bi.length})`,...Bi.length?Bi.map(u=>`### ${u.date}
${u.text}
`):["No manual notes recorded."]].join(`
`),c=new Blob([l],{type:"text/markdown;charset=utf-8"}),d=document.createElement("a");d.href=URL.createObjectURL(c),d.download=`Alchemia_Lab_Report_${new Date().toISOString().slice(0,10)}.md`,d.click(),URL.revokeObjectURL(d.href),_e.notify("Exported Markdown Lab Report (.md)!","ach")}),document.getElementById("btn-insert-rxn").addEventListener("click",()=>{const l=document.getElementById("journal-input");_e.lastReactionSummary?l.value=(l.value?l.value+`
`:"")+`[Observed] ${_e.lastReactionSummary}`:_e.notify("Perform a reaction first to insert its live data.","warn")}),document.getElementById("btn-save-journal").addEventListener("click",()=>{const c=document.getElementById("journal-input").value.trim();c&&(Bi.unshift({date:new Date().toLocaleString(),text:c}),localStorage.setItem("alchemia_journal",JSON.stringify(Bi.slice(0,40))),_e.unlockAchievement("journal_author"),wn())});return}if(Gn==="ach"){_s.textContent="MILESTONES & BADGES",Ss.textContent="CAREER PROFILE",Si.innerHTML=Ml.map(l=>{const c=_e.unlockedAch.has(l.id);return`
        <div class="ach-card ${c?"unlocked":""}">
          <div class="ach-title"><span>${c?"★ ":"☆ "}${l.title}</span><span class="ach-xp">+${l.xp} XP</span></div>
          <div class="ach-desc">${l.desc}</div>
        </div>
      `}).join(""),ys.innerHTML=`
      <div class="proto-title">Researcher Profile</div>
      <div class="proto-eq">Rank: ${document.getElementById("hud-rank").textContent}  |  Total XP: ${_e.xp}</div>
      <div class="proto-desc">
        Unlocked Milestones: <b>${_e.unlockedAch.size} / ${Ml.length}</b><br/><br/>
        Complete JEE qualitative salt tests, +1/+2 volumetric titrations, organic tests, Mystery Salt challenges, and high-energy demonstrations to earn XP!
      </div>
    `;return}if(Gn==="calc"){_s.textContent="STOICHIOMETRY & TITRATION SOLVER",Ss.textContent="pH / pOH & INDICATOR LAB CALCULATOR",Si.innerHTML=`
      <div class="calc-card">
        <div class="calc-title">Titration &amp; Dilution Equation (M₁V₁ = M₂V₂)</div>
        <div class="calc-grid">
          <div class="calc-field"><label>M₁ (mol/L)</label><input id="c-m1" type="number" step="0.1" value="3.0" /></div>
          <div class="calc-field"><label>V₁ (mL)</label><input id="c-v1" type="number" step="1" value="25" /></div>
          <div class="calc-field"><label>M₂ (mol/L)</label><input id="c-m2" type="number" step="0.1" value="2.0" /></div>
        </div>
        <div id="calc-dil-out" class="calc-out">V₂ Needed = 37.50 mL | Moles n = 0.0750 mol</div>
      </div>
      <div class="calc-card">
        <div class="calc-title">Solute Mass Solver (m = M × V(L) × Molar Mass)</div>
        <div class="calc-grid">
          <div class="calc-field"><label>Molarity (M)</label><input id="c-sm" type="number" step="0.1" value="0.5" /></div>
          <div class="calc-field"><label>Volume (mL)</label><input id="c-sv" type="number" step="5" value="250" /></div>
          <div class="calc-field"><label>MM (g/mol)</label><input id="c-smm" type="number" step="0.5" value="158.0" /></div>
        </div>
        <div id="calc-mass-out" class="calc-out">Weigh 19.750 g solid solute cleanly on the Analytical Balance</div>
      </div>
    `,ys.innerHTML=`
      <div class="calc-card">
        <div class="calc-title">Logarithmic pH / pOH / [H⁺] &amp; Indicator Predictor</div>
        <div class="calc-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
          <div class="calc-field"><label>Solution pH (0–14)</label><input id="c-ph" type="number" step="0.2" min="0" max="14" value="2.4" /></div>
          <div class="calc-field"><label>Temperature (°C)</label><input id="c-temp" type="number" step="1" value="25" /></div>
        </div>
        <div id="calc-ph-out" class="calc-out"></div>
      </div>
      <div class="calc-card">
        <div class="calc-title">Quick JEE Volumetric Reference Constants</div>
        <div style="font-family:var(--mono);font-size:11.5px;color:#27272a;line-height:1.65;">
          • R = 8.314 J·mol⁻¹·K⁻¹ = 0.0821 L·atm·mol⁻¹·K⁻¹<br/>
          • Kw (25 °C) = 1.0 × 10⁻¹⁴ → pH + pOH = 14.00<br/>
          • Phenolphthalein End-Point: pH 8.2 (Clear) → 10.0 (Magenta)<br/>
          • Methyl Orange Transition: pH 3.1 (Red) → 4.4 (Yellow)<br/>
          • Faraday Constant F = 96,485 C·mol⁻¹
        </div>
      </div>
    `;const l=()=>{const c=parseFloat(document.getElementById("c-m1").value)||0,d=parseFloat(document.getElementById("c-v1").value)||0,h=parseFloat(document.getElementById("c-m2").value)||1e-4,u=c*d/1e3,f=c*d/h;document.getElementById("calc-dil-out").textContent=`V₂ Needed = ${f.toFixed(2)} mL  |  Moles n = ${u.toFixed(4)} mol`;const x=parseFloat(document.getElementById("c-sm").value)||0,v=parseFloat(document.getElementById("c-sv").value)||0,p=parseFloat(document.getElementById("c-smm").value)||0,m=x*(v/1e3)*p;document.getElementById("calc-mass-out").textContent=`Weigh ${m.toFixed(3)} g solid solute on Analytical Balance`;const g=Math.max(0,Math.min(14,parseFloat(document.getElementById("c-ph").value)||0)),y=14-g,_=Math.pow(10,-g),A=g<3?"#ef4444":g<5.5?"#f97316":g<6.5?"#eab308":g<7.8?"#22c55e":g<10?"#06b6d4":"#7c3aed",T=g>=8.2?"Magenta Pink":"Colorless",R=g<3.2?"Crimson Red":g<4.5?"Orange":"Golden Yellow";document.getElementById("calc-ph-out").innerHTML=`pOH = ${y.toFixed(2)} | [H⁺] = ${_.toExponential(2)} M<br/><span class="ph-swatch" style="background:${A}"></span>Universal Ind | Phenolphthalein: <b>${T}</b> | Methyl Orange: <b>${R}</b>`};["c-m1","c-v1","c-m2","c-sm","c-sv","c-smm","c-ph","c-temp"].forEach(c=>{var d;(d=document.getElementById(c))==null||d.addEventListener("input",l)}),l();return}const s=So[Number(Gn)]||So[0];_s.textContent=`${s.category.toUpperCase()} (${s.items.length} PROTOCOLS)`,Ss.textContent="STEP-BY-STEP EXPERIMENT PROTOCOL";const e=Er.trim().toLowerCase(),t=s.items.filter(l=>!e||`${l.title} ${l.equation} ${l.steps}`.toLowerCase().includes(e));!t.includes(Mn)&&t.length>0&&(Mn=t[0]),Si.innerHTML=`<input id="proto-search" class="book-search" placeholder="Search experiments in ${s.category}..." value="${Er.replace(/"/g,"&quot;")}" />`;for(const l of t){const c=document.createElement("div");c.className=`book-item ${l===Mn?"selected":""}`,c.innerHTML=`<div class="book-item-title">${l.title}</div><div class="book-item-eq">${l.equation}</div>`,c.addEventListener("click",()=>{Mn=l,wn()}),Si.appendChild(c)}document.getElementById("proto-search").addEventListener("input",l=>{Er=l.target.value,wn();const c=document.getElementById("proto-search");c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))});const n={island:"Central Island",salt:"Salt Island",organic:"Salt/Organic Island",hood:"Fume Hood"},i=(Mn.arSteps||[]).map(l=>{if(l.targetReagent&&ct[l.targetReagent]){const c=ct[l.targetReagent];return`<span class="need-pill">${c.formula} <span>(${n[c.shelf]||"Lab"})</span></span>`}return l.targetEquip?`<span class="need-pill">${l.targetEquip.toUpperCase()} <span>(Apparatus)</span></span>`:l.targetKind?`<span class="need-pill">${l.targetKind.toUpperCase()}</span>`:""}).filter(Boolean).join(""),o=(Mn.arSteps||[]).map((l,c)=>`<div style="margin-bottom:5px;"><b>${c+1}.</b> ${l.text}</div>`).join("");ys.innerHTML=`
    <div class="proto-title">${Mn.title}</div>
    <div class="proto-eq">${Mn.equation}</div>
    ${i?`<div class="proto-needs">${i}</div>`:""}
    <div class="proto-desc">${o||Mn.steps}<br/><span style="color:#52525b;font-size:12px;">${Mn.steps}</span></div>
    <div class="proto-actions">
      <button id="btn-track-ar" class="btn-ar-guide">GUIDE ME WITH AI SMART GLASSES</button>
      <button id="btn-jump-ar" class="btn-ar-jump">TELEPORT TO FIRST REAGENT &amp; START</button>
    </div>
  `,document.getElementById("btn-track-ar").addEventListener("click",()=>{_e.startGuidedExperiment(Mn),_e.pinBookAndPlay()}),document.getElementById("btn-jump-ar").addEventListener("click",()=>{_e.startGuidedExperiment(Mn),_e.pinBookAndPlay(),_e.teleportNearTarget(_e.arTargetEntity)})}So.forEach((s,e)=>{const t=document.createElement("button");t.className=`nb-tab ${e===0?"active":""}`,t.dataset.tab=String(e),t.textContent=e===0?"JEE Salt":e===1?"+1 / +2":e===2?"Organic":"Energetic",t.addEventListener("click",()=>{Gn=e,wn()}),yc.appendChild(t)});[["catalog","All Reactions"],["calc","Chem Calc"],["mystery","Mystery [?]"],["journal","Journal"],["ach","Badges"]].forEach(([s,e])=>{const t=document.createElement("button");t.className="nb-tab",t.dataset.tab=s,t.textContent=e,t.addEventListener("click",()=>{Gn=s,wn()}),yc.appendChild(t)});_e.onAchievementChange=()=>{_e.notebookOpen&&Gn==="ach"&&wn()};wn();const kv=[{name:"Synthesis & Titration Island",x:0,z:2.25,yaw:0},{name:"Organic & JEE Salt Island",x:0,z:2.45,yaw:Math.PI},{name:"Analytical & Mystery Suite",x:-2,z:-7.2,yaw:0},{name:"Triple Walk-In Fume Hoods",x:6.8,z:-7.2,yaw:0},{name:"Prep & Glassware Vault",x:-10.2,z:-.5,yaw:Math.PI/2},{name:"Wet Sink & Safety Wash",x:10.2,z:-.5,yaw:-Math.PI/2}],zv=document.getElementById("zone-buttons");kv.forEach(s=>{const e=document.createElement("button");e.className="zone-btn",e.textContent=s.name,e.addEventListener("click",()=>_e.teleportTo(s.x,s.z,s.yaw)),zv.appendChild(e)});const Tr=document.getElementById("gps-search"),Dh=document.getElementById("gps-results"),Gv=ht.filter(s=>s.type==="bottle"||s.type==="equipment"||s.type==="fumehood"||s.type==="faucet"||s.type==="flameloop");function jd(s=""){const e=s.trim().toLowerCase(),t=Gv.filter(n=>{var o,a;return e?`${n.name} ${n.badge||""} ${((o=n.reagent)==null?void 0:o.formula)||""} ${((a=n.reagent)==null?void 0:a.kind)||""}`.toLowerCase().includes(e):!0}).slice(0,24);Dh.innerHTML="";for(const n of t){const i=document.createElement("button");i.className="gps-item",i.innerHTML=`<div class="gps-item-name">${n.name}</div><div class="gps-item-sub">${n.badge||n.type.toUpperCase()}</div>`,i.addEventListener("click",()=>_e.setGpsWaypoint(n)),Dh.appendChild(i)}}Tr==null||Tr.addEventListener("input",s=>jd(s.target.value));jd("");document.querySelectorAll(".q-btn").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".q-btn").forEach(t=>t.classList.remove("active")),s.classList.add("active");const e=s.dataset.q;e==="low"?(zt.shadowMap.enabled=!1,zt.setPixelRatio(1),ma=!1):e==="med"?(zt.shadowMap.enabled=!0,zt.setPixelRatio(Math.min(window.devicePixelRatio,1.15)),ma=!0):(zt.shadowMap.enabled=!0,zt.setPixelRatio(Math.min(window.devicePixelRatio,1.35)),ma=!0),zt.setSize(window.innerWidth,window.innerHeight),$s.setSize(window.innerWidth,window.innerHeight),Zl.setSize(window.innerWidth,window.innerHeight),_e.notify(`Graphics preset: ${e.toUpperCase()}`)})});let Cl="free";const Ma=So.flatMap(s=>s.items),Vv=[["qs-free","free"],["qs-thermite","thermite"],["qs-titration","hcl_naoh"],["qs-luminol","luminol_glow"]];Vv.forEach(([s,e])=>{const t=document.getElementById(s);t==null||t.addEventListener("click",()=>{document.querySelectorAll(".qs-btn").forEach(n=>n.classList.remove("active")),t.classList.add("active"),Cl=e})});document.getElementById("btn-enter-lab").addEventListener("click",()=>{if(Cl!=="free"){const s=Ma.find(e=>e.id===Cl);s&&(_e.startGuidedExperiment(s),_e.teleportNearTarget(_e.arTargetEntity))}_e.lock()});document.getElementById("btn-resume-lab").addEventListener("click",()=>_e.lock());document.getElementById("btn-reset-lab").addEventListener("click",()=>{for(const s of Cn)s.mixture.clear(),s.updateVisuals();Ai.mixture.addReagent("H2O",140),Ai.updateVisuals(),_e.notify("All glassware rinsed and reset to clean laboratory state."),_e.lock()});document.getElementById("btn-open-guide-start").addEventListener("click",()=>_e.toggleNotebook(!0));document.getElementById("btn-fullscreen").addEventListener("click",()=>{var s;return(s=window.alchemiaDesktop)==null?void 0:s.toggleFullscreen()});document.getElementById("btn-notebook-hud").addEventListener("click",()=>_e.toggleNotebook(!0));document.getElementById("btn-close-notebook").addEventListener("click",()=>_e.toggleNotebook(!1));document.getElementById("btn-pin-book").addEventListener("click",()=>_e.pinBookAndPlay());document.getElementById("btn-unpin-book").addEventListener("click",()=>document.getElementById("pinned-book").classList.add("hidden"));document.getElementById("btn-visor-hud").addEventListener("click",()=>_e.toggleSmartGlasses());var Bh;(Bh=document.getElementById("btn-cinema-hud"))==null||Bh.addEventListener("click",()=>{_e.cutscenesEnabled=!_e.cutscenesEnabled;const s=document.getElementById("btn-cinema-hud");s.textContent=_e.cutscenesEnabled?"CINEMA: ON":"CINEMA: OFF",s.classList.toggle("active",_e.cutscenesEnabled),_e.notify(_e.cutscenesEnabled?"Reaction Close-Up Cutscenes: ON":"Reaction Close-Up Cutscenes: OFF (Fast Lab Mode)")});var Uh;(Uh=document.getElementById("btn-audio-hud"))==null||Uh.addEventListener("click",()=>{const s=qe.toggleMute();document.getElementById("btn-audio-hud").textContent=s?"SOUND: OFF [K]":"SOUND: ON [K]"});document.getElementById("btn-map-hud").addEventListener("click",()=>_e.toggleMap(!0));document.getElementById("btn-close-map").addEventListener("click",()=>_e.toggleMap(!1));document.getElementById("btn-close-detail").addEventListener("click",()=>_e.toggleInspectDetail(!1));window.addEventListener("resize",()=>{Ti.aspect=window.innerWidth/window.innerHeight,Ti.updateProjectionMatrix(),zt.setSize(window.innerWidth,window.innerHeight),$s.setSize(window.innerWidth,window.innerHeight),Zl.setSize(window.innerWidth,window.innerHeight)});const Wv=document.getElementById("boot-bar-fill"),qv=document.getElementById("boot-status"),$v=document.getElementById("boot-loader"),Kv=document.getElementById("controls-panel");zt.compile(nt,Ti);let Fh=0;const Hh=[[35,"Compiling Sci-Fi Cleanroom PBR Textures, Borosilicate Glass & Volumetric VFX..."],[70,"Stocking 74 Reagents, Salts, Metals & Analytical Instruments..."],[100,"Calibrating Northwind AI Smart Glasses & Telemetry Wallboard..."]],Xv=setInterval(()=>{if(Fh<Hh.length){const[s,e]=Hh[Fh++];Wv.style.width=`${s}%`,qv.textContent=e}else clearInterval(Xv),$v.classList.add("hidden"),Kv.classList.remove("hidden"),localStorage.getItem("alchemia_onboarded")||Qd(0)},220),Ps=document.getElementById("onboarding-modal");let In=0,_c="fe_kscn";function Sc(){var e,t,n;for(let i=0;i<3;i++)(e=document.getElementById(`ob-step-${i}`))==null||e.classList.toggle("hidden",i!==In);document.querySelectorAll(".ob-dot").forEach(i=>{i.classList.toggle("active",Number(i.dataset.step)===In)}),(t=document.getElementById("btn-ob-back"))==null||t.classList.toggle("hidden",In===0),(n=document.getElementById("btn-ob-free"))==null||n.classList.toggle("hidden",In!==2);const s=document.getElementById("btn-ob-next");if(s&&(s.textContent=In===2?"START GUIDED EXPERIMENT →":"NEXT STEP →"),In===2){const i=Ma.find(a=>a.id===_c)||Ma[0],o=document.getElementById("ob-summary-box");o&&i&&(o.innerHTML=`<b>Selected Protocol:</b> ${i.title}<br/><span style="font-family:var(--mono);color:#38bdf8;">${i.equation}</span><br/><br/>${i.steps}`)}}function Qd(s=0){In=s,Sc(),Ps==null||Ps.classList.remove("hidden")}function Mc(s=!0){s&&localStorage.setItem("alchemia_onboarded","1"),Ps==null||Ps.classList.add("hidden")}document.querySelectorAll(".ob-track").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".ob-track").forEach(e=>e.classList.remove("active")),s.classList.add("active"),_c=s.dataset.exp||"fe_kscn"})});var kh;(kh=document.getElementById("btn-ob-back"))==null||kh.addEventListener("click",()=>{In=Math.max(0,In-1),Sc()});var zh;(zh=document.getElementById("btn-ob-skip"))==null||zh.addEventListener("click",()=>Mc(!0));var Gh;(Gh=document.getElementById("btn-ob-free"))==null||Gh.addEventListener("click",()=>{Mc(!0),_e.lock()});var Vh;(Vh=document.getElementById("btn-ob-next"))==null||Vh.addEventListener("click",()=>{if(In<2)In++,Sc();else{Mc(!0);const s=Ma.find(e=>e.id===_c);s&&(_e.startGuidedExperiment(s),_e.teleportNearTarget(_e.arTargetEntity)),_e.lock()}});var Wh;(Wh=document.getElementById("btn-replay-tour"))==null||Wh.addEventListener("click",()=>Qd(0));const bs=document.getElementById("update-text"),Os=document.getElementById("btn-update-action");let eu=!1;var la,qh;(qh=(la=window.alchemiaDesktop)==null?void 0:la.onUpdateStatus)==null||qh.call(la,s=>{!bs||!Os||(s.state==="checking"?bs.textContent=`Desktop v${s.version} • Checking GitHub Releases for updates...`:s.state==="available"?bs.textContent=`Downloading update v${s.nextVersion}...`:s.state==="progress"?bs.textContent=`Downloading update: ${s.percent||0}%`:s.state==="downloaded"?(eu=!0,bs.textContent=`Update v${s.nextVersion} ready to install!`,Os.textContent="Restart & Update",Os.classList.add("ready")):s.state==="latest"&&(bs.textContent=`Desktop v${s.version} • Up to date (Auto-Updater Ready)`))});Os==null||Os.addEventListener("click",()=>{var s,e,t,n;eu?(e=(s=window.alchemiaDesktop)==null?void 0:s.installUpdate)==null||e.call(s):(n=(t=window.alchemiaDesktop)==null?void 0:t.checkForUpdates)==null||n.call(t)});const Yv=new Hd;let Ar=0,Rr=0;function tu(){requestAnimationFrame(tu);const s=Math.min(.05,Yv.getDelta());Ar+=s,_e.update(s,Ar),Mo.update(s,Ti);for(const e of Bt)e.update&&e.update(s,Ar,Ro,Mo);if(Rr+=s,Rr>=.4){Rr=0;const e=Cn.some(t=>t.mixture.totalVolumeMl>2&&t.mixture.temperature>=92);qe.setHumLoop("boil",e,1850,"bandpass",.022)}ma?$s.render():zt.render(nt,Ti)}window.__alchemia={scene:nt,camera:Ti,renderer:zt,player:_e,vessels:Cn,entities:ht,vfxSystem:Mo,envData:Us};tu();
