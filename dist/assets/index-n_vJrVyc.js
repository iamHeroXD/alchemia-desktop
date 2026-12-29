(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uc="170",Tf=0,Mh=1,Af=2,nu=1,iu=2,vi=3,Zi=0,cn=1,Pt=2,bi=0,fs=1,Bn=2,bh=3,Ch=4,Rf=5,cs=100,Of=101,Pf=102,If=103,Nf=104,Lf=200,Hf=201,Df=202,Ff=203,ml=204,gl=205,Bf=206,Uf=207,kf=208,zf=209,Gf=210,Vf=211,Wf=212,qf=213,Kf=214,xl=0,vl=1,yl=2,Js=3,Sl=4,_l=5,Ml=6,bl=7,su=0,$f=1,Xf=2,$i=0,ou=1,au=2,ru=3,fc=4,Yf=5,lu=6,cu=7,hu=300,js=301,Qs=302,Cl=303,wl=304,Ya=306,kt=1e3,ds=1001,El=1002,En=1003,Zf=1004,sa=1005,ei=1006,pr=1007,us=1008,Ei=1009,du=1010,uu=1011,Bo=1012,pc=1013,ps=1014,ti=1015,Ci=1016,mc=1017,gc=1018,eo=1020,fu=35902,pu=1021,mu=1022,Xn=1023,gu=1024,xu=1025,Ws=1026,to=1027,xc=1028,vc=1029,vu=1030,yc=1031,Sc=1033,La=33776,Ha=33777,Da=33778,Fa=33779,Tl=35840,Al=35841,Rl=35842,Ol=35843,Pl=36196,Il=37492,Nl=37496,Ll=37808,Hl=37809,Dl=37810,Fl=37811,Bl=37812,Ul=37813,kl=37814,zl=37815,Gl=37816,Vl=37817,Wl=37818,ql=37819,Kl=37820,$l=37821,Ba=36492,Xl=36494,Yl=36495,yu=36283,Zl=36284,Jl=36285,jl=36286,Jf=3200,jf=3201,Su=0,Qf=1,qi="",_t="srgb",so="srgb-linear",Za="linear",wt="srgb",bs=7680,wh=519,ep=512,tp=513,np=514,_u=515,ip=516,sp=517,op=518,ap=519,Eh=35044,ks=35048,Th="300 es",Mi=2e3,ka=2001;class oo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mr=Math.PI/180,Ql=180/Math.PI;function ao(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function tn(s,e,t){return Math.max(e,Math.min(t,s))}function rp(s,e){return(s%e+e)%e}function gr(s,e,t){return(1-t)*s+t*e}function vo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class B{constructor(e=0,t=0){B.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*i+e.x,this.y=o*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,t,n,i,o,a,r,l,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c)}set(e,t,n,i,o,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=r,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],v=i[0],m=i[3],p=i[6],S=i[1],g=i[4],y=i[7],T=i[2],E=i[5],A=i[8];return o[0]=a*v+r*S+l*T,o[3]=a*m+r*g+l*E,o[6]=a*p+r*y+l*A,o[1]=c*v+h*S+d*T,o[4]=c*m+h*g+d*E,o[7]=c*p+h*y+d*A,o[2]=u*v+f*S+x*T,o[5]=u*m+f*g+x*E,o[8]=u*p+f*y+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-n*o*h+n*r*l+i*o*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=h*a-r*c,u=r*l-h*o,f=c*o-a*l,x=t*d+n*u+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(r*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*o-r*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+e,-i*c,i*l,-i*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(xr.makeScale(e,t)),this}rotate(e){return this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new at;function Mu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function za(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lp(){const s=za("canvas");return s.style.display="block",s}const Ah={};function Io(s){s in Ah||(Ah[s]=!0,console.warn(s))}function cp(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function hp(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dp(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rh=[.64,.33,.3,.6,.15,.06],Oh=[.2126,.7152,.0722],Ph=[.3127,.329],Ih=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[so]:{primaries:Rh,whitePoint:Ph,transfer:Za,toXYZ:Ih,fromXYZ:Nh,luminanceCoefficients:Oh,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:Rh,whitePoint:Ph,transfer:wt,toXYZ:Ih,fromXYZ:Nh,luminanceCoefficients:Oh,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});let Cs;class up{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=za("canvas")),Cs.width=e.width,Cs.height=e.height;const n=Cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=wi(o[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fp=0;class bu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(vr(i[a].image)):o.push(vr(i[a]))}else o=vr(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?up.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pp=0;class hn extends oo{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=ds,i=ds,o=ei,a=us,r=Xn,l=Ei,c=hn.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ao(),this.name="",this.source=new bu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case El:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case El:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=hu;hn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,n=0,i=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,y=(f+1)/2,T=(p+1)/2,E=(h+u)/4,A=(d+v)/4,P=(x+m)/4;return g>y&&g>T?g<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(g),i=E/n,o=A/n):y>T?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=E/i,o=P/i):T<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(T),n=A/o,i=P/o),this.set(n,i,o,t),this}let S=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mp extends oo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends mp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cu extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gp extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=o[a+0],f=o[a+1],x=o[a+2],v=o[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==x){let m=1-r;const p=l*u+c*f+h*x+d*v,S=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const T=Math.sqrt(g),E=Math.atan2(T,p*S);m=Math.sin(m*E)/T,r=Math.sin(r*E)/T}const y=r*S;if(l=l*m+u*y,c=c*m+f*y,h=h*m+x*y,d=d*m+v*y,m===1-r){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,o,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=o[a],u=o[a+1],f=o[a+2],x=o[a+3];return e[t]=r*x+h*d+l*f-c*u,e[t+1]=l*x+h*u+c*d-r*f,e[t+2]=c*x+h*f+r*u-l*d,e[t+3]=h*x-r*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),d=r(o/2),u=l(n/2),f=l(i/2),x=l(o/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(a-i)*f}else if(n>r&&n>d){const f=2*Math.sqrt(1+n-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(o+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-n-d);this._w=(o-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-r);this._w=(a-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*r+i*c-o*l,this._y=i*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*e._w+n*e._x+i*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(e=0,t=0,n=0){w.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*i-r*n),h=2*(r*t-o*i),d=2*(o*n-a*t);return this.x=t+l*c+a*d-r*h,this.y=n+l*h+r*c-o*d,this.z=i+l*d+o*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yr=new w,Lh=new Wo;class gs{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(o,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}const i=e.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),aa.subVectors(this.max,yo),ws.subVectors(e.a,yo),Es.subVectors(e.b,yo),Ts.subVectors(e.c,yo),Hi.subVectors(Es,ws),Di.subVectors(Ts,Es),ts.subVectors(ws,Ts);let t=[0,-Hi.z,Hi.y,0,-Di.z,Di.y,0,-ts.z,ts.y,Hi.z,0,-Hi.x,Di.z,0,-Di.x,ts.z,0,-ts.x,-Hi.y,Hi.x,0,-Di.y,Di.x,0,-ts.y,ts.x,0];return!Sr(t,ws,Es,Ts,aa)||(t=[1,0,0,0,1,0,0,0,1],!Sr(t,ws,Es,Ts,aa))?!1:(ra.crossVectors(Hi,Di),t=[ra.x,ra.y,ra.z],Sr(t,ws,Es,Ts,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new w,new w,new w,new w,new w,new w,new w,new w],Gn=new w,oa=new gs,ws=new w,Es=new w,Ts=new w,Hi=new w,Di=new w,ts=new w,yo=new w,aa=new w,ra=new w,ns=new w;function Sr(s,e,t,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){ns.fromArray(s,o);const r=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const xp=new gs,So=new w,_r=new w;class xs{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let i=0;for(let o=0,a=e.length;o<a;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(_r)),this.expandByPoint(So.copy(e.center).sub(_r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new w,Mr=new w,la=new w,Fi=new w,br=new w,ca=new w,Cr=new w;class _c{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mr.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Mr);const o=e.distanceTo(t)*.5,a=-this.direction.dot(la),r=Fi.dot(this.direction),l=-Fi.dot(la),c=Fi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,x;if(h>0)if(d=a*l-r,u=a*r-l,x=o*h,d>=0)if(u>=-x)if(u<=x){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*r)+u*(a*d+u+2*l)+c}else u=o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*o+r)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(a*o+r)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=a>0?-o:o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mr).addScaledVector(la,u),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);const n=di.dot(this.direction),i=di.dot(di)-n*n,o=e.radius*e.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),d>=0?(r=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(r=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,o){br.subVectors(t,e),ca.subVectors(n,e),Cr.crossVectors(br,ca);let a=this.direction.dot(Cr),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Fi.subVectors(this.origin,e);const l=r*this.direction.dot(ca.crossVectors(Fi,ca));if(l<0)return null;const c=r*this.direction.dot(br.cross(Fi));if(c<0||l+c>a)return null;const h=-r*Fi.dot(Cr);return h<0?null:this.at(h/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,m){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,m)}set(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/As.setFromMatrixColumn(e,0).length(),o=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const u=a*h,f=a*d,x=r*h,v=r*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=u-v*c,t[9]=-r*l,t[2]=v-u*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u+v*r,t[4]=x*r-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-r,t[2]=f*r-x,t[6]=v+u*r,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u-v*r,t[4]=-a*d,t[8]=x+f*r,t[1]=f+x*r,t[5]=a*h,t[9]=v-u*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,x=r*h,v=r*d;t[0]=l*h,t[4]=x*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-x,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*h,t[4]=v-u*d,t[8]=x*d+f,t[1]=d,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*d+x,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=r*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){const i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Bi.crossVectors(n,bn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Bi.crossVectors(n,bn)),Bi.normalize(),ha.crossVectors(bn,Bi),i[0]=Bi.x,i[4]=ha.x,i[8]=bn.x,i[1]=Bi.y,i[5]=ha.y,i[9]=bn.y,i[2]=Bi.z,i[6]=ha.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],v=n[6],m=n[10],p=n[14],S=n[3],g=n[7],y=n[11],T=n[15],E=i[0],A=i[4],P=i[8],_=i[12],M=i[1],O=i[5],H=i[9],L=i[13],k=i[2],V=i[6],W=i[10],te=i[14],z=i[3],he=i[7],Me=i[11],pe=i[15];return o[0]=a*E+r*M+l*k+c*z,o[4]=a*A+r*O+l*V+c*he,o[8]=a*P+r*H+l*W+c*Me,o[12]=a*_+r*L+l*te+c*pe,o[1]=h*E+d*M+u*k+f*z,o[5]=h*A+d*O+u*V+f*he,o[9]=h*P+d*H+u*W+f*Me,o[13]=h*_+d*L+u*te+f*pe,o[2]=x*E+v*M+m*k+p*z,o[6]=x*A+v*O+m*V+p*he,o[10]=x*P+v*H+m*W+p*Me,o[14]=x*_+v*L+m*te+p*pe,o[3]=S*E+g*M+y*k+T*z,o[7]=S*A+g*O+y*V+T*he,o[11]=S*P+g*H+y*W+T*Me,o[15]=S*_+g*L+y*te+T*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15];return x*(+o*l*d-i*c*d-o*r*u+n*c*u+i*r*f-n*l*f)+v*(+t*l*f-t*c*u+o*a*u-i*a*f+i*c*h-o*l*h)+m*(+t*c*d-t*r*f-o*a*d+n*a*f+o*r*h-n*c*h)+p*(-i*r*h-t*l*d+t*r*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],S=d*m*c-v*u*c+v*l*f-r*m*f-d*l*p+r*u*p,g=x*u*c-h*m*c-x*l*f+a*m*f+h*l*p-a*u*p,y=h*v*c-x*d*c+x*r*f-a*v*f-h*r*p+a*d*p,T=x*d*l-h*v*l-x*r*u+a*v*u+h*r*m-a*d*m,E=t*S+n*g+i*y+o*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=S*A,e[1]=(v*u*o-d*m*o-v*i*f+n*m*f+d*i*p-n*u*p)*A,e[2]=(r*m*o-v*l*o+v*i*c-n*m*c-r*i*p+n*l*p)*A,e[3]=(d*l*o-r*u*o-d*i*c+n*u*c+r*i*f-n*l*f)*A,e[4]=g*A,e[5]=(h*m*o-x*u*o+x*i*f-t*m*f-h*i*p+t*u*p)*A,e[6]=(x*l*o-a*m*o-x*i*c+t*m*c+a*i*p-t*l*p)*A,e[7]=(a*u*o-h*l*o+h*i*c-t*u*c-a*i*f+t*l*f)*A,e[8]=y*A,e[9]=(x*d*o-h*v*o-x*n*f+t*v*f+h*n*p-t*d*p)*A,e[10]=(a*v*o-x*r*o+x*n*c-t*v*c-a*n*p+t*r*p)*A,e[11]=(h*r*o-a*d*o-h*n*c+t*d*c+a*n*f-t*r*f)*A,e[12]=T*A,e[13]=(h*v*i-x*d*i+x*n*u-t*v*u-h*n*m+t*d*m)*A,e[14]=(x*r*i-a*v*i-x*n*l+t*v*l+a*n*m-t*r*m)*A,e[15]=(a*d*i-h*r*i+h*n*l-t*d*l-a*n*u+t*r*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,a=e.x,r=e.y,l=e.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,a){return this.set(1,n,o,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,h=a+a,d=r+r,u=o*c,f=o*h,x=o*d,v=a*h,m=a*d,p=r*d,S=l*c,g=l*h,y=l*d,T=n.x,E=n.y,A=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+y)*T,i[2]=(x-g)*T,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(u+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(x+g)*A,i[9]=(m-S)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let o=As.set(i[0],i[1],i[2]).length();const a=As.set(i[4],i[5],i[6]).length(),r=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],Vn.copy(this);const c=1/o,h=1/a,d=1/r;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=r,this}makePerspective(e,t,n,i,o,a,r=Mi){const l=this.elements,c=2*o/(t-e),h=2*o/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,x;if(r===Mi)f=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(r===ka)f=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,a,r=Mi){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-o),u=(t+e)*c,f=(n+i)*h;let x,v;if(r===Mi)x=(a+o)*d,v=-2*d;else if(r===ka)x=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const As=new w,Vn=new bt,vp=new w(0,0,0),yp=new w(1,1,1),Bi=new w,ha=new w,bn=new w,Hh=new bt,Dh=new Wo;class Un{constructor(e=0,t=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sp=0;const Fh=new w,Rs=new Wo,ui=new bt,da=new w,_o=new w,_p=new w,Mp=new Wo,Bh=new w(1,0,0),Uh=new w(0,1,0),kh=new w(0,0,1),zh={type:"added"},bp={type:"removed"},Os={type:"childadded",child:null},wr={type:"childremoved",child:null};class Wt extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new w,t=new Un,n=new Wo,i=new w(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new at}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(_o,da,this.up):ui.lookAt(da,_o,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(ui),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),wr.child=e,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));i.material=r}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Wt.DEFAULT_UP=new w(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new w,fi=new w,Er=new w,pi=new w,Ps=new w,Is=new w,Gh=new w,Tr=new w,Ar=new w,Rr=new w,Or=new Ot,Pr=new Ot,Ir=new Ot;class $n{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wn.subVectors(e,t),i.cross(Wn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){Wn.subVectors(i,t),fi.subVectors(n,t),Er.subVectors(e,t);const a=Wn.dot(Wn),r=Wn.dot(fi),l=Wn.dot(Er),c=fi.dot(fi),h=fi.dot(Er),d=a*c-r*r;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,x=(a*h-r*l)*u;return o.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,o,a,r,l){return this.getBarycoord(e,t,n,i,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(r,pi.z),l)}static getInterpolatedAttribute(e,t,n,i,o,a){return Or.setScalar(0),Pr.setScalar(0),Ir.setScalar(0),Or.fromBufferAttribute(e,t),Pr.fromBufferAttribute(e,n),Ir.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Or,o.x),a.addScaledVector(Pr,o.y),a.addScaledVector(Ir,o.z),a}static isFrontFacing(e,t,n,i){return Wn.subVectors(n,t),fi.subVectors(e,t),Wn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Wn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return $n.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let a,r;Ps.subVectors(i,n),Is.subVectors(o,n),Tr.subVectors(e,n);const l=Ps.dot(Tr),c=Is.dot(Tr);if(l<=0&&c<=0)return t.copy(n);Ar.subVectors(e,i);const h=Ps.dot(Ar),d=Is.dot(Ar);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ps,a);Rr.subVectors(e,o);const f=Ps.dot(Rr),x=Is.dot(Rr);if(x>=0&&f<=x)return t.copy(o);const v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return r=c/(c-x),t.copy(n).addScaledVector(Is,r);const m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return Gh.subVectors(o,i),r=(d-h)/(d-h+(f-x)),t.copy(i).addScaledVector(Gh,r);const p=1/(m+v+u);return a=v*p,r=u*p,t.copy(n).addScaledVector(Ps,a).addScaledVector(Is,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Nr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=rp(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=Nr(a,o,e+1/3),this.g=Nr(a,o,e),this.b=Nr(a,o,e-1/3)}return pt.toWorkingColorSpace(this,i),this}setStyle(e,t=_t){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){const n=wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return pt.fromWorkingColorSpace(rn.copy(this),e),Math.round(tn(rn.r*255,0,255))*65536+Math.round(tn(rn.g*255,0,255))*256+Math.round(tn(rn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(rn.copy(this),t);const n=rn.r,i=rn.g,o=rn.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const d=a-r;switch(c=h<=.5?d/(a+r):d/(2-a-r),a){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=_t){pt.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,i=rn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ua);const n=gr(Ui.h,ua.h,t),i=gr(Ui.s,ua.s,t),o=gr(Ui.l,ua.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Ne;Ne.NAMES=wu;let Cp=0;class ro extends oo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ao(),this.name="",this.blending=fs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(t){const o=i(e.textures),a=i(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends ro{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vt=new w,fa=new B;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),i=xn(i,this.array),o=xn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eh&&(e.usage=this.usage),e}}class Eu extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tu extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wp=0;const Ln=new bt,Lr=new Wt,Ns=new w,Cn=new gs,Mo=new gs,en=new w;class qt extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Tu:Eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new at().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Lr.lookAt(e),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,i=t.count;n<i;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];Mo.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(Cn.min,Mo.min),Cn.expandByPoint(en),en.addVectors(Cn.max,Mo.max),Cn.expandByPoint(en)):(Cn.expandByPoint(Mo.min),Cn.expandByPoint(Mo.max))}Cn.getCenter(n);let i=0;for(let o=0,a=e.count;o<a;o++)en.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(en));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)en.fromBufferAttribute(r,c),l&&(Ns.fromBufferAttribute(e,c),en.add(Ns)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let P=0;P<n.count;P++)r[P]=new w,l[P]=new w;const c=new w,h=new w,d=new w,u=new B,f=new B,x=new B,v=new w,m=new w;function p(P,_,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,M),u.fromBufferAttribute(o,P),f.fromBufferAttribute(o,_),x.fromBufferAttribute(o,M),h.sub(c),d.sub(c),f.sub(u),x.sub(u);const O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(O),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(O),r[P].add(v),r[_].add(v),r[M].add(v),l[P].add(m),l[_].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,_=S.length;P<_;++P){const M=S[P],O=M.start,H=M.count;for(let L=O,k=O+H;L<k;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const g=new w,y=new w,T=new w,E=new w;function A(P){T.fromBufferAttribute(i,P),E.copy(T);const _=r[P];g.copy(_),g.sub(T.multiplyScalar(T.dot(_))).normalize(),y.crossVectors(E,_);const O=y.dot(l[P])<0?-1:1;a.setXYZW(P,g.x,g.y,g.z,O)}for(let P=0,_=S.length;P<_;++P){const M=S[P],O=M.start,H=M.count;for(let L=O,k=O+H;L<k;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new w,o=new w,a=new w,r=new w,l=new w,c=new w,h=new w,d=new w;if(e)for(let u=0,f=e.count;u<f;u+=3){const x=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),r.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,x=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=e(l,n);t.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vh=new bt,is=new _c,pa=new xs,Wh=new w,ma=new w,ga=new w,xa=new w,Hr=new w,va=new w,qh=new w,ya=new w;class b extends Wt{constructor(e=new qt,t=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const r=this.morphTargetInfluences;if(o&&r){va.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=r[l],d=o[l];h!==0&&(Hr.fromBufferAttribute(d,e),a?va.addScaledVector(Hr,h):va.addScaledVector(Hr.sub(t),h))}t.add(va)}return t}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(o),is.copy(e.ray).recast(e.near),!(pa.containsPoint(is.origin)===!1&&(is.intersectSphere(pa,Wh)===null||is.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Vh.copy(o).invert(),is.copy(e.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const m=u[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),g=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,T=g;y<T;y+=3){const E=r.getX(y),A=r.getX(y+1),P=r.getX(y+2);i=Sa(this,p,e,n,c,h,d,E,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){const S=r.getX(m),g=r.getX(m+1),y=r.getX(m+2);i=Sa(this,a,e,n,c,h,d,S,g,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const m=u[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),g=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,T=g;y<T;y+=3){const E=y,A=y+1,P=y+2;i=Sa(this,p,e,n,c,h,d,E,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){const S=m,g=m+1,y=m+2;i=Sa(this,a,e,n,c,h,d,S,g,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Ep(s,e,t,n,i,o,a,r){let l;if(e.side===cn?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,e.side===Zi,r),l===null)return null;ya.copy(r),ya.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ya);return c<t.near||c>t.far?null:{distance:c,point:ya.clone(),object:s}}function Sa(s,e,t,n,i,o,a,r,l,c){s.getVertexPosition(r,ma),s.getVertexPosition(l,ga),s.getVertexPosition(c,xa);const h=Ep(s,e,t,n,ma,ga,xa,qh);if(h){const d=new w;$n.getBarycoord(qh,ma,ga,xa,d),i&&(h.uv=$n.getInterpolatedAttribute(i,r,l,c,d,new B)),o&&(h.uv1=$n.getInterpolatedAttribute(o,r,l,c,d,new B)),a&&(h.normal=$n.getInterpolatedAttribute(a,r,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new w,materialIndex:0};$n.getNormal(ma,ga,xa,u.normal),h.face=u,h.barycoord=d}return h}class ae extends qt{constructor(e=1,t=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,o,0),x("z","y","x",1,-1,n,t,-e,a,o,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,o,4),x("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function x(v,m,p,S,g,y,T,E,A,P,_){const M=y/A,O=T/P,H=y/2,L=T/2,k=E/2,V=A+1,W=P+1;let te=0,z=0;const he=new w;for(let Me=0;Me<W;Me++){const pe=Me*O-L;for(let ke=0;ke<V;ke++){const Ye=ke*M-H;he[v]=Ye*S,he[m]=pe*g,he[p]=k,c.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[p]=E>0?1:-1,h.push(he.x,he.y,he.z),d.push(ke/A),d.push(1-Me/P),te+=1}}for(let Me=0;Me<P;Me++)for(let pe=0;pe<A;pe++){const ke=u+pe+V*Me,Ye=u+pe+V*(Me+1),Y=u+(pe+1)+V*(Me+1),le=u+(pe+1)+V*Me;l.push(ke,Ye,le),l.push(Ye,Y,le),z+=6}r.addGroup(f,z,_),f+=z,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ae(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function no(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(s){const e={};for(let t=0;t<s.length;t++){const n=no(s[t]);for(const i in n)e[i]=n[i]}return e}function Tp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Au(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Uo={clone:no,merge:un};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends ro{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=Tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ru extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new w,Kh=new B,$h=new B;class wn extends Ru{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ql*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,$h),t.subVectors($h,Kh)}setViewOffset(e,t,n,i,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Hs=1;class Op extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new wn(Ls,Hs,e,t);i.layers=this.layers,this.add(i);const o=new wn(Ls,Hs,e,t);o.layers=this.layers,this.add(o);const a=new wn(Ls,Hs,e,t);a.layers=this.layers,this.add(a);const r=new wn(Ls,Hs,e,t);r.layers=this.layers,this.add(r);const l=new wn(Ls,Hs,e,t);l.layers=this.layers,this.add(l);const c=new wn(Ls,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,a,r,l]=t;for(const c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Ou extends hn{constructor(e,t,n,i,o,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,n,i,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pp extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ou(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),o=new Zt({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:bi});o.uniforms.tEquirect.value=t;const a=new b(i,o),r=t.minFilter;return t.minFilter===us&&(t.minFilter=ei),new Op(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(o)}}const Dr=new w,Ip=new w,Np=new at;class rs{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Dr.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Dr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Np.getNormalMatrix(e),i=this.coplanarPoint(Dr).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new xs,_a=new w;class bc{constructor(e=new rs,t=new rs,n=new rs,i=new rs,o=new rs,a=new rs){this.planes=[e,t,n,i,o,a]}set(e,t,n,i,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi){const n=this.planes,i=e.elements,o=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],x=i[9],v=i[10],m=i[11],p=i[12],S=i[13],g=i[14],y=i[15];if(n[0].setComponents(l-o,u-c,m-f,y-p).normalize(),n[1].setComponents(l+o,u+c,m+f,y+p).normalize(),n[2].setComponents(l+a,u+h,m+x,y+S).normalize(),n[3].setComponents(l-a,u-h,m-x,y-S).normalize(),n[4].setComponents(l-r,u-d,m-v,y-g).normalize(),t===Mi)n[5].setComponents(l+r,u+d,m+v,y+g).normalize();else if(t===ka)n[5].setComponents(r,d,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(_a.x=i.normal.x>0?e.max.x:e.min.x,_a.y=i.normal.y>0?e.max.y:e.min.y,_a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pu(){let s=null,e=!1,t=null,n=null;function i(o,a){t(o,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function Lp(s){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,r),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<d.length;f++){const x=d[u],v=d[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,x=d.length;f<x;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(s.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:o,update:a}}class Je extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,a=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,d=e/r,u=t/l,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*u-a;for(let g=0;g<c;g++){const y=g*d-o;x.push(y,-S,0),v.push(0,0,1),m.push(g/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<r;S++){const g=S+c*p,y=S+c*(p+1),T=S+1+c*(p+1),E=S+1+c*p;f.push(g,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.widthSegments,e.heightSegments)}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,rg=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Hp,alphahash_pars_fragment:Dp,alphamap_fragment:Fp,alphamap_pars_fragment:Bp,alphatest_fragment:Up,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Wp,begin_vertex:qp,beginnormal_vertex:Kp,bsdfs:$p,iridescence_fragment:Xp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:r0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:d0,colorspace_pars_fragment:u0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:T0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:S0,fog_pars_fragment:_0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:b0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:w0,lights_pars_begin:E0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:O0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:N0,lights_fragment_begin:L0,lights_fragment_maps:H0,lights_fragment_end:D0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:k0,map_fragment:z0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:K0,morphinstance_vertex:$0,morphcolor_vertex:X0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:rm,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:dm,dithering_fragment:um,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Sm,skinning_pars_vertex:_m,skinning_vertex:Mm,skinnormal_vertex:bm,specularmap_fragment:Cm,specularmap_pars_fragment:wm,tonemapping_fragment:Em,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Om,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Nm,background_vert:Lm,background_frag:Hm,backgroundCube_vert:Dm,backgroundCube_frag:Fm,cube_vert:Bm,cube_frag:Um,depth_vert:km,depth_frag:zm,distanceRGBA_vert:Gm,distanceRGBA_frag:Vm,equirect_vert:Wm,equirect_frag:qm,linedashed_vert:Km,linedashed_frag:$m,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:rg,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:dg,sprite_vert:ug,sprite_frag:fg},we={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Qn={basic:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:un([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:un([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:un([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:un([we.common,we.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:un([we.lights,we.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Qn.physical={uniforms:un([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Ma={r:0,b:0,g:0},os=new Un,pg=new bt;function mg(s,e,t,n,i,o,a){const r=new Ne(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function x(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function v(S){let g=!1;const y=x(S);y===null?p(r,l):y&&y.isColor&&(p(y,1),g=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,g){const y=x(g);y&&(y.isCubeTexture||y.mapping===Ya)?(h===void 0&&(h=new b(new ae(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:no(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),os.copy(g.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(os)),h.material.toneMapped=pt.getTransfer(y.colorSpace)!==wt,(d!==y||u!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new b(new Je(2,2),new Zt({name:"BackgroundMaterial",uniforms:no(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=pt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,g){S.getRGB(Ma,Au(s)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,g,a)}return{getClearColor:function(){return r},setClearColor:function(S,g=1){r.set(S),l=g,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(r,l)},render:v,addToRenderList:m}}function gg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,a=!1;function r(M,O,H,L,k){let V=!1;const W=d(L,H,O);o!==W&&(o=W,c(o.object)),V=f(M,L,H,k),V&&x(M,L,H,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(M,O,H,L),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,O,H){const L=H.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let V=k[O.id];V===void 0&&(V={},k[O.id]=V);let W=V[L];return W===void 0&&(W=u(l()),V[L]=W),W}function u(M){const O=[],H=[],L=[];for(let k=0;k<t;k++)O[k]=0,H[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,O,H,L){const k=o.attributes,V=O.attributes;let W=0;const te=H.getAttributes();for(const z in te)if(te[z].location>=0){const Me=k[z];let pe=V[z];if(pe===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),Me===void 0||Me.attribute!==pe||pe&&Me.data!==pe.data)return!0;W++}return o.attributesNum!==W||o.index!==L}function x(M,O,H,L){const k={},V=O.attributes;let W=0;const te=H.getAttributes();for(const z in te)if(te[z].location>=0){let Me=V[z];Me===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Me=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Me=M.instanceColor));const pe={};pe.attribute=Me,Me&&Me.data&&(pe.data=Me.data),k[z]=pe,W++}o.attributes=k,o.attributesNum=W,o.index=L}function v(){const M=o.newAttributes;for(let O=0,H=M.length;O<H;O++)M[O]=0}function m(M){p(M,0)}function p(M,O){const H=o.newAttributes,L=o.enabledAttributes,k=o.attributeDivisors;H[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),k[M]!==O&&(s.vertexAttribDivisor(M,O),k[M]=O)}function S(){const M=o.newAttributes,O=o.enabledAttributes;for(let H=0,L=O.length;H<L;H++)O[H]!==M[H]&&(s.disableVertexAttribArray(H),O[H]=0)}function g(M,O,H,L,k,V,W){W===!0?s.vertexAttribIPointer(M,O,H,k,V):s.vertexAttribPointer(M,O,H,L,k,V)}function y(M,O,H,L){v();const k=L.attributes,V=H.getAttributes(),W=O.defaultAttributeValues;for(const te in V){const z=V[te];if(z.location>=0){let he=k[te];if(he===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const Me=he.normalized,pe=he.itemSize,ke=e.get(he);if(ke===void 0)continue;const Ye=ke.buffer,Y=ke.type,le=ke.bytesPerElement,Pe=Y===s.INT||Y===s.UNSIGNED_INT||he.gpuType===pc;if(he.isInterleavedBufferAttribute){const me=he.data,ze=me.stride,De=he.offset;if(me.isInstancedInterleavedBuffer){for(let j=0;j<z.locationSize;j++)p(z.location+j,me.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let j=0;j<z.locationSize;j++)g(z.location+j,pe/z.locationSize,Y,Me,ze*le,(De+pe/z.locationSize*j)*le,Pe)}else{if(he.isInstancedBufferAttribute){for(let me=0;me<z.locationSize;me++)p(z.location+me,he.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let me=0;me<z.locationSize;me++)m(z.location+me);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let me=0;me<z.locationSize;me++)g(z.location+me,pe/z.locationSize,Y,Me,pe*le,pe/z.locationSize*me*le,Pe)}}else if(W!==void 0){const Me=W[te];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(z.location,Me);break;case 3:s.vertexAttrib3fv(z.location,Me);break;case 4:s.vertexAttrib4fv(z.location,Me);break;default:s.vertexAttrib1fv(z.location,Me)}}}}S()}function T(){P();for(const M in n){const O=n[M];for(const H in O){const L=O[H];for(const k in L)h(L[k].object),delete L[k];delete O[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const O=n[M.id];for(const H in O){const L=O[H];for(const k in L)h(L[k].object),delete L[k];delete O[H]}delete n[M.id]}function A(M){for(const O in n){const H=n[O];if(H[M.id]===void 0)continue;const L=H[M.id];for(const k in L)h(L[k].object),delete L[k];delete H[M.id]}}function P(){_(),a=!0,o!==i&&(o=i,c(o.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:P,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function xg(s,e,t){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function r(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v]*u[v];t.update(x,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function vg(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Xn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const P=A===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ei&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ti&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function yg(s){const e=this;let t=null,n=0,i=!1,o=!1;const a=new rs,r=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||x===null||x.length===0||o&&!m)o?h(null):c();else{const S=o?0:n,g=S*4;let y=p.clippingState||null;l.value=y,y=h(x,u,g,f);for(let T=0;T!==g;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,x!==!0||m===null){const p=f+v*4,S=u.matrixWorldInverse;r.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let g=0,y=f;g!==v;++g,y+=4)a.copy(d[g]).applyMatrix4(S,r),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Sg(s){let e=new WeakMap;function t(a,r){return r===Cl?a.mapping=js:r===wl&&(a.mapping=Qs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Cl||r===wl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Pp(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class Cc extends Ru{constructor(e=-1,t=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,a=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gs=4,Xh=[.125,.215,.35,.446,.526,.582],hs=20,Fr=new Cc,Yh=new Ne;let Br=null,Ur=0,kr=0,zr=!1;const ls=(1+Math.sqrt(5))/2,Ds=1/ls,Zh=[new w(-ls,Ds,0),new w(ls,Ds,0),new w(-Ds,0,ls),new w(Ds,0,ls),new w(0,ls,-Ds),new w(0,ls,Ds),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Br=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Br,Ur,kr),this._renderer.xr.enabled=zr,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Br=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Ci,format:Xn,colorSpace:so,depthBuffer:!1},i=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(o)),this._blurMaterial=Mg(o,e,t)}return i}_compileMaterial(e){const t=new b(this._lodPlanes[0],e);this._renderer.compile(t,Fr)}_sceneToCubeUV(e,t,n,i){const r=new wn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yh),h.toneMapping=$i,h.autoClear=!1;const f=new Se({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),x=new b(new ae,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Yh),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):S===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const g=this._cubeSize;ba(i,S*g,p>2?g:0,g,g),h.setRenderTarget(i),v&&h.render(x,r),h.render(e,r)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===js||e.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new b(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const l=this._cubeSize;ba(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Zh[(i-o-1)%Zh.length];this._blur(e,o-1,o,a,r)}t.autoClear=n}_blur(e,t,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",o),this._halfBlur(a,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new b(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*hs-1),v=o/x,m=isFinite(o)?1+Math.floor(h*v):hs;m>hs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);const p=[];let S=0;for(let A=0;A<hs;++A){const P=A/v,_=Math.exp(-P*P/2);p.push(_),A===0?S+=_:A<m&&(S+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:g}=this;u.dTheta.value=x,u.mipInt.value=g-n;const y=this._sizeLods[i],T=3*y*(i>g-Gs?i-g+Gs:0),E=4*(this._cubeSize-y);ba(t,T,E,3*y,2*y),l.setRenderTarget(t),l.render(d,Fr)}}function _g(s){const e=[],t=[],n=[];let i=s;const o=s-Gs+1+Xh.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);t.push(r);let l=1/r;a>s-Gs?l=Xh[a-s+Gs-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,v=3,m=2,p=1,S=new Float32Array(v*x*f),g=new Float32Array(m*x*f),y=new Float32Array(p*x*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,P=E>2?0:-1,_=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(_,v*x*E),g.set(u,m*x*E);const M=[E,E,E,E,E,E];y.set(M,p*x*E)}const T=new qt;T.setAttribute("position",new ln(S,v)),T.setAttribute("uv",new ln(g,m)),T.setAttribute("faceIndex",new ln(y,p)),e.push(T),i>Gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(s,e,t){const n=new Yn(s,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Mg(s,e,t){const n=new Float32Array(hs),i=new w(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function jh(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Qh(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function bg(s){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Cl||l===wl,h=l===js||l===Qs;if(c||h){let d=e.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new ec(s)),d=c?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ec(s)),d=c?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Cg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wg(s,e,t,n){const i={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);for(const x in u.morphAttributes){const v=u.morphAttributes[x];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",a),delete i[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const x in u)e.update(u[x],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const x in f){const v=f[x];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,x=d.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let g=0,y=S.length;g<y;g+=3){const T=S[g+0],E=S[g+1],A=S[g+2];u.push(T,E,E,A,A,T)}}else if(x!==void 0){const S=x.array;v=x.version;for(let g=0,y=S.length/3-1;g<y;g+=3){const T=g+0,E=g+1,A=g+2;u.push(T,E,E,A,A,T)}}else return;const m=new(Mu(u)?Tu:Eu)(u,1);m.version=v;const p=o.get(d);p&&e.remove(p),o.set(d,m)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function Eg(s,e,t){let n;function i(u){n=u}let o,a;function r(u){o=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*a),t.update(f,n,1)}function c(u,f,x){x!==0&&(s.drawElementsInstanced(n,f,o,u*a,x),t.update(f,n,x))}function h(u,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function d(u,f,x,v){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,x);let p=0;for(let S=0;S<x;S++)p+=f[S]*v[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Tg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=r*(o/3);break;case s.LINES:t.lines+=r*(o/2);break;case s.LINE_STRIP:t.lines+=r*(o-1);break;case s.LINE_LOOP:t.lines+=r*o;break;case s.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ag(s,e,t){const n=new WeakMap,i=new Ot;function o(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(r);if(u===void 0||u.count!==d){let M=function(){P.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const x=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],S=r.morphAttributes.normal||[],g=r.morphAttributes.color||[];let y=0;x===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let T=r.attributes.position.count*y,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*E*4*d),P=new Cu(A,T,E,d);P.type=ti,P.needsUpdate=!0;const _=y*4;for(let O=0;O<d;O++){const H=p[O],L=S[O],k=g[O],V=T*E*4*O;for(let W=0;W<H.count;W++){const te=W*_;x===!0&&(i.fromBufferAttribute(H,W),A[V+te+0]=i.x,A[V+te+1]=i.y,A[V+te+2]=i.z,A[V+te+3]=0),v===!0&&(i.fromBufferAttribute(L,W),A[V+te+4]=i.x,A[V+te+5]=i.y,A[V+te+6]=i.z,A[V+te+7]=0),m===!0&&(i.fromBufferAttribute(k,W),A[V+te+8]=i.x,A[V+te+9]=i.y,A[V+te+10]=i.z,A[V+te+11]=k.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new B(T,E)},n.set(r,u),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const v=r.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function Rg(s,e,t,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}class Iu extends hn{constructor(e,t,n,i,o,a,r,l,c,h=Ws){if(h!==Ws&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ws&&(n=ps),n===void 0&&h===to&&(n=eo),super(null,i,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Nu=new hn,ed=new Iu(1,1),Lu=new Cu,Hu=new gp,Du=new Ou,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),od=new Float32Array(4);function lo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=td[i];if(o===void 0&&(o=new Float32Array(i),td[i]=o),e!==0){n.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,s[a].toArray(o,r)}return o}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ja(s,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Og(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Pg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function Ig(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function Ng(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function Lg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;od.set(n),s.uniformMatrix2fv(this.addr,!1,od),jt(t,n)}}function Hg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;sd.set(n),s.uniformMatrix3fv(this.addr,!1,sd),jt(t,n)}}function Dg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;id.set(n),s.uniformMatrix4fv(this.addr,!1,id),jt(t,n)}}function Fg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Bg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function Ug(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function kg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function zg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Gg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function Vg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function Wg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function qg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(ed.compareFunction=_u,o=ed):o=Nu,t.setTexture2D(e||o,i)}function Kg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hu,i)}function $g(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Du,i)}function Xg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Lu,i)}function Yg(s){switch(s){case 5126:return Og;case 35664:return Pg;case 35665:return Ig;case 35666:return Ng;case 35674:return Lg;case 35675:return Hg;case 35676:return Dg;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return Ug;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Xg}}function Zg(s,e){s.uniform1fv(this.addr,e)}function Jg(s,e){const t=lo(e,this.size,2);s.uniform2fv(this.addr,t)}function jg(s,e){const t=lo(e,this.size,3);s.uniform3fv(this.addr,t)}function Qg(s,e){const t=lo(e,this.size,4);s.uniform4fv(this.addr,t)}function ex(s,e){const t=lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function tx(s,e){const t=lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function nx(s,e){const t=lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ix(s,e){s.uniform1iv(this.addr,e)}function sx(s,e){s.uniform2iv(this.addr,e)}function ox(s,e){s.uniform3iv(this.addr,e)}function ax(s,e){s.uniform4iv(this.addr,e)}function rx(s,e){s.uniform1uiv(this.addr,e)}function lx(s,e){s.uniform2uiv(this.addr,e)}function cx(s,e){s.uniform3uiv(this.addr,e)}function hx(s,e){s.uniform4uiv(this.addr,e)}function dx(s,e,t){const n=this.cache,i=e.length,o=Ja(t,i);Jt(n,o)||(s.uniform1iv(this.addr,o),jt(n,o));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Nu,o[a])}function ux(s,e,t){const n=this.cache,i=e.length,o=Ja(t,i);Jt(n,o)||(s.uniform1iv(this.addr,o),jt(n,o));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Hu,o[a])}function fx(s,e,t){const n=this.cache,i=e.length,o=Ja(t,i);Jt(n,o)||(s.uniform1iv(this.addr,o),jt(n,o));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Du,o[a])}function px(s,e,t){const n=this.cache,i=e.length,o=Ja(t,i);Jt(n,o)||(s.uniform1iv(this.addr,o),jt(n,o));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Lu,o[a])}function mx(s){switch(s){case 5126:return Zg;case 35664:return Jg;case 35665:return jg;case 35666:return Qg;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return rx;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}class gx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}}class xx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}}class vx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(e,t[r.id],n)}}}const Gr=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function yx(s,e,t){const n=s.name,i=n.length;for(Gr.lastIndex=0;;){const o=Gr.exec(n),a=Gr.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){ad(t,c===void 0?new gx(r,s,e):new xx(r,s,e));break}else{let d=t.map[r];d===void 0&&(d=new vx(r),ad(t,d)),t=d}}}class Ua{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=e.getActiveUniform(t,i),a=e.getUniformLocation(t,o.name);yx(o,a,this)}}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,a=t.length;o!==a;++o){const r=t[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function rd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Sx=37297;let _x=0;function Mx(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}const ld=new at;function bx(s){pt._getMatrix(ld,pt.workingColorSpace,s);const e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case Za:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+Mx(s.getShaderSource(e),a)}else return i}function Cx(s,e){const t=bx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wx(s,e){let t;switch(e){case ou:t="Linear";break;case au:t="Reinhard";break;case ru:t="Cineon";break;case fc:t="ACESFilmic";break;case lu:t="AgX";break;case cu:t="Neutral";break;case Yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new w;function Ex(){pt.getLuminanceCoefficients(Ca);const s=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function Ax(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:s.getAttribLocation(e,a),locationSize:r}}return t}function No(s){return s!==""}function hd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(s){return s.replace(Ox,Ix)}const Px=new Map;function Ix(s,e){let t=rt[e];if(t===void 0){const n=Px.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}const Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(s){return s.replace(Nx,Lx)}function Lx(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function fd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Hx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Bx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case $f:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kx(s,e,t,n){const i=s.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=Hx(t),c=Dx(t),h=Fx(t),d=Bx(t),u=Ux(t),f=Tx(t),x=Ax(o),v=i.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(No).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(No).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?rt.tonemapping_pars_fragment:"",t.toneMapping!==$i?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),a=tc(a),a=hd(a,t),a=dd(a,t),r=tc(r),r=hd(r,t),r=dd(r,t),a=ud(a),r=ud(r),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=S+m+a,y=S+p+r,T=rd(i,i.VERTEX_SHADER,g),E=rd(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,E),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(O){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(T).trim(),k=i.getShaderInfoLog(E).trim();let V=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,E);else{const te=cd(i,T,"vertex"),z=cd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+te+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(L===""||k==="")&&(W=!1);W&&(O.diagnostics={runnable:V,programLog:H,vertexShader:{log:L,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(T),i.deleteShader(E),P=new Ua(i,v),_=Rx(i,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Sx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let zx=0;class Gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vx(e),t.set(e,n)),n}}class Vx{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}}function Wx(s,e,t,n,i,o,a){const r=new Mc,l=new Gx,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,O,H,L){const k=H.fog,V=L.geometry,W=_.isMeshStandardMaterial?H.environment:null,te=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),z=te&&te.mapping===Ya?te.image.height:null,he=x[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=Me!==void 0?Me.length:0;let ke=0;V.morphAttributes.position!==void 0&&(ke=1),V.morphAttributes.normal!==void 0&&(ke=2),V.morphAttributes.color!==void 0&&(ke=3);let Ye,Y,le,Pe;if(he){const Qe=Qn[he];Ye=Qe.vertexShader,Y=Qe.fragmentShader}else Ye=_.vertexShader,Y=_.fragmentShader,l.update(_),le=l.getVertexShaderID(_),Pe=l.getFragmentShaderID(_);const me=s.getRenderTarget(),ze=s.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,j=L.isBatchedMesh===!0,_e=!!_.map,X=!!_.matcap,ce=!!te,N=!!_.aoMap,Ee=!!_.lightMap,de=!!_.bumpMap,ge=!!_.normalMap,ye=!!_.displacementMap,Xe=!!_.emissiveMap,Oe=!!_.metalnessMap,I=!!_.roughnessMap,C=_.anisotropy>0,G=_.clearcoat>0,ne=_.dispersion>0,re=_.iridescence>0,ie=_.sheen>0,Fe=_.transmission>0,be=C&&!!_.anisotropyMap,Ie=G&&!!_.clearcoatMap,lt=G&&!!_.clearcoatNormalMap,ue=G&&!!_.clearcoatRoughnessMap,Le=re&&!!_.iridescenceMap,We=re&&!!_.iridescenceThicknessMap,Ze=ie&&!!_.sheenColorMap,He=ie&&!!_.sheenRoughnessMap,dt=!!_.specularMap,st=!!_.specularColorMap,Ct=!!_.specularIntensityMap,F=Fe&&!!_.transmissionMap,Ce=Fe&&!!_.thicknessMap,Z=!!_.gradientMap,oe=!!_.alphaMap,Re=_.alphaTest>0,Te=!!_.alphaHash,nt=!!_.extensions;let Lt=$i;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Lt=s.toneMapping);const Kt={shaderID:he,shaderType:_.type,shaderName:_.name,vertexShader:Ye,fragmentShader:Y,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:j,batchingColor:j&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:so,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:X,envMap:ce,envMapMode:ce&&te.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:Ee,bumpMap:de,normalMap:ge,displacementMap:u&&ye,emissiveMap:Xe,normalMapObjectSpace:ge&&_.normalMapType===Qf,normalMapTangentSpace:ge&&_.normalMapType===Su,metalnessMap:Oe,roughnessMap:I,anisotropy:C,anisotropyMap:be,clearcoat:G,clearcoatMap:Ie,clearcoatNormalMap:lt,clearcoatRoughnessMap:ue,dispersion:ne,iridescence:re,iridescenceMap:Le,iridescenceThicknessMap:We,sheen:ie,sheenColorMap:Ze,sheenRoughnessMap:He,specularMap:dt,specularColorMap:st,specularIntensityMap:Ct,transmission:Fe,transmissionMap:F,thicknessMap:Ce,gradientMap:Z,opaque:_.transparent===!1&&_.blending===fs&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:Re,alphaHash:Te,combine:_.combine,mapUv:_e&&v(_.map.channel),aoMapUv:N&&v(_.aoMap.channel),lightMapUv:Ee&&v(_.lightMap.channel),bumpMapUv:de&&v(_.bumpMap.channel),normalMapUv:ge&&v(_.normalMap.channel),displacementMapUv:ye&&v(_.displacementMap.channel),emissiveMapUv:Xe&&v(_.emissiveMap.channel),metalnessMapUv:Oe&&v(_.metalnessMap.channel),roughnessMapUv:I&&v(_.roughnessMap.channel),anisotropyMapUv:be&&v(_.anisotropyMap.channel),clearcoatMapUv:Ie&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:We&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(_.sheenRoughnessMap.channel),specularMapUv:dt&&v(_.specularMap.channel),specularColorMapUv:st&&v(_.specularColorMap.channel),specularIntensityMapUv:Ct&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:Ce&&v(_.thicknessMap.channel),alphaMapUv:oe&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ge||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(_e||oe),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ze,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ke,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Xe&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pt,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function p(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)M.push(O),M.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(S(M,_),g(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function S(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),_.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),_.push(r.mask)}function y(_){const M=x[_.type];let O;if(M){const H=Qn[M];O=Uo.clone(H.uniforms)}else O=_.uniforms;return O}function T(_,M){let O;for(let H=0,L=h.length;H<L;H++){const k=h[H];if(k.cacheKey===M){O=k,++O.usedTimes;break}}return O===void 0&&(O=new kx(s,M,_,o),h.push(O)),O}function E(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function qx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function Kx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function md(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,x,v,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:x,renderOrder:d.renderOrder,z:v,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function r(d,u,f,x,v,m){const p=a(d,u,f,x,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,x,v,m){const p=a(d,u,f,x,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Kx),n.length>1&&n.sort(u||pd),i.length>1&&i.sort(u||pd)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:h,sort:c}}function $x(){let s=new WeakMap;function e(n,i){const o=s.get(n);let a;return o===void 0?(a=new md,s.set(n,[a])):i>=o.length?(a=new md,o.push(a)):a=o[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Xx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ne};break;case"SpotLight":t={position:new w,direction:new w,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function Yx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Zx=0;function Jx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jx(s){const e=new Xx,t=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const i=new w,o=new bt,a=new bt;function r(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,S=0,g=0,y=0,T=0,E=0,A=0;c.sort(Jx);for(let _=0,M=c.length;_<M;_++){const O=c[_],H=O.color,L=O.intensity,k=O.distance,V=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=H.r*L,d+=H.g*L,u+=H.b*L;else if(O.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(O.sh.coefficients[W],L);A++}else if(O.isDirectionalLight){const W=e.get(O);if(W.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const te=O.shadow,z=t.get(O);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=O.shadow.matrix,S++}n.directional[f]=W,f++}else if(O.isSpotLight){const W=e.get(O);W.position.setFromMatrixPosition(O.matrixWorld),W.color.copy(H).multiplyScalar(L),W.distance=k,W.coneCos=Math.cos(O.angle),W.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),W.decay=O.decay,n.spot[v]=W;const te=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,te.updateMatrices(O),O.castShadow&&E++),n.spotLightMatrix[v]=te.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=V,y++}v++}else if(O.isRectAreaLight){const W=e.get(O);W.color.copy(H).multiplyScalar(L),W.halfWidth.set(O.width*.5,0,0),W.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=W,m++}else if(O.isPointLight){const W=e.get(O);if(W.color.copy(O.color).multiplyScalar(O.intensity),W.distance=O.distance,W.decay=O.decay,O.castShadow){const te=O.shadow,z=t.get(O);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,z.shadowCameraNear=te.camera.near,z.shadowCameraFar=te.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=O.shadow.matrix,g++}n.point[x]=W,x++}else if(O.isHemisphereLight){const W=e.get(O);W.skyColor.copy(O.color).multiplyScalar(L),W.groundColor.copy(O.groundColor).multiplyScalar(L),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==x||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==g||P.numSpotShadows!==y||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=f,P.pointLength=x,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=g,P.numSpotShadows=y,P.numSpotMaps=T,P.numLightProbes=A,n.version=Zx++)}function l(c,h){let d=0,u=0,f=0,x=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const g=c[p];if(g.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(g.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(g.isRectAreaLight){const y=n.rectArea[x];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),a.identity(),o.copy(g.matrixWorld),o.premultiply(m),a.extractRotation(o),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(g.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),u++}else if(g.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function gd(s){const e=new jx(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function a(h){n.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Qx(s){let e=new WeakMap;function t(i,o=0){const a=e.get(i);let r;return a===void 0?(r=new gd(s),e.set(i,[r])):o>=a.length?(r=new gd(s),a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}class ev extends ro{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tv extends ro{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`;function sv(s,e,t){let n=new bc;const i=new B,o=new B,a=new Ot,r=new ev({depthPacking:jf}),l=new tv,c={},h=t.maxTextureSize,d={[Zi]:cn,[cn]:Zi,[Pt]:Pt},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new qt;x.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new b(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let p=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const _=s.getRenderTarget(),M=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),H=s.state;H.setBlending(bi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const L=p!==vi&&this.type===vi,k=p===vi&&this.type!==vi;for(let V=0,W=E.length;V<W;V++){const te=E[V],z=te.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const he=z.getFrameExtents();if(i.multiply(he),o.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/he.x),i.x=o.x*he.x,z.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/he.y),i.y=o.y*he.y,z.mapSize.y=o.y)),z.map===null||L===!0||k===!0){const pe=this.type!==vi?{minFilter:En,magFilter:En}:{};z.map!==null&&z.map.dispose(),z.map=new Yn(i.x,i.y,pe),z.map.texture.name=te.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const Me=z.getViewportCount();for(let pe=0;pe<Me;pe++){const ke=z.getViewport(pe);a.set(o.x*ke.x,o.y*ke.y,o.x*ke.z,o.y*ke.w),H.viewport(a),z.updateMatrices(te,pe),n=z.getFrustum(),y(A,P,z.camera,te,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&S(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,O)};function S(E,A){const P=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Yn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,P,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,P,f,v,null)}function g(E,A,P,_){let M=null;const O=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)M=O;else if(M=P.isPointLight===!0?l:r,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=M.uuid,L=A.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let V=k[L];V===void 0&&(V=M.clone(),k[L]=V,A.addEventListener("dispose",T)),M=V}if(M.visible=A.visible,M.wireframe=A.wireframe,_===vi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=P}return M}function y(E,A,P,_,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const L=e.update(E),k=E.material;if(Array.isArray(k)){const V=L.groups;for(let W=0,te=V.length;W<te;W++){const z=V[W],he=k[z.materialIndex];if(he&&he.visible){const Me=g(E,he,_,M);E.onBeforeShadow(s,E,A,P,L,Me,z),s.renderBufferDirect(P,null,L,Me,E,z),E.onAfterShadow(s,E,A,P,L,Me,z)}}}else if(k.visible){const V=g(E,k,_,M);E.onBeforeShadow(s,E,A,P,L,V,null),s.renderBufferDirect(P,null,L,V,E,null),E.onAfterShadow(s,E,A,P,L,V,null)}}const H=E.children;for(let L=0,k=H.length;L<k;L++)y(H[L],A,P,_,M)}function T(E){E.target.removeEventListener("dispose",T);for(const P in c){const _=c[P],M=E.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const ov={[xl]:vl,[yl]:Ml,[Sl]:bl,[Js]:_l,[vl]:xl,[Ml]:yl,[bl]:Sl,[_l]:Js};function av(s,e){function t(){let F=!1;const Ce=new Ot;let Z=null;const oe=new Ot(0,0,0,0);return{setMask:function(Re){Z!==Re&&!F&&(s.colorMask(Re,Re,Re,Re),Z=Re)},setLocked:function(Re){F=Re},setClear:function(Re,Te,nt,Lt,Kt){Kt===!0&&(Re*=Lt,Te*=Lt,nt*=Lt),Ce.set(Re,Te,nt,Lt),oe.equals(Ce)===!1&&(s.clearColor(Re,Te,nt,Lt),oe.copy(Ce))},reset:function(){F=!1,Z=null,oe.set(-1,0,0,0)}}}function n(){let F=!1,Ce=!1,Z=null,oe=null,Re=null;return{setReversed:function(Te){if(Ce!==Te){const nt=e.get("EXT_clip_control");Ce?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);const Lt=Re;Re=null,this.setClear(Lt)}Ce=Te},getReversed:function(){return Ce},setTest:function(Te){Te?me(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Te){Z!==Te&&!F&&(s.depthMask(Te),Z=Te)},setFunc:function(Te){if(Ce&&(Te=ov[Te]),oe!==Te){switch(Te){case xl:s.depthFunc(s.NEVER);break;case vl:s.depthFunc(s.ALWAYS);break;case yl:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case Sl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=Te}},setLocked:function(Te){F=Te},setClear:function(Te){Re!==Te&&(Ce&&(Te=1-Te),s.clearDepth(Te),Re=Te)},reset:function(){F=!1,Z=null,oe=null,Re=null,Ce=!1}}}function i(){let F=!1,Ce=null,Z=null,oe=null,Re=null,Te=null,nt=null,Lt=null,Kt=null;return{setTest:function(Qe){F||(Qe?me(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Qe){Ce!==Qe&&!F&&(s.stencilMask(Qe),Ce=Qe)},setFunc:function(Qe,fn,Tn){(Z!==Qe||oe!==fn||Re!==Tn)&&(s.stencilFunc(Qe,fn,Tn),Z=Qe,oe=fn,Re=Tn)},setOp:function(Qe,fn,Tn){(Te!==Qe||nt!==fn||Lt!==Tn)&&(s.stencilOp(Qe,fn,Tn),Te=Qe,nt=fn,Lt=Tn)},setLocked:function(Qe){F=Qe},setClear:function(Qe){Kt!==Qe&&(s.clearStencil(Qe),Kt=Qe)},reset:function(){F=!1,Ce=null,Z=null,oe=null,Re=null,Te=null,nt=null,Lt=null,Kt=null}}}const o=new t,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],x=null,v=!1,m=null,p=null,S=null,g=null,y=null,T=null,E=null,A=new Ne(0,0,0),P=0,_=!1,M=null,O=null,H=null,L=null,k=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=te>=1):z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=te>=2);let he=null,Me={};const pe=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),Ye=new Ot().fromArray(pe),Y=new Ot().fromArray(ke);function le(F,Ce,Z,oe){const Re=new Uint8Array(4),Te=s.createTexture();s.bindTexture(F,Te),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<Z;nt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(Ce+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return Te}const Pe={};Pe[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),me(s.DEPTH_TEST),a.setFunc(Js),de(!1),ge(Mh),me(s.CULL_FACE),N(bi);function me(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function ze(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function De(F,Ce){return d[F]!==Ce?(s.bindFramebuffer(F,Ce),d[F]=Ce,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Ce),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function j(F,Ce){let Z=f,oe=!1;if(F){Z=u.get(Ce),Z===void 0&&(Z=[],u.set(Ce,Z));const Re=F.textures;if(Z.length!==Re.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,nt=Re.length;Te<nt;Te++)Z[Te]=s.COLOR_ATTACHMENT0+Te;Z.length=Re.length,oe=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,oe=!0);oe&&s.drawBuffers(Z)}function _e(F){return x!==F?(s.useProgram(F),x=F,!0):!1}const X={[cs]:s.FUNC_ADD,[Of]:s.FUNC_SUBTRACT,[Pf]:s.FUNC_REVERSE_SUBTRACT};X[If]=s.MIN,X[Nf]=s.MAX;const ce={[Lf]:s.ZERO,[Hf]:s.ONE,[Df]:s.SRC_COLOR,[ml]:s.SRC_ALPHA,[Gf]:s.SRC_ALPHA_SATURATE,[kf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[Ff]:s.ONE_MINUS_SRC_COLOR,[gl]:s.ONE_MINUS_SRC_ALPHA,[zf]:s.ONE_MINUS_DST_COLOR,[Uf]:s.ONE_MINUS_DST_ALPHA,[Vf]:s.CONSTANT_COLOR,[Wf]:s.ONE_MINUS_CONSTANT_COLOR,[qf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function N(F,Ce,Z,oe,Re,Te,nt,Lt,Kt,Qe){if(F===bi){v===!0&&(ze(s.BLEND),v=!1);return}if(v===!1&&(me(s.BLEND),v=!0),F!==Rf){if(F!==m||Qe!==_){if((p!==cs||y!==cs)&&(s.blendEquation(s.FUNC_ADD),p=cs,y=cs),Qe)switch(F){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,g=null,T=null,E=null,A.set(0,0,0),P=0,m=F,_=Qe}return}Re=Re||Ce,Te=Te||Z,nt=nt||oe,(Ce!==p||Re!==y)&&(s.blendEquationSeparate(X[Ce],X[Re]),p=Ce,y=Re),(Z!==S||oe!==g||Te!==T||nt!==E)&&(s.blendFuncSeparate(ce[Z],ce[oe],ce[Te],ce[nt]),S=Z,g=oe,T=Te,E=nt),(Lt.equals(A)===!1||Kt!==P)&&(s.blendColor(Lt.r,Lt.g,Lt.b,Kt),A.copy(Lt),P=Kt),m=F,_=!1}function Ee(F,Ce){F.side===Pt?ze(s.CULL_FACE):me(s.CULL_FACE);let Z=F.side===cn;Ce&&(Z=!Z),de(Z),F.blending===fs&&F.transparent===!1?N(bi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),o.setMask(F.colorWrite);const oe=F.stencilWrite;r.setTest(oe),oe&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function ge(F){F!==Tf?(me(s.CULL_FACE),F!==O&&(F===Mh?s.cullFace(s.BACK):F===Af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),O=F}function ye(F){F!==H&&(W&&s.lineWidth(F),H=F)}function Xe(F,Ce,Z){F?(me(s.POLYGON_OFFSET_FILL),(L!==Ce||k!==Z)&&(s.polygonOffset(Ce,Z),L=Ce,k=Z)):ze(s.POLYGON_OFFSET_FILL)}function Oe(F){F?me(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function I(F){F===void 0&&(F=s.TEXTURE0+V-1),he!==F&&(s.activeTexture(F),he=F)}function C(F,Ce,Z){Z===void 0&&(he===null?Z=s.TEXTURE0+V-1:Z=he);let oe=Me[Z];oe===void 0&&(oe={type:void 0,texture:void 0},Me[Z]=oe),(oe.type!==F||oe.texture!==Ce)&&(he!==Z&&(s.activeTexture(Z),he=Z),s.bindTexture(F,Ce||Pe[F]),oe.type=F,oe.texture=Ce)}function G(){const F=Me[he];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ne(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(F){Ye.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Ye.copy(F))}function He(F){Y.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function dt(F,Ce){let Z=c.get(Ce);Z===void 0&&(Z=new WeakMap,c.set(Ce,Z));let oe=Z.get(F);oe===void 0&&(oe=s.getUniformBlockIndex(Ce,F.name),Z.set(F,oe))}function st(F,Ce){const oe=c.get(Ce).get(F);l.get(Ce)!==oe&&(s.uniformBlockBinding(Ce,oe,F.__bindingPointIndex),l.set(Ce,oe))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},he=null,Me={},d={},u=new WeakMap,f=[],x=null,v=!1,m=null,p=null,S=null,g=null,y=null,T=null,E=null,A=new Ne(0,0,0),P=0,_=!1,M=null,O=null,H=null,L=null,k=null,Ye.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:me,disable:ze,bindFramebuffer:De,drawBuffers:j,useProgram:_e,setBlending:N,setMaterial:Ee,setFlipSided:de,setCullFace:ge,setLineWidth:ye,setPolygonOffset:Xe,setScissorTest:Oe,activeTexture:I,bindTexture:C,unbindTexture:G,compressedTexImage2D:ne,compressedTexImage3D:re,texImage2D:Le,texImage3D:We,updateUBOMapping:dt,uniformBlockBinding:st,texStorage2D:lt,texStorage3D:ue,texSubImage2D:ie,texSubImage3D:Fe,compressedTexSubImage2D:be,compressedTexSubImage3D:Ie,scissor:Ze,viewport:He,reset:Ct}}function xd(s,e,t,n){const i=rv(n);switch(t){case pu:return s*e;case gu:return s*e;case xu:return s*e*2;case xc:return s*e/i.components*i.byteLength;case vc:return s*e/i.components*i.byteLength;case vu:return s*e*2/i.components*i.byteLength;case yc:return s*e*2/i.components*i.byteLength;case mu:return s*e*3/i.components*i.byteLength;case Xn:return s*e*4/i.components*i.byteLength;case Sc:return s*e*4/i.components*i.byteLength;case La:case Ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Da:case Fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:case Ol:return Math.max(s,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ba:case Xl:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yu:case Zl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rv(s){switch(s){case Ei:case du:return{byteLength:1,components:1};case Bo:case uu:case Ci:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ps:case pc:case ti:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function lv(s,e,t,n,i,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new B,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,C){return f?new OffscreenCanvas(I,C):za("canvas")}function v(I,C,G){let ne=1;const re=Oe(I);if((re.width>G||re.height>G)&&(ne=G/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ie=Math.floor(ne*re.width),Fe=Math.floor(ne*re.height);d===void 0&&(d=x(ie,Fe));const be=C?x(ie,Fe):d;return be.width=ie,be.height=Fe,be.getContext("2d").drawImage(I,0,0,ie,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ie+"x"+Fe+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function g(I,C,G,ne,re=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie=C;if(C===s.RED&&(G===s.FLOAT&&(ie=s.R32F),G===s.HALF_FLOAT&&(ie=s.R16F),G===s.UNSIGNED_BYTE&&(ie=s.R8)),C===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.R8UI),G===s.UNSIGNED_SHORT&&(ie=s.R16UI),G===s.UNSIGNED_INT&&(ie=s.R32UI),G===s.BYTE&&(ie=s.R8I),G===s.SHORT&&(ie=s.R16I),G===s.INT&&(ie=s.R32I)),C===s.RG&&(G===s.FLOAT&&(ie=s.RG32F),G===s.HALF_FLOAT&&(ie=s.RG16F),G===s.UNSIGNED_BYTE&&(ie=s.RG8)),C===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RG8UI),G===s.UNSIGNED_SHORT&&(ie=s.RG16UI),G===s.UNSIGNED_INT&&(ie=s.RG32UI),G===s.BYTE&&(ie=s.RG8I),G===s.SHORT&&(ie=s.RG16I),G===s.INT&&(ie=s.RG32I)),C===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),G===s.UNSIGNED_INT&&(ie=s.RGB32UI),G===s.BYTE&&(ie=s.RGB8I),G===s.SHORT&&(ie=s.RGB16I),G===s.INT&&(ie=s.RGB32I)),C===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),G===s.UNSIGNED_INT&&(ie=s.RGBA32UI),G===s.BYTE&&(ie=s.RGBA8I),G===s.SHORT&&(ie=s.RGBA16I),G===s.INT&&(ie=s.RGBA32I)),C===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),C===s.RGBA){const Fe=re?Za:pt.getTransfer(ne);G===s.FLOAT&&(ie=s.RGBA32F),G===s.HALF_FLOAT&&(ie=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ie=Fe===wt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(I,C){let G;return I?C===null||C===ps||C===eo?G=s.DEPTH24_STENCIL8:C===ti?G=s.DEPTH32F_STENCIL8:C===Bo&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ps||C===eo?G=s.DEPTH_COMPONENT24:C===ti?G=s.DEPTH_COMPONENT32F:C===Bo&&(G=s.DEPTH_COMPONENT16),G}function T(I,C){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==En&&I.minFilter!==ei?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function E(I){const C=I.target;C.removeEventListener("dispose",E),P(C),C.isVideoTexture&&h.delete(C)}function A(I){const C=I.target;C.removeEventListener("dispose",A),M(C)}function P(I){const C=n.get(I);if(C.__webglInit===void 0)return;const G=I.source,ne=u.get(G);if(ne){const re=ne[C.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(I),Object.keys(ne).length===0&&u.delete(G)}n.remove(I)}function _(I){const C=n.get(I);s.deleteTexture(C.__webglTexture);const G=I.source,ne=u.get(G);delete ne[C.__cacheKey],a.memory.textures--}function M(I){const C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(C.__webglFramebuffer[ne]))for(let re=0;re<C.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(C.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(C.__webglFramebuffer[ne]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ne])}else{if(Array.isArray(C.__webglFramebuffer))for(let ne=0;ne<C.__webglFramebuffer.length;ne++)s.deleteFramebuffer(C.__webglFramebuffer[ne]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ne=0;ne<C.__webglColorRenderbuffer.length;ne++)C.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ne]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const G=I.textures;for(let ne=0,re=G.length;ne<re;ne++){const ie=n.get(G[ne]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(G[ne])}n.remove(I)}let O=0;function H(){O=0}function L(){const I=O;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),O+=1,I}function k(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function V(I,C){const G=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){const ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,C);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+C)}function W(I,C){const G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+C)}function te(I,C){const G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,C);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+C)}function z(I,C){const G=n.get(I);if(I.version>0&&G.__version!==I.version){le(G,I,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+C)}const he={[kt]:s.REPEAT,[ds]:s.CLAMP_TO_EDGE,[El]:s.MIRRORED_REPEAT},Me={[En]:s.NEAREST,[Zf]:s.NEAREST_MIPMAP_NEAREST,[sa]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[pr]:s.LINEAR_MIPMAP_NEAREST,[us]:s.LINEAR_MIPMAP_LINEAR},pe={[ep]:s.NEVER,[ap]:s.ALWAYS,[tp]:s.LESS,[_u]:s.LEQUAL,[np]:s.EQUAL,[op]:s.GEQUAL,[ip]:s.GREATER,[sp]:s.NOTEQUAL};function ke(I,C){if(C.type===ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ei||C.magFilter===pr||C.magFilter===sa||C.magFilter===us||C.minFilter===ei||C.minFilter===pr||C.minFilter===sa||C.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,he[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,he[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,he[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Me[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Me[C.minFilter]),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,pe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==sa&&C.minFilter!==us||C.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ye(I,C){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",E));const ne=C.source;let re=u.get(ne);re===void 0&&(re={},u.set(ne,re));const ie=k(C);if(ie!==I.__cacheKey){re[ie]===void 0&&(re[ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ie].usedTimes++;const Fe=re[I.__cacheKey];Fe!==void 0&&(re[I.__cacheKey].usedTimes--,Fe.usedTimes===0&&_(C)),I.__cacheKey=ie,I.__webglTexture=re[ie].texture}return G}function Y(I,C,G){let ne=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ne=s.TEXTURE_3D);const re=Ye(I,C),ie=C.source;t.bindTexture(ne,I.__webglTexture,s.TEXTURE0+G);const Fe=n.get(ie);if(ie.version!==Fe.__version||re===!0){t.activeTexture(s.TEXTURE0+G);const be=pt.getPrimaries(pt.workingColorSpace),Ie=C.colorSpace===qi?null:pt.getPrimaries(C.colorSpace),lt=C.colorSpace===qi||be===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ue=v(C.image,!1,i.maxTextureSize);ue=Xe(C,ue);const Le=o.convert(C.format,C.colorSpace),We=o.convert(C.type);let Ze=g(C.internalFormat,Le,We,C.colorSpace,C.isVideoTexture);ke(ne,C);let He;const dt=C.mipmaps,st=C.isVideoTexture!==!0,Ct=Fe.__version===void 0||re===!0,F=ie.dataReady,Ce=T(C,ue);if(C.isDepthTexture)Ze=y(C.format===to,C.type),Ct&&(st?t.texStorage2D(s.TEXTURE_2D,1,Ze,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Ze,ue.width,ue.height,0,Le,We,null));else if(C.isDataTexture)if(dt.length>0){st&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ce,Ze,dt[0].width,dt[0].height);for(let Z=0,oe=dt.length;Z<oe;Z++)He=dt[Z],st?F&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,He.width,He.height,Le,We,He.data):t.texImage2D(s.TEXTURE_2D,Z,Ze,He.width,He.height,0,Le,We,He.data);C.generateMipmaps=!1}else st?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ce,Ze,ue.width,ue.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue.width,ue.height,Le,We,ue.data)):t.texImage2D(s.TEXTURE_2D,0,Ze,ue.width,ue.height,0,Le,We,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ze,dt[0].width,dt[0].height,ue.depth);for(let Z=0,oe=dt.length;Z<oe;Z++)if(He=dt[Z],C.format!==Xn)if(Le!==null)if(st){if(F)if(C.layerUpdates.size>0){const Re=xd(He.width,He.height,C.format,C.type);for(const Te of C.layerUpdates){const nt=He.data.subarray(Te*Re/He.data.BYTES_PER_ELEMENT,(Te+1)*Re/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Te,He.width,He.height,1,Le,nt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,He.width,He.height,ue.depth,Le,He.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Ze,He.width,He.height,ue.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,He.width,He.height,ue.depth,Le,We,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Ze,He.width,He.height,ue.depth,0,Le,We,He.data)}else{st&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ce,Ze,dt[0].width,dt[0].height);for(let Z=0,oe=dt.length;Z<oe;Z++)He=dt[Z],C.format!==Xn?Le!==null?st?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,He.width,He.height,Le,He.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Ze,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?F&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,He.width,He.height,Le,We,He.data):t.texImage2D(s.TEXTURE_2D,Z,Ze,He.width,He.height,0,Le,We,He.data)}else if(C.isDataArrayTexture)if(st){if(Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ze,ue.width,ue.height,ue.depth),F)if(C.layerUpdates.size>0){const Z=xd(ue.width,ue.height,C.format,C.type);for(const oe of C.layerUpdates){const Re=ue.data.subarray(oe*Z/ue.data.BYTES_PER_ELEMENT,(oe+1)*Z/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,Le,We,Re)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Le,We,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ze,ue.width,ue.height,ue.depth,0,Le,We,ue.data);else if(C.isData3DTexture)st?(Ct&&t.texStorage3D(s.TEXTURE_3D,Ce,Ze,ue.width,ue.height,ue.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Le,We,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Ze,ue.width,ue.height,ue.depth,0,Le,We,ue.data);else if(C.isFramebufferTexture){if(Ct)if(st)t.texStorage2D(s.TEXTURE_2D,Ce,Ze,ue.width,ue.height);else{let Z=ue.width,oe=ue.height;for(let Re=0;Re<Ce;Re++)t.texImage2D(s.TEXTURE_2D,Re,Ze,Z,oe,0,Le,We,null),Z>>=1,oe>>=1}}else if(dt.length>0){if(st&&Ct){const Z=Oe(dt[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Ze,Z.width,Z.height)}for(let Z=0,oe=dt.length;Z<oe;Z++)He=dt[Z],st?F&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Le,We,He):t.texImage2D(s.TEXTURE_2D,Z,Ze,Le,We,He);C.generateMipmaps=!1}else if(st){if(Ct){const Z=Oe(ue);t.texStorage2D(s.TEXTURE_2D,Ce,Ze,Z.width,Z.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,We,ue)}else t.texImage2D(s.TEXTURE_2D,0,Ze,Le,We,ue);m(C)&&p(ne),Fe.__version=ie.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function le(I,C,G){if(C.image.length!==6)return;const ne=Ye(I,C),re=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);const ie=n.get(re);if(re.version!==ie.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);const Fe=pt.getPrimaries(pt.workingColorSpace),be=C.colorSpace===qi?null:pt.getPrimaries(C.colorSpace),Ie=C.colorSpace===qi||Fe===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const lt=C.isCompressedTexture||C.image[0].isCompressedTexture,ue=C.image[0]&&C.image[0].isDataTexture,Le=[];for(let oe=0;oe<6;oe++)!lt&&!ue?Le[oe]=v(C.image[oe],!0,i.maxCubemapSize):Le[oe]=ue?C.image[oe].image:C.image[oe],Le[oe]=Xe(C,Le[oe]);const We=Le[0],Ze=o.convert(C.format,C.colorSpace),He=o.convert(C.type),dt=g(C.internalFormat,Ze,He,C.colorSpace),st=C.isVideoTexture!==!0,Ct=ie.__version===void 0||ne===!0,F=re.dataReady;let Ce=T(C,We);ke(s.TEXTURE_CUBE_MAP,C);let Z;if(lt){st&&Ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,We.width,We.height);for(let oe=0;oe<6;oe++){Z=Le[oe].mipmaps;for(let Re=0;Re<Z.length;Re++){const Te=Z[Re];C.format!==Xn?Ze!==null?st?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,0,0,Te.width,Te.height,Ze,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,dt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,0,0,Te.width,Te.height,Ze,He,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,dt,Te.width,Te.height,0,Ze,He,Te.data)}}}else{if(Z=C.mipmaps,st&&Ct){Z.length>0&&Ce++;const oe=Oe(Le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){st?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le[oe].width,Le[oe].height,Ze,He,Le[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,Le[oe].width,Le[oe].height,0,Ze,He,Le[oe].data);for(let Re=0;Re<Z.length;Re++){const nt=Z[Re].image[oe].image;st?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,0,0,nt.width,nt.height,Ze,He,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,dt,nt.width,nt.height,0,Ze,He,nt.data)}}else{st?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ze,He,Le[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,Ze,He,Le[oe]);for(let Re=0;Re<Z.length;Re++){const Te=Z[Re];st?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,0,0,Ze,He,Te.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,dt,Ze,He,Te.image[oe])}}}m(C)&&p(s.TEXTURE_CUBE_MAP),ie.__version=re.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Pe(I,C,G,ne,re,ie){const Fe=o.convert(G.format,G.colorSpace),be=o.convert(G.type),Ie=g(G.internalFormat,Fe,be,G.colorSpace),lt=n.get(C),ue=n.get(G);if(ue.__renderTarget=C,!lt.__hasExternalTextures){const Le=Math.max(1,C.width>>ie),We=Math.max(1,C.height>>ie);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ie,Ie,Le,We,C.depth,0,Fe,be,null):t.texImage2D(re,ie,Ie,Le,We,0,Fe,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ge(C)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,re,ue.__webglTexture,0,de(C)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,re,ue.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(I,C,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer){const ne=C.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,ie=y(C.stencilBuffer,re),Fe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=de(C);ge(C)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,ie,C.width,C.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,ie,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ie,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,I)}else{const ne=C.textures;for(let re=0;re<ne.length;re++){const ie=ne[re],Fe=o.convert(ie.format,ie.colorSpace),be=o.convert(ie.type),Ie=g(ie.internalFormat,Fe,be,ie.colorSpace),lt=de(C);G&&ge(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Ie,C.width,C.height):ge(C)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Ie,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(C.depthTexture);ne.__renderTarget=C,(!ne.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);const re=ne.__webglTexture,ie=de(C);if(C.depthTexture.format===Ws)ge(C)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(C.depthTexture.format===to)ge(C)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function De(I){const C=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const ne=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ne){const re=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),C.__depthDisposeCallback=re}C.__boundDepthTexture=ne}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ze(C.__webglFramebuffer,I)}else if(G){C.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ne]),C.__webglDepthbuffer[ne]===void 0)C.__webglDepthbuffer[ne]=s.createRenderbuffer(),me(C.__webglDepthbuffer[ne],I,!1);else{const re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),me(C.__webglDepthbuffer,I,!1);else{const ne=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function j(I,C,G){const ne=n.get(I);C!==void 0&&Pe(ne.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&De(I)}function _e(I){const C=I.texture,G=n.get(I),ne=n.get(C);I.addEventListener("dispose",A);const re=I.textures,ie=I.isWebGLCubeRenderTarget===!0,Fe=re.length>1;if(Fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=C.version,a.memory.textures++),ie){G.__webglFramebuffer=[];for(let be=0;be<6;be++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[be]=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)G.__webglFramebuffer[be][Ie]=s.createFramebuffer()}else G.__webglFramebuffer[be]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let be=0;be<C.mipmaps.length;be++)G.__webglFramebuffer[be]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let be=0,Ie=re.length;be<Ie;be++){const lt=n.get(re[be]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let be=0;be<re.length;be++){const Ie=re[be];G.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[be]);const lt=o.convert(Ie.format,Ie.colorSpace),ue=o.convert(Ie.type),Le=g(Ie.internalFormat,lt,ue,Ie.colorSpace,I.isXRRenderTarget===!0),We=de(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Le,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,G.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),me(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ke(s.TEXTURE_CUBE_MAP,C);for(let be=0;be<6;be++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)Pe(G.__webglFramebuffer[be][Ie],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie);else Pe(G.__webglFramebuffer[be],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(C)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let be=0,Ie=re.length;be<Ie;be++){const lt=re[be],ue=n.get(lt);t.bindTexture(s.TEXTURE_2D,ue.__webglTexture),ke(s.TEXTURE_2D,lt),Pe(G.__webglFramebuffer,I,lt,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,0),m(lt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,ne.__webglTexture),ke(be,C),C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)Pe(G.__webglFramebuffer[Ie],I,C,s.COLOR_ATTACHMENT0,be,Ie);else Pe(G.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,be,0);m(C)&&p(be),t.unbindTexture()}I.depthBuffer&&De(I)}function X(I){const C=I.textures;for(let G=0,ne=C.length;G<ne;G++){const re=C[G];if(m(re)){const ie=S(I),Fe=n.get(re).__webglTexture;t.bindTexture(ie,Fe),p(ie),t.unbindTexture()}}}const ce=[],N=[];function Ee(I){if(I.samples>0){if(ge(I)===!1){const C=I.textures,G=I.width,ne=I.height;let re=s.COLOR_BUFFER_BIT;const ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(I),be=C.length>1;if(be)for(let Ie=0;Ie<C.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ie=0;Ie<C.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);const lt=n.get(C[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,G,ne,0,0,G,ne,re,s.NEAREST),l===!0&&(ce.length=0,N.length=0,ce.push(s.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ce.push(ie),N.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<C.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);const lt=n.get(C[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const C=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function de(I){return Math.min(i.maxSamples,I.samples)}function ge(I){const C=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(I){const C=a.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function Xe(I,C){const G=I.colorSpace,ne=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==so&&G!==qi&&(pt.getTransfer(G)===wt?(ne!==Xn||re!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function Oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=z,this.rebindTextures=j,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ge}function cv(s,e){function t(n,i=qi){let o;const a=pt.getTransfer(i);if(n===Ei)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return s.BYTE;if(n===uu)return s.SHORT;if(n===Bo)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===ps)return s.UNSIGNED_INT;if(n===ti)return s.FLOAT;if(n===Ci)return s.HALF_FLOAT;if(n===pu)return s.ALPHA;if(n===mu)return s.RGB;if(n===Xn)return s.RGBA;if(n===gu)return s.LUMINANCE;if(n===xu)return s.LUMINANCE_ALPHA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===to)return s.DEPTH_STENCIL;if(n===xc)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===vu)return s.RG;if(n===yc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===La||n===Ha||n===Da||n===Fa)if(a===wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===La)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===La)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Ol)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Tl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Nl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Pl||n===Il)return a===wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Hl||n===Dl||n===Fl||n===Bl||n===Ul||n===kl||n===zl||n===Gl||n===Vl||n===Wl||n===ql||n===Kl||n===$l)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ll)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===Xl||n===Yl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Ba)return a===wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Zl||n===Jl||n===jl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ba)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class hv extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $e extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dv={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(dv)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new hn,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new b(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mv extends oo{constructor(e,t){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null;const v=new pv,m=t.getContextAttributes();let p=null,S=null;const g=[],y=[],T=new B;let E=null;const A=new wn;A.viewport=new Ot;const P=new wn;P.viewport=new Ot;const _=[A,P],M=new hv;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=g[Y];return le===void 0&&(le=new Vr,g[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=g[Y];return le===void 0&&(le=new Vr,g[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=g[Y];return le===void 0&&(le=new Vr,g[Y]=le),le.getHandSpace()};function L(Y){const le=y.indexOf(Y.inputSource);if(le===-1)return;const Pe=g[le];Pe!==void 0&&(Pe.update(Y.inputSource,Y.frame,c||a),Pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<g.length;Y++){const le=y[Y];le!==null&&(y[Y]=null,g[Y].disconnect(le))}O=null,H=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,S=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",k),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,Pe=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?to:Ws,Pe=m.stencil?eo:ps);const ze={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:o};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(ze),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Yn(u.textureWidth,u.textureHeight,{format:Xn,type:Ei,depthTexture:new Iu(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let le=0;le<Y.removed.length;le++){const Pe=Y.removed[le],me=y.indexOf(Pe);me>=0&&(y[me]=null,g[me].disconnect(Pe))}for(let le=0;le<Y.added.length;le++){const Pe=Y.added[le];let me=y.indexOf(Pe);if(me===-1){for(let De=0;De<g.length;De++)if(De>=y.length){y.push(Pe),me=De;break}else if(y[De]===null){y[De]=Pe,me=De;break}if(me===-1)break}const ze=g[me];ze&&ze.connect(Pe)}}const W=new w,te=new w;function z(Y,le,Pe){W.setFromMatrixPosition(le.matrixWorld),te.setFromMatrixPosition(Pe.matrixWorld);const me=W.distanceTo(te),ze=le.projectionMatrix.elements,De=Pe.projectionMatrix.elements,j=ze[14]/(ze[10]-1),_e=ze[14]/(ze[10]+1),X=(ze[9]+1)/ze[5],ce=(ze[9]-1)/ze[5],N=(ze[8]-1)/ze[0],Ee=(De[8]+1)/De[0],de=j*N,ge=j*Ee,ye=me/(-N+Ee),Xe=ye*-N;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xe),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ze[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Oe=j+ye,I=_e+ye,C=de-Xe,G=ge+(me-Xe),ne=X*_e/I*Oe,re=ce*_e/I*Oe;Y.projectionMatrix.makePerspective(C,G,ne,re,Oe,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let le=Y.near,Pe=Y.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),M.near=P.near=A.near=le,M.far=P.far=A.far=Pe,(O!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,H=M.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const me=Y.parent,ze=M.cameras;he(M,me);for(let De=0;De<ze.length;De++)he(ze[De],me);ze.length===2?z(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),Me(Y,M,me)};function Me(Y,le,Pe){Pe===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ql*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let pe=null;function ke(Y,le){if(h=le.getViewerPose(c||a),x=le,h!==null){const Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let me=!1;Pe.length!==M.cameras.length&&(M.cameras.length=0,me=!0);for(let De=0;De<Pe.length;De++){const j=Pe[De];let _e=null;if(f!==null)_e=f.getViewport(j);else{const ce=d.getViewSubImage(u,j);_e=ce.viewport,De===0&&(e.setRenderTargetTextures(S,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(S))}let X=_[De];X===void 0&&(X=new wn,X.layers.enable(De),X.viewport=new Ot,_[De]=X),X.matrix.fromArray(j.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(j.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(_e.x,_e.y,_e.width,_e.height),De===0&&(M.matrix.copy(X.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),me===!0&&M.cameras.push(X)}const ze=i.enabledFeatures;if(ze&&ze.includes("depth-sensing")){const De=d.getDepthInformation(Pe[0]);De&&De.isValid&&De.texture&&v.init(e,De,i.renderState)}}for(let Pe=0;Pe<g.length;Pe++){const me=y[Pe],ze=g[Pe];me!==null&&ze!==void 0&&ze.update(me,le,c||a)}pe&&pe(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}const Ye=new Pu;Ye.setAnimationLoop(ke),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}}const as=new Un,gv=new bt;function xv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Au(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,g,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),x(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,S,g):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),g=S.envMap,y=S.envMapRotation;g&&(m.envMap.value=g,as.copy(y),as.x*=-1,as.y*=-1,as.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(as)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,g){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=g*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vv(s,e,t,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,g){const y=g.program;n.uniformBlockBinding(S,y)}function c(S,g){let y=i[S.id];y===void 0&&(x(S),y=h(S),i[S.id]=y,S.addEventListener("dispose",m));const T=g.program;n.updateUBOMapping(S,T);const E=e.render.frame;o[S.id]!==E&&(u(S),o[S.id]=E)}function h(S){const g=d();S.__bindingPointIndex=g;const y=s.createBuffer(),T=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,y),y}function d(){for(let S=0;S<r;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const g=i[S.id],y=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let E=0,A=y.length;E<A;E++){const P=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,M=P.length;_<M;_++){const O=P[_];if(f(O,E,_,T)===!0){const H=O.__offset,L=Array.isArray(O.value)?O.value:[O.value];let k=0;for(let V=0;V<L.length;V++){const W=L[V],te=v(W);typeof W=="number"||typeof W=="boolean"?(O.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,H+k,O.__data)):W.isMatrix3?(O.__data[0]=W.elements[0],O.__data[1]=W.elements[1],O.__data[2]=W.elements[2],O.__data[3]=0,O.__data[4]=W.elements[3],O.__data[5]=W.elements[4],O.__data[6]=W.elements[5],O.__data[7]=0,O.__data[8]=W.elements[6],O.__data[9]=W.elements[7],O.__data[10]=W.elements[8],O.__data[11]=0):(W.toArray(O.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,g,y,T){const E=S.value,A=g+"_"+y;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function x(S){const g=S.uniforms;let y=0;const T=16;for(let A=0,P=g.length;A<P;A++){const _=Array.isArray(g[A])?g[A]:[g[A]];for(let M=0,O=_.length;M<O;M++){const H=_[M],L=Array.isArray(H.value)?H.value:[H.value];for(let k=0,V=L.length;k<V;k++){const W=L[k],te=v(W),z=y%T,he=z%te.boundary,Me=z+he;y+=he,Me!==0&&T-Me<te.storage&&(y+=T-Me),H.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=te.storage}}}const E=y%T;return E>0&&(y+=T-E),S.__size=y,S.__cache={},this}function v(S){const g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=48,g.storage=48):S.isMatrix4?(g.boundary=64,g.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),g}function m(S){const g=S.target;g.removeEventListener("dispose",m);const y=a.indexOf(g.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete o[g.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},o={}}return{bind:l,update:c,dispose:p}}class yv{constructor(e={}){const{canvas:t=lp(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=$i,this.toneMappingExposure=1;const y=this;let T=!1,E=0,A=0,P=null,_=-1,M=null;const O=new Ot,H=new Ot;let L=null;const k=new Ne(0);let V=0,W=t.width,te=t.height,z=1,he=null,Me=null;const pe=new Ot(0,0,W,te),ke=new Ot(0,0,W,te);let Ye=!1;const Y=new bc;let le=!1,Pe=!1;const me=new bt,ze=new bt,De=new w,j=new Ot,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function ce(){return P===null?z:1}let N=n;function Ee(R,U){return t.getContext(R,U)}try{const R={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uc}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){const U="webgl2";if(N=Ee(U,R),N===null)throw Ee(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let de,ge,ye,Xe,Oe,I,C,G,ne,re,ie,Fe,be,Ie,lt,ue,Le,We,Ze,He,dt,st,Ct,F;function Ce(){de=new Cg(N),de.init(),st=new cv(N,de),ge=new vg(N,de,e,st),ye=new av(N,de),ge.reverseDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),Xe=new Tg(N),Oe=new qx,I=new lv(N,de,ye,Oe,ge,st,Xe),C=new Sg(y),G=new bg(y),ne=new Lp(N),Ct=new gg(N,ne),re=new wg(N,ne,Xe,Ct),ie=new Rg(N,re,ne,Xe),Ze=new Ag(N,ge,I),ue=new yg(Oe),Fe=new Wx(y,C,G,de,ge,Ct,ue),be=new xv(y,Oe),Ie=new $x,lt=new Qx(de),We=new mg(y,C,G,ye,ie,f,l),Le=new sv(y,ie,ge),F=new vv(N,Xe,ge,ye),He=new xg(N,de,Xe),dt=new Eg(N,de,Xe),Xe.programs=Fe.programs,y.capabilities=ge,y.extensions=de,y.properties=Oe,y.renderLists=Ie,y.shadowMap=Le,y.state=ye,y.info=Xe}Ce();const Z=new mv(y,N);this.xr=Z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=de.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=de.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(W,te,!1))},this.getSize=function(R){return R.set(W,te)},this.setSize=function(R,U,K=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,te=U,t.width=Math.floor(R*z),t.height=Math.floor(U*z),K===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(W*z,te*z).floor()},this.setDrawingBufferSize=function(R,U,K){W=R,te=U,z=K,t.width=Math.floor(R*K),t.height=Math.floor(U*K),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(pe)},this.setViewport=function(R,U,K,q){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,U,K,q),ye.viewport(O.copy(pe).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,U,K,q){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,U,K,q),ye.scissor(H.copy(ke).multiplyScalar(z).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){ye.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){he=R},this.setTransparentSort=function(R){Me=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(R=!0,U=!0,K=!0){let q=0;if(R){let D=!1;if(P!==null){const xe=P.texture.format;D=xe===Sc||xe===yc||xe===vc}if(D){const xe=P.texture.type,Ae=xe===Ei||xe===ps||xe===Bo||xe===eo||xe===mc||xe===gc,Be=We.getClearColor(),Ge=We.getClearAlpha(),je=Be.r,it=Be.g,Ue=Be.b;Ae?(x[0]=je,x[1]=it,x[2]=Ue,x[3]=Ge,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=je,v[1]=it,v[2]=Ue,v[3]=Ge,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}U&&(q|=N.DEPTH_BUFFER_BIT),K&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ie.dispose(),lt.dispose(),Oe.dispose(),C.dispose(),G.dispose(),ie.dispose(),Ct.dispose(),F.dispose(),Fe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",uo),Z.removeEventListener("sessionend",fo),Zn.stop()};function oe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Xe.autoReset,U=Le.enabled,K=Le.autoUpdate,q=Le.needsUpdate,D=Le.type;Ce(),Xe.autoReset=R,Le.enabled=U,Le.autoUpdate=K,Le.needsUpdate=q,Le.type=D}function Te(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){const U=R.target;U.removeEventListener("dispose",nt),Lt(U)}function Lt(R){Kt(R),Oe.remove(R)}function Kt(R){const U=Oe.get(R).programs;U!==void 0&&(U.forEach(function(K){Fe.releaseProgram(K)}),R.isShaderMaterial&&Fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,K,q,D,xe){U===null&&(U=_e);const Ae=D.isMesh&&D.matrixWorld.determinant()<0,Be=ir(R,U,K,q,D);ye.setMaterial(q,Ae);let Ge=K.index,je=1;if(q.wireframe===!0){if(Ge=re.getWireframeAttribute(K),Ge===void 0)return;je=2}const it=K.drawRange,Ue=K.attributes.position;let et=it.start*je,vt=(it.start+it.count)*je;xe!==null&&(et=Math.max(et,xe.start*je),vt=Math.min(vt,(xe.start+xe.count)*je)),Ge!==null?(et=Math.max(et,0),vt=Math.min(vt,Ge.count)):Ue!=null&&(et=Math.max(et,0),vt=Math.min(vt,Ue.count));const Tt=vt-et;if(Tt<0||Tt===1/0)return;Ct.setup(D,q,Be,K,Ge);let nn,ft=He;if(Ge!==null&&(nn=ne.get(Ge),ft=dt,ft.setIndex(nn)),D.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*ce()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(D.isLine){let qe=q.linewidth;qe===void 0&&(qe=1),ye.setLineWidth(qe*ce()),D.isLineSegments?ft.setMode(N.LINES):D.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else D.isPoints?ft.setMode(N.POINTS):D.isSprite&&ft.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ft.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))ft.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const qe=D._multiDrawStarts,An=D._multiDrawCounts,xt=D._multiDrawCount,pn=Ge?ne.get(Ge).bytesPerElement:1,li=Oe.get(q).currentProgram.getUniforms();for(let Dt=0;Dt<xt;Dt++)li.setValue(N,"_gl_DrawID",Dt),ft.render(qe[Dt]/pn,An[Dt])}else if(D.isInstancedMesh)ft.renderInstances(et,Tt,D.count);else if(K.isInstancedBufferGeometry){const qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,An=Math.min(K.instanceCount,qe);ft.renderInstances(et,Tt,An)}else ft.render(et,Tt)};function Qe(R,U,K){R.transparent===!0&&R.side===Pt&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Jn(R,U,K),R.side=Zi,R.needsUpdate=!0,Jn(R,U,K),R.side=Pt):Jn(R,U,K)}this.compile=function(R,U,K=null){K===null&&(K=R),p=lt.get(K),p.init(U),g.push(p),K.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),R!==K&&R.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const q=new Set;return R.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const xe=D.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const Be=xe[Ae];Qe(Be,K,D),q.add(Be)}else Qe(xe,K,D),q.add(xe)}),g.pop(),p=null,q},this.compileAsync=function(R,U,K=null){const q=this.compile(R,U,K);return new Promise(D=>{function xe(){if(q.forEach(function(Ae){Oe.get(Ae).currentProgram.isReady()&&q.delete(Ae)}),q.size===0){D(R);return}setTimeout(xe,10)}de.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let fn=null;function Tn(R){fn&&fn(R)}function uo(){Zn.stop()}function fo(){Zn.start()}const Zn=new Pu;Zn.setAnimationLoop(Tn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(R){fn=R,Z.setAnimationLoop(R),R===null?Zn.stop():Zn.start()},Z.addEventListener("sessionstart",uo),Z.addEventListener("sessionend",fo),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(U),U=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,U,P),p=lt.get(R,g.length),p.init(U),g.push(p),ze.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(ze),Pe=this.localClippingEnabled,le=ue.init(this.clippingPlanes,Pe),m=Ie.get(R,S.length),m.init(),S.push(m),Z.enabled===!0&&Z.isPresenting===!0){const xe=y.xr.getDepthSensingMesh();xe!==null&&Oi(xe,U,-1/0,y.sortObjects)}Oi(R,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(he,Me),X=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,X&&We.addToRenderList(m,R),this.info.render.frame++,le===!0&&ue.beginShadows();const K=p.state.shadowsArray;Le.render(K,R,U),le===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,D=m.transmissive;if(p.setupLights(),U.isArrayCamera){const xe=U.cameras;if(D.length>0)for(let Ae=0,Be=xe.length;Ae<Be;Ae++){const Ge=xe[Ae];oi(q,D,R,Ge)}X&&We.render(R);for(let Ae=0,Be=xe.length;Ae<Be;Ae++){const Ge=xe[Ae];Qi(m,R,Ge,Ge.viewport)}}else D.length>0&&oi(q,D,R,U),X&&We.render(R),Qi(m,R,U);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,U),Ct.resetDefaultState(),_=-1,M=null,g.pop(),g.length>0?(p=g[g.length-1],le===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Oi(R,U,K,q){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){q&&j.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ze);const Ae=ie.update(R),Be=R.material;Be.visible&&m.push(R,Ae,Be,K,j.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const Ae=ie.update(R),Be=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),j.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),j.copy(Ae.boundingSphere.center)),j.applyMatrix4(R.matrixWorld).applyMatrix4(ze)),Array.isArray(Be)){const Ge=Ae.groups;for(let je=0,it=Ge.length;je<it;je++){const Ue=Ge[je],et=Be[Ue.materialIndex];et&&et.visible&&m.push(R,Ae,et,K,j.z,Ue)}}else Be.visible&&m.push(R,Ae,Be,K,j.z,null)}}const xe=R.children;for(let Ae=0,Be=xe.length;Ae<Be;Ae++)Oi(xe[Ae],U,K,q)}function Qi(R,U,K,q){const D=R.opaque,xe=R.transmissive,Ae=R.transparent;p.setupLightsView(K),le===!0&&ue.setGlobalState(y.clippingPlanes,K),q&&ye.viewport(O.copy(q)),D.length>0&&Ss(D,U,K),xe.length>0&&Ss(xe,U,K),Ae.length>0&&Ss(Ae,U,K),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function oi(R,U,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Ci:Ei,minFilter:us,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const xe=p.state.transmissionRenderTarget[q.id],Ae=q.viewport||O;xe.setSize(Ae.z,Ae.w);const Be=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(k),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),X&&We.render(K);const Ge=y.toneMapping;y.toneMapping=$i;const je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),le===!0&&ue.setGlobalState(y.clippingPlanes,q),Ss(R,K,q),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),de.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ue=0,et=U.length;Ue<et;Ue++){const vt=U[Ue],Tt=vt.object,nn=vt.geometry,ft=vt.material,qe=vt.group;if(ft.side===Pt&&Tt.layers.test(q.layers)){const An=ft.side;ft.side=cn,ft.needsUpdate=!0,ai(Tt,K,q,nn,ft,qe),ft.side=An,ft.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}y.setRenderTarget(Be),y.setClearColor(k,V),je!==void 0&&(q.viewport=je),y.toneMapping=Ge}function Ss(R,U,K){const q=U.isScene===!0?U.overrideMaterial:null;for(let D=0,xe=R.length;D<xe;D++){const Ae=R[D],Be=Ae.object,Ge=Ae.geometry,je=q===null?Ae.material:q,it=Ae.group;Be.layers.test(K.layers)&&ai(Be,U,K,Ge,je,it)}}function ai(R,U,K,q,D,xe){R.onBeforeRender(y,U,K,q,D,xe),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),D.onBeforeRender(y,U,K,q,R,xe),D.transparent===!0&&D.side===Pt&&D.forceSinglePass===!1?(D.side=cn,D.needsUpdate=!0,y.renderBufferDirect(K,U,q,D,R,xe),D.side=Zi,D.needsUpdate=!0,y.renderBufferDirect(K,U,q,D,R,xe),D.side=Pt):y.renderBufferDirect(K,U,q,D,R,xe),R.onAfterRender(y,U,K,q,D,xe)}function Jn(R,U,K){U.isScene!==!0&&(U=_e);const q=Oe.get(R),D=p.state.lights,xe=p.state.shadowsArray,Ae=D.state.version,Be=Fe.getParameters(R,D.state,xe,U,K),Ge=Fe.getProgramCacheKey(Be);let je=q.programs;q.environment=R.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(R.isMeshStandardMaterial?G:C).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",nt),je=new Map,q.programs=je);let it=je.get(Ge);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Ae)return Yo(R,Be),it}else Be.uniforms=Fe.getUniforms(R),R.onBeforeCompile(Be,y),it=Fe.acquireProgram(Be,Ge),je.set(Ge,it),q.uniforms=Be.uniforms;const Ue=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),Yo(R,Be),q.needsLights=Gt(R),q.lightsStateVersion=Ae,q.needsLights&&(Ue.ambientLightColor.value=D.state.ambient,Ue.lightProbe.value=D.state.probe,Ue.directionalLights.value=D.state.directional,Ue.directionalLightShadows.value=D.state.directionalShadow,Ue.spotLights.value=D.state.spot,Ue.spotLightShadows.value=D.state.spotShadow,Ue.rectAreaLights.value=D.state.rectArea,Ue.ltc_1.value=D.state.rectAreaLTC1,Ue.ltc_2.value=D.state.rectAreaLTC2,Ue.pointLights.value=D.state.point,Ue.pointLightShadows.value=D.state.pointShadow,Ue.hemisphereLights.value=D.state.hemi,Ue.directionalShadowMap.value=D.state.directionalShadowMap,Ue.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ue.spotShadowMap.value=D.state.spotShadowMap,Ue.spotLightMatrix.value=D.state.spotLightMatrix,Ue.spotLightMap.value=D.state.spotLightMap,Ue.pointShadowMap.value=D.state.pointShadowMap,Ue.pointShadowMatrix.value=D.state.pointShadowMatrix),q.currentProgram=it,q.uniformsList=null,it}function _s(R){if(R.uniformsList===null){const U=R.currentProgram.getUniforms();R.uniformsList=Ua.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Yo(R,U){const K=Oe.get(R);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function ir(R,U,K,q,D){U.isScene!==!0&&(U=_e),I.resetTextureUnits();const xe=U.fog,Ae=q.isMeshStandardMaterial?U.environment:null,Be=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:so,Ge=(q.isMeshStandardMaterial?G:C).get(q.envMap||Ae),je=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,it=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color;let Tt=$i;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=y.toneMapping);const nn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ft=nn!==void 0?nn.length:0,qe=Oe.get(q),An=p.state.lights;if(le===!0&&(Pe===!0||R!==M)){const mn=R===M&&q.id===_;ue.setState(q,R,mn)}let xt=!1;q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==An.state.version||qe.outputColorSpace!==Be||D.isBatchedMesh&&qe.batching===!1||!D.isBatchedMesh&&qe.batching===!0||D.isBatchedMesh&&qe.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&qe.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&qe.instancing===!1||!D.isInstancedMesh&&qe.instancing===!0||D.isSkinnedMesh&&qe.skinning===!1||!D.isSkinnedMesh&&qe.skinning===!0||D.isInstancedMesh&&qe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&qe.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&qe.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&qe.instancingMorph===!1&&D.morphTexture!==null||qe.envMap!==Ge||q.fog===!0&&qe.fog!==xe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ue.numPlanes||qe.numIntersection!==ue.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==it||qe.morphTargets!==Ue||qe.morphNormals!==et||qe.morphColors!==vt||qe.toneMapping!==Tt||qe.morphTargetsCount!==ft)&&(xt=!0):(xt=!0,qe.__version=q.version);let pn=qe.currentProgram;xt===!0&&(pn=Jn(q,U,D));let li=!1,Dt=!1,Pi=!1;const At=pn.getUniforms(),Rn=qe.uniforms;if(ye.useProgram(pn.program)&&(li=!0,Dt=!0,Pi=!0),q.id!==_&&(_=q.id,Dt=!0),li||M!==R){ye.buffers.depth.getReversed()?(me.copy(R.projectionMatrix),hp(me),dp(me),At.setValue(N,"projectionMatrix",me)):At.setValue(N,"projectionMatrix",R.projectionMatrix),At.setValue(N,"viewMatrix",R.matrixWorldInverse);const On=At.map.cameraPosition;On!==void 0&&On.setValue(N,De.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&At.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Dt=!0,Pi=!0)}if(D.isSkinnedMesh){At.setOptional(N,D,"bindMatrix"),At.setOptional(N,D,"bindMatrixInverse");const mn=D.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),At.setValue(N,"boneTexture",mn.boneTexture,I))}D.isBatchedMesh&&(At.setOptional(N,D,"batchingTexture"),At.setValue(N,"batchingTexture",D._matricesTexture,I),At.setOptional(N,D,"batchingIdTexture"),At.setValue(N,"batchingIdTexture",D._indirectTexture,I),At.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null&&At.setValue(N,"batchingColorTexture",D._colorsTexture,I));const Ii=K.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&Ze.update(D,K,pn),(Dt||qe.receiveShadow!==D.receiveShadow)&&(qe.receiveShadow=D.receiveShadow,At.setValue(N,"receiveShadow",D.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rn.envMap.value=Ge,Rn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),Dt&&(At.setValue(N,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&ri(Rn,Pi),xe&&q.fog===!0&&be.refreshFogUniforms(Rn,xe),be.refreshMaterialUniforms(Rn,q,z,te,p.state.transmissionRenderTarget[R.id]),Ua.upload(N,_s(qe),Rn,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ua.upload(N,_s(qe),Rn,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(N,"center",D.center),At.setValue(N,"modelViewMatrix",D.modelViewMatrix),At.setValue(N,"normalMatrix",D.normalMatrix),At.setValue(N,"modelMatrix",D.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const mn=q.uniformsGroups;for(let On=0,Pn=mn.length;On<Pn;On++){const po=mn[On];F.update(po,pn),F.bind(po,pn)}}return pn}function ri(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function Gt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,U,K){Oe.get(R.texture).__webglTexture=U,Oe.get(R.depthTexture).__webglTexture=K;const q=Oe.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=K===void 0,q.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,U){const K=Oe.get(R);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,K=0){P=R,E=U,A=K;let q=!0,D=null,xe=!1,Ae=!1;if(R){const Ge=Oe.get(R);if(Ge.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(Ge.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ge.__hasExternalTextures)I.rebindTextures(R,Oe.get(R.texture).__webglTexture,Oe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ue=R.depthTexture;if(Ge.__boundDepthTexture!==Ue){if(Ue!==null&&Oe.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ae=!0);const it=Oe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[U])?D=it[U][K]:D=it[U],xe=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?D=Oe.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?D=it[K]:D=it,O.copy(R.viewport),H.copy(R.scissor),L=R.scissorTest}else O.copy(pe).multiplyScalar(z).floor(),H.copy(ke).multiplyScalar(z).floor(),L=Ye;if(ye.bindFramebuffer(N.FRAMEBUFFER,D)&&q&&ye.drawBuffers(R,D),ye.viewport(O),ye.scissor(H),ye.setScissorTest(L),xe){const Ge=Oe.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ge.__webglTexture,K)}else if(Ae){const Ge=Oe.get(R.texture),je=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,K||0,je)}_=-1},this.readRenderTargetPixels=function(R,U,K,q,D,xe,Ae){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Be=Be[Ae]),Be){ye.bindFramebuffer(N.FRAMEBUFFER,Be);try{const Ge=R.texture,je=Ge.format,it=Ge.type;if(!ge.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-q&&K>=0&&K<=R.height-D&&N.readPixels(U,K,q,D,st.convert(je),st.convert(it),xe)}finally{const Ge=P!==null?Oe.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,U,K,q,D,xe,Ae){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Be=Be[Ae]),Be){const Ge=R.texture,je=Ge.format,it=Ge.type;if(!ge.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=R.width-q&&K>=0&&K<=R.height-D){ye.bindFramebuffer(N.FRAMEBUFFER,Be);const Ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),N.readPixels(U,K,q,D,st.convert(je),st.convert(it),0);const et=P!==null?Oe.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,et);const vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cp(N,vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(Ue),N.deleteSync(vt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,U=null,K=0){R.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-K),D=Math.floor(R.image.width*q),xe=Math.floor(R.image.height*q),Ae=U!==null?U.x:0,Be=U!==null?U.y:0;I.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Ae,Be,D,xe),ye.unbindTexture()},this.copyTextureToTexture=function(R,U,K=null,q=null,D=0){R.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],U=arguments[2],D=arguments[3]||0,K=null);let xe,Ae,Be,Ge,je,it,Ue,et,vt;const Tt=R.isCompressedTexture?R.mipmaps[D]:R.image;K!==null?(xe=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Be=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,je=K.min.y,it=K.isBox3?K.min.z:0):(xe=Tt.width,Ae=Tt.height,Be=Tt.depth||1,Ge=0,je=0,it=0),q!==null?(Ue=q.x,et=q.y,vt=q.z):(Ue=0,et=0,vt=0);const nn=st.convert(U.format),ft=st.convert(U.type);let qe;U.isData3DTexture?(I.setTexture3D(U,0),qe=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),qe=N.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),qe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const An=N.getParameter(N.UNPACK_ROW_LENGTH),xt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pn=N.getParameter(N.UNPACK_SKIP_PIXELS),li=N.getParameter(N.UNPACK_SKIP_ROWS),Dt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,it);const Pi=R.isDataArrayTexture||R.isData3DTexture,At=U.isDataArrayTexture||U.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Rn=Oe.get(R),Ii=Oe.get(U),mn=Oe.get(Rn.__renderTarget),On=Oe.get(Ii.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Pn=0;Pn<Be;Pn++)Pi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(R).__webglTexture,D,it+Pn),R.isDepthTexture?(At&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,D,vt+Pn),N.blitFramebuffer(Ge,je,xe,Ae,Ue,et,xe,Ae,N.DEPTH_BUFFER_BIT,N.NEAREST)):At?N.copyTexSubImage3D(qe,D,Ue,et,vt+Pn,Ge,je,xe,Ae):N.copyTexSubImage2D(qe,D,Ue,et,vt+Pn,Ge,je,xe,Ae);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else At?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(qe,D,Ue,et,vt,xe,Ae,Be,nn,ft,Tt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(qe,D,Ue,et,vt,xe,Ae,Be,nn,Tt.data):N.texSubImage3D(qe,D,Ue,et,vt,xe,Ae,Be,nn,ft,Tt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,D,Ue,et,xe,Ae,nn,ft,Tt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,D,Ue,et,Tt.width,Tt.height,nn,Tt.data):N.texSubImage2D(N.TEXTURE_2D,D,Ue,et,xe,Ae,nn,ft,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,An),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pn),N.pixelStorei(N.UNPACK_SKIP_ROWS,li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Dt),D===0&&U.generateMipmaps&&N.generateMipmap(qe),ye.unbindTexture()},this.copyTextureToTexture3D=function(R,U,K=null,q=null,D=0){return R.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,q=arguments[1]||null,R=arguments[2],U=arguments[3],D=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,U,K,q,D)},this.initRenderTarget=function(R){Oe.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,ye.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class Ec{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new Ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fu extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sv extends hn{constructor(e=null,t=1,n=1,i,o,a,r,l,c=En,h=En,d,u){super(null,a,r,l,c,h,i,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vd extends ln{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new bt,yd=new bt,wa=[],Sd=new gs,_v=new bt,bo=new b,Co=new xs;class Bu extends b{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_v)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Sd.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Sd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Co.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,a=e*o+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Fs),yd.multiplyMatrices(n,Fs),bo.matrixWorld=yd,bo.raycast(e,wa);for(let a=0,r=wa.length;a<r;a++){const l=wa[a];l.instanceId=o,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sv(new Float32Array(i*this.count),i,this.count,xc,ti));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=i*e;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Mv extends ro{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _d=new bt,nc=new _c,Ea=new xs,Ta=new w;class bv extends Wt{constructor(e=new qt,t=new Mv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=o,e.ray.intersectsSphere(Ea)===!1)return;_d.copy(i).invert(),nc.copy(e.ray).applyMatrix4(_d);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=u,v=f;x<v;x++){const m=c.getX(x);Ta.fromBufferAttribute(d,m),Md(Ta,m,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=u,v=f;x<v;x++)Ta.fromBufferAttribute(d,x),Md(Ta,x,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Md(s,e,t,n,i,o,a){const r=nc.distanceSqToPoint(s);if(r<t){const l=new w;nc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mt extends hn{constructor(e,t,n,i,o,a,r,l,c){super(e,t,n,i,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const o=n.length;let a;t?a=t:a=e*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=t||(a.isVector2?new B:new w);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new w,i=[],o=[],a=[],r=new w,l=new bt;for(let f=0;f<=e;f++){const x=f/e;i[f]=this.getTangentAt(x,new w)}o[0]=new w,a[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(i[f-1],i[f]),r.length()>Number.EPSILON){r.normalize();const x=Math.acos(tn(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,x))}a[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(tn(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(r.crossVectors(o[0],o[e]))>0&&(f=-f);for(let x=1;x<=e;x++)o[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],o[x])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tc extends si{constructor(e=0,t=0,n=1,i=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new B){const n=t,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(a?o=0:o=i),this.aClockwise===!0&&!a&&(o===i?o=-i:o=o-i);const r=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cv extends Tc{constructor(e,t,n,i,o,a){super(e,t,n,n,i,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ac(){let s=0,e=0,t=0,n=0;function i(o,a,r,l){s=o,e=r,t=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){i(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,d){let u=(a-o)/c-(r-o)/(c+h)+(r-a)/h,f=(r-a)/h-(l-a)/(h+d)+(l-r)/d;u*=h,f*=h,i(a,r,u,f)},calc:function(o){const a=o*o,r=a*o;return s+e*o+t*a+n*r}}}const Aa=new w,Wr=new Ac,qr=new Ac,Kr=new Ac;class vs extends si{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,o=i.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%o]:(Aa.subVectors(i[0],i[1]).add(i[0]),c=Aa);const d=i[r%o],u=i[(r+1)%o];if(this.closed||r+2<o?h=i[(r+2)%o]:(Aa.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Wr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,v,m),qr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,v,m),Kr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Wr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),qr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Kr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wr.calc(l),qr.calc(l),Kr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bd(s,e,t,n,i){const o=(n-e)*.5,a=(i-t)*.5,r=s*s,l=s*r;return(2*t-2*n+o+a)*l+(-3*t+3*n-2*o-a)*r+o*s+t}function wv(s,e){const t=1-s;return t*t*e}function Ev(s,e){return 2*(1-s)*s*e}function Tv(s,e){return s*s*e}function Lo(s,e,t,n){return wv(s,e)+Ev(s,t)+Tv(s,n)}function Av(s,e){const t=1-s;return t*t*t*e}function Rv(s,e){const t=1-s;return 3*t*t*s*e}function Ov(s,e){return 3*(1-s)*s*s*e}function Pv(s,e){return s*s*s*e}function Ho(s,e,t,n,i){return Av(s,e)+Rv(s,t)+Ov(s,n)+Pv(s,i)}class Uu extends si{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Ho(e,i.x,o.x,a.x,r.x),Ho(e,i.y,o.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ku extends si{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Ho(e,i.x,o.x,a.x,r.x),Ho(e,i.y,o.y,a.y,r.y),Ho(e,i.z,o.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zu extends si{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iv extends si{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends si{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(Lo(e,i.x,o.x,a.x),Lo(e,i.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vu extends si{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(Lo(e,i.x,o.x,a.x),Lo(e,i.y,o.y,a.y),Lo(e,i.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wu extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new B){const n=t,i=this.points,o=(i.length-1)*e,a=Math.floor(o),r=o-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(bd(r,l.x,c.x,h.x,d.x),bd(r,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new B().fromArray(i))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:Cv,CatmullRomCurve3:vs,CubicBezierCurve:Uu,CubicBezierCurve3:ku,EllipseCurve:Tc,LineCurve:zu,LineCurve3:Iv,QuadraticBezierCurve:Gu,QuadraticBezierCurve3:Vu,SplineCurve:Wu});class Nv extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const a=i[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const a=o[i],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ga[i.type]().fromJSON(i))}return this}}class ic extends Nv{constructor(e){super(),this.type="Path",this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new zu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const o=new Gu(this.currentPoint.clone(),new B(e,t),new B(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,a){const r=new Uu(this.currentPoint.clone(),new B(e,t),new B(n,i),new B(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,i,o,a),this}absarc(e,t,n,i,o,a){return this.absellipse(e,t,n,n,i,o,a),this}ellipse(e,t,n,i,o,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,o,a,r,l),this}absellipse(e,t,n,i,o,a,r,l){const c=new Tc(e,t,n,i,o,a,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xt extends qt{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tn(i,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],h=1/t,d=new w,u=new B,f=new w,x=new w,v=new w;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let S=0;S<=t;S++){const g=n+S*h*i,y=Math.sin(g),T=Math.cos(g);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*T,a.push(d.x,d.y,d.z),u.x=S/t,u.y=E/(e.length-1),r.push(u.x,u.y);const A=l[3*E+0]*y,P=l[3*E+1],_=l[3*E+0]*T;c.push(A,P,_)}}for(let S=0;S<t;S++)for(let g=0;g<e.length-1;g++){const y=g+S*e.length,T=y,E=y+e.length,A=y+e.length+1,P=y+1;o.push(T,E,P),o.push(A,P,E)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(r,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.points,e.segments,e.phiStart,e.phiLength)}}class Rc extends Xt{constructor(e=1,t=1,n=4,i=8){const o=new ic;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Rc(e.radius,e.length,e.capSegments,e.radialSegments)}}class ni extends qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],a=[],r=[],l=[],c=new w,h=new B;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ee extends qt{constructor(e=1,t=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],d=[],u=[],f=[];let x=0;const v=[],m=n/2;let p=0;S(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function S(){const y=new w,T=new w;let E=0;const A=(t-e)/n;for(let P=0;P<=o;P++){const _=[],M=P/o,O=M*(t-e)+e;for(let H=0;H<=i;H++){const L=H/i,k=L*l+r,V=Math.sin(k),W=Math.cos(k);T.x=O*V,T.y=-M*n+m,T.z=O*W,d.push(T.x,T.y,T.z),y.set(V,A,W).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-M),_.push(x++)}v.push(_)}for(let P=0;P<i;P++)for(let _=0;_<o;_++){const M=v[_][P],O=v[_+1][P],H=v[_+1][P+1],L=v[_][P+1];(e>0||_!==0)&&(h.push(M,O,L),E+=3),(t>0||_!==o-1)&&(h.push(O,H,L),E+=3)}c.addGroup(p,E,0),p+=E}function g(y){const T=x,E=new B,A=new w;let P=0;const _=y===!0?e:t,M=y===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),x++;const O=x;for(let H=0;H<=i;H++){const k=H/i*l+r,V=Math.cos(k),W=Math.sin(k);A.x=_*W,A.y=m*M,A.z=_*V,d.push(A.x,A.y,A.z),u.push(0,M,0),E.x=V*.5+.5,E.y=W*.5*M+.5,f.push(E.x,E.y),x++}for(let H=0;H<i;H++){const L=T+H,k=O+H;y===!0?h.push(k,k+1,L):h.push(k+1,k,L),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ee(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Si extends ee{constructor(e=1,t=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new Si(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qo extends qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],a=[];r(i),c(n),h(),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(o.slice(),3)),this.setAttribute("uv",new ut(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(S){const g=new w,y=new w,T=new w;for(let E=0;E<t.length;E+=3)f(t[E+0],g),f(t[E+1],y),f(t[E+2],T),l(g,y,T,S)}function l(S,g,y,T){const E=T+1,A=[];for(let P=0;P<=E;P++){A[P]=[];const _=S.clone().lerp(y,P/E),M=g.clone().lerp(y,P/E),O=E-P;for(let H=0;H<=O;H++)H===0&&P===E?A[P][H]=_:A[P][H]=_.clone().lerp(M,H/O)}for(let P=0;P<E;P++)for(let _=0;_<2*(E-P)-1;_++){const M=Math.floor(_/2);_%2===0?(u(A[P][M+1]),u(A[P+1][M]),u(A[P][M])):(u(A[P][M+1]),u(A[P+1][M+1]),u(A[P+1][M]))}}function c(S){const g=new w;for(let y=0;y<o.length;y+=3)g.x=o[y+0],g.y=o[y+1],g.z=o[y+2],g.normalize().multiplyScalar(S),o[y+0]=g.x,o[y+1]=g.y,o[y+2]=g.z}function h(){const S=new w;for(let g=0;g<o.length;g+=3){S.x=o[g+0],S.y=o[g+1],S.z=o[g+2];const y=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;a.push(y,1-T)}x(),d()}function d(){for(let S=0;S<a.length;S+=6){const g=a[S+0],y=a[S+2],T=a[S+4],E=Math.max(g,y,T),A=Math.min(g,y,T);E>.9&&A<.1&&(g<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function u(S){o.push(S.x,S.y,S.z)}function f(S,g){const y=S*3;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function x(){const S=new w,g=new w,y=new w,T=new w,E=new B,A=new B,P=new B;for(let _=0,M=0;_<o.length;_+=9,M+=6){S.set(o[_+0],o[_+1],o[_+2]),g.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),T.copy(S).add(g).add(y).divideScalar(3);const O=m(T);v(E,M+0,S,O),v(A,M+2,g,O),v(P,M+4,y,O)}}function v(S,g,y,T){T<0&&S.x===1&&(a[g]=S.x-1),y.x===0&&y.z===0&&(a[g]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.vertices,e.indices,e.radius,e.details)}}class Oc extends qo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oc(e.radius,e.detail)}}class Pc extends ic{constructor(e){super(e),this.uuid=ao(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ic().fromJSON(i))}return this}}const Lv={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let o=qu(s,0,i,t,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,h,d,u,f;if(n&&(o=Uv(s,e,o,t)),s.length>80*t){r=c=s[0],l=h=s[1];for(let x=t;x<i;x+=t)d=s[x],u=s[x+1],d<r&&(r=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-r,h-l),f=f!==0?32767/f:0}return ko(o,a,t,r,l,f,0),a}};function qu(s,e,t,n,i){let o,a;if(i===Zv(s,e,t,n)>0)for(o=e;o<t;o+=n)a=Cd(o,s[o],s[o+1],a);else for(o=t-n;o>=e;o-=n)a=Cd(o,s[o],s[o+1],a);return a&&ja(a,a.next)&&(Go(a),a=a.next),a}function ms(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ja(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(s,e,t,n,i,o,a){if(!s)return;!a&&o&&Wv(s,n,i,o);let r=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Dv(s,n,i,o):Hv(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Go(s),s=c.next,r=c.next;continue}if(s=c,s===r){a?a===1?(s=Fv(ms(s),e,t),ko(s,e,t,n,i,o,2)):a===2&&Bv(s,e,t,n,i,o):ko(ms(s),e,t,n,i,o,1);break}}}function Hv(s){const e=s.prev,t=s,n=s.next;if(Ft(e,t,n)>=0)return!1;const i=e.x,o=t.x,a=n.x,r=e.y,l=t.y,c=n.y,h=i<o?i<a?i:a:o<a?o:a,d=r<l?r<c?r:c:l<c?l:c,u=i>o?i>a?i:a:o>a?o:a,f=r>l?r>c?r:c:l>c?l:c;let x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Vs(i,r,o,l,a,c,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Dv(s,e,t,n){const i=s.prev,o=s,a=s.next;if(Ft(i,o,a)>=0)return!1;const r=i.x,l=o.x,c=a.x,h=i.y,d=o.y,u=a.y,f=r<l?r<c?r:c:l<c?l:c,x=h<d?h<u?h:u:d<u?d:u,v=r>l?r>c?r:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=sc(f,x,e,t,n),S=sc(v,m,e,t,n);let g=s.prevZ,y=s.nextZ;for(;g&&g.z>=p&&y&&y.z<=S;){if(g.x>=f&&g.x<=v&&g.y>=x&&g.y<=m&&g!==i&&g!==a&&Vs(r,h,l,d,c,u,g.x,g.y)&&Ft(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==i&&y!==a&&Vs(r,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=v&&g.y>=x&&g.y<=m&&g!==i&&g!==a&&Vs(r,h,l,d,c,u,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==i&&y!==a&&Vs(r,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fv(s,e,t){let n=s;do{const i=n.prev,o=n.next.next;!ja(i,o)&&Ku(i,n,n.next,o)&&zo(i,o)&&zo(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Go(n),Go(n.next),n=s=o),n=n.next}while(n!==s);return ms(n)}function Bv(s,e,t,n,i,o){let a=s;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&$v(a,r)){let l=$u(a,r);a=ms(a,a.next),l=ms(l,l.next),ko(a,e,t,n,i,o,0),ko(l,e,t,n,i,o,0);return}r=r.next}a=a.next}while(a!==s)}function Uv(s,e,t,n){const i=[];let o,a,r,l,c;for(o=0,a=e.length;o<a;o++)r=e[o]*n,l=o<a-1?e[o+1]*n:s.length,c=qu(s,r,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Kv(c));for(i.sort(kv),o=0;o<i.length;o++)t=zv(i[o],t);return t}function kv(s,e){return s.x-e.x}function zv(s,e){const t=Gv(s,e);if(!t)return e;const n=$u(t,s);return ms(n,n.next),ms(t,t.next)}function Gv(s,e){let t=e,n=-1/0,i;const o=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===o))return i}t=t.next}while(t!==e);if(!i)return null;const r=i,l=i.x,c=i.y;let h=1/0,d;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&Vs(a<c?o:n,a,l,c,a<c?n:o,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(o-t.x),zo(t,s)&&(d<h||d===h&&(t.x>i.x||t.x===i.x&&Vv(i,t)))&&(i=t,h=d)),t=t.next;while(t!==r);return i}function Vv(s,e){return Ft(s.prev,s,e.prev)<0&&Ft(e.next,s,s.next)<0}function Wv(s,e,t,n){let i=s;do i.z===0&&(i.z=sc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qv(i)}function qv(s){let e,t,n,i,o,a,r,l,c=1;do{for(t=s,s=null,o=null,a=0;t;){for(a++,n=t,r=0,e=0;e<c&&(r++,n=n.nextZ,!!n);e++);for(l=c;r>0||l>0&&n;)r!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,r--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(a>1);return s}function sc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Kv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vs(s,e,t,n,i,o,a,r){return(i-a)*(e-r)>=(s-a)*(o-r)&&(s-a)*(n-r)>=(t-a)*(e-r)&&(t-a)*(o-r)>=(i-a)*(n-r)}function $v(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Xv(s,e)&&(zo(s,e)&&zo(e,s)&&Yv(s,e)&&(Ft(s.prev,s,e.prev)||Ft(s,e.prev,e))||ja(s,e)&&Ft(s.prev,s,s.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ja(s,e){return s.x===e.x&&s.y===e.y}function Ku(s,e,t,n){const i=Oa(Ft(s,e,t)),o=Oa(Ft(s,e,n)),a=Oa(Ft(t,n,s)),r=Oa(Ft(t,n,e));return!!(i!==o&&a!==r||i===0&&Ra(s,t,e)||o===0&&Ra(s,n,e)||a===0&&Ra(t,s,n)||r===0&&Ra(t,e,n))}function Ra(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oa(s){return s>0?1:s<0?-1:0}function Xv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ku(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zo(s,e){return Ft(s.prev,s,s.next)<0?Ft(s,e,s.next)>=0&&Ft(s,s.prev,e)>=0:Ft(s,e,s.prev)<0||Ft(s,s.next,e)<0}function Yv(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function $u(s,e){const t=new oc(s.i,s.x,s.y),n=new oc(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Cd(s,e,t,n){const i=new oc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zv(s,e,t,n){let i=0;for(let o=e,a=t-n;o<t;o+=n)i+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return i}class Do{static area(e){const t=e.length;let n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return Do.area(e)<0}static triangulateShape(e,t){const n=[],i=[],o=[];wd(e),Ed(n,e);let a=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Ed(n,t[l]);const r=Lv.triangulate(n,i);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function wd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ed(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Qa extends qt{constructor(e=new Pc([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],o=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];a(c)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(o,2)),this.computeVertexNormals();function a(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Jv;let g,y=!1,T,E,A,P;p&&(g=p.getSpacedPoints(h),y=!0,u=!1,T=p.computeFrenetFrames(h,!1),E=new w,A=new w,P=new w),u||(m=0,f=0,x=0,v=0);const _=r.extractPoints(c);let M=_.shape;const O=_.holes;if(!Do.isClockWise(M)){M=M.reverse();for(let X=0,ce=O.length;X<ce;X++){const N=O[X];Do.isClockWise(N)&&(O[X]=N.reverse())}}const L=Do.triangulateShape(M,O),k=M;for(let X=0,ce=O.length;X<ce;X++){const N=O[X];M=M.concat(N)}function V(X,ce,N){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ce,N)}const W=M.length,te=L.length;function z(X,ce,N){let Ee,de,ge;const ye=X.x-ce.x,Xe=X.y-ce.y,Oe=N.x-X.x,I=N.y-X.y,C=ye*ye+Xe*Xe,G=ye*I-Xe*Oe;if(Math.abs(G)>Number.EPSILON){const ne=Math.sqrt(C),re=Math.sqrt(Oe*Oe+I*I),ie=ce.x-Xe/ne,Fe=ce.y+ye/ne,be=N.x-I/re,Ie=N.y+Oe/re,lt=((be-ie)*I-(Ie-Fe)*Oe)/(ye*I-Xe*Oe);Ee=ie+ye*lt-X.x,de=Fe+Xe*lt-X.y;const ue=Ee*Ee+de*de;if(ue<=2)return new B(Ee,de);ge=Math.sqrt(ue/2)}else{let ne=!1;ye>Number.EPSILON?Oe>Number.EPSILON&&(ne=!0):ye<-Number.EPSILON?Oe<-Number.EPSILON&&(ne=!0):Math.sign(Xe)===Math.sign(I)&&(ne=!0),ne?(Ee=-Xe,de=ye,ge=Math.sqrt(C)):(Ee=ye,de=Xe,ge=Math.sqrt(C/2))}return new B(Ee/ge,de/ge)}const he=[];for(let X=0,ce=k.length,N=ce-1,Ee=X+1;X<ce;X++,N++,Ee++)N===ce&&(N=0),Ee===ce&&(Ee=0),he[X]=z(k[X],k[N],k[Ee]);const Me=[];let pe,ke=he.concat();for(let X=0,ce=O.length;X<ce;X++){const N=O[X];pe=[];for(let Ee=0,de=N.length,ge=de-1,ye=Ee+1;Ee<de;Ee++,ge++,ye++)ge===de&&(ge=0),ye===de&&(ye=0),pe[Ee]=z(N[Ee],N[ge],N[ye]);Me.push(pe),ke=ke.concat(pe)}for(let X=0;X<m;X++){const ce=X/m,N=f*Math.cos(ce*Math.PI/2),Ee=x*Math.sin(ce*Math.PI/2)+v;for(let de=0,ge=k.length;de<ge;de++){const ye=V(k[de],he[de],Ee);me(ye.x,ye.y,-N)}for(let de=0,ge=O.length;de<ge;de++){const ye=O[de];pe=Me[de];for(let Xe=0,Oe=ye.length;Xe<Oe;Xe++){const I=V(ye[Xe],pe[Xe],Ee);me(I.x,I.y,-N)}}}const Ye=x+v;for(let X=0;X<W;X++){const ce=u?V(M[X],ke[X],Ye):M[X];y?(A.copy(T.normals[0]).multiplyScalar(ce.x),E.copy(T.binormals[0]).multiplyScalar(ce.y),P.copy(g[0]).add(A).add(E),me(P.x,P.y,P.z)):me(ce.x,ce.y,0)}for(let X=1;X<=h;X++)for(let ce=0;ce<W;ce++){const N=u?V(M[ce],ke[ce],Ye):M[ce];y?(A.copy(T.normals[X]).multiplyScalar(N.x),E.copy(T.binormals[X]).multiplyScalar(N.y),P.copy(g[X]).add(A).add(E),me(P.x,P.y,P.z)):me(N.x,N.y,d/h*X)}for(let X=m-1;X>=0;X--){const ce=X/m,N=f*Math.cos(ce*Math.PI/2),Ee=x*Math.sin(ce*Math.PI/2)+v;for(let de=0,ge=k.length;de<ge;de++){const ye=V(k[de],he[de],Ee);me(ye.x,ye.y,d+N)}for(let de=0,ge=O.length;de<ge;de++){const ye=O[de];pe=Me[de];for(let Xe=0,Oe=ye.length;Xe<Oe;Xe++){const I=V(ye[Xe],pe[Xe],Ee);y?me(I.x,I.y+g[h-1].y,g[h-1].x+N):me(I.x,I.y,d+N)}}}Y(),le();function Y(){const X=i.length/3;if(u){let ce=0,N=W*ce;for(let Ee=0;Ee<te;Ee++){const de=L[Ee];ze(de[2]+N,de[1]+N,de[0]+N)}ce=h+m*2,N=W*ce;for(let Ee=0;Ee<te;Ee++){const de=L[Ee];ze(de[0]+N,de[1]+N,de[2]+N)}}else{for(let ce=0;ce<te;ce++){const N=L[ce];ze(N[2],N[1],N[0])}for(let ce=0;ce<te;ce++){const N=L[ce];ze(N[0]+W*h,N[1]+W*h,N[2]+W*h)}}n.addGroup(X,i.length/3-X,0)}function le(){const X=i.length/3;let ce=0;Pe(k,ce),ce+=k.length;for(let N=0,Ee=O.length;N<Ee;N++){const de=O[N];Pe(de,ce),ce+=de.length}n.addGroup(X,i.length/3-X,1)}function Pe(X,ce){let N=X.length;for(;--N>=0;){const Ee=N;let de=N-1;de<0&&(de=X.length-1);for(let ge=0,ye=h+m*2;ge<ye;ge++){const Xe=W*ge,Oe=W*(ge+1),I=ce+Ee+Xe,C=ce+de+Xe,G=ce+de+Oe,ne=ce+Ee+Oe;De(I,C,G,ne)}}}function me(X,ce,N){l.push(X),l.push(ce),l.push(N)}function ze(X,ce,N){j(X),j(ce),j(N);const Ee=i.length/3,de=S.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);_e(de[0]),_e(de[1]),_e(de[2])}function De(X,ce,N,Ee){j(X),j(ce),j(Ee),j(ce),j(N),j(Ee);const de=i.length/3,ge=S.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);_e(ge[0]),_e(ge[1]),_e(ge[3]),_e(ge[1]),_e(ge[2]),_e(ge[3])}function j(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function _e(X){o.push(X.x),o.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jv(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,a=e.shapes.length;o<a;o++){const r=t[e.shapes[o]];n.push(r)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ga[i.type]().fromJSON(i)),new Qa(n,e.options)}}const Jv={generateTopUV:function(s,e,t,n,i){const o=e[t*3],a=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new B(o,a),new B(r,l),new B(c,h)]},generateSideWallUV:function(s,e,t,n,i,o){const a=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],x=e[i*3+2],v=e[o*3],m=e[o*3+1],p=e[o*3+2];return Math.abs(r-h)<Math.abs(a-c)?[new B(a,1-l),new B(c,1-d),new B(u,1-x),new B(v,1-p)]:[new B(r,1-l),new B(h,1-d),new B(f,1-x),new B(m,1-p)]}};function jv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ic extends qo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ic(e.radius,e.detail)}}class Nc extends qo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nc(e.radius,e.detail)}}class Fn extends qt{constructor(e=.5,t=1,n=32,i=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new w,x=new B;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=o+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,g=S,y=S+n+1,T=S+n+2,E=S+1;r.push(g,y,E),r.push(y,T,E)}}this.setIndex(r),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zt extends qt{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],d=new w,u=new w,f=[],x=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],g=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const E=T/t;d.x=-e*Math.cos(i+E*o)*Math.sin(a+g*r),d.y=e*Math.cos(a+g*r),d.z=e*Math.sin(i+E*o)*Math.sin(a+g*r),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+y,1-g),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const g=h[p][S+1],y=h[p][S],T=h[p+1][S],E=h[p+1][S+1];(p!==0||a>0)&&f.push(g,y,E),(p!==n-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yt extends qt{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new w,d=new w,u=new w;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){const v=x/i*o,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),r.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){const v=(i+1)*f+x-1,m=(i+1)*(f-1)+x-1,p=(i+1)*(f-1)+x,S=(i+1)*f+x;a.push(v,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ri extends qt{constructor(e=new Vu(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};const a=e.computeFrenetFrames(t,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new w,l=new w,c=new B;let h=new w;const d=[],u=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function v(){for(let g=0;g<t;g++)m(g);m(o===!1?t:0),S(),p()}function m(g){h=e.getPointAt(g/t,h);const y=a.normals[g],T=a.binormals[g];for(let E=0;E<=i;E++){const A=E/i*Math.PI*2,P=Math.sin(A),_=-Math.cos(A);l.x=_*y.x+P*T.x,l.y=_*y.y+P*T.y,l.z=_*y.z+P*T.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=h.x+n*l.x,r.y=h.y+n*l.y,r.z=h.z+n*l.z,d.push(r.x,r.y,r.z)}}function p(){for(let g=1;g<=t;g++)for(let y=1;y<=i;y++){const T=(i+1)*(g-1)+(y-1),E=(i+1)*g+(y-1),A=(i+1)*g+y,P=(i+1)*(g-1)+y;x.push(T,E,P),x.push(E,A,P)}}function S(){for(let g=0;g<=t;g++)for(let y=0;y<=i;y++)c.x=g/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ri(new Ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Qv extends Zt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Q extends ro{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yt extends Q{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lc extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class e1 extends Lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $r=new bt,Td=new w,Ad=new w;class Xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),$r.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($r),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($r)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Rd=new bt,wo=new w,Xr=new w;class t1 extends Xu{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),Xr.copy(n.position),Xr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xr),n.updateMatrixWorld(),i.makeTranslation(-wo.x,-wo.y,-wo.z),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd)}}class Va extends Lc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new t1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class n1 extends Xu{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i1 extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new n1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Od(){return performance.now()}const Pd=new bt;class s1{constructor(e,t,n=0,i=1/0){this.ray=new _c(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(e,t=!0,n=[]){return ac(e,this,n,t),n.sort(Id),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)ac(e[i],this,n,t);return n.sort(Id),n}}function Id(s,e){return s.distance-e.distance}function ac(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)ac(o[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uc);const Zu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class co{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const o1=new Cc(-1,1,1,-1,0,1);class a1 extends qt{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}}const r1=new a1;class Hc{constructor(e){this._mesh=new b(r1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,o1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class l1 extends co{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Uo.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Hc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nd extends co{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class c1 extends co{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class h1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new l1(Zu),this.copyPass.material.blending=bi,this.clock=new Yu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Nd!==void 0&&(a instanceof Nd?n=!0:a instanceof c1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class d1 extends co{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ne}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const u1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class io extends co{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new B(e.x,e.y):new B(256,256),this.clearColor=new Ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(o,a,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Yn(o,a,{type:Ci});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Yn(o,a,{type:Ci});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=u1;this.highPassUniforms=Uo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new B(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Zu;this.copyUniforms=Uo.clone(h.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ne,this.oldClearAlpha=1,this.basic=new Se,this.fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new B(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}io.BlurDirectionX=new B(1,0);io.BlurDirectionY=new B(0,1);const f1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class p1 extends co{constructor(){super();const e=f1;this.uniforms=Uo.clone(e.uniforms),this.material=new Qv({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ou?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===au?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class m1{constructor(){this.ctx=null,this.noiseBuffer=null,this.waterSource=null,this.waterGain=null,this.hums={},this.muted=!1}toggleMute(){var e,t;if(this.muted=!this.muted,this.muted&&this.waterGain&&this.ctx&&this.waterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05),this.muted&&this.ctx)for(const n of Object.values(this.hums))(t=(e=n.gain)==null?void 0:e.gain)==null||t.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return this.muted}setHumLoop(e,t,n=220,i="lowpass",o=.03){if(this.muted&&(t=!1),t){const a=this.ensure();if(!a||!this.noiseBuffer)return;if(!this.hums[e]){const r=a.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const l=a.createBiquadFilter();l.type=i,l.frequency.value=n,i==="bandpass"&&(l.Q.value=1.4);const c=a.createGain();c.gain.setValueAtTime(1e-4,a.currentTime),r.connect(l),l.connect(c),c.connect(a.destination),r.start(),this.hums[e]={src:r,gain:c}}this.hums[e].gain.gain.setTargetAtTime(o,a.currentTime,.12)}else if(this.hums[e]&&this.ctx){const a=this.hums[e];delete this.hums[e],a.gain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.1),setTimeout(()=>{var r,l;try{(r=a.src)==null||r.stop()}catch{}try{(l=a.gain)==null||l.disconnect()}catch{}},280)}}ensure(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e;const t=this.ctx.sampleRate*1.5,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;this.noiseBuffer=n}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playGlassClink(e=1){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createOscillator(),a=t.createGain();i.type="sine",o.type="triangle",i.frequency.setValueAtTime(2100*e,n),o.frequency.setValueAtTime(3680*e,n),a.gain.setValueAtTime(.075,n),a.gain.exponentialRampToValueAtTime(5e-4,n+.14),i.connect(a),o.connect(a),a.connect(t.destination),i.start(n),o.start(n),i.stop(n+.15),o.stop(n+.15)}playPour(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1280,t+.36),i.Q.value=3.5;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.13,t+.06),o.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.4)}playIgnite(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(1100,t),i.frequency.exponentialRampToValueAtTime(220,t+.35);const o=e.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.38)}playExplosion(e=1){const t=this.ensure();if(!t||!this.noiseBuffer)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(135,n),i.frequency.exponentialRampToValueAtTime(32,n+.45),o.gain.setValueAtTime(.28*e,n),o.gain.exponentialRampToValueAtTime(.001,n+.5),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.52);const a=t.createBufferSource();a.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(280,n+.65);const l=t.createGain();l.gain.setValueAtTime(.22*e,n),l.gain.exponentialRampToValueAtTime(.001,n+.68),a.connect(r),r.connect(l),l.connect(t.destination),a.start(n),a.stop(n+.7)}playFizz(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="highpass",i.frequency.value=2800;const o=e.createGain();o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.52)}playVisorBoot(){const e=this.ensure();if(!e)return;const t=e.currentTime;[520,780,1180,1560].forEach((i,o)=>{const a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(i,t+o*.06),r.gain.setValueAtTime(.045,t+o*.06),r.gain.exponentialRampToValueAtTime(.001,t+o*.06+.14),a.connect(r),r.connect(e.destination),a.start(t+o*.06),a.stop(t+o*.06+.15)})}playBeep(e=1280){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(e,n),o.gain.setValueAtTime(.055,n),o.gain.exponentialRampToValueAtTime(.001,n+.09),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.1)}playScanLock(){const e=this.ensure();if(!e)return;const t=e.currentTime;[940,1420].forEach((n,i)=>{const o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(n,t+i*.045),a.gain.setValueAtTime(.032,t+i*.045),a.gain.exponentialRampToValueAtTime(8e-4,t+i*.045+.08),o.connect(a),a.connect(e.destination),o.start(t+i*.045),o.stop(t+i*.045+.09)})}setWaterRunning(e,t=1){const n=this.ensure();if(!(!n||!this.noiseBuffer)){if(e){if(!this.waterSource){const o=n.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1150,a.Q.value=.7;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=3400;const l=n.createGain();l.gain.setValueAtTime(.001,n.currentTime),o.connect(a),a.connect(r),r.connect(l),l.connect(n.destination),o.start(),this.waterSource=o,this.waterGain=l}const i=Math.max(.001,Math.min(.11,.085*t));this.waterGain.gain.setTargetAtTime(i,n.currentTime,.08)}else if(this.waterGain){this.waterGain.gain.setTargetAtTime(1e-4,n.currentTime,.08);const i=this.waterSource,o=this.waterGain;this.waterSource=null,this.waterGain=null,setTimeout(()=>{try{i==null||i.stop()}catch{}try{o==null||o.disconnect()}catch{}},250)}}}}const Ke=new m1,ct={H2O:{id:"H2O",name:"Deionized Water",formula:"H₂O",molarity:55.5,density:1,color:13363703,opacity:.2,state:"liquid",pH:7,kind:"solvent",bottleType:"clear",hazard:"0-0-0",shelf:"island"},H2O2:{id:"H2O2",name:"Hydrogen Peroxide (30%)",formula:"H₂O₂",molarity:9.8,density:1.11,color:14677503,opacity:.26,state:"liquid",pH:5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-2",shelf:"hood"},Ethanol:{id:"Ethanol",name:"Absolute Ethanol",formula:"C₂H₅OH",molarity:17.1,density:.79,color:15661311,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Acetone:{id:"Acetone",name:"Propanone (Acetone)",formula:"CH₃COCH₃",molarity:13.6,density:.79,color:15858175,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Glycerin:{id:"Glycerin",name:"Glycerol (Anhydrous)",formula:"C₃H₈O₃",molarity:13.7,density:1.26,color:16054524,opacity:.32,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-1-0",shelf:"hood"},HCl:{id:"HCl",name:"Hydrochloric Acid (3M)",formula:"HCl",molarity:3,density:1.05,color:15398655,opacity:.24,state:"liquid",pH:.5,kind:"acid",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},H2SO4:{id:"H2SO4",name:"Sulfuric Acid (2M)",formula:"H₂SO₄",molarity:2,density:1.12,color:15792127,opacity:.28,state:"liquid",pH:.3,kind:"acid",strength:1.5,bottleType:"clear",hazard:"3-0-2",shelf:"island"},HNO3:{id:"HNO3",name:"Nitric Acid (6M)",formula:"HNO₃",molarity:6,density:1.19,color:16774870,opacity:.3,state:"liquid",pH:.2,kind:"acid",strength:1,bottleType:"amber",hazard:"3-0-2",shelf:"hood"},CH3COOH:{id:"CH3COOH",name:"Acetic Acid (2M)",formula:"CH₃COOH",molarity:2,density:1.02,color:15529983,opacity:.24,state:"liquid",pH:2.4,kind:"acid",strength:.15,bottleType:"clear",hazard:"2-2-0",shelf:"organic"},H2C2O4:{id:"H2C2O4",name:"Oxalic Acid (0.5M)",formula:"H₂C₂O₄",molarity:.5,density:1.03,color:15792639,opacity:.25,state:"liquid",pH:1.6,kind:"acid",strength:.4,bottleType:"clear",hazard:"2-0-0",shelf:"island"},NaOH:{id:"NaOH",name:"Sodium Hydroxide (2M)",formula:"NaOH",molarity:2,density:1.08,color:15398399,opacity:.24,state:"liquid",pH:13.8,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},KOH:{id:"KOH",name:"Potassium Hydroxide (2M)",formula:"KOH",molarity:2,density:1.09,color:15595263,opacity:.24,state:"liquid",pH:13.9,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},NH3:{id:"NH3",name:"Aqueous Ammonia (4M)",formula:"NH₄OH",molarity:4,density:.96,color:15595775,opacity:.24,state:"liquid",pH:11.8,kind:"base",strength:.45,bottleType:"clear",hazard:"2-1-0",shelf:"island"},CaOH2:{id:"CaOH2",name:"Limewater (Sat.)",formula:"Ca(OH)₂",molarity:.02,density:1.01,color:15923967,opacity:.24,state:"liquid",pH:12.2,kind:"base",strength:.2,bottleType:"clear",hazard:"2-0-0",shelf:"salt"},Phenolphthalein:{id:"Phenolphthalein",name:"Phenolphthalein",formula:"C₂₀H₁₄O₄",molarity:.03,density:.85,color:16120319,opacity:.25,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethylOrange:{id:"MethylOrange",name:"Methyl Orange",formula:"C₁₄H₁₄N₃NaO₃S",molarity:.02,density:.98,color:16347926,opacity:.84,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"2-0-0",shelf:"island"},UniversalInd:{id:"UniversalInd",name:"Universal pH Indicator",formula:"pH Mix",molarity:.05,density:.9,color:1096065,opacity:.78,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethyleneBlue:{id:"MethyleneBlue",name:"Methylene Blue Indicator",formula:"C₁₆H₁₈ClN₃S",molarity:.01,density:1,color:1920728,opacity:.88,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-0-0",shelf:"organic"},Starch:{id:"Starch",name:"Starch Indicator (1%)",formula:"(C₆H₁₀O₅)ₙ",molarity:.05,density:1,color:15857145,opacity:.42,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"0-0-0",shelf:"organic"},KMnO4:{id:"KMnO4",name:"Potassium Permanganate",formula:"KMnO₄",molarity:.1,density:1.02,color:10295117,opacity:.92,state:"liquid",pH:7,kind:"oxidizer",bottleType:"amber",hazard:"2-0-2",shelf:"island"},K2Cr2O7:{id:"K2Cr2O7",name:"Potassium Dichromate",formula:"K₂Cr₂O₇",molarity:.2,density:1.04,color:15357964,opacity:.88,state:"liquid",pH:4.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},K2CrO4:{id:"K2CrO4",name:"Potassium Chromate",formula:"K₂CrO₄",molarity:.2,density:1.03,color:16436245,opacity:.82,state:"liquid",pH:8.6,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"salt"},Iodine:{id:"Iodine",name:"Lugol Iodine Solution",formula:"I₂ / KI",molarity:.1,density:1.02,color:7877903,opacity:.88,state:"liquid",pH:6.5,kind:"oxidizer",bottleType:"amber",hazard:"2-0-0",shelf:"organic"},BromineWater:{id:"BromineWater",name:"Bromine Water (Sat.)",formula:"Br₂ (aq)",molarity:.2,density:1.03,color:12730636,opacity:.82,state:"liquid",pH:5.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},Na2S2O3:{id:"Na2S2O3",name:"Sodium Thiosulfate",formula:"Na₂S₂O₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:7.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"organic"},Tollens:{id:"Tollens",name:"Tollens Reagent",formula:"[Ag(NH₃)₂]⁺",molarity:.15,density:1.02,color:15988731,opacity:.26,state:"liquid",pH:11.2,kind:"organic",bottleType:"amber",hazard:"2-0-1",shelf:"organic"},FehlingA:{id:"FehlingA",name:"Fehling Solution A+B",formula:"Cu²⁺ Tartrate",molarity:.3,density:1.05,color:165063,opacity:.78,state:"liquid",pH:12,kind:"organic",bottleType:"clear",hazard:"2-0-0",shelf:"organic"},Glucose:{id:"Glucose",name:"D-Glucose Solution",formula:"C₆H₁₂O₆",molarity:.5,density:1.03,color:16054783,opacity:.28,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"0-0-0",shelf:"organic"},Phenol:{id:"Phenol",name:"Phenol Solution (5%)",formula:"C₆H₅OH",molarity:.5,density:1.02,color:16642808,opacity:.3,state:"liquid",pH:5.8,kind:"organic",bottleType:"amber",hazard:"3-2-0",shelf:"organic"},Luminol:{id:"Luminol",name:"Luminol Reagent (Alkaline)",formula:"C₈H₇N₃O₂",molarity:.05,density:1.02,color:14742270,opacity:.32,state:"liquid",pH:11,kind:"organic",bottleType:"amber",hazard:"1-0-0",shelf:"organic"},CuSO4:{id:"CuSO4",name:"Copper(II) Sulfate",formula:"CuSO₄",molarity:.5,density:1.08,color:959977,opacity:.68,state:"liquid",pH:4.8,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:2293657,shelf:"island"},CuCl2:{id:"CuCl2",name:"Copper(II) Chloride",formula:"CuCl₂",molarity:.5,density:1.07,color:889992,opacity:.72,state:"liquid",pH:4.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:3003583,shelf:"salt"},FeCl3:{id:"FeCl3",name:"Iron(III) Chloride",formula:"FeCl₃",molarity:.5,density:1.07,color:14251782,opacity:.74,state:"liquid",pH:2.2,kind:"salt",bottleType:"amber",hazard:"2-0-0",shelf:"island"},FeSO4:{id:"FeSO4",name:"Iron(II) Sulfate",formula:"FeSO₄",molarity:.5,density:1.06,color:8843180,opacity:.52,state:"liquid",pH:4,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},K4FeCN6:{id:"K4FeCN6",name:"Pot. Ferrocyanide",formula:"K₄[Fe(CN)₆]",molarity:.3,density:1.04,color:16639626,opacity:.52,state:"liquid",pH:7.2,kind:"salt",bottleType:"amber",hazard:"1-0-0",shelf:"island"},KSCN:{id:"KSCN",name:"Pot. Thiocyanate",formula:"KSCN",molarity:.5,density:1.03,color:15857663,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},PbNO3:{id:"PbNO3",name:"Lead(II) Nitrate",formula:"Pb(NO₃)₂",molarity:.3,density:1.09,color:15857663,opacity:.28,state:"liquid",pH:4.5,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"island"},KI:{id:"KI",name:"Potassium Iodide",formula:"KI",molarity:.6,density:1.07,color:16054783,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"amber",hazard:"1-0-0",flameColor:12616956,shelf:"island"},KBr:{id:"KBr",name:"Potassium Bromide",formula:"KBr",molarity:.6,density:1.06,color:16054783,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:12616956,shelf:"salt"},AgNO3:{id:"AgNO3",name:"Silver Nitrate",formula:"AgNO₃",molarity:.2,density:1.03,color:16054783,opacity:.26,state:"liquid",pH:5.5,kind:"salt",bottleType:"amber",hazard:"3-0-1",shelf:"salt"},BaCl2:{id:"BaCl2",name:"Barium Chloride",formula:"BaCl₂",molarity:.4,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:6.8,kind:"salt",bottleType:"clear",hazard:"3-0-0",flameColor:8702998,shelf:"salt"},CaCl2:{id:"CaCl2",name:"Calcium Chloride",formula:"CaCl₂",molarity:.5,density:1.06,color:15923455,opacity:.25,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16347926,shelf:"salt"},Na2CO3:{id:"Na2CO3",name:"Sodium Carbonate",formula:"Na₂CO₃",molarity:1,density:1.09,color:15857663,opacity:.26,state:"liquid",pH:11.4,kind:"base",strength:.4,bottleType:"clear",hazard:"2-0-0",flameColor:16498468,shelf:"salt"},NaHCO3:{id:"NaHCO3",name:"Sodium Bicarbonate",formula:"NaHCO₃",molarity:.8,density:1.05,color:16054783,opacity:.24,state:"liquid",pH:8.4,kind:"base",strength:.15,bottleType:"clear",hazard:"0-0-0",flameColor:16498468,shelf:"salt"},Na2S:{id:"Na2S",name:"Sodium Sulfide (S²⁻)",formula:"Na₂S",molarity:.4,density:1.05,color:16710083,opacity:.34,state:"liquid",pH:12.1,kind:"salt",bottleType:"amber",hazard:"3-1-1",shelf:"salt"},Na2SO3:{id:"Na2SO3",name:"Sodium Sulfite (SO₃²⁻)",formula:"Na₂SO₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:9.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},NaNO2:{id:"NaNO2",name:"Sodium Nitrite (NO₂⁻)",formula:"NaNO₂",molarity:.5,density:1.05,color:16579555,opacity:.28,state:"liquid",pH:7.8,kind:"salt",bottleType:"amber",hazard:"2-0-2",shelf:"salt"},NaCl:{id:"NaCl",name:"Sodium Chloride",formula:"NaCl",molarity:1,density:1.04,color:15529983,opacity:.24,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"0-0-0",flameColor:16758531,shelf:"salt"},SrCl2:{id:"SrCl2",name:"Strontium Chloride",formula:"SrCl₂",molarity:.5,density:1.06,color:15857919,opacity:.26,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:15680580,shelf:"salt"},LiCl:{id:"LiCl",name:"Lithium Chloride",formula:"LiCl",molarity:.5,density:1.04,color:15857919,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16007006,shelf:"salt"},CoCl2:{id:"CoCl2",name:"Cobalt(II) Chloride",formula:"CoCl₂",molarity:.4,density:1.05,color:16007006,opacity:.64,state:"liquid",pH:5.5,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},NiSO4:{id:"NiSO4",name:"Nickel(II) Sulfate",formula:"NiSO₄",molarity:.4,density:1.06,color:1096065,opacity:.64,state:"liquid",pH:5.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},MnSO4:{id:"MnSO4",name:"Manganese(II) Sulfate",formula:"MnSO₄",molarity:.4,density:1.06,color:16574451,opacity:.36,state:"liquid",pH:5.6,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},ZnSO4:{id:"ZnSO4",name:"Zinc Sulfate (Zn²⁺)",formula:"ZnSO₄",molarity:.5,density:1.07,color:15857663,opacity:.26,state:"liquid",pH:5.2,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},AlCl3:{id:"AlCl3",name:"Aluminium Chloride",formula:"AlCl₃",molarity:.5,density:1.06,color:15792127,opacity:.26,state:"liquid",pH:3.4,kind:"salt",bottleType:"clear",hazard:"2-0-1",shelf:"salt"},ZnGranules:{id:"ZnGranules",name:"Zinc Metal Granules",formula:"Zn (s)",molarity:15,density:7.14,color:9741240,opacity:.95,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-1-0",shelf:"hood"},CuTurnings:{id:"CuTurnings",name:"Copper Turnings",formula:"Cu (s)",molarity:14,density:8.96,color:14251845,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-0-0",flameColor:2293657,shelf:"hood"},MgRibbon:{id:"MgRibbon",name:"Magnesium Ribbon",formula:"Mg (s)",molarity:12,density:1.74,color:14870768,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-3-1",flameColor:16777215,shelf:"hood"},AlPowder:{id:"AlPowder",name:"Aluminium Powder",formula:"Al (s)",molarity:14,density:2.7,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-2-1",shelf:"hood"},LiMetal:{id:"LiMetal",name:"Lithium Metal",formula:"Li (s)",molarity:10,density:.53,color:13751771,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16007006,shelf:"hood"},NaMetal:{id:"NaMetal",name:"Sodium Metal (in Oil)",formula:"Na (s)",molarity:10,density:.97,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16498468,shelf:"hood"},KMetal:{id:"KMetal",name:"Potassium Metal",formula:"K (s)",molarity:9,density:.86,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-3",flameColor:12616956,shelf:"hood"},CaC2:{id:"CaC2",name:"Calcium Carbide",formula:"CaC₂ (s)",molarity:8,density:2.22,color:4674921,opacity:.96,state:"solid",pH:7,kind:"salt",bottleType:"jar",hazard:"2-3-2",shelf:"hood"},MnO2:{id:"MnO2",name:"Manganese(IV) Oxide",formula:"MnO₂ (s)",molarity:8,density:5.03,color:1976635,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},Fe2O3:{id:"Fe2O3",name:"Iron(III) Oxide (Thermite)",formula:"Fe₂O₃ (s)",molarity:7,density:5.24,color:10033947,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-1",shelf:"hood"},NH4Cr2O7:{id:"NH4Cr2O7",name:"Ammonium Dichromate",formula:"(NH₄)₂Cr₂O₇",molarity:5,density:2.15,color:16347926,opacity:.96,state:"solid",pH:4.5,kind:"oxidizer",bottleType:"jar",hazard:"3-2-2",shelf:"hood"},KClO3:{id:"KClO3",name:"Potassium Chlorate",formula:"KClO₃ (s)",molarity:6,density:2.34,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-3",shelf:"hood"},KNO3Solid:{id:"KNO3Solid",name:"Potassium Nitrate (Saltpeter)",formula:"KNO₃ (s)",molarity:6,density:2.11,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-2",shelf:"hood"},Sucrose:{id:"Sucrose",name:"Sucrose Crystals",formula:"C₁₂H₂₂O₁₁ (s)",molarity:4,density:1.59,color:16777215,opacity:.95,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-1-0",shelf:"hood"},IodineSolid:{id:"IodineSolid",name:"Iodine Crystals",formula:"I₂ (s)",molarity:5,density:4.93,color:3223169,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},KMnO4Solid:{id:"KMnO4Solid",name:"KMnO₄ Crystals (Solid)",formula:"KMnO₄ (s)",molarity:6,density:2.7,color:8591427,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-2",shelf:"hood"},Sulfur:{id:"Sulfur",name:"Sulfur Powder",formula:"S₈ (s)",molarity:8,density:2.07,color:16436245,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-2-0",shelf:"hood"},Charcoal:{id:"Charcoal",name:"Activated Carbon / Charcoal",formula:"C (s)",molarity:10,density:1.8,color:1579035,opacity:.98,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-2-0",shelf:"hood"},CaMetal:{id:"CaMetal",name:"Calcium Metal Turnings",formula:"Ca (s)",molarity:10,density:1.55,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"2-2-2",flameColor:16347926,shelf:"hood"}},Wa=[{cat:"JEE Salt Analysis",name:"Fe³⁺ Blood-Red Thiocyanate",eq:"FeCl₃ + 3 KSCN → [Fe(SCN)(H₂O)₅]²⁺ (Blood Red)",note:"Confirmatory test for Group III Fe³⁺ ion."},{cat:"JEE Salt Analysis",name:"Prussian Blue Synthesis (Fe³⁺)",eq:"4 FeCl₃ + 3 K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃↓ + 12 KCl",note:"Intense royal Prussian Blue precipitate confirms Fe³⁺."},{cat:"JEE Salt Analysis",name:"Turnbull Blue (Fe²⁺ + Ferrocyanide)",eq:"FeSO₄ + K₄[Fe(CN)₆] → Bluish-White / Light Blue ↓",note:"Distinguishes Fe²⁺ from Fe³⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Ferrocyanide (Chocolate)",eq:"2 CuSO₄ + K₄[Fe(CN)₆] → Cu₂[Fe(CN)₆]↓ (Chocolate Brown)",note:"Classic JEE confirmatory test for Cu²⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Tetraammine Complex",eq:"[Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Deep Sapphire)",note:"Pale blue Cu(OH)₂ dissolves in excess NH₄OH."},{cat:"JEE Salt Analysis",name:"Copper(II) Hydroxide Precipitation",eq:"CuSO₄ + 2 NaOH → Cu(OH)₂↓ (Sky Blue) + Na₂SO₄",note:"Turns black CuO↓ on boiling (>70 °C)!"},{cat:"JEE Salt Analysis",name:"Copper(II) Sulfide Black Precipitate",eq:"CuSO₄ + Na₂S → CuS↓ (Black) + Na₂SO₄",note:"Group II black sulfide precipitate."},{cat:"JEE Salt Analysis",name:"Lead(II) Sulfide Black Precipitate",eq:"Pb(NO₃)₂ + Na₂S → PbS↓ (Black)",note:"Group I/II black sulfide."},{cat:"JEE Salt Analysis",name:"Lead(II) Chromate Yellow Test",eq:"Pb(NO₃)₂ + K₂CrO₄ → PbCrO₄↓ (Chrome Yellow)",note:"Confirmatory test for Pb²⁺."},{cat:"JEE Salt Analysis",name:"Lead(II) Iodide Golden Rain",eq:"Pb(NO₃)₂ + 2 KI → PbI₂↓ (Golden Crystals)",note:"Dissolves on heating >70 °C and recrystallizes."},{cat:"JEE Salt Analysis",name:"Silver Chloride White Precipitate",eq:"AgNO₃ + Cl⁻ → AgCl↓ (Curdy White)",note:"Confirms Cl⁻ anion; dissolves in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Bromide Pale Yellow",eq:"AgNO₃ + KBr → AgBr↓ (Pale Yellow)",note:"Confirms Br⁻ anion."},{cat:"JEE Salt Analysis",name:"Silver Iodide Bright Yellow",eq:"AgNO₃ + KI → AgI↓ (Yellow)",note:"Confirms I⁻ anion; insoluble in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Chromate Brick-Red",eq:"2 AgNO₃ + K₂CrO₄ → Ag₂CrO₄↓ (Brick Red)",note:"Used in Mohr titration endpoint."},{cat:"JEE Salt Analysis",name:"Sulfate Barium White Test",eq:"BaCl₂ + SO₄²⁻ → BaSO₄↓ (Dense White)",note:"Confirms SO₄²⁻; insoluble in conc. HCl."},{cat:"JEE Salt Analysis",name:"Barium Chromate Yellow",eq:"BaCl₂ + K₂CrO₄ → BaCrO₄↓ (Yellow)",note:"Confirms Ba²⁺ in Group V."},{cat:"JEE Salt Analysis",name:"Carbonate / Bicarbonate Effervescence",eq:"CO₃²⁻ / HCO₃⁻ + 2 H⁺ → H₂O + CO₂(g)↑",note:"Brisk colorless CO₂ effervescence."},{cat:"JEE Salt Analysis",name:"Limewater Milky Test",eq:"CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White)",note:"Confirms carbonate / CO₂."},{cat:"JEE Salt Analysis",name:"Sulfite SO₂ Evolution & KMnO₄ Bleach",eq:"SO₃²⁻ + 2 H⁺ → SO₂↑ + H₂O | SO₃²⁻ + MnO₄⁻ → Colorless",note:"Sulfite reduces purple permanganate & orange dichromate."},{cat:"JEE Salt Analysis",name:"Sulfide H₂S Rotten-Egg Gas Evolution",eq:"Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑",note:"Turns Pb(NO₃)₂ black."},{cat:"JEE Salt Analysis",name:"Nitrite Brown NO₂ Evolution",eq:"2 NaNO₂ + 2 HCl → NO↑ + NO₂↑ (Brown) + H₂O",note:"Dilute acid releases brown fumes from NO₂⁻!"},{cat:"JEE Salt Analysis",name:"Nitrite + KI Starch-Blue Oxidation",eq:"2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ + 2 H₂O",note:"Liberated I₂ turns Starch deep blue-black."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hydroxide Apple-Green",eq:"NiSO₄ + 2 NaOH → Ni(OH)₂↓ (Apple Green)",note:"Group IV Ni²⁺ test."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hexammine Violet-Blue",eq:"NiSO₄ + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Violet-Blue)",note:"Complexation of Ni²⁺ with excess ammonia."},{cat:"JEE Salt Analysis",name:"Manganese(II) Hydroxide Buff-Brown",eq:"MnSO₄ + 2 NaOH → Mn(OH)₂↓ (Buff → Brown)",note:"Group IV Mn²⁺ precipitates."},{cat:"JEE Salt Analysis",name:"Zinc Hydroxide Amphoteric Dissolve",eq:"ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White) → [Zn(OH)₄]²⁻",note:"Soluble in excess NaOH."},{cat:"JEE Salt Analysis",name:"Aluminium Hydroxide Gelatinous White",eq:"AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White)",note:"Group III Al³⁺ confirmatory test."},{cat:"JEE Salt Analysis",name:"Iron(III) Hydroxide Reddish-Brown",eq:"FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Red-Brown)",note:"Group III Fe³⁺ rust precipitate."},{cat:"JEE Salt Analysis",name:"Iron(II) Hydroxide Dirty-Green",eq:"FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green)",note:"Slowly oxidizes on air contact."},{cat:"JEE Salt Analysis",name:"Cobalt(II) Chloride Equilibrium Shift",eq:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue)",note:"Add HCl for blue; dilute with H₂O for pink!"},{cat:"Titrations & Redox",name:"Acid–Base Neutralization (Exothermic)",eq:"H⁺ + OH⁻ → H₂O  [ΔH = -57.3 kJ/mol]",note:"Sharp pH jump + heat release."},{cat:"Titrations & Redox",name:"Phenolphthalein Magenta Endpoint",eq:"HIn (Colorless, pH < 8.2) ↔ In⁻ (Magenta, pH ≥ 8.2)",note:"Standard +1/+2 titration indicator."},{cat:"Titrations & Redox",name:"Methyl Orange Acid-Base Shift",eq:"pH < 3.1 (Red) ↔ 3.1–4.4 (Orange) ↔ >4.4 (Yellow)",note:"Used for strong acid vs weak base (Na₂CO₃)."},{cat:"Titrations & Redox",name:"Universal Indicator Full pH Rainbow",eq:"pH 1 Red → 4 Orange → 7 Green → 10 Blue → 13 Violet",note:"Visual pH across 0–14 scale."},{cat:"Titrations & Redox",name:"KMnO₄ vs FeSO₄ Self-Titration",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O",note:"JEE classic redox titration."},{cat:"Titrations & Redox",name:"KMnO₄ vs Oxalic Acid (Warm >55 °C)",eq:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑",note:"Autocatalyzed by Mn²⁺ when warmed!"},{cat:"Titrations & Redox",name:"Chromate–Dichromate pH Equilibrium",eq:"2 CrO₄²⁻ (Yellow) + 2 H⁺ ⇌ Cr₂O₇²⁻ (Orange) + H₂O",note:"Reversible with acid/base (JEE Inorganic)."},{cat:"Titrations & Redox",name:"Chromium Pentoxide Butterfly Blue (CrO₅)",eq:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",note:"Famous JEE Advanced peroxide complex!"},{cat:"Titrations & Redox",name:"Chemical Chameleon (KMnO₄ + NaOH + Glucose)",eq:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",note:"Watch manganese step through 3 oxidation states!"},{cat:"Titrations & Redox",name:"Blue Bottle (Glucose + NaOH + Methylene Blue)",eq:"MB (Blue) + Glucose → Colorless  |  Swirl [T] + O₂ → Blue",note:"Shake/swirl [T] to re-oxidize back to deep blue!"},{cat:"Titrations & Redox",name:"Iodine–Thiosulfate Iodometric Bleaching",eq:"I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻",note:"Foundation of iodometric titrations."},{cat:"Titrations & Redox",name:"Dichromate + KI Iodine Liberation",eq:"Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O",note:"Liberates brown I₂."},{cat:"Organic Tests",name:"Tollens Silver Mirror (Aldehyde)",eq:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓",note:"Heat >42 °C to deposit reflective silver mirror!"},{cat:"Organic Tests",name:"Fehling Brick-Red Cu₂O Test",eq:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O↓ (Red)",note:"Distinguishes aldehydes/reducing sugars."},{cat:"Organic Tests",name:"Iodoform Yellow Crystals (Methyl Ketone)",eq:"CH₃COCH₃ / C₂H₅OH + I₂ + NaOH → CHI₃↓ (Yellow)",note:"Confirms CH₃-CO- or CH₃-CH(OH)- group."},{cat:"Organic Tests",name:"Bromine Water + Phenol Tribromophenol",eq:"C₆H₅OH + 3 Br₂(aq) → 2,4,6-Tribromophenol↓ (White)",note:"Instant decolorization + white precipitate."},{cat:"Organic Tests",name:"Neutral FeCl₃ + Phenol Violet Complex",eq:"6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Deep Violet)",note:"Classic +2 organic phenol test."},{cat:"Organic Tests",name:"Ethanol Oxidation by Acidified Dichromate",eq:"3 C₂H₅OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃CHO + 2 Cr³⁺ (Green)",note:"Orange Cr(VI) reduces to emerald Cr(III)."},{cat:"Organic Tests",name:"Iodine–Starch Helix Complex",eq:"I₂ + Amylose Starch → Deep Blue-Black Complex",note:"Sensitive indicator for trace iodine."},{cat:"Energetic & Metals",name:"Lithium + Water Crimson Fizz",eq:"2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Spark",note:"Group 1 reactivity series (#1)."},{cat:"Energetic & Metals",name:"Sodium + Water Golden Burst",eq:"2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Flash",note:"Group 1 reactivity series (#2)."},{cat:"Energetic & Metals",name:"Potassium + Water Lilac Ignition",eq:"2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Explosion",note:"Most vigorous Group 1 metal demo!"},{cat:"Energetic & Metals",name:"Thermite (Fe₂O₃ + Al + Mg Fuse) >80 °C",eq:"Fe₂O₃ + 2 Al —[Δ]→ 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",note:"Place in Crucible & heat on Bunsen Burner!"},{cat:"Energetic & Metals",name:"KMnO₄ + Glycerol Spontaneous Flame",eq:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → Fire + Steam + Mn₂O₃",note:"Self-igniting hypergolic oxidation!"},{cat:"Energetic & Metals",name:"KClO₃ + Sucrose Oxidation Plume",eq:"8 KClO₃ + C₁₂H₂₂O₁₁ —[Δ]→ 8 KCl + 12 CO₂↑ + Lilac Plume",note:"Heat >68 °C on Bunsen Burner."},{cat:"Energetic & Metals",name:"Saltpeter Sugar Smoke Bomb (KNO₃ + Sucrose)",eq:"KNO₃(s) + Sucrose —[Δ]→ Dense White Smoke Plume",note:"Heat on Bunsen/Hotplate >75 °C."},{cat:"Energetic & Metals",name:"Aluminium + Iodine Vapor Eruption",eq:"2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Dense Violet I₂ Vapor",note:"Water triggers instant purple vapor + sparks."},{cat:"Energetic & Metals",name:"Ammonium Dichromate Volcano",eq:"(NH₄)₂Cr₂O₇ —[Δ]→ Cr₂O₃ (Green Ash) + N₂↑ + Sparks",note:"Heat >82 °C for orange sparks & green ash."},{cat:"Energetic & Metals",name:"Catalytic Elephant Toothpaste (H₂O₂ + KI/MnO₂)",eq:"2 H₂O₂(30%) → 2 H₂O + O₂↑ + Hot Foam Column",note:"Vigorous oxygen foam eruption."},{cat:"Energetic & Metals",name:"Calcium Carbide Acetylene Burst",eq:"CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂↓ + Flash",note:"Miners carbide lamp chemistry."},{cat:"Energetic & Metals",name:"Copper + Conc. Nitric Acid NO₂ Plume",eq:"Cu + 4 HNO₃ → Cu(NO₃)₂ (Green-Blue) + 2 NO₂↑ (Brown)",note:"Run inside Walk-In Fume Hood!"},{cat:"Energetic & Metals",name:"Mg / Zn + Acid Hydrogen Effervescence",eq:"Mg / Zn + 2 HCl → MCl₂ + H₂↑ + Heat",note:"Exothermic hydrogen evolution."},{cat:"Energetic & Metals",name:"Aluminium Amphoteric NaOH Reaction",eq:"2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂↑",note:"Proves Al is amphoteric (JEE classic)."},{cat:"Titrations & Redox",name:"Iodine Clock Reaction",eq:"H₂O₂ + 2 I⁻ + 2 H⁺ → I₂ + 2 H₂O  |  S₂O₃²⁻ Delay → Blue-Black",note:"Wait ~3 s while colorless S₂O₃²⁻ depletes, then snaps jet-black with Starch!"},{cat:"Titrations & Redox",name:"Copper–Silver Nitrate Displacement Tree",eq:"Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓",note:"Classic electrochemical series single-displacement metal crystals."},{cat:"Organic Tests",name:"Fischer Esterification (Ethyl Acetate)",eq:"CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ + H₂O",note:"Heat >58 °C with acid catalyst for sweet fruity ester synthesis."},{cat:"Energetic & Metals",name:"Ghost Ammonium Chloride Smoke",eq:"HCl(aq) + NH₃(aq) → NH₄Cl(s) (Dense White Aerosol)",note:"Produces instant billowing white ammonium chloride vapor cloud!"},{cat:"Energetic & Metals",name:"Emerald / Crimson Fire Beaker",eq:"C₂H₅OH + CuCl₂ / SrCl₂ —[Δ]→ Spectral Fire Torch",note:"Heat Ethanol + Metal Salt on Bunsen/Hotplate >62 °C for colored fire!"},{cat:"JEE Salt Analysis",name:"Artificial Blood Vanishing Mask",eq:"[Fe(SCN)]²⁺ (Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Clear)",note:"Oxalate ligand displaces SCN⁻, instantly bleaching red Fe(SCN)²⁺ colorless."},{cat:"Energetic & Metals",name:"Zinc + Sulfur Rocket Propellant Flash",eq:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flash",note:"Amateur rocketry solid propellant reaction inside Crucible."},{cat:"Energetic & Metals",name:"Magnesium + Superheated Steam Ignition",eq:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV Flash",note:"Burning Mg reduces water directly to magnesium oxide & hydrogen gas!"},{cat:"Titrations & Redox",name:"KMnO₄ + FeSO₄ Redox Permanganometry",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺ + 4 H₂O",note:"Self-indicating volumetric titration (+2 CBSE / JEE practical)."},{cat:"JEE Salt Analysis",name:"Nitrate Brown Ring Test (NO₃⁻)",eq:"[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Junction)",note:"Add freshly prepared FeSO₄ + Nitrate salt + H₂SO₄ for classic brown ring!"},{cat:"JEE Salt Analysis",name:"Basic Copper Carbonate (Malachite)",eq:"2 CuSO₄ + 2 Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + CO₂↑",note:"Turquoise malachite precipitate with brisk CO₂."},{cat:"JEE Salt Analysis",name:"Iron(II) Hydroxide Dirty Green",eq:"FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green) + Na₂SO₄",note:"Group III Fe²⁺ test; slowly oxidizes brown."},{cat:"JEE Salt Analysis",name:"Iron(III) Hydroxide Red-Brown",eq:"FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Reddish-Brown)",note:"Group III Fe³⁺ gelatinous precipitate."},{cat:"JEE Salt Analysis",name:"Calcium Carbonate Chalk Test",eq:"CaCl₂ + Na₂CO₃ → CaCO₃↓ (White) + 2 NaCl",note:"Group V Ca²⁺ test."},{cat:"JEE Salt Analysis",name:"Barium Carbonate White Test",eq:"BaCl₂ + Na₂CO₃ → BaCO₃↓ (White) + 2 NaCl",note:"Group V Ba²⁺; soluble in CH₃COOH."},{cat:"JEE Salt Analysis",name:"Strontium Sulfate White Test",eq:"Sr²⁺ + SO₄²⁻ → SrSO₄↓ (White, Ksp = 3.4×10⁻⁷)",note:"Distinguishes Sr²⁺ in Group V."},{cat:"JEE Salt Analysis",name:"Strontium Carbonate Test",eq:"SrCl₂ + Na₂CO₃ → SrCO₃↓ (White)",note:"Confirms Sr²⁺ before crimson flame test."},{cat:"JEE Salt Analysis",name:"Cobalt(II) Hydroxide Blue",eq:"CoCl₂ + 2 NaOH → Co(OH)₂↓ (Blue → Rose Pink)",note:"Classic transition-metal hydroxide."},{cat:"JEE Salt Analysis",name:"Cobalt Sulfide Group IV Black",eq:"CoCl₂ + Na₂S → CoS↓ (Black)",note:"Insoluble in dil. HCl; soluble in aqua regia."},{cat:"JEE Salt Analysis",name:"Nickel Sulfide Group IV Black",eq:"NiSO₄ + Na₂S → NiS↓ (Black)",note:"Precipitates in ammoniacal medium."},{cat:"JEE Salt Analysis",name:"Zinc Sulfide Group IV White",eq:"ZnSO₄ + Na₂S → ZnS↓ (Dirty White)",note:"Only white sulfide in Group IV!"},{cat:"JEE Salt Analysis",name:"Zinc Ferrocyanide Bluish-White",eq:"2 Zn²⁺ + [Fe(CN)₆]⁴⁻ → Zn₂[Fe(CN)₆]↓",note:"High-yield JEE confirmatory test for Zn²⁺."},{cat:"JEE Salt Analysis",name:"Iron(II) Sulfide Black",eq:"Fe²⁺ + S²⁻ → FeS↓ (Black)",note:"Releases H₂S gas with dilute HCl."},{cat:"JEE Salt Analysis",name:"Silver Sulfide Tarnish",eq:"2 AgNO₃ + Na₂S → Ag₂S↓ (Black)",note:"Extremely low Ksp (6×10⁻⁵¹)."},{cat:"JEE Salt Analysis",name:"Silver(I) Oxide Brown",eq:"2 AgNO₃ + 2 NaOH → Ag₂O↓ (Brown) + H₂O",note:"Intermediate in Tollens reagent prep."},{cat:"JEE Salt Analysis",name:"Silver Carbonate Pale Yellow",eq:"2 AgNO₃ + Na₂CO₃ → Ag₂CO₃↓ (Pale Yellow)",note:"Decomposes on warming to Ag₂O + CO₂."},{cat:"JEE Salt Analysis",name:"Lead(II) Carbonate White Lead",eq:"Pb(NO₃)₂ + Na₂CO₃ → PbCO₃↓ (White)",note:"Soluble in dilute HNO₃ and CH₃COOH."},{cat:"JEE Salt Analysis",name:"Lead(II) Sulfate Battery White",eq:"Pb²⁺ + SO₄²⁻ → PbSO₄↓ (Dense White)",note:"Lead-acid accumulator chemistry."},{cat:"JEE Salt Analysis",name:"Lead(II) Chloride Group I Needles",eq:"Pb²⁺ + 2 Cl⁻ → PbCl₂↓ (White Needles)",note:"Unique Group I chloride soluble in hot H₂O!"},{cat:"JEE Salt Analysis",name:"Calcium Oxalate Confirmatory",eq:"Ca²⁺ + C₂O₄²⁻ → CaC₂O₄↓ (White)",note:"Confirms Ca²⁺ in Group V."},{cat:"Titrations & Redox",name:"Copper Iodometry (CuI + I₂)",eq:"2 Cu²⁺ + 4 I⁻ → 2 CuI↓ (White) + I₂ (Brown)",note:"Basis of iodometric Cu²⁺ estimation."},{cat:"Titrations & Redox",name:"Fe³⁺ + KI Redox Oxidation",eq:"2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂ (Brown)",note:"Shows Fe³⁺ is a stronger oxidizer than I₂."},{cat:"Titrations & Redox",name:"Iodine–Thiosulfate Titration",eq:"I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻",note:"Classic JEE iodometric redox titration."},{cat:"Titrations & Redox",name:"Bromine–Thiosulfate Bleach",eq:"Br₂ + S₂O₃²⁻ → 2 Br⁻ + SO₄²⁻",note:"Rapidly decolorizes orange Br₂ water."},{cat:"Titrations & Redox",name:"Dichromate + Sulfite Green Cr³⁺",eq:"Cr₂O₇²⁻ + 3 SO₃²⁻ + 8 H⁺ → 2 Cr³⁺ (Green) + 3 SO₄²⁻",note:"Confirmatory test for SO₃²⁻ gas."},{cat:"Organic Tests",name:"Ethanol Breathalyzer Cr₂O₇²⁻",eq:"3 C₂H₅OH + 2 Cr₂O₇²⁻ + 16 H⁺ → 3 CH₃COOH + 4 Cr³⁺ (Green)",note:"Classic orange-to-emerald primary alcohol test."},{cat:"JEE Salt Analysis",name:"Barium Sulfite Acid-Soluble Test",eq:"Ba²⁺ + SO₃²⁻ → BaSO₃↓ (White)",note:"Unlike BaSO₄, dissolves in dil. HCl!"},{cat:"Titrations & Redox",name:"Thiosulfate Disappearing Cross",eq:"S₂O₃²⁻ + 2 H⁺ → S↓ (Milky Yellow) + SO₂↑",note:"Rate-law kinetics lab demonstration."},{cat:"JEE Salt Analysis",name:"Ferrioxalate Blueprint Complex",eq:"Fe³⁺ + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Chartreuse)",note:"Photochemical actinometer complex."},{cat:"Energetic & Metals",name:"Calcium + Water Milkiness",eq:"Ca + 2 H₂O → Ca(OH)₂↓ + H₂↑",note:"Group 2 reactivity demo."},{cat:"Energetic & Metals",name:"Lithium + Water Crimson Fizz",eq:"2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Glow",note:"Gentle Group 1 alkali reaction."},{cat:"Showcase & Fun",name:"Crimson Strontium Fire Beaker",eq:"Sr²⁺ (650 nm) + C₂H₅OH → Scarlet Flame",note:"Atomic emission fireworks red."},{cat:"Showcase & Fun",name:"Emerald Copper Fire Beaker",eq:"Cu²⁺ (520 nm) + C₂H₅OH → Green Flame",note:"Vivid green boron/copper flame demo."},{cat:"Showcase & Fun",name:"Lilac Potassium Fire Beaker",eq:"K⁺ (404/766 nm) + C₂H₅OH → Royal Violet",note:"Potassium spectral emission."},{cat:"Showcase & Fun",name:"Golden Sodium D-Line Fire",eq:"Na⁺ (589 nm) + C₂H₅OH → Golden Yellow",note:"Intense street-lamp gold flame."},{cat:"Showcase & Fun",name:"Apple-Green Barium Fire",eq:"Ba²⁺ (524 nm) + C₂H₅OH → Lime-Green",note:"Pyrotechnic green star color."},{cat:"Showcase & Fun",name:"Copper–Zinc Displacement Garden",eq:"Zn(s) + CuSO₄ → ZnSO₄ + Cu(s)↓ (Red-Brown)",note:"Watches Cu sponge grow on Zn metal."},{cat:"Showcase & Fun",name:"Rainbow Universal pH Sweep",eq:"Universal Ind + Acid/Base → Red ↔ Green ↔ Indigo",note:"Full visible-spectrum pH showcase."},{cat:"Showcase & Fun",name:"Endothermic Cooling Fizz (Baking Soda)",eq:"NaHCO₃ + CH₃COOH → CO₂↑ (ΔT ≈ −6.5 °C)",note:"Cold CO₂ fog cascades downward!"},{cat:"Showcase & Fun",name:"Black Carbon Sugar Serpent",eq:"C₁₂H₂₂O₁₁ + conc. H₂SO₄ → 12 C(s)↑ + Steam",note:"Rising black porous carbon tower."},{cat:"Showcase & Fun",name:"Magic Water-to-Wine Bleach",eq:"MnO₄⁻ (Purple) + SO₃²⁻ → Mn²⁺ (Clear)",note:"Instant color vanishing magic trick."},{cat:"Showcase & Fun",name:"Cobalt Mood Ring Equilibrium",eq:"[Co(H₂O)₆]²⁺ (Pink) ⇌ [CoCl₄]²⁻ (Blue)",note:"Reversible Le Chatelier mood shift."},{cat:"Showcase & Fun",name:"Magnesium Acid Turbo-Fizz",eq:"Mg + 2 HCl → MgCl₂ + H₂↑ + Spark",note:"Exothermic rapid gas rush."},{cat:"Showcase & Fun",name:"Silver Christmas Tree",eq:"Cu + 2 AgNO₃ → Cu(NO₃)₂ + 2 Ag(s)↓",note:"Glittering metallic silver dendrites."}],Vo=[{category:"JEE Qualitative Analysis",items:[{id:"fe_kscn",title:"Fe³⁺ Blood-Red Thiocyanate Test",equation:"FeCl₃(aq) + 3 KSCN(aq) → [Fe(SCN)(H₂O)₅]²⁺ + 3 KCl",steps:"Dispense Iron(III) Chloride into a beaker or test tube, then add Potassium Thiocyanate (KSCN). An instant deep blood-red complex confirms Fe³⁺.",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) to confirm Fe³⁺",targetReagent:"KSCN"}]},{id:"cr_butterfly",title:"Chromium Pentoxide Blue Butterfly (CrO₅)",equation:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",steps:"Mix Potassium Dichromate + H₂SO₄ in a beaker, then add 30% Hydrogen Peroxide (H₂O₂) to form the vivid deep-blue CrO₅ peroxide complex!",arSteps:[{text:"Dispense Potassium Dichromate (K₂Cr₂O₇) into a beaker",targetReagent:"K2Cr2O7"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Add 30% Hydrogen Peroxide (H₂O₂) for blue CrO₅!",targetReagent:"H2O2"}]},{id:"ba_so4",title:"Sulfate (SO₄²⁻) Confirmation via BaCl₂",equation:"BaCl₂(aq) + CuSO₄(aq) → BaSO₄(s)↓ + CuCl₂(aq)",steps:"Dispense Copper(II) Sulfate into a beaker, then add Barium Chloride (BaCl₂). Dense white BaSO₄ crystals precipitate immediately.",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Barium Chloride (BaCl₂) for white BaSO₄↓",targetReagent:"BaCl2"}]},{id:"co_eq",title:"Cobalt(II) Chloride Equilibrium Shift",equation:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue) + 6 H₂O",steps:"Pour pink Cobalt(II) Chloride into a flask, then add Hydrochloric Acid (HCl) to drive equilibrium toward deep blue [CoCl₄]²⁻.",arSteps:[{text:"Pour Cobalt(II) Chloride (CoCl₂) into a flask",targetReagent:"CoCl2"},{text:"Add Hydrochloric Acid (HCl) to shift equilibrium blue",targetReagent:"HCl"}]},{id:"cu_nh3",title:"Copper(II) Tetraammine & UV-Vis Scan",equation:"[Cu(H₂O)₆]²⁺ + 4 NH₃(aq) → [Cu(NH₃)₄]²⁺ (Royal Sapphire)",steps:"Pour Copper(II) Sulfate into a beaker, add Aqueous Ammonia (NH₄OH) for sapphire-blue [Cu(NH₃)₄]²⁺, then scan on the UV-Vis Spectrophotometer!",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Aqueous Ammonia (NH₄OH) for sapphire complex",targetReagent:"NH3"},{text:"Place vessel on UV-Vis Spectrophotometer & scan [E]",targetEquip:"spectro"}]},{id:"flame_test",title:"Atomic Emission Flame Spectroscopy",equation:"Li⁺ Crimson | Sr²⁺ Red | Na⁺ Gold | Ba²⁺ Green | Cu²⁺ Emerald | K⁺ Lilac",steps:"Pick up the Platinum Flame Loop [E], coat it with SrCl₂ / CuSO₄ / BaCl₂ [F], ignite the Bunsen Burner [E], and hold the loop in the flame [F]!",arSteps:[{text:"Pick up the Platinum Flame Test Loop [E]",targetKind:"flameloop"},{text:"Aim at Strontium Chloride (SrCl₂) & press [F]",targetReagent:"SrCl2"},{text:"Ignite Bunsen Burner [E] & press [F] to see crimson flame",targetEquip:"bunsen"}]},{id:"brown_ring",title:"Nitrate Brown Ring Test (NO₃⁻)",equation:"NO₃⁻ + 3 Fe²⁺ + 4 H⁺ + [Fe(H₂O)₆]²⁺ → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring)",steps:"Combine Lead(II) Nitrate or KNO₃ with Iron(II) Sulfate (FeSO₄) in a test tube, then add Sulfuric Acid (H₂SO₄) to form the signature deep brown ring!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a vessel",targetReagent:"PbNO3"},{text:"Add Iron(II) Sulfate (FeSO₄)",targetReagent:"FeSO4"},{text:"Carefully pour Sulfuric Acid (H₂SO₄) to form Brown Ring!",targetReagent:"H2SO4"}]}]},{category:"+1 / +2 Practicals & Titrations",items:[{id:"hcl_naoh",title:"Acid–Base Titration (Phenolphthalein)",equation:"HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   [ΔH = -57.3 kJ/mol]",steps:"Add HCl + Phenolphthalein to a Titration Flask. Place it under the NaOH Burette and drip NaOH [E] until the vivid magenta endpoint appears at pH > 8.2.",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a flask",targetReagent:"HCl"},{text:"Add Phenolphthalein indicator into the same flask",targetReagent:"Phenolphthalein"},{text:"Place flask under NaOH Burette & drip [E] to pink endpoint",targetEquip:"burette"}]},{id:"golden_rain",title:"Golden Rain Crystallization (PbI₂)",equation:"Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)↓ + 2 KNO₃(aq)",steps:"Mix Lead(II) Nitrate with Potassium Iodide in a beaker. Shimmering golden PbI₂ crystals swirl and settle! Spin in the Centrifuge or heat >70 °C!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI) to form Golden Rain PbI₂↓",targetReagent:"KI"},{text:"Place on Centrifuge & press [E] to separate crystals",targetEquip:"centrifuge"}]},{id:"kmno4_oxalic",title:"JEE KMnO₄ vs Oxalic Acid Titration",equation:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O",steps:"Pour Oxalic Acid (H₂C₂O₄) + H₂SO₄ into a flask, warm on the Hotplate (>50 °C), and titrate with purple KMnO₄ until self-indicator decolorization!",arSteps:[{text:"Pour Oxalic Acid (H₂C₂O₄) into a flask",targetReagent:"H2C2O4"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Warm flask on Hotplate (>50 °C) & titrate with KMnO₄",targetEquip:"hotplate"}]},{id:"chameleon",title:"Chemical Chameleon (Mn Oxidation States)",equation:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",steps:"Mix D-Glucose + NaOH in a beaker, then add KMnO₄. Watch manganese step rapidly through violet, emerald green, and golden amber!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Potassium Permanganate (KMnO₄) to trigger color shift",targetReagent:"KMnO4"}]},{id:"rainbow_ph",title:"Universal Indicator Full pH Rainbow",equation:"pH 1 Red ↔ pH 4 Orange ↔ pH 7 Green ↔ pH 10 Blue ↔ pH 13 Violet",steps:"Add Universal Indicator + HCl to a 500 mL beaker, then slowly titrate or pour NaOH step-by-step to watch every color of the pH rainbow!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Universal pH Indicator (vivid crimson red)",targetReagent:"UniversalInd"},{text:"Gradually add NaOH [F] or use Burette to sweep rainbow!",targetReagent:"NaOH"}]},{id:"cryo_gold",title:"Cryo-Chilled Golden Rain Crystal Snow",equation:"PbI₂(aq, Hot >70 °C) —[Cryo -2 °C]→ PbI₂(s)↓ Shimmering Flakes",steps:"Mix Pb(NO₃)₂ + KI in a beaker, place on the Peltier Cryo Chiller (-2 °C) [E] to trigger sparkling golden crystal precipitation!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI)",targetReagent:"KI"},{text:"Cool on Peltier Cryo Chiller (-2 °C) [E] for crystal snow!",targetEquip:"chiller"}]},{id:"blood_magic",title:"Fake Blood & Oxalate Vanishing Trick",equation:"Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (Red) —[C₂O₄²⁻]→ [Fe(C₂O₄)₃]³⁻ (Clear)",steps:"Synthesize deep artificial blood with FeCl₃ + KSCN, then add Oxalic Acid (H₂C₂O₄) to snap the red complex completely clear!",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) for fake blood",targetReagent:"KSCN"},{text:"Add Oxalic Acid (H₂C₂O₄) to vanish the blood red!",targetReagent:"H2C2O4"}]}]},{category:"Organic & Analytical Chemistry",items:[{id:"tollens",title:"Tollens Silver Mirror Test (Aldehyde)",equation:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓ + NH₃",steps:"Mix D-Glucose with Tollens Reagent in a beaker, then heat on the Hotplate or Bunsen Burner (>42 °C) to coat the vessel with metallic silver!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Tollens Reagent [Ag(NH₃)₂]⁺",targetReagent:"Tollens"},{text:"Warm beaker on Hotplate or Bunsen Burner (>42 °C)",targetEquip:"hotplate"}]},{id:"phenol_fecl3",title:"Phenol Identification (Neutral FeCl₃ & Br₂)",equation:"6 C₆H₅OH + FeCl₃ → Violet Complex  |  C₆H₅OH + 3 Br₂ → White ↓",steps:"Test Phenol Solution with Iron(III) Chloride for a vivid violet complex, or with Bromine Water for white 2,4,6-tribromophenol precipitate!",arSteps:[{text:"Dispense Phenol Solution into a test tube/beaker",targetReagent:"Phenol"},{text:"Add Iron(III) Chloride (FeCl₃) for violet complex",targetReagent:"FeCl3"}]},{id:"blue_bottle",title:'Oscillating "Blue Bottle" Redox Clock',equation:"MB (Blue) + Glucose/OH⁻ → Colorless  |  Swirl [T] + O₂ → Blue",steps:"Mix Glucose + NaOH + Methylene Blue in a flask. It turns colorless on standing; press [T] to swirl/oxygenate and snap it back to deep sapphire blue!",arSteps:[{text:"Pour D-Glucose into a flask",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Methylene Blue Indicator & swirl [T]!",targetReagent:"MethyleneBlue"}]},{id:"fehling",title:"Fehling Reducing Sugar Test (Brick-Red Cu₂O)",equation:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O(s)↓ + 3 H₂O",steps:"Mix D-Glucose with Fehling Solution A+B and warm >45 °C on the Hotplate or Bunsen Burner to precipitate brick-red Cu₂O!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Fehling Solution A+B",targetReagent:"FehlingA"},{text:"Heat on Hotplate or Bunsen Burner (>45 °C)",targetEquip:"hotplate"}]}]},{category:"Energetic & Dramatic Demos (Fume Hood)",items:[{id:"thermite",title:"Thermite Crucible Ignition (Fe₂O₃ + Al + Mg)",equation:"Fe₂O₃(s) + 2 Al(s) —[Mg Fuse, Δ]→ 2 Fe(l) + Al₂O₃ + Spark Shower",steps:"Add Iron(III) Oxide (Fe₂O₃) + Aluminium Powder + Magnesium Ribbon into a Porcelain Crucible, place on the Bunsen Ring Stand, and ignite [E] for an incandescent spark shower!",arSteps:[{text:"Pick up a Porcelain Crucible or Hood beaker",targetKind:"vessel"},{text:"Add Iron(III) Oxide (Fe₂O₃)",targetReagent:"Fe2O3"},{text:"Add Aluminium Powder (Al) & Magnesium Ribbon (Mg)",targetReagent:"AlPowder"},{text:"Place on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"alkali_k",title:"Potassium Metal + Water Lilac Explosion",equation:"2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)↑ + Lilac Fireball",steps:"Engage Fume Hood fan [E]! Fill a 500 mL beaker with DI Water + Phenolphthalein, then drop Potassium Metal (K) for an instant lilac spark burst and magenta KOH!",arSteps:[{text:"Turn ON a Fume Hood exhaust fan [E]",targetEquip:"fumehood"},{text:"Pour Deionized Water (H₂O) into a Hood beaker",targetReagent:"H2O"},{text:"Drop Potassium Metal (K) for lilac ignition!",targetReagent:"KMetal"}]},{id:"kmno4_glycerin",title:"KMnO₄ + Glycerol Spontaneous Flame",equation:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → 7 K₂CO₃ + 7 Mn₂O₃ + Steam + Fire",steps:"Place solid KMnO₄ Crystals in a Fume Hood crucible/beaker and pour Glycerol to trigger spontaneous roaring flames & steam!",arSteps:[{text:"Add KMnO₄ Solid Crystals into a crucible or beaker",targetReagent:"KMnO4Solid"},{text:"Pour Glycerol onto the crystals!",targetReagent:"Glycerin"}]},{id:"al_iodine",title:"Aluminium + Iodine Violet Vapor Eruption",equation:"2 Al(s) + 3 I₂(s) —[H₂O cat.]→ 2 AlI₃ + Purple I₂ Plume + Sparks",steps:"Combine Aluminium Powder + Iodine Crystals in a Hood beaker, then add DI Water as catalyst to unleash billowing purple iodine vapor and sparks!",arSteps:[{text:"Add Aluminium Powder (Al) into a Hood beaker",targetReagent:"AlPowder"},{text:"Add Iodine Crystals (I₂)",targetReagent:"IodineSolid"},{text:"Add Deionized Water (H₂O) to trigger purple vapor!",targetReagent:"H2O"}]},{id:"smoke_bomb",title:"Saltpeter + Sugar Smoke Plume (KNO₃)",equation:"KNO₃(s) + C₁₂H₂₂O₁₁(s) —[Δ]→ K₂CO₃ + N₂↑ + Dense White Smoke",steps:"Combine Potassium Nitrate (KNO₃) + Sucrose in a crucible/beaker and heat on the Bunsen Burner (>75 °C) for a massive billowing white smoke cloud!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) to a vessel",targetReagent:"KNO3Solid"},{text:"Add Sucrose Crystals",targetReagent:"Sucrose"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"elephant_toothpaste",title:'Catalytic Oxygen Foam ("Elephant Toothpaste")',equation:"2 H₂O₂(30%) —[I⁻ / MnO₂]→ 2 H₂O + O₂(g)↑ + Overflowing Foam",steps:"Pour 30% Hydrogen Peroxide into a 500 mL beaker or tall cylinder and add MnO₂ or KI catalyst for an overflowing oxygen foam column!",arSteps:[{text:"Pour 30% Hydrogen Peroxide (H₂O₂) into a large vessel",targetReagent:"H2O2"},{text:"Add MnO₂ or KI catalyst for foam eruption!",targetReagent:"MnO2"}]},{id:"volcano",title:"Ammonium Dichromate Chemical Volcano",equation:"(NH₄)₂Cr₂O₇(s) —[Δ]→ Cr₂O₃(s) (Green Ash) + N₂↑ + Sparks",steps:"Put Ammonium Dichromate in a vessel on the Bunsen Ring Stand and ignite [E] to erupt incandescent sparks and green Cr₂O₃ ash!",arSteps:[{text:"Add Ammonium Dichromate (NH₄)₂Cr₂O₇ to a vessel",targetReagent:"NH4Cr2O7"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"black_powder",title:"Classic Black Powder Deflagration",equation:"2 KNO₃ + S + 3 C —[Δ]→ K₂S + N₂↑ + 3 CO₂↑ + Flash & Smoke",steps:"Mix Potassium Nitrate (KNO₃) + Sulfur Powder + Charcoal inside a Fume Hood Crucible, place on the Bunsen Ring Stand, and ignite [E]!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) into a Crucible",targetReagent:"KNO3Solid"},{text:"Add Charcoal (C) & Sulfur Powder (S₈)",targetReagent:"Charcoal"},{text:"Place Crucible on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"luminol_glow",title:"Luminol Electric-Blue Chemiluminescence",equation:"Luminol + H₂O₂ —[Cu²⁺ / Fe³⁺]→ 3-APA* → hν (425 nm Blue Glow)",steps:"Mix Luminol Reagent + 30% Hydrogen Peroxide (H₂O₂) + a splash of CuSO₄ or FeCl₃ catalyst to watch the solution emit brilliant cold blue chemiluminescence!",arSteps:[{text:"Dispense Luminol Reagent into a flask",targetReagent:"Luminol"},{text:"Add 30% Hydrogen Peroxide (H₂O₂)",targetReagent:"H2O2"},{text:"Add Copper(II) Sulfate (CuSO₄) catalyst for blue glow!",targetReagent:"CuSO4"}]},{id:"carbon_snake",title:"Dehydration Carbon Serpent (Sucrose + H₂SO₄)",equation:"C₁₂H₂₂O₁₁(s) + H₂SO₄ → 12 C(s) (Expanding Column) + 11 H₂O(g)↑",steps:"Add Sucrose Crystals to a beaker in the Fume Hood and pour Sulfuric Acid (H₂SO₄) to grow a steaming black carbon foam column!",arSteps:[{text:"Add Sucrose Crystals to a Hood beaker",targetReagent:"Sucrose"},{text:"Pour Sulfuric Acid (H₂SO₄) to erupt carbon foam!",targetReagent:"H2SO4"}]},{id:"iodine_clock",title:"Delayed Iodine Clock Oscillation Snap",equation:"H₂O₂ + 2 I⁻ + 2 H⁺ —[S₂O₃²⁻ + Starch]→ Sudden I₃⁻–Starch Blue-Black",steps:"Combine H₂SO₄ + KI + Na₂S₂O₃ + Starch + H₂O₂ in a beaker. Watch the clear solution hold steady for 3 seconds before snapping jet-black!",arSteps:[{text:"Dispense Potassium Iodide (KI) into a beaker",targetReagent:"KI"},{text:"Add Sodium Thiosulfate (Na₂S₂O₃) & Starch",targetReagent:"Na2S2O3"},{text:"Add Sulfuric Acid (H₂SO₄) & 30% H₂O₂ to start clock!",targetReagent:"H2O2"}]},{id:"nh4cl_smoke",title:"Ghost Smoke Cloud (HCl + NH₄OH)",equation:"HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol Cloud",steps:"Pour Hydrochloric Acid (HCl) into a 500 mL beaker, then add Aqueous Ammonia (NH₄OH) to unleash thick white ammonium chloride fog!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Aqueous Ammonia (NH₄OH) for white cloud!",targetReagent:"NH3"}]},{id:"green_fire",title:"Emerald Copper-Alcohol Fire Beaker",equation:"C₂H₅OH + CuCl₂ + O₂ —[Δ >62 °C]→ Emerald Green Spectral Flame",steps:"Mix Absolute Ethanol + Copper(II) Chloride (CuCl₂) in a beaker or crucible and heat on the Bunsen Burner or Hotplate for an intense green fire!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Copper(II) Chloride (CuCl₂) for copper ions",targetReagent:"CuCl2"},{text:"Heat on Bunsen Burner or Hotplate [E] to ignite!",targetEquip:"bunsen"}]},{id:"crimson_fire",title:"Strontium Crimson Fire Beaker",equation:"C₂H₅OH + SrCl₂ + O₂ —[Δ >62 °C]→ Deep Ruby Crimson Flame",steps:"Mix Absolute Ethanol + Strontium Chloride (SrCl₂) in a vessel and heat on the Bunsen Burner to burn with dazzling scarlet fireworks color!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Strontium Chloride (SrCl₂)",targetReagent:"SrCl2"},{text:"Heat on Bunsen Burner [E] to ignite crimson fire!",targetEquip:"bunsen"}]},{id:"zn_sulfur",title:"Zinc–Sulfur Rocket Propellant Flash",equation:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flare",steps:"Add Zinc Granules + Sulfur Powder to the Porcelain Crucible inside the Fume Hood, then ignite on the Bunsen Burner!",arSteps:[{text:"Add Zinc Metal Granules (Zn) into the Crucible",targetReagent:"ZnGranules"},{text:"Add Sulfur Powder (S₈) into the same Crucible",targetReagent:"Sulfur"},{text:"Heat on Bunsen Burner [E] to trigger rocket flash!",targetEquip:"bunsen"}]},{id:"mg_steam",title:"Magnesium + Superheated Steam Ignition",equation:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV White Flash",steps:"Place Magnesium Ribbon + Deionized Water in a beaker and heat above 88 °C on the Bunsen Burner or Hotplate for an intense white flash!",arSteps:[{text:"Pour Deionized Water (H₂O) into a beaker",targetReagent:"H2O"},{text:"Add Magnesium Ribbon (Mg)",targetReagent:"MgRibbon"},{text:"Heat >88 °C on Bunsen Burner [E] to ignite!",targetEquip:"bunsen"}]}]}],qa=[{id:"ms_fecl3",label:"Mystery Sample α",reagentId:"FeCl3",cation:"Fe³⁺",anion:"Cl⁻",hint:"Test with KSCN (Blood-Red), K₄[Fe(CN)₆] (Prussian Blue), and AgNO₃ (White AgCl↓)."},{id:"ms_cuso4",label:"Mystery Sample β",reagentId:"CuSO4",cation:"Cu²⁺",anion:"SO₄²⁻",hint:"Test with NH₄OH (Sapphire Complex), BaCl₂ (White BaSO₄↓), and Bunsen Flame (Emerald Green)."},{id:"ms_pbno3",label:"Mystery Sample γ",reagentId:"PbNO3",cation:"Pb²⁺",anion:"NO₃⁻",hint:"Test with KI (Golden Rain PbI₂↓), K₂CrO₄ (Chrome Yellow), and Na₂S (Black PbS↓)."},{id:"ms_baCl2",label:"Mystery Sample δ",reagentId:"BaCl2",cation:"Ba²⁺",anion:"Cl⁻",hint:"Test with CuSO₄/H₂SO₄ (White BaSO₄↓), AgNO₃ (AgCl↓), and Flame Loop (Apple Green)."},{id:"ms_cocl2",label:"Mystery Sample ε",reagentId:"CoCl2",cation:"Co²⁺",anion:"Cl⁻",hint:"Add conc. HCl to shift Pink → Deep Blue [CoCl₄]²⁻, and test Cl⁻ with AgNO₃."},{id:"ms_na2co3",label:"Mystery Sample ζ",reagentId:"Na2CO3",cation:"Na⁺",anion:"CO₃²⁻",hint:"Test with HCl (CO₂↑ effervescence), Limewater (Milky CaCO₃↓), and Flame Loop (Golden Yellow)."}],rc=[{id:"ar_visor",title:"Augmented Chemist",desc:"Equip the Northwind AI Smart Glasses",xp:50},{id:"first_flame",title:"Ignition Sequence",desc:"Ignite a Bunsen Burner",xp:40},{id:"precision_mass",title:"Milligram Precision",desc:"Weigh a vessel on the Analytical Balance",xp:50},{id:"titration_pro",title:"Endpoint Maestro",desc:"Reach the Phenolphthalein magenta endpoint",xp:100},{id:"golden_rain",title:"Alchemist’s Gold",desc:"Precipitate Golden Rain PbI₂ crystals",xp:90},{id:"jee_fe3",title:"JEE Analyst",desc:"Confirm Fe³⁺ with blood-red [Fe(SCN)]²⁺",xp:80},{id:"cr_butterfly",title:"Blue Butterfly",desc:"Synthesize deep-blue Chromium Pentoxide CrO₅",xp:110},{id:"chameleon_master",title:"Chameleon Chemist",desc:"Observe KMnO₄ step through multiple colors",xp:100},{id:"flame_spec",title:"Spectrum Hunter",desc:"Perform an atomic emission Flame Test",xp:75},{id:"silver_mirror",title:"Silver Mirror Artisan",desc:"Reduce Tollens Reagent to metallic Ag↓",xp:110},{id:"spectro_scan",title:"Beer–Lambert Explorer",desc:"Scan a sample on the UV-Vis Spectrophotometer",xp:80},{id:"centrifuge_spin",title:"6,000 RPM",desc:"Separate a precipitate in the Centrifuge",xp:70},{id:"thermite_forge",title:"Thermite Forge",desc:"Ignite a high-temperature Thermite reaction",xp:150},{id:"energetic_blast",title:"Thermochemical Daredevil",desc:"Trigger an energetic flash or smoke plume",xp:120},{id:"mystery_solver",title:"Unknown Salt Detective",desc:"Correctly identify a Mystery JEE Salt",xp:140},{id:"journal_author",title:"Lab Chronicler",desc:"Save an observation in your Lab Journal",xp:60}];function Ks(s,{tintHex:e=2502717,strength:t=.2,roughBoost:n=.14,scale:i=2.8,sharpness:o=2.4}={}){const a=new Ne(e),r=`slope_mask_${e.toString(16)}_${t.toFixed(2)}_${n.toFixed(2)}_${i.toFixed(1)}`;return s.customProgramCacheKey=()=>r,s.onBeforeCompile=l=>{l.uniforms.uSlopeTint={value:a},l.uniforms.uSlopeStrength={value:t},l.uniforms.uSlopeRoughBoost={value:n},l.uniforms.uSlopeScale={value:i},l.uniforms.uSlopeSharpness={value:o},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vSlopeWorldPos;
         varying vec3 vSlopeWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vec4 slopeWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           slopeWp = instanceMatrix * slopeWp;
         #endif
         slopeWp = modelMatrix * slopeWp;
         vSlopeWorldPos = slopeWp.xyz;
         vec3 slopeWn = objectNormal;
         #ifdef USE_INSTANCING
           slopeWn = mat3(instanceMatrix) * slopeWn;
         #endif
         vSlopeWorldNormal = normalize(mat3(modelMatrix) * slopeWn);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uSlopeTint;
         uniform float uSlopeStrength;
         uniform float uSlopeRoughBoost;
         uniform float uSlopeScale;
         uniform float uSlopeSharpness;
         varying vec3 vSlopeWorldPos;
         varying vec3 vSlopeWorldNormal;
         float _slopeHash(vec2 p) {
           return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
         }
         float _slopeNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           f = f * f * (3.0 - 2.0 * f);
           float a = _slopeHash(i);
           float b = _slopeHash(i + vec2(1.0, 0.0));
           float c = _slopeHash(i + vec2(0.0, 1.0));
           float d = _slopeHash(i + vec2(1.0, 1.0));
           return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         float _upMask = pow(clamp(vSlopeWorldNormal.y, 0.0, 1.0), uSlopeSharpness);
         float _wNoise = _slopeNoise(vSlopeWorldPos.xz * uSlopeScale) * 0.65
                       + _slopeNoise(vSlopeWorldPos.xz * uSlopeScale * 2.3 + vec2(4.1, 1.7)) * 0.35;
         float _slopeFactor = _upMask * (0.45 + 0.55 * _wNoise);
         diffuseColor.rgb = mix(diffuseColor.rgb, uSlopeTint, _slopeFactor * uSlopeStrength);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float _upR = pow(clamp(vSlopeWorldNormal.y, 0.0, 1.0), uSlopeSharpness);
         float _rN = _slopeNoise(vSlopeWorldPos.xz * (uSlopeScale * 1.4));
         roughnessFactor = clamp(roughnessFactor + _upR * uSlopeRoughBoost * (0.55 + 0.45 * _rN), 0.08, 0.98);`)},s.needsUpdate=!0,s}function g1(s){const e=new Fu;e.background=new Ne(725015);const t=new Se({color:1449256,side:cn}),n=new b(new ae(20,8,16),t);n.position.set(0,2.5,0),e.add(n);const i=new b(new Je(20,16),new Se({color:1119775}));i.rotation.x=-Math.PI/2,i.position.y=-1.49,e.add(i);const o=new Se({color:new Ne(1.05,.98,.88)});for(const u of[-6,-2,2,6])for(const f of[-4,2.5]){const x=new b(new Je(1.8,.55),o);x.rotation.x=Math.PI/2,x.position.set(u,6.45,f),e.add(x)}const a=new Se({color:new Ne(.32,.62,.88)}),r=new b(new Je(9,2.2),a);r.rotation.y=Math.PI/2,r.position.set(-9.92,2.6,0),e.add(r);const l=new b(new Je(8,1.8),new Se({color:new Ne(.28,.31,.36)}));l.rotation.y=-Math.PI/2,l.position.set(9.92,2.6,0),e.add(l);const c=new b(new Je(6,1.6),new Se({color:new Ne(.22,.38,.48)}));c.position.set(-1.5,2.7,-7.92),e.add(c);const h=new ec(s);h.compileEquirectangularShader();const d=h.fromScene(e,.04);return h.dispose(),d.texture}function x1(s){const e=new $e,t=[],n=`
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDirW;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDirW = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,i=`
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uTime;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDirW;
    varying vec3 vWorldPos;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      // Soft edge fade using Fresnel view alignment so cones never show hard silhouettes
      float ndv = abs(dot(normalize(vNormalW), normalize(vViewDirW)));
      float edgeFade = pow(ndv, 1.85);
      // Top-to-bottom soft attenuation (vUv.y = 1 near source, 0 at floor)
      float vertFade = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
      // Subtle animated dust streaks drifting downward
      float n1 = noise(vec2(vUv.x * 5.0 + uSeed, vUv.y * 2.5 + uTime * 0.08));
      float n2 = noise(vec2(vWorldPos.xz * 0.85 + vec2(uTime * 0.04, -uTime * 0.05)));
      float dust = 0.72 + 0.28 * (n1 * 0.6 + n2 * 0.4);
      // Tiny twinkling floating cleanroom dust motes
      float mote = smoothstep(0.965, 0.995, noise(vWorldPos.xy * 11.0 + vec2(uTime * 0.14, -uTime * 0.21)));
      float alpha = edgeFade * vertFade * dust * uIntensity + mote * edgeFade * vertFade * 0.045;
      gl_FragColor = vec4(uColor * alpha, alpha);
    }
  `,o=(c,h,d)=>{const u={uColor:{value:new Ne(c)},uIntensity:{value:h},uTime:{value:0},uSeed:{value:d}};return t.push(u),new Zt({uniforms:u,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,blending:Bn,side:Pt})},a=new ee(.55,2.05,3.6,20,1,!0);let r=.7;for(const[c,h]of[[-3,0],[3,0],[-3,6],[3,6],[0,-6]]){const d=new b(a,o(15853266,.032,r));d.position.set(c,2.38,h),d.renderOrder=6,e.add(d),r+=1.9}const l=new ee(.85,2.35,6.2,20,1,!0);for(const c of[-3.2,0,3.2]){const h=new b(l,o(5417192,.048,r));h.position.set(-10.35,1.85,c),h.rotation.z=-1.16,h.renderOrder=6,e.add(h),r+=2.3}return s.add(e),{group:e,update:c=>{for(const h of t)h.uTime.value=c},setVisible:c=>{e.visible=c}}}function v1(s=.038,e=.145,t=3718648){const n=new ee(s,s,e,12,1,!1),i={uTime:{value:0},uColor:{value:new Ne(t)},uCoreColor:{value:new Ne(14742270)},uIntensity:{value:1},uRadius:{value:s},uHeight:{value:e}},o=new Zt({uniforms:i,vertexShader:`
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;
      void main() {
        vLocalPos = position;
        vLocalCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uIntensity;
      uniform float uRadius;
      uniform float uHeight;
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
              mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
              mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        v += a * vnoise(p); p *= 2.07; a *= 0.5;
        v += a * vnoise(p); p *= 2.03; a *= 0.5;
        v += a * vnoise(p);
        return v;
      }

      float flameDensity(vec3 p) {
        // Normalize height h in [0, 1] from bottom of cylinder
        float h = (p.y + uHeight * 0.5) / uHeight;
        if (h < 0.0 || h > 1.0) return 0.0;

        vec3 np = vec3(p.x * 38.0, p.y * 22.0 - uTime * 9.5, p.z * 38.0);
        float turb = (fbm(np) - 0.5) * 1.45 * pow(h, 0.72);
        vec2 radial = p.xz + vec2(turb * 0.014, -turb * 0.011);
        float dist = length(radial);

        // Tapered teardrop laminar Bunsen profile
        float outerR = uRadius * (0.48 + 0.32 * sin(min(1.0, h * 1.25) * 3.14159)) * (1.0 - pow(h, 1.35));
        float d = smoothstep(max(0.002, outerR), 0.0, dist);
        d *= smoothstep(0.0, 0.08, h) * smoothstep(1.0, 0.62, h);
        return d;
      }

      void main() {
        vec3 ro = vLocalCam;
        if (length(ro) > 12.0) discard;
        vec3 rd = normalize(vLocalPos - vLocalCam);
        float maxDist = uRadius * 3.2;
        float startDist = max(0.0, length(vLocalPos - ro) - maxDist * 0.55);
        float stepLen = (maxDist * 0.92) / 20.0;

        vec3 col = vec3(0.0);
        float accAlpha = 0.0;

        for (int i = 0; i < 20; i++) {
          float t = startDist + float(i) * stepLen;
          vec3 p = ro + rd * t;
          float h = clamp((p.y + uHeight * 0.5) / uHeight, 0.0, 1.0);
          float d = flameDensity(p);
          if (d > 0.004) {
            // Inner blue-white hot core vs colored outer laminar envelope
            float core = smoothstep(0.58, 0.92, d) * smoothstep(0.55, 0.14, h);
            vec3 sampleCol = mix(uColor * 1.35, uCoreColor * 1.85, core);
            float w = d * 0.22 * (1.0 - accAlpha);
            col += sampleCol * w;
            accAlpha += w * 0.85;
            if (accAlpha > 0.96) break;
          }
        }
        if (accAlpha < 0.01) discard;
        col *= uIntensity;
        gl_FragColor = vec4(col, clamp(accAlpha * uIntensity, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:Bn,side:cn}),a=new b(n,o);return a.renderOrder=8,{mesh:a,uniforms:i,setColor:r=>{i.uColor.value.setHex(r),i.uCoreColor.value.setHex(r===3718648?14742270:16775149)},update:r=>{i.uTime.value=r}}}function y1(s=.095){const e=new zt(s,24,24),t={uTime:{value:0},uColorA:{value:new Ne(959977)},uColorB:{value:new Ne(8246268)},uRadius:{value:s}},n=new Zt({uniforms:t,vertexShader:`
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;
      void main() {
        vLocalPos = position;
        vLocalCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uRadius;
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;

      float gyroid(vec3 p) {
        return abs(dot(sin(p), cos(p.yzx)));
      }

      void main() {
        vec3 ro = vLocalCam;
        if (length(ro) > 12.0) discard;
        vec3 rd = normalize(vLocalPos - vLocalCam);
        float tCenter = dot(-ro, rd);
        vec3 col = vec3(0.0);
        float alpha = 0.0;
        float span = uRadius * 1.9;
        float dt = span / 18.0;
        float tStart = tCenter - span * 0.5;

        for (int i = 0; i < 18; i++) {
          vec3 p = ro + rd * (tStart + float(i) * dt);
          float r = length(p) / uRadius;
          if (r < 0.96) {
            float g = gyroid(p * 42.0 + vec3(uTime * 1.1, -uTime * 0.8, uTime * 0.6));
            float filament = smoothstep(0.28, 0.015, g);
            float core = smoothstep(0.45, 0.0, r);
            vec3 c = mix(uColorA, uColorB, filament * 0.7 + core * 0.5);
            float d = (filament * 0.14 + core * 0.18) * (1.0 - r * r);
            col += c * d;
            alpha += d * 0.65;
          }
        }
        // Subtle Fresnel glass edge
        float fres = pow(1.0 - abs(dot(normalize(vLocalPos), normalize(vLocalCam - vLocalPos))), 2.8);
        col += uColorB * fres * 0.42;
        alpha = clamp(alpha + fres * 0.25, 0.0, 0.92);
        gl_FragColor = vec4(col * 0.95, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Bn}),i=new b(e,n);return i.renderOrder=7,{mesh:i,update:o=>{t.uTime.value=o}}}class Nt{constructor(e,t,{castShadow:n=!1,receiveShadow:i=!1}={}){this.geometry=e,this.material=t,this.castShadow=n,this.receiveShadow=i,this.items=[]}add(e,t=null,n=null,i=null){this.items.push({pos:e,rot:t,scale:n,colorHex:i})}build(e){if(this.items.length===0)return null;const t=new Bu(this.geometry,this.material,this.items.length);t.castShadow=this.castShadow,t.receiveShadow=this.receiveShadow;const n=new Wt,i=new Ne;for(let o=0;o<this.items.length;o++){const a=this.items[o];n.position.set(a.pos[0],a.pos[1],a.pos[2]),a.rot?n.rotation.set(a.rot[0],a.rot[1],a.rot[2]):n.rotation.set(0,0,0),a.scale?n.scale.set(a.scale[0],a.scale[1],a.scale[2]):n.scale.set(1,1,1),n.updateMatrix(),t.setMatrixAt(o,n.matrix),a.colorHex!=null&&(i.setHex(a.colorHex),t.setColorAt(o,i))}return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.computeBoundingSphere(),e.add(t),t}}function S1(s,e,t){const n=new ae(24.8,.045,.045),i=new ae(.028,.36,.028),o=new Nt(n,t),a=new Nt(i,e);for(const h of[-7.6,-2.5,2.5,7.6]){o.add([0,4.06,h]),o.add([0,3.82,h]);for(let d=-11.2;d<=11.2;d+=1.4)a.add([d,3.94,h],[0,0,d%2.8<1.4?.56:-.56])}o.build(s),a.build(s);const r=(h,d,u=.022)=>{const f=new vs(h.map(p=>new w(p[0],p[1],p[2]))),x=new Ri(f,28,u,8,!1),v=new Q({color:d,roughness:.38,metalness:.65}),m=new b(x,v);return s.add(m),m};r([[-10.4,1.55,-9.45],[-10.4,3.74,-9.45],[-4,3.74,-9.45],[3.6,3.74,-9.45],[10.2,3.74,-9.45]],3359061,.024),r([[-10.85,1.55,-9.45],[-10.85,3.68,-9.45],[-6,3.68,-9.45],[0,3.68,-5.2],[0,3.68,.1]],1467700,.022),r([[-11.3,1.55,-9.45],[-11.3,3.62,-9.45],[6.9,3.62,-9.45]],10033947,.02),r([[0,3.86,-8.8],[0,3.86,.1],[0,3.86,4.4]],223649,.02);const l=new yt(.032,.006,6,12),c=new Nt(l,new Q({color:11569990,roughness:.34,metalness:.8}));for(let h=-10;h<=10;h+=2.5)c.add([h,3.74,-9.45],[0,Math.PI/2,0]);c.build(s)}function Bt(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}function _1(){const e=Bt(512,512),t=Bt(512,512),n=Bt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#242b36",i.fillRect(0,0,512,512),o.fillStyle="#b4b4b4",o.fillRect(0,0,512,512),a.fillStyle="#888888",a.fillRect(0,0,512,512);for(let h=0;h<4800;h++){const d=Math.random()*512,u=Math.random()*512,f=.8+Math.random()*2.2,x=30+Math.floor(Math.random()*30);i.fillStyle=`rgb(${x},${x+5},${x+11})`,i.fillRect(d,u,f,f);const v=152+Math.floor(Math.random()*58);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(d,u,f,f);const m=115+Math.floor(Math.random()*28);a.fillStyle=`rgb(${m},${m},${m})`,a.fillRect(d,u,f,f)}i.strokeStyle="rgba(12, 16, 22, 0.72)",i.lineWidth=3,o.strokeStyle="#d0d0d0",o.lineWidth=4,a.strokeStyle="#282828",a.lineWidth=5;for(const h of[0,512/2])for(const d of[i,o,a])d.beginPath(),d.moveTo(h,0),d.lineTo(h,512),d.moveTo(0,h),d.lineTo(512,h),d.stroke();const r=new Mt(e);r.wrapS=r.wrapT=kt,r.repeat.set(13,10),r.colorSpace=_t,r.anisotropy=4;const l=new Mt(t);l.wrapS=l.wrapT=kt,l.repeat.set(13,10);const c=new Mt(n);return c.wrapS=c.wrapT=kt,c.repeat.set(13,10),{map:r,roughnessMap:l,bumpMap:c}}function M1(){const e=Bt(512,512),t=Bt(512,512),n=Bt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#151b24",i.fillRect(0,0,512,512),o.fillStyle="#bdbdbd",o.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let h=0;h<4800;h++){const d=Math.random()*512,u=Math.random()*512,f=1+Math.random()*2.2,x=17+Math.floor(Math.random()*19);i.fillStyle=`rgb(${x},${x+5},${x+12})`,i.fillRect(d,u,f,f);const v=166+Math.floor(Math.random()*52);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(d,u,f,f);const m=114+Math.floor(Math.random()*26);a.fillStyle=`rgb(${m},${m},${m})`,a.fillRect(d,u,f,f)}i.strokeStyle="rgba(7, 10, 14, 0.7)",i.lineWidth=2,i.strokeRect(1,1,510,510);const r=new Mt(e);r.wrapS=r.wrapT=kt,r.repeat.set(5,2),r.colorSpace=_t;const l=new Mt(t);l.wrapS=l.wrapT=kt,l.repeat.set(5,2);const c=new Mt(n);return c.wrapS=c.wrapT=kt,c.repeat.set(5,2),{map:r,roughnessMap:l,bumpMap:c}}function b1(){const e=Bt(256,256),t=Bt(256,256),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#1b222c",n.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<256;r++){const l=Math.sin(r*.25)*3+Math.random()*5,c=24+l,h=31+l*1.1,d=42+l*1.25;n.fillStyle=`rgb(${c},${h},${d})`,n.fillRect(0,r,256,1);const u=124+l*1.4;i.fillStyle=`rgb(${u},${u},${u})`,i.fillRect(0,r,256,1)}n.strokeStyle="rgba(56, 189, 248, 0.16)",n.lineWidth=3,n.strokeRect(4,4,248,248);const o=new Mt(e);o.wrapS=o.wrapT=kt,o.colorSpace=_t;const a=new Mt(t);return a.wrapS=a.wrapT=kt,{map:o,bumpMap:a}}function C1(){const e=Bt(512,512),t=Bt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#37404c",n.fillRect(0,0,512,512),i.fillStyle="#828282",i.fillRect(0,0,512,512);for(let r=0;r<4200;r++){const l=Math.random()*512,c=Math.random()*512,h=48+Math.floor(Math.random()*20);n.fillStyle=`rgb(${h},${h+6},${h+14})`,n.fillRect(l,c,2,2);const d=114+Math.floor(Math.random()*28);i.fillStyle=`rgb(${d},${d},${d})`,i.fillRect(l,c,2,2)}n.strokeStyle="rgba(20, 25, 32, 0.72)",n.lineWidth=4,i.strokeStyle="#303030",i.lineWidth=5;for(const r of[n,i])r.strokeRect(2,2,508,508),r.beginPath(),r.moveTo(512/2,0),r.lineTo(512/2,512),r.stroke();const o=new Mt(e);o.wrapS=o.wrapT=kt,o.repeat.set(8,2),o.colorSpace=_t;const a=new Mt(t);return a.wrapS=a.wrapT=kt,a.repeat.set(8,2),{map:o,bumpMap:a}}function w1(){const e=Bt(512,512),t=Bt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#202630",n.fillRect(0,0,512,512),i.fillStyle="#b4b4b4",i.fillRect(0,0,512,512);const o=128,a=64;for(let c=0;c<512;c+=a){const h=c/a%2*(o/2);for(let d=-o;d<512+o;d+=o){const u=34+Math.floor(Math.random()*10);n.fillStyle=`rgb(${u},${u+6},${u+14})`,n.fillRect(d+h+3,c+3,o-6,a-6)}}n.strokeStyle="#141920",n.lineWidth=3,i.strokeStyle="#303030",i.lineWidth=5;for(let c=0;c<512;c+=a){for(const d of[n,i])d.beginPath(),d.moveTo(0,c),d.lineTo(512,c),d.stroke();const h=c/a%2*(o/2);for(let d=h;d<=512;d+=o)for(const u of[n,i])u.beginPath(),u.moveTo(d,c),u.lineTo(d,c+a),u.stroke()}const r=new Mt(e);r.wrapS=r.wrapT=kt,r.repeat.set(11,2.5),r.colorSpace=_t;const l=new Mt(t);return l.wrapS=l.wrapT=kt,l.repeat.set(11,2.5),{map:r,bumpMap:l}}function E1(){const e=Bt(256,256),t=e.getContext("2d");t.fillStyle="#222833",t.fillRect(0,0,256,256),t.strokeStyle="#161b23",t.lineWidth=4,t.strokeRect(2,2,252,252);for(let i=0;i<600;i++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);const n=new Mt(e);return n.wrapS=n.wrapT=kt,n.repeat.set(14,11),n.colorSpace=_t,n}function T1(){const e=Bt(256,256),t=e.getContext("2d");t.fillStyle="#9aa6b5",t.fillRect(0,0,256,256);for(let i=0;i<256;i++){const o=138+Math.floor(Math.random()*26);t.fillStyle=`rgb(${o},${o+5},${o+10})`,t.fillRect(0,i,256,1)}const n=new Mt(e);return n.wrapS=n.wrapT=kt,n.colorSpace=_t,n}function A1(){const s=Bt(1024,580),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#38bdf8",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#e2e8f0",e.font="bold 30px Segoe UI, sans-serif",e.fillText("PERIODIC TABLE OF THE ELEMENTS",32,54),e.fillStyle="#94a3b8",e.font="15px Segoe UI, sans-serif",e.fillText("NORTHWIND STUDIO • ALCHEMIA IUPAC REFERENCE",34,78);const t=[[1,1,"H","#38bdf8"],[18,1,"He","#a78bfa"],[1,2,"Li","#ef4444"],[2,2,"Be","#f97316"],[13,2,"B","#eab308"],[14,2,"C","#22c55e"],[15,2,"N","#22c55e"],[16,2,"O","#22c55e"],[17,2,"F","#14b8a6"],[18,2,"Ne","#a78bfa"],[1,3,"Na","#ef4444"],[2,3,"Mg","#f97316"],[13,3,"Al","#06b6d4"],[14,3,"Si","#eab308"],[15,3,"P","#22c55e"],[16,3,"S","#22c55e"],[17,3,"Cl","#14b8a6"],[18,3,"Ar","#a78bfa"],[1,4,"K","#ef4444"],[2,4,"Ca","#f97316"],[3,4,"Sc","#3b82f6"],[4,4,"Ti","#3b82f6"],[5,4,"V","#3b82f6"],[6,4,"Cr","#3b82f6"],[7,4,"Mn","#3b82f6"],[8,4,"Fe","#3b82f6"],[9,4,"Co","#3b82f6"],[10,4,"Ni","#3b82f6"],[11,4,"Cu","#3b82f6"],[12,4,"Zn","#3b82f6"],[13,4,"Ga","#06b6d4"],[14,4,"Ge","#eab308"],[15,4,"As","#eab308"],[16,4,"Se","#22c55e"],[17,4,"Br","#14b8a6"],[18,4,"Kr","#a78bfa"],[1,5,"Rb","#ef4444"],[2,5,"Sr","#f97316"],[3,5,"Y","#3b82f6"],[4,5,"Zr","#3b82f6"],[5,5,"Nb","#3b82f6"],[6,5,"Mo","#3b82f6"],[7,5,"Tc","#3b82f6"],[8,5,"Ru","#3b82f6"],[9,5,"Rh","#3b82f6"],[10,5,"Pd","#3b82f6"],[11,5,"Ag","#3b82f6"],[12,5,"Cd","#3b82f6"],[13,5,"In","#06b6d4"],[14,5,"Sn","#06b6d4"],[15,5,"Sb","#eab308"],[16,5,"Te","#eab308"],[17,5,"I","#14b8a6"],[18,5,"Xe","#a78bfa"],[1,6,"Cs","#ef4444"],[2,6,"Ba","#f97316"],[3,6,"La","#60a5fa"],[4,6,"Hf","#3b82f6"],[5,6,"Ta","#3b82f6"],[6,6,"W","#3b82f6"],[7,6,"Re","#3b82f6"],[8,6,"Os","#3b82f6"],[9,6,"Ir","#3b82f6"],[10,6,"Pt","#3b82f6"],[11,6,"Au","#3b82f6"],[12,6,"Hg","#3b82f6"],[13,6,"Tl","#06b6d4"],[14,6,"Pb","#06b6d4"],[15,6,"Bi","#06b6d4"],[16,6,"Po","#eab308"],[17,6,"At","#14b8a6"],[18,6,"Rn","#a78bfa"],[1,7,"Fr","#ef4444"],[2,7,"Ra","#f97316"],[3,7,"Ac","#818cf8"],[4,7,"Rf","#3b82f6"],[5,7,"Db","#3b82f6"],[6,7,"Sg","#3b82f6"],[7,7,"Bh","#3b82f6"],[8,7,"Hs","#3b82f6"],[9,7,"Mt","#3b82f6"],[10,7,"Ds","#3b82f6"],[11,7,"Rg","#3b82f6"],[12,7,"Cn","#3b82f6"],[13,7,"Nh","#06b6d4"],[14,7,"Fl","#06b6d4"],[15,7,"Mc","#06b6d4"],[16,7,"Lv","#06b6d4"],[17,7,"Ts","#14b8a6"],[18,7,"Og","#a78bfa"]],n=50,i=56,o=38,a=104;let r=1;for(const[c,h,d,u]of t){const f=o+(c-1)*(n+3),x=a+(h-1)*(i+3);e.fillStyle="#18202c",e.fillRect(f,x,n,i),e.strokeStyle=u,e.lineWidth=2,e.strokeRect(f,x,n,i),e.fillStyle="#94a3b8",e.font="10px Consolas, monospace",e.fillText(String(r++),f+4,x+13),e.fillStyle="#f8fafc",e.font="bold 20px Segoe UI, sans-serif",e.fillText(d,f+10,x+38)}const l=new Mt(s);return l.colorSpace=_t,l}function R1(){const s=Bt(960,560),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#10b981",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#34d399",e.font="bold 26px Segoe UI, sans-serif",e.fillText("JEE / +1 / +2 QUALITATIVE SALT ANALYSIS & FLAME CHART",30,52);const t=[["Cation / Anion","Confirmatory Reagent","Observation","#38bdf8"],["Fe³⁺ (Group III)","KSCN  or  K₄[Fe(CN)₆]","Blood-Red [Fe(SCN)]²⁺  |  Prussian Blue","#f87171"],["Cu²⁺ (Group II)","Excess NH₄OH (NH₃)","Deep Sapphire [Cu(NH₃)₄]²⁺ Complex","#60a5fa"],["Pb²⁺ (Group I/II)","KI (aq)","Golden Yellow PbI₂↓ (Dissolves >70 °C)","#facc15"],["SO₄²⁻ (Anion)","BaCl₂ (aq)","Dense White BaSO₄↓ (Insoluble in HCl)","#f1f5f9"],["CO₃²⁻ (Anion)","Dil. HCl + Limewater","Brisk CO₂↑ + Milky CaCO₃↓","#cbd5e1"],["Cl⁻ / I⁻ (Halides)","AgNO₃ (aq)","White AgCl↓  |  Yellow AgI↓","#fde047"],["Aldehyde / Sugar","Tollens / Fehling + Δ","Silver Mirror Ag↓  |  Brick-Red Cu₂O↓","#fb923c"],["Ethanol (R-OH)","K₂Cr₂O₇ + H₂SO₄","Orange Cr(VI) → Emerald Cr³⁺","#34d399"],["Flame Tests","Pt Wire Loop / Bunsen","Li⁺ Crimson • Na⁺ Gold • Ba²⁺ Green • Cu²⁺ Emerald","#fbbf24"]];let n=96;for(let o=0;o<t.length;o++){const[a,r,l,c]=t[o];e.fillStyle=o===0?"rgba(56, 189, 248, 0.14)":o%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.22)",e.fillRect(28,n,s.width-56,42),e.fillStyle=c,e.font=o===0?"bold 17px Segoe UI, sans-serif":"bold 16px Consolas, monospace",e.fillText(a,40,n+27),e.fillStyle="#e2e8f0",e.fillText(r,275,n+27),e.fillStyle="#a7f3d0",e.fillText(l,535,n+27),n+=45}const i=new Mt(s);return i.colorSpace=_t,i}const Yr=new Map;function O1(s){if(Yr.has(s.id))return Yr.get(s.id);const e=Bt(512,256),t=e.getContext("2d");t.fillStyle="#c4cdd6",t.fillRect(0,0,512,256);const n=s.kind==="acid"?"#b91c1c":s.kind==="base"?"#1d4ed8":s.kind==="oxidizer"?"#b45309":s.kind==="indicator"?"#0f766e":s.kind==="organic"?"#0369a1":"#047857";t.fillStyle=n,t.fillRect(0,0,512,34),t.fillStyle="#ffffff",t.font="bold 17px Segoe UI, sans-serif",t.fillText("ALCHEMIA ANALYTICAL GRADE",16,23),t.fillStyle="#0f172a",t.font="bold 40px Segoe UI, sans-serif",t.fillText(s.formula,18,90),t.fillStyle="#334155",t.font="bold 21px Segoe UI, sans-serif",t.fillText(s.name,18,126),t.fillStyle="#475569",t.font="18px Consolas, monospace",t.fillText(`Molarity: ${s.molarity} M  |  ρ: ${s.density} g/mL`,18,165),t.fillText(`Nominal pH: ${s.pH.toFixed(1)}`,18,196);const[i,o,a]=(s.hazard||"0-0-0").split("-"),r=438,l=148,c=28,h=(u,f,x,v)=>{t.save(),t.translate(r+u,l+f),t.rotate(Math.PI/4),t.fillStyle=x,t.fillRect(-c/2,-c/2,c,c),t.strokeStyle="#0f172a",t.lineWidth=2,t.strokeRect(-c/2,-c/2,c,c),t.restore(),t.fillStyle=x==="#facc15"?"#0f172a":"#ffffff",t.font="bold 18px Consolas, monospace",t.textAlign="center",t.fillText(v,r+u,l+f+6),t.textAlign="left"};h(-21,0,"#2563eb",i),h(0,-21,"#dc2626",o),h(21,0,"#facc15",a),h(0,21,"#ffffff",""),t.strokeStyle="#94a3b8",t.lineWidth=4,t.strokeRect(2,2,508,252);const d=new Mt(e);return d.colorSpace=_t,Yr.set(s.id,d),d}let Eo=null;function P1(){if(Eo)return Eo;const s=Bt(256,256),e=s.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.9)",e.fillStyle="rgba(255, 255, 255, 0.92)",e.font="bold 14px Consolas, monospace",e.lineWidth=2;for(let t=0;t<10;t++){const n=215-t*19,i=t%2===0;e.beginPath(),e.moveTo(86,n),e.lineTo(i?132:112,n),e.stroke(),i&&e.fillText(`${(t/2+1)*50}`,138,n+5)}return e.font="bold 12px Segoe UI, sans-serif",e.fillText("PYREX BORO 3.3",82,238),e.fillStyle="rgba(255, 255, 255, 0.34)",e.fillRect(190,92,52,80),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1.5,e.strokeRect(190,92,52,80),Eo=new Mt(s),Eo.colorSpace=_t,Eo}let To=null;function I1(){if(To)return To;const s=Bt(256,256),e=s.getContext("2d");e.fillStyle="#3f4752",e.fillRect(0,0,256,256),e.strokeStyle="#94a3b8",e.lineWidth=2;for(let n=0;n<256;n+=10)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=e.createRadialGradient(128,128,10,128,128,66);return t.addColorStop(0,"#f8fafc"),t.addColorStop(.85,"#cbd5e1"),t.addColorStop(1,"rgba(203,213,225,0)"),e.fillStyle=t,e.beginPath(),e.arc(128,128,66,0,Math.PI*2),e.fill(),To=new Mt(s),To.colorSpace=_t,To}function Sn(s=320,e=140){const t=Bt(s,e),n=t.getContext("2d"),i=new Mt(t);return i.colorSpace=_t,{canvas:t,ctx:n,texture:i,update(o){o(n,s,e),i.needsUpdate=!0}}}let Ao=null;function Ko(){if(Ao)return Ao;const s=Bt(256,128),e=s.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,256,128);for(let t=14;t<118;t+=12)e.fillStyle="#090d14",e.fillRect(16,t,224,6),e.fillStyle="#475569",e.fillRect(16,t+6,224,1);return Ao=new Mt(s),Ao.colorSpace=_t,Ao}const Zr=new Map;function ii(s,e,t="#38bdf8",n=["START","ZERO","MODE"]){const i=`${s}|${e}|${t}|${n.join(",")}`;if(Zr.has(i))return Zr.get(i);const o=Bt(512,160),a=o.getContext("2d");a.fillStyle="#0b1220",a.fillRect(0,0,512,160),a.strokeStyle="#334155",a.lineWidth=4,a.strokeRect(2,2,508,156),a.fillStyle=t,a.fillRect(14,14,484,5),a.fillStyle="#f8fafc",a.font="bold 20px Segoe UI, sans-serif",a.fillText(s,18,44),a.fillStyle="#94a3b8",a.font="bold 13px Consolas, monospace",a.fillText(e,18,66),n.forEach((l,c)=>{const h=18+c*118;a.fillStyle=c===0?t:"#1e293b",a.fillRect(h,94,104,44),a.strokeStyle="#475569",a.lineWidth=2,a.strokeRect(h,94,104,44),a.fillStyle=c===0?"#040914":"#e2e8f0",a.font="bold 15px Consolas, monospace",a.fillText(l,h+14,122)}),a.fillStyle="#22c55e",a.beginPath(),a.arc(478,116,8,0,Math.PI*2),a.fill();const r=new Mt(o);return r.colorSpace=_t,Zr.set(i,r),r}let Ro=null;function N1(){if(Ro)return Ro;const s=Bt(128,128),e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(0, 0, 0, 0.72)"),t.addColorStop(.48,"rgba(0, 0, 0, 0.36)"),t.addColorStop(.82,"rgba(0, 0, 0, 0.09)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Ro=new Mt(s),Ro.colorSpace=_t,Ro}function L1(s,e){s.environment=g1(e),s.environmentIntensity=.58,s.background=new Ne(988446),s.fog=new Ec(1120290,.011);const t=[],n=[],i=[],o=[],a=($,se,ve,fe)=>t.push({minX:$,maxX:se,minZ:ve,maxZ:fe}),r=($,se,ve,fe,Ve,ot)=>n.push({name:$,minX:se,maxX:ve,minZ:fe,maxZ:Ve,y:ot}),l=new e1(13161699,2765892,1.08);s.add(l);const c=new i1(16183268,1.24);c.position.set(4.5,8.2,5.2),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.camera.near=.5,c.shadow.camera.far=28,c.shadow.camera.left=-12.5,c.shadow.camera.right=12.5,c.shadow.camera.top=11.5,c.shadow.camera.bottom=-11.5,c.shadow.bias=-3e-4,c.shadow.normalBias=.025,s.add(c);for(const[$,se,ve,fe]of[[-6.5,3.95,-3.5,4.6],[6.5,3.95,-3.5,4.6],[0,3.95,4.8,4.4],[10.2,3.65,-.5,3.4],[-3.4,3.45,-7.8,3.6],[-10.4,3.4,-.5,3.4]]){const Ve=new Va(15788511,fe,28,1);Ve.position.set($,se,ve),s.add(Ve)}const h=_1(),d=Ks(new Q({map:h.map,roughnessMap:h.roughnessMap,bumpMap:h.bumpMap,bumpScale:.012,roughness:.86,metalness:.06}),{tintHex:1778220,strength:.14,roughBoost:.12,scale:.85,sharpness:2}),u=M1(),f=Ks(new Q({map:u.map,roughnessMap:u.roughnessMap,bumpMap:u.bumpMap,bumpScale:.006,roughness:.92,metalness:.06}),{tintHex:2107443,strength:.18,roughBoost:.12,scale:2.4,sharpness:2.2}),x=b1(),v=new Q({map:x.map,bumpMap:x.bumpMap,bumpScale:.006,roughness:.68,metalness:.08}),m=C1(),p=Ks(new Q({map:m.map,bumpMap:m.bumpMap,bumpScale:.01,roughness:.86,metalness:.04}),{tintHex:2831168,strength:.12,roughBoost:.08,scale:1.5,sharpness:2}),S=w1(),g=new Q({map:S.map,bumpMap:S.bumpMap,bumpScale:.014,roughness:.48,metalness:.06}),y=new Q({map:E1(),roughness:.92,metalness:.02}),T=new Q({color:1975600,roughness:.64,metalness:.22}),E=T1(),A=new Q({map:E,color:11187650,roughness:.36,metalness:.82}),P=new Q({color:12095302,roughness:.32,metalness:.85}),_=new Q({color:1317154,roughness:.48,metalness:.68}),M=new Yt({color:8301256,transparent:!0,opacity:.14,roughness:.36,metalness:.02,clearcoat:0,reflectivity:.16,envMapIntensity:.38,side:Pt,depthWrite:!1}),O=new b(new Je(26.2,20.2),d);O.rotation.x=-Math.PI/2,O.receiveShadow=!0,s.add(O);const H=new b(new Je(26.2,20.2),y);H.rotation.x=Math.PI/2,H.position.y=4.2,s.add(H);for(const $ of[-5.2,3.8]){const se=new b(new ae(23.5,.28,.52),A);se.position.set(0,4.02,$),s.add(se)}const L=new Q({color:9379615,roughness:.48,metalness:.52}),k=new b(new ee(.035,.035,24,10),L);k.rotation.z=Math.PI/2,k.position.set(0,3.92,-.8),s.add(k),S1(s,A,_);const V=new Q({color:15129284,emissive:15390901,emissiveIntensity:.56,roughness:.72}),W=new Nt(new ae(1.78,.05,.73),_),te=new Nt(new ae(1.68,.04,.64),V);for(const $ of[-9,-3,3,9])for(const se of[-6,0,6])W.add([$,4.185,se]),te.add([$,4.172,se]);W.build(s),te.build(s);const z=($,se,ve,fe,Ve,ot=0)=>{const St=new $e;St.position.set(ve,fe,Ve),St.rotation.y=ot;const Rt=new b(new ae($,se-1.5,.18),p);Rt.position.y=1.5+(se-1.5)/2,Rt.receiveShadow=!0,St.add(Rt);const $t=new b(new ae($,1.5,.2),g);$t.position.y=.75,$t.receiveShadow=!0,St.add($t);const It=new b(new ae($,.06,.23),A);It.position.y=1.5,St.add(It);const In=new b(new ae($,.11,.24),_);In.position.y=.055,St.add(In),s.add(St)};z(26.2,4.2,0,0,-10.05,0),z(26.2,4.2,0,0,10.05,Math.PI),z(20.2,4.2,13.05,0,0,-Math.PI/2);const he=new $e;he.position.set(-13.05,0,0),he.rotation.y=Math.PI/2;const Me=new b(new ae(20.2,1.4,.2),g);Me.position.y=.7,he.add(Me);const pe=new b(new ae(20.2,1.1,.2),p);pe.position.y=3.65,he.add(pe);const ke=new b(new ae(5.1,1.7,.2),p);ke.position.set(-7.55,2.25,0),he.add(ke);const Ye=new b(new ae(5.1,1.7,.2),p);Ye.position.set(7.55,2.25,0),he.add(Ye);const Y=new b(new ae(10,1.7,.04),M);Y.position.set(0,2.25,0),he.add(Y);for(const $ of[-5,-1.66,1.66,5]){const se=new b(new ae(.07,1.72,.14),_);se.position.set($,2.25,0),he.add(se)}s.add(he);const le=new b(new Je(20.2,4.2),new Q({color:397342,emissive:664898,emissiveIntensity:.55}));le.rotation.y=Math.PI/2,le.position.set(-15.8,2.1,0),s.add(le);const Pe=new Se({color:3718648}),me=new Q({color:12240079,roughness:.85,metalness:.08}),ze=new Nt(new ee(.34,.36,.14,20),_),De=new Nt(new ee(.28,.28,2.35,20),A),j=new Nt(new zt(.28,20,10,0,Math.PI*2,0,Math.PI/2),me),_e=new Nt(new yt(.29,.022,8,20),_),X=new Nt(new yt(.295,.008,6,20),Pe),ce=new Nt(new ee(.055,.065,.28,10),P),N=new Nt(new ae(.04,3.6,.08),Pe);for(const $ of[-6.2,-2.1,2.1,6.2])ze.add([-14.6,.07,$]),De.add([-14.6,1.32,$]),j.add([-14.6,2.49,$]),_e.add([-14.6,2.18,$],[Math.PI/2,0,0]),X.add([-14.6,1.95,$],[Math.PI/2,0,0]),ce.add([-14.6,2.86,$]),N.add([-15.6,2.1,$]);[ze,De,j,_e,X,ce,N].forEach($=>$.build(s));const Ee=A1(),de=new b(new Je(3,1.7),new Q({map:Ee,emissive:16777215,emissiveMap:Ee,emissiveIntensity:.34,roughness:.65}));de.position.set(-5.8,2.6,-9.92),s.add(de);const ge=new b(new ae(3.08,1.78,.04),_);ge.position.set(-5.8,2.6,-9.94),s.add(ge);const ye=R1(),Xe=new b(new Je(3,1.7),new Q({map:ye,emissive:16777215,emissiveMap:ye,emissiveIntensity:.34,roughness:.65}));Xe.position.set(-2,2.6,-9.92),s.add(Xe);const Oe=new b(new ae(3.08,1.78,.04),_);Oe.position.set(-2,2.6,-9.94),s.add(Oe);const I=new Se({color:959977}),C=new Q({color:1579035,roughness:.56,metalness:.16}),G=new Nt(new ae(.18,.014,.032),A),ne=new Nt(new ae(.014,.14,.032),A),re=new Nt(new ae(1,.48,.025),v),ie=new Nt(new ae(1,.17,.025),v),Fe=new Nt(new ee(.18,.17,.055,16),C),be=new Nt(new ee(.024,.028,.46,10),A),Ie=new Nt(new yt(.14,.008,6,16),A),lt=new Nt(new ae(.22,.022,.022),A),ue=($,se,ve,fe,Ve)=>{const ot=new $e;ot.position.set(se,0,ve);const St=new b(new ae(fe-.16,.09,Ve-.16),_);St.position.y=.045,ot.add(St);const Rt=new b(new ae(fe-.12,.014,Ve-.12),I);Rt.position.y=.082,ot.add(Rt);const $t=new b(new ae(fe-.08,.79,Ve-.08),T);$t.position.y=.485,$t.castShadow=!0,$t.receiveShadow=!0,ot.add($t);const It=new b(new ae(fe,.055,Ve),f);It.position.y=.905,It.castShadow=!0,It.receiveShadow=!0,ot.add(It);const In=new b(new ae(fe+.014,.016,Ve+.014),A);In.position.y=.876,ot.add(In);const ci=Math.max(2,Math.floor(fe/.95)),Ni=(fe-.18)/ci;for(let kn=0;kn<ci;kn++){const Nn=se-fe/2+.09+Ni*(kn+.5);for(const Mn of[-1,1]){const zn=ve+Mn*((Ve-.065)/2);re.add([Nn,.36,zn],null,[Ni-.06,1,1]),ie.add([Nn,.735,zn],null,[Ni-.06,1,1]),G.add([Nn,.735,zn+Mn*.016]),ne.add([Nn+Ni*.28,.48,zn+Mn*.016])}}if(fe>=6&&Ve>=1.4)for(const[kn,Nn]of[[se-fe*.28,ve+Ve*.5+.34],[se+fe*.26,ve-Ve*.5-.34]]){Fe.add([kn,.58,Nn]),be.add([kn,.34,Nn]),Ie.add([kn,.22,Nn],[Math.PI/2,0,0]);for(let Mn=0;Mn<5;Mn++){const zn=Mn/5*Math.PI*2;lt.add([kn+Math.cos(zn)*.1,.04,Nn-Math.sin(zn)*.1],[0,zn,0])}}return s.add(ot),o.push({name:$,x:se,z:ve,w:fe,d:Ve,kind:"bench"}),a(se-fe/2,se+fe/2,ve-Ve/2,ve+Ve/2),r($,se-fe/2+.08,se+fe/2-.08,ve-Ve/2+.08,ve+Ve/2-.08,.933),ot},Le=($,se,ve,fe)=>{for(const St of[-fe*.45,-fe*.15,fe*.15,fe*.45]){const Rt=new b(new ae(.05,.52,.08),_);Rt.position.set(se+St,1.18,ve),s.add(Rt)}const Ve=new b(new ae(fe,.032,.38),f);Ve.position.set(se,1.44,ve),Ve.castShadow=!0,Ve.receiveShadow=!0,s.add(Ve);for(const St of[-.18,.18]){const Rt=new b(new ee(.005,.005,fe,8),A);Rt.rotation.z=Math.PI/2,Rt.position.set(se,1.505,ve+St),s.add(Rt)}const ot=new b(new ae(fe-.2,.01,.04),new Se({color:3718648}));ot.position.set(se,1.422,ve),s.add(ot);for(const St of[se-fe/2-.18,se+fe/2+.18]){const Rt=new b(new ee(.02,.028,.14,12),A);Rt.position.set(St,1,ve),s.add(Rt);const $t=new b(new ae(.045,.014,.014),P);$t.position.set(St,1.08,ve),s.add($t);const It=new b(new ee(.007,.01,.05,8),P);It.rotation.z=St<se?Math.PI/3:-Math.PI/3,It.position.set(St+(St<se?.025:-.025),1.04,ve),s.add(It)}r($,se-fe/2+.06,se+fe/2-.06,ve-.16,ve+.16,1.455)};ue("Synthesis & Titration Island",0,.1,7.6,1.65),Le("Central Reagent Riser",0,.1,6.6),ue("Organic & Salt Analysis Island",0,4.4,7.6,1.55),Le("Salts & Organic Riser",0,4.4,6.6),ue("Analytical Instrumentation Bench",-3.4,-9.35,10.6,1.15),ue("Prep & Glassware Bench",-12.35,-.5,1.15,10.5),ue("Wet Sink Station",12.35,-.5,1.15,7.2),[re,ie,G,ne,Fe,be,Ie,lt].forEach($=>$.build(s));const We=new $e;We.position.set(12.3,.933,-.5);const Ze=A,He=new Q({color:6583435,roughness:.24,metalness:.88}),dt=new b(new ae(.055,.125,.98),Ze);dt.position.set(-.315,.0625,0),We.add(dt);const st=new b(new ae(.16,.125,.98),Ze);st.position.set(.32,.0625,0),We.add(st);const Ct=new b(new ae(.58,.125,.06),Ze);Ct.position.set(0,.0625,-.46),We.add(Ct);const F=new b(new ae(.58,.125,.06),Ze);F.position.set(0,.0625,.46),We.add(F);const Ce=new b(new ae(.58,.014,.86),new Yt({color:3359061,roughness:.12,metalness:.85,clearcoat:.75}));Ce.position.set(-.02,.015,0),We.add(Ce);const Z=new b(new ae(.56,.004,.84),He);Z.position.set(-.02,.023,0),We.add(Z);const oe=new b(new ee(.048,.048,.008,18),A);oe.position.set(.08,.027,0),We.add(oe);const Re=new b(new ee(.018,.018,.01,14),_);Re.position.set(.08,.029,0),We.add(Re),s.add(We);const Te=new b(new ae(.032,.76,.96),_);Te.position.set(12.94,1.72,-.5),s.add(Te);const nt=new b(new ae(.025,.7,.9),A);nt.position.set(12.922,1.72,-.5),s.add(nt);const Lt=new b(new ae(.09,.025,.92),A);Lt.position.set(12.89,1.35,-.5),s.add(Lt);const Kt=new Nt(new ee(.006,.009,.13,8),_);for(let $=0;$<3;$++)for(let se=0;se<4;se++){const ve=1.5+$*.2,fe=-.82+se*.21;if(Kt.add([12.86,ve,fe],[0,0,Math.PI/3.2]),$===1&&(se===1||se===2)||$===2&&se===0){const Ve=new b(new Si(.044,.11,16),M);Ve.rotation.z=-Math.PI*.72,Ve.position.set(12.82,ve+.02,fe),s.add(Ve)}}Kt.build(s);const Qe=new $e;Qe.position.set(12.64,1.058,-.5);const fn=new b(new ae(.07,.016,.28),A);fn.position.set(0,.008,0),Qe.add(fn);const Tn=new b(new ee(.018,.024,.28,14),A);Tn.position.y=.14,Qe.add(Tn);const uo=new b(new yt(.115,.015,10,20,Math.PI),A);uo.position.set(-.115,.28,0),Qe.add(uo);const fo=new b(new ee(.013,.016,.05,12),A);fo.position.set(-.23,.255,0),Qe.add(fo);const Zn=new b(new ee(.016,.015,.022,12),P);Zn.position.set(-.23,.224,0),Qe.add(Zn);for(const[$,se]of[[-.095,2450411],[.095,14427686]]){const ve=new b(new ee(.014,.016,.055,10),A);ve.position.set(0,.036,$),Qe.add(ve);const fe=new b(new ae(.075,.01,.014),A);fe.position.set(-.028,.064,$),Qe.add(fe);const Ve=new b(new ee(.008,.008,.012,8),new Se({color:se}));Ve.position.set(0,.066,$),Qe.add(Ve)}const Oi=document.createElement("canvas");Oi.width=64,Oi.height=128;const Qi=Oi.getContext("2d");Qi.fillStyle="rgba(186, 230, 253, 0.35)",Qi.fillRect(0,0,64,128);for(let $=0;$<18;$++)Qi.fillStyle=$%2===0?"rgba(255, 255, 255, 0.55)":"rgba(125, 211, 252, 0.42)",Qi.fillRect($*11%60,$*19%100,3,28);const oi=new Mt(Oi);oi.wrapS=oi.wrapT=kt,oi.repeat.set(2,2);const Ss=new Yt({color:14480639,map:oi,transparent:!0,opacity:.72,roughness:.04,metalness:.05,clearcoat:1,depthWrite:!1}),ai=new b(new ee(.011,.019,.325,14,6,!0),Ss);ai.position.set(-.23,.058,0),ai.visible=!1,Qe.add(ai);const Jn=new b(new ee(.005,.009,.325,10),new Se({color:14743551,map:oi,transparent:!0,opacity:.85,depthWrite:!1}));Jn.position.set(-.23,.058,0),Jn.visible=!1,Qe.add(Jn);const _s=[],Yo=new zt(.0055,6,6),ir=new Se({color:14743551,transparent:!0,opacity:.88});for(let $=0;$<6;$++){const se=new b(Yo,ir);se.visible=!1,Qe.add(se),_s.push({mesh:se,phase:$/6,ox:(Math.random()-.5)*.012,oz:(Math.random()-.5)*.012})}const ri=new b(new Fn(.025,.052,22),new Se({color:12248829,transparent:!0,opacity:.5,side:Pt,depthWrite:!1}));ri.rotation.x=-Math.PI/2,ri.position.set(-.23,-.098,0),ri.visible=!1,Qe.add(ri),s.add(Qe);const Gt={type:"faucet",name:"Deionized Water Wash Faucet",badge:"WATER SUPPLY",isOpen:!1,_splashTimer:0,_splashPos:new w(12.41,.962,-.5),mesh:Qe,getDetails:()=>`Status: ${Gt.isOpen?"RUNNING (2.4 L/min DI Water)":"CLOSED"}
Aim while holding a vessel: [F] Fill with DI Water (+mL) • [Q] Rinse Empty.`,getActions:$=>{var se;return((se=$==null?void 0:$.heldItem)==null?void 0:se.type)==="vessel"?[`[F] Fill +${$.pourVolume} mL H₂O`,"[E] Toggle Water","[Q] Rinse Empty"]:["[E] Toggle Water","[Q] Rinse Held Vessel"]},interact:$=>{Gt.isOpen=!Gt.isOpen,ai.visible=Gt.isOpen,Jn.visible=Gt.isOpen,ri.visible=Gt.isOpen;for(const se of _s)se.mesh.visible=Gt.isOpen;Ke.setWaterRunning(Gt.isOpen,1),$.notify(`Sink water ${Gt.isOpen?"turned ON — aim a vessel & press [F] to fill H₂O!":"turned OFF"}.`)},update:($,se,ve,fe)=>{if(!Gt.isOpen)return;oi.offset.y+=$*4.2;const Ve=.9+Math.sin(se*38)*.12+Math.cos(se*57)*.08;ai.scale.set(Ve,1,2-Ve),ai.rotation.y+=$*14,Jn.scale.set(.85+Math.cos(se*44)*.18,1,.85+Math.sin(se*44)*.18),ri.scale.setScalar(1+se*2.4%1*2.1),ri.material.opacity=.58*(1-se*2.4%1);for(const ot of _s)ot.phase=(ot.phase+$*3.8)%1,ot.mesh.position.set(-.23+ot.ox,.215-ot.phase*.31,ot.oz),ot.mesh.scale.set(.8,1.5+ot.phase*.8,.8);Gt._splashTimer+=$,fe&&Gt._splashTimer>=.07&&(Gt._splashTimer=0,fe.trigger("splash",Gt._splashPos,12248829,4),Math.random()<.4&&fe.trigger("ripple",Gt._splashPos,14742270,1))}};Qe.traverse($=>{$.userData.entity=Gt}),i.push(Gt);const R=[],U=($,se,ve)=>{const fe=new $e;fe.position.set(se,0,ve);const Ve=new b(new ae(2.6,.9,1.2),T);Ve.position.y=.45,Ve.castShadow=!0,fe.add(Ve);const ot=new b(new ae(2.54,.055,1.15),f);ot.position.y=.925,ot.receiveShadow=!0,fe.add(ot);const St=new Q({color:3884114,roughness:.55,metalness:.2}),Rt=new b(new ae(.1,2,1.15),St);Rt.position.set(-1.25,1.95,0),fe.add(Rt);const $t=new b(new ae(.1,2,1.15),St);$t.position.set(1.25,2/2+.95,0),fe.add($t);const It=new b(new ae(2.5,2,.1),St);It.position.set(0,1.95,-.52),fe.add(It);const In=new b(new ee(.02,.02,2.4,10),A);In.rotation.z=Math.PI/2,In.position.set(0,.96,.56),fe.add(In);for(const es of[1.22,1.95,2.6]){const Li=new b(new ae(2.2,.045,.04),_);Li.position.set(0,es,-.46),fe.add(Li)}const ci=new b(new ae(.42,.03,.02),new Se({color:3718648}));ci.position.set(0,2.98,.59),fe.add(ci);const Ni=new b(new ae(.11,.11,.012),new Se({color:16436245}));Ni.rotation.z=Math.PI/4,Ni.position.set(-1.12,2.68,.59),fe.add(Ni);const kn=new b(new ae(2.6,.6,1.2),T);kn.position.set(0,3.22,0),fe.add(kn);const Nn=new b(new ee(.24,.24,.72,14),A);Nn.position.set(0,3.8,-.15),fe.add(Nn);const Mn=new b(new ae(2.38,.9,.03),M);Mn.position.set(0,2.08,.55),fe.add(Mn);const zn=new b(new ae(2.36,.04,.05),_);zn.position.set(0,-.45,0),Mn.add(zn);const _h=new Va(16773590,2.2,3.8);_h.position.set(0,2.68,0),fe.add(_h);const xo=new b(new ae(.17,.25,.07),_);xo.position.set(1.3,1.5,.54),fe.add(xo);const na=new b(new zt(.025,10,10),new Q({color:15680580,emissive:15680580,emissiveIntensity:1.4}));na.position.set(0,.05,.04),xo.add(na),s.add(fe),o.push({name:$,x:se,z:ve,w:2.6,d:1.2,kind:"hood"}),a(se-1.32,se+1.32,ve-.62,ve+.62),r($,se-1.12,se+1.12,ve-.44,ve+.44,.955);const gn={type:"fumehood",equipKind:"fumehood",name:$,badge:"VENTILATION",fanOn:!1,sashOpen:!0,mesh:xo,getDetails:()=>`Exhaust Fan: ${gn.fanOn?"ACTIVE (120 FPM)":"STANDBY"}
Sash Position: ${gn.sashOpen?"RAISED":"LOWERED"}`,getActions:()=>["[E] Toggle Exhaust Fan & Sash"],interact:es=>{gn.fanOn=!gn.fanOn,gn.sashOpen=!gn.fanOn,na.material.color.setHex(gn.fanOn?1096065:15680580),na.material.emissive.setHex(gn.fanOn?1096065:15680580);const Li=document.getElementById("hud-hood-status");if(Li){const ia=R.some(Ef=>Ef.fanOn);Li.textContent=ia?"Hood: ACTIVE":"Hood: OFF",Li.style.color=ia?"#34d399":"#cbd5e1"}Ke.setHumLoop("hood",R.some(ia=>ia.fanOn),165,"lowpass",.035),es.notify(`${$} exhaust ${gn.fanOn?"engaged & sash lowered":"turned off & sash raised"}.`)},update:es=>{const Li=gn.sashOpen?2.08:1.56;Mn.position.y+=(Li-Mn.position.y)*Math.min(1,es*6)}};return xo.traverse(es=>{es.userData.entity=gn}),i.push(gn),R.push(gn),gn},K=U("Chemical Fume Hood A",3.6,-9.35);U("Energetic Reactions Hood B",6.9,-9.35),U("Containment Fume Hood C",10.2,-9.35);const q=new b(new Je(9.6,.065),new Se({color:16436245,side:Pt}));q.rotation.x=-Math.PI/2,q.position.set(6.9,.004,-8.52),s.add(q);const D=new $e;D.position.set(12,0,6.8);const xe=new Q({color:1409085,roughness:.35,metalness:.4}),Ae=new b(new ee(.032,.035,2.65,12),xe);Ae.position.y=1.325,D.add(Ae);const Be=new b(new ee(.025,.025,.55,10),xe);Be.rotation.z=Math.PI/2,Be.position.set(-.27,2.55,0),D.add(Be);const Ge=new b(new Si(.14,.12,14),A);Ge.position.set(-.52,2.47,0),D.add(Ge);const je=new b(new ee(.18,.12,.12,14),A);je.position.set(-.22,1.02,0),D.add(je);const it=new b(new yt(.06,.008,8,16),new Q({color:16436245,roughness:.3}));it.position.set(-.48,2.05,0),D.add(it);const Ue=new b(new Fn(.42,.52,28),new Se({color:16436245,side:Pt}));Ue.rotation.x=-Math.PI/2,Ue.position.set(-.42,.005,0),D.add(Ue),s.add(D),a(11.65,12.35,6.5,7.1);const et={type:"equipment",equipKind:"shower",name:"Emergency Deluge Shower & Eyewash",badge:"SAFETY DELUGE",active:!1,_timer:0,_sprayPos:new w(11.48,2.38,6.8),mesh:D,getDetails:()=>`Status: ${et.active?"DELUGE ACTIVE":"STANDBY — Pull Ring to Test"}`,getActions:()=>["[E] Pull Emergency Shower Ring"],interact:$=>{et.active=!et.active,Ke.setWaterRunning(et.active,1.2),$.notify(`Emergency Safety Shower ${et.active?"ACTIVATED!":"shut off."}`,et.active?"warn":"info")},update:($,se,ve,fe)=>{!et.active||!fe||(et._timer+=$,et._timer>=.06&&(et._timer=0,fe.trigger("splash",et._sprayPos,12248829,6)))}};D.traverse($=>{$.userData.entity=et}),i.push(et);const vt=new $e;vt.position.set(2.05,0,-9.35);const Tt=new b(new ee(.16,.16,.44,16),new Q({color:12766164,transparent:!0,opacity:.78,roughness:.62}));Tt.position.y=.22,vt.add(Tt);const nn=new b(new ee(.162,.162,.11,16),new Se({color:14427686}));nn.position.y=.24,vt.add(nn);const ft=new b(new Si(.08,.1,14,1,!0),new Q({color:14427686,side:Pt}));ft.rotation.x=Math.PI,ft.position.y=.5,vt.add(ft),s.add(vt);const qe=[{x:-10.4,color:1976635,label:"N2"},{x:-10.85,color:1467700,label:"O2"},{x:-11.3,color:10033947,label:"H2"}];for(const $ of qe){const se=new $e;se.position.set($.x,0,-9.45);const ve=new b(new ee(.14,.14,1.35,16),new Q({color:$.color,roughness:.35,metalness:.45}));ve.position.y=.675,ve.castShadow=!0,se.add(ve);const fe=new b(new zt(.14,14,10,0,Math.PI*2,0,Math.PI/2),new Q({color:$.color,roughness:.35,metalness:.45}));fe.position.y=1.35,se.add(fe);const Ve=new b(new ee(.025,.028,.14,10),P);Ve.position.y=1.52,se.add(Ve);const ot=new b(new ee(.04,.04,.025,12),A);ot.rotation.x=Math.PI/2,ot.position.set(.05,1.55,.03),se.add(ot),s.add(se)}a(-11.55,-10.15,-9.75,-9.15);const An=Sn(768,300),xt=($="READY • PERFORM A REACTION TO VIEW TELEMETRY",se="74 Reagents • 69+ Encyclopedia Reactions • JEE / +1 / +2 Suite")=>{An.update((ve,fe,Ve)=>{ve.fillStyle="#09090b",ve.fillRect(0,0,fe,Ve),ve.strokeStyle="#dc2626",ve.lineWidth=4,ve.strokeRect(5,5,fe-10,Ve-10),ve.fillStyle="#ef4444",ve.font="bold 21px Consolas, monospace",ve.fillText("NORTHWIND ALCHEMIA // LIVE REACTION TELEMETRY",24,42),ve.fillStyle="#ffffff",ve.font="bold 26px Segoe UI, sans-serif",ve.fillText($.slice(0,44),24,130),$.length>44&&ve.fillText($.slice(44,88),24,168),ve.fillStyle="#a1a1aa",ve.font="19px Consolas, monospace",ve.fillText(se.slice(0,62),24,248)})};xt();const pn=new b(new Je(2.1,.86),new Se({map:An.texture}));pn.position.set(1,2.65,-9.91),s.add(pn);const li=new b(new ae(2.18,.94,.05),_);li.position.set(1,2.65,-9.94),s.add(li);const Dt=new $e;Dt.position.set(-3.45,.933,.58);const Pi=new b(new ae(.24,.016,.12),_);Pi.position.y=.008,Dt.add(Pi);for(const $ of[-.1,.1]){const se=new b(new ee(.007,.007,.23,10),A);se.position.set($,.125,-.02),Dt.add(se)}const At=new b(new ae(.23,.014,.026),A);At.position.set(0,.24,-.02),Dt.add(At);const Rn=[165063,3718648,14427686,16053493];for(let $=0;$<4;$++){const se=-.075+$*.05,ve=new b(new ee(.009,.006,.14,10),new Q({color:Rn[$],roughness:.3}));ve.position.set(se,.19,0),Dt.add(ve);const fe=new b(new Si(.0045,.055,8),M);fe.rotation.x=Math.PI,fe.position.set(se,.095,0),Dt.add(fe);const Ve=new b(new ee(.005,.005,.028,8),_);Ve.position.set(se,.27,0),Dt.add(Ve)}const Ii=new b(new ae(.11,.048,.075),new Q({color:165063,roughness:.25}));Ii.position.set(0,.024,.12),Dt.add(Ii),s.add(Dt);const mn=new Se({color:3718648}),On=new Nt(new ae(.3,4.2,.14),_),Pn=new Nt(new ae(.025,3.8,.015),mn);for(const $ of[-9,-3,3,9])On.add([$,2.1,-10.04]),Pn.add([$,2.1,-9.965]),On.add([$,2.1,10.04]),Pn.add([$,2.1,9.965]);On.build(s),Pn.build(s);const po=new b(new ae(2.3,2.45,.14),_);po.position.set(0,1.225,9.96),s.add(po);const yf=new Q({color:2502976,roughness:.42,metalness:.3});for(const $ of[-.54,.54]){const se=new b(new ae(1.04,2.34,.08),yf);se.position.set($,1.18,9.91),s.add(se);const ve=new b(new ae(.28,.65,.095),M);ve.position.set($,1.56,9.91),s.add(ve);const fe=new b(new ae(.75,.045,.06),A);fe.position.set($,1.02,9.86),s.add(fe)}for(const[$,se]of[[-2.5,.1],[2.4,.1],[-2.5,4.4],[2.4,4.4]]){const ve=new b(new ee(.06,.06,1.5,10),_);ve.position.set($,3.42,se),s.add(ve);const fe=new b(new Si(.22,.22,14,1,!0),A);fe.position.set($,2.6,se),s.add(fe)}const Zo=new $e;Zo.position.set(12.82,.85,5.4);const Sf=new b(new ee(.08,.08,.48,14),new Q({color:12131356,roughness:.3,metalness:.45}));Zo.add(Sf);const lh=new b(new ee(.025,.03,.08,10),_);lh.position.y=.27,Zo.add(lh),s.add(Zo);const ch=new b(new ae(.14,.44,.36),new Q({color:12766164,roughness:.65}));ch.position.set(12.88,1.52,5.4),s.add(ch);const hh=new b(new ae(.15,.05,.16),new Se({color:14427686}));hh.position.set(12.88,1.52,5.4),s.add(hh);const dh=new b(new ae(.15,.16,.05),new Se({color:14427686}));dh.position.set(12.88,1.52,5.4),s.add(dh);const uh=x1(s),fh=new b(new ee(.07,.088,.045,20),_);fh.position.set(-.45,.956,-9.2),s.add(fh);const sr=new b(new yt(.072,.005,6,20),new Se({color:3718648}));sr.rotation.x=Math.PI/2,sr.position.set(-.45,.978,-9.2),s.add(sr);const or=y1(.095);or.mesh.position.set(-.45,1.078,-9.2),s.add(or.mesh);const Jo=document.createElement("canvas");Jo.width=16,Jo.height=64;const ar=Jo.getContext("2d"),rr=ar.createLinearGradient(0,0,0,64);rr.addColorStop(0,"rgba(0,0,0,0)"),rr.addColorStop(1,"rgba(0,0,0,0.44)"),ar.fillStyle=rr,ar.fillRect(0,0,16,64);const _f=new Mt(Jo),Mf=new Se({map:_f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),mo=($,se,ve,fe,Ve,ot=0,St=0)=>{const Rt=new b(new Je($,se),Mf);Rt.position.set(ve,fe,Ve),Rt.rotation.set(ot,St,0),s.add(Rt)};mo(26,.52,0,.003,-9.7,-Math.PI/2,0),mo(26,.52,0,.003,9.7,-Math.PI/2,Math.PI),mo(20,.52,-12.7,.003,0,-Math.PI/2,Math.PI/2),mo(20,.52,12.7,.003,0,-Math.PI/2,-Math.PI/2);for(const $ of o)mo($.w+.35,$.d+.35,$.x,.002,$.z,-Math.PI/2,0);const Ms=new $e;Ms.position.set(3.2,3.35,-9.93);const bf=new b(new yt(.24,.022,10,28),_);Ms.add(bf);const ph=new b(new ni(.23,28),new Q({color:12963543,roughness:.8}));ph.position.z=-.005,Ms.add(ph);const jo=new b(new ae(.016,.12,.01),_);jo.geometry.translate(0,.045,0),jo.position.z=.006,Ms.add(jo);const Qo=new b(new ae(.01,.17,.01),new Se({color:14427686}));Qo.geometry.translate(0,.065,0),Qo.position.z=.012,Ms.add(Qo),s.add(Ms);const lr=($,se,ve,fe=.56)=>{const Ve=new b(new ee(.17,.145,fe,14),new Q({color:ve,roughness:.65}));Ve.position.set($,fe/2,se),Ve.castShadow=!0,s.add(Ve);const ot=new b(new yt(.17,.015,6,14),_);ot.rotation.x=Math.PI/2,ot.position.set($,fe,se),s.add(ot)};lr(11.35,-3.7,3359061,.56),lr(11.35,-4.25,10033947,.52),lr(11.35,4.75,13273604,.44);const mh=new b(new ae(.14,.34,.28),new Q({color:12766164,roughness:.62}));mh.position.set(12.88,1.68,-1.65),s.add(mh);const gh=new b(new ae(.08,.07,.2),new Q({color:13686750,roughness:.9}));gh.position.set(12.86,1.48,-1.65),s.add(gh);const xh=new b(new ae(.04,.08,1.5),A);xh.position.set(12.94,1.82,7.6),s.add(xh);for(const $ of[7.15,7.6,8.05]){const se=new b(new ee(.1,.16,.95,10),new Q({color:12371407,roughness:.92}));se.scale.set(.45,1,1),se.position.set(12.84,1.32,$),s.add(se)}const go=new Nt(new ae(.28,.032,.062),_);go.add([-2.9,.949,-.58]),go.add([2.8,.949,-.58]),go.add([-2.9,.949,3.72]),go.add([-6.2,.949,-9.62]),go.build(s);const ea=document.createElement("canvas");ea.width=64,ea.height=96;const _n=ea.getContext("2d");_n.fillStyle="#9aa6b2",_n.fillRect(0,0,64,96),_n.strokeStyle="#475569",_n.lineWidth=4,_n.strokeRect(3,3,58,90);for(const $ of[26,68])_n.fillStyle="#1e293b",_n.fillRect(19,$-9,6,13),_n.fillRect(39,$-9,6,13),_n.beginPath(),_n.arc(32,$+10,4.5,0,Math.PI*2),_n.fill();_n.fillStyle="#dc2626",_n.fillRect(28,45,8,6);const vh=new Mt(ea);vh.colorSpace=_t;const yh=new Nt(new ae(.085,.125,.02),new Q({map:vh,roughness:.62}));for(const $ of[-7.2,-4.6,-1.2,1.6])yh.add([$,1.18,-9.94]);yh.build(s);const Cf=new Q({color:1120295,roughness:.85});for(const $ of[-6.1,-4.5,-2.75,-1.1]){const se=new vs([new w($,.96,-9.45),new w($+.08,.94,-9.75),new w($+.12,1.05,-9.9),new w($+.14,1.14,-9.92)]);s.add(new b(new Ri(se,12,.005,6,!1),Cf))}const ta=document.createElement("canvas");ta.width=128,ta.height=128;const cr=ta.getContext("2d"),hr=cr.createRadialGradient(64,64,8,64,64,60);hr.addColorStop(0,"rgba(148,163,184,0.11)"),hr.addColorStop(1,"rgba(148,163,184,0)"),cr.fillStyle=hr,cr.fillRect(0,0,128,128);const wf=new Mt(ta),Sh=new Nt(new Je(1.4,.9),new Se({map:wf,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));for(const[$,se,ve]of[[-2,2.2,.2],[2.4,2.3,-.35],[0,-3.5,.1],[-4.5,-7.2,.4],[5.8,-7,-.25],[10.1,-.4,1.2],[-10,.2,1.4]])Sh.add([$,.003,se],[-Math.PI/2,0,ve]);Sh.build(s);const dr=($,se,ve,fe,Ve,ot,St,Rt=0)=>{const $t=document.createElement("canvas");$t.width=256,$t.height=128;const It=$t.getContext("2d");It.fillStyle=ve,It.fillRect(0,0,256,128),It.strokeStyle=fe,It.lineWidth=6,It.strokeRect(6,6,244,116),It.fillStyle=fe,It.font="bold 28px Segoe UI, sans-serif",It.textAlign="center",It.fillText($,128,58),It.fillStyle="#cbd5e1",It.font="bold 16px Consolas, monospace",It.fillText(se,128,94);const In=new Mt($t);In.colorSpace=_t;const ci=new b(new Je(.56,.28),new Q({map:In,roughness:.65}));ci.position.set(Ve,ot,St),ci.rotation.y=Rt,s.add(ci)};dr("CAUTION","WEAR GOGGLES & GLOVES","#1e293b","#eab308",2.9,1.85,9.93,Math.PI),dr("FLAMMABLE","HOOD REQUIRED FOR ALKALI","#450a0a","#f87171",6.9,3.68,-9.93,0),dr("EYE WASH","EMERGENCY DELUGE ZONE","#064e3b","#34d399",12.93,2.25,6.8,-Math.PI/2);const ur=new b(new ae(.22,.008,.3),new Q({color:6045747,roughness:.85}));ur.position.set(2.9,.937,.45),ur.rotation.y=-.25,s.add(ur);const fr=new b(new ae(.19,.004,.25),new Q({color:13160922,roughness:.92}));return fr.position.set(2.9,.943,.45),fr.rotation.y=-.25,s.add(fr),{colliders:t,placeSurfaces:n,interactables:i,benchRects:o,keyLight:c,fumeHoodState:K,hoodStates:R,isAnyHoodActive:()=>R.some($=>$.fanOn),isPointInActiveHood:$=>R.some(se=>{var ve,fe,Ve,ot,St,Rt;return se.fanOn&&Math.abs($.x-(((Ve=(fe=(ve=se.mesh)==null?void 0:ve.parent)==null?void 0:fe.position)==null?void 0:Ve.x)??0))<1.85&&Math.abs($.z-(((Rt=(St=(ot=se.mesh)==null?void 0:ot.parent)==null?void 0:St.position)==null?void 0:Rt.z)??-9.35))<2.1}),faucetState:Gt,updateWallBoard:xt,setVolumetricVisible:$=>uh.setVisible($),update:($,se)=>{uh.update(se),or.update(se);const ve=new Date;Qo.rotation.z=-((ve.getMinutes()+ve.getSeconds()/60)/60)*Math.PI*2,jo.rotation.z=-((ve.getHours()%12+ve.getMinutes()/60)/12)*Math.PI*2}}}class Ld{constructor(e,t,{blending:n,renderOrder:i=5,modeDefault:o=0}){this.capacity=t,this.cursor=0,this.modeDefault=o;const a=new qt;this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.meta=new Float32Array(t*4),this.extra=new Float32Array(t*4);for(let c=0;c<t;c++)this.meta[c*4]=-1e3,this.meta[c*4+1]=.001;this.posAttr=new ln(this.positions,3).setUsage(ks),this.velAttr=new ln(this.velocities,3).setUsage(ks),this.colAttr=new ln(this.colors,3).setUsage(ks),this.metaAttr=new ln(this.meta,4).setUsage(ks),this.extraAttr=new ln(this.extra,4).setUsage(ks),a.setAttribute("position",this.posAttr),a.setAttribute("aVel",this.velAttr),a.setAttribute("aColor",this.colAttr),a.setAttribute("aMeta",this.metaAttr),a.setAttribute("aExtra",this.extraAttr),a.boundingSphere=new xs(new w(0,2,0),40),this.uniforms={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,1.35)}};const r=n===Bn,l=new Zt({uniforms:this.uniforms,vertexShader:`
        attribute vec3 aVel;
        attribute vec3 aColor;
        attribute vec4 aMeta;  // x=spawnTime, y=life, z=size, w=mode
        attribute vec4 aExtra; // x=gravity, y=drag, z=floorY, w=seed
        uniform float uTime;
        uniform float uPixelRatio;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vMode;
        varying float vSeed;
        varying float vLifeT;
        varying vec2 vVelScreen;

        void main() {
          float age = uTime - aMeta.x;
          float life = aMeta.y;
          if (age < 0.0 || age >= life) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vAlpha = 0.0;
            return;
          }

          float t = age / life;
          float grav = aExtra.x;
          float drag = aExtra.y;
          float floorY = aExtra.z;
          float seed = aExtra.w;
          float mode = aMeta.w;

          // Analytic exponential drag + gravity on the GPU
          float dragK = max(0.05, drag);
          float damp = (1.0 - exp(-dragK * age)) / dragK;
          vec3 p = position + aVel * damp;
          p.y -= 0.5 * grav * age * age;

          // Gentle curl swirl for smoke / plasma / crystal modes (mode 1=smoke, 3=plasma, 4=crystal)
          if (mode > 0.5 && mode < 1.5) {
            p.x += sin(age * 2.4 + seed * 12.0) * 0.08 * t;
            p.z += cos(age * 2.1 + seed * 9.0) * 0.08 * t;
          } else if (mode > 3.5 && mode < 4.5) {
            float ang = age * 2.2 + seed * 6.2831;
            float rad = 0.025 + fract(seed * 7.1) * 0.045;
            p.x += cos(ang) * rad;
            p.z += sin(ang) * rad;
          }

          // GPU floor/bench bounce for sparks & splash droplets (mode 2=spark, 5=splash)
          vec3 curVel = aVel * exp(-dragK * age) + vec3(0.0, -grav * age, 0.0);
          if ((mode > 1.5 && mode < 2.5) || (mode > 4.5 && mode < 5.5)) {
            if (p.y < floorY) {
              float over = floorY - p.y;
              p.y = floorY + over * 0.38;
              curVel.y = abs(curVel.y) * 0.38;
            }
          } else if (mode > 5.5) {
            p.y = max(floorY, p.y);
          }

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Projected velocity hint for spark streak orientation
          vec4 mvNext = modelViewMatrix * vec4(p + curVel * 0.04, 1.0);
          vVelScreen = (mvNext.xy / max(0.01, -mvNext.z)) - (mvPosition.xy / max(0.01, -mvPosition.z));

          float sizeCurve = 1.0;
          float alpha = 1.0;
          vec3 col = aColor;

          if (mode < 0.5) {
            // Fireball: blackbody white-hot core -> target flame -> deep amber
            sizeCurve = 0.72 + sin(t * 3.14159) * 1.15;
            vec3 hot = vec3(1.0, 0.98, 0.92);
            vec3 cool = vec3(0.88, 0.30, 0.04);
            col = t < 0.25 ? mix(hot, aColor, t / 0.25) : mix(aColor, cool, min(1.0, (t - 0.25) * 0.95));
            alpha = (t < 0.14 ? t / 0.14 : pow(1.0 - (t - 0.14) / 0.86, 1.35)) * 0.86;
          } else if (mode < 1.5) {
            // Smoke / Vapor curl
            sizeCurve = 0.75 + t * 3.4;
            alpha = min(1.0, t * 4.0) * pow(1.0 - t, 1.3) * 0.34;
          } else if (mode < 2.5) {
            // Spark streak
            sizeCurve = mix(1.25, 0.45, t);
            col = mix(vec3(1.0, 0.96, 0.82), aColor, smoothstep(0.0, 0.55, t));
            alpha = (1.0 - t) * 0.95;
          } else if (mode < 3.5) {
            // Plasma / Luminol glow
            sizeCurve = 0.65 + sin(t * 3.14159) * 0.85;
            alpha = sin(t * 3.14159) * 0.72;
          } else if (mode < 4.5) {
            // Twinkling Crystal / Golden Rain
            sizeCurve = 0.75 + 0.45 * abs(sin(age * 6.0 + seed * 10.0));
            alpha = (1.0 - t * 0.45) * 0.95;
          } else if (mode < 5.5) {
            // Water splash droplet
            sizeCurve = 0.9 + t * 0.35;
            alpha = (1.0 - t) * 0.72;
          } else {
            // Foam blob
            sizeCurve = 0.5 + sin(min(1.0, t * 2.0) * 1.5708) * 1.15;
            alpha = pow(1.0 - t, 1.3) * 0.82;
          }

          float dist = max(0.35, -mvPosition.z);
          gl_PointSize = clamp(aMeta.z * sizeCurve * (320.0 * uPixelRatio / dist), 1.5, 118.0);

          vColor = col;
          vAlpha = alpha;
          vMode = mode;
          vSeed = seed;
          vLifeT = t;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        varying float vMode;
        varying float vSeed;
        varying float vLifeT;
        varying vec2 vVelScreen;

        void main() {
          if (vAlpha < 0.005) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          float shape = 0.0;

          if (vMode > 1.5 && vMode < 2.5) {
            // Directional spark streak oriented along screen-space velocity
            float vLen = length(vVelScreen);
            vec2 dir = vLen > 0.0001 ? normalize(vVelScreen) : vec2(0.0, 1.0);
            vec2 p = vec2(dot(uv, vec2(-dir.y, dir.x)), dot(uv, dir));
            shape = exp(-dot(p * vec2(7.5, 2.3), p * vec2(7.5, 2.3)));
          } else if (vMode > 3.5 && vMode < 4.5) {
            // 4-point crystal glint star
            float star = max(exp(-abs(uv.x) * 16.0 - abs(uv.y) * 4.5), exp(-abs(uv.y) * 16.0 - abs(uv.x) * 4.5));
            float core = smoothstep(0.32, 0.0, d);
            shape = max(star * 0.9, core);
          } else if (vMode > 0.5 && vMode < 1.5) {
            // Soft wispy rotating smoke puff
            float ang = vSeed * 6.2831 + vLifeT * 1.9;
            float ca = cos(ang), sa = sin(ang);
            vec2 ru = mat2(ca, -sa, sa, ca) * uv;
            float puff = smoothstep(0.49, 0.06, length(ru * vec2(0.95, 1.08)));
            float lump = 0.72 + 0.28 * sin(ru.x * 11.0 + vSeed * 8.0) * cos(ru.y * 10.0);
            shape = puff * lump;
          } else if (vMode > 5.5) {
            // Soft shaded spherical foam bubble
            if (d > 0.48) discard;
            float rim = sqrt(max(0.0, 0.2304 - d * d));
            shape = 0.65 + rim * 0.85;
          } else {
            // Smooth radial glow / fireball / droplet
            shape = smoothstep(0.5, 0.02, d);
            shape *= shape;
          }

          float a = shape * vAlpha;
          if (a < 0.005) discard;
          gl_FragColor = vec4(${r?"vColor * a":"vColor"}, a);
        }
      `,transparent:!0,depthWrite:!1,blending:n});this.points=new bv(a,l),this.points.frustumCulled=!1,this.points.renderOrder=i,e.add(this.points),this._tmpColor=new Ne,this._dirty=!1}spawn({x:e,y:t,z:n,vx:i,vy:o,vz:a,colorHex:r,life:l,size:c,mode:h,gravity:d=0,drag:u=.4,floorY:f=0}){const x=this.cursor;this.cursor=(this.cursor+1)%this.capacity;const v=x*3,m=x*4;this.positions[v]=e,this.positions[v+1]=t,this.positions[v+2]=n,this.velocities[v]=i,this.velocities[v+1]=o,this.velocities[v+2]=a,this._tmpColor.setHex(r),this.colors[v]=this._tmpColor.r,this.colors[v+1]=this._tmpColor.g,this.colors[v+2]=this._tmpColor.b,this.meta[m]=this.uniforms.uTime.value,this.meta[m+1]=l,this.meta[m+2]=c,this.meta[m+3]=h??this.modeDefault,this.extra[m]=d,this.extra[m+1]=u,this.extra[m+2]=f,this.extra[m+3]=Math.random(),this._dirty=!0}update(e){this.uniforms.uTime.value+=e,this._dirty&&(this.posAttr.needsUpdate=!0,this.velAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.metaAttr.needsUpdate=!0,this.extraAttr.needsUpdate=!0,this._dirty=!1)}setPixelRatio(e){this.uniforms.uPixelRatio.value=e}}class H1{constructor(e){this.additive=new Ld(e,1400,{blending:Bn,renderOrder:7,modeDefault:0}),this.alpha=new Ld(e,1e3,{blending:fs,renderOrder:6,modeDefault:1})}spawnAdditive(e){this.additive.spawn(e)}spawnAlpha(e){this.alpha.spawn(e)}update(e){this.additive.update(e),this.alpha.update(e)}setPixelRatio(e){this.additive.setPixelRatio(e),this.alpha.setPixelRatio(e)}get capacity(){return this.additive.capacity+this.alpha.capacity}}class D1{constructor(e){this.scene=e,this.particles=[],this.shockwaves=[],this.spills=[],this.emitters=[],this.shakeIntensity=0,this.gpu=new H1(e),this.lightPool=[];for(let t=0;t<2;t++){const n=new Va(16755200,0,4.8,1.5);n.position.set(0,2,0),this.scene.add(n),this.lightPool.push({light:n,age:0,maxAge:1,peak:0})}this.ringGeo=new Fn(.036,.048,36),this.rippleGeo=new Fn(.014,.022,24),this.spillGeo=new ni(.075,18)}_activateLight(e,t,n=5.5,i=2){let o=this.lightPool.find(a=>a.peak<=.01)||this.lightPool[0];o.light.position.set(e.x,e.y+.16,e.z),o.light.color.setHex(t),o.light.intensity=n,o.peak=n,o.age=0,o.maxAge=i}trigger(e,t,n=16755200,i=18){if(e==="thermite"||e==="explosion"||e==="volcano"||e==="vaporPlume"||e==="luminol"||e==="foamColumn"||e==="goldenRain"||e==="coloredFire"||e==="gasEffervescence"||e==="precipitateCloud"||e==="smokeCascade"||e==="colorWave"||e==="chemilum"||e==="foamEruption"||e==="crystalGrowth"||e==="metalPlate"||e==="brownRing"||e==="sparkShower"||e==="atomicFlame"){const a={thermite:5,volcano:5.2,luminol:6,goldenRain:6,coloredFire:5.5,vaporPlume:4.8,explosion:4,foamColumn:4.2,gasEffervescence:4.4,precipitateCloud:4.6,smokeCascade:5.6,colorWave:2.2,chemilum:6.4,foamEruption:5,crystalGrowth:6.2,metalPlate:4.8,brownRing:5.5,sparkShower:3.4,atomicFlame:4.8};if(this.emitters.push({kind:e,pos:t.clone(),color:n,age:0,duration:a[e]||4,accum:0,smokeAccum:0,sparkAccum:0}),e==="thermite"||e==="explosion")this._activateLight(t,n,e==="thermite"?2.6:2.1,2.4),this.trigger("shockwave",t,n,1);else if(e==="luminol"||e==="chemilum")this._activateLight(t,n,1.35,5.2);else if(e==="coloredFire"||e==="atomicFlame")this._activateLight(t,n,1.75,4.2);else if(e==="volcano")this._activateLight(t,n,2,3.6);else if(e==="colorWave"){const r=new Se({color:n,transparent:!0,opacity:.68,side:Pt,depthWrite:!1}),l=new b(this.rippleGeo,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,t.y+.06,t.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:0,maxAge:1.4,maxScale:3.2})}else if(e==="brownRing"){const r=new Se({color:6039558,transparent:!0,opacity:.88,side:Pt,depthWrite:!1}),l=new b(new Fn(.026,.044,32),r);l.rotation.x=-Math.PI/2,l.position.set(t.x,t.y+.056,t.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:0,maxAge:12,maxScale:.06})}return}if(e==="shockwave"){for(let a=0;a<2;a++){const r=new Se({color:a===0?16777215:n,transparent:!0,opacity:a===0?.55:.35,side:Pt,blending:Bn,depthWrite:!1}),l=new b(this.ringGeo,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,t.y+.025+a*.02,t.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:-a*.09,maxAge:.72,maxScale:a===0?4.8:7.2})}this.trigger("fireball",t,16777215,4),this.trigger("sparks",t,n,12),this.trigger("smoke",t,14870768,4),this.shakeIntensity=Math.min(.032,this.shakeIntensity+.016);return}if(e==="ripple"){const a=new Se({color:n,transparent:!0,opacity:.58,side:Pt,depthWrite:!1}),r=new b(this.rippleGeo,a);r.rotation.x=-Math.PI/2,r.position.set(t.x,t.y+.004,t.z),this.scene.add(r),this.shockwaves.push({mesh:r,age:0,maxAge:.7,maxScale:6.5});return}if(e==="spill"){if(this.spills.length>=10){const c=this.spills.shift();this.scene.remove(c.mesh),c.mesh.material.dispose()}const a=new Yt({color:n,transparent:!0,opacity:.62,roughness:.06,clearcoat:1,depthWrite:!1}),r=.055+Math.random()*.04,l=new b(new ni(r,18),a);l.rotation.x=-Math.PI/2,l.position.set(t.x+(Math.random()-.5)*.05,t.y+.0025,t.z+(Math.random()-.5)*.05),this.scene.add(l),this.spills.push({mesh:l,age:0,maxAge:18});return}const o=Math.min(i,26);for(let a=0;a<o;a++)if(e==="fireball")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.04,y:t.y+.09+Math.random()*.025,z:t.z+(Math.random()-.5)*.04,vx:(Math.random()-.5)*.12,vy:.24+Math.random()*.34,vz:(Math.random()-.5)*.12,colorHex:n,life:.85+Math.random()*.65,size:.08+Math.random()*.06,mode:0,gravity:-.05,drag:.45});else if(e==="sparks"){const r=Math.random()*Math.PI*2,l=.55+Math.random()*1.65;this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.035,y:t.y+.12,z:t.z+(Math.random()-.5)*.035,vx:Math.cos(r)*l,vy:1.25+Math.random()*1.9,vz:Math.sin(r)*l,colorHex:a%4===0?16775388:n,life:.9+Math.random()*.85,size:.048+Math.random()*.03,mode:2,gravity:5,drag:.55,floorY:t.y+.012})}else if(e==="smoke")this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.055,y:t.y+.13+Math.random()*.04,z:t.z+(Math.random()-.5)*.055,vx:(Math.random()-.5)*.1,vy:.18+Math.random()*.2,vz:(Math.random()-.5)*.1,colorHex:n,life:3+Math.random()*2.2,size:.095+Math.random()*.075,mode:1,gravity:-.02,drag:.25});else if(e==="plasma")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.055,y:t.y+.04+Math.random()*.09,z:t.z+(Math.random()-.5)*.055,vx:(Math.random()-.5)*.06,vy:.06+Math.random()*.11,vz:(Math.random()-.5)*.06,colorHex:n,life:1.9+Math.random()*1.3,size:.065+Math.random()*.055,mode:3,gravity:0,drag:.3});else if(e==="splash"){const r=Math.random()*Math.PI*2,l=.14+Math.random()*.32;this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.024,y:t.y+.015,z:t.z+(Math.random()-.5)*.024,vx:Math.cos(r)*l,vy:.25+Math.random()*.38,vz:Math.sin(r)*l,colorHex:n,life:.36+Math.random()*.22,size:.026+Math.random()*.018,mode:5,gravity:4.5,drag:.2,floorY:t.y+.004})}else if(e==="crystals")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.03,y:t.y+.06+Math.random()*.06,z:t.z+(Math.random()-.5)*.03,vx:0,vy:-.016-Math.random()*.014,vz:0,colorHex:n,life:3.4+Math.random()*1.8,size:.032+Math.random()*.02,mode:4,gravity:0,drag:.05,floorY:t.y+.009});else if(e==="foam"){const r=Math.random()*Math.PI*2;this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.04,y:t.y+.13,z:t.z+(Math.random()-.5)*.04,vx:Math.cos(r)*(.06+Math.random()*.14),vy:.18+Math.random()*.28,vz:Math.sin(r)*(.06+Math.random()*.14),colorHex:n,life:3+Math.random()*1.8,size:.052+Math.random()*.028,mode:6,gravity:.55,drag:.35,floorY:t.y+.018})}}_stepEmitters(e){for(let t=this.emitters.length-1;t>=0;t--){const n=this.emitters[t];if(n.age+=e,n.age>=n.duration){this.emitters.splice(t,1);continue}const i=n.age/n.duration,o=i<.15?i/.15:1-Math.pow((i-.15)/.85,1.3);if(n.accum+=e*o,n.smokeAccum+=e,n.sparkAccum+=e*o,n.kind==="thermite")n.sparkAccum>=.045&&(n.sparkAccum=0,this.trigger("sparks",n.pos,i<.55?16707722:16347926,6)),n.accum>=.065&&i<.75&&(n.accum=0,this.trigger("fireball",n.pos,i<.35?16777215:16498468,3),this.trigger("plasma",n.pos,16096779,2)),n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,2));else if(n.kind==="explosion")n.accum>=.06&&i<.52&&(n.accum=0,this.trigger("fireball",n.pos,i<.25?16777215:n.color,4)),n.sparkAccum>=.055&&i<.68&&(n.sparkAccum=0,this.trigger("sparks",n.pos,n.color,6)),n.smokeAccum>=.1&&(n.smokeAccum=0,this.trigger("smoke",n.pos,13948120,3));else if(n.kind==="coloredFire")n.accum>=.075&&(n.accum=0,this.trigger("fireball",n.pos,n.color,3)),n.smokeAccum>=.22&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,1));else if(n.kind==="volcano")n.sparkAccum>=.065&&(n.sparkAccum=0,this.trigger("sparks",n.pos,16347926,4)),n.accum>=.09&&i<.8&&(n.accum=0,this.trigger("fireball",n.pos,16486972,2)),n.smokeAccum>=.16&&(n.smokeAccum=0,this.trigger("smoke",n.pos,11006928,1));else if(n.kind==="vaporPlume")n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,n.color,2));else if(n.kind==="luminol")n.accum>=.15&&(n.accum=0,this.trigger("plasma",n.pos,n.color,3));else if(n.kind==="goldenRain")n.accum>=.18&&(n.accum=0,this.trigger("crystals",n.pos,n.color,3));else if(n.kind==="foamColumn"||n.kind==="foamEruption")n.accum>=.095&&(n.accum=0,this.trigger("foam",n.pos,n.color,4),n.kind==="foamColumn"&&this.trigger("smoke",n.pos,15857145,1));else if(n.kind==="gasEffervescence"){if(n.accum>=.085){n.accum=0;const a=n.color===11817737||n.color===9584654||n.color===3003583;for(let r=0;r<3;r++)this.gpu.spawnAlpha({x:n.pos.x+(Math.random()-.5)*.04,y:n.pos.y+.06+Math.random()*.06,z:n.pos.z+(Math.random()-.5)*.04,vx:(Math.random()-.5)*.08,vy:a?-.02+Math.random()*.09:.16+Math.random()*.24,vz:(Math.random()-.5)*.08,colorHex:n.color,life:a?2.8+Math.random()*1.4:1.6+Math.random()*.9,size:a?.068+Math.random()*.045:.024+Math.random()*.014,mode:a?1:5,gravity:a?.08:-.14,drag:.35})}}else if(n.kind==="precipitateCloud"){if(n.accum>=.11){n.accum=0;for(let a=0;a<3;a++)this.gpu.spawnAlpha({x:n.pos.x+(Math.random()-.5)*.048,y:n.pos.y+.075+Math.random()*.025,z:n.pos.z+(Math.random()-.5)*.048,vx:(Math.random()-.5)*.028,vy:-.028-Math.random()*.025,vz:(Math.random()-.5)*.028,colorHex:n.color,life:2.8+Math.random()*1.2,size:.036+Math.random()*.022,mode:6,gravity:.03,drag:.65,floorY:n.pos.y+.008})}}else if(n.kind==="smokeCascade"){if(n.smokeAccum>=.085){n.smokeAccum=0;for(let a=0;a<3;a++){const r=Math.random()*Math.PI*2,l=.09+Math.random()*.12;this.gpu.spawnAlpha({x:n.pos.x+Math.cos(r)*.045,y:n.pos.y+.125,z:n.pos.z+Math.sin(r)*.045,vx:Math.cos(r)*l,vy:-.055+Math.random()*.04,vz:Math.sin(r)*l,colorHex:n.color,life:3.4+Math.random()*1.6,size:.082+Math.random()*.05,mode:1,gravity:.14,drag:.55,floorY:n.pos.y+.022})}}}else if(n.kind==="chemilum"){if(n.accum>=.12){n.accum=0;for(let a=0;a<2;a++)this.gpu.spawnAdditive({x:n.pos.x+(Math.random()-.5)*.045,y:n.pos.y+.03+Math.random()*.075,z:n.pos.z+(Math.random()-.5)*.045,vx:(Math.random()-.5)*.025,vy:.02+Math.random()*.04,vz:(Math.random()-.5)*.025,colorHex:n.color,life:1.8+Math.random()*1.1,size:.048+Math.random()*.036,mode:3,gravity:0,drag:.5})}}else if(n.kind==="crystalGrowth")n.accum>=.12&&(n.accum=0,this.trigger("crystals",n.pos,n.color,4));else if(n.kind==="metalPlate"){if(n.accum>=.14){n.accum=0;for(let a=0;a<2;a++){const r=Math.random()*Math.PI*2;this.gpu.spawnAdditive({x:n.pos.x+Math.cos(r)*.025,y:n.pos.y+.015+Math.random()*.05,z:n.pos.z+Math.sin(r)*.025,vx:(Math.random()-.5)*.015,vy:.012,vz:(Math.random()-.5)*.015,colorHex:n.color,life:2.2+Math.random()*1.2,size:.022+Math.random()*.016,mode:4,gravity:0,drag:.8})}}}else n.kind==="sparkShower"?n.sparkAccum>=.055&&(n.sparkAccum=0,this.trigger("sparks",n.pos,n.color,7)):n.kind==="atomicFlame"?(n.accum>=.065&&(n.accum=0,this.trigger("fireball",n.pos,n.color,3)),n.smokeAccum>=.28&&(n.smokeAccum=0,this.trigger("smoke",n.pos,15857145,1))):n.kind==="colorWave"||n.kind}}update(e,t=null){this._stepEmitters(e),this.gpu.update(e),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*.045);for(const n of this.lightPool){if(n.peak<=.01){n.light.intensity=0;continue}n.age+=e;const i=n.age/n.maxAge;if(i>=1)n.light.intensity=0,n.peak=0;else{const o=.86+Math.sin(n.age*26)*.14;n.light.intensity=n.peak*Math.pow(1-i,1.3)*o}}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];if(i.age+=e,i.age<0)continue;const o=i.age/i.maxAge;o>=1?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.shockwaves.splice(n,1)):(i.mesh.scale.setScalar(1+o*i.maxScale),i.mesh.material.opacity=.72*Math.pow(1-o,1.6))}for(let n=this.spills.length-1;n>=0;n--){const i=this.spills[n];i.age+=e,i.age>=i.maxAge?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.spills.splice(n,1)):i.age>i.maxAge*.75&&(i.mesh.material.opacity=.62*(1-(i.age-i.maxAge*.75)/(i.maxAge*.25)))}}}function F1(){const s=new Pc;s.moveTo(-.014,-.008),s.lineTo(.016,-.011),s.lineTo(.009,.014),s.lineTo(-.006,.011),s.closePath();const e=new Qa(s,{depth:.0028,bevelEnabled:!0,bevelThickness:8e-4,bevelSize:7e-4,bevelSegments:1});return e.center(),e}function B1(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128*.48);n.addColorStop(0,"rgba(12,12,14,0.88)"),n.addColorStop(.45,"rgba(32,26,20,0.52)"),n.addColorStop(.75,"rgba(55,45,35,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Mt(e);return i.colorSpace=_t,i}class U1{constructor(e,t=[],n=null){this.scene=e,this.placeSurfaces=t,this.entities=n,this.maxShards=180,this.shards=[],this.brokenVessels=[],this.scorches=[];const i=F1(),o=new Yt({color:13363706,roughness:.08,metalness:.1,transparent:!0,opacity:.84,clearcoat:1,envMapIntensity:1.25});this.instanced=new Bu(i,o,this.maxShards),this.instanced.instanceMatrix.setUsage(ks),this.instanced.frustumCulled=!1;const a=new bt().makeScale(0,0,0);for(let r=0;r<this.maxShards;r++)this.instanced.setMatrixAt(r,a),this.shards.push({active:!1,pos:new w,vel:new w,rot:new Un,angVel:new w,scale:new w(1,1,1),age:0,maxAge:10,restY:.935});this.instanced.instanceMatrix.needsUpdate=!0,this.scene.add(this.instanced),this.scorchGeo=new ni(.22,24),this.scorchTex=B1(),this._dummy=new Wt,this._color=new Ne,this._cursor=0}_findFloorY(e,t,n=0){for(const i of this.placeSurfaces)if(e>=i.minX-.15&&e<=i.maxX+.15&&t>=i.minZ-.15&&t<=i.maxZ+.15)return i.y+.004;return n+.004}shatterVessel(e,t=1,n=13363706,i=null){var v,m,p,S;if(!e||e._shattered||!((v=e.mesh)!=null&&v.visible))return!1;const o=e.mesh.getWorldPosition(new w),a=this._findFloorY(o.x,o.z,0);if(i&&((m=e.mixture.pendingVfx)==null?void 0:m.length)>0)for(;e.mixture.pendingVfx.length>0;){const g=e.mixture.pendingVfx.shift();i.trigger(g.kind,o,g.color,g.count)}e._shattered=!0,e.mesh.visible=!1,e.mixture.clear(),e.updateVisuals();const r=new ee(.085,.085,.06,12),l=new Se({color:16347926,transparent:!0,opacity:.08,depthWrite:!1}),c=new b(r,l);c.position.set(o.x,a+.03,o.z);const h={vessel:e,respawnIn:24,cleanupMesh:c,entity:null},d={type:"broken_glass",name:`Broken ${e.name}`,badge:"CLEANUP",mesh:c,getDetails:()=>`Thermal-shock / overpressure fracture.
Press [E] to sweep shards & replace just this vessel.`,getActions:()=>["[E] Sweep & Replace Glassware"],interact:g=>{this.restoreVessel(h),g.notify(`Swept broken shards and replaced ${e.name}.`)}};c.userData.entity=d,h.entity=d,this.scene.add(c),this.entities&&this.entities.push(d),this.brokenVessels.push(h);const u=24;for(let g=0;g<u;g++){const y=this._cursor;this._cursor=(this._cursor+1)%this.maxShards;const T=this.shards[y],E=g/u*Math.PI*2+(Math.random()-.5)*.4,A=(.75+Math.random()*1.9)*t;T.active=!0,T.pos.set(o.x+(Math.random()-.5)*.06,o.y+.05+Math.random()*.08,o.z+(Math.random()-.5)*.06),T.vel.set(Math.cos(E)*A,(1.1+Math.random()*2.1)*t,Math.sin(E)*A),T.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),T.angVel.set((Math.random()-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);const P=.65+Math.random()*1.35,_=.55+Math.random()*1.25;T.scale.set(P,_,.8+Math.random()*.8),T.age=0,T.maxAge=9.5+Math.random()*4.5,T.restY=a,this._color.setHex(g%4===0?14742270:n),(S=(p=this.instanced).setColorAt)==null||S.call(p,y,this._color)}this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0);const f=new Se({map:this.scorchTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),x=new b(this.scorchGeo,f);if(x.rotation.x=-Math.PI/2,x.position.set(o.x,a+.001,o.z),x.scale.setScalar(.85+Math.random()*.45),this.scene.add(x),this.scorches.push({mesh:x,age:0,maxAge:18}),this.scorches.length>6){const g=this.scorches.shift();this.scene.remove(g.mesh),g.mesh.material.dispose()}return i&&(i.trigger("smoke",o,13948120,8),i.trigger("sparks",o,16707722,14),i.trigger("shockwave",o,16347926,1),i.shakeIntensity=Math.max(i.shakeIntensity,.032)),!0}restoreVessel(e){if(e.vessel._shattered=!1,e.vessel.mesh.visible=!0,e.cleanupMesh&&(this.scene.remove(e.cleanupMesh),e.cleanupMesh.geometry.dispose(),e.cleanupMesh.material.dispose()),e.entity&&this.entities){const n=this.entities.indexOf(e.entity);n!==-1&&this.entities.splice(n,1)}const t=this.brokenVessels.indexOf(e);t!==-1&&this.brokenVessels.splice(t,1)}restoreAll(){for(const t of[...this.brokenVessels])this.restoreVessel(t);this.brokenVessels=[];for(const t of this.shards)t.active=!1;const e=new bt().makeScale(0,0,0);for(let t=0;t<this.maxShards;t++)this.instanced.setMatrixAt(t,e);this.instanced.instanceMatrix.needsUpdate=!0;for(const t of this.scorches)this.scene.remove(t.mesh),t.mesh.material.dispose();this.scorches=[]}update(e){for(let n=this.brokenVessels.length-1;n>=0;n--){const i=this.brokenVessels[n];i.respawnIn-=e,i.respawnIn<=0&&this.restoreVessel(i)}let t=!1;for(let n=0;n<this.maxShards;n++){const i=this.shards[n];if(!i.active)continue;if(t=!0,i.age+=e,i.age>=i.maxAge){i.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.set(0,0,0),this._dummy.updateMatrix(),this.instanced.setMatrixAt(n,this._dummy.matrix);continue}i.vel.y-=9.8*e,i.pos.addScaledVector(i.vel,e),i.rot.x+=i.angVel.x*e,i.rot.y+=i.angVel.y*e,i.rot.z+=i.angVel.z*e;const o=this._findFloorY(i.pos.x,i.pos.z,0);i.pos.y<o&&(i.pos.y=o,i.vel.y=Math.abs(i.vel.y)*.28,i.vel.x*=.62,i.vel.z*=.62,i.angVel.multiplyScalar(.56),Math.abs(i.vel.y)<.08&&(i.vel.y=0));const a=i.age>i.maxAge*.78?1-(i.age-i.maxAge*.78)/(i.maxAge*.22):1;this._dummy.position.copy(i.pos),this._dummy.rotation.copy(i.rot),this._dummy.scale.copy(i.scale).multiplyScalar(Math.max(.001,a)),this._dummy.updateMatrix(),this.instanced.setMatrixAt(n,this._dummy.matrix)}t&&(this.instanced.instanceMatrix.needsUpdate=!0);for(let n=this.scorches.length-1;n>=0;n--){const i=this.scorches[n];i.age+=e,i.age>=i.maxAge?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.scorches.splice(n,1)):i.age>i.maxAge*.7&&(i.mesh.material.opacity=.72*(1-(i.age-i.maxAge*.7)/(i.maxAge*.3)))}}}class k1{constructor(e=112.4,t=250){this.tareMass=e,this.capacityMl=t,this.components={},this.solidGrams={},this.precipitates=[],this.temperature=22,this.ambientTemp=22,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeColor=16777215,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.flashColor=16753920,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.stirSpeed=0,this.centrifuged=!1,this.color=new Ne(13363703),this.displayColor=new Ne(13363703),this.opacity=.22,this.lastReactionLog="",this.lastEquation="",this.pendingVfx=[],this.isDetonation=!1,this.detonationReason="",this.detonationDelay=.75,this.completedReactions=new Set,this.mysteryTag=null}get totalVolumeMl(){let e=0;for(const t of Object.values(this.components))e+=t;return e}get totalMassGrams(){let e=this.tareMass;for(const[t,n]of Object.entries(this.components)){const i=ct[t];i&&(e+=n*i.density)}for(const t of Object.values(this.solidGrams))e+=t;for(const t of this.precipitates)e+=t.grams;return e}clear(){this.components={},this.solidGrams={},this.precipitates=[],this.temperature=this.ambientTemp,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.centrifuged=!1,this.lastReactionLog="",this.lastEquation="",this.mysteryTag=null,this.pendingVfx=[],this.isDetonation=!1,this.detonationReason="",this.completedReactions.clear(),this.color.setHex(13363703),this.displayColor.setHex(13363703),this.opacity=.22}emitVfx(e,t=16755200,n=16){this.pendingVfx.push({kind:e,color:t,count:n})}queueDetonation(e,t=.75){this.isDetonation=!0,this.detonationReason=e,this.detonationDelay=t}getStoichiometrySummary(){const e=Object.entries(this.components).filter(([o,a])=>a>.05&&ct[o]).map(([o,a])=>{const r=ct[o],l=(r.molarity||0)*(a/1e3);return{id:o,formula:r.formula,vol:a,moles:l}}).sort((o,a)=>o.moles-a.moles);if(e.length===0)return"";const t=e.filter(o=>o.id!=="H2O"&&o.moles>0);if(t.length===0)return"";const n=t[0],i=this.flashTimer>0?"ΔH ≈ −420 to −850 kJ/mol (Exothermic)":this.temperature>32?"ΔH < 0 (Exothermic)":"";return`Limiting: ${n.formula} (${(n.moles*1e3).toFixed(1)} mmol)${i?" • "+i:""}`}addReagent(e,t=20,n=22,i=null){const o=ct[e];if(!o)return 0;if(o.state==="solid"){const d=Math.max(0,this.capacityMl-this.totalVolumeMl);if(d<1)return 0;const u=Math.min(t*.4,8);return this.solidGrams[e]=(this.solidGrams[e]||0)+u,this.components[e]=(this.components[e]||0)+Math.min(u/o.density,d),this.centrifuged=!1,this.evaluateReactions(i),this.recomputeVisuals(),u}const a=Math.max(0,this.capacityMl-this.totalVolumeMl),r=Math.min(t,a);if(r<=.02)return 0;const l=this.totalVolumeMl,c=this.temperature;this.components[e]=(this.components[e]||0)+r;const h=this.totalVolumeMl;return h>0&&(this.temperature=(c*l+n*r)/h),this.centrifuged=!1,e==="MethyleneBlue"&&(this.blueBottleTimer=6),this.evaluateReactions(i),this.recomputeVisuals(),r}pourInto(e,t=25,n=null){const i=this.totalVolumeMl;if(i<=.1)return 0;const o=Math.max(0,e.capacityMl-e.totalVolumeMl),a=Math.min(t,i,o);if(a<=.05)return 0;const r=a/i,l=e.totalVolumeMl;for(const[h,d]of Object.entries(this.components)){const u=d*r;u>.001&&(e.components[h]=(e.components[h]||0)+u,this.components[h]-=u,this.components[h]<.01&&delete this.components[h])}for(const[h,d]of Object.entries(this.solidGrams)){const u=d*r;u>.01&&(e.solidGrams[h]=(e.solidGrams[h]||0)+u,this.solidGrams[h]-=u,this.solidGrams[h]<.01&&delete this.solidGrams[h])}for(const h of this.precipitates){const d=h.grams*r;if(d>.01){const u=e.precipitates.find(f=>f.formula===h.formula);u?u.grams+=d:e.precipitates.push({...h,grams:d}),h.grams-=d}}this.precipitates=this.precipitates.filter(h=>h.grams>.02);const c=e.totalVolumeMl;return c>0&&(e.temperature=(e.temperature*l+this.temperature*a)/c),e.centrifuged=!1,this.mysteryTag&&!e.mysteryTag&&(e.mysteryTag=this.mysteryTag),this.recomputeVisuals(),e.evaluateReactions(n),e.recomputeVisuals(),a}has(e,t=.5){return(this.components[e]||0)>=t||(this.solidGrams[e]||0)>=t*.1}hasAny(e,t=.5){return e.find(n=>this.has(n,t))||null}consume(e,t){this.components[e]&&(this.components[e]=Math.max(0,this.components[e]-t),this.components[e]<.01&&delete this.components[e])}addPrecipitate(e,t,n,i){const o=this.precipitates.find(a=>a.formula===t);o?(o.grams+=i,o.settledRatio=.08):this.precipitates.push({name:e,formula:t,color:n,grams:i,settledRatio:.08}),this.emitVfx("crystals",n,18)}evaluateReactions(e=null){const t=(g,y="rxn",T=null,E="")=>{E?this.lastEquation=E:this.lastEquation=g,e&&g!==this.lastReactionLog&&(this.lastReactionLog=g,e(g,y,T,this.lastEquation))},n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"],a=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],r=this.has("Na2CO3",2)?"Na2CO3":this.has("NaHCO3",2)?"NaHCO3":null,l=this.hasAny(n,2);if(r&&l){const g=Math.min(this.components[r],this.components[l])*.7;this.consume(r,g),this.consume(l,g),this.components.H2O=(this.components.H2O||0)+g*1.3,this.components.NaCl=(this.components.NaCl||0)+g*.6,this.bubbleRate=Math.max(this.bubbleRate,.98),this.foamLevel=Math.max(this.foamLevel,.72),this.emitVfx("foam",16317180,12),t(`CO₃²⁻ / HCO₃⁻ + ${ct[l].formula} → CO₂↑ Foam Eruption!`,"rxn",null,`${ct[r].formula} + ${ct[l].formula} → Salt + H₂O + CO₂(g)↑`)}if(this.has("Na2CO3",2)&&this.has("CaOH2",2)){const g=Math.min(this.components.Na2CO3,this.components.CaOH2)*.75;this.consume("Na2CO3",g),this.consume("CaOH2",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Calcium Carbonate","CaCO₃",16317180,g*.14),t("Limewater Test: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky white solid)")}const c=this.hasAny(["HCl","H2SO4"],2);if(this.has("Na2S",2)&&c){const g=Math.min(this.components.Na2S,this.components[c])*.7;this.consume("Na2S",g),this.consume(c,g),this.components.H2O=(this.components.H2O||0)+g*1.4,this.bubbleRate=.85,this.fumeRate=.55,this.fumeColor=14870768,t("S²⁻ Anion: Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑ (Sulfurous gas)")}const h=this.hasAny(["HCl","H2SO4","CH3COOH"],2);if(this.has("NaNO2",2)&&h){const g=Math.min(this.components.NaNO2,this.components[h])*.7;this.consume("NaNO2",g),this.consume(h,g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.bubbleRate=.82,this.fumeRate=.92,this.fumeColor=11817737,t("NO₂⁻ Anion Confirmed: Dilute acid releases brown NO₂↑ fumes!","warn")}if(this.has("NaNO2",1.5)&&this.has("KI",1.5)&&this.hasAny(n,1.5)){const g=Math.min(this.components.NaNO2,this.components.KI)*.65;this.consume("NaNO2",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.4,t("NO₂⁻ + I⁻ Redox: Brown I₂ liberated (Add Starch for blue-black!)")}if(this.has("Na2SO3",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.Na2SO3,8)*.5;this.consume("Na2SO3",g),this.bubbleRate=.78,t("SO₃²⁻ Anion: SO₃²⁻ + 2 H⁺ → SO₂(g)↑ + H₂O")}if(this.has("Na2SO3",2)&&this.has("KMnO4",1)){const g=Math.min(this.components.KMnO4,this.components.Na2SO3*.5);this.consume("KMnO4",g),this.consume("Na2SO3",g*1.8),this.components.H2O=(this.components.H2O||0)+g*2,t("SO₃²⁻ Confirmed: Bleached purple KMnO₄ colorless!")}for(const g of n)for(const y of i)if(this.has(g,1.5)&&this.has(y,1.5)){const T=this.components[g]/1e3*ct[g].molarity*(ct[g].strength||1),E=this.components[y]/1e3*ct[y].molarity*(ct[y].strength||1),A=Math.min(T,E)*.72;if(A>.001){const P=Math.min(this.components[g],A/(ct[g].molarity*(ct[g].strength||1))*1e3),_=Math.min(this.components[y],A/(ct[y].molarity*(ct[y].strength||1))*1e3);this.consume(g,P),this.consume(y,_),this.components.H2O=(this.components.H2O||0)+(P+_)*.7,this.components.NaCl=(this.components.NaCl||0)+(P+_)*.3,this.temperature=Math.min(96,this.temperature+A*240),g==="HCl"&&y==="NH3"?(this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.addPrecipitate("Ammonium Chloride Mist","NH₄Cl",16317180,.45),t("GHOST SMOKE CLOUD: HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol!","rxn","energetic_blast")):t(`Neutralization: ${ct[g].formula} + ${ct[y].formula} → Salt + H₂O`)}}if(this.has("FeCl3",1)&&this.has("KSCN",1)){const g=Math.min(this.components.FeCl3,this.components.KSCN)*.8;this.consume("FeCl3",g),this.consume("KSCN",g*.8),this.components.FeSCNComplex=(this.components.FeSCNComplex||0)+g*1.7,t("JEE Cation Confirmed (Fe³⁺): [Fe(SCN)]²⁺ Blood-Red Complex!","rxn","jee_fe3")}if(this.has("FeSCNComplex",2)&&this.has("H2C2O4",2)){const g=this.components.FeSCNComplex;delete this.components.FeSCNComplex,this.consume("H2C2O4",4),this.components.H2O=(this.components.H2O||0)+g,t("Ligand Masking Trick: [Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)!")}if(this.has("FeCl3",1.5)&&this.has("Phenol",1.5)){const g=Math.min(this.components.FeCl3,this.components.Phenol)*.75;this.consume("FeCl3",g),this.consume("Phenol",g),this.components.PhenolFeViolet=(this.components.PhenolFeViolet||0)+g*1.8,t("Phenol Test Positive: [Fe(OC₆H₅)₆]³⁻ Deep Violet Complex!")}if(this.has("FeCl3",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeCl3,this.components.K4FeCN6)*.75;this.consume("FeCl3",g),this.consume("K4FeCN6",g),this.components.PrussianComplex=(this.components.PrussianComplex||0)+g*1.5,this.addPrecipitate("Prussian Blue","Fe₄[Fe(CN)₆]₃",993643,g*.15),t("Prussian Blue Pigment: Fe₄[Fe(CN)₆]₃ synthesized!")}if(this.has("FeCl3",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeCl3,this.components[g])*.7;this.consume("FeCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(III) Hydroxide","Fe(OH)₃",10105874,y*.14),t("Group III Fe³⁺: Reddish-Brown Fe(OH)₃↓ rust precipitate!")}if(this.has("FeSO4",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeSO4,this.components.K4FeCN6)*.7;this.consume("FeSO4",g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Turnbull Ferrocyanide","Fe₂[Fe(CN)₆]",6333946,g*.14),t("Fe²⁺ Confirmed: Light-blue / bluish-white Ferrocyanide precipitate!")}if(this.has("FeSO4",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeSO4,this.components[g])*.7;this.consume("FeSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(II) Hydroxide","Fe(OH)₂",1409085,y*.14),t("Fe²⁺ Hydroxide: Dirty-green Fe(OH)₂↓ precipitate!")}if((this.has("KNO3Solid",1)?"KNO3Solid":this.has("HNO3",1.5)?"HNO3":this.has("PbNO3",1.5)?"PbNO3":this.has("AgNO3",1.5)?"AgNO3":null)&&this.has("FeSO4",2)&&this.has("H2SO4",2)){const g=Math.min(this.components.FeSO4,this.components.H2SO4)*.65;this.consume("FeSO4",g),this.consume("H2SO4",g*.7),this.solidGrams.KNO3Solid&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid),this.components.BrownRingComplex=(this.components.BrownRingComplex||0)+g*1.9,this.temperature=Math.min(72,this.temperature+12),t("NITRATE BROWN RING (NO₃⁻): [Fe(H₂O)₅(NO)]²⁺ deep brown junction formed!","rxn","jee_fe3","NO₃⁻ + 3 Fe²⁺ + 4 H⁺ → NO + 3 Fe³⁺ + 2 H₂O  |  [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺")}const u=this.has("CuSO4",2)?"CuSO4":this.has("CuCl2",2)?"CuCl2":null;if(u&&this.has("NH3",2)){const g=Math.min(this.components[u],this.components.NH3)*.8;this.consume(u,g),this.consume("NH3",g*.8),this.components.CuNH3Complex=(this.components.CuNH3Complex||0)+g*1.6,t("Ligand Exchange: [Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Royal Sapphire)")}if(u&&this.has("K4FeCN6",2)){const g=Math.min(this.components[u],this.components.K4FeCN6)*.72;this.consume(u,g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Ferrocyanide","Cu₂[Fe(CN)₆]",7877903,g*.15),t("Cu²⁺ Confirmed: Chocolate-brown Cu₂[Fe(CN)₆]↓ precipitate!")}if(u&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components[u],this.components[g])*.72;this.consume(u,y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Copper(II) Hydroxide","Cu(OH)₂",3718648,y*.14),t("Cu(OH)₂↓ Sky-blue gelatinous precipitate formed!")}if(u&&this.has("Na2S",2)){const g=Math.min(this.components[u],this.components.Na2S)*.72;this.consume(u,g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Sulfide","CuS",988970,g*.15),t("Group II Cu²⁺: Black CuS↓ sulfide precipitate!")}const f=this.hasAny(a,2);if(this.has("BaCl2",2)&&f){const g=Math.min(this.components.BaCl2,this.components[f])*.72;this.consume("BaCl2",g),this.consume(f,g*.75),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Sulfate","BaSO₄",16777215,g*.16),t(`SO₄²⁻ Confirmed: BaCl₂ + ${ct[f].formula} → BaSO₄↓ (Dense white solid)`)}if(this.has("BaCl2",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.BaCl2,this.components.K2CrO4)*.72;this.consume("BaCl2",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Chromate","BaCrO₄",16707722,g*.15),t("Group V Ba²⁺ Confirmed: Pale-yellow BaCrO₄↓ precipitate!")}if(this.has("PbNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.PbNO3,this.components.KI)*.72;this.consume("PbNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.addPrecipitate("Lead(II) Iodide","PbI₂",16436245,g*.16),this.emitVfx("goldenRain",16436245,1),t("Golden Rain: Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmery yellow crystals)","rxn","golden_rain")}if(this.has("PbNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.PbNO3,this.components.K2CrO4)*.72;this.consume("PbNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Chromate","PbCrO₄",16096779,g*.15),t("Pb²⁺ Confirmed: Chrome-yellow PbCrO₄↓ pigment precipitate!")}if(this.has("PbNO3",2)&&this.has("Na2S",2)){const g=Math.min(this.components.PbNO3,this.components.Na2S)*.72;this.consume("PbNO3",g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Sulfide","PbS",592139,g*.15),t("Pb²⁺ + S²⁻ → Black PbS↓ precipitate!")}if(this.has("AgNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.AgNO3,this.components.K2CrO4)*.72;this.consume("AgNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Silver Chromate","Ag₂CrO₄",12131356,g*.15),t("Mohr Endpoint: 2 AgNO₃ + K₂CrO₄ → Brick-Red Ag₂CrO₄↓!")}if(this.has("AgNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.AgNO3,this.components.KI)*.72;this.consume("AgNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Iodide","AgI",16707722,g*.14),t("I⁻ Halide Confirmed: AgNO₃ + KI → Bright yellow AgI↓")}if(this.has("AgNO3",2)&&this.has("KBr",2)){const g=Math.min(this.components.AgNO3,this.components.KBr)*.72;this.consume("AgNO3",g),this.consume("KBr",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Bromide","AgBr",16710083,g*.14),t("Br⁻ Halide Confirmed: AgNO₃ + KBr → Pale-yellow AgBr↓")}const x=this.hasAny(o,2);if(this.has("AgNO3",2)&&x){const g=Math.min(this.components.AgNO3,this.components[x])*.72;this.consume("AgNO3",g),this.consume(x,g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Chloride","AgCl",15857145,g*.13),t("Cl⁻ Halide Confirmed: AgNO₃ + Cl⁻ → Curdy white AgCl↓")}if(this.has("CoCl2",2)&&this.has("HCl",8)){const g=Math.min(this.components.CoCl2,this.components.HCl*.4);this.consume("CoCl2",g),this.components.CoCl4Complex=(this.components.CoCl4Complex||0)+g*1.2,t("Le Chatelier Shift: [Co(H₂O)₆]²⁺ + 4 Cl⁻ → [CoCl₄]²⁻ (Deep Blue)")}if(this.has("NiSO4",2)&&this.has("NH3",2)){const g=Math.min(this.components.NiSO4,this.components.NH3)*.75;this.consume("NiSO4",g),this.consume("NH3",g*.8),this.components.NiNH3Complex=(this.components.NiNH3Complex||0)+g*1.6,t("Group IV Ni²⁺: [Ni(NH₃)₆]²⁺ Violet-Blue Complex!")}if(this.has("NiSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.NiSO4,this.components[g])*.7;this.consume("NiSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Nickel(II) Hydroxide","Ni(OH)₂",4906624,y*.14),t("Ni²⁺ + 2 OH⁻ → Apple-green Ni(OH)₂↓ precipitate!")}if(this.has("AlCl3",2)&&this.hasAny(["NH3","NaOH"],2)){const g=this.hasAny(["NH3","NaOH"],2),y=Math.min(this.components.AlCl3,this.components[g])*.7;this.consume("AlCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Aluminium Hydroxide","Al(OH)₃",16317180,y*.14),t("Group III Al³⁺: Gelatinous white Al(OH)₃↓ precipitate!")}if(this.has("MnSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.MnSO4,this.components[g])*.7;this.consume("MnSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Manganese Hydroxide","Mn(OH)₂",14070930,y*.14),t("Group IV Mn²⁺: Buff-brown Mn(OH)₂↓ precipitate!")}if(this.has("K2CrO4",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.K2CrO4,15)*.8;this.consume("K2CrO4",g),this.components.K2Cr2O7=(this.components.K2Cr2O7||0)+g,t("Chromate–Dichromate Shift: 2 CrO₄²⁻ (Yellow) + 2 H⁺ → Cr₂O₇²⁻ (Orange)")}if(this.has("K2Cr2O7",2)&&this.hasAny(["NaOH","KOH"],2)){const g=Math.min(this.components.K2Cr2O7,15)*.8;this.consume("K2Cr2O7",g),this.components.K2CrO4=(this.components.K2CrO4||0)+g,t("Chromate Shift: Cr₂O₇²⁻ (Orange) + 2 OH⁻ → 2 CrO₄²⁻ (Canary Yellow)")}if(this.has("K2Cr2O7",2)&&this.has("H2O2",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.H2O2)*.75;this.consume("K2Cr2O7",g),this.consume("H2O2",g),this.components.CrO5Blue=(this.components.CrO5Blue||0)+g*1.8,this.bubbleRate=Math.max(this.bubbleRate,.5),t("JEE Chromium Test: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → CrO₅ (Deep Butterfly Blue)!","rxn","cr_butterfly")}if(this.has("KMnO4",1.5)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.chameleonTimer=7.5,this.consume("KMnO4",this.components.KMnO4*.5),this.components.ChameleonState=10,t("Chemical Chameleon: MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)!","rxn","chameleon_master")),this.has("KMnO4",1)&&this.has("FeSO4",3)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.35);this.consume("KMnO4",g),this.consume("FeSO4",g*2.5),this.components.H2O=(this.components.H2O||0)+g*2.2,t("Permanganate Redox: MnO₄⁻ reduced by Fe²⁺ → Mn²⁺ (Colorless!)")}if(this.has("Iodine",1)&&this.has("Na2S2O3",2)){const g=Math.min(this.components.Iodine,this.components.Na2S2O3*.6);this.consume("Iodine",g),this.consume("Na2S2O3",g*1.5),this.components.H2O=(this.components.H2O||0)+g*2,t("Redox Titration: I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻ (Bleached colorless!)")}if(this.has("K2Cr2O7",2)&&this.has("KI",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.KI)*.7;this.consume("K2Cr2O7",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.5,t("Redox: Cr₂O₇²⁻ oxidized I⁻ → Brown I₂ (Add Starch for blue-black!)")}if(this.has("H2O2",2)&&this.has("KI",2)&&this.has("Na2S2O3",1)&&this.has("Starch",.4)&&this.hasAny(n,1)&&this.iodineClockTimer<=0&&!this.has("Iodine",1)&&(this.iodineClockTimer=3.2,t("Iodine Clock Initiated: Thiosulfate buffering I₃⁻... wait 3s for sudden snap!")),(this.solidGrams.CuTurnings||0)>.15&&this.has("AgNO3",3)){const g=Math.min(this.components.AgNO3,14);this.consume("AgNO3",g*.75),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-.5),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuSO4=(this.components.CuSO4||0)+g*.7,this.addPrecipitate("Silver Metal Crystals","Ag(s)",14870768,g*.16),t("Displacement: Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag↓ (Silver Tree!)")}if(this.hasAny(["Acetone","Ethanol"],2)&&this.has("Iodine",2)&&this.has("NaOH",2)){const g=this.has("Acetone",2)?"Acetone":"Ethanol",y=Math.min(this.components[g],this.components.Iodine)*.7;this.consume(g,y),this.consume("Iodine",y),this.consume("NaOH",y*.5),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iodoform","CHI₃",16707722,y*.14),t("Iodoform Test Positive: Pale yellow CHI₃↓ crystals!")}if(this.has("Phenol",2)&&this.has("BromineWater",2)){const g=Math.min(this.components.Phenol,this.components.BromineWater)*.75;this.consume("Phenol",g),this.consume("BromineWater",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("2,4,6-Tribromophenol","C₆H₂Br₃OH",16317180,g*.15),t("Phenol + Bromine Water: Decolorized → White 2,4,6-Tribromophenol↓!")}if(this.has("Ethanol",2)&&this.has("K2Cr2O7",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.Ethanol,this.components.K2Cr2O7)*.75;this.consume("Ethanol",g),this.consume("K2Cr2O7",g),this.components.Cr3Green=(this.components.Cr3Green||0)+g*1.8,this.temperature=Math.min(82,this.temperature+14),t("Alcohol Oxidation: Cr₂O₇²⁻ (Orange) → Cr³⁺ (Emerald Green)")}if(this.has("Tollens",2)&&this.has("Glucose",2)&&this.temperature>=42){const g=Math.min(this.components.Tollens,this.components.Glucose)*.7;this.consume("Tollens",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.silverMirror=Math.min(1,this.silverMirror+.85),this.addPrecipitate("Metallic Silver","Ag(s)",13751771,g*.14),t("Tollens Silver Mirror: [Ag(NH₃)₂]⁺ reduced → Reflective Ag(s) Mirror!","rxn","silver_mirror")}if(this.has("FehlingA",2)&&this.has("Glucose",2)&&this.temperature>=45){const g=Math.min(this.components.FehlingA,this.components.Glucose)*.75;this.consume("FehlingA",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Copper(I) Oxide","Cu₂O",12730636,g*.15),t("Fehling Test Positive: Brick-red Cu₂O↓ precipitate formed!")}if(this.has("KMnO4",1)&&this.has("H2C2O4",2)&&this.hasAny(["H2SO4","HCl"],1.5)&&this.temperature>=48){const g=Math.min(this.components.KMnO4,this.components.H2C2O4*.5);this.consume("KMnO4",g),this.consume("H2C2O4",g*1.6),this.components.H2O=(this.components.H2O||0)+g*2,this.bubbleRate=.7,t("JEE Redox Titration: MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ (Colorless) + CO₂↑!")}if((this.solidGrams.CuTurnings||0)>.2&&this.has("HNO3",4)){const g=Math.min(this.components.HNO3,14);this.consume("HNO3",g*.45),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-g*.08),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuNO3=(this.components.CuNO3||0)+g*.65,this.temperature=Math.min(92,this.temperature+18),this.bubbleRate=.92,this.fumeRate=1,this.fumeColor=11817737,this.emitVfx("smoke",11817737,14),t("Redox: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂↑ (Dense brown NO₂ — Fume Hood!)","warn")}const v=this.hasAny(["HCl","H2SO4"],3),m=(this.solidGrams.MgRibbon||0)>.2?"MgRibbon":(this.solidGrams.ZnGranules||0)>.2?"ZnGranules":null;if(m&&v){const g=Math.min(this.components[v],14);this.consume(v,g*.4),this.solidGrams[m]=Math.max(0,this.solidGrams[m]-g*.09),this.solidGrams[m]<.05&&(delete this.solidGrams[m],delete this.components[m]),this.components.H2O=(this.components.H2O||0)+g*.45,this.temperature=Math.min(94,this.temperature+(m==="MgRibbon"?28:14)),this.bubbleRate=1,this.steamRate=.5,t(`${m==="MgRibbon"?"Mg":"Zn"} + Acid → H₂(g)↑ + Heat`)}(this.solidGrams.AlPowder||0)>.2&&this.hasAny(["NaOH","KOH"],4)&&(this.solidGrams.AlPowder=Math.max(0,this.solidGrams.AlPowder-1.2),this.solidGrams.AlPowder<.05&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder),this.temperature=Math.min(95,this.temperature+26),this.bubbleRate=1,this.steamRate=.7,t("Amphoteric Al: 2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂(g)↑")),(this.solidGrams.AlPowder||0)>.15&&(this.solidGrams.IodineSolid||0)>.15&&this.has("H2O",1)&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.IodineSolid,delete this.components.IodineSolid,this.temperature=101,this.steamRate=1,this.fumeRate=1,this.fumeColor=9647082,this.flashTimer=4.2,this.flashColor=15235577,this.emitVfx("explosion",16498468,1),this.emitVfx("vaporPlume",9647082,1),t("EXOTHERMIC VAPOR: 2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Violet I₂ Plume & Sparks!","warn","energetic_blast"));const p=this.totalVolumeMl>6&&!this.has("Ethanol",this.totalVolumeMl*.75);if((this.solidGrams.LiMetal||0)>.1&&p&&(delete this.solidGrams.LiMetal,delete this.components.LiMetal,this.components.NaOH=(this.components.NaOH||0)+14,this.temperature=Math.min(92,this.temperature+28),this.bubbleRate=.95,this.steamRate=.75,this.flashTimer=2.6,this.flashColor=16007006,this.emitVfx("explosion",16007006,1),t("ALKALI SERIES: 2 Li + 2 H₂O → 2 LiOH + H₂↑ (Crimson Fizz!)","warn","energetic_blast")),(this.solidGrams.NaMetal||0)>.1&&p){const g=this.solidGrams.NaMetal;delete this.solidGrams.NaMetal,delete this.components.NaMetal,this.components.NaOH=(this.components.NaOH||0)+g*12,this.temperature=Math.min(99,this.temperature+46),this.bubbleRate=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=16317180,this.flashTimer=3.8,this.flashColor=16498468,this.emitVfx("explosion",16498468,1),g>=2.2&&this.totalVolumeMl<28&&this.queueDetonation("Large Sodium charge in small vessel caused hydrogen overpressure!",.8),t("EXOTHERMIC BURST: 2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Sparks!","warn","energetic_blast")}if((this.solidGrams.KMetal||0)>.1&&p){const g=this.solidGrams.KMetal;delete this.solidGrams.KMetal,delete this.components.KMetal,this.components.KOH=(this.components.KOH||0)+22,this.temperature=101.5,this.bubbleRate=1,this.steamRate=1,this.fumeRate=1,this.fumeColor=15324671,this.flashTimer=4.4,this.flashColor=14239471,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),g>=1.8&&this.totalVolumeMl<28&&this.queueDetonation("Large Potassium charge in small vessel ignited H₂ detonation!",.75),t("ALKALI IGNITION: 2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Fireball!","warn","energetic_blast")}if((this.solidGrams.CaC2||0)>.15&&this.has("H2O",3)&&(delete this.solidGrams.CaC2,delete this.components.CaC2,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(94,this.temperature+30),this.bubbleRate=1,this.steamRate=.75,this.emitVfx("explosion",16498468,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",15857145,1.2),t("Acetylene Generation: CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂!","warn","energetic_blast")),(this.solidGrams.KMnO4Solid||0)>.2&&this.has("Glycerin",3)&&(delete this.solidGrams.KMnO4Solid,delete this.components.KMnO4Solid,this.consume("Glycerin",6),this.temperature=101,this.steamRate=1,this.fumeRate=.95,this.fumeColor=15984895,this.flashTimer=4.8,this.flashColor=16096779,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Manganese(III) Oxide","Mn₂O₃",3359061,1.4),t("HYPERGOLIC IGNITION: KMnO₄(s) + Glycerol → Flame & Steam!","warn","energetic_blast")),(this.solidGrams.CaMetal||0)>.1&&p&&(delete this.solidGrams.CaMetal,delete this.components.CaMetal,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(84,this.temperature+22),this.bubbleRate=1,this.steamRate=.55,this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",16317180,1.1),t("ALKALINE EARTH: Ca(s) + 2 H₂O → Ca(OH)₂↓ + H₂(g)↑")),this.has("Luminol",1.5)&&this.has("H2O2",2)&&this.hasAny(["CuSO4","CuCl2","FeCl3","K4FeCN6"],.8)&&!this.has("LuminolGlow",8)&&(this.consume("Luminol",4),this.consume("H2O2",3),this.flashTimer=6.5,this.flashColor=3718648,this.components.LuminolGlow=(this.components.LuminolGlow||0)+18,this.bubbleRate=Math.max(this.bubbleRate,.35),this.emitVfx("luminol",3718648,1),t("CHEMILUMINESCENCE: Luminol + H₂O₂ → 425 nm Electric Blue Glow!","rxn","energetic_blast")),this.has("KMnO4",1)&&this.has("FeSO4",2)&&this.hasAny(["H2SO4","HCl"],1)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.4);this.consume("KMnO4",g),this.consume("FeSO4",g*2.2),this.components.H2O=(this.components.H2O||0)+g*2,this.temperature=Math.min(58,this.temperature+5),t("Permanganometry Redox: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺")}if((this.solidGrams.Sucrose||0)>.2&&this.has("H2SO4",3)&&(delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.consume("H2SO4",6),this.temperature=99,this.foamLevel=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=2565930,this.emitVfx("foamColumn",1579035,1),this.addPrecipitate("Carbon Foam Column","C(s)",592139,3.2),t("CARBON SERPENT: C₁₂H₂₂O₁₁ + H₂SO₄ → 12 C(s) Foam + Steam!","warn","energetic_blast")),!this.completedReactions.has("ag_tree")&&this.has("AgNO3",2)&&(this.solidGrams.CuTurnings||0)>.1&&(this.completedReactions.add("ag_tree"),this.consume("AgNO3",Math.min(this.components.AgNO3,10)),this.components.CuSO4=(this.components.CuSO4||0)+12,this.flashTimer=2.6,this.flashColor=9684477,this.silverMirror=Math.max(this.silverMirror,.55),this.addPrecipitate("Silver Needles","Ag(s)",14212838,1.8),this.emitVfx("crystals",14870768,14),t("SILVER TREE: 2 AgNO₃ + Cu → Cu(NO₃)₂(Blue) + 2 Ag↓ Metallic Crystals!")),!this.completedReactions.has("kmno4_erase")&&this.has("KMnO4",1)&&this.has("H2O2",2)&&this.hasAny(["H2SO4","HCl"],1)){this.completedReactions.add("kmno4_erase");const g=this.components.KMnO4;this.consume("KMnO4",g),this.consume("H2O2",Math.min(this.components.H2O2,6)),this.components.H2O=(this.components.H2O||0)+g*1.4,this.bubbleRate=1,this.steamRate=.45,this.flashTimer=2,this.flashColor=15235577,this.emitVfx("vaporPlume",15857145,1),t("MAGIC ERASER: 2 KMnO₄ + 5 H₂O₂ + 3 H₂SO₄ → Colorless Mn²⁺ + 5 O₂↑!")}if(!this.completedReactions.has("cu_al_emerald")&&this.hasAny(["CuSO4","CuCl2"],2)&&this.has("HCl",2)&&(this.solidGrams.AlPowder||0)>.1&&(this.completedReactions.add("cu_al_emerald"),delete this.solidGrams.AlPowder,delete this.components.AlPowder,this.components.CuCl2=(this.components.CuCl2||0)+14,this.temperature=Math.min(82,this.temperature+26),this.bubbleRate=.95,this.steamRate=.65,this.flashTimer=3.2,this.flashColor=1096065,this.addPrecipitate("Spongy Copper","Cu(s)",11817737,1.5),this.emitVfx("coloredFire",1096065,1),t("EMERALD COMPLEX: 2 Al + 3 CuCl₂ → 2 AlCl₃ + 3 Cu↓ (Emerald Glow + H₂↑)!")),!this.completedReactions.has("ni_nh3_complex")&&this.has("NiSO4",2)&&this.has("NH3",2)&&(this.completedReactions.add("ni_nh3_complex"),this.consume("NiSO4",Math.min(this.components.NiSO4,8)),this.components.CuSO4=(this.components.CuSO4||0)+10,this.flashTimer=2.4,this.flashColor=6514417,this.emitVfx("plasma",8490232,8),t("COORDINATION SHIFT: Ni²⁺(Green) + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Royal Blue-Violet)!")),!this.completedReactions.has("co_eq_blue")&&this.has("CoCl2",2)&&this.has("HCl",2)&&(this.completedReactions.add("co_eq_blue"),this.consume("HCl",Math.min(this.components.HCl,5)),this.flashTimer=3,this.flashColor=2450411,this.emitVfx("plasma",3900150,8),t("LE CHATELIER: [Co(H₂O)₆]²⁺(Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻(Electric Blue) + 6 H₂O!")),!this.completedReactions.has("cro5_flash")&&this.has("K2Cr2O7",1.5)&&this.has("H2O2",2)&&this.hasAny(["H2SO4","HCl"],1)&&(this.completedReactions.add("cro5_flash"),this.consume("K2Cr2O7",Math.min(this.components.K2Cr2O7,6)),this.consume("H2O2",Math.min(this.components.H2O2,6)),this.components.NiSO4=(this.components.NiSO4||0)+12,this.bubbleRate=.85,this.flashTimer=3.8,this.flashColor=1920728,this.emitVfx("plasma",2450411,10),this.emitVfx("vaporPlume",11006928,1),t("CHROMIUM PEROXIDE: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅(Royal Blue!) → Cr³⁺(Emerald)!")),!this.completedReactions.has("cu_ferro")&&this.hasAny(["CuSO4","CuCl2"],1.5)&&this.has("K4FeCN6",1.5)&&(this.completedReactions.add("cu_ferro"),this.addPrecipitate("Copper Ferrocyanide","Cu₂[Fe(CN)₆]",6040854,1.8),t("Cu²⁺ CONFIRMED: 2 Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]↓ (Chocolate Brown!)")),!this.completedReactions.has("zn_oh")&&this.has("ZnSO4",2)&&this.has("NaOH",2)&&(this.completedReactions.add("zn_oh"),(this.components.NaOH||0)>(this.components.ZnSO4||0)*1.4?t("Zn²⁺ AMPHOTERIC: Excess NaOH dissolves Zn(OH)₂↓ → [Zn(OH)₄]²⁻ (Clear)!"):(this.addPrecipitate("Zinc Hydroxide","Zn(OH)₂",14212838,1.4),t("Zn²⁺ TEST: ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White; soluble in excess NaOH!)"))),!this.completedReactions.has("al_oh")&&this.has("AlCl3",1.5)&&this.has("NH3",1.5)&&(this.completedReactions.add("al_oh"),this.addPrecipitate("Aluminum Hydroxide","Al(OH)₃",14476267,1.6),t("Gr III Al³⁺ CONFIRMED: AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White!)")),!this.completedReactions.has("mn_s")&&this.has("MnSO4",1.5)&&this.has("Na2S",1.5)&&(this.completedReactions.add("mn_s"),this.addPrecipitate("Manganese Sulfide","MnS",16361684,1.5),t("Gr IV Mn²⁺ CONFIRMED: Mn²⁺ + S²⁻ → MnS↓ (Buff-Pink Precipitate!)")),!this.completedReactions.has("ni_oh")&&this.has("NiSO4",1.5)&&this.has("NaOH",1.5)&&(this.completedReactions.add("ni_oh"),this.addPrecipitate("Nickel(II) Hydroxide","Ni(OH)₂",4906624,1.5),t("Gr IV Ni²⁺ TEST: Ni²⁺ + 2 OH⁻ → Ni(OH)₂↓ (Apple-Green Precipitate!)")),!this.completedReactions.has("co_scn")&&this.has("CoCl2",1.5)&&this.has("KSCN",1.5)&&(this.completedReactions.add("co_scn"),this.flashTimer=2.6,this.flashColor=2450411,this.emitVfx("plasma",3900150,7),t("Co²⁺ CONFIRMED: Co²⁺ + 4 SCN⁻ → [Co(SCN)₄]²⁻ (Intense Blue Complex!)")),!this.completedReactions.has("co3_lime")&&this.hasAny(["Na2CO3","NaHCO3"],1.5)&&this.has("CaOH2",1.5)&&(this.completedReactions.add("co3_lime"),this.addPrecipitate("Calcium Carbonate","CaCO₃",14212838,1.7),t("CO₃²⁻ CONFIRMED: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White Limewater!)")),!this.completedReactions.has("s_pbs")&&this.has("Na2S",1.5)&&this.has("PbNO3",1.5)&&(this.completedReactions.add("s_pbs"),this.addPrecipitate("Lead(II) Sulfide","PbS",988970,1.8),t("S²⁻ CONFIRMED: Pb²⁺ + S²⁻ → PbS↓ (Jet-Black Precipitate!)")),!this.completedReactions.has("br_ag")&&this.has("KBr",1.5)&&this.has("AgNO3",1.5)&&(this.completedReactions.add("br_ag"),this.addPrecipitate("Silver Bromide","AgBr",16707722,1.6),t("Br⁻ CONFIRMED: Ag⁺ + Br⁻ → AgBr↓ (Pale Yellow, sparingly sol. in NH₃!)")),!this.completedReactions.has("acetate_fe")&&this.has("CH3COOH",1.5)&&this.has("FeCl3",1.5)&&(this.completedReactions.add("acetate_fe"),this.flashTimer=2.4,this.flashColor=10033947,t("CH₃COO⁻ CONFIRMED: 3 CH₃COO⁻ + Fe³⁺ → Fe(CH₃COO)₃ (Wine-Red Complex!)")),!this.completedReactions.has("no2_starch")&&this.has("NaNO2",1.5)&&this.has("KI",1.5)&&this.has("Starch",.5)&&this.hasAny(["HCl","H2SO4"],1)&&(this.completedReactions.add("no2_starch"),this.flashTimer=2.8,this.flashColor=1981066,this.emitVfx("plasma",3900150,8),t("NO₂⁻ CONFIRMED: 2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ (Deep Blue w/ Starch!)")),!this.completedReactions.has("cro4_yellow")&&this.has("K2CrO4",1.5)&&this.hasAny(["BaCl2","PbNO3"],1.5)){this.completedReactions.add("cro4_yellow");const g=this.has("PbNO3",1.5)?"PbCrO₄":"BaCrO₄";this.addPrecipitate(g==="PbCrO₄"?"Lead Chromate":"Barium Chromate",g,16436245,1.8),this.emitVfx("precipitateCloud",16436245,16),t(`${g==="PbCrO₄"?"Pb²⁺":"Ba²⁺"} CONFIRMED: Bright Canary Yellow ${g}↓!`)}const S=(g,y,T)=>{!this.completedReactions.has(g)&&y&&(this.completedReactions.add(g),T())};if(S("cu_carbonate",this.has("CuSO4",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Basic Copper Carbonate","Cu₂(OH)₂CO₃",3003583,1.7),this.bubbleRate=Math.max(this.bubbleRate,.35),this.emitVfx("precipitateCloud",3003583,16),this.emitVfx("gasEffervescence",3003583,10),this.lastEquation="2 CuSO₄ + 2 Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ (Malachite) + CO₂↑",t("Malachite Basic Copper Carbonate↓ (Turquoise) + CO₂↑!")}),S("fe2_naoh",this.has("FeSO4",1.5)&&this.hasAny(["NaOH","KOH"],1.5),()=>{this.addPrecipitate("Iron(II) Hydroxide","Fe(OH)₂",5078031,1.6),this.emitVfx("precipitateCloud",6660877,16),this.lastEquation="FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green) + Na₂SO₄",t("Fe²⁺ CONFIRMED: Dirty-Green Fe(OH)₂↓ (air-oxidizes to brown Fe(OH)₃)!")}),S("fe3_naoh",this.has("FeCl3",1.5)&&this.hasAny(["NaOH","KOH","NH3"],1.5),()=>{this.addPrecipitate("Iron(III) Hydroxide","Fe(OH)₃",10105874,1.8),this.emitVfx("precipitateCloud",11817737,18),this.lastEquation="FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Reddish-Brown) + 3 NaCl",t("Fe³⁺ Group III: Reddish-Brown Gelatinous Fe(OH)₃↓!")}),S("ca_co3_ppt",this.has("CaCl2",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Calcium Carbonate","CaCO₃",16317180,1.7),this.emitVfx("precipitateCloud",16317180,16),this.lastEquation="CaCl₂ + Na₂CO₃ → CaCO₃↓ (White Chalk) + 2 NaCl",t("Ca²⁺ Group V: White Chalky CaCO₃↓ Precipitate!")}),S("ba_co3_ppt",this.has("BaCl2",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Barium Carbonate","BaCO₃",15857145,1.8),this.emitVfx("precipitateCloud",14870768,16),this.lastEquation="BaCl₂ + Na₂CO₃ → BaCO₃↓ (White) + 2 NaCl",t("Ba²⁺ Group V: Dense White BaCO₃↓ (soluble in CH₃COOH)!")}),S("sr_so4_ppt",this.has("SrCl2",1.5)&&this.hasAny(["H2SO4","CuSO4","FeSO4","ZnSO4"],1.5),()=>{this.addPrecipitate("Strontium Sulfate","SrSO₄",16317180,1.6),this.emitVfx("precipitateCloud",15857145,14),this.lastEquation="Sr²⁺ + SO₄²⁻ → SrSO₄↓ (White, Ksp = 3.4×10⁻⁷)",t("Sr²⁺ Group V: Fine White SrSO₄↓ Precipitate!")}),S("sr_co3_ppt",this.has("SrCl2",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Strontium Carbonate","SrCO₃",16317180,1.6),this.emitVfx("precipitateCloud",16317180,14),this.lastEquation="SrCl₂ + Na₂CO₃ → SrCO₃↓ (White) + 2 NaCl",t("Sr²⁺ CONFIRMED: White SrCO₃↓ Precipitate!")}),S("co_oh_blue",this.has("CoCl2",1.5)&&this.hasAny(["NaOH","KOH"],1.5),()=>{this.addPrecipitate("Cobalt(II) Hydroxide","Co(OH)₂",2450411,1.6),this.emitVfx("precipitateCloud",3900150,16),this.lastEquation="CoCl₂ + 2 NaOH → Co(OH)₂↓ (Blue → Rose Pink on warm)",t("Co²⁺: Sky-Blue Basic Cobalt Hydroxide Co(OH)₂↓!")}),S("co_s_black",this.has("CoCl2",1.5)&&this.has("Na2S",1.5),()=>{this.addPrecipitate("Cobalt Sulfide","CoS",988970,1.7),this.emitVfx("precipitateCloud",1976635,14),this.lastEquation="CoCl₂ + Na₂S → CoS↓ (Black, Group IV) + 2 NaCl",t("Co²⁺ Group IV: Black CoS↓ Precipitate!")}),S("ni_s_black",this.has("NiSO4",1.5)&&this.has("Na2S",1.5),()=>{this.addPrecipitate("Nickel Sulfide","NiS",592139,1.7),this.emitVfx("precipitateCloud",1579035,14),this.lastEquation="NiSO₄ + Na₂S → NiS↓ (Black, Group IV) + Na₂SO₄",t("Ni²⁺ Group IV: Black NiS↓ Precipitate!")}),S("zn_s_white",this.has("ZnSO4",1.5)&&this.has("Na2S",1.5),()=>{this.addPrecipitate("Zinc Sulfide","ZnS",16317180,1.7),this.emitVfx("precipitateCloud",16317180,16),this.lastEquation="ZnSO₄ + Na₂S → ZnS↓ (Dirty White, Group IV) + Na₂SO₄",t("Zn²⁺ Group IV: Classic White ZnS↓ Precipitate!")}),S("zn_ferro_white",this.has("ZnSO4",1.5)&&this.has("K4FeCN6",1.5),()=>{this.addPrecipitate("Zinc Ferrocyanide","Zn₂[Fe(CN)₆]",14742270,1.6),this.emitVfx("precipitateCloud",12248829,16),this.lastEquation="2 Zn²⁺ + [Fe(CN)₆]⁴⁻ → Zn₂[Fe(CN)₆]↓ (Bluish-White)",t("Zn²⁺ CONFIRMED: Bluish-White Zn₂[Fe(CN)₆]↓!")}),S("fe_s_black",this.hasAny(["FeSO4","FeCl3"],1.5)&&this.has("Na2S",1.5),()=>{this.addPrecipitate("Iron Sulfide","FeS",1579035,1.7),this.emitVfx("precipitateCloud",2565930,14),this.lastEquation="Fe²⁺ + S²⁻ → FeS↓ (Black, soluble in dil. HCl → H₂S↑)",t("FeS↓ Jet-Black Precipitate formed!")}),S("ag_s_black",this.has("AgNO3",1.5)&&this.has("Na2S",1.5),()=>{this.addPrecipitate("Silver Sulfide","Ag₂S",592139,1.8),this.emitVfx("precipitateCloud",1579035,14),this.lastEquation="2 AgNO₃ + Na₂S → Ag₂S↓ (Tarnish Black) + 2 NaNO₃",t("Silver Tarnish: Dense Black Ag₂S↓!")}),S("ag_oh_brown",this.has("AgNO3",1.5)&&this.hasAny(["NaOH","KOH"],1.5),()=>{this.addPrecipitate("Silver(I) Oxide","Ag₂O",7877903,1.6),this.emitVfx("precipitateCloud",9584654,14),this.lastEquation="2 AgNO₃ + 2 NaOH → Ag₂O↓ (Brown) + H₂O + 2 NaNO₃",t("Brown Ag₂O↓ Precipitate (dissolves in NH₄OH → Tollens!)")}),S("ag_co3_yellow",this.has("AgNO3",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Silver Carbonate","Ag₂CO₃",16707722,1.5),this.emitVfx("precipitateCloud",16638023,14),this.lastEquation="2 AgNO₃ + Na₂CO₃ → Ag₂CO₃↓ (Pale Yellow) + 2 NaNO₃",t("Pale Yellow Ag₂CO₃↓ Precipitate!")}),S("pb_co3_white",this.has("PbNO3",1.5)&&this.has("Na2CO3",1.5),()=>{this.addPrecipitate("Lead Carbonate","PbCO₃",16317180,1.8),this.emitVfx("precipitateCloud",15857145,16),this.lastEquation="Pb(NO₃)₂ + Na₂CO₃ → PbCO₃↓ (White Lead) + 2 NaNO₃",t("White Lead Carbonate (PbCO₃↓) precipitated!")}),S("pb_so4_white",this.has("PbNO3",1.5)&&this.hasAny(["H2SO4","CuSO4","ZnSO4"],1.5),()=>{this.addPrecipitate("Lead(II) Sulfate","PbSO₄",16317180,1.9),this.emitVfx("precipitateCloud",16777215,16),this.lastEquation="Pb²⁺ + SO₄²⁻ → PbSO₄↓ (Dense White, Lead-Acid Battery)",t("Pb²⁺ CONFIRMED: Dense White PbSO₄↓!")}),S("pb_cl2_white",this.has("PbNO3",1.5)&&this.hasAny(["HCl","NaCl"],1.5),()=>{this.addPrecipitate("Lead(II) Chloride","PbCl₂",16317180,1.7),this.emitVfx("crystalGrowth",16317180,14),this.lastEquation="Pb²⁺ + 2 Cl⁻ → PbCl₂↓ (White, Group I — sol. in hot H₂O)",t("Group I Pb²⁺: White PbCl₂↓ Needle Crystals!")}),S("ca_oxalate_white",this.has("CaCl2",1.5)&&this.has("H2C2O4",1.5),()=>{this.addPrecipitate("Calcium Oxalate","CaC₂O₄",16317180,1.6),this.emitVfx("crystalGrowth",14870768,14),this.lastEquation="Ca²⁺ + C₂O₄²⁻ → CaC₂O₄↓ (White, confirmatory Ca²⁺ test!)",t("Ca²⁺ CONFIRMED: White Calcium Oxalate CaC₂O₄↓!")}),S("cu_ki_iodometry",this.hasAny(["CuSO4","CuCl2"],1.5)&&this.has("KI",1.5),()=>{this.addPrecipitate("Copper(I) Iodide","CuI",16119284,1.6),this.components.Iodine=(this.components.Iodine||0)+6,this.emitVfx("colorWave",9584654,14),this.lastEquation="2 Cu²⁺ + 4 I⁻ → 2 CuI↓ (White) + I₂ (Brown Solution)",t("Iodometry: White CuI↓ + Liberated Brown I₂!")}),S("fe3_ki_redox",this.has("FeCl3",1.5)&&this.has("KI",1.5),()=>{this.components.Iodine=(this.components.Iodine||0)+8,this.emitVfx("colorWave",7877903,14),this.lastEquation="2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂ (Brown — Redox!)",t("Redox: Fe³⁺ oxidizes I⁻ → Brown I₂ (turns blue w/ Starch)!")}),S("iodine_thiosulfate",this.has("Iodine",1.5)&&this.has("Na2S2O3",1.5),()=>{this.consume("Iodine",Math.min(this.components.Iodine||0,14)),this.emitVfx("colorWave",14742270,14),this.lastEquation="I₂ (Brown) + 2 S₂O₃²⁻ → 2 I⁻ (Colorless) + S₄O₆²⁻",t("Iodometric Titration: Thiosulfate bleached brown I₂ colorless!")}),S("bromine_thiosulfate",this.has("BromineWater",1.5)&&this.has("Na2S2O3",1.5),()=>{this.consume("BromineWater",Math.min(this.components.BromineWater||0,12)),this.emitVfx("colorWave",15792639,12),this.lastEquation="Br₂ + S₂O₃²⁻ → 2 Br⁻ (Colorless) + SO₄²⁻",t("Bromine Water decolorized by Sodium Thiosulfate!")}),S("so3_dichromate",this.has("Na2SO3",1.5)&&this.has("K2Cr2O7",1.5)&&this.hasAny(["H2SO4","HCl"],1),()=>{this.flashTimer=2.6,this.flashColor=1483594,this.emitVfx("colorWave",1483594,16),this.lastEquation="Cr₂O₇²⁻ (Orange) + 3 SO₃²⁻ + 8 H⁺ → 2 Cr³⁺ (Green) + 3 SO₄²⁻ + 4 H₂O",t("SO₃²⁻ CONFIRMED: Orange Dichromate turned Emerald Green Cr³⁺!")}),S("eth_dichromate_breath",this.has("Ethanol",2)&&this.has("K2Cr2O7",1.5)&&this.has("H2SO4",1.5),()=>{this.temperature=Math.min(95,this.temperature+14),this.flashTimer=2.8,this.flashColor=366185,this.emitVfx("colorWave",1096065,16),this.lastEquation="3 C₂H₅OH + 2 Cr₂O₇²⁻ + 16 H⁺ → 3 CH₃COOH + 4 Cr³⁺ (Green)",t("Breathalyzer Chemistry: Ethanol turns orange Cr₂O₇²⁻ Green!")}),S("so3_ba_ppt",this.has("Na2SO3",1.5)&&this.has("BaCl2",1.5),()=>{this.addPrecipitate("Barium Sulfite","BaSO₃",16317180,1.5),this.emitVfx("precipitateCloud",15857145,14),this.lastEquation="Ba²⁺ + SO₃²⁻ → BaSO₃↓ (White, dissolves in dil. HCl!)",t("SO₃²⁻ Test: White BaSO₃↓ (distinguishes from acid-insoluble BaSO₄)!")}),S("na2s2o3_acid_clock",this.has("Na2S2O3",2)&&this.hasAny(["HCl","H2SO4"],1.5),()=>{this.addPrecipitate("Colloidal Sulfur","S(s)",16707722,1.4),this.bubbleRate=Math.max(this.bubbleRate,.35),this.emitVfx("precipitateCloud",16638023,16),this.lastEquation="S₂O₃²⁻ + 2 H⁺ → S↓ (Milky Yellow) + SO₂↑ + H₂O",t("Disappearing Cross Kinetics: Colloidal Sulfur S↓ clouds vessel!")}),S("fe3_oxalate_yellow",this.has("FeCl3",1.5)&&this.has("H2C2O4",2)&&!this.has("KSCN",.5),()=>{this.flashTimer=2,this.flashColor=10741301,this.emitVfx("colorWave",8702998,12),this.lastEquation="Fe³⁺ + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Chartreuse-Green Complex)",t("Ferrioxalate Complex [Fe(C₂O₄)₃]³⁻ formed (light-sensitive blueprint ink)!")}),S("nh4oh_hcl_white_fume",this.has("NH3",1.5)&&this.has("HCl",1.5),()=>{this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("smokeCascade",16317180,24),this.lastEquation="NH₃(g) + HCl(g) → NH₄Cl(s) (Dense White Aerosol)",t("Classic Ammonium Chloride White Smoke Ring NH₄Cl(s)!")}),S("hno3_cu_brown_gas",this.has("HNO3",2)&&(this.solidGrams.CuTurnings||0)>.1,()=>{this.temperature=Math.min(95,this.temperature+18),this.bubbleRate=.85,this.fumeRate=.9,this.fumeColor=9584654,this.emitVfx("gasEffervescence",11817737,22),this.lastEquation="Cu + 4 HNO₃ → Cu(NO₃)₂(Blue-Green) + 2 NO₂↑(Brown) + 2 H₂O",t("Toxic Brown NO₂↑ Fumes from Cu + conc. HNO₃! Run in Fume Hood!","warn")}),S("ca_h2o_fizz",(this.solidGrams.CaMetal||0)>.1&&this.has("H2O",2),()=>{this.temperature=Math.min(82,this.temperature+16),this.bubbleRate=.9,this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",16317180,1.5),this.emitVfx("gasEffervescence",14742270,22),this.lastEquation="Ca(s) + 2 H₂O → Ca(OH)₂↓ (Milky) + H₂(g)↑",t("Calcium + Water: Brisk H₂↑ Bubbles & Milky Ca(OH)₂↓!")}),S("li_h2o_crimson",(this.solidGrams.LiMetal||0)>.1&&this.has("H2O",2),()=>{this.temperature=Math.min(88,this.temperature+22),this.bubbleRate=.95,this.flashTimer=2.6,this.flashColor=16007006,this.emitVfx("gasEffervescence",16622767,22),this.emitVfx("atomicFlame",16007006,14),this.lastEquation="2 Li(s) + 2 H₂O → 2 LiOH + H₂↑ + Crimson Emission",t("Lithium + Water: Vigorous H₂↑ & Crimson Flame Glow!")}),S("golden_shower_pb_i",this.has("PbNO3",2)&&this.has("KI",2),()=>{this.addPrecipitate("Lead(II) Iodide Hexagonal Plates","PbI₂",16436245,2.2),this.emitVfx("crystalGrowth",16638023,26),this.lastEquation="Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmering Golden Rain!)",t("✨ GOLDEN RAIN: Shimmering Hexagonal PbI₂ Crystals!","rxn","golden_rain")}),S("silver_christmas_tree",this.has("AgNO3",2)&&(this.solidGrams.CuTurnings||0)>.1,()=>{this.silverMirror=Math.max(this.silverMirror,.55),this.emitVfx("metalPlate",14870768,22),this.emitVfx("colorWave",165063,12),this.lastEquation="Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓ (Dendrites)",t("✨ SILVER TREE: Metallic Ag Crystals plating onto Copper!","rxn")}),S("copper_garden_zn",this.has("CuSO4",2)&&(this.solidGrams.ZnGranules||0)>.1,()=>{this.addPrecipitate("Spongy Copper Metal","Cu(s)",12730636,1.8),this.temperature=Math.min(82,this.temperature+12),this.emitVfx("metalPlate",14251845,20),this.lastEquation="Zn(s) + CuSO₄(Blue) → ZnSO₄(Clear) + Cu(s)↓ (Red-Brown)",t("✨ DISPLACEMENT GARDEN: Copper plating on Zinc granules!","rxn")}),S("rainbow_ph_acid",this.has("UniversalInd",.4)&&this.hasAny(["HCl","H2SO4","CH3COOH"],1.5),()=>{this.emitVfx("colorWave",15680580,18),this.lastEquation="H⁺ + Universal Indicator → Crimson-Red (pH < 3)",t("🌈 RAINBOW pH: Shifted to Vivid Acid Crimson!","rxn")}),S("rainbow_ph_base",this.has("UniversalInd",.4)&&this.hasAny(["NaOH","KOH","NH3"],1.5),()=>{this.emitVfx("colorWave",3900150,18),this.lastEquation="OH⁻ + Universal Indicator → Deep Indigo-Blue (pH > 11)",t("🌈 RAINBOW pH: Shifted to Deep Alkaline Indigo!","rxn")}),S("crimson_sr_flame_mix",this.has("SrCl2",1.5)&&this.has("Ethanol",2),()=>{this.flashTimer=3.2,this.flashColor=15680580,this.emitVfx("atomicFlame",15680580,18),this.lastEquation="Sr²⁺ (650–680 nm) → Brilliant Crimson Fire",t("🔥 CRIMSON FIRE PREP: Heat for Scarlet Strontium Emission!","rxn")}),S("emerald_cu_flame_mix",this.hasAny(["CuCl2","CuSO4"],1.5)&&this.has("Ethanol",2),()=>{this.flashTimer=3.2,this.flashColor=1096065,this.emitVfx("atomicFlame",1096065,18),this.lastEquation="Cu²⁺ (510–530 nm) → Emerald-Green Fire",t("🔥 EMERALD FIRE PREP: Heat for Vivid Green Copper Flame!","rxn")}),S("lilac_k_flame_mix",this.hasAny(["KI","KBr","KClO3"],1.5)&&this.has("Ethanol",2),()=>{this.flashTimer=3.2,this.flashColor=12616956,this.emitVfx("atomicFlame",12616956,18),this.lastEquation="K⁺ (766 nm / 404 nm) → Royal Violet-Lilac Fire",t("🔥 LILAC FIRE PREP: Heat for Potassium Violet Emission!","rxn")}),S("golden_na_flame_mix",this.has("NaCl",1.5)&&this.has("Ethanol",2),()=>{this.flashTimer=3.2,this.flashColor=16498468,this.emitVfx("atomicFlame",16498468,18),this.lastEquation="Na⁺ D-line (589 nm) → Intense Golden-Yellow Fire",t("🔥 GOLDEN FIRE PREP: Classic Sodium D-Line Emission!","rxn")}),S("apple_green_ba_mix",this.has("BaCl2",1.5)&&this.has("Ethanol",2),()=>{this.flashTimer=3.2,this.flashColor=8702998,this.emitVfx("atomicFlame",8702998,18),this.lastEquation="Ba²⁺ (524 nm) → Apple-Green Pyrotechnic Flame",t("🔥 APPLE-GREEN FIRE PREP: Barium Pyrotechnic Emission!","rxn")}),S("magic_purple_blood_fade",this.has("KMnO4",1.5)&&this.has("Na2SO3",1.5),()=>{this.consume("KMnO4",Math.min(this.components.KMnO4||0,12)),this.emitVfx("colorWave",16317180,16),this.lastEquation="MnO₄⁻ (Purple) → Mn²⁺ (Crystal Clear Magic Trick)",t("✨ WATER-INTO-WINE REVERSE: Purple KMnO₄ vanished crystal clear!","rxn")}),S("cobalt_mood_ring",this.has("CoCl2",1.5)&&this.has("H2O",3)&&this.has("HCl",1.5),()=>{this.emitVfx("colorWave",2450411,16),this.lastEquation="[Co(H₂O)₆]²⁺ (Pink) ⇌ [CoCl₄]²⁻ (Electric Blue)",t("✨ LIQUID MOOD RING: Co(II) switched Pink ↔ Electric Blue!","rxn")}),S("carbon_dehydration_snake",(this.solidGrams.Sucrose||0)>.2&&this.has("H2SO4",3),()=>{this.temperature=Math.min(98,this.temperature+42),this.foamLevel=Math.max(this.foamLevel,.95),this.fumeRate=.85,this.fumeColor=13948120,this.addPrecipitate("Porous Carbon Tower","C(s)",592139,3),this.emitVfx("foamEruption",1579035,20),this.emitVfx("smokeCascade",14870768,14),this.lastEquation="C₁₂H₂₂O₁₁ —[conc. H₂SO₄]→ 12 C(s)↑ + 11 H₂O(g)↑",t("🐍 BLACK CARBON SERPENT: Expanding Carbon Tower rising!","rxn","carbon_snake")}),S("luminol_electric_glow",this.has("Luminol",1.5)&&this.has("H2O2",1.5)&&this.hasAny(["FeCl3","K4FeCN6","CuSO4"],.8),()=>{this.flashTimer=6.5,this.flashColor=3718648,this.emitVfx("chemilum",3718648,28),this.lastEquation="Luminol + H₂O₂ —[Fe³⁺/Cu²⁺]→ 3-APA* + hν (425 nm Blue Glow)",t("✨ FORENSIC LUMINOL: Cold Electric-Blue Chemiluminescence!","rxn","luminol_glow")}),S("dry_ice_cascade_demo",this.has("NaHCO3",1.5)&&this.has("CH3COOH",1.5)&&this.has("H2O",2),()=>{this.temperature=Math.max(10,this.temperature-6.5),this.bubbleRate=.92,this.emitVfx("gasEffervescence",16317180,22),this.emitVfx("smokeCascade",14870768,16),this.lastEquation="NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑ (ΔH > 0 Cool!)",t("❄️ ENDOTHERMIC FIZZ: Vessel cooled ΔT ≈ −6.5 °C with CO₂ cascade!","rxn")}),S("ferro_blood_vanish",this.has("FeCl3",1)&&this.has("KSCN",1)&&this.has("H2C2O4",1.5),()=>{this.emitVfx("colorWave",16708551,16),this.lastEquation="[Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)",t("✨ VANISHING BLOOD: Oxalate erased Blood-Red Fe(SCN)²⁺!","rxn")}),S("purple_iodine_vapor_burst",(this.solidGrams.AlPowder||0)>.1&&(this.solidGrams.IodineSolid||0)>.1&&this.has("H2O",.5),()=>{this.temperature=Math.min(98,this.temperature+45),this.fumeRate=1,this.fumeColor=8266446,this.flashTimer=4.2,this.flashColor=11032055,this.emitVfx("vaporPlume",9647082,24),this.emitVfx("sparkShower",15235577,18),this.lastEquation="2 Al + 3 I₂ —[H₂O cat.]→ 2 AlI₃ + Violet I₂(g) Plume!",t("💜 AL + I₂ VIOLET ERUPTION: Instant Purple Iodine Sublimation!","rxn","purple_vapor")}),S("chameleon_sugar_magic",this.has("KMnO4",1.5)&&this.has("NaOH",1.5)&&this.has("Glucose",1.5),()=>{this.chameleonTimer=14,this.emitVfx("colorWave",9647082,16),this.lastEquation="MnO₄⁻ (Violet) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",t("🦎 CHEMICAL CHAMELEON: Cycling Violet → Blue → Green → Gold!","rxn")}),S("violet_phenol_ink",this.has("Phenol",1.5)&&this.has("FeCl3",1.5),()=>{this.emitVfx("colorWave",7153881,16),this.lastEquation="6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Royal Violet Ink)",t("💜 INVISIBLE INK REVEAL: Deep Violet Phenol–Fe(III) Complex!","rxn")}),S("blue_chromium_butterfly",this.has("K2Cr2O7",1.5)&&this.has("H2SO4",1)&&this.has("H2O2",1.5),()=>{this.flashTimer=3.8,this.flashColor=1920728,this.bubbleRate=.72,this.emitVfx("chemilum",2450411,20),this.lastEquation="Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Electric Blue) + 5 H₂O",t("🦋 CHROMIUM BUTTERFLY: Vivid Electric-Blue CrO₅ Peroxide!","rxn")}),S("sparkling_mg_acid",(this.solidGrams.MgRibbon||0)>.1&&this.hasAny(["HCl","H2SO4"],1.5),()=>{this.temperature=Math.min(92,this.temperature+28),this.bubbleRate=1,this.emitVfx("gasEffervescence",16777215,26),this.emitVfx("sparkShower",16710083,10),this.lastEquation="Mg(s) + 2 H⁺ → Mg²⁺ + H₂(g)↑ + Heat (Fast!)",t("⚡ MAGNESIUM TURBO-FIZZ: Roaring H₂ Gas Evolution!","rxn")}),S("brown_ring_nitrate_show",this.has("FeSO4",1.5)&&this.has("H2SO4",1.5)&&this.hasAny(["PbNO3","AgNO3","HNO3"],1),()=>{this.emitVfx("brownRing",7877903,18),this.lastEquation="[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Interface)",t("💍 BROWN RING INTERFACE: Classic NO₃⁻ Junction Ring formed!","rxn","brown_ring")}),this.has("H2O2",4)&&(this.has("KI",1)||(this.solidGrams.MnO2||0)>.1)){const g=Math.min(this.components.H2O2,28);this.consume("H2O2",g*.78),this.components.H2O=(this.components.H2O||0)+g*.78,this.temperature=Math.min(98,this.temperature+38),this.bubbleRate=1,this.foamLevel=1,this.steamRate=.95,this.fumeColor=16317180,this.fumeRate=.75,this.emitVfx("foamColumn",16317180,1),t("Catalytic Oxygen Eruption: 2 H₂O₂ → 2 H₂O + O₂↑ + Foam Column!","rxn","energetic_blast")}this.has("Phenolphthalein",.5)&&this.pH>=8.2&&this.has("NaCl",2)&&t("Titration Endpoint Reached (pH > 8.2 — Phenolphthalein Magenta)!","rxn","titration_pro")}recomputeVisuals(){const e=this.totalVolumeMl;if(e<=.05){this.pH=7,this.color.setHex(13363703),this.opacity=.22;return}let t=0,n=0;for(const[h,d]of Object.entries(this.components)){const u=ct[h];if(!u)continue;const f=d/1e3*u.molarity;u.kind==="acid"&&(t+=f*(u.strength||1)),u.kind==="base"&&(n+=f*(u.strength||1))}const i=Math.max(.001,e/1e3),o=(t-n)/i;o>1e-6?this.pH=Math.max(.1,Math.min(6.9,-Math.log10(o))):o<-1e-6?this.pH=Math.min(13.9,Math.max(7.1,14+Math.log10(-o))):this.pH=7;const a=new Ne(0,0,0);let r=0,l=0;const c={CuNH3Complex:{color:1920728,opacity:.9},CuNO3:{color:366185,opacity:.8},PrussianComplex:{color:1516884,opacity:.95},FeSCNComplex:{color:10033947,opacity:.92},PhenolFeViolet:{color:7153881,opacity:.88},CoCl4Complex:{color:1981066,opacity:.84},NiNH3Complex:{color:4405450,opacity:.84},Cr3Green:{color:292951,opacity:.84},CrO5Blue:{color:1920728,opacity:.92},BrownRingComplex:{color:4528643,opacity:.94},LuminolGlow:{color:3718648,opacity:.92}};for(const[h,d]of Object.entries(this.components)){const u=ct[h],f=u||c[h];if(!f||u&&u.state==="solid")continue;const x=d*(f.opacity>.45?4:1),v=new Ne(f.color);a.r+=v.r*x,a.g+=v.g*x,a.b+=v.b*x,r+=x,l+=f.opacity*d}if(r>0&&(a.multiplyScalar(1/r),this.color.copy(a),this.opacity=Math.min(.95,Math.max(.22,l/e))),this.chameleonTimer>0&&(this.chameleonTimer>5?this.color.setHex(8266446):this.chameleonTimer>2.5?this.color.setHex(366185):this.color.setHex(11817737),this.opacity=.88),this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.blueBottleTimer>.4?(this.color.lerp(new Ne(1920728),.9),this.opacity=.88):(this.color.lerp(new Ne(15660799),.92),this.opacity=.24)),this.has("Starch",.5)&&this.has("Iodine",.5)&&(this.color.lerp(new Ne(1120322),.92),this.opacity=.94),this.has("Phenolphthalein",.5)&&this.pH>=8.2){const h=Math.min(1,(this.pH-8)/2.2);this.color.lerp(new Ne(14753140),.78*h+.16),this.opacity=Math.max(this.opacity,.74)}if(this.has("MethylOrange",.5)){const h=this.pH<3.2?15680580:this.pH<4.5?16347926:16436245;this.color.lerp(new Ne(h),.85),this.opacity=Math.max(this.opacity,.78)}if(this.has("UniversalInd",.5)){let h=1096065;this.pH<3?h=15680580:this.pH<5.5?h=16347926:this.pH<6.5?h=15381256:this.pH<7.8?h=1096065:this.pH<9.5?h=440020:this.pH<11.5?h=3900150:h=1920728,this.color.lerp(new Ne(h),.88),this.opacity=Math.max(this.opacity,.8)}if(this.precipitates.length>0&&!this.centrifuged){const h=this.precipitates[0],d=Math.max(0,1-h.settledRatio);d>.1&&(this.color.lerp(new Ne(h.color),.48*d),this.opacity=Math.min(.96,this.opacity+.35*d))}}getFlameColorHex(){var e,t;for(const n of Object.keys(this.components))if((e=ct[n])!=null&&e.flameColor)return ct[n].flameColor;for(const n of Object.keys(this.solidGrams))if((t=ct[n])!=null&&t.flameColor)return ct[n].flameColor;return null}step(e,t=0,n=0,i=null){if(this.stirSpeed=n,this.flashTimer>0&&(this.flashTimer=Math.max(0,this.flashTimer-e)),this.displayColor.lerp(this.color,Math.min(1,e*2.1)),this.chameleonTimer>0&&(this.chameleonTimer=Math.max(0,this.chameleonTimer-e),this.recomputeVisuals()),this.iodineClockTimer>0&&(this.iodineClockTimer-=e,this.iodineClockTimer<=0&&(this.iodineClockTimer=0,this.has("KI",1)&&this.has("Starch",.3)&&(delete this.components.Na2S2O3,this.components.Iodine=(this.components.Iodine||0)+12,this.emitVfx("plasma",3223169,20),this.lastEquation="H₂O₂ + 2 I⁻ + 2 H⁺ + Starch → I₃⁻–Starch (Instant Snap)",this.recomputeVisuals(),i&&i("IODINE CLOCK SNAP: Instant Blue-Black Starch Complex!","rxn",null,this.lastEquation)))),this.blueBottleTimer>0?(this.blueBottleTimer=Math.max(0,this.blueBottleTimer-e),n>80&&(this.blueBottleTimer=6),this.recomputeVisuals()):n>80&&this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&(this.blueBottleTimer=6,this.recomputeVisuals()),this.totalVolumeMl>.1||Object.keys(this.solidGrams).length>0){const o=Math.max(15,this.totalVolumeMl);if(t>0){const r=t/(o*4.18)*e*1.6;if(this.temperature=Math.min(102,this.temperature+r),this.temperature>42&&this.has("Tollens",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>45&&this.has("FehlingA",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>48&&this.has("KMnO4",1)&&this.has("H2C2O4",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),!this.completedReactions.has("fischer_ester")&&this.temperature>58&&this.has("Ethanol",2)&&this.has("CH3COOH",2)&&this.has("H2SO4",1)){this.completedReactions.add("fischer_ester");const l=Math.min(this.components.Ethanol,this.components.CH3COOH)*.6;this.consume("Ethanol",l),this.consume("CH3COOH",l),this.components.H2O=(this.components.H2O||0)+l*1.4,this.steamRate=Math.max(this.steamRate,.4),this.lastEquation="CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ (Sweet Fruity Ester) + H₂O",this.recomputeVisuals(),i&&i("Fischer Esterification: Sweet-smelling Ethyl Acetate synthesized!","rxn",null,this.lastEquation)}if(!this.completedReactions.has("alcohol_flame")&&this.temperature>62&&this.has("Ethanol",4)&&!this.has("CH3COOH",1)){this.completedReactions.add("alcohol_flame");const l=this.getFlameColorHex()||3718648;this.consume("Ethanol",Math.min(this.components.Ethanol,12)),this.flashTimer=5.4,this.flashColor=l,this.steamRate=.7,this.emitVfx("coloredFire",l,1);const c=l===2293657||l===3003583?"EMERALD COPPER":l===15680580||l===16007006?"CRIMSON STRONTIUM":"COBALT ALCOHOL";this.lastEquation=`C₂H₅OH + O₂ —[${c} ION]→ Colored Spectral Fire`,this.recomputeVisuals(),i&&i(`${c} FIRE TORCH: Ethanol ignites with spectral emission!`,"rxn","energetic_blast",this.lastEquation)}if(!this.completedReactions.has("cuoh2_dehyd")&&this.temperature>70&&this.precipitates.some(l=>l.formula==="Cu(OH)₂")){this.completedReactions.add("cuoh2_dehyd");const l=this.precipitates.find(c=>c.formula==="Cu(OH)₂");l.name="Copper(II) Oxide",l.formula="CuO",l.color=1120295,i&&i("Thermal Dehydration: Cu(OH)₂(Blue) —[Δ]→ CuO(Black) + H₂O","rxn",null)}this.temperature>56&&this.temperature<=80&&(this.solidGrams.Fe2O3&&this.solidGrams.AlPowder||this.solidGrams.NH4Cr2O7||this.solidGrams.KNO3Solid&&this.solidGrams.Charcoal)&&(this.steamRate=Math.max(this.steamRate,.32),Math.random()<e*3.5&&this.emitVfx("sparks",16347926,2)),this.temperature>80&&(this.solidGrams.Fe2O3||0)>.2&&(this.solidGrams.AlPowder||0)>.2&&(delete this.solidGrams.Fe2O3,delete this.components.Fe2O3,delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.flashTimer=5.4,this.flashColor=16777215,this.steamRate=1,this.fumeRate=1,this.fumeColor=16708551,this.emitVfx("thermite",16707722,1),this.addPrecipitate("Molten Iron Slag","Fe(l)",16347926,2.8),this.lastEquation="Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",this.recomputeVisuals(),i&&i("THERMITE IGNITION: Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower!","warn","thermite_forge",this.lastEquation)),this.temperature>72&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Charcoal||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Charcoal,delete this.components.Charcoal,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.6,this.flashColor=16498468,this.steamRate=1,this.fumeRate=1,this.fumeColor=15000807,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",13948120,1),this.addPrecipitate("Potassium Sulfide Ash","K₂S/K₂CO₃",2565930,1.9),this.lastEquation="2 KNO₃ + S + 3 C → K₂S + N₂↑ + 3 CO₂↑",this.queueDetonation("Black Powder rapid gas overpressure!",.85),this.recomputeVisuals(),i&&i("BLACK POWDER DEFLAGRATION: 2 KNO₃ + S + 3 C → Flash, Sparks & Smoke!","warn","energetic_blast",this.lastEquation)),this.temperature>74&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4,this.flashColor=16347926,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.emitVfx("explosion",16498468,1),this.addPrecipitate("Potassium Carbonate Ash","K₂CO₃",3359061,1.8),this.lastEquation="KNO₃ + Sucrose → N₂ + CO₂ + H₂O Dense Plume",this.recomputeVisuals(),i&&i("SMOKE PLUME: KNO₃ + Sucrose → Dense White N₂/CO₂/Steam Cloud!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.KClO3||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KClO3,delete this.components.KClO3,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4.4,this.flashColor=15235577,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Carbon Char","C(s)",1976635,2),this.lastEquation="8 KClO₃ + C₁₂H₂₂O₁₁ → 8 KCl + 12 CO₂↑ + Lilac Fire",this.recomputeVisuals(),i&&i("SCREAMING OXIDATION: 8 KClO₃ + Sucrose → Lilac Fire Plume!","warn","energetic_blast",this.lastEquation)),this.temperature>82&&(this.solidGrams.NH4Cr2O7||0)>.2&&(delete this.solidGrams.NH4Cr2O7,delete this.components.NH4Cr2O7,this.flashTimer=5.6,this.flashColor=16739072,this.steamRate=1,this.fumeRate=.95,this.fumeColor=11006928,this.emitVfx("volcano",16347926,1),this.addPrecipitate("Chromium(III) Oxide","Cr₂O₃",1409085,2.4),this.lastEquation="(NH₄)₂Cr₂O₇ → Cr₂O₃(s) + N₂↑ + 4 H₂O↑",this.recomputeVisuals(),i&&i("CHEMICAL VOLCANO: (NH₄)₂Cr₂O₇ → Cr₂O₃ (Green Ash) + Sparks!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.ZnGranules||0)>.2&&(this.solidGrams.Sulfur||0)>.2&&(delete this.solidGrams.ZnGranules,delete this.components.ZnGranules,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.8,this.flashColor=3462041,this.steamRate=1,this.fumeRate=1,this.fumeColor=14870768,this.emitVfx("coloredFire",3462041,1),this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Zinc Sulfide","ZnS",15857145,2.2),this.lastEquation="Zn(s) + S(s) —[Δ]→ ZnS(s) + Green-Blue Rocket Flash",this.recomputeVisuals(),i&&i("ROCKET PROPELLANT FLASH: Zn + S → ZnS + Emerald-Blue Flare!","warn","energetic_blast",this.lastEquation)),this.temperature>88&&(this.solidGrams.MgRibbon||0)>.2&&this.has("H2O",5)&&(delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.consume("H2O",Math.min(this.components.H2O,8)),this.flashTimer=4.2,this.flashColor=16777215,this.steamRate=1,this.bubbleRate=1,this.emitVfx("explosion",16777215,1),this.addPrecipitate("Magnesium Oxide","MgO",16317180,1.5),this.lastEquation="Mg(s) + H₂O(g) —[Δ]→ MgO(s) + H₂↑ + Brilliant White UV Flash",this.recomputeVisuals(),i&&i("STEAM IGNITION: Mg + H₂O(g) → MgO + H₂↑ + White Flare!","warn","energetic_blast",this.lastEquation))}else if(t<0){const r=t/(o*4.18)*e*1.8;this.temperature=Math.max(-2,this.temperature+r),this.precipitates.find(c=>c.formula==="PbI₂")&&this.temperature<35&&Math.random()<e*2.5&&this.emitVfx("crystals",16436245,8)}else this.temperature+=(this.ambientTemp-this.temperature)*.08*e;if(this.totalVolumeMl>1&&this.temperature>=96){const r=Math.min(1,(this.temperature-95)/5);this.bubbleRate=Math.max(this.bubbleRate,r),this.steamRate=Math.max(this.steamRate,r*.92)}else this.totalVolumeMl>1&&this.temperature>65?this.steamRate=Math.max(this.steamRate*.98,(this.temperature-65)/35*.35):this.steamRate=Math.max(0,this.steamRate-e*.25);const a=this.precipitates.find(r=>r.formula==="PbI₂");a&&this.temperature>72&&(a.settledRatio=Math.min(1,a.settledRatio+e*.16))}else this.temperature+=(this.ambientTemp-this.temperature)*.2*e,this.bubbleRate=0,this.steamRate=0;this.bubbleRate=Math.max(0,this.bubbleRate-e*.036),this.fumeRate=Math.max(0,this.fumeRate-e*.028),this.foamLevel=Math.max(0,this.foamLevel-e*.024);for(const o of this.precipitates)n>40?(o.settledRatio=Math.max(.05,o.settledRatio-e*.45),this.centrifuged=!1):o.settledRatio<1&&(o.settledRatio=Math.min(1,o.settledRatio+e*.035))}getSummaryLines(){var o,a,r;const e=this.totalVolumeMl,t=Object.values(this.solidGrams).some(l=>l>.05);if(this.mysteryTag&&e>1)return[`UNKNOWN SAMPLE [?] • ${e.toFixed(1)} mL • ${this.temperature.toFixed(1)} °C`,"Test with reagents, pH meter & Flame Loop to identify!"];if(e<=.1&&!t&&this.precipitates.length===0)return[`Empty • Capacity ${this.capacityMl} mL`,`Tare: ${this.tareMass.toFixed(2)} g • Temp: ${this.temperature.toFixed(1)} °C`];const n=[];for(const[l,c]of Object.entries(this.components))c>.4&&((o=ct[l])==null?void 0:o.state)!=="solid"&&n.push(`${((a=ct[l])==null?void 0:a.formula)||l}(${c.toFixed(0)}mL)`);for(const[l,c]of Object.entries(this.solidGrams))c>.05&&n.push(`${((r=ct[l])==null?void 0:r.formula)||l}(${c.toFixed(1)}g)`);for(const l of this.precipitates)n.push(`${l.formula}↓(${l.grams.toFixed(1)}g)`);const i=[`${e.toFixed(1)}/${this.capacityMl} mL • pH ${this.pH.toFixed(2)} • ${this.temperature.toFixed(1)} °C`,`Mass: ${this.totalMassGrams.toFixed(2)} g`];return n.length>0&&i.push(n.slice(0,4).join(" + ")),i}predictMix(e){if(!e)return null;const t=r=>this.has(r,.5),n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],a=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"];return e==="KSCN"&&t("FeCl3")||e==="FeCl3"&&t("KSCN")?"Blood-Red [Fe(SCN)]²⁺ complex (Fe³⁺ confirmed)":e==="Phenol"&&t("FeCl3")||e==="FeCl3"&&t("Phenol")?"Deep Violet Phenol–Fe(III) complex":e==="BromineWater"&&t("Phenol")||e==="Phenol"&&t("BromineWater")?"White 2,4,6-Tribromophenol↓ + Br₂ decolorizes":e==="KI"&&t("PbNO3")||e==="PbNO3"&&t("KI")?"Golden Rain PbI₂↓ shimmering yellow crystals":e==="K2CrO4"&&t("PbNO3")||e==="PbNO3"&&t("K2CrO4")?"Chrome-Yellow PbCrO₄↓ precipitate":e==="K4FeCN6"&&t("FeCl3")||e==="FeCl3"&&t("K4FeCN6")?"Royal Prussian Blue Fe₄[Fe(CN)₆]₃↓ pigment":e==="BaCl2"&&o.some(t)||o.includes(e)&&t("BaCl2")?"Dense white BaSO₄↓ precipitate (SO₄²⁻ test)":e==="AgNO3"&&a.some(t)||a.includes(e)&&t("AgNO3")?"Curdy white AgCl↓ precipitate (Cl⁻ test)":e==="NH3"&&(t("CuSO4")||t("CuCl2"))||(e==="CuSO4"||e==="CuCl2")&&t("NH3")?"Deep sapphire [Cu(NH₃)₄]²⁺ complex":e==="HCl"&&t("CoCl2")||e==="CoCl2"&&t("HCl")?"Pink → Blue [CoCl₄]²⁻ equilibrium shift":e==="H2O2"&&t("K2Cr2O7")&&t("H2SO4")?"Deep Blue Chromium Pentoxide (CrO₅) Butterfly!":e==="KMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("KMetal")?"CAUTION: Explosive Lilac K + H₂O Fireball!":e==="NaMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("NaMetal")?"CAUTION: Vigorous Na + H₂O golden spark burst!":e==="Glycerin"&&t("KMnO4Solid")||e==="KMnO4Solid"&&t("Glycerin")?"CAUTION: Spontaneous KMnO₄ + Glycerol ignition!":e==="HNO3"&&t("CuTurnings")||e==="CuTurnings"&&t("HNO3")?"CAUTION: Toxic brown NO₂↑ gas evolution (Use Hood)":e==="H2O2"&&(t("KI")||t("MnO2"))||(e==="KI"||e==="MnO2")&&t("H2O2")?"Rapid catalytic O₂↑ Elephant Toothpaste foam!":e==="Tollens"&&t("Glucose")||e==="Glucose"&&t("Tollens")?"Heat >42 °C for Reflective Silver Mirror Ag↓":e==="FehlingA"&&t("Glucose")||e==="Glucose"&&t("FehlingA")?"Heat >45 °C for Brick-Red Cu₂O↓":e==="Na2CO3"&&n.some(t)||n.includes(e)&&t("Na2CO3")?"Brisk CO₂↑ gas effervescence":n.includes(e)&&i.some(t)||i.includes(e)&&n.some(t)?"Exothermic Acid–Base Neutralization":null}}function Ht(s,e){s.traverse(t=>{t.userData.entity=e})}let Jr=null;function Qt(s,e,t=e,n=.62){Jr||(Jr=new Je(2,2));const i=new Se({map:N1(),transparent:!0,opacity:n,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new b(Jr,i);return o.rotation.x=-Math.PI/2,o.scale.set(e,t,1),o.position.y=.0012,s.add(o),o}let Oo=null,jr=null,Qr=null,el=null,tl=null,nl=null,Hd=null;const il=new Map,sl=new Map;function gt(s,e,t,n=.012){const i=`${s.toFixed(3)}_${e.toFixed(3)}_${t.toFixed(3)}_${n.toFixed(3)}`;if(sl.has(i))return sl.get(i);const o=s/2-n,a=t/2-n,r=new Pc;r.moveTo(-o,-a-n),r.lineTo(o,-a-n),r.quadraticCurveTo(o+n,-a-n,o+n,-a),r.lineTo(o+n,a),r.quadraticCurveTo(o+n,a+n,o,a+n),r.lineTo(-o,a+n),r.quadraticCurveTo(-o-n,a+n,-o-n,a),r.lineTo(-o-n,-a),r.quadraticCurveTo(-o-n,-a-n,-o,-a-n);const l=Math.min(.008,n*.45),c=new Qa(r,{depth:Math.max(.01,e-l*2),bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:2,curveSegments:6});return c.rotateX(Math.PI/2),c.center(),sl.set(i,c),c}function Ti(){return Oo||(Oo=new Yt({color:14282473,transparent:!0,opacity:.25,roughness:.08,metalness:.04,clearcoat:.65,clearcoatRoughness:.06,reflectivity:.72,envMapIntensity:1.05,side:Pt,depthWrite:!1}),Oo.customProgramCacheKey=()=>"boro_rim_v1",Oo.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float _boroF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
         outgoingLight = mix(outgoingLight, vec3(0.62, 0.86, 0.84), _boroF * 0.45);
         diffuseColor.a = clamp(diffuseColor.a + _boroF * 0.42, 0.14, 0.78);
         #include <opaque_fragment>`)}),Oo}function Xi(){return jr||(jr=new Yt({color:14217471,transparent:!0,opacity:.54,roughness:.05,metalness:.08,clearcoat:1,envMapIntensity:1.9})),jr}function Ju(s){return s==="amber"||s==="dropper"?(el||(el=new Q({color:8138002,transparent:!0,opacity:.76,roughness:.1,metalness:.08,envMapIntensity:1.4})),el):(Qr||(Qr=new Q({color:15135999,transparent:!0,opacity:.36,roughness:.08,metalness:.1,envMapIntensity:1.5})),Qr)}function ju(){return tl||(tl=Ks(new Q({color:12766164,roughness:.74,metalness:.04}),{tintHex:11187391,strength:.14,roughBoost:.1,scale:6,sharpness:2.2})),tl}function mt(s=13358561,e=.24){return new Q({color:s,roughness:e,metalness:.88})}function ho(s,e,t=null){const n={beaker250:{name:"250 mL Borosilicate Beaker",cap:250,tare:112.4,rBottom:.048,rTop:.049,h:.125},beaker500:{name:"500 mL Borosilicate Beaker",cap:500,tare:176.2,rBottom:.062,rTop:.064,h:.155},flask250:{name:"250 mL Erlenmeyer Flask",cap:250,tare:124.8,rBottom:.056,rTop:.02,h:.165},volumetric250:{name:"250 mL Volumetric Flask",cap:250,tare:138,rBottom:.052,rTop:.014,h:.21},roundbottom500:{name:"500 mL Round-Bottom Flask",cap:500,tare:162.5,rBottom:.06,rTop:.019,h:.185},crucible:{name:"50 mL Porcelain Crucible",cap:50,tare:42.5,rBottom:.024,rTop:.036,h:.055},cylinder100:{name:"100 mL Graduated Cylinder",cap:100,tare:96.5,rBottom:.024,rTop:.024,h:.24},testtube:{name:"25 mL Glass Test Tube",cap:25,tare:24.1,rBottom:.014,rTop:.014,h:.14}},i=n[s]||n.beaker250,o=new k1(i.tare,i.cap),a=new $e;a.position.copy(e);const r=s==="crucible",l=r?ju():Ti();let c,h;if(s==="flask250"){const j=[new B(.001,.002),new B(i.rBottom,.004),new B(i.rBottom,.024),new B(.02,.115),new B(.02,.162),new B(.025,.166)];c=new Xt(j,28);const _e=[new B(.001,.005),new B(i.rBottom-.004,.007),new B(i.rBottom-.004,.022),new B(.021,.108),new B(.001,.108)];h=new Xt(_e,24)}else if(s==="volumetric250"){const j=[new B(.001,.002),new B(.044,.004),new B(.052,.036),new B(.038,.082),new B(.014,.11),new B(.014,.205),new B(.018,.21)];c=new Xt(j,28);const _e=[new B(.001,.005),new B(.041,.006),new B(.049,.036),new B(.034,.08),new B(.012,.108),new B(.001,.108)];h=new Xt(_e,22)}else if(s==="roundbottom500"){const j=[new B(.001,.004),new B(.045,.018),new B(.06,.062),new B(.048,.108),new B(.019,.132),new B(.019,.18),new B(.024,.185)];c=new Xt(j,28);const _e=[new B(.001,.007),new B(.042,.02),new B(.056,.062),new B(.042,.104),new B(.001,.104)];h=new Xt(_e,22)}else if(s==="crucible"){const j=[new B(.001,.001),new B(i.rBottom,.002),new B(i.rTop,i.h),new B(i.rTop+.003,i.h)];c=new Xt(j,24),h=new ee(i.rTop*.8,i.rBottom*.88,i.h*.72,20),h.translate(0,i.h*.72/2+.004,0)}else if(s==="testtube"){const j=[new B(.001,.002),new B(.011,.006),new B(i.rBottom,.018),new B(i.rTop,i.h),new B(i.rTop+.0025,i.h+.002)];c=new Xt(j,20),h=new ee(i.rBottom-.002,i.rBottom-.002,i.h*.78,16),h.translate(0,i.h*.78/2+.005,0)}else{const j=[new B(.001,.002),new B(i.rBottom,.003),new B(i.rTop,i.h),new B(i.rTop+.0035,i.h+.003)];c=new Xt(j,28),h=new ee(i.rBottom-.003,i.rBottom-.003,i.h*.84,24),h.translate(0,i.h*.84/2+.005,0)}const d=new b(c,l);if(d.castShadow=!1,d.renderOrder=4,a.add(d),s==="roundbottom500"){const j=new b(new yt(.036,.008,8,22),new Q({color:8738874,roughness:.88}));j.rotation.x=Math.PI/2,j.position.y=.008,a.add(j)}if(!r&&s!=="testtube"){const j=new b(new ee(i.rBottom*.99,i.rBottom*1.01,.006,26),Xi());j.position.y=.003,a.add(j);const _e=new b(new yt(i.rTop+.0014,.0024,8,26),Xi());if(_e.rotation.x=Math.PI/2,_e.position.y=i.h+.0015,a.add(_e),s==="beaker250"||s==="beaker500"||s==="cylinder100"){const X=new b(new Si(.0065,.013,8,1,!0),Xi());X.rotation.z=-Math.PI/2.6,X.position.set(i.rTop+.003,i.h+.0015,0),a.add(X)}}if(s==="volumetric250"){const j=new b(new yt(.0145,9e-4,6,20),new Se({color:3718648}));j.rotation.x=Math.PI/2,j.position.y=.165,a.add(j)}if(s==="beaker250"||s==="beaker500"||s==="cylinder100"){const j=new b(new ee(i.rTop+6e-4,i.rBottom+6e-4,i.h*.72,24,1,!0,0,Math.PI*.75),new Se({map:P1(),transparent:!0,opacity:.9,side:Pt,depthWrite:!1}));j.position.y=i.h*.46,j.renderOrder=5,a.add(j)}if(s==="cylinder100"){const j=new b(new ee(.04,.042,.01,6),new Q({color:1976635,roughness:.4}));j.position.y=.005,a.add(j)}const u=new Yt({color:13363703,transparent:!0,opacity:.42,roughness:.03,metalness:.02,clearcoat:1,clearcoatRoughness:.02,reflectivity:.92,envMapIntensity:1.9,depthWrite:!1});u.customProgramCacheKey=()=>"liq_beerlambert_v2",u.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`float _liqF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
       outgoingLight = mix(outgoingLight * 0.92, outgoingLight * 1.18 + vec3(0.06, 0.08, 0.1), _liqF * 0.55);
       diffuseColor.a = clamp(diffuseColor.a + _liqF * 0.24, 0.2, 0.94);
       #include <opaque_fragment>`)};const f=new b(h,u);f.visible=!1,f.renderOrder=2,a.add(f);const x=new Yt({color:13363703,transparent:!0,opacity:.55,roughness:.02,metalness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,side:Pt,depthWrite:!1}),v=new b(new ni(Math.max(.01,i.rBottom-.003),26),x);v.rotation.x=-Math.PI/2,v.visible=!1,v.renderOrder=3,a.add(v);const m=new b(new yt(Math.max(.009,i.rBottom-.0045),.0018,8,28),new Yt({color:16777215,transparent:!0,opacity:.48,roughness:.04,clearcoat:1,depthWrite:!1}));m.rotation.x=Math.PI/2,m.visible=!1,m.renderOrder=3,a.add(m);const p=new Yt({color:16708551,transparent:!0,opacity:.44,roughness:.04,clearcoat:1,depthWrite:!1}),S=new b(new ee(i.rBottom*.9,i.rBottom*.9,i.h*.16,20),p);S.visible=!1,S.renderOrder=3,a.add(S);const g=new Q({color:15857145,metalness:.98,roughness:.06,transparent:!0,opacity:0,side:Pt}),y=new b(new ee(i.rBottom*.92,i.rBottom*.92,i.h*.58,22,1,!0),g);y.position.y=i.h*.31,y.visible=!1,a.add(y);const T=new b(new Fn(i.rBottom*.65,i.rBottom*.92,20),new Se({color:16777215,transparent:!0,opacity:.25,side:Pt,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.visible=!1,a.add(T);const E=new w;let A=0;const P=new b(new ee(i.rBottom*.85,i.rBottom*.88,.012,20),new Q({color:16436245,roughness:.65}));P.position.y=.01,P.visible=!1,P.renderOrder=1,a.add(P);const _=new $e,M=new $e,O=new Oc(.0052,0),H=new Q({color:9741240,metalness:.85,roughness:.3});for(let j=0;j<6;j++){const _e=new b(O,H),X=j/6*Math.PI*2;_e.position.set(Math.cos(X)*i.rBottom*.4,.009,Math.sin(X)*i.rBottom*.4),M.add(_e)}_.add(M);const L=new Q({color:16436245,roughness:.94,metalness:.05}),k=new b(new Si(i.rBottom*.68,i.h*.16,18),L);k.position.y=i.h*.08+.004,k.visible=!1,_.add(k),_.visible=!1,a.add(_);const V=Qt(a,i.rBottom*1.48,i.rBottom*1.48,.56),W=new b(new Rc(.0034,.015,4,8),new Q({color:16317180,roughness:.2}));W.rotation.z=Math.PI/2,W.position.y=.009,W.visible=s!=="testtube"&&s!=="cylinder100"&&s!=="crucible",a.add(W);const te=new Q({color:16436245,transparent:!0,opacity:0,roughness:.75,depthWrite:!1}),z=new b(new ee(i.rBottom*.82,i.rBottom*.84,i.h*.55,16),te);z.position.y=i.h*.3,z.visible=!1,a.add(z);const he=new $e,Me=new Q({color:16317180,roughness:.88}),pe=new Ic(i.rTop*.44,1),ke=[];for(let j=0;j<12;j++){const _e=new b(pe,Me),X=j/11,ce=j*1.45;_e.position.set(Math.cos(ce)*i.rTop*.22*(1-X*.3),i.h*.22+X*i.h*1.35,Math.sin(ce)*i.rTop*.22*(1-X*.3));const N=.72+Math.sin(X*Math.PI)*.55;_e.userData.baseS=N,_e.userData.thresh=X*.75,he.add(_e),ke.push(_e)}he.visible=!1,a.add(he);let Ye=0;const Y=new Se({color:3718648,transparent:!0,opacity:0,blending:Bn,depthWrite:!1}),le=new b(new yt(i.rBottom*.42,i.rBottom*.14,8,20),Y);le.rotation.x=Math.PI/2,le.position.y=i.h*.25,le.visible=!1,a.add(le),nl||(nl=new zt(.0021,5,5)),Hd||(Hd=new zt(.018,6,6));const Pe=[],me=new Se({color:16777215,transparent:!0,opacity:.68}),ze=new $e;for(let j=0;j<18;j++){const _e=new b(nl,me);_e.visible=!1,ze.add(_e),Pe.push({mesh:_e,phase:Math.random(),r:Math.random()*i.rBottom*.66,ang:Math.random()*Math.PI*2})}a.add(ze);const De={type:"vessel",kind:s,name:t||i.name,badge:r?"CERAMIC":"BOROSILICATE",mesh:a,mixture:o,spec:i,placedSlot:null,heatReceivedWatts:0,stirRpmReceived:0,moveTiltX:0,moveTiltZ:0,contactShadow:V,stirBar:W,updateVisuals(){const j=o.totalVolumeMl,_e=Math.min(1,j/i.cap);if(_e>.005){f.visible=!0,f.scale.y=Math.max(.05,_e),u.color.copy(o.displayColor),u.opacity=Math.max(.32,o.opacity);const N=.005+_e*i.h*(s==="testtube"?.78:s==="crucible"?.72:.84);s==="beaker250"||s==="beaker500"||s==="cylinder100"||s==="testtube"?(v.visible=!0,v.position.y=N,x.color.copy(o.displayColor),x.opacity=Math.min(.86,Math.max(.42,o.opacity+.14)),m.visible=!0,m.position.y=N+.0012,T.visible=s!=="testtube",T.position.y=N+5e-4):(v.visible=!1,m.visible=!1);const Ee=(o.components.BromineWater||0)+(o.components.Glycerin||0)+(o.components.Acetone||0),de=(o.components.H2O||0)+(o.components.H2SO4||0)+(o.components.NaCl||0);Ee>=2&&de>=5&&_e>.08&&!r?(S.visible=!0,S.position.y=Math.max(.015,_e*i.h*.84-i.h*.075),p.color.setHex(o.components.BromineWater?12730636:o.components.Glycerin?16317180:14412542)):S.visible=!1}else f.visible=!1,v.visible=!1,m.visible=!1,S.visible=!1,T.visible=!1;if(o.silverMirror>.05?(y.visible=!0,g.opacity=Math.min(.88,o.silverMirror)):y.visible=!1,o.precipitates.length>0){const N=o.precipitates[0];P.visible=N.settledRatio>.1||o.centrifuged,P.material.color.setHex(N.color),P.scale.y=Math.min(2.4,.5+N.grams*.25);const Ee=Math.max(0,1-N.settledRatio);Ee>.08&&!o.centrifuged&&_e>.05?(z.visible=!0,te.color.setHex(N.color),te.opacity=Math.min(.55,Ee*.62),z.scale.y=Math.max(.15,_e),z.position.y=_e*i.h*.55*.52):z.visible=!1}else P.visible=!1,z.visible=!1;const X=Object.values(o.solidGrams).some(N=>N>.05);if(_.visible=X,X){const N=(o.solidGrams.AlPowder||0)>.05||(o.solidGrams.Sulfur||0)>.05||(o.solidGrams.Fe2O3||0)>.05||(o.solidGrams.Sucrose||0)>.05||(o.solidGrams.KNO3Solid||0)>.05||(o.solidGrams.KClO3||0)>.05||(o.solidGrams.NH4Cr2O7||0)>.05||(o.solidGrams.MnO2||0)>.05||(o.solidGrams.Charcoal||0)>.05||(o.solidGrams.KMnO4Solid||0)>.05,Ee=o.solidGrams.CuTurnings?14251845:o.solidGrams.NH4Cr2O7?16347926:o.solidGrams.Fe2O3?10033947:o.solidGrams.KMnO4Solid?8591427:o.solidGrams.IodineSolid?3223169:o.solidGrams.Sulfur?16436245:o.solidGrams.Charcoal?1579035:o.solidGrams.MnO2||o.solidGrams.CaC2?1976635:14870768;M.visible=!N,k.visible=N,H.color.setHex(Ee),L.color.setHex(Ee)}if(o.has("LuminolGlow",2)?(u.emissive.setHex(223649),u.emissiveIntensity=.68):o.flashTimer>0?(u.emissive.setHex(o.flashColor),u.emissiveIntensity=.46):u.emissiveIntensity=0,(o.foamLevel>.1?o.foamLevel:0)>.05){he.visible=!0,Me.color.setHex(o.precipitates.some(N=>N.formula==="C(s)")?1579035:13358559);for(const N of ke){const Ee=Math.max(0,Math.min(1,(Ye-N.userData.thresh)/.28));N.visible=Ee>.02,N.scale.setScalar(N.userData.baseS*Ee)}}else he.visible=!1},update(j,_e,X,ce){if(o.step(j,De.heatReceivedWatts,De.stirRpmReceived,X),De.heatReceivedWatts=0,De.stirRpmReceived=0,o.foamLevel>.12?Ye=Math.min(1,Ye+j*.36):Ye=Math.max(0,Ye-j*.45),De.updateVisuals(),ce&&o.pendingVfx.length>0)for(a.getWorldPosition(E);o.pendingVfx.length>0;){const ge=o.pendingVfx.shift();ce.trigger(ge.kind,E,ge.color,ge.count)}const N=Math.max(o.steamRate,o.fumeRate);if(ce&&N>.22&&(A+=j,A>=.14)){A=0,a.getWorldPosition(E),E.y+=i.h*.42;const ge=o.fumeRate>o.steamRate?o.fumeColor:14870768;ce.trigger("smoke",E,ge,1)}if(f.visible){const ge=o.stirSpeed>10?Math.cos(_e*18)*.025:0,ye=o.stirSpeed>10?Math.sin(_e*18)*.025:0,Xe=Math.max(-.14,Math.min(.14,ge+De.moveTiltX)),Oe=Math.max(-.14,Math.min(.14,ye+De.moveTiltZ));f.rotation.x+=(Xe-f.rotation.x)*Math.min(1,j*12),f.rotation.z+=(Oe-f.rotation.z)*Math.min(1,j*12),T.visible&&(T.rotation.x=Math.PI/2+f.rotation.x,T.rotation.y=f.rotation.z),De.moveTiltX*=Math.exp(-8*j),De.moveTiltZ*=Math.exp(-8*j)}if(f.visible&&(o.bubbleRate>.12||o.flashTimer>0||o.chameleonTimer>0)){if(le.visible=!0,Y.color.copy(o.flashTimer>0?new Ne(o.flashColor):o.displayColor),Y.opacity=Math.min(.42,.14+o.bubbleRate*.25+(o.flashTimer>0?.22:0)),le.rotation.z+=j*4.5,le.position.y=Math.max(.014,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.45),T.visible){const ge=1+Math.sin(_e*22)*.03*Math.min(1,o.bubbleRate+.3);T.scale.setScalar(ge)}}else le.visible=!1,T.scale.setScalar(1);W.visible&&o.stirSpeed>10&&(W.rotation.y+=j*(o.stirSpeed*.06));const Ee=o.bubbleRate,de=Math.max(.02,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.82);for(const ge of Pe)Ee>.06&&o.totalVolumeMl>2?(ge.mesh.visible=!0,ge.phase=(ge.phase+j*(.55+Ee*1.35))%1,ge.mesh.position.set(Math.cos(ge.ang+_e*1.4)*ge.r,.008+ge.phase*de,Math.sin(ge.ang+_e*1.4)*ge.r)):ge.mesh.visible=!1},getDetails:()=>{var X;const j=o.getSummaryLines(),_e=(X=o.getStoichiometrySummary)==null?void 0:X.call(o);return _e&&j.push(_e),j.join(`
`)},getActions:j=>{if(j.heldItem&&j.heldItem!==De){if(j.heldItem.type==="bottle")return[`[F] Dispense ${j.heldItem.reagent.formula} (${j.pourVolume} mL)`,"[E] Place / Swap"];if(j.heldItem.type==="vessel")return[`[F] Pour (${j.pourVolume} mL)`,"[E] Pick up"];if(j.heldItem.type==="flameloop")return["[G] / [F] Dip Pt Wire in sample"]}return["[E] Pick up","[T] Swirl / Stir","[Q] Rinse clean"]}};return Ht(a,De),De}const ol=new Map;function z1(s){return ol.has(s)||ol.set(s,new Q({color:s,roughness:.42})),ol.get(s)}let al=null,rl=null;function er(s,e){const t=ct[s],n=new $e;n.position.copy(e);const i=t.bottleType==="dropper",o=t.bottleType==="jar",a=i?.022:o?.036:.038,r=i?.095:o?.115:.155,l=`${t.bottleType}_${a}_${r}`;if(!il.has(l)){const g=[new B(.001,0),new B(a,.003),new B(a,r*.68),new B(a*.48,r*.84),new B(a*.48,r),new B(a*.54,r)];il.set(l,{body:new Xt(g,18),fill:new ee(a*.88,a*.88,r*.56,14),cap:new ee(a*.56,a*.56,.026,14),collar:new yt(a*.5,.0025,6,14),label:new ee(a+8e-4,a+8e-4,r*.44,18,1,!0,-Math.PI*.55,Math.PI*1.1)})}const c=il.get(l),h=new b(c.body,Ju(t.bottleType));n.add(h),rl||(rl=mt(9741240,.4));const d=new b(c.collar,rl);d.rotation.x=Math.PI/2,d.position.y=r*.85,n.add(d);const u=new b(c.fill,new Q({color:t.color,transparent:!0,opacity:Math.max(.48,t.opacity),roughness:.16}));u.position.y=r*.31,n.add(u);const f=t.kind==="acid"?14427686:t.kind==="base"?2450411:t.kind==="oxidizer"?14251782:t.kind==="indicator"?1013358:t.kind==="organic"?223649:1579035,x=new b(c.cap,z1(f));if(x.position.y=r+.01,n.add(x),i){al||(al=new Q({color:1579035,roughness:.6}));const g=new b(new zt(.011,8,8),al);g.position.y=r+.03,n.add(g)}const v=O1(t),m=new b(c.label,new Q({map:v,roughness:.45,side:Pt}));m.position.y=r*.38,n.add(m);const p=Qt(n,a*1.52,a*1.52,.58),S={type:"bottle",reagentId:s,reagent:t,name:t.name,badge:t.formula,mesh:n,capMesh:x,capHomeY:r+.01,contactShadow:p,placedSlot:null,getDetails:()=>`${t.formula} • ${t.molarity} M • ρ = ${t.density} g/mL
Nominal pH: ${t.pH.toFixed(1)} • NFPA: ${t.hazard}`,getActions:g=>g.heldItem===S?[`[F] Dispense (${g.pourVolume} mL)`,"[E] Place back"]:["[E] Pick up reagent bottle"]};return Ht(n,S),S}function G1(s){const e=new $e;e.position.copy(s);const t=new b(new ee(.006,.007,.14,12),new Q({color:165063,roughness:.35}));t.rotation.z=Math.PI/2,t.position.y=.008,e.add(t);const n=new b(new ee(.0012,.0012,.12,8),mt(14870768,.15));n.rotation.z=Math.PI/2,n.position.set(.12,.008,0),e.add(n);const i=new b(new yt(.006,.0012,6,14),mt(16317180,.1));i.position.set(.184,.008,0),e.add(i);const o={type:"flameloop",name:"Platinum Flame Test Loop",badge:"FLAME TEST",mesh:e,dippedSalt:null,dippedColor:null,placedSlot:null,getDetails:()=>o.dippedSalt?`Sample on Loop: ${o.dippedSalt}
Aim at lit Bunsen Burner & press [F] or [G] for atomic emission!`:"Pick up [E], aim at a salt bottle/vessel & press [F] to coat loop, then test in Bunsen flame!",getActions:()=>["[E] Pick up / Place Platinum Loop","[F] Coat loop / Test in Flame"]};return Ht(e,o),o}function Qu(s){const e=new $e;e.position.copy(s);const t=new Q({color:1976635,roughness:.65,metalness:.55}),n=mt(),i=mt(13936719,.22),o=new b(gt(.24,.018,.32,.018),t);o.position.y=.009,o.castShadow=!0,e.add(o);const a=new Q({color:657932,roughness:.92});for(const L of[-.095,.095])for(const k of[-.135,.135]){const V=new b(new ee(.011,.012,.005,10),a);V.position.set(L,.0025,k),e.add(V)}const r=new b(new ee(.008,.008,.52,12),n);r.position.set(0,.26,-.11),e.add(r);const l=.22,c=new b(new yt(.078,.006,8,22),n);c.rotation.x=Math.PI/2,c.position.set(0,l,.01),e.add(c);const h=new b(new ee(.005,.005,.12,8),n);h.rotation.x=Math.PI/2,h.position.set(0,l,-.055),e.add(h);const d=new b(new ae(.024,.026,.028),t);d.position.set(0,l,-.11),e.add(d);const u=new b(new ae(.15,.004,.15),new Q({map:I1(),roughness:.65,metalness:.45}));u.position.set(0,l+.006,.01),e.add(u);const f=new Se({color:16347926,transparent:!0,opacity:0,blending:Bn,depthWrite:!1}),x=new b(new ni(.042,18),f);x.rotation.x=-Math.PI/2,x.position.set(0,l+.009,.01),e.add(x);const v=new b(new ee(.042,.052,.018,16),t);v.position.set(0,.026,.01),e.add(v);const m=new b(new ee(.009,.011,.12,14),i);m.position.set(0,.09,.01),e.add(m);const p=new b(new ee(.013,.013,.026,16),n);p.position.set(0,.048,.01),e.add(p);const S=new Se({color:328967});for(let L=0;L<2;L++){const k=new b(new ee(.0042,.0042,.028,8),S);k.rotation.z=Math.PI/2,k.rotation.y=L*Math.PI*.5,k.position.set(0,.048,.01),e.add(k)}const g=new b(new ee(.0045,.0065,.022,12),i);g.rotation.z=Math.PI/2,g.position.set(-.036,.032,.01),e.add(g);const y=new b(new yt(.0102,.0018,8,18),i);y.rotation.x=Math.PI/2,y.position.set(0,.148,.01),e.add(y);const T=new vs([new w(-.04,.032,.01),new w(-.12,.016,-.04),new w(-.18,.012,-.14)]),E=new b(new Ri(T,12,.006,8,!1),new Q({color:1579035,roughness:.85}));e.add(E);const A=new b(new ee(.012,.012,.02,12),new Q({color:14427686,roughness:.35}));A.rotation.z=Math.PI/2,A.position.set(.035,.035,.01),e.add(A);const P=v1(.036,.145,3718648);P.mesh.position.set(0,.215,.01),P.mesh.visible=!1,e.add(P.mesh);const _=new b(new zt(.04,10,10),new Se({color:3718648,transparent:!0,opacity:.14,blending:Bn,depthWrite:!1}));_.position.set(0,.185,.01),_.visible=!1,e.add(_),Qt(e,.18,.22,.65);const M=new Va(3718648,0,2.2);M.position.set(0,.21,.01),e.add(M);const O={owner:null,worldPos:new w(s.x,s.y+l+.008,s.z+.01),occupant:null},H={type:"equipment",equipKind:"bunsen",name:"Bunsen Burner & Ring Stand",badge:"HEATING",mesh:e,isLit:!1,loopFlameTimer:0,loopFlameColor:3718648,slot:O,getDetails:()=>{const L=O.occupant?`${O.occupant.name} (${O.occupant.mixture.temperature.toFixed(1)} °C)`:"No vessel on gauze";return`Gas Valve: ${H.isLit?"OPEN — FLAME ACTIVE (950 °C)":"CLOSED"}
Mounted: ${L}`},getActions:L=>{var k,V;return((k=L.heldItem)==null?void 0:k.type)==="flameloop"?["[F] Test Platinum Loop in Flame","[E] Toggle Gas Valve"]:((V=L.heldItem)==null?void 0:V.type)==="vessel"&&!O.occupant?["[E] Place vessel on ring stand"]:[`[E] ${H.isLit?"Extinguish":"Ignite"} Bunsen Burner`]},interact:L=>{var k,V;if(((k=L.heldItem)==null?void 0:k.type)==="vessel"&&!O.occupant){L.placeHeldInSlot(O);return}H.isLit=!H.isLit,P.mesh.visible=H.isLit,_.visible=H.isLit,M.intensity=H.isLit?1.55:0,A.rotation.x+=Math.PI/2,H.isLit?(Ke.playIgnite(),Ke.setHumLoop("bunsen",!0,320,"bandpass",.024),(V=L.unlockAchievement)==null||V.call(L,"first_flame")):(Ke.setHumLoop("bunsen",!1),Ke.playBeep(640)),L.notify(`Bunsen Burner ${H.isLit?"ignited":"extinguished"}.`)},update:(L,k)=>{if(H.loopFlameTimer>0&&(H.loopFlameTimer-=L),H.isLit){const V=.93+Math.sin(k*28)*.07+Math.cos(k*43)*.04;P.update(k);let W=3718648;if(H.loopFlameTimer>0)W=H.loopFlameColor;else if(O.occupant){O.occupant.heatReceivedWatts=520;const te=O.occupant.mixture.getFlameColorHex();te&&(W=te)}P.setColor(W),_.material.color.setHex(W),M.color.setHex(W),M.intensity=1.55*V,f.opacity=.36*V}else f.opacity*=.92}};return O.owner=H,Ht(e,H),{entity:H,slot:O}}function ef(s){const e=new $e;e.position.copy(s),Qt(e,.16,.18,.62);const t=new b(gt(.24,.075,.28,.014),new Q({color:1976635,roughness:.36,metalness:.45}));t.position.y=.042,t.castShadow=!0,e.add(t);const n=new b(new Je(.18,.045),new Q({map:Ko(),roughness:.5}));n.rotation.y=Math.PI/2,n.position.set(.121,.042,0),e.add(n);const i=new Q({color:592139,roughness:.9});for(const[m,p]of[[-.1,-.11],[.1,-.11],[-.1,.11],[.1,.11]]){const S=new b(new ee(.012,.014,.008,8),i);S.position.set(m,.004,p),e.add(S)}const o=new Q({color:14427686,roughness:.3,metalness:.3}),a=[];for(const m of[-.095,.095]){const p=new b(new ee(.014,.015,.018,12),o);p.rotation.x=Math.PI/2,p.position.set(m,.044,.145);const S=new b(new ae(.003,.02,.01),new Se({color:16777215}));S.position.set(0,.006,-.008),p.add(S),e.add(p),a.push(p)}const r=Ks(new Q({color:12371665,emissive:16726784,emissiveIntensity:0,roughness:.72,metalness:.04}),{tintHex:10661304,strength:.14,roughBoost:.1,scale:6.5}),l=new b(new ae(.19,.014,.19),r);l.position.set(0,.086,-.025),e.add(l);const c=new Se({color:16729344,transparent:!0,opacity:0}),h=new b(new Fn(.045,.068,24),c);h.rotation.x=-Math.PI/2,h.position.set(0,.094,-.025),e.add(h);const d=Sn(300,110),u=new b(new Je(.14,.048),new Se({map:d.texture}));u.position.set(0,.046,.141),e.add(u);const f={owner:null,worldPos:new w(s.x,s.y+.089,s.z-.025),occupant:null},x=[{label:"STANDBY",rpm:0,watts:0,targetC:22},{label:"STIR 500 RPM",rpm:500,watts:0,targetC:22},{label:"STIR + HEAT (85°C)",rpm:650,watts:280,targetC:85},{label:"MAX BOIL (220°C)",rpm:800,watts:560,targetC:120}],v={type:"equipment",equipKind:"hotplate",name:"Magnetic Stirrer / Hotplate",badge:"STIR & HEAT",mesh:e,modeIdx:0,slot:f,getDetails:()=>{const m=x[v.modeIdx],p=f.occupant?`${f.occupant.name} (${f.occupant.mixture.temperature.toFixed(1)} °C)`:"Plate Empty";return`Mode: ${m.label}
On Plate: ${p}`},getActions:m=>{var p;return((p=m.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant?["[E] Place vessel on hotplate"]:["[E] Cycle Stir / Heat Mode"]},interact:m=>{var p;if(((p=m.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant){m.placeHeldInSlot(f);return}v.modeIdx=(v.modeIdx+1)%x.length,a.forEach((S,g)=>{S.rotation.y=(g===0?1:-1)*v.modeIdx*.65}),Ke.playBeep(980+v.modeIdx*120),m.notify(`Hotplate set to: ${x[v.modeIdx].label}`)},update:(m,p)=>{const S=x[v.modeIdx],g=S.watts>0?.25+S.watts/560*.55:0;if(r.emissiveIntensity+=(g-r.emissiveIntensity)*Math.min(1,m*3),c.opacity+=((S.watts>0?.65:0)-c.opacity)*Math.min(1,m*3),f.occupant&&(f.occupant.heatReceivedWatts=S.watts,f.occupant.stirRpmReceived=S.rpm),Math.floor(p*6)!==Math.floor((p-m)*6)){const y=f.occupant?f.occupant.mixture.temperature:S.targetC;d.update((T,E,A)=>{T.fillStyle="#071324",T.fillRect(0,0,E,A),T.fillStyle=S.watts>0?"#fb7185":"#38bdf8",T.font="bold 26px Consolas, monospace",T.fillText(`TEMP: ${y.toFixed(1)} C`,14,42),T.fillStyle="#34d399",T.fillText(`STIR: ${S.rpm} RPM`,14,86)})}}};return f.owner=v,Ht(e,v),{entity:v,slot:f}}function V1(s){const e=new $e;e.position.copy(s),Qt(e,.18,.22,.64);const t=new b(gt(.28,.08,.34,.016),new Q({color:12240078,roughness:.64,metalness:.14}));t.position.y=.04,t.castShadow=!0,e.add(t);for(const[m,p]of[[-.12,-.15],[.12,-.15],[-.12,.15],[.12,.15]]){const S=new b(new ee(.011,.014,.012,8),mt(1976635));S.position.set(m,.006,p),e.add(S)}const n=new b(gt(.26,.058,.06,.009),new Q({color:988970,roughness:.3,metalness:.4}));n.position.set(0,.036,.175),n.rotation.x=-.45,e.add(n);const i=Ti(),o=new b(new ae(.008,.2,.22),i);o.position.set(-.11,.18,-.02),e.add(o);const a=new b(new ae(.008,.2,.22),i);a.position.set(.11,.18,-.02),e.add(a);const r=new b(new ae(.22,.2,.008),i);r.position.set(0,.18,-.13),e.add(r);const l=new b(new ae(.22,.008,.22),i);l.position.set(0,.28,-.02),e.add(l);const c=mt(6583435,.35);for(const[m,p]of[[-.11,-.13],[.11,-.13],[-.11,.09],[.11,.09]]){const S=new b(new ae(.012,.205,.012),c);S.position.set(m,.18,p),e.add(S)}const h=new b(new yt(.074,.004,6,22),mt(1976635));h.rotation.x=Math.PI/2,h.position.set(0,.084,-.02),e.add(h);const d=new b(new ee(.068,.068,.008,22),mt());d.position.set(0,.086,-.02),e.add(d);const u=Sn(320,110),f=new b(new Je(.19,.048),new Se({map:u.texture}));f.position.set(0,.052,.2),f.rotation.x=-.45,e.add(f);const x={owner:null,worldPos:new w(s.x,s.y+.09,s.z-.02),occupant:null},v={type:"equipment",equipKind:"balance",name:"Digital Analytical Balance (0.001 g)",badge:"MASS",mesh:e,tareOffset:0,slot:x,getDetails:()=>{const m=x.occupant?x.occupant.mixture.totalMassGrams:0;return`Reading: ${Math.max(0,m-v.tareOffset).toFixed(3)} g
Sample: ${x.occupant?x.occupant.name:"Pan Empty"}`},getActions:m=>{var p;return((p=m.heldItem)==null?void 0:p.type)==="vessel"&&!x.occupant?["[E] Place on weighing pan"]:["[E] Zero / Tare Balance"]},interact:m=>{var p,S;if(((p=m.heldItem)==null?void 0:p.type)==="vessel"&&!x.occupant){m.placeHeldInSlot(x),(S=m.unlockAchievement)==null||S.call(m,"precision_mass");return}v.tareOffset=x.occupant?x.occupant.mixture.totalMassGrams:0,Ke.playBeep(1450),m.notify("Analytical Balance tared to 0.000 g.")},update:(m,p)=>{if(Math.floor(p*6)!==Math.floor((p-m)*6)){const S=x.occupant?x.occupant.mixture.totalMassGrams:0,g=Math.max(0,S-v.tareOffset);u.update((y,T,E)=>{y.fillStyle="#071c16",y.fillRect(0,0,T,E),y.fillStyle="#4ade80",y.font="bold 42px Consolas, monospace",y.fillText(`${g.toFixed(3)} g`,18,62),y.font="16px Segoe UI, sans-serif",y.fillStyle="#86efac",y.fillText(x.occupant?"STABLE • ANALYTICAL":"READY • PLACE SAMPLE",18,94)})}}};return x.owner=v,Ht(e,v),{entity:v,slot:x}}function W1(s){const e=new $e;e.position.copy(s),Qt(e,.15,.15,.6);const t=new b(new ae(.18,.11,.18),new Q({color:988970,roughness:.35}));t.position.set(-.08,.055,0),t.castShadow=!0,e.add(t);const n=Sn(280,140),i=new b(new Je(.15,.075),new Se({map:n.texture}));i.position.set(-.08,.065,.091),e.add(i);const o=new b(new ee(.065,.065,.014,20),mt(4674921));o.position.set(.11,.007,0),e.add(o);const a=new b(new ee(.007,.007,.32,10),mt());a.position.set(.04,.16,-.05),e.add(a);const r=new $e;r.position.set(.04,.28,-.05);const l=new b(new ae(.09,.012,.014),mt());l.position.set(.04,0,.025),r.add(l);const c=new b(new ee(.006,.006,.17,10),new Q({color:3718648,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const h=new b(new zt(.007,8,8),Xi());h.position.set(.07,-.168,.05),r.add(h),e.add(r);const d=new vs([new w(-.08,.07,-.08),new w(-.02,.22,-.12),new w(.11,.29,0)]),u=new b(new Ri(d,12,.0035,6,!1),new Q({color:592139,roughness:.8}));e.add(u);const f={owner:null,worldPos:new w(s.x+.11,s.y+.014,s.z),occupant:null},x={type:"equipment",equipKind:"phmeter",name:"Digital pH / mV Meter",badge:"ELECTRODE",mesh:e,probeDipped:!1,slot:f,getDetails:()=>{if(!f.occupant)return"Place a beaker/flask on the pH stage to measure.";const v=f.occupant.mixture.pH,m=(7-v)*59.16;return`Live pH: ${v.toFixed(2)}  (${m>=0?"+":""}${m.toFixed(1)} mV)
Temp: ${f.occupant.mixture.temperature.toFixed(1)} °C`},getActions:v=>{var m;return((m=v.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant?["[E] Place vessel on pH stage"]:["[E] Dip / Raise Glass Electrode"]},interact:v=>{var m;if(((m=v.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant){v.placeHeldInSlot(f),x.probeDipped=!0;return}x.probeDipped=!x.probeDipped,Ke.playBeep(1180),x.probeDipped&&f.occupant&&v.notify(`pH Probe reading: pH ${f.occupant.mixture.pH.toFixed(2)}`)},update:(v,m)=>{const p=x.probeDipped&&f.occupant?.21:.285;if(r.position.y+=(p-r.position.y)*Math.min(1,v*8),Math.floor(m*6)!==Math.floor((m-v)*6)){const S=f.occupant&&f.occupant.mixture.totalVolumeMl>1,g=S?f.occupant.mixture.pH:7,y=S?(7-g)*59.16:0;n.update((T,E,A)=>{T.fillStyle="#08182b",T.fillRect(0,0,E,A),T.fillStyle=g<6.5?"#fb7185":g>7.5?"#60a5fa":"#34d399",T.font="bold 46px Consolas, monospace",T.fillText(S?`pH ${g.toFixed(2)}`:"pH --.--",16,62),T.fillStyle="#cbd5e1",T.font="20px Consolas, monospace",T.fillText(`${y>=0?"+":""}${y.toFixed(1)} mV`,18,108)})}}};return f.owner=x,Ht(e,x),{entity:x,slot:f}}function q1(s){const e=new $e;e.position.copy(s),Qt(e,.19,.14,.6);const t=new b(gt(.2,.1,.18,.014),new Q({color:988970,roughness:.32,metalness:.35}));t.position.set(-.07,.05,0),t.castShadow=!0,e.add(t);const n=Sn(280,140),i=new b(new Je(.16,.075),new Se({map:n.texture}));i.position.set(-.07,.062,.091),e.add(i);const o=new b(new ee(.065,.068,.014,22),mt(4674921));o.position.set(.12,.007,0),e.add(o);const a=new b(new ee(.007,.007,.32,10),mt());a.position.set(.05,.16,-.05),e.add(a);const r=new $e;r.position.set(.05,.275,-.05);const l=new b(new ae(.09,.012,.014),mt());l.position.set(.04,0,.025),r.add(l);const c=new b(new ee(.008,.007,.16,10),new Q({color:165063,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const h=new b(new ee(.006,.006,.02,10),mt(14870768));h.position.set(.07,-.165,.05),r.add(h),e.add(r);const d=new b(new Ri(new vs([new w(-.07,.07,-.08),new w(-.01,.21,-.12),new w(.12,.285,0)]),10,.0035,6,!1),new Q({color:592139,roughness:.85}));e.add(d);const u={owner:null,worldPos:new w(s.x+.12,s.y+.014,s.z),occupant:null};function f(v){if(!v||v.totalVolumeMl<1)return 0;let m=0;for(const[p,S]of Object.entries(v.components)){const g=ct[p];if(!g){m+=S*.45;continue}g.kind==="acid"||g.kind==="base"?m+=S*g.molarity*(g.strength||1)*.35:g.kind==="salt"&&(m+=S*g.molarity*.42)}return Math.min(240,m/v.totalVolumeMl*85)}const x={type:"equipment",equipKind:"conductivity",name:"Digital Conductivity / TDS Meter",badge:"ELECTROLYTE",mesh:e,slot:u,getDetails:()=>{if(!u.occupant)return"Place a solution to measure ionic conductivity (mS/cm).";const v=f(u.occupant.mixture);return`Conductivity: ${v.toFixed(2)} mS/cm
TDS: ${(v*640).toFixed(0)} ppm`},getActions:v=>{var m;return((m=v.heldItem)==null?void 0:m.type)==="vessel"&&!u.occupant?["[E] Place sample on conductivity stage"]:["[E] Measure Conductivity"]},interact:v=>{var m;if(((m=v.heldItem)==null?void 0:m.type)==="vessel"&&!u.occupant){v.placeHeldInSlot(u);return}if(u.occupant){const p=f(u.occupant.mixture);Ke.playBeep(1360),v.notify(`Conductivity: ${p.toFixed(2)} mS/cm (${p>20?"Strong Electrolyte":p>2?"Weak Electrolyte":"Non-Electrolyte"})`)}},update:(v,m)=>{if(Math.floor(m*5)!==Math.floor((m-v)*5)){const p=u.occupant?f(u.occupant.mixture):0;n.update((S,g,y)=>{S.fillStyle="#091526",S.fillRect(0,0,g,y),S.fillStyle="#38bdf8",S.font="bold 34px Consolas, monospace",S.fillText(`${p.toFixed(2)} mS/cm`,16,62),S.fillStyle="#93c5fd",S.font="18px Consolas, monospace",S.fillText(`TDS: ${(p*640).toFixed(0)} ppm`,16,108)})}}};return u.owner=x,Ht(e,x),{entity:x,slot:u}}function K1(s){const e=new $e;e.position.copy(s),Qt(e,.24,.22,.66);const t=new b(gt(.46,.15,.34,.022),new Q({color:12108492,roughness:.64,metalness:.14}));t.position.y=.075,t.castShadow=!0,e.add(t);const n=new b(new Je(.38,.065),new Q({map:ii("ALCHEMIA UV-1900i","DUAL-BEAM SPECTROPHOTOMETER","#38bdf8",["SCAN","ZERO","LAMP"])}));n.position.set(0,.058,.171),e.add(n);const i=new b(gt(.21,.042,.26,.014),new Q({color:1976635,roughness:.3,metalness:.5}));i.position.set(-.09,.165,-.02),e.add(i);const o=new b(gt(.14,.015,.14,.008),new Q({color:592139,roughness:.55}));o.position.set(-.09,.186,0),e.add(o);const a=new b(new yt(.052,.004,8,22),new Se({color:3718648}));a.rotation.x=Math.PI/2,a.position.set(-.09,.195,0),e.add(a);const r=new b(gt(.22,.125,.024,.01),new Q({color:988970,roughness:.3}));r.position.set(.1,.175,.04),r.rotation.x=-Math.PI/3.2,e.add(r);const l=Sn(360,200);l.update((u,f,x)=>{u.fillStyle="#040b16",u.fillRect(0,0,f,x);const v=u.createLinearGradient(25,0,f-20,0);v.addColorStop(0,"#6366f1"),v.addColorStop(.28,"#38bdf8"),v.addColorStop(.52,"#22c55e"),v.addColorStop(.75,"#eab308"),v.addColorStop(1,"#ef4444"),u.fillStyle=v,u.fillRect(25,x-22,f-45,8),u.strokeStyle="#38bdf8",u.lineWidth=2.5,u.beginPath();for(let m=25;m<=f-20;m+=5){const p=x-36-Math.exp(-Math.pow((m-190)/48,2))*80;m===25?u.moveTo(m,p):u.lineTo(m,p)}u.stroke(),u.fillStyle="#e0f2fe",u.font="bold 16px Consolas, monospace",u.fillText("UV-VIS READY • LOAD SAMPLE [E]",22,26)});const c=new b(new Je(.19,.105),new Se({map:l.texture}));c.position.set(.1,.189,.049),c.rotation.x=-Math.PI/3.2,e.add(c);const h={owner:null,worldPos:new w(s.x-.09,s.y+.194,s.z),occupant:null},d={type:"equipment",equipKind:"spectro",name:"UV-Vis Spectrophotometer",badge:"OPTICS 380–750nm",mesh:e,lastScanPeak:null,slot:h,getDetails:()=>h.occupant?`Sample: ${h.occupant.name}
${d.lastScanPeak?`Peak λ_max: ${d.lastScanPeak} nm`:"Press [E] to run wavelength scan"}`:"Place a filled sample vessel on the optical bay and press [E] to scan.",getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant?["[E] Load sample onto optical bay"]:["[E] Run UV-Vis Absorbance Scan"]},interact:u=>{var S,g;if(((S=u.heldItem)==null?void 0:S.type)==="vessel"&&!h.occupant){u.placeHeldInSlot(h);return}if(!h.occupant||h.occupant.mixture.totalVolumeMl<1){u.notify("Place a filled sample vessel on the Spectrophotometer first.","warn");return}const f=h.occupant.mixture,x=f.components||{},v=[];if((x.KMnO4||0)>.2&&v.push([525,1.35,22],[546,1.25,24]),(x.FeSCNComplex||0)>.2&&v.push([462,1.45,36]),(x.CuNH3Complex||0)>.2&&v.push([612,1.38,44]),((x.CuSO4||0)>.5||(x.CuCl2||0)>.5)&&v.push([710,.95,58]),(x.CrO5Blue||0)>.2&&v.push([582,1.42,34]),(x.CoCl2||0)>.2&&v.push([512,.92,30]),(x.CoCl4Complex||0)>.2&&v.push([665,1.36,36]),(x.BrownRingComplex||0)>.2&&v.push([452,1.4,42]),(x.LuminolGlow||0)>.2&&v.push([425,1.5,28]),(x.NiSO4||0)>.4&&v.push([395,.85,32],[655,.65,42]),v.length===0){const y=f.color,T=1-y.r,E=1-y.g,A=1-y.b,P=T>=E&&T>=A?635:E>=T&&E>=A?530:435;v.push([P,Math.min(1.6,.35+f.opacity*1.2),46])}let m=v[0][0],p=0;for(const[y,T]of v)T>p&&(p=T,m=y);d.lastScanPeak=m,l.update((y,T,E)=>{y.fillStyle="#040b16",y.fillRect(0,0,T,E),y.strokeStyle="#1e3a5f",y.lineWidth=1;for(let P=30;P<T;P+=50)y.beginPath(),y.moveTo(P,16),y.lineTo(P,E-28),y.stroke();const A=y.createLinearGradient(25,0,T-15,0);A.addColorStop(0,"#6366f1"),A.addColorStop(.28,"#38bdf8"),A.addColorStop(.52,"#22c55e"),A.addColorStop(.75,"#eab308"),A.addColorStop(1,"#ef4444"),y.fillStyle=A,y.fillRect(25,E-22,T-40,7),y.strokeStyle="#38bdf8",y.lineWidth=3,y.beginPath();for(let P=25;P<=T-15;P+=4){const _=380+(P-25)/(T-40)*370;let M=0;for(const[H,L,k]of v){const V=(_-H)/k;M+=Math.exp(-V*V)*L}M=Math.min(1.85,M);const O=E-32-M*74;P===25?y.moveTo(P,O):y.lineTo(P,O)}y.stroke(),y.fillStyle="#e2e8f0",y.font="bold 16px Consolas, monospace",y.fillText(`λ_max=${m}nm | A=${p.toFixed(2)} | BEER-LAMBERT`,18,22)}),Ke.playBeep(1560),(g=u.unlockAchievement)==null||g.call(u,"spectro_scan"),u.notify(`UV-Vis Scan Complete: Peak absorbance at λ = ${m} nm`)},update:()=>{}};return h.owner=d,Ht(e,d),{entity:d,slot:h}}function $1(s){const e=new $e;e.position.copy(s),Qt(e,.19,.19,.64);const t=new b(new ee(.145,.16,.17,22),new Q({color:11976907,roughness:.68,metalness:.14}));t.position.y=.085,t.castShadow=!0,e.add(t);const n=new b(new ee(.1,.11,.03,12),mt(3359061));n.position.y=.175;for(let x=0;x<6;x++){const v=x/6*Math.PI*2,m=new b(new ee(.015,.015,.034,8),new Q({color:592139,roughness:.6}));m.position.set(Math.cos(v)*.068,.004,Math.sin(v)*.068),n.add(m);const p=new b(new ee(.01,.006,.04,8),Xi());p.position.set(Math.cos(v)*.068,.022,Math.sin(v)*.068),n.add(p);const S=new b(new ee(.011,.011,.006,8),new Q({color:165063,roughness:.35}));S.position.set(Math.cos(v)*.068,.044,Math.sin(v)*.068),n.add(S)}e.add(n);const i=new b(gt(.18,.068,.04,.008),new Q({color:988970,roughness:.3}));i.position.set(0,.06,.145),i.rotation.x=-.35,e.add(i);const o=Sn(240,84);o.update((x,v,m)=>{x.fillStyle="#041224",x.fillRect(0,0,v,m),x.fillStyle="#38bdf8",x.font="bold 24px Consolas, monospace",x.fillText("6000 RPM",14,38),x.fillStyle="#bae6fd",x.font="14px Consolas, monospace",x.fillText("ROTOR LOCKED • READY",14,66)});const a=new b(new Je(.14,.048),new Se({map:o.texture}));a.position.set(0,.064,.166),a.rotation.x=-.35,e.add(a);const r=new Se({color:3718648}),l=new b(new yt(.146,.003,6,28),r);l.rotation.x=Math.PI/2,l.position.y=.172,e.add(l);const c=new $e;c.position.set(0,.175,-.14);const h=[new B(.142,0),new B(.142,.08),new B(.11,.145),new B(.03,.165),new B(.001,.168)],d=new b(new Xt(h,24),Ti());d.position.set(0,0,.14),c.add(d),c.rotation.x=-Math.PI*.48,e.add(c);const u={owner:null,worldPos:new w(s.x,s.y+.185,s.z),occupant:null},f={type:"equipment",equipKind:"centrifuge",name:"Benchtop Centrifuge (6,000 RPM)",badge:"SEPARATION",mesh:e,spinning:!1,spinTimer:0,slot:u,getDetails:()=>`Status: ${f.spinning?`SPINNING 6,000 RPM (${f.spinTimer.toFixed(1)}s)`:"IDLE"}
Sample: ${u.occupant?u.occupant.name:"Rotor Empty"}`,getActions:x=>{var v;return((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant?["[E] Load tube/vessel into rotor"]:["[E] Start / Stop Centrifuge"]},interact:x=>{var v,m;if(((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant){x.placeHeldInSlot(u);return}if(!u.occupant){x.notify("Load a sample vessel into the centrifuge first.","warn");return}f.spinning=!f.spinning,f.spinTimer=f.spinning?4:0,Ke.playBeep(f.spinning?1320:720),f.spinning&&((m=x.unlockAchievement)==null||m.call(x,"centrifuge_spin"),x.notify("Centrifuge spinning up to 6,000 RPM..."))},update:x=>{const v=f.spinning?0:-Math.PI*.45;if(c.rotation.x+=(v-c.rotation.x)*Math.min(1,x*10),f.spinning&&(n.rotation.y+=x*32,u.occupant&&(u.occupant.mesh.rotation.y+=x*32),f.spinTimer-=x,f.spinTimer<=0)){if(f.spinning=!1,u.occupant){u.occupant.mixture.centrifuged=!0;for(const m of u.occupant.mixture.precipitates)m.settledRatio=1;u.occupant.mixture.recomputeVisuals(),u.occupant.updateVisuals()}Ke.playBeep(1640)}}};return u.owner=f,Ht(e,f),{entity:f,slot:u}}function X1(s){const e=new $e;e.position.copy(s),Qt(e,.12,.12,.58);const t=new b(new ee(.075,.095,.11,20),new Q({color:988970,roughness:.38,metalness:.35}));t.position.y=.055,t.castShadow=!0,e.add(t);const n=new b(new ee(.042,.032,.025,18),new Q({color:165063,roughness:.55}));n.position.y=.12,e.add(n);const i={owner:null,worldPos:new w(s.x,s.y+.128,s.z),occupant:null},o={type:"equipment",equipKind:"vortex",name:"Vortex Orbital Mixer (2,800 RPM)",badge:"MIXING",mesh:e,active:!1,slot:i,getDetails:()=>`Status: ${o.active?"MIXING 2,800 RPM":"STANDBY"}
Sample: ${i.occupant?i.occupant.name:"Empty"}`,getActions:a=>{var r;return((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant?["[E] Place tube/vessel on cup"]:["[E] Toggle Vortex Mixing"]},interact:a=>{var r;if(((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant){a.placeHeldInSlot(i),o.active=!0;return}o.active=!o.active,Ke.playBeep(o.active?1420:680),a.notify(`Vortex Mixer ${o.active?"started (2,800 RPM)":"stopped"}.`)},update:(a,r)=>{o.active?(n.position.x=Math.cos(r*55)*.005,n.position.z=Math.sin(r*55)*.005,i.occupant&&(i.occupant.stirRpmReceived=1800,i.occupant.mesh.position.x=i.worldPos.x+n.position.x,i.occupant.mesh.position.z=i.worldPos.z+n.position.z)):(n.position.x=0,n.position.z=0,i.occupant&&(i.occupant.mesh.position.x=i.worldPos.x,i.occupant.mesh.position.z=i.worldPos.z))}};return i.owner=o,Ht(e,o),{entity:o,slot:i}}function tf(s,e="NaOH",t=null){const n=new $e;n.position.copy(s);const i=ct[e]||ct.NaOH,o=new b(gt(.24,.02,.28,.012),Ks(new Q({color:11976907,roughness:.72,metalness:.08}),{tintHex:10135218,strength:.15,roughBoost:.1,scale:5.5}));o.position.y=.01,o.castShadow=!0,n.add(o);const a=new b(gt(.16,.006,.16,.008),new Q({color:12963543,roughness:.68,metalness:.02}));a.position.set(0,.022,.01),n.add(a);const r=new b(new ee(.008,.008,.68,10),mt());r.position.set(0,.35,-.1),n.add(r);const l=new b(new ae(.055,.018,.11),mt(4674921));l.position.set(0,.48,-.045),n.add(l);for(const S of[-.016,.016]){const g=new b(new ae(.008,.022,.026),mt(9741240));g.position.set(S,.48,.01),n.add(g)}const c=new b(new ee(.01,.01,.46,14),Ti());c.position.set(0,.44,.01),n.add(c);const h=new b(new ee(.017,.01,.024,14,1,!0),Ti());h.position.set(0,.68,.01),n.add(h);const d=new $e;d.position.set(0,.235,.01);const u=new b(new ee(.0075,.0075,.4,12),new Q({color:i.color,transparent:!0,opacity:Math.max(.55,i.opacity)}));u.position.y=.2,d.add(u),n.add(d);const f=new b(new ae(.038,.012,.012),new Q({color:e==="KMnO4"?8266446:165063,roughness:.3}));f.position.set(0,.22,.01),n.add(f);const x=new b(new ee(.005,.0022,.032,10),Xi());x.position.set(0,.195,.01),n.add(x);const v=new b(new zt(.0048,8,8),new Se({color:i.color}));v.position.set(0,.17,.01),v.visible=!1,n.add(v),Qt(n,.16,.19,.62);const m={owner:null,worldPos:new w(s.x,s.y+.022,s.z+.01),occupant:null},p={type:"equipment",equipKind:"burette",name:`Titration Burette (${i.formula})`,badge:"TITRATION",mesh:n,remainingMl:50,dispensedMl:0,curvePoints:[],dropAnim:0,slot:m,getDetails:()=>{const S=p.curvePoints.length?`
Curve (${p.curvePoints.length} pts): ${p.curvePoints.slice(-4).map(g=>`${g.vol.toFixed(1)}mL→pH ${g.ph.toFixed(1)}`).join(" | ")}`:"";return`Titrant: ${i.name} (${p.remainingMl.toFixed(2)} mL left • ΔV = ${p.dispensedMl.toFixed(2)} mL)
Flask Below: ${m.occupant?`${m.occupant.name} (pH ${m.occupant.mixture.pH.toFixed(2)})`:"Place flask on white tile"}${S}`},getActions:S=>{var g;return((g=S.heldItem)==null?void 0:g.type)==="vessel"&&!m.occupant?["[E] Place flask under burette"]:[`[E] Drip 2.0 mL ${i.formula}`,"[F] Micro-Drip 0.25 mL","[R] Refill Burette"]},_doDrip:(S,g)=>{if(p.remainingMl<g){p.remainingMl=50,p.dispensedMl=0,p.curvePoints=[],S.notify(`Refilled 50.0 mL Burette with ${i.formula}.`);return}p.remainingMl-=g,p.dispensedMl+=g,p.dropAnim=.25,f.rotation.y+=Math.PI/2,Ke.playPour(),m.occupant?(m.occupant.mixture.addReagent(e,g,22,t),m.occupant.updateVisuals(),p.curvePoints.push({vol:p.dispensedMl,ph:m.occupant.mixture.pH}),p.curvePoints.length>36&&p.curvePoints.shift(),S.notify(`+${g.toFixed(2)} mL ${i.formula} (Total ${p.dispensedMl.toFixed(2)} mL) → pH ${m.occupant.mixture.pH.toFixed(2)}`)):S.notify(`Dripped ${g.toFixed(2)} mL ${i.formula} onto titration plate.`,"warn")},interact:S=>{var g;if(((g=S.heldItem)==null?void 0:g.type)==="vessel"&&!m.occupant){S.placeHeldInSlot(m);return}p._doDrip(S,2)},dripPrecision:S=>{p._doDrip(S,.25)},update:(S,g,y,T)=>{if(d.scale.y=Math.max(.02,p.remainingMl/50),p.dropAnim>0){const E=p.dropAnim;p.dropAnim-=S,v.visible=!0;const A=1-p.dropAnim/.25;v.position.y=.18-A*.11,E>.04&&p.dropAnim<=.04&&T&&m.occupant&&T.trigger("splash",m.worldPos.clone().add(new w(0,.06,0)),i.color,4)}else v.visible=!1}};return m.owner=p,Ht(n,p),{entity:p,slot:m}}function Y1(s){const e=new $e;e.position.copy(s);const t=new Q({color:988970,roughness:.22,metalness:.85}),n=mt(3718648,.2),i=new Yt({color:3718648,emissive:165063,emissiveIntensity:.35,transparent:!0,opacity:.42,roughness:.04,clearcoat:1,envMapIntensity:2}),o=new b(new ee(.068,.068,.032,20,1,!0,-Math.PI*.34,Math.PI*.68),i);o.position.set(0,.024,-.014),e.add(o);const a=new b(new ee(.07,.07,.008,20,1,!0,-Math.PI*.36,Math.PI*.72),t);a.position.set(0,.042,-.014),e.add(a);for(const c of[-1,1]){const h=new b(new ae(.012,.014,.032),n);h.position.set(c*.068,.032,.01),e.add(h);const d=new b(new ae(.006,.009,.125),t);d.position.set(c*.068,.032,-.055),e.add(d)}const r=new b(new zt(.0045,8,8),new Se({color:3718648}));r.position.set(.071,.035,.024),e.add(r);const l={type:"smartglasses",name:"Northwind AI Smart Glasses",badge:"AR VISOR",mesh:e,getDetails:()=>`Wearable Sci-Fi AR Lab Assistant Glasses
Projects live 3D holographic waypoints, telemetry, reaction previews & step guidance.`,getActions:()=>["[E] Put On AI Smart Glasses"],interact:c=>{c.wearSmartGlasses(l)}};return Ht(e,l),l}function Z1(s){const e=new $e;e.position.copy(s);const t=new b(gt(.24,.12,.24,.012),new Q({color:1975600,roughness:.38,metalness:.38}));t.position.y=.06,t.castShadow=!0,e.add(t);const n=new b(new Je(.18,.036),new Se({map:ii("MELT-PT // 400°C","CAPILLARY OPTICAL BLOCK","#f97316",["RAMP","HOLD","READ"])}));n.position.set(0,.022,.121),e.add(n);const i=new b(new ee(.055,.06,.022,24),mt(4674921));i.position.set(0,.128,-.02),e.add(i);const o=new b(new yt(.048,.004,8,24),new Se({color:16347926}));o.rotation.x=Math.PI/2,o.position.set(0,.139,-.02),e.add(o);const a=Sn(300,120),r=new b(new Je(.16,.055),new Se({map:a.texture}));r.position.set(0,.075,.121),e.add(r);const l={owner:null,worldPos:new w(s.x,s.y+.14,s.z-.02),occupant:null},c={type:"equipment",equipKind:"melting",name:"Digital Thermal / Boiling Analyzer",badge:"THERMAL",mesh:e,heating:!1,slot:l,getDetails:()=>`Heating Ramp: ${c.heating?"ACTIVE (150 W)":"STANDBY"}
Sample: ${l.occupant?`${l.occupant.name} (${l.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:h=>{var d;return((d=h.heldItem)==null?void 0:d.type)==="vessel"&&!l.occupant?["[E] Place sample on thermal block"]:["[E] Toggle Thermal Ramp"]},interact:h=>{var d;if(((d=h.heldItem)==null?void 0:d.type)==="vessel"&&!l.occupant){h.placeHeldInSlot(l);return}c.heating=!c.heating,Ke.playBeep(c.heating?1240:660),h.notify(`Thermal Analyzer ${c.heating?"ramping temperature":"stopped"}.`)},update:(h,d)=>{if(c.heating&&l.occupant&&(l.occupant.heatReceivedWatts=340),Math.floor(d*5)!==Math.floor((d-h)*5)){const u=l.occupant?l.occupant.mixture.temperature:22;a.update((f,x,v)=>{f.fillStyle="#091018",f.fillRect(0,0,x,v),f.fillStyle=c.heating?"#f59e0b":"#38bdf8",f.font="bold 34px Consolas, monospace",f.fillText(`${u.toFixed(1)} °C`,20,56),f.fillStyle="#94a3b8",f.font="16px Segoe UI, sans-serif",f.fillText(c.heating?"RAMPING • THERMAL":"IDLE • READY",20,96)})}}};return l.owner=c,Ht(e,c),{entity:c,slot:l}}function J1(s,e){const t=new $e;t.position.copy(s),Qt(t,.18,.16,.62);const n=new b(gt(.28,.14,.24,.014),new Q({color:1315864,roughness:.32,metalness:.52}));n.position.y=.07,n.castShadow=!0,t.add(n);const i=new b(gt(.284,.016,.244,.004),new Q({color:14427686,roughness:.28}));i.position.y=.142,t.add(i);const o=new b(new Je(.22,.042),new Se({map:ii("UNKNOWN-ID // QUAL","SALT & ANION ASSAY","#ef4444",["SAMPLE","VERIFY","HINT"])}));o.position.set(0,.098,.121),t.add(o);const a=Sn(300,120);a.update((c,h,d)=>{c.fillStyle="#09090b",c.fillRect(0,0,h,d),c.fillStyle="#ef4444",c.font="bold 24px Consolas, monospace",c.fillText("JEE UNKNOWN [?]",20,46),c.fillStyle="#f4f4f5",c.font="16px Segoe UI, sans-serif",c.fillText("PRESS [E] TO DISPENSE",20,88)});const r=new b(new Je(.2,.08),new Se({map:a.texture}));r.position.set(0,.075,.122),t.add(r);const l={type:"equipment",equipKind:"mystery",name:"JEE Unknown Salt Generator [?]",badge:"CHALLENGE",mesh:t,getDetails:()=>`Generates a blind Unknown Salt sample in a clean beaker.
Test it with reagents, Flame Loop & pH meter, then submit your answer in Lab Book [L]!`,getActions:()=>["[E] Generate Blind Mystery Salt Beaker"],interact:c=>{Ke.playBeep(1520),e&&e(c)},update:()=>{}};return Ht(t,l),l}function nf(s,e=3){const t=new $e;t.position.copy(s),Qt(t,.14,.06,.52);const n=new Q({color:1975600,roughness:.35,metalness:.65}),i=mt(13358561,.25),o=new Q({color:959977,roughness:.5}),a=e===3?.07:.08,r=Math.max(.18,e*a+.05),l=new b(gt(r,.012,.07,.008),n);l.position.y=.006,t.add(l);for(const u of[-.025,.025]){const f=new b(gt(r,.008,.016,.004),n);f.position.set(0,.095,u),t.add(f)}const c=[],h=-((e-1)*a)/2;for(let u=0;u<e;u++){const f=h+u*a,x=new b(new yt(.018,.0032,8,20),i);x.rotation.x=Math.PI/2,x.position.set(f,.095,0),t.add(x);const v=new b(new yt(.014,.0028,6,16),o);v.rotation.x=Math.PI/2,v.position.set(f,.013,0),t.add(v),c.push({owner:null,worldPos:new w(s.x+f,s.y+.012,s.z),occupant:null})}for(const u of[-r/2+.012,r/2-.012]){const f=new b(new ee(.0055,.0055,.092,10),i);f.position.set(u,.052,0),t.add(f)}const d={type:"equipment",equipKind:"rack",name:`Test Tube Holder Rack (${e}-Slot)`,badge:"GLASSWARE RACK",mesh:t,slots:c,getDetails:()=>`Capacity: ${c.filter(u=>u.occupant).length} / ${e} test tubes seated cleanly.
Hold a Test Tube & press [E] to rack it safely!`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.kind)==="testtube"?["[E] Snap Test Tube into Rack Ring"]:["Hold a Test Tube & press [E] to store"]},interact:u=>{var x;const f=c.find(v=>!v.occupant);((x=u.heldItem)==null?void 0:x.kind)==="testtube"&&f?u.placeHeldInSlot(f):u.notify(f?"Hold a Test Tube to snap it into an open rack ring.":"Test Tube Rack is currently full.","warn")}};return c.forEach(u=>{u.owner=d}),Ht(t,d),t.userData.rackEntity=d,t}function j1(s){const e=new $e;e.position.copy(s),Qt(e,.17,.18,.62);const t=new b(gt(.26,.09,.28,.012),new Q({color:988970,roughness:.32,metalness:.55}));t.position.y=.045,t.castShadow=!0,e.add(t);const n=new b(new Je(.2,.055),new Q({map:Ko(),roughness:.5,metalness:.4}));n.rotation.y=Math.PI/2,n.position.set(.131,.045,0),e.add(n);const i=new b(new Je(.18,.042),new Se({map:ii("CRYO-BATH // -20°C","PELTIER CHILLER","#38bdf8",["COOL","SET"])}));i.position.set(0,.045,.141),e.add(i);const o=new Q({color:12248829,emissive:165063,emissiveIntensity:.15,roughness:.18,metalness:.4}),a=new b(new ee(.088,.092,.018,22),o);a.position.set(0,.096,-.02),e.add(a);const r=new b(new yt(.092,.006,8,24),new Q({color:14742270,roughness:.85}));r.rotation.x=Math.PI/2,r.position.set(0,.095,-.02),e.add(r);const l=Sn(280,110),c=new b(new Je(.16,.052),new Se({map:l.texture}));c.position.set(0,.048,.141),e.add(c);const h={owner:null,worldPos:new w(s.x,s.y+.105,s.z-.02),occupant:null},d={type:"equipment",equipKind:"chiller",name:"Peltier Cryo Ice-Bath Chiller (-2 °C)",badge:"CRYOGENIC",mesh:e,active:!1,slot:h,getDetails:()=>`Cryo Stage: ${d.active?"COOLING (-2 °C Active)":"STANDBY"}
Vessel: ${h.occupant?`${h.occupant.name} (${h.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant?["[E] Place vessel on cryo stage"]:[`[E] ${d.active?"Disable":"Activate"} Cryo Chiller (-2 °C)`]},interact:u=>{var f;if(((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant){u.placeHeldInSlot(h),d.active=!0;return}d.active=!d.active,Ke.playBeep(d.active?1080:620),u.notify(`Peltier Cryo Chiller ${d.active?"cooling to -2 °C":"on standby"}.`)},update:(u,f)=>{if(o.emissiveIntensity+=((d.active?.55:.05)-o.emissiveIntensity)*Math.min(1,u*4),d.active&&h.occupant&&(h.occupant.heatReceivedWatts=-460),Math.floor(f*5)!==Math.floor((f-u)*5)){const x=h.occupant?h.occupant.mixture.temperature:22;l.update((v,m,p)=>{v.fillStyle="#041322",v.fillRect(0,0,m,p),v.fillStyle=d.active?"#38bdf8":"#94a3b8",v.font="bold 34px Consolas, monospace",v.fillText(`${x.toFixed(1)} °C`,18,54),v.font="15px Segoe UI, sans-serif",v.fillText(d.active?"CRYO ACTIVE • -2.0 °C":"STANDBY • CHILLER",18,92)})}}};return h.owner=d,Ht(e,d),{entity:d,slot:h}}function Q1(s){const e=new $e;e.position.copy(s),Qt(e,.14,.14,.58);const t=new b(gt(.22,.02,.22,.012),new Q({color:1975600,roughness:.45,metalness:.4}));t.position.y=.01,e.add(t);const n=[new B(.001,.02),new B(.058,.022),new B(.058,.04),new B(.022,.135),new B(.022,.175)],i=new b(new Xt(n,24),Ti());e.add(i);const o=new b(new ee(.006,.006,.04,8),Ti());o.rotation.z=Math.PI/2,o.position.set(.04,.145,0),e.add(o);const a=new vs([new w(.06,.145,0),new w(.11,.09,-.04),new w(.12,.02,-.08)]),r=new b(new Ri(a,10,.0055,8,!1),new Q({color:592139,roughness:.85}));e.add(r);const l=new b(new ee(.042,.014,.055,20),ju());l.position.set(0,.205,0),e.add(l);const c=new b(new ee(.038,.038,.003,18),new Q({color:12766164,roughness:.92}));c.position.set(0,.233,0),e.add(c);const h={type:"equipment",equipKind:"filter",name:"Büchner Vacuum Filtration Unit",badge:"FILTRATION",mesh:e,getDetails:()=>`Separates insoluble crystals & precipitates from aqueous filtrate.
Aim while holding a vessel containing precipitate and press [E] to filter!`,getActions:d=>{var u;return((u=d.heldItem)==null?void 0:u.type)==="vessel"?["[E] Vacuum Filter Held Suspension"]:["Hold a vessel with precipitate & press [E]"]},interact:d=>{var x;if(((x=d.heldItem)==null?void 0:x.type)!=="vessel"){d.notify("Hold a beaker/flask with precipitate and press [E] to vacuum-filter.","warn");return}const u=d.heldItem.mixture;if(u.precipitates.length===0){d.notify("No precipitate present in vessel to filter.","warn");return}const f=u.precipitates.map(v=>`${v.formula} (${v.grams.toFixed(2)} g)`).join(", ");c.material.color.setHex(u.precipitates[0].color),u.precipitates=[],u.recomputeVisuals(),d.heldItem.updateVisuals(),d.updateHeldHud(),Ke.playPour(),d.notify(`Vacuum filtered clear! Collected solid cake on filter: ${f}`,"rxn")},update:()=>{}};return Ht(e,h),h}function ey(s){const e=new $e;e.position.copy(s),Qt(e,.14,.18,.62);const t=new Q({color:12240078,roughness:.62,metalness:.12}),n=new Q({color:988970,roughness:.32,metalness:.45}),i=mt(13358561,.18),o=new b(gt(.19,.038,.25,.014),t);o.position.y=.019,o.castShadow=!0,e.add(o);const a=new b(new ae(.16,.008,.22),n);a.position.y=.004,e.add(a);const r=new b(gt(.056,.26,.075,.012),t);r.position.set(0,.15,-.08),r.castShadow=!0,e.add(r);const l=new b(gt(.058,.055,.14,.01),t);l.position.set(0,.27,-.03),e.add(l);for(const T of[-.04,.04]){const E=new b(new ee(.022,.022,.018,18),n);E.rotation.z=Math.PI/2,E.position.set(T,.11,-.07),e.add(E);const A=new b(new ee(.012,.012,.026,16),i);A.rotation.z=Math.PI/2,A.position.set(T*1.15,.11,-.07),e.add(A)}const c=new b(new ee(.028,.032,.018,20),n);c.position.set(0,.235,.02),e.add(c);const h=new b(new Je(.14,.028),new Se({map:ii("OPTICS // 1000X","TRINOCULAR LAB","#38bdf8",["LED","SCAN"])}));h.position.set(0,.02,.126),e.add(h);const d=new b(new ae(.075,.06,.13),t);d.position.set(0,.275,-.02),e.add(d);for(const T of[-.018,.018]){const E=new b(new ee(.011,.012,.085,10),n);E.rotation.x=Math.PI/3.8,E.position.set(T,.315,.06),e.add(E)}const u=new b(new ee(.026,.026,.018,14),i);u.position.set(0,.238,.01),e.add(u);for(let T=0;T<3;T++){const E=T/3*Math.PI*2,A=new b(new ee(.007,.005,.042,8),i);A.position.set(Math.cos(E)*.015,.212,.01+Math.sin(E)*.015),e.add(A)}const f=new b(new ae(.14,.012,.13),n);f.position.set(0,.128,.005),e.add(f);const x=new b(new ee(.016,.016,.006,14),new Se({color:3718648}));x.position.set(0,.038,.005),e.add(x);for(const T of[-.036,.036]){const E=new b(new ee(.02,.02,.014,12),n);E.rotation.z=Math.PI/2,E.position.set(T,.095,-.08),e.add(E)}const v=new b(new ae(.04,.16,.04),n);v.position.set(.22,.08,-.04),e.add(v);const m=new b(new ae(.24,.16,.018),n);m.position.set(.22,.19,-.03),e.add(m);const p=Sn(300,200),S=new b(new Je(.215,.14),new Se({map:p.texture}));S.position.set(.22,.19,-.019),e.add(S);const g=(T="OPTICAL IDLE • 400×",E="#38bdf8",A=12)=>{p.update((P,_,M)=>{P.fillStyle="#030c18",P.fillRect(0,0,_,M),P.strokeStyle="rgba(56,189,248,0.22)",P.beginPath(),P.arc(_/2,M/2+8,68,0,Math.PI*2),P.stroke();for(let O=0;O<A;O++){const H=75+O*53%150,L=50+O*37%100;P.fillStyle=E,P.fillRect(H,L,8,18)}P.fillStyle="#e0f2fe",P.font="bold 14px Consolas, monospace",P.fillText(T,12,20)})};g();const y={type:"equipment",equipKind:"microscope",name:"Digital Trinocular Microscope (1000×)",badge:"MICROSCOPY",mesh:e,lastSample:"Ready (No slide)",getDetails:()=>`Magnification: 1000× Oil Immersion
Last Scan: ${y.lastSample}
Hold a vessel with crystals/precipitate & press [E] to image!`,getActions:T=>{var E;return((E=T.heldItem)==null?void 0:E.type)==="vessel"?["[E] Image Held Sample Crystal Morphology"]:["[E] Scan Stage Calibration Slide"]},interact:T=>{var E;if(Ke.playScanLock(),((E=T.heldItem)==null?void 0:E.type)==="vessel"){const A=T.heldItem.mixture.precipitates[0],P=A?`#${A.color.toString(16).padStart(6,"0")}`:"#38bdf8";y.lastSample=A?`${A.formula} Crystals (${A.grams.toFixed(2)}g)`:`${T.heldItem.name} Solution`,g(`LIVE 1000×: ${A?A.formula:"AQUEOUS"}`,P,A?24:6),T.notify(`Microscope 1000× Imaging: ${y.lastSample}`,"rxn")}else y.lastSample="Grid Micrometer Calibrated",g("CALIBRATED • 10 µm/DIV","#34d399",16),T.notify("Digital Microscope calibrated (1000× Plan Apochromat).")},update:()=>{}};return Ht(e,y),y}function ty(s){const e=new $e;e.position.copy(s),Qt(e,.25,.22,.68);const t=new Q({color:12240078,roughness:.64,metalness:.12}),n=new Q({color:1976635,roughness:.32,metalness:.48}),i=[["PUMP-A // BINARY","240 BAR • 1.2 mL/min"],["AUTOSAMPLER","96-VIAL CAROUSEL"],["COLUMN OVEN","40.0 °C • C18 RP"],["UV-PDA + MS","254 nm / TIC SCAN"]];for(let d=0;d<4;d++){const u=new b(gt(.42,.1,.36,.012),t);u.position.y=.052+d*.106,u.castShadow=!0,e.add(u);const f=new b(gt(.386,.082,.016,.005),n);f.position.set(0,.052+d*.106,.18),e.add(f);const x=new b(new Je(.17,.056),new Se({map:ii(i[d][0],i[d][1],"#38bdf8",["RUN","PURGE"])}));x.position.set(-.095,.052+d*.106,.189),e.add(x);const v=new b(new Je(.28,.068),new Q({map:Ko(),roughness:.5,metalness:.4}));v.rotation.y=Math.PI/2,v.position.set(.211,.052+d*.106,0),e.add(v)}const o=new b(new ee(.0045,.0045,.44,10),mt(14870768,.15));o.position.set(-.18,.25,.186),e.add(o);const a=new b(gt(.4,.022,.32,.006),n);a.position.y=.435,e.add(a);for(let d=0;d<3;d++){const u=new b(new ee(.036,.036,.12,16),Ju(d===1?"amber":"clear"));u.position.set(-.11+d*.11,.505,0),e.add(u);const f=new b(new ee(.016,.016,.018,12),new Q({color:d===0?165063:14427686,roughness:.3}));f.position.set(-.11+d*.11,.574,0),e.add(f)}const r=Sn(340,140),l=new b(new Je(.18,.072),new Se({map:r.texture}));l.position.set(.095,.265,.192),e.add(l);const c=(d="HPLC READY • 1.2 mL/min",u=[.4,.2])=>{r.update((f,x,v)=>{f.fillStyle="#040d18",f.fillRect(0,0,x,v),f.strokeStyle="#38bdf8",f.lineWidth=2.5,f.beginPath();for(let m=14;m<x-14;m+=3){let p=v-22;u.forEach((S,g)=>{const y=70+g*72,T=(m-y)/14;p-=Math.exp(-T*T)*(S*85)}),m===14?f.moveTo(m,p):f.lineTo(m,p)}f.stroke(),f.fillStyle="#e2e8f0",f.font="bold 15px Consolas, monospace",f.fillText(d,12,22)})};c();const h={type:"equipment",equipKind:"hplc",name:"HPLC–MS Analytical Chromatograph Stack",badge:"CHROMATOGRAPHY",mesh:e,getDetails:()=>`Dual-Pump High-Performance Liquid Chromatograph
Hold a sample vessel and press [E] to run a multi-component separation!`,getActions:d=>{var u;return((u=d.heldItem)==null?void 0:u.type)==="vessel"?["[E] Inject Sample into HPLC–MS"]:["[E] Run Baseline Purge"]},interact:d=>{var u;if(Ke.playBeep(1480),((u=d.heldItem)==null?void 0:u.type)==="vessel"){const f=Object.keys(d.heldItem.mixture.components),x=f.slice(0,4).map((v,m)=>.35+m*37%55/100);c(`INJECT: ${f.length} SPECIES`,x.length?x:[.25]),d.notify(`HPLC Chromatogram: Resolved ${f.length} chemical components (${f.join(", ")||"Blank"}).`,"rxn")}else c("PURGE OK • 240 BAR",[.15]),d.notify("HPLC Pump Pressure 240 bar — Column equilibrated.")},update:()=>{}};return Ht(e,h),h}function ny(s){const e=new $e;e.position.copy(s);const t=new Q({color:12108492,roughness:.62,metalness:.28}),n=new Q({color:988970,roughness:.35}),i=new b(gt(.46,.56,.04,.01),t);i.position.set(0,.28,-.18),e.add(i);for(const v of[-.22,.22]){const m=new b(gt(.03,.56,.4,.01),t);m.position.set(v,.28,0),e.add(m)}const o=new b(new Je(.32,.36),new Q({map:Ko(),roughness:.48,metalness:.45}));o.rotation.y=Math.PI/2,o.position.set(.236,.28,0),e.add(o);const a=new b(gt(.46,.1,.4,.012),n);a.position.set(0,.52,0),e.add(a);const r=new b(gt(.46,.04,.4,.01),t);r.position.set(0,.02,0),e.add(r);const l=new b(new Je(.18,.065),new Se({map:ii("CO2 INCUBATOR","HEPA / WATER-JACKET","#38bdf8",["TEMP","CO2"])}));l.position.set(-.115,.52,.202),e.add(l);const c=new b(new Je(.38,.42),new Se({color:805486,transparent:!0,opacity:.72}));c.position.set(0,.25,-.15),e.add(c);for(const v of[.14,.26,.38]){const m=new b(new ae(.38,.008,.32),mt());m.position.set(0,v,0),e.add(m);const p=new b(new ee(.038,.038,.014,16),Xi());p.position.set(-.08+v*1.4%.16,v+.012,.02),e.add(p)}const h=new b(new ae(.4,.42,.015),Ti());h.position.set(0,.25,.19),e.add(h);const d=new b(new ee(.008,.008,.22,12),mt(14870768,.12));d.position.set(.175,.25,.212),e.add(d);const u=Sn(280,90),f=new b(new Je(.21,.065),new Se({map:u.texture}));f.position.set(.105,.52,.205),e.add(f);const x={type:"equipment",equipKind:"incubator",name:"CO₂ Thermal Incubator (37 °C)",badge:"INCUBATOR",mesh:e,highTemp:!1,updateLcd(){u.update((v,m,p)=>{v.fillStyle="#041222",v.fillRect(0,0,m,p),v.fillStyle="#38bdf8",v.font="bold 28px Consolas, monospace",v.fillText(x.highTemp?"55.0 °C • KINETIC":"37.0 °C • 5% CO₂",14,54)})},getDetails:()=>`Chamber: ${x.highTemp?"55.0 °C Kinetics Mode":"37.0 °C / 5.0% CO₂"}
Maintains precision uniform thermal environment.`,getActions:()=>["[E] Toggle 37 °C / 55 °C Incubation"],interact:v=>{x.highTemp=!x.highTemp,x.updateLcd(),Ke.playBeep(1120),v.notify(`CO₂ Incubator set to ${x.highTemp?"55.0 °C Kinetic Mode":"37.0 °C Standard Mode"}.`)},update:()=>{}};return x.updateLcd(),Ht(e,x),x}function iy(s){const e=new $e;e.position.copy(s),Qt(e,.28,.26,.7);const t=mt(13751771,.24),n=new Q({color:988970,roughness:.35}),i=new b(gt(.48,.56,.45,.018),t);i.position.y=.28,i.castShadow=!0,e.add(i);const o=new b(gt(.45,.1,.02,.006),n);o.position.set(0,.48,.222),e.add(o);const a=new b(new Je(.26,.072),new Se({map:ii("AUTOCLAVE // 121°C","15 PSI SATURATED STEAM","#38bdf8",["STERILIZE","EXHAUST","DRY"])}));a.position.set(-.075,.48,.233),e.add(a);const r=new b(new Je(.32,.34),new Q({map:Ko(),roughness:.5,metalness:.45}));r.rotation.y=Math.PI/2,r.position.set(.241,.27,0),e.add(r);const l=new b(new ee(.024,.028,.045,16),mt(9741240));l.position.set(-.14,.58,-.06),e.add(l);const c=new b(new yt(.165,.016,12,32),n);c.position.set(0,.24,.222),e.add(c);const h=new $e;h.position.set(-.2,.24,.23);const d=new b(new ee(.16,.16,.036,28),mt(9741240,.18));d.rotation.x=Math.PI/2,d.position.set(.2,0,0),h.add(d);const u=new b(new ee(.125,.125,.04,24),t);u.rotation.x=Math.PI/2,u.position.set(.2,0,.004),h.add(u);const f=new b(new yt(.065,.009,10,22),n);f.position.set(.2,0,.034),h.add(f);for(let p=0;p<3;p++){const S=new b(new ae(.12,.01,.01),mt(14870768));S.rotation.z=p*Math.PI/3,S.position.set(.2,0,.034),h.add(S)}e.add(h);const x=new b(new ee(.038,.038,.022,18),mt(14870768));x.rotation.x=Math.PI/2,x.position.set(.14,.48,.228),e.add(x);const v=new b(new ni(.032,18),new Se({map:ii("15 PSI","OK","#22c55e",[])}));v.position.set(.14,.48,.241),e.add(v);const m={type:"equipment",equipKind:"autoclave",name:"Steam Sterilization Autoclave (121 °C)",badge:"STERILIZER",mesh:e,running:!1,timer:0,getDetails:()=>`Chamber: ${m.running?`121 °C • 15 PSI (${m.timer.toFixed(1)}s)`:"STANDBY — Ready"}
Press [E] to sterilize held vessel or purge steam!`,getActions:()=>["[E] Run 121 °C Steam Sterilization"],interact:p=>{var S;m.running=!0,m.timer=3.2,Ke.playIgnite(),(S=p.heldItem)!=null&&S.mixture&&(p.heldItem.mixture.temperature=98,p.heldItem.updateVisuals()),p.notify("Autoclave sealed: Injecting 121 °C saturated steam at 15 PSI...","rxn")},update:(p,S,g,y)=>{const T=m.running?0:-Math.PI*.32;if(h.rotation.y+=(T-h.rotation.y)*Math.min(1,p*8),m.running&&(m.timer-=p,m.timer<=0&&(m.running=!1,Ke.playFizz(),y))){const E=new w;e.getWorldPosition(E),E.y+=.36,y.trigger("vaporPlume",E,16317180,1)}}};return Ht(e,m),m}function sy(s,e=null){const t=new $e;t.position.copy(s),Qt(t,.25,.16,.65);const n=new Q({color:988970,roughness:.34,metalness:.45}),i=mt(),o=new b(gt(.2,.11,.2,.016),n);o.position.set(-.14,.055,0),o.castShadow=!0,t.add(o);const a=new b(new Je(.16,.044),new Se({map:ii("DISTILL // 78.3°C","LIEBIG CONDENSER RIG","#f97316",["REFLUX","DISTILL"])}));a.position.set(-.14,.055,.101),t.add(a);const r=new Se({color:16347926,transparent:!0,opacity:.12}),l=new b(new ee(.068,.05,.03,20),r);l.position.set(-.14,.12,0),t.add(l);const c=[new B(.001,0),new B(.058,.038),new B(.064,.088),new B(.022,.13),new B(.022,.21)],h=new b(new Xt(c,24),Ti());h.position.set(-.14,.12,0),t.add(h);const d=new Q({color:12248829,transparent:!0,opacity:.55,roughness:.15}),u=new b(new zt(.054,18,12,0,Math.PI*2,Math.PI*.35,Math.PI*.65),d);u.position.set(-.14,.185,0),t.add(u);const f=new b(new ee(.007,.007,.44,10),i);f.position.set(.04,.22,-.07),t.add(f);const x=new $e;x.position.set(-.01,.275,0),x.rotation.z=-Math.PI/6.5;const v=new b(new ee(.008,.008,.29,12),Xi());v.rotation.z=Math.PI/2,x.add(v);const m=new b(new ee(.02,.02,.22,16),new Yt({color:8246268,transparent:!0,opacity:.38,roughness:.05,clearcoat:1}));m.rotation.z=Math.PI/2,x.add(m);for(const T of[-.085,.085]){const E=new b(new ee(.005,.005,.024,8),i);E.position.set(T,.024,0),x.add(E)}t.add(x);const p=new b(gt(.14,.016,.14,.01),n);p.position.set(.16,.008,0),t.add(p);const S=new b(new zt(.005,8,8),new Se({color:14742270}));S.position.set(.14,.19,0),S.visible=!1,t.add(S);const g={owner:null,worldPos:new w(s.x+.16,s.y+.018,s.z),occupant:null},y={type:"equipment",equipKind:"distill",name:"Liebig Reflux & Fractional Distillation Rig",badge:"DISTILLATION",mesh:t,running:!1,timer:0,slot:g,getDetails:()=>`Condenser Coolant: FLOWING (14 °C) | Status: ${y.running?`DISTILLING (${y.timer.toFixed(1)}s left)`:"STANDBY"}
Load an Ethanol/Acetic Acid mixture or place a receiving flask [E].`,getActions:T=>{var E;return((E=T.heldItem)==null?void 0:E.type)==="vessel"&&!g.occupant?["[E] Place Receiving Flask under Condenser"]:[`[E] ${y.running?"Stop":"Run"} 78 °C Reflux / Distillation Cycle`]},interact:T=>{var E;if(((E=T.heldItem)==null?void 0:E.type)==="vessel"&&!g.occupant){T.placeHeldInSlot(g);return}y.running=!y.running,y.running?(y.timer=4.5,Ke.playIgnite(),T.notify("Heating Mantle Active (78.3 °C): Vapor condensing down Liebig jacket...","rxn")):Ke.playBeep(640)},update:(T,E,A,P)=>{if(r.opacity+=((y.running?.72:.08)-r.opacity)*Math.min(1,T*6),y.running){if(y.timer-=T,S.visible=!0,S.position.y=.21-E*2.4%1*.12,y.timer<=0){if(y.running=!1,S.visible=!1,Ke.playPour(),g.occupant){const _=g.occupant.mixture,M=_.has("Ethanol",1)||_.has("CH3COOH",1);_.addReagent("Ethanol",18,52,e),_.lastEquation=M?"CH₃COOH + C₂H₅OH —[Liebig Reflux, 78°C]→ CH₃COOC₂H₅ (Pure Distillate) + H₂O":"Ethanol Fractional Distillation (78.3 °C Azeotrope Collected)",g.occupant.updateVisuals(),e&&e(`Distillate Collected: ${_.lastEquation}`,"rxn",null,_.lastEquation)}if(P){const _=new w;t.getWorldPosition(_),_.y+=.28,P.trigger("vaporPlume",_,14742270,1)}}}else S.visible=!1}};return g.owner=y,Ht(t,y),{entity:y,slot:g}}function oy(s){const e=new $e;e.position.copy(s);const t=new b(gt(.03,.022,.11,.006),new Q({color:1976635,roughness:.42}));t.position.set(0,.011,0),e.add(t);const n=Sn(200,90);n.update((r,l,c)=>{r.fillStyle="#041222",r.fillRect(0,0,l,c),r.fillStyle="#38bdf8",r.font="bold 34px Consolas, monospace",r.fillText("22.0 °C",18,56)});const i=new b(new Je(.024,.045),new Se({map:n.texture}));i.rotation.x=-Math.PI/2,i.position.set(0,.023,-.015),e.add(i);const o=new b(new ee(.0018,.0012,.14,8),mt(14870768,.12));o.rotation.x=Math.PI/2,o.position.set(0,.011,-.12),e.add(o);const a={type:"thermocouple",name:"K-Type Digital Thermocouple & Stir Probe",badge:"TEMP PROBE",mesh:e,lastTemp:22,placedSlot:null,measureVessel(r,l){const c=r.mixture.temperature;a.lastTemp=c,r.stirRpmReceived=550,r.mixture.evaluateReactions(l.onReaction),r.mixture.recomputeVisuals(),r.updateVisuals(),n.update((h,d,u)=>{h.fillStyle="#041222",h.fillRect(0,0,d,u),h.fillStyle=c>65?"#f97316":c<10?"#38bdf8":"#34d399",h.font="bold 34px Consolas, monospace",h.fillText(`${c.toFixed(1)} °C`,16,56)}),Ke.playBeep(1340),l.notify(`Thermocouple Probe Stir & Read (${r.name}): ${c.toFixed(1)} °C • pH ${r.mixture.pH.toFixed(2)}`)},getDetails:()=>`Range: -50 °C to +1200 °C (±0.1 °C)
Last Reading: ${a.lastTemp.toFixed(1)} °C
Pick up [E], then aim at any vessel & press [F] to stir & measure temperature!`,getActions:()=>["[E] Pick up / Place Thermocouple","[F] Stir & Measure Vessel Temp"]};return Ht(e,a),a}const ll=[1,2.5,5,10,25,50];class ay{constructor(e,t,n,i,o,a){var z,he,Me;this.camera=e,this.scene=t,this.domElement=n,this.colliders=i.colliders,this.placeSurfaces=i.placeSurfaces,this.benchRects=i.benchRects||[],this.entities=o,this.onReaction=a,this.camera.position.set(0,1.66,2.25),this.yaw=0,this.pitch=-.14,this.targetYaw=0,this.targetPitch=-.14,this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.velocity=new w,this.walkPhase=0,this.keys=new Set,this.isLocked=!1,this.hasEntered=!1,this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.heldItem=null,this.aimedEntity=null,this.aimedPoint=null,this.aimedSurface=null,this.pourTilt=0,this.swirlAnim=0,this.pourStepIdx=4,this.vfxSystem=null,this.cutsceneEl=document.getElementById("cutscene-bars"),this.cutsceneCapEl=document.getElementById("cutscene-caption"),this.detailEl=document.getElementById("ar-detail-modal"),this.arLookBar=document.getElementById("ar-look-bar"),this.arLookName=document.getElementById("ar-look-name"),this.glassesOwned=!1,this.visorOn=!1,this.activeExperiment=null,this.activeStepIdx=0,this.manualGpsTarget=null,this.lastReactionSummary="",this.unlockedAch=new Set(JSON.parse(localStorage.getItem("alchemia_ach")||"[]")),this.xp=Number(localStorage.getItem("alchemia_xp")||"0"),this.onAchievementChange=null,this.raycaster=new s1,this.raycaster.far=4.6,this.pointerNdc=new B(0,0),this.placeRing=new b(new Fn(.045,.062,24),new Se({color:16777215,side:Pt,transparent:!0,opacity:.85})),this.placeRing.rotation.x=-Math.PI/2,this.placeRing.visible=!1,this.scene.add(this.placeRing),this.aimHalo=new b(new Fn(.055,.068,24),new Se({color:15680580,side:Pt,transparent:!0,opacity:.9})),this.aimHalo.rotation.x=-Math.PI/2,this.aimHalo.visible=!1,this.scene.add(this.aimHalo);const r=document.createElement("canvas");r.width=64,r.height=128;const l=r.getContext("2d"),c=l.createLinearGradient(0,0,64,0);c.addColorStop(0,"rgba(255,255,255,0.28)"),c.addColorStop(.28,"rgba(255,255,255,0.92)"),c.addColorStop(.55,"rgba(255,255,255,0.68)"),c.addColorStop(.85,"rgba(255,255,255,0.95)"),c.addColorStop(1,"rgba(255,255,255,0.25)"),l.fillStyle=c,l.fillRect(0,0,64,128);for(let pe=0;pe<128;pe+=16)l.fillStyle="rgba(255,255,255,0.35)",l.fillRect(0,pe,64,4),l.fillStyle="rgba(200,220,240,0.22)",l.fillRect(0,pe+8,64,5);this.pourStreamTex=new Mt(r),this.pourStreamTex.wrapS=kt,this.pourStreamTex.wrapT=kt,this.pourStreamTex.repeat.set(1,3.2),this.pourStreamMat=new Yt({color:14870768,map:this.pourStreamTex,transparent:!0,opacity:.86,roughness:.04,metalness:.02,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1}),this.pourStream=new b(new qt,this.pourStreamMat),this.pourStream.visible=!1,this.scene.add(this.pourStream),this.pourTargetVessel=null,this.pourSplashColor=14870768,this.pourSplashAccum=0,this.pourTimer=0,this.pourDuration=.95,this.gloveGroup=new $e;const h=document.createElement("canvas");h.width=128,h.height=128;const d=h.getContext("2d");d.fillStyle="#0c4a6e",d.fillRect(0,0,128,128);for(let pe=0;pe<900;pe++){const ke=pe*73%128,Ye=pe*41%128,Y=.03+pe%5*.012;d.fillStyle=pe%2===0?`rgba(255,255,255,${Y})`:`rgba(0,0,0,${Y})`,d.fillRect(ke,Ye,2,2)}const u=new Mt(h);u.wrapS=kt,u.wrapT=kt,u.repeat.set(3,3);const f=new Yt({color:1007500,map:u,bumpMap:u,bumpScale:.0012,roughness:.46,metalness:.02,clearcoat:.22,clearcoatRoughness:.48,sheen:.45,sheenColor:new Ne(8246268)}),x=new Yt({color:740208,roughness:.56,metalness:.02}),v=new Yt({color:1471142,roughness:.42,metalness:.02,clearcoat:.28,clearcoatRoughness:.42}),m=new b(new zt(.034,18,16),f);m.scale.set(.68,1.18,1.16),m.position.set(.026,-.012,.044),m.rotation.set(.12,.32,.08),this.gloveGroup.add(m);const p=new b(new zt(.029,16,14),f);p.scale.set(.58,1.05,.96),p.position.set(.035,.002,.036),p.rotation.set(.08,.22,.14),this.gloveGroup.add(p);const S=new b(new zt(.022,14,12),f);S.scale.set(.95,.85,1.32),S.position.set(.016,.016,.056),S.rotation.set(.4,.45,.35),this.gloveGroup.add(S);const g=[new B(.024,0),new B(.027,.028),new B(.031,.068),new B(.035,.118),new B(.04,.178),new B(.044,.235)],y=new Xt(g,24),T=new b(y,f);T.rotation.x=Math.PI/2.08,T.rotation.z=-.1,T.position.set(.032,-.022,.052),T.scale.set(.84,1,1.12),this.gloveGroup.add(T);const E=(pe,ke,Ye)=>{const Y=[new B(.001,0),new B(pe*.96,Ye*.12),new B(pe,Ye*.48),new B(ke*1.04,Ye*.86),new B(ke*.72,Ye*.96),new B(.001,Ye)];return new Xt(Y,14)},A=[{y:-.033,z:.022,len:.9,splay:-.14},{y:-.017,z:.015,len:1.03,splay:-.05},{y:-.001,z:.012,len:1.1,splay:.02},{y:.015,z:.017,len:1.02,splay:.1}];for(const pe of A){const ke=new $e;ke.position.set(.008,pe.y,pe.z),ke.rotation.set(pe.splay,-.22,0);const Ye=new b(new zt(.0086,12,10),f);Ye.scale.set(1.05,.92,.96),ke.add(Ye);const Y=.03*pe.len,le=new b(E(.0084,.0072,Y),f);le.rotation.z=Math.PI/2.08,le.position.set(-.002,0,0),ke.add(le);const Pe=new b(new yt(.0071,.0012,6,12),x);Pe.rotation.y=Math.PI/2,Pe.position.set(-Y*.96,-.002,0),ke.add(Pe);const me=new $e;me.position.set(-Y*.96,-.002,0),me.rotation.z=.48;const ze=.022*pe.len,De=new b(E(.0072,.0061,ze),f);De.rotation.z=Math.PI/2,me.add(De);const j=new $e;j.position.set(-ze*.96,0,0),j.rotation.z=.56;const _e=.017*pe.len,X=new b(E(.0061,.0046,_e),v);X.rotation.z=Math.PI/2,j.add(X);const ce=new b(new zt(.0038,8,8),new Yt({color:1999800,roughness:.34,clearcoat:.35}));ce.scale.set(1.3,.35,.95),ce.position.set(-_e*.68,.0042,0),j.add(ce),me.add(j),ke.add(me),this.gloveGroup.add(ke)}const P=new $e;P.position.set(.008,.026,.049),P.rotation.set(.42,.36,-.18);const _=new b(E(.0096,.0082,.028),f);_.rotation.z=Math.PI/2.2,P.add(_);const M=new b(E(.0082,.006,.024),v);M.rotation.z=Math.PI/1.75,M.position.set(-.024,.005,0),P.add(M),this.gloveGroup.add(P);const O=new b(new yt(.032,.0052,12,24),f);O.position.set(.033,-.028,.096),O.scale.set(.86,1.08,1),this.gloveGroup.add(O);const H=new b(new yt(.033,.0038,10,26),new Q({color:1579035,roughness:.52,metalness:.12}));H.position.set(.035,-.032,.114),H.scale.set(.86,1.08,1.45),this.gloveGroup.add(H);const L=new b(new ee(.0115,.0118,.0055,22),new Q({color:13948120,roughness:.24,metalness:.88}));L.position.set(.024,.004,.114),L.rotation.set(.08,0,-.25),this.gloveGroup.add(L);const k=new b(new ni(.0096,20),new Yt({color:592139,roughness:.08,clearcoat:1}));k.position.set(.0248,.007,.114),k.rotation.set(-Math.PI/2+.08,-.25,0),this.gloveGroup.add(k);const V=[new B(.036,0),new B(.039,.018),new B(.041,.06),new B(.045,.12),new B(.052,.19)],W=new Q({color:13949923,roughness:.9,metalness:0}),te=new b(new Xt(V,24),W);te.rotation.x=Math.PI/2.08,te.rotation.z=-.1,te.position.set(.036,-.034,.118),te.scale.set(.92,1,1.05),this.gloveGroup.add(te),this.gloveGroup.visible=!1,this.scene.add(this.gloveGroup),this.saltShakeAnim=0,this.freeCursorMode=!1,this.cursorPillEl=document.getElementById("cursor-pill"),this.cursorBtnEl=document.getElementById("btn-cursor-hud"),(z=this.cursorPillEl)==null||z.addEventListener("click",()=>this.toggleCursorLock()),(he=this.cursorBtnEl)==null||he.addEventListener("click",()=>this.toggleCursorLock()),this.arBeacon=new b(new Nc(.052,0),new Se({color:3718648,wireframe:!0})),this.arBeacon.visible=!1,this.scene.add(this.arBeacon),this.arBeaconRing=new b(new Fn(.06,.075,24),new Se({color:3718648,transparent:!0,opacity:.72,side:Pt})),this.arBeaconRing.rotation.x=-Math.PI/2,this.arBeaconRing.visible=!1,this.scene.add(this.arBeaconRing),this.arTargetEntity=null,this.arContextHint="",this.zoomFov=18,this._lastScanEnt=null,this.cutscene={active:!1,returning:!1,timer:0,duration:.9,fov:38,yaw:0,pitch:0,targetPos:new w,orbitBaseAngle:0,orbitRad:.65,orbitHeight:1.24,camPos:new w,savedPos:new w,savedYaw:0,savedPitch:-.14},this.hudEl=document.getElementById("hud"),this.overlayEl=document.getElementById("overlay-screen"),this.notebookEl=document.getElementById("notebook-modal"),this.mapEl=document.getElementById("map-modal"),this.visorEl=document.getElementById("ar-visor"),this.visorBtn=document.getElementById("btn-visor-hud"),this.pinnedEl=document.getElementById("pinned-book"),this.crosshairEl=document.getElementById("crosshair"),this.inspectCard=document.getElementById("inspect-card"),this.inspectName=document.getElementById("inspect-name"),this.inspectBadge=document.getElementById("inspect-badge"),this.inspectDetails=document.getElementById("inspect-details"),this.inspectActions=document.getElementById("inspect-actions"),this.heldCard=document.getElementById("held-card"),this.heldName=document.getElementById("held-name"),this.heldContents=document.getElementById("held-contents"),this.zoneEl=document.getElementById("hud-zone"),this.pourHudEl=document.getElementById("hud-pour"),this.fpsHudEl=document.getElementById("hud-fps"),this.xpEl=document.getElementById("hud-xp"),this.rankEl=document.getElementById("hud-rank"),this.worldMarkerEl=document.getElementById("ar-world-marker"),this.markerNameEl=document.getElementById("ar-marker-name"),this.markerDistEl=document.getElementById("ar-marker-dist"),this.markerHintEl=document.getElementById("ar-marker-hint"),this.edgeArrowEl=document.getElementById("ar-edge-arrow"),this.edgeGlyphEl=document.getElementById("ar-edge-glyph"),this.edgeLabelEl=document.getElementById("ar-edge-label"),this.arContextEl=document.getElementById("ar-context-action"),this.arPredictEl=document.getElementById("ar-predict"),this.arRadarTargetEl=document.getElementById("ar-radar-target"),this.radarCanvas=document.getElementById("ar-radar"),this.radarCtx=this.radarCanvas?this.radarCanvas.getContext("2d"):null,this._hudTimer=0,this._radarTimer=0,this._fpsFrames=0,this._fpsTimer=0,this._lastInspectKey="",this._tmpVec=new w,this._tmpVec2=new w,this._tmpProj=new w,this._tmpFwd=new w,this._tmpRight=new w,this._tmpIn=new w,this.arTeleEl=document.getElementById("ar-telemetry"),this.arTelePhEl=document.getElementById("ar-tele-ph"),this.arTeleTempEl=document.getElementById("ar-tele-temp"),this.arTeleHazEl=document.getElementById("ar-tele-haz"),this.arPhFillEl=document.getElementById("ar-ph-fill"),this.arLastRxnEl=document.getElementById("ar-last-rxn"),this.arBearingEl=document.getElementById("ar-bearing"),this.arCompassDirEl=document.getElementById("ar-compass-dir"),this.arModePillEl=document.getElementById("ar-mode-pill"),this.arLookKeysEl=document.getElementById("ar-look-keys"),this.sparkCanvas=document.getElementById("ar-sparkline"),this.sparkCtx=this.sparkCanvas?this.sparkCanvas.getContext("2d"):null,this.visorMode="GUIDE",this._phHistory=[],this._tempHistory=[],(Me=this.arModePillEl)==null||Me.addEventListener("click",()=>this.cycleVisorMode()),this._bindEvents(),this._updatePourHud(),this._updateRankHud()}get pourVolume(){return ll[this.pourStepIdx]}_updatePourHud(){this.pourHudEl&&(this.pourHudEl.textContent=`${this.pourVolume} mL`)}_updateRankHud(){this.xpEl&&(this.xpEl.textContent=`${this.xp} XP`);const e=this.xp>=600?"ALCHEMIA MASTER":this.xp>=380?"PRINCIPAL INVESTIGATOR":this.xp>=200?"SENIOR CHEMIST":this.xp>=90?"JEE ANALYST":"LAB APPRENTICE";this.rankEl&&(this.rankEl.textContent=e)}unlockAchievement(e){if(!e||this.unlockedAch.has(e))return;const t=rc.find(n=>n.id===e);t&&(this.unlockedAch.add(e),this.xp+=t.xp,localStorage.setItem("alchemia_ach",JSON.stringify([...this.unlockedAch])),localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),Ke.playBeep(1760),this.notify(`Achievement Unlocked: ${t.title} (+${t.xp} XP)`,"ach"),this.onAchievementChange&&this.onAchievementChange())}_cyclePour(e){this.pourStepIdx=Math.max(0,Math.min(ll.length-1,this.pourStepIdx+e)),this._updatePourHud(),Ke.playBeep(880+this.pourStepIdx*90)}_bindEvents(){document.addEventListener("pointerlockchange",()=>{var e,t,n,i,o,a,r;this.isLocked=document.pointerLockElement===this.domElement,this.isLocked?(this.hasEntered=!0,this.freeCursorMode=!1,(e=this.cursorPillEl)==null||e.classList.add("hidden"),(t=this.cursorBtnEl)==null||t.classList.remove("active"),this.overlayEl.classList.remove("visible"),this.hudEl.classList.remove("hidden")):this.freeCursorMode?(this.overlayEl.classList.remove("visible"),this.hudEl.classList.remove("hidden"),(n=this.cursorPillEl)==null||n.classList.remove("hidden"),(i=this.cursorBtnEl)==null||i.classList.add("active")):!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&(this.hasEntered&&((o=document.getElementById("btn-enter-lab"))==null||o.classList.add("hidden"),(a=document.getElementById("btn-resume-lab"))==null||a.classList.remove("hidden"),(r=document.getElementById("btn-reset-lab"))==null||r.classList.remove("hidden")),this.overlayEl.classList.add("visible"),this.hudEl.classList.add("hidden"))}),document.addEventListener("mousemove",e=>{if(this.freeCursorMode){this.pointerNdc.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);return}if(this.pointerNdc.set(0,0),!this.isLocked||this.cutscene.active)return;const n=.00175*(this.keys.has("KeyC")?this.zoomFov/64*.75:1);this.targetYaw-=e.movementX*n,this.targetPitch=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,this.targetPitch-e.movementY*n))}),window.addEventListener("wheel",e=>{!this.isLocked&&!this.freeCursorMode||(this.keys.has("KeyC")?this.zoomFov=Math.max(12,Math.min(50,this.zoomFov+(e.deltaY>0?4:-4))):this._cyclePour(e.deltaY<0?1:-1))},{passive:!0}),window.addEventListener("keydown",e=>{var i,o,a,r;const t=(i=document.activeElement)==null?void 0:i.tagName;if(t==="TEXTAREA"||t==="INPUT"){e.code==="Escape"&&document.activeElement.blur();return}const n=e.code;if(this.keys.add(n),n==="F11"){e.preventDefault(),(o=window.alchemiaDesktop)==null||o.toggleFullscreen();return}if(n==="KeyU"||n==="AltLeft"){e.preventDefault(),this.toggleCursorLock();return}if(n==="KeyK"){const l=Ke.toggleMute(),c=document.getElementById("btn-audio-hud");c&&(c.textContent=l?"SOUND: OFF [K]":"SOUND: ON [K]"),this.notify(l?"Lab Audio Muted [K]":"Lab Audio Enabled [K]");return}if(n==="KeyL"){this.toggleNotebook();return}if(n==="KeyM"){this.toggleMap();return}if(n==="KeyV"){this.toggleSmartGlasses();return}if(n==="KeyI"){this.toggleInspectDetail();return}if(n==="KeyN"&&this.visorOn&&((a=this.activeExperiment)!=null&&a.arSteps)){this.activeStepIdx=Math.min(this.activeExperiment.arSteps.length,this.activeStepIdx+1),this._renderArSteps(),this._resolveArTarget(),Ke.playBeep(1420);return}if(n==="KeyB"&&this.visorOn&&((r=this.activeExperiment)!=null&&r.arSteps)){this.activeStepIdx=Math.max(0,this.activeStepIdx-1),this._renderArSteps(),this._resolveArTarget(),Ke.playBeep(980);return}if(n==="KeyX"&&this.visorOn&&this.arTargetEntity){this.teleportNearTarget(this.arTargetEntity);return}if(n==="Space"&&this.cutscene.active){e.preventDefault(),this.endCutscene();return}if(n==="Tab"){e.preventDefault(),this.notebookOpen?this.pinBookAndPlay():this.pinnedEl.classList.contains("hidden")?this.activeExperiment&&this.pinnedEl.classList.remove("hidden"):this.pinnedEl.classList.add("hidden");return}if(n==="Escape"){this.detailOpen?this.toggleInspectDetail(!1):this.notebookOpen?this.toggleNotebook(!1):this.mapOpen&&this.toggleMap(!1);return}if(!(!this.isLocked&&!this.freeCursorMode)){if(n==="KeyE")this.handleInteract();else if(n==="KeyF"||n==="KeyG")this.handlePour();else if(n==="KeyQ")this.handleRinse();else if(n==="KeyR")this.handleDropOrReset();else if(n==="KeyT")this.handleSwirl();else if(n==="BracketLeft")this._cyclePour(-1);else if(n==="BracketRight")this._cyclePour(1);else if(/^Digit[1-6]$/.test(n)){const l=Number(n.slice(5))-1;l>=0&&l<ll.length&&(this.pourStepIdx=l,this._updatePourHud(),Ke.playBeep(880+l*90))}}}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),this.domElement.addEventListener("mousedown",e=>{if(this.freeCursorMode&&!this.notebookOpen&&!this.mapOpen&&!this.overlayEl.classList.contains("visible")){this.pointerNdc.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),this.aimedEntity=this._findAimedEntity(),e.button===0?this.handleInteract():e.button===2&&this.handlePour();return}!this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.overlayEl.classList.contains("visible")?this.lock():this.isLocked&&(e.button===0?this.handleInteract():e.button===2&&this.handlePour())}),this.domElement.addEventListener("contextmenu",e=>e.preventDefault())}lock(){var e;this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),(e=this.detailEl)==null||e.classList.add("hidden"),this.domElement.requestPointerLock()}triggerCutscene(e,t,n=.9,i=38){if(this.cutscenesEnabled===!1||!e||!this.isLocked)return;!this.cutscene.active&&!this.cutscene.returning&&(this.cutscene.savedPos.copy(this.camera.position),this.cutscene.savedYaw=this.yaw,this.cutscene.savedPitch=this.pitch);const o=this.cutscene.savedPos.clone().sub(e);o.y=0;const a=o.length();a>.05?o.divideScalar(a):o.set(0,0,1);const r=new w(-o.z,0,o.x).multiplyScalar(.16),l=e.clone().addScaledVector(o,Math.min(.62,Math.max(.42,a*.55))).add(r);l.y=Math.max(1.12,e.y+.28);const c=e.x-l.x,h=e.z-l.z,d=e.y+.07-l.y,u=Math.max(.01,Math.hypot(c,h));this.cutscene.active=!0,this.cutscene.returning=!1,this.cutscene.timer=n,this.cutscene.duration=n,this.cutscene.fov=i,this.cutscene.targetPos.copy(e),this.cutscene.orbitRad=Math.min(.72,Math.max(.48,a*.6)),this.cutscene.orbitBaseAngle=Math.atan2(l.x-e.x,l.z-e.z),this.cutscene.orbitHeight=l.y,this.cutscene.camPos.copy(l),this.cutscene.yaw=Math.atan2(-c,-h),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(d,u))),this.hudEl.classList.add("hidden"),this.cutsceneEl&&this.cutsceneEl.classList.remove("hidden"),this.cutsceneCapEl&&(this.cutsceneCapEl.textContent=t)}endCutscene(e=!1){var t,n;if(!(!this.cutscene.active&&!this.cutscene.returning)){if(e){this.cutscene.active=!1,this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),(t=this.cutsceneEl)==null||t.classList.add("hidden"),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden");return}this.cutscene.active=!1,this.cutscene.returning=!0,this.cutscene.timer=.34,(n=this.cutsceneEl)==null||n.classList.add("hidden")}}toggleInspectDetail(e=null){var i,o;const t=this.aimedEntity||this.heldItem,n=e!==null?e:!this.detailOpen;if(n&&!t){this.notify("Aim at or hold a reagent, vessel, or equipment to inspect [I].","warn");return}this.detailOpen=n,this.notebookOpen=!1,this.mapOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),n?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),(i=this.detailEl)==null||i.classList.remove("hidden"),this._renderInspectDetail(t)):((o=this.detailEl)==null||o.classList.add("hidden"),this.lock())}_renderInspectDetail(e){var o;const t=document.getElementById("detail-badge"),n=document.getElementById("detail-title"),i=document.getElementById("detail-body");if(!(!t||!n||!i))if(t.textContent=`SMART GLASSES SCAN // ${e.badge||e.type.toUpperCase()}`,n.textContent=e.name,e.type==="bottle"){const a=e.reagent,[r,l,c]=(a.hazard||"0-0-0").split("-"),h=Wa.filter(d=>d.eq.includes(a.formula)||d.name.includes(a.formula)||d.note.includes(a.formula)).slice(0,6);i.innerHTML=`
        <div class="detail-grid">
          <div class="detail-stat"><div class="detail-stat-k">FORMULA &amp; STATE</div><div class="detail-stat-v">${a.formula} (${a.state})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">CONCENTRATION</div><div class="detail-stat-v">${a.molarity} M • ρ = ${a.density} g/mL</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NOMINAL pH</div><div class="detail-stat-v">${a.pH.toFixed(1)} (${a.kind.toUpperCase()})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NFPA 704 HAZARD</div><div class="detail-stat-v">Health ${r} • Fire ${l} • React ${c}</div></div>
        </div>
        <div class="detail-rxn-list">
          <b>COMPATIBLE LAB REACTIONS:</b><br/><br/>
          ${h.length?h.map(d=>`• <b>${d.name}</b>: ${d.eq}`).join("<br/>"):"• Universal reagent / solvent for dilutions & aqueous tests."}
        </div>
      `}else if(e.type==="vessel"){const a=e.mixture,r=Object.entries(a.components).map(([c,h])=>`${c}: ${h.toFixed(1)} mL`).join(" | ")||"Empty",l=a.precipitates.map(c=>`${c.name} (${c.formula}, ${c.grams.toFixed(2)} g)`).join(", ")||"None";i.innerHTML=`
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
              <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${r.map(h=>{const d=18+h.vol/l*264,u=112-Math.max(0,Math.min(14,h.ph))/14*96;return`${d.toFixed(1)},${u.toFixed(1)}`}).join(" ")}"/>
              <text x="22" y="24" fill="#94a3b8" font-size="10">pH 14</text>
              <text x="22" y="108" fill="#94a3b8" font-size="10">pH 0 • V=${l.toFixed(1)}mL</text>
            </svg>
          </div>`}i.innerHTML=`
        <div class="detail-rxn-list">
          <b>INSTRUMENT / APPARATUS TELEMETRY:</b><br/><br/>
          ${(e.getDetails?e.getDetails():e.name).replace(/\n/g,"<br/>")}
        </div>
        ${a}
      `}}toggleNotebook(e=null){const t=e!==null?e:!this.notebookOpen;this.notebookOpen=t,this.mapOpen=!1,this.mapEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.notebookEl.classList.remove("hidden"),this.hudEl.classList.remove("hidden")):(this.notebookEl.classList.add("hidden"),this.lock())}pinBookAndPlay(){if(!this.activeExperiment){this.notify("Select an experiment in the Lab Book first to pin it.","warn");return}document.getElementById("pinned-title").textContent=this.activeExperiment.title,document.getElementById("pinned-eq").textContent=this.activeExperiment.equation,this._renderPinnedChecklist(),this.pinnedEl.classList.remove("hidden"),this.toggleNotebook(!1)}_renderPinnedChecklist(){const e=document.getElementById("pinned-steps"),t=document.getElementById("pinned-prog-fill");if(!e||!this.activeExperiment)return;const n=this.activeExperiment.arSteps||[];if(t&&n.length>0&&(t.style.width=`${Math.min(100,Math.round(this.activeStepIdx/n.length*100))}%`),n.length===0){e.textContent=this.activeExperiment.steps;return}e.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":`${o+1}.`;return`<div class="pinned-step-row ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join("")}teleportNearTarget(e){if(!(e!=null&&e.mesh))return;const t=new w;e.mesh.getWorldPosition(t);const n=[[t.x,t.z+1.05],[t.x,t.z-1.05],[t.x+1.05,t.z],[t.x-1.05,t.z],[t.x+.85,t.z+.85],[t.x-.85,t.z+.85]];let i=t.x,o=t.z+1.1;for(const[r,l]of n)if(!this._collides(r,l)){i=r,o=l;break}const a=Math.atan2(i-t.x,o-t.z);this.camera.position.set(i,1.66,o),this.velocity.set(0,0,0),this.yaw=a,this.targetYaw=a,this.pitch=-.22,this.targetPitch=-.22,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.updateZoneLabel(),Ke.playScanLock(),this.notify(`Moved to ${e.name}.`)}toggleMap(e=null){const t=e!==null?e:!this.mapOpen;this.mapOpen=t,this.notebookOpen=!1,this.notebookEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.mapEl.classList.remove("hidden"),this.hudEl.classList.add("hidden")):(this.mapEl.classList.add("hidden"),this.lock())}wearSmartGlasses(e){var t;e&&(e.mesh.visible=!1),this.glassesOwned=!0,this.visorOn=!0,this.visorEl.classList.remove("hidden"),(t=this.visorBtn)==null||t.classList.add("active"),this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget(),this.notify("Northwind AI Smart Glasses equipped! Radar & 3D AR Navigation online.")}toggleSmartGlasses(){var e;this.glassesOwned=!0,this.visorOn=!this.visorOn,this.visorEl.classList.toggle("hidden",!this.visorOn),(e=this.visorBtn)==null||e.classList.toggle("active",this.visorOn),this.visorOn&&(this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget(),this._drawRadar()),Ke.playBeep(this.visorOn?1480:740)}cycleVisorMode(){var n;const e=["GUIDE","MINIMAL","QUIZ"];this.visorMode=e[(e.indexOf(this.visorMode)+1)%e.length],this.arModePillEl&&(this.arModePillEl.textContent=this.visorMode);const t=(n=this.visorEl)==null?void 0:n.querySelector(".ar-dock");t&&t.classList.toggle("hidden",this.visorMode==="MINIMAL"),this.notify(`Smart Glasses Mode: ${this.visorMode}${this.visorMode==="QUIZ"?" (Predictions hidden for practice!)":""}`)}_drawSparkline(e,t){if(!this.sparkCtx||!this.sparkCanvas)return;this._phHistory.push(e),this._tempHistory.push(t),this._phHistory.length>48&&this._phHistory.shift(),this._tempHistory.length>48&&this._tempHistory.shift();const n=this.sparkCtx,i=this.sparkCanvas.width,o=this.sparkCanvas.height;n.clearRect(0,0,i,o),n.strokeStyle="rgba(148,163,184,0.18)",n.beginPath(),n.moveTo(0,o/2),n.lineTo(i,o/2),n.stroke();const a=(r,l,c,h)=>{if(!(r.length<2)){n.strokeStyle=h,n.lineWidth=1.6,n.beginPath();for(let d=0;d<r.length;d++){const u=d/47*i,f=o-3-Math.max(0,Math.min(1,(r[d]-l)/(c-l)))*(o-6);d===0?n.moveTo(u,f):n.lineTo(u,f)}n.stroke()}};a(this._phHistory,0,14,"#38bdf8"),a(this._tempHistory,10,105,"#f97316")}_playVisorBoot(){const e=document.getElementById("ar-boot-seq");Ke.playVisorBoot(),e&&(e.classList.remove("hidden"),clearTimeout(this._bootSeqTimer),this._bootSeqTimer=setTimeout(()=>e.classList.add("hidden"),650))}setGpsWaypoint(e){this.manualGpsTarget=e,this.activeExperiment=null,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.toggleMap(!1),this.notify(`Smart Glasses GPS locked onto: ${e.name}`)}startGuidedExperiment(e){this.manualGpsTarget=null,this.activeExperiment=e,this.activeStepIdx=0,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.notify(`Smart Glasses Tracking: ${e.title}`)}_renderArSteps(){const e=document.getElementById("ar-exp-name"),t=document.getElementById("ar-step-list");if(this.manualGpsTarget){e.textContent=`GPS: ${this.manualGpsTarget.name}`,t.innerHTML=`<div class="ar-step current"><span>▸</span><span>Follow the Blue AR Marker &amp; Radar vector to ${this.manualGpsTarget.name}.</span></div>`;return}if(!this.activeExperiment){e.textContent="FREE MODE",t.innerHTML='<div class="ar-step">Choose a protocol in Lab Book [L] or lock a target in GPS [M].</div>';return}e.textContent=this.activeExperiment.title;const n=this.activeExperiment.arSteps||[];t.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":"○";return`<div class="ar-step ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join(""),this._renderPinnedChecklist()}_describeLocation(e){if(!(e!=null&&e.mesh))return"Lab";const t=e.mesh.position;return t.z<-7.5?t.x>2?"Fume Hoods":"Analytical Bench":t.z>2.5?"Salt & Organic Island":t.x<-8?"Prep Bench":t.x>8?"Wet Sink Bench":"Central Island"}_findNearestEntity(e){let t=null,n=1/0;for(const i of this.entities)if(!(!i.mesh||!i.mesh.visible||i===this.heldItem)&&e(i)){const o=this.camera.position.distanceTo(i.mesh.position);o<n&&(n=o,t=i)}return t}_resolveArTarget(){var i,o,a;if(this.manualGpsTarget){this.arTargetEntity=this.manualGpsTarget,this.arContextHint=`Walk to ${this.manualGpsTarget.name} & press [E]`,this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=this.manualGpsTarget.badge||"GPS");return}if(!this.activeExperiment||!this.activeExperiment.arSteps){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Open Lab Book [L] or GPS [M] to set a Smart Glasses target.",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="IDLE");return}const e=this.activeExperiment.arSteps[this.activeStepIdx];if(!e){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Protocol Complete! Record notes in Lab Journal [L].",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="DONE");return}let t=null,n=e.text;e.targetReagent?((i=this.heldItem)==null?void 0:i.type)==="bottle"&&this.heldItem.reagentId===e.targetReagent?(t=this._findNearestEntity(r=>r.type==="vessel"),n=`Aim at this vessel & press [F] to dispense ${this.heldItem.reagent.formula}`):(t=this._findNearestEntity(r=>r.type==="bottle"&&r.reagentId===e.targetReagent),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text):e.targetEquip?(t=this._findNearestEntity(r=>r.equipKind===e.targetEquip),((o=this.heldItem)==null?void 0:o.type)==="vessel"&&t&&!((a=t.slot)!=null&&a.occupant)?n=`Place vessel onto ${t.name} (${this._describeLocation(t)}) [E]`:t&&(n=`Use ${t.name} (${this._describeLocation(t)}) [E / F] or [X] Go`)):e.targetKind&&(t=this._findNearestEntity(r=>r.type===e.targetKind),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text),this.arTargetEntity=t,this.arContextHint=n,this.arContextEl&&(this.arContextEl.textContent=n),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=t?t.badge||"LOCK":"SCAN")}checkArProgress({reagentId:e=null,equipKind:t=null,kind:n=null}){var a;if(this.manualGpsTarget&&this.aimedEntity===this.manualGpsTarget){this.manualGpsTarget=null,this._renderArSteps(),this._resolveArTarget();return}if(!((a=this.activeExperiment)!=null&&a.arSteps))return;const i=this.activeExperiment.arSteps[this.activeStepIdx];if(!i)return;(i.targetReagent&&e===i.targetReagent||i.targetEquip&&t===i.targetEquip||i.targetKind&&n===i.targetKind)&&(this.activeStepIdx++,Ke.playBeep(1640),this.activeStepIdx>=this.activeExperiment.arSteps.length&&(this.xp+=35,localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`,"ach")),this._renderArSteps()),this._resolveArTarget()}teleportTo(e,t,n=0){this.camera.position.set(e,1.66,t),this.velocity.set(0,0,0),this.yaw=n,this.targetYaw=n,this.pitch=-.14,this.targetPitch=-.14,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.toggleMap(!1),this.updateZoneLabel()}notify(e,t="info"){(t==="rxn"||t==="warn")&&(this.lastReactionSummary=e);const n=document.getElementById("reaction-feed");if(!n)return;const i=document.createElement("div");for(i.className=`reaction-toast ${t}`,i.textContent=e,n.prepend(i);n.children.length>4;)n.removeChild(n.lastChild);setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.4s",setTimeout(()=>i.remove(),400)},5200)}pickUp(e){this.heldItem||(e.placedSlot&&(e.placedSlot.occupant=null,e.placedSlot=null),e.mesh.rotation.set(0,0,0),e.contactShadow&&(e.contactShadow.visible=!1),this.heldItem=e,Ke.playGlassClink(1.1),this.updateHeldHud(),this.checkArProgress({kind:e.type}),this._resolveArTarget())}placeHeldInSlot(e){if(!this.heldItem||e.occupant)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=e,e.occupant=t,t.mesh.position.copy(e.worldPos),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),Ke.playGlassClink(.92),this.updateHeldHud(),this.notify(`Placed ${t.name} onto ${e.owner.name}.`),this.checkArProgress({equipKind:e.owner.equipKind}),this._resolveArTarget()}placeHeldAt(e){if(!this.heldItem)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=null,t.mesh.position.copy(e),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),t.capMesh&&t.capMesh.position.set(0,t.capHomeY,0),Ke.playGlassClink(.95),this.updateHeldHud(),this._resolveArTarget()}handleInteract(){const e=this.aimedEntity;if(e){if(e.type==="smartglasses"){e.interact(this);return}if(e.type==="equipment"||e.type==="fumehood"||e.type==="faucet"){e.interact(this),this.updateHeldHud(),this.checkArProgress({equipKind:e.equipKind});return}if(e.type==="vessel"||e.type==="bottle"||e.type==="flameloop"||e.type==="thermocouple"){if(!this.heldItem){this.pickUp(e);return}if(e.type==="vessel"&&e!==this.heldItem&&(this.heldItem.type==="bottle"||this.heldItem.type==="vessel"||this.heldItem.type==="thermocouple"||this.heldItem.type==="flameloop")){this.handlePour();return}if(this.heldItem.type==="flameloop"&&e.type==="bottle"){this.handlePour();return}if(this.aimedSurface&&this.aimedPoint){this.placeHeldAt(this.aimedPoint);return}}}this.heldItem&&this.aimedSurface&&this.aimedPoint&&this.placeHeldAt(this.aimedPoint)}toggleCursorLock(){var e,t,n;this.isLocked?(this.freeCursorMode=!0,(e=document.exitPointerLock)==null||e.call(document),this.notify("Cursor Unlocked — click any top-right button, or press [U] to resume.")):(this.freeCursorMode=!1,(t=this.cursorPillEl)==null||t.classList.add("hidden"),(n=this.cursorBtnEl)==null||n.classList.remove("active"),this.lock())}handlePour(){var t,n;const e=this.aimedEntity;if(!this.heldItem){(e==null?void 0:e.equipKind)==="burette"&&e.dripPrecision&&e.dripPrecision(this);return}if(this.heldItem.type==="thermocouple"){if((e==null?void 0:e.type)==="vessel"){this.heldItem.measureVessel(e,this),this.pourTilt=.65;return}this.notify("Aim at a beaker, flask, or test tube & press [F] to measure temperature!","warn");return}if(this.heldItem.type==="flameloop"){if((e==null?void 0:e.type)==="bottle"){const i=e.reagent;this.heldItem.dippedSalt=i.formula,this.heldItem.dippedColor=i.flameColor||3718648,Ke.playGlassClink(1.4),this.notify(`Coated Pt loop with ${i.formula}.`),this.updateHeldHud(),this.checkArProgress({reagentId:i.id});return}if((e==null?void 0:e.type)==="vessel"){const i=e.mixture.getFlameColorHex();this.heldItem.dippedSalt=e.name,this.heldItem.dippedColor=i||3718648,Ke.playGlassClink(1.3),this.notify(`Dipped Pt loop into ${e.name}.`),this.updateHeldHud();return}if((e==null?void 0:e.equipKind)==="bunsen"){if(!e.isLit){this.notify("Ignite the Bunsen Burner [E] before testing the loop!","warn");return}if(!this.heldItem.dippedSalt){this.notify("Dip the loop into a salt bottle or solution first!","warn");return}e.loopFlameColor=this.heldItem.dippedColor||3718648,e.loopFlameTimer=2.8,Ke.playIgnite(),this.unlockAchievement("flame_spec"),this.checkArProgress({equipKind:"bunsen"});const i=new w;e.mesh.getWorldPosition(i),this.triggerCutscene(i,`FLAME EMISSION TEST // ${this.heldItem.dippedSalt}`,1.25,38),this.notify(`Flame Emission (${this.heldItem.dippedSalt}): Atomic spectrum visible!`);return}return}if((e==null?void 0:e.type)==="faucet"&&((t=this.heldItem)==null?void 0:t.type)==="vessel"){const i=this.heldItem.mixture.addReagent("H2O",this.pourVolume,22,this.onReaction);if(i>0){if(this.heldItem.updateVisuals(),this.updateHeldHud(),Ke.playPour(),this.vfxSystem){const o=new w;e.mesh.getWorldPosition(o),o.x-=.23,o.y-=.04,this.vfxSystem.trigger("splash",o,12248829,8),this.vfxSystem.trigger("ripple",o,14742270,1)}this.notify(`Filled +${i.toFixed(1)} mL Deionized Water (H₂O) → ${this.heldItem.name}`),this.checkArProgress({reagentId:"H2O"})}else this.notify(`${this.heldItem.name} is full!`,"warn");return}if(!e||e.type!=="vessel"||e===this.heldItem){this.notify("Aim at a beaker, flask, crucible, cylinder, test tube, or the DI water faucet.","warn");return}if(this.heldItem.type==="bottle"){const i=this.heldItem.reagent,o=i.state==="solid"?Math.min(6,Math.max(.5,this.pourVolume*.15)):i.bottleType==="dropper"?Math.min(2.5,Math.max(.25,this.pourVolume*.12)):this.pourVolume,a=e.mixture.addReagent(i.id,o,22,this.onReaction);if(a>0){if(e.updateVisuals(),this.pourTilt=1,i.state==="solid"){if(this.saltShakeAnim=1,Ke.playGlassClink(1.4),this.vfxSystem){const l=new w;e.mesh.getWorldPosition(l),l.y+=(((n=e.spec)==null?void 0:n.h)||.12)*.9,this.vfxSystem.trigger("crystals",l,i.color||15857145,10)}}else this.triggerPourStream(e,i.color),Ke.playPour();const r=i.state==="solid"?`${a.toFixed(1)} g`:i.bottleType==="dropper"?`${Math.max(1,Math.round(a*10))} drops (${a.toFixed(2)} mL)`:`${a.toFixed(1)} mL`;this.notify(`Dispensed ${r} ${i.formula} → ${e.name}`),this.checkArProgress({reagentId:i.id})}else this.notify(`${e.name} is full!`,"warn");return}if(this.heldItem.type==="vessel"){const i=this.heldItem.mixture.pourInto(e.mixture,this.pourVolume,this.onReaction);i>0?(this.heldItem.updateVisuals(),e.updateVisuals(),this.pourTilt=1,this.triggerPourStream(e,this.heldItem.mixture.color.getHex()),Ke.playPour(),this.updateHeldHud(),this.notify(`Poured ${i.toFixed(1)} mL → ${e.name}`)):this.notify("Nothing to pour or target vessel is full.","warn")}}handleSwirl(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(this.swirlAnim=1,e.stirRpmReceived=650,e.mixture.evaluateReactions(this.onReaction),e.mixture.recomputeVisuals(),e.updateVisuals(),Ke.playPour(),this.notify(`Swirled ${e.name} to mix contents.`))}triggerPourStream(e,t){this.pourTargetVessel=e,this.pourSplashColor=t,this.pourSplashAccum=.05,this.pourStreamMat.color.setHex(t),this.pourStream.visible=!0,this.pourDuration=.96,this.pourTimer=this.pourDuration,this._updatePourArcGeometry()}_updatePourArcGeometry(){var p,S,g,y;if(!this.heldItem||!this.pourTargetVessel)return;const e=this.pourTargetVessel.mesh.getWorldPosition(this._tmpVec),t=this.heldItem.mesh.getWorldPosition(this._tmpVec2),n=((p=this.pourTargetVessel.spec)==null?void 0:p.h)||.14,i=Math.min(.88,(((S=this.pourTargetVessel.mixture)==null?void 0:S.totalVolumeMl)||0)/(((g=this.pourTargetVessel.spec)==null?void 0:g.cap)||250)),o=e.y+Math.max(.015,i*n*.84),a=this.heldItem.type==="bottle"?.145:(((y=this.heldItem.spec)==null?void 0:y.h)||.125)*.96,r=new w(0,a,0).applyQuaternion(this.heldItem.mesh.quaternion),l=t.clone().add(r),c=new w(e.x,o,e.z),h=new w(l.x+(c.x-l.x)*.45,Math.max(l.y,e.y+n+.025)-.012,l.z+(c.z-l.z)*.45),d=new w(c.x+(l.x-c.x)*.12,(h.y+c.y)*.55,c.z+(l.z-c.z)*.12),u=new ku(l,h,d,c),f=1-Math.max(0,this.pourTimer/this.pourDuration),x=f<.12?f/.12:f>.82?(1-f)/.18:1,v=Math.max(.0022,.0056*(.35+.65*x)),m=this.pourStream.geometry;this.pourStream.geometry=new Ri(u,18,v,8,!1),m.dispose(),this.pourStreamTex&&(this.pourStreamTex.offset.y=(this.pourStreamTex.offset.y-.14)%1),this.pourStreamMat.opacity=Math.max(.25,.88*x)}handleRinse(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(e.mixture.clear(),e.updateVisuals(),Ke.playPour(),this.updateHeldHud(),this.notify(`Emptied & rinsed ${e.name} clean.`))}handleDropOrReset(){var e;if(((e=this.aimedEntity)==null?void 0:e.equipKind)==="burette"&&!this.heldItem){this.aimedEntity.remainingMl=50,this.notify("Refilled Titration Burette to 50.0 mL.");return}if(this.heldItem)if(this.aimedSurface&&this.aimedPoint)this.placeHeldAt(this.aimedPoint);else{const t=new w(0,0,-.7).applyEuler(new Un(0,this.yaw,0)),n=this.camera.position.clone().add(t),i=this.placeSurfaces.find(o=>n.x>=o.minX&&n.x<=o.maxX&&n.z>=o.minZ&&n.z<=o.maxZ);n.y=i?i.y:0,this.placeHeldAt(n)}}updateHeldHud(){if(!this.heldItem){this.heldCard.classList.add("hidden");return}this.heldCard.classList.remove("hidden"),this.heldName.textContent=this.heldItem.name,this.heldItem.type==="vessel"?this.heldContents.textContent=this.heldItem.mixture.getSummaryLines().join(" • "):this.heldItem.type==="flameloop"?this.heldContents.textContent=this.heldItem.dippedSalt?`Coated: ${this.heldItem.dippedSalt}`:"Clean Platinum Loop":this.heldItem.type==="thermocouple"?this.heldContents.textContent=`Last Probe: ${this.heldItem.lastTemp.toFixed(1)} °C ([F] Measure Vessel)`:this.heldContents.textContent=`${this.heldItem.reagent.formula} (${this.heldItem.reagent.molarity} M)`}_collides(e,t){if(e<-12.5||e>12.5||t<-9.5||t>9.5)return!0;for(const i of this.colliders)if(e+.34>i.minX&&e-.34<i.maxX&&t+.34>i.minZ&&t-.34<i.maxZ)return!0;return!1}updateZoneLabel(){const e=this.camera.position;let t="SYNTHESIS ISLAND";e.z<-4.2&&e.x>2?t="WALK-IN FUME HOODS":e.z<-4.2?t="ANALYTICAL SUITE":e.z>2.4?t="ORGANIC & SALT ISLAND":e.x>7.5?t="WET SINK STATION":e.x<-7.5&&(t="GLASSWARE VAULT"),this.zoneEl.textContent=t}_findAimedEntity(){this.raycaster.setFromCamera(this.freeCursorMode?this.pointerNdc:new B(0,0),this.camera);const e=[];for(const a of this.entities)a!==this.heldItem&&a.mesh&&a.mesh.visible&&e.push(a.mesh);const t=this.raycaster.intersectObjects(e,!0);for(const a of t){let r=a.object;for(;r&&!r.userData.entity;)r=r.parent;if(r!=null&&r.userData.entity&&r.userData.entity!==this.heldItem)return r.userData.entity}const n=this.raycaster.ray.direction.clone().normalize();let i=null,o=.9982;for(const a of this.entities){if(a===this.heldItem||!a.mesh||!a.mesh.visible||a.type==="fumehood")continue;const r=this._tmpVec;a.mesh.getWorldPosition(r),r.y+=.06;const l=r.sub(this.camera.position),c=l.length();if(c>3.6||c<.25)continue;const h=l.divideScalar(c).dot(n);h>o&&(o=h,i=a)}return i}_updateSmartGlassesProjection(){var d,u;if(!this.visorOn||!this.arTargetEntity||!this.arTargetEntity.mesh.visible){(d=this.worldMarkerEl)==null||d.classList.add("hidden"),(u=this.edgeArrowEl)==null||u.classList.add("hidden"),this.arBeacon.visible=!1,this.arBeaconRing.visible=!1;return}const e=this._tmpVec;this.arTargetEntity.mesh.getWorldPosition(e);const t=this.camera.position.distanceTo(e);this.arBeacon.visible=!0,this.arBeacon.position.set(e.x,e.y+.3,e.z),this.arBeaconRing.visible=!0,this.arBeaconRing.position.set(e.x,e.y+.012,e.z);const n=e.clone();n.y+=.14,n.project(this.camera);const i=window.innerWidth,o=window.innerHeight,a=n.z<1,r=(n.x*.5+.5)*i,l=(-n.y*.5+.5)*o,c=a&&r>=60&&r<=i-60&&l>=60&&l<=o-60,h=this.arTargetEntity.badge||this.arTargetEntity.name;if(c)this.worldMarkerEl.classList.remove("hidden"),this.edgeArrowEl.classList.add("hidden"),this.worldMarkerEl.style.left=`${r}px`,this.worldMarkerEl.style.top=`${l}px`,this.markerNameEl.textContent=h,this.markerDistEl.textContent=`${t.toFixed(1)}m`,this.markerHintEl.textContent=this.arContextHint||"[E] Interact";else{this.worldMarkerEl.classList.add("hidden"),this.edgeArrowEl.classList.remove("hidden");let f=r,x=l;a||(f=i-r,x=o-70);const v=72;f=Math.max(v,Math.min(i-v,f)),x=Math.max(v+20,Math.min(o-v,x)),this.edgeArrowEl.style.left=`${f}px`,this.edgeArrowEl.style.top=`${x}px`;let m="▲";f<=v+2?m="◀":f>=i-v-2?m="▶":x>=o-v-2&&(m="▼"),this.edgeGlyphEl.textContent=m,this.edgeLabelEl.textContent=`${h} • ${t.toFixed(1)}m`}}_drawRadar(){const e=this.radarCtx;if(!e||!this.visorOn)return;const t=this.radarCanvas.width,n=this.radarCanvas.height,i=d=>(d+13)/26*t,o=d=>(d+10)/20*n;e.fillStyle="#040d1a",e.fillRect(0,0,t,n),e.strokeStyle="rgba(56, 189, 248, 0.1)",e.lineWidth=1;for(let d=0;d<t;d+=26)e.beginPath(),e.moveTo(d,0),e.lineTo(d,n),e.stroke();for(let d=0;d<n;d+=26)e.beginPath(),e.moveTo(0,d),e.lineTo(t,d),e.stroke();for(const d of this.benchRects){const u=i(d.x-d.w/2),f=o(d.z-d.d/2),x=d.w/26*t,v=d.d/20*n;e.fillStyle=d.kind==="hood"?"rgba(239, 68, 68, 0.22)":"rgba(56, 189, 248, 0.16)",e.fillRect(u,f,x,v),e.strokeStyle=d.kind==="hood"?"rgba(239, 68, 68, 0.65)":"rgba(56, 189, 248, 0.42)",e.strokeRect(u,f,x,v)}const a=i(this.camera.position.x),r=o(this.camera.position.z);if(this.arTargetEntity&&this.arTargetEntity.mesh.visible){this.arTargetEntity.mesh.getWorldPosition(this._tmpVec2);const d=i(this._tmpVec2.x),u=o(this._tmpVec2.z);e.setLineDash([4,3]),e.strokeStyle="#38bdf8",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,r),e.lineTo(d,u),e.stroke(),e.setLineDash([]),e.fillStyle="#38bdf8",e.beginPath(),e.arc(d,u,4.5,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.2,e.stroke()}const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.atan2(c,l);e.fillStyle="rgba(56, 189, 248, 0.22)",e.beginPath(),e.moveTo(a,r),e.arc(a,r,24,h-.5,h+.5),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(a,r,3.5,0,Math.PI*2),e.fill()}update(e,t){var r,l,c,h,d,u,f,x,v,m,p,S,g,y,T,E,A,P;if(this._fpsFrames++,this._fpsTimer+=e,this._fpsTimer>=.5&&(this.fpsHudEl&&(this.fpsHudEl.textContent=`${Math.round(this._fpsFrames/this._fpsTimer)} FPS`),this._fpsFrames=0,this._fpsTimer=0),this.cutscene.active){this.cutscene.timer-=e;const _=Math.max(0,this.cutscene.duration-this.cutscene.timer),M=this.cutscene.orbitBaseAngle+_*.24,O=this.cutscene.targetPos;this.cutscene.camPos.set(O.x+Math.sin(M)*this.cutscene.orbitRad,this.cutscene.orbitHeight,O.z+Math.cos(M)*this.cutscene.orbitRad);const H=O.x-this.cutscene.camPos.x,L=O.z-this.cutscene.camPos.z,k=O.y+.08-this.cutscene.camPos.y;this.cutscene.yaw=Math.atan2(-H,-L),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(k,Math.max(.01,Math.hypot(H,L)))));const V=1-Math.exp(-13.5*e);this.camera.position.lerp(this.cutscene.camPos,V);let W=this.cutscene.yaw-this.yaw;for(;W>Math.PI;)W-=Math.PI*2;for(;W<-Math.PI;)W+=Math.PI*2;this.yaw+=W*V,this.pitch+=(this.cutscene.pitch-this.pitch)*V,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.cutscene.timer<=0&&this.endCutscene(!1)}else if(this.cutscene.returning){this.cutscene.timer-=e;const _=1-Math.exp(-10*e);this.camera.position.lerp(this.cutscene.savedPos,_),this.yaw+=(this.cutscene.savedYaw-this.yaw)*_,this.pitch+=(this.cutscene.savedPitch-this.pitch)*_,this.targetYaw=this.yaw,this.targetPitch=this.pitch,(this.cutscene.timer<=0||this.camera.position.distanceTo(this.cutscene.savedPos)<.015)&&(this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden"))}else{const _=1-Math.exp(-30*e);this.yaw+=(this.targetYaw-this.yaw)*_,this.pitch+=(this.targetPitch-this.pitch)*_}const n=this.vfxSystem?this.vfxSystem.shakeIntensity:0,i=n>0?(Math.random()-.5)*n:0,o=n>0?(Math.random()-.5)*n:0;this.camera.rotation.y=this.yaw+i,this.camera.rotation.x=this.pitch+o;const a=this.cutscene.active?this.cutscene.fov:this.keys.has("KeyC")&&this.isLocked?this.zoomFov:64;if(Math.abs(this.camera.fov-a)>.08&&(this.camera.fov+=(a-this.camera.fov)*(1-Math.exp(-12*e)),this.camera.updateProjectionMatrix()),!this.cutscene.active&&!this.cutscene.returning){const _=this._tmpFwd.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),M=this._tmpRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),O=this._tmpIn.set(0,0,0);this.isLocked&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&O.add(_),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&O.sub(_),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&O.add(M),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&O.sub(M));const H=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6:3.3,L=1-Math.exp(-16*e);if(O.lengthSq()>0)O.normalize().multiplyScalar(H),this.velocity.x+=(O.x-this.velocity.x)*L,this.velocity.z+=(O.z-this.velocity.z)*L,this.walkPhase+=e*(H*2.2);else{const k=Math.exp(-14*e);this.velocity.x*=k,this.velocity.z*=k}if(this.velocity.lengthSq()>4e-4){const k=this.camera.position.x+this.velocity.x*e,V=this.camera.position.z+this.velocity.z*e;this._collides(k,this.camera.position.z)?this.velocity.x=0:this.camera.position.x=k,this._collides(this.camera.position.x,V)?this.velocity.z=0:this.camera.position.z=V,this.camera.position.y=1.66+Math.sin(this.walkPhase)*.009*Math.min(1,this.velocity.length()/3),this.updateZoneLabel()}else this.camera.position.y+=(1.66-this.camera.position.y)*Math.min(1,e*8)}if(this.heldItem){this.pourTilt=Math.max(0,this.pourTilt-e*1.15),this.saltShakeAnim=Math.max(0,this.saltShakeAnim-e*2),this.swirlAnim=Math.max(0,this.swirlAnim-e*2);const _=this.swirlAnim>0?Math.cos(t*22)*.03*this.swirlAnim:0,M=this.swirlAnim>0?Math.sin(t*22)*.03*this.swirlAnim:0,O=Math.sin(t*1.9)*.0042,H=this.saltShakeAnim>0?Math.abs(Math.sin(t*36))*.038*this.saltShakeAnim:0,L=this.pourTimer>0?1-this.pourTimer/this.pourDuration:0;let k=0,V=0;if(this.pourTimer>0&&this.pourTargetVessel)if(L<.22){const z=L/.22;k=z*z*(3-2*z),V=k*.52}else if(L<.78){k=1;const z=(L-.22)/.56;V=.52+Math.sin(z*Math.PI*.5)*1.34}else{const z=(L-.78)/.22,he=1-z*z*(3-2*z);k=he,V=he*1.86}else V=this.pourTilt*this.pourTilt*(3-2*this.pourTilt)*1.08;const W=new w(.25+_,-.21+O+H,-.46+M);W.applyQuaternion(this.camera.quaternion);const te=this.camera.position.clone().add(W);if(k>.01&&this.pourTargetVessel){const z=this.pourTargetVessel.mesh.getWorldPosition(this._tmpVec),he=((r=this.pourTargetVessel.spec)==null?void 0:r.h)||.14,Me=new w(1,0,0).applyQuaternion(this.camera.quaternion).setY(0).normalize(),pe=z.clone().addScaledVector(Me,.115).add(new w(0,he+.095,0));pe.distanceTo(this.camera.position)<2.4&&te.lerp(pe,k)}if(this.heldItem.mesh.position.lerp(te,Math.min(1,e*20)),this.heldItem.mesh.quaternion.copy(this.camera.quaternion),this.heldItem.mesh.rotateZ(V+Math.sin(t*36)*.14*this.saltShakeAnim),this.heldItem.mesh.rotateX(-V*.16),this.gloveGroup.visible=!0,this.gloveGroup.position.copy(this.heldItem.mesh.position),this.gloveGroup.quaternion.copy(this.heldItem.mesh.quaternion),this.heldItem.type==="vessel"&&(this.heldItem.moveTiltX=-this.velocity.z*.028,this.heldItem.moveTiltZ=this.velocity.x*.028),this.heldItem.type==="bottle"&&this.heldItem.capMesh){const z=V>.08?.044:0;this.heldItem.capMesh.position.y=this.heldItem.capHomeY+z,this.heldItem.capMesh.position.x=z*.95}}else this.gloveGroup.visible=!1;if(this.pourTimer>0){if(this.pourTimer-=e,this._updatePourArcGeometry(),this.pourSplashAccum+=e,this.vfxSystem&&this.pourTargetVessel&&this.pourSplashAccum>=.065){this.pourSplashAccum=0;const _=this._tmpVec;this.pourTargetVessel.mesh.getWorldPosition(_);const M=((l=this.pourTargetVessel.spec)==null?void 0:l.h)||.14,O=Math.min(.88,(((c=this.pourTargetVessel.mixture)==null?void 0:c.totalVolumeMl)||0)/(((h=this.pourTargetVessel.spec)==null?void 0:h.cap)||250));_.y+=Math.max(.015,O*M*.84),this.vfxSystem.trigger("splash",_,this.pourSplashColor,5),this.vfxSystem.trigger("ripple",_,this.pourSplashColor,1)}this.pourTimer<=0&&(this.pourStream.visible=!1,this.pourTargetVessel=null)}if(this.aimedEntity=this._findAimedEntity(),this.aimedEntity&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle"||this.aimedEntity.type==="flameloop"||this.aimedEntity.type==="thermocouple"||this.aimedEntity.type==="smartglasses")){const _=new w;this.aimedEntity.mesh.getWorldPosition(_),this.aimHalo.position.set(_.x,_.y+.004,_.z),this.aimHalo.visible=!0}else this.aimHalo.visible=!1;if(this.aimedSurface=null,this.aimedPoint=null,this.placeRing.visible=!1,this.heldItem){const _=this.raycaster.ray.origin,M=this.raycaster.ray.direction;if(M.y<-.05)for(const O of this.placeSurfaces){const H=(O.y-_.y)/M.y;if(H>.3&&H<3){const L=_.x+M.x*H,k=_.z+M.z*H;L>=O.minX&&L<=O.maxX&&k>=O.minZ&&k<=O.maxZ&&(!this.aimedPoint||H<_.distanceTo(this.aimedPoint))&&(this.aimedSurface=O,this.aimedPoint=new w(L,O.y,k))}}this.aimedPoint&&(!this.aimedEntity||this.aimedEntity.type==="fumehood")&&(this.placeRing.position.set(this.aimedPoint.x,this.aimedPoint.y+.004,this.aimedPoint.z),this.placeRing.visible=!0)}if(this._updateSmartGlassesProjection(),this.arBeacon.visible){this.arBeacon.rotation.y+=e*2.4;const _=1+Math.sin(t*4.5)*.22;this.arBeaconRing.scale.setScalar(_)}if(this.visorOn&&this.arBearingEl){const _=Math.round((-this.yaw*180/Math.PI%360+360)%360);if(this.arBearingEl.textContent=`${String(_).padStart(3,"0")}°`,this.arCompassDirEl){const M=["N","NE","E","SE","S","SW","W","NW"];this.arCompassDirEl.textContent=M[Math.round(_/45)%8]}}if(this._radarTimer+=e,this._radarTimer>=.066&&(this._radarTimer=0,this._drawRadar()),this._hudTimer+=e,this._hudTimer>=.1){if(this._hudTimer=0,this.updateZoneLabel(),this.visorOn&&this.visorMode!=="QUIZ"&&((d=this.heldItem)==null?void 0:d.type)==="bottle"&&((u=this.aimedEntity)==null?void 0:u.type)==="vessel"){const _=this.aimedEntity.mixture.predictMix(this.heldItem.reagentId),M=this.aimedEntity.mixture.getStoichiometrySummary(),H=new Set(["HNO3","Na2S","NaMetal","KMetal","KMnO4Solid","KClO3","Fe2O3","AlPowder"]).has(this.heldItem.reagentId)&&!((x=(f=this.zoneEl)==null?void 0:f.textContent)!=null&&x.includes("FUME"));if(_||H){this.arPredictEl.classList.remove("hidden");let L=_?`PREDICT: ${_}`:`REAGENT: ${this.heldItem.reagent.formula} (${this.heldItem.reagent.molarity} M)`;M&&(L+=`
${M}`),H&&(L+=`
⚠ SAFETY: Move to Walk-In Fume Hood for volatile/energetic reagent!`),this.arPredictEl.innerText=L}else this.arPredictEl.classList.add("hidden")}else(v=this.arPredictEl)==null||v.classList.add("hidden");if((m=this.activeExperiment)!=null&&m.arSteps&&this.activeStepIdx<this.activeExperiment.arSteps.length){const _=this.activeExperiment.arSteps[this.activeStepIdx];_!=null&&_.targetReagent&&((p=this.aimedEntity)==null?void 0:p.type)==="vessel"&&this.aimedEntity.mixture.has(_.targetReagent,1)&&(this.activeStepIdx++,Ke.playBeep(1640),this.activeStepIdx>=this.activeExperiment.arSteps.length?(this.xp+=35,localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`,"ach")):this.notify(`Step ${this.activeStepIdx} auto-verified: ${((S=ct[_.targetReagent])==null?void 0:S.formula)||_.targetReagent}!`,"ach"),this._renderArSteps(),this._resolveArTarget())}if(this.aimedEntity){if(this.visorOn&&this._lastScanEnt!==this.aimedEntity&&(this._lastScanEnt=this.aimedEntity,Ke.playScanLock()),this.visorOn&&this.arLookBar&&(this.arLookBar.classList.remove("hidden"),this.arLookName.textContent=`SCAN: ${this.aimedEntity.name}`,this.arLookKeysEl&&(this.arLookKeysEl.textContent=this.arTargetEntity?"[I] INFO • [B/N] STEP • [X] GO":"[I] INFO • [Y] VISOR MODE")),this.visorOn&&this.arTeleEl&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle")){this.arTeleEl.classList.remove("hidden");const H=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.pH:this.aimedEntity.reagent.pH,L=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.temperature:22,k=this.aimedEntity.type==="bottle"?`NFPA ${this.aimedEntity.reagent.hazard}`:`${this.aimedEntity.mixture.totalVolumeMl.toFixed(0)}/${((g=this.aimedEntity.spec)==null?void 0:g.cap)||250} mL`;if(this.arTelePhEl.textContent=`pH ${H.toFixed(2)}`,this.arTeleTempEl.textContent=`${L.toFixed(1)} °C`,this.arTeleHazEl.textContent=k,this.arPhFillEl.style.left=`${Math.max(4,Math.min(96,H/14*100))}%`,this.visorMode!=="MINIMAL"&&this._drawSparkline(H,L),this.aimedEntity.type==="vessel"&&this.arLastRxnEl){const V=this.aimedEntity.mixture.getStoichiometrySummary();V&&!this.aimedEntity.mixture.lastEquation&&(this.arLastRxnEl.classList.remove("hidden"),this.arLastRxnEl.textContent=V)}}else(y=this.arTeleEl)==null||y.classList.add("hidden");if(this.visorOn&&this.arLastRxnEl){const H=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.lastEquation:"";H?(this.arLastRxnEl.classList.remove("hidden"),this.arLastRxnEl.textContent=`EQ: ${H}`):this.arLastRxnEl.classList.add("hidden")}this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const _=this.aimedEntity.getDetails?this.aimedEntity.getDetails():"",M=this.aimedEntity.getActions?this.aimedEntity.getActions(this):[],O=`${this.aimedEntity.name}|${_}|${M.join(",")}`;O!==this._lastInspectKey&&(this._lastInspectKey=O,this.inspectName.textContent=this.aimedEntity.name,this.inspectBadge.textContent=this.aimedEntity.badge||"LAB",this.inspectDetails.innerText=_,this.inspectActions.innerHTML=M.map(H=>`<span class="action-pill">${H}</span>`).join(""))}else if(this.aimedPoint&&this.heldItem){this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const _=`surf|${this.aimedSurface.name}|${this.heldItem.name}`;_!==this._lastInspectKey&&(this._lastInspectKey=_,this.inspectName.textContent=this.aimedSurface.name,this.inspectBadge.textContent="WORKSURFACE",this.inspectDetails.innerText=`Place ${this.heldItem.name} on benchtop`,this.inspectActions.innerHTML='<span class="action-pill">[E] Place Here</span>')}else this._lastScanEnt=null,(T=this.arLookBar)==null||T.classList.add("hidden"),(E=this.arTeleEl)==null||E.classList.add("hidden"),(A=this.arLastRxnEl)==null||A.classList.add("hidden"),this._lastInspectKey="",this.crosshairEl.classList.remove("active"),this.inspectCard.classList.add("hidden");((P=this.heldItem)==null?void 0:P.type)==="vessel"&&this.updateHeldHud()}}}const sf=document.getElementById("lab-canvas"),Et=new yv({canvas:sf,antialias:!0,powerPreference:"high-performance"});Et.setSize(window.innerWidth,window.innerHeight);Et.setPixelRatio(Math.min(window.devicePixelRatio,1.35));Et.shadowMap.enabled=!0;Et.shadowMap.type=iu;Et.shadowMap.autoUpdate=!1;Et.shadowMap.needsUpdate=!0;Et.toneMapping=fc;Et.toneMappingExposure=1.04;const tt=new Fu,Ai=new wn(64,window.innerWidth/window.innerHeight,.05,65),ys=new h1(Et);ys.addPass(new d1(tt,Ai));const ry=new B(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Dc=new io(ry,.16,.25,1.85);ys.addPass(Dc);ys.addPass(new p1);let Fo=!0;const Fc=nf(new w(1.38,.933,-.35),3),Bc=nf(new w(2.45,.933,3.92),2);tt.add(Fc);tt.add(Bc);const on=L1(tt,Et),Ji=new D1(tt),ht=[...on.interactables,Fc.userData.rackEntity,Bc.userData.rackEntity],$o=new U1(tt,on.placeSurfaces,ht),Ut=[...on.interactables],yn=[],jn=[],Ka=new Set;let Wi=100,_i=!1,zs=1,J=null;const Xo=(s,e="rxn",t=null,n="")=>{var c,h,d,u;on.updateWallBoard(n||s,s),jn.unshift({time:new Date().toLocaleTimeString(),text:n||s}),jn.length>30&&jn.pop(),Et.shadowMap.needsUpdate=!0;const i=((c=J==null?void 0:J.aimedEntity)==null?void 0:c.type)==="vessel"?J.aimedEntity:(d=(h=J==null?void 0:J.aimedEntity)==null?void 0:h.slot)!=null&&d.occupant?J.aimedEntity.slot.occupant:yn.find(f=>f.mixture.isDetonation||f.mixture.flashTimer>.1),o=!!((u=i==null?void 0:i.mixture)!=null&&u.isDetonation);o||t==="thermite_forge"?Ke.playExplosion(1):(e==="warn"||t==="energetic_blast")&&Ke.playFizz(),J&&(J.notify(s,e),t&&J.unlockAchievement(t));const a=i!=null&&i.mesh?i.mesh.getWorldPosition(new w):J==null?void 0:J.camera.position,r=a?on.isPointInActiveHood(a):!1;if((e==="warn"||s.includes("NO₂")||s.includes("H₂S")||s.includes("THERMITE")||o)&&J){const f=document.getElementById("hud-safety"),x=document.getElementById("hazard-vignette");r?(Wi=Math.min(100,Wi+5),f&&(f.textContent=`SAFE: ${Wi}%`,f.style.color="#34d399")):_i&&(Wi=Math.max(20,Wi-10),f&&(f.textContent=`SAFE: ${Wi}%`,f.style.color="#f87171"),x&&(x.classList.remove("hidden"),setTimeout(()=>x.classList.add("hidden"),1400)),setTimeout(()=>{J==null||J.notify("Safety alert: Perform hazardous reactions inside an active Fume Hood [E].","warn")},950))}if(_i&&o&&(i!=null&&i.mesh)&&!r&&i.kind!=="crucible"&&!i._shattered){const f=i,x=Math.max(450,Math.round((f.mixture.detonationDelay||.75)*1e3)),v=f.mixture.flashColor||16498468,m=f.mixture.detonationReason||"Overpressure fracture";f.mixture.isDetonation=!1;const p=setTimeout(()=>{var S;if(Ka.delete(p),!f._shattered&&((S=f.mesh)!=null&&S.visible)&&_i){const g=f.mesh.getWorldPosition(new w);Ji.trigger("spill",g,v,1),$o.shatterVessel(f,.9,v,Ji),J==null||J.notify(`${m} Press [E] on the glass spot to sweep & replace.`,"warn")}},x);Ka.add(p)}else i!=null&&i.mixture&&(i.mixture.isDetonation=!1);if(J&&(t||e==="warn")){const f=new w,x=i||J.heldItem;if(x!=null&&x.mesh){x.mesh.getWorldPosition(f);const v=t==="thermite_forge"||o?2.85:2.1;J.triggerCutscene(f,n||s,v,38)}}},Uc=Qu(new w(-2.6,.933,.58));tt.add(Uc.entity.mesh);ht.push(Uc.entity);Ut.push(Uc.entity);const kc=ef(new w(-1.55,.933,.58));tt.add(kc.entity.mesh);ht.push(kc.entity);Ut.push(kc.entity);const zc=tf(new w(-.55,.933,.58),"NaOH",Xo);tt.add(zc.entity.mesh);ht.push(zc.entity);Ut.push(zc.entity);const Gc=tf(new w(.45,.933,.58),"KMnO4",Xo);tt.add(Gc.entity.mesh);ht.push(Gc.entity);Ut.push(Gc.entity);const of=Y1(new w(0,.933,.68));tt.add(of.mesh);ht.push(of);const af=G1(new w(-3.05,.933,.58));tt.add(af.mesh);ht.push(af);const rf=oy(new w(-2.15,.933,.35));tt.add(rf.mesh);ht.push(rf);const lf=Q1(new w(2.95,.933,-.35));tt.add(lf.mesh);ht.push(lf);const ly=[["beaker250",new w(-2.05,.933,.64),"250 mL Synthesis Beaker A"],["beaker250",new w(-1.05,.933,.64),"250 mL Synthesis Beaker B"],["beaker500",new w(1.15,.933,.6),"500 mL Reaction Beaker"],["flask250",new w(1.65,.933,.6),"250 mL Titration Flask A"],["flask250",new w(2.1,.933,.6),"250 mL Titration Flask B"],["volumetric250",new w(2.55,.933,.6),"250 mL Volumetric Flask"],["cylinder100",new w(3,.933,.6),"100 mL Graduated Cylinder"],["testtube",new w(1.31,.945,-.35),"Test Tube 1"],["testtube",new w(1.38,.945,-.35),"Test Tube 2"],["testtube",new w(1.45,.945,-.35),"Test Tube 3"]];for(const[s,e,t]of ly){const n=ho(s,e,t);tt.add(n.mesh),ht.push(n),Ut.push(n),yn.push(n)}const ji=ho("beaker250",new w(-1.55,.933,-.35),"DI Water Supply Beaker");ji.mixture.addReagent("H2O",140);ji.updateVisuals();tt.add(ji.mesh);ht.push(ji);Ut.push(ji);yn.push(ji);const Vc=Qu(new w(-2.6,.933,3.92));tt.add(Vc.entity.mesh);ht.push(Vc.entity);Ut.push(Vc.entity);const Wc=ef(new w(-1.55,.933,3.92));tt.add(Wc.entity.mesh);ht.push(Wc.entity);Ut.push(Wc.entity);const qc=X1(new w(-.55,.933,3.92));tt.add(qc.entity.mesh);ht.push(qc.entity);Ut.push(qc.entity);const Kc=j1(new w(-3.3,.933,3.92));tt.add(Kc.entity.mesh);ht.push(Kc.entity);Ut.push(Kc.entity);const tr=sy(new w(-2.7,.933,4.92),Xo);tr.entity.mesh.rotation.y=Math.PI;tt.add(tr.entity.mesh);ht.push(tr.entity);Ut.push(tr.entity);const cy=[["beaker250",new w(.35,.933,3.92),"Salt Analysis Beaker 1"],["beaker250",new w(.85,.933,3.92),"Salt Analysis Beaker 2"],["roundbottom500",new w(1.38,.933,3.92),"500 mL Round-Bottom Flask"],["crucible",new w(1.92,.933,3.92),"Porcelain Crucible A"],["testtube",new w(2.41,.945,3.92),"Salt Test Tube A"],["testtube",new w(2.49,.945,3.92),"Salt Test Tube B"],["flask250",new w(2.95,.933,3.92),"Organic Reaction Flask"]];for(const[s,e,t]of cy){const n=ho(s,e,t);tt.add(n.mesh),ht.push(n),Ut.push(n),yn.push(n)}for(const s of[Fc.userData.rackEntity,Bc.userData.rackEntity])for(const e of s.slots){const t=yn.find(n=>n.kind==="testtube"&&n.mesh.position.distanceTo(e.worldPos)<.05);t&&(e.occupant=t,t.placedSlot=e)}const $c=[],Xc=[],Yc=[];for(const s of Object.values(ct))s.shelf==="island"?$c.push(s.id):s.shelf==="hood"?Yc.push(s.id):Xc.push(s.id);const lc=Math.max(1,Math.ceil($c.length/2)),Dd=lc>1?Math.min(.62,6/(lc-1)):0;$c.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((lc-1)*Dd)/2+n*Dd,o=t===0?.01:.19,a=er(s,new w(i,1.455,o));tt.add(a.mesh),ht.push(a)});const cc=Math.max(1,Math.ceil(Xc.length/2)),Fd=cc>1?Math.min(.41,6.15/(cc-1)):0;Xc.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((cc-1)*Fd)/2+n*Fd,o=t===0?4.3:4.5,a=er(s,new w(i,1.455,o));a.mesh.rotation.y=Math.PI,tt.add(a.mesh),ht.push(a)});const Zc=V1(new w(-7.4,.933,-9.3));tt.add(Zc.entity.mesh);ht.push(Zc.entity);Ut.push(Zc.entity);const cf=ty(new w(-8.32,.933,-9.35));tt.add(cf.mesh);ht.push(cf);const Jc=ey(new w(-12.35,.933,3.45));Jc.mesh.rotation.y=Math.PI/2;tt.add(Jc.mesh);ht.push(Jc);const jc=ny(new w(12.35,.933,-2.5));jc.mesh.rotation.y=-Math.PI/2;tt.add(jc.mesh);ht.push(jc);const nr=iy(new w(12.35,.933,1.4));nr.mesh.rotation.y=-Math.PI/2;tt.add(nr.mesh);ht.push(nr);Ut.push(nr);const Qc=W1(new w(-6.1,.933,-9.3));tt.add(Qc.entity.mesh);ht.push(Qc.entity);Ut.push(Qc.entity);const eh=q1(new w(-4.5,.933,-9.3));tt.add(eh.entity.mesh);ht.push(eh.entity);Ut.push(eh.entity);const th=K1(new w(-2.75,.933,-9.3));tt.add(th.entity.mesh);ht.push(th.entity);Ut.push(th.entity);const nh=$1(new w(-1.1,.933,-9.3));tt.add(nh.entity.mesh);ht.push(nh.entity);Ut.push(nh.entity);const ih=Z1(new w(.2,.933,-9.3));tt.add(ih.entity.mesh);ht.push(ih.entity);Ut.push(ih.entity);let Ki=qa[0];const vn=ho("beaker250",new w(1.15,.933,-9.3),"Mystery JEE Sample [?]");tt.add(vn.mesh);ht.push(vn);Ut.push(vn);yn.push(vn);function hc(s){Ki=qa[Math.floor(Math.random()*qa.length)],vn.mixture.clear(),vn.mixture.addReagent(Ki.reagentId,80),vn.mixture.mysteryTag=Ki.id,vn.updateVisuals(),s.notify(`${Ki.label} dispensed into Mystery Beaker! Test it and answer in Lab Book [L].`,"rxn")}const hf=J1(new w(1.5,.933,-9.3),hc);tt.add(hf.mesh);ht.push(hf);for(const[s,e,t]of[[-3.15,.933,.58],[-3.15,.933,4.3],[12.15,.933,-1.65]]){const n=er("H2O",new w(s,e,t));n.name="Deionized Water Wash Bottle (H₂O)",tt.add(n.mesh),ht.push(n)}const hy=[["flask250",new w(2.95,.955,-9.15),"Hood A Reaction Flask"],["beaker500",new w(3.55,.955,-9.15),"Hood A 500 mL Beaker"],["crucible",new w(6.25,.955,-9.15),"Hood B Thermite Crucible"],["beaker500",new w(6.85,.955,-9.15),"Hood B Heavy Beaker"],["crucible",new w(9.55,.955,-9.15),"Hood C Containment Crucible"],["beaker500",new w(10.15,.955,-9.15),"Hood C Containment Beaker"]];for(const[s,e,t]of hy){const n=ho(s,e,t);tt.add(n.mesh),ht.push(n),Ut.push(n),yn.push(n)}const dy=[3.6,6.9,10.2],Bd=Math.ceil(Yc.length/3);Yc.forEach((s,e)=>{const t=Math.min(2,Math.floor(e/Bd)),n=e-t*Bd,i=Math.floor(n/4),o=n%4,a=dy[t]-.54+o*.36,r=i===0?-9.62:-9.42,l=er(s,new w(a,.955,r));tt.add(l.mesh),ht.push(l)});const uy=[["beaker250",new w(-12.3,.933,-4),"Reserve 250 mL Beaker"],["beaker500",new w(-12.3,.933,-3.1),"Reserve 500 mL Beaker"],["flask250",new w(-12.3,.933,-2.2),"Reserve Erlenmeyer Flask"],["volumetric250",new w(-12.3,.933,-1.3),"Reserve Volumetric Flask"],["roundbottom500",new w(-12.3,.933,-.4),"Reserve Round-Bottom Flask"],["crucible",new w(-12.3,.933,.5),"Reserve Porcelain Crucible"],["cylinder100",new w(-12.3,.933,1.4),"Reserve 100 mL Cylinder"],["testtube",new w(-12.3,.933,2.3),"Reserve Test Tube"]];for(const[s,e,t]of uy){const n=ho(s,e,t);tt.add(n.mesh),ht.push(n),Ut.push(n),yn.push(n)}J=new ay(Ai,tt,sf,on,ht,Xo);J.vfxSystem=Ji;const sh=document.getElementById("notebook-tabs"),qn=document.getElementById("book-left-content"),mi=document.getElementById("book-right-content"),gi=document.getElementById("book-left-folio"),xi=document.getElementById("book-right-folio");let Dn=0,dn=Vo[0].items[0],cl="",hl="",Bs=Wa[0],zi=JSON.parse(localStorage.getItem("alchemia_journal")||"[]"),Hn=!1,Pa=0;function sn(){var a,r,l,c,h,d,u,f,x,v;if(sh.querySelectorAll(".nb-tab").forEach(m=>{m.classList.toggle("active",m.dataset.tab===String(Dn))}),Dn==="flowchart"){gi.textContent="+1 / +2 PRACTICAL SALT ANALYSIS MAPS",xi.textContent="EXAM NOTES, FORMULAS & VIVA TRAPS",qn.innerHTML=`<svg viewBox="0 0 380 340" style="width:100%;height:auto;font-family:Segoe UI,sans-serif;font-size:10.5px;">
      <rect x="10" y="6" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="27" fill="#38bdf8" text-anchor="middle" font-weight="bold">Gr 0: NH₄⁺ → NaOH + Δ → NH₃↑ (White fumes w/ HCl)</text>
      <rect x="10" y="46" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="67" fill="#f8fafc" text-anchor="middle" font-weight="bold">Gr I: Pb²⁺ → Dil. HCl → PbCl₂↓ (KI Golden / K₂CrO₄ Yellow)</text>
      <rect x="10" y="86" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="107" fill="#34d399" text-anchor="middle" font-weight="bold">Gr II: Cu²⁺ → H₂S+HCl → CuS↓ (NH₃ Blue / K₄Fe(CN)₆ Brown)</text>
      <rect x="10" y="126" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="147" fill="#fbbf24" text-anchor="middle" font-weight="bold">Gr III: Fe³⁺ (KSCN Red / Prussian Blue) • Al³⁺ (White Al(OH)₃↓)</text>
      <rect x="10" y="166" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="187" fill="#c084fc" text-anchor="middle" font-weight="bold">Gr IV: Zn²⁺ (White) • Mn²⁺ (Pink) • Ni²⁺ (Green) • Co²⁺ (Blue SCN)</text>
      <rect x="10" y="206" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="227" fill="#fb7185" text-anchor="middle" font-weight="bold">Gr V: Ba²⁺ (Yellow CrO₄²⁻/Green) • Sr²⁺ (Crimson) • Ca²⁺ (Brick-Red)</text>
      <rect x="10" y="246" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="267" fill="#cbd5e1" text-anchor="middle" font-weight="bold">Dil. H₂SO₄ Anions: CO₃²⁻ (Limewater) • S²⁻ (PbS Black) • NO₂⁻ (I₂ Blue)</text>
      <rect x="10" y="286" width="360" height="34" rx="6" fill="#450a0a"/><text x="190" y="307" fill="#fca5a5" text-anchor="middle" font-weight="bold">Conc. H₂SO₄: Cl⁻ (AgCl) • Br⁻ (AgBr) • I⁻ (AgI) • NO₃⁻ (Brown Ring)</text>
    </svg>`,mi.innerHTML=`
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">+1 / +2 Titration Formula Sheet (Board Exam)</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Molarity:</b> M₁V₁ / n₁ = M₂V₂ / n₂<br/>
          • <b>Redox n-factors:</b> KMnO₄ = <b>5</b> (acidic), Oxalic Acid = <b>2</b>, Mohr's Salt = <b>1</b><br/>
          • <b>Indicators:</b> KMnO₄ is a <i>self-indicator</i> (colorless → faint permanent pink). HCl/NaOH uses Phenolphthalein (pH 8.2–10).
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Why Group Reagents Precipitate (Common Ion Effect)</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Gr II vs Gr IV:</b> HCl suppresses [S²⁻] via common-ion H⁺ so only low-Ksp sulfides (CuS) precipitate; NH₄OH raises [S²⁻] for ZnS, MnS, NiS, CoS!<br/>
          • <b>Amphoteric Zn²⁺:</b> Zn(OH)₂ dissolves in excess NaOH → [Zn(OH)₄]²⁻.
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Organic Functional Group Quick-Check</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Aldehyde:</b> Tollens (Silver Mirror) / Fehling (Brick-Red Cu₂O↓)<br/>
          • <b>Phenol:</b> Neutral FeCl₃ (Deep Violet Complex)<br/>
          • <b>Acetate (CH₃COO⁻):</b> Neutral FeCl₃ (Wine Red) / Ethanol + H₂SO₄ (Fruity Ester)
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Flame Test Spectral Strip (Quick Recall)</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;font-size:10.5px;font-weight:700;margin-top:4px;">
          <span style="background:#f43f5e;color:#fff;padding:2px 6px;border-radius:4px;">Li⁺ Crimson</span>
          <span style="background:#fbbf24;color:#000;padding:2px 6px;border-radius:4px;">Na⁺ Gold</span>
          <span style="background:#c084fc;color:#fff;padding:2px 6px;border-radius:4px;">K⁺ Lilac</span>
          <span style="background:#f97316;color:#fff;padding:2px 6px;border-radius:4px;">Ca²⁺ Brick-Red</span>
          <span style="background:#ef4444;color:#fff;padding:2px 6px;border-radius:4px;">Sr²⁺ Scarlet</span>
          <span style="background:#84cc16;color:#000;padding:2px 6px;border-radius:4px;">Ba²⁺ Apple-Green</span>
          <span style="background:#10b981;color:#fff;padding:2px 6px;border-radius:4px;">Cu²⁺ Emerald</span>
        </div>
      </div>
      <div class="calc-card">
        <div class="calc-title">High-Yield Solubility &amp; Ksp Traps</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>PbCl₂:</b> White Group I needles, <i>soluble in hot H₂O</i> (unlike AgCl!).<br/>
          • <b>BaSO₄ vs BaSO₃:</b> BaSO₄ is insoluble in conc. HCl; BaSO₃ dissolves → SO₂↑.<br/>
          • <b>Ag Halides in NH₃:</b> AgCl (soluble) • AgBr (sparingly) • AgI (insoluble!).<br/>
          • <b>ZnS:</b> The only <i>white</i> Group IV sulfide (CoS, NiS, FeS are black; MnS buff-pink).
        </div>
      </div>
    `;return}if(Dn==="quiz"){const m=Po?Ud.filter(g=>Vi.has(g.id)):Ud;if(m.length===0){gi.textContent="SPACED REPETITION DRILL",xi.textContent="MISTAKE NOTEBOOK EMPTY",qn.innerHTML='<div class="proto-title">Zero Missed Cards!</div><div class="proto-desc">You cleared every missed flashcard.</div><button id="btn-fc-all" class="j-btn primary">Practice All Flashcards</button>',mi.innerHTML='<div class="proto-desc">Keep testing yourself using Mystery Salt [?] or Smart Glasses QUIZ mode [Y].</div>',(a=document.getElementById("btn-fc-all"))==null||a.addEventListener("click",()=>{Po=!1,Gi=0,sn()});return}Gi=Gi%m.length;const p=m[Gi];gi.textContent=`FLASHCARD ${Gi+1} / ${m.length}`,xi.textContent=`MISTAKE NOTEBOOK (${Vi.size} SAVED)`,qn.innerHTML=`
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <button id="btn-fc-toggle" class="j-btn">${Po?"Show All Cards":`Drill Missed Only (${Vi.size})`}</button>
        <button id="btn-fc-next" class="j-btn">Skip / Next →</button>
      </div>
      <div class="proto-title">${p.q}</div>
      <div id="fc-opts" style="display:grid;gap:7px;margin-top:10px;"></div>
    `,mi.innerHTML=`<div class="proto-title">Study Tip</div><div class="proto-desc">${Vi.has(p.id)?"This card is flagged in your Mistake Notebook — get it right to clear it!":"Answering wrong automatically saves the question for revision."}<br/><br/><b>Quick Reference:</b> Open the <b>Flowcharts</b> tab anytime for Cation &amp; Anion analysis groups.</div>`,(r=document.getElementById("btn-fc-toggle"))==null||r.addEventListener("click",()=>{Po=!Po,Gi=0,sn()}),(l=document.getElementById("btn-fc-next"))==null||l.addEventListener("click",()=>{Gi++,sn()});const S=document.getElementById("fc-opts");p.opts.forEach((g,y)=>{const T=document.createElement("button");T.className="j-btn",T.style.textAlign="left",T.textContent=`${String.fromCharCode(65+y)}. ${g}`,T.addEventListener("click",()=>{y===p.ans?(Vi.delete(p.id),localStorage.setItem("alchemia_missed_fc",JSON.stringify([...Vi])),J.xp+=15,localStorage.setItem("alchemia_xp",String(J.xp)),J._updateRankHud(),J.notify(`Correct! ${p.note} (+15 XP)`,"ach"),Gi++):(Vi.add(p.id),localStorage.setItem("alchemia_missed_fc",JSON.stringify([...Vi])),J.notify(`Saved to Mistake Notebook! Hint: ${p.note}`,"warn")),sn()}),S==null||S.appendChild(T)});return}if(Dn==="catalog"){gi.textContent=`REACTION ENCYCLOPEDIA (${Wa.length} REACTIONS)`,xi.textContent="REACTION MECHANISM & NOTES",qn.innerHTML=`<input id="cat-search" class="book-search" placeholder="Filter reactions (e.g. Fe3+, Tollens, Thermite, CrO5, AgNO3)..." value="${hl.replace(/"/g,"&quot;")}" />`;const m=document.createElement("div"),p=hl.trim().toLowerCase(),S=Wa.filter(g=>!p||`${g.cat} ${g.name} ${g.eq} ${g.note}`.toLowerCase().includes(p));for(const g of S){const y=document.createElement("div");y.className=`book-item ${g===Bs?"selected":""}`,y.innerHTML=`<div class="book-item-title">${g.name}</div><div class="book-item-eq">${g.eq}</div>`,y.addEventListener("click",()=>{Bs=g,sn()}),m.appendChild(y)}qn.appendChild(m),document.getElementById("cat-search").addEventListener("input",g=>{hl=g.target.value,sn();const y=document.getElementById("cat-search");y&&(y.focus(),y.setSelectionRange(y.value.length,y.value.length))}),mi.innerHTML=`
      <div class="proto-title">${Bs.name}</div>
      <div class="proto-eq">${Bs.eq}</div>
      <div class="proto-desc"><b>Category:</b> ${Bs.cat}<br/><br/><b>Mechanism &amp; Lab Note:</b><br/>${Bs.note}</div>
    `;return}if(Dn==="mystery"){gi.textContent=Hn?"JEE PRACTICAL EXAM MODE (TIMED)":"JEE UNKNOWN SALT CHALLENGE",xi.textContent="SUBMIT IDENTIFICATION & VIVA";const m=Hn?Math.floor((Date.now()-Pa)/1e3):0;qn.innerHTML=`
      <div class="proto-title">${Hn?`Timed Practical Exam (${m}s elapsed)`:"Unknown Sample Analyzer"}</div>
      <div class="proto-desc">
        Walk to the <b>JEE Unknown Salt Generator [?]</b> in the Analytical Suite (or dispense right here) to fill the Mystery Beaker with an unlabeled salt.<br/><br/>
        Use reagents (KSCN, BaCl₂, AgNO₃, NH₄OH, KI, HCl), the <b>pH Meter</b>, and the <b>Platinum Flame Test Loop</b> to identify both Cation and Anion!
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="btn-dispense-mystery" class="btn-ar-guide">Dispense Mystery Salt [?]</button>
        <button id="btn-toggle-exam" class="j-btn">${Hn?"Switch to Practice Hints":"Start Timed Exam Mode (No Hints)"}</button>
      </div>
    `,document.getElementById("btn-dispense-mystery").addEventListener("click",()=>{hc(J),Hn&&(Pa=Date.now()),sn()}),document.getElementById("btn-toggle-exam").addEventListener("click",()=>{Hn=!Hn,Pa=Date.now(),Hn&&!vn.mixture.mysteryTag&&hc(J),sn()});const S={default:[{q:"Why does the Brown Ring Test require conc. H₂SO₄ poured slowly down the test-tube side?",opts:["To form a distinct dense acid interface hosting [Fe(H₂O)₅(NO)]²⁺","To precipitate BaSO₄ quickly","To cool the water below 0 °C","To neutralize NaOH"],ans:0},{q:"Why must metallic Na or K + H₂O run inside an active chemical Fume Hood?",opts:["It releases explosive H₂↑ gas and caustic alkali mist","It absorbs atmospheric nitrogen","It freezes the beaker glass","It forms harmless CO₂ bubbles"],ans:0},{q:"What confirms chloride ions (Cl⁻) after adding AgNO₃ + dilute HNO₃?",opts:["Curdy white AgCl↓ soluble in excess NH₄OH","Yellow precipitate insoluble in NH₄OH","Crimson flame test","Instant blue chemiluminescence"],ans:0},{q:"Which flame color confirms Potassium (K⁺) ions on a clean Platinum wire loop?",opts:["Lilac / Pale Violet","Golden Yellow","Apple Green","Brick Red"],ans:0}]}.default,g=Ki.id.charCodeAt(0)%S.length,y=S[g],T=`viva_${Ki.id}`,E=!!((c=window._solvedVivas)!=null&&c.has(T));mi.innerHTML=`
      <div class="proto-title">${vn.mixture.mysteryTag?Ki.label:"No Active Sample Yet"}</div>
      <div class="proto-eq">${vn.mixture.mysteryTag?Hn?"EXAM MODE: Hints Locked! Test physically with reagents.":`Hint: ${Ki.hint}`:'Click "Dispense Mystery Salt" on the left page to begin!'}</div>
      <div style="font-size:11px;color:#52525b;margin-bottom:8px;font-family:var(--mono);">Rubric: Salt ID (+45/+80 XP) • Group Reagent • Confirmatory • Viva MCQ (+25 XP once)</div>
      <div class="proto-desc">1. Select the matching Salt Identity:</div>
      <div class="quiz-grid" id="quiz-grid"></div>
      <div class="calc-card" style="margin-top:12px;">
        <div class="calc-title">CBSE / JEE Viva MCQ ${E?"(Completed ✓)":"(+25 XP one-time)"}</div>
        <div style="font-size:12px;color:#27272a;margin-bottom:8px;"><b>Q:</b> ${y.q}</div>
        <div id="viva-opts" style="display:grid;gap:5px;"></div>
      </div>
    `;const A=document.getElementById("viva-opts");y.opts.forEach((_,M)=>{const O=document.createElement("button");O.className="j-btn",O.style.textAlign="left",O.textContent=`${String.fromCharCode(65+M)}. ${_}`,O.disabled=E,O.addEventListener("click",()=>{window._solvedVivas||(window._solvedVivas=new Set),!window._solvedVivas.has(T)&&(M===y.ans?(window._solvedVivas.add(T),J.xp+=25,localStorage.setItem("alchemia_xp",String(J.xp)),J._updateRankHud(),J.notify("Viva MCQ Correct (+25 XP)!","ach"),sn()):J.notify("Not quite — review the confirmatory reagent & try again!","warn"))}),A==null||A.appendChild(O)});const P=document.getElementById("quiz-grid");qa.forEach(_=>{const M=document.createElement("button");M.className="quiz-btn",M.textContent=`${ct[_.reagentId].formula} (${_.cation} / ${_.anion})`,M.addEventListener("click",()=>{if(!vn.mixture.mysteryTag){J.notify("Dispense a Mystery Salt first!","warn");return}if(_.id===vn.mixture.mysteryTag){const O=Hn?Math.max(1,Math.floor((Date.now()-Pa)/1e3)):0,H=Hn?80:45;vn.mixture.mysteryTag=null,J.unlockAchievement("mystery_solver"),J.xp+=H,localStorage.setItem("alchemia_xp",String(J.xp)),J._updateRankHud(),J.notify(Hn?`EXAM PASSED (Grade A+ in ${O}s): Identified ${ct[_.reagentId].name} (+${H} XP)!`:`CORRECT! Identified ${ct[_.reagentId].name} (+45 XP)!`,"ach"),sn()}else J.notify(`Not ${ct[_.reagentId].formula} — run another confirmatory test!`,"warn")}),P.appendChild(M)});return}if(Dn==="journal"){gi.textContent="SAVED LAB LOGS",xi.textContent="PERSONAL RESEARCH JOURNAL",qn.innerHTML=zi.length===0?'<div class="proto-desc">No saved observations yet. Write your titration volumes, flame colors, or reaction logs on the right page!</div>':zi.map(m=>`<div class="journal-entry"><div class="journal-date">${m.date}</div><div class="journal-text">${m.text.replace(/</g,"&lt;")}</div></div>`).join(""),mi.innerHTML=`
      <div class="proto-title">Record Lab Observation</div>
      <textarea id="journal-input" class="journal-area" placeholder="Record molarities, observed colors, precipitates, temperature changes, or JEE test confirmations..."></textarea>
      <div class="journal-btns" style="flex-wrap:wrap;gap:6px;">
        <button id="btn-insert-rxn" class="j-btn">Insert Last Rxn</button>
        <button id="btn-save-journal" class="j-btn primary">Save Entry (+XP)</button>
        <button id="btn-export-report" class="j-btn">Export .md</button>
        <button id="btn-export-record" class="j-btn">Practical Sheet (.html)</button>
        <button id="btn-export-csv" class="j-btn">Sensor CSV (.csv)</button>
        <button id="btn-save-ws" class="j-btn">Save Workspace</button>
        <button id="btn-load-ws" class="j-btn">Load Workspace</button>
      </div>
      ${jn.length?`<div class="calc-card" style="margin-top:12px;"><div class="calc-title">Auto-Captured Session Reactions (Click Save to record)</div><div style="font-family:var(--mono);font-size:11px;color:#3f3f46;line-height:1.5;">${jn.slice(0,6).map(m=>`• [${m.time}] ${m.text.replace(/</g,"&lt;")}`).join("<br/>")}</div></div>`:""}
    `,(h=document.getElementById("btn-export-record"))==null||h.addEventListener("click",()=>{var y;const m=jn.length?jn.map((T,E)=>`<tr><td>${E+1}</td><td>${T.time}</td><td>${T.text.replace(/</g,"&lt;")}</td></tr>`).join(""):'<tr><td colspan="3">Perform experiments to populate observations.</td></tr>',p=`<!doctype html><html><head><meta charset="utf-8"><title>Alchemia Practical Record</title><style>body{font-family:Segoe UI,Arial,sans-serif;max-width:860px;margin:28px auto;color:#111}h1{border-bottom:2px solid #0f172a;padding-bottom:6px}table{width:100%;border-collapse:collapse;margin:14px 0}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left;font-size:13px}th{background:#f1f5f9}.note{background:#f8fafc;border-left:4px solid #0284c7;padding:10px 14px;margin:12px 0}@media print{button{display:none}}</style></head><body><button onclick="window.print()">Print / Save as PDF</button><h1>Alchemia Practical Record Sheet</h1><p><b>Rank:</b> ${((y=document.getElementById("hud-rank"))==null?void 0:y.textContent)||"Chem"} | <b>XP:</b> ${J.xp} | <b>Safety Score:</b> ${Wi}% | <b>Date:</b> ${new Date().toLocaleDateString()}</p><div class="note"><b>Aim:</b> Perform qualitative, volumetric, and thermochemical experiments with observation &amp; inference logging.</div><h3>Observation &amp; Reaction Table</h3><table><thead><tr><th>#</th><th>Time</th><th>Balanced Equation / Observation</th></tr></thead><tbody>${m}</tbody></table><h3>Student Journal Notes</h3><p>${zi.map(T=>`<b>${T.date}:</b> ${T.text.replace(/</g,"&lt;")}`).join("<br/><br/>")||"None recorded."}</p><h3>Safety Precautions</h3><ul><li>Perform alkali metal, concentrated acid, and gas-evolution reactions inside an active Fume Hood.</li><li>Wear safety goggles &amp; nitrile gloves; rinse glassware with deionized water between tests.</li></ul></body></html>`,S=new Blob([p],{type:"text/html;charset=utf-8"}),g=document.createElement("a");g.href=URL.createObjectURL(S),g.download=`Alchemia_Practical_Record_${new Date().toISOString().slice(0,10)}.html`,g.click(),URL.revokeObjectURL(g.href),J.notify("Exported Printable Practical Record Sheet (.html)!","ach")}),(d=document.getElementById("btn-export-csv"))==null||d.addEventListener("click",()=>{const m="Vessel,Volume_mL,pH,Temp_C,Precipitates,Stoichiometry",p=yn.map(y=>{var P;const T=y.mixture,E=T.precipitates.map(_=>_.formula).join("|")||"None",A=(((P=T.getStoichiometrySummary)==null?void 0:P.call(T))||"").replace(/,/g,";");return`"${y.name}",${T.totalVolumeMl.toFixed(1)},${T.pH.toFixed(2)},${T.temperature.toFixed(1)},"${E}","${A}"`}),S=new Blob([[m,...p].join(`
`)],{type:"text/csv;charset=utf-8"}),g=document.createElement("a");g.href=URL.createObjectURL(S),g.download=`Alchemia_Sensor_Log_${new Date().toISOString().slice(0,10)}.csv`,g.click(),URL.revokeObjectURL(g.href),J.notify("Exported CSV Sensor Data Log (.csv)!","ach")}),(u=document.getElementById("btn-save-ws"))==null||u.addEventListener("click",()=>{const m=yn.map(p=>({name:p.name,components:{...p.mixture.components},solidGrams:{...p.mixture.solidGrams},precipitates:p.mixture.precipitates.map(S=>({...S})),silverMirror:p.mixture.silverMirror,foamLevel:p.mixture.foamLevel,mysteryTag:p.mixture.mysteryTag,temp:p.mixture.temperature,pos:[p.mesh.position.x,p.mesh.position.y,p.mesh.position.z]}));localStorage.setItem("alchemia_workspace_v2",JSON.stringify(m)),J.notify(`Saved full lab workspace (${m.length} vessels + precipitates)!`,"ach")}),(f=document.getElementById("btn-load-ws"))==null||f.addEventListener("click",()=>{try{const m=localStorage.getItem("alchemia_workspace_v2")||localStorage.getItem("alchemia_workspace_v1");if(!m){J.notify("No saved workspace found yet.","warn");return}const p=JSON.parse(m);$o.restoreAll(),yn.forEach((S,g)=>{p[g]&&(S.mixture.clear(),S.mixture.components={...p[g].components||{}},S.mixture.solidGrams={...p[g].solidGrams||{}},S.mixture.precipitates=Array.isArray(p[g].precipitates)?p[g].precipitates.map(y=>({...y})):[],S.mixture.silverMirror=p[g].silverMirror||0,S.mixture.foamLevel=p[g].foamLevel||0,S.mixture.mysteryTag=p[g].mysteryTag||null,S.mixture.temperature=p[g].temp||22,Array.isArray(p[g].pos)&&p[g].pos.length===3&&!S.placedSlot&&S.mesh.position.set(p[g].pos[0],p[g].pos[1],p[g].pos[2]),S.mixture.recomputeVisuals(),S.updateVisuals())}),J.notify("Loaded full lab workspace (reagents, precipitates, mirrors & temps)!","ach")}catch{J.notify("Failed to load workspace data.","warn")}}),(x=document.getElementById("btn-export-report"))==null||x.addEventListener("click",()=>{var g;const m=["# Alchemia Laboratory Report",`**Researcher Rank:** ${((g=document.getElementById("hud-rank"))==null?void 0:g.textContent)||"Chem"} | **XP:** ${J.xp} | **Safety Score:** ${Wi}%`,"",`## Auto-Captured Reactions (${jn.length})`,...jn.length?jn.map(y=>`- [${y.time}] ${y.text}`):["- None yet"],"",`## Saved Lab Journal Notes (${zi.length})`,...zi.length?zi.map(y=>`### ${y.date}
${y.text}
`):["No manual notes recorded."]].join(`
`),p=new Blob([m],{type:"text/markdown;charset=utf-8"}),S=document.createElement("a");S.href=URL.createObjectURL(p),S.download=`Alchemia_Lab_Report_${new Date().toISOString().slice(0,10)}.md`,S.click(),URL.revokeObjectURL(S.href),J.notify("Exported Markdown Lab Report (.md)!","ach")}),document.getElementById("btn-insert-rxn").addEventListener("click",()=>{const m=document.getElementById("journal-input");J.lastReactionSummary?m.value=(m.value?m.value+`
`:"")+`[Observed] ${J.lastReactionSummary}`:J.notify("Perform a reaction first to insert its live data.","warn")}),document.getElementById("btn-save-journal").addEventListener("click",()=>{const p=document.getElementById("journal-input").value.trim();p&&(zi.unshift({date:new Date().toLocaleString(),text:p}),localStorage.setItem("alchemia_journal",JSON.stringify(zi.slice(0,40))),J.unlockAchievement("journal_author"),sn())});return}if(Dn==="ach"){gi.textContent="MILESTONES & BADGES",xi.textContent="CAREER PROFILE",qn.innerHTML=rc.map(m=>{const p=J.unlockedAch.has(m.id);return`
        <div class="ach-card ${p?"unlocked":""}">
          <div class="ach-title"><span>${p?"★ ":"☆ "}${m.title}</span><span class="ach-xp">+${m.xp} XP</span></div>
          <div class="ach-desc">${m.desc}</div>
        </div>
      `}).join(""),mi.innerHTML=`
      <div class="proto-title">Researcher Profile</div>
      <div class="proto-eq">Rank: ${document.getElementById("hud-rank").textContent}  |  Total XP: ${J.xp}</div>
      <div class="proto-desc">
        Unlocked Milestones: <b>${J.unlockedAch.size} / ${rc.length}</b><br/><br/>
        Complete JEE qualitative salt tests, +1/+2 volumetric titrations, organic tests, Mystery Salt challenges, and high-energy demonstrations to earn XP!
      </div>
    `;return}if(Dn==="calc"){gi.textContent="STOICHIOMETRY & TITRATION SOLVER",xi.textContent="pH / pOH & INDICATOR LAB CALCULATOR",qn.innerHTML=`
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
    `,mi.innerHTML=`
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
    `;const m=()=>{const p=parseFloat(document.getElementById("c-m1").value)||0,S=parseFloat(document.getElementById("c-v1").value)||0,g=parseFloat(document.getElementById("c-m2").value)||1e-4,y=p*S/1e3,T=p*S/g;document.getElementById("calc-dil-out").textContent=`V₂ Needed = ${T.toFixed(2)} mL  |  Moles n = ${y.toFixed(4)} mol`;const E=parseFloat(document.getElementById("c-sm").value)||0,A=parseFloat(document.getElementById("c-sv").value)||0,P=parseFloat(document.getElementById("c-smm").value)||0,_=E*(A/1e3)*P;document.getElementById("calc-mass-out").textContent=`Weigh ${_.toFixed(3)} g solid solute on Analytical Balance`;const M=Math.max(0,Math.min(14,parseFloat(document.getElementById("c-ph").value)||0)),O=14-M,H=Math.pow(10,-M),L=M<3?"#ef4444":M<5.5?"#f97316":M<6.5?"#eab308":M<7.8?"#22c55e":M<10?"#06b6d4":"#7c3aed",k=M>=8.2?"Magenta Pink":"Colorless",V=M<3.2?"Crimson Red":M<4.5?"Orange":"Golden Yellow";document.getElementById("calc-ph-out").innerHTML=`pOH = ${O.toFixed(2)} | [H⁺] = ${H.toExponential(2)} M<br/><span class="ph-swatch" style="background:${L}"></span>Universal Ind | Phenolphthalein: <b>${k}</b> | Methyl Orange: <b>${V}</b>`};["c-m1","c-v1","c-m2","c-sm","c-sv","c-smm","c-ph","c-temp"].forEach(p=>{var S;(S=document.getElementById(p))==null||S.addEventListener("input",m)}),m();return}const s=Vo[Number(Dn)]||Vo[0];gi.textContent=`${s.category.toUpperCase()} (${s.items.length} PROTOCOLS)`,xi.textContent="STEP-BY-STEP EXPERIMENT PROTOCOL";const e=cl.trim().toLowerCase(),t=s.items.filter(m=>!e||`${m.title} ${m.equation} ${m.steps}`.toLowerCase().includes(e));!t.includes(dn)&&t.length>0&&(dn=t[0]),qn.innerHTML=`<input id="proto-search" class="book-search" placeholder="Search experiments in ${s.category}..." value="${cl.replace(/"/g,"&quot;")}" />`;for(const m of t){const p=document.createElement("div");p.className=`book-item ${m===dn?"selected":""}`,p.innerHTML=`<div class="book-item-title">${m.title}</div><div class="book-item-eq">${m.equation}</div>`,p.addEventListener("click",()=>{dn=m,sn()}),qn.appendChild(p)}document.getElementById("proto-search").addEventListener("input",m=>{cl=m.target.value,sn();const p=document.getElementById("proto-search");p&&(p.focus(),p.setSelectionRange(p.value.length,p.value.length))});const n={island:"Central Island",salt:"Salt Island",organic:"Salt/Organic Island",hood:"Fume Hood"},i=(dn.arSteps||[]).map(m=>{if(m.targetReagent&&ct[m.targetReagent]){const p=ct[m.targetReagent];return`<span class="need-pill">${p.formula} <span>(${n[p.shelf]||"Lab"})</span></span>`}return m.targetEquip?`<span class="need-pill">${m.targetEquip.toUpperCase()} <span>(Apparatus)</span></span>`:m.targetKind?`<span class="need-pill">${m.targetKind.toUpperCase()}</span>`:""}).filter(Boolean).join(""),o=(dn.arSteps||[]).map((m,p)=>`<div style="margin-bottom:5px;"><b>${p+1}.</b> ${m.text}</div>`).join("");mi.innerHTML=`
    <div class="proto-title">${dn.title}</div>
    <div class="proto-eq">${dn.equation}</div>
    ${i?`<div class="proto-needs">${i}</div>`:""}
    <div class="proto-desc">${o||dn.steps}<br/><span style="color:#52525b;font-size:12px;">${dn.steps}</span></div>
    <div class="proto-actions" style="flex-wrap:wrap;gap:6px;">
      <button id="btn-track-ar" class="btn-ar-guide">GUIDE ME WITH AI SMART GLASSES</button>
      <button id="btn-jump-ar" class="btn-ar-jump">TELEPORT TO FIRST REAGENT</button>
      <button id="btn-bring-reagents" class="j-btn">Bring Needed Reagents to Island</button>
    </div>
  `,document.getElementById("btn-track-ar").addEventListener("click",()=>{J.startGuidedExperiment(dn),J.pinBookAndPlay()}),document.getElementById("btn-jump-ar").addEventListener("click",()=>{J.startGuidedExperiment(dn),J.pinBookAndPlay(),J.teleportNearTarget(J.arTargetEntity)}),(v=document.getElementById("btn-bring-reagents"))==null||v.addEventListener("click",()=>{const m=[...new Set((dn.arSteps||[]).map(S=>S.targetReagent).filter(Boolean))];let p=0;m.forEach((S,g)=>{const y=ht.find(T=>T.type==="bottle"&&T.reagentId===S);y!=null&&y.mesh&&(y.placedSlot=null,y.mesh.position.set(-1.1+g*.22,.933,.34),y.mesh.visible=!0,p++)}),J.startGuidedExperiment(dn),J.pinBookAndPlay(),J.teleportTo(-.4,2.05,0),J.notify(`Staged ${p} reagent bottle(s) on Synthesis Island for ${dn.title}!`,"ach")})}const Ud=[{id:"fc1",q:"Which reagent confirms Fe³⁺ with a blood-red complex?",opts:["KSCN","BaCl₂","AgNO₃","CaCl₂"],ans:0,note:"Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (intense blood red)."},{id:"fc2",q:"What precipitate forms when Pb²⁺ reacts with KI?",opts:["White PbCl₂","Golden Yellow PbI₂","Blue Cu(OH)₂","Black CuS"],ans:1,note:'Hot saturated PbI₂ recrystallizes as "Golden Rain".'},{id:"fc3",q:"Color of [Cu(NH₃)₄]²⁺ deep coordination complex?",opts:["Pale Pink","Royal Sapphire Blue","Crimson","Colorless"],ans:1,note:"Excess NH₄OH dissolves pale blue Cu(OH)₂ into deep royal blue."},{id:"fc4",q:"Which anion produces brown NO₂ fumes with conc. H₂SO₄ + Cu turnings?",opts:["NO₃⁻","SO₄²⁻","Cl⁻","CO₃²⁻"],ans:0,note:"Nitrate salts evolve choking reddish-brown NO₂ gas."},{id:"fc5",q:"Flame test color of Strontium (Sr²⁺)?",opts:["Apple Green","Golden Yellow","Crimson Red","Lilac"],ans:2,note:"Sr²⁺ = Crimson, Ba²⁺ = Apple Green, K⁺ = Lilac, Na⁺ = Golden."},{id:"fc6",q:"What causes the pink → electric blue shift in CoCl₂ + HCl?",opts:["Le Chatelier [CoCl₄]²⁻ shift","Oxidation to Co⁴⁺","Hydrogen evolution","Precipitation of AgCl"],ans:0,note:"Excess Cl⁻ drives tetrahedral blue [CoCl₄]²⁻ formation."}];let Gi=0,Po=!1,Vi=new Set(JSON.parse(localStorage.getItem("alchemia_missed_fc")||"[]"));Vo.forEach((s,e)=>{const t=document.createElement("button");t.className=`nb-tab ${e===0?"active":""}`,t.dataset.tab=String(e),t.textContent=e===0?"JEE Salt":e===1?"+1 / +2":e===2?"Organic":"Energetic",t.addEventListener("click",()=>{Dn=e,sn()}),sh.appendChild(t)});[["catalog","All Reactions"],["flowchart","Flowcharts"],["quiz","Quiz & Drill"],["calc","Chem Calc"],["mystery","Mystery [?]"],["journal","Journal"],["ach","Badges"]].forEach(([s,e])=>{const t=document.createElement("button");t.className="nb-tab",t.dataset.tab=s,t.textContent=e,t.addEventListener("click",()=>{Dn=s,sn()}),sh.appendChild(t)});J.onAchievementChange=()=>{J.notebookOpen&&Dn==="ach"&&sn()};sn();const fy=[{name:"Synthesis & Titration Island",x:0,z:2.25,yaw:0},{name:"Organic & JEE Salt Island",x:0,z:2.45,yaw:Math.PI},{name:"Analytical & Mystery Suite",x:-2,z:-7.2,yaw:0},{name:"Triple Walk-In Fume Hoods",x:6.8,z:-7.2,yaw:0},{name:"Prep & Glassware Vault",x:-10.2,z:-.5,yaw:Math.PI/2},{name:"Wet Sink & Safety Wash",x:10.2,z:-.5,yaw:-Math.PI/2}],py=document.getElementById("zone-buttons");fy.forEach(s=>{const e=document.createElement("button");e.className="zone-btn",e.textContent=s.name,e.addEventListener("click",()=>J.teleportTo(s.x,s.z,s.yaw)),py.appendChild(e)});const dl=document.getElementById("gps-search"),kd=document.getElementById("gps-results"),df=ht.filter(s=>s.type==="bottle"||s.type==="equipment"||s.type==="fumehood"||s.type==="faucet"||s.type==="flameloop");function uf(s=""){const e=s.trim().toLowerCase(),t=df.filter(n=>{var o,a;return e?`${n.name} ${n.badge||""} ${((o=n.reagent)==null?void 0:o.formula)||""} ${((a=n.reagent)==null?void 0:a.kind)||""}`.toLowerCase().includes(e):!0}).slice(0,24);kd.innerHTML="";for(const n of t){const i=document.createElement("button");i.className="gps-item",i.innerHTML=`<div class="gps-item-name">${n.name}</div><div class="gps-item-sub">${n.badge||n.type.toUpperCase()}</div>`,i.addEventListener("click",()=>J.setGpsWaypoint(n)),kd.appendChild(i)}}dl==null||dl.addEventListener("input",s=>uf(s.target.value));uf("");document.querySelectorAll(".q-btn").forEach(s=>{s.addEventListener("click",()=>{var t,n;document.querySelectorAll(".q-btn").forEach(i=>i.classList.remove("active")),s.classList.add("active");const e=s.dataset.q;e==="low"?(Et.shadowMap.enabled=!1,Et.setPixelRatio(1),Fo=!1,on.setVolumetricVisible(!1)):e==="med"?(Et.shadowMap.enabled=!0,on.keyLight.shadow.mapSize.set(1024,1024),(t=on.keyLight.shadow.map)==null||t.dispose(),on.keyLight.shadow.map=null,Et.setPixelRatio(Math.min(window.devicePixelRatio,1.1)),Fo=!0,on.setVolumetricVisible(!0)):(Et.shadowMap.enabled=!0,on.keyLight.shadow.mapSize.set(2048,2048),(n=on.keyLight.shadow.map)==null||n.dispose(),on.keyLight.shadow.map=null,Et.setPixelRatio(Math.min(window.devicePixelRatio,1.35)),Fo=!0,on.setVolumetricVisible(!0)),Et.setSize(window.innerWidth,window.innerHeight),ys.setSize(window.innerWidth,window.innerHeight),Dc.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Ji.gpu.setPixelRatio(Et.getPixelRatio()),J.notify(`Graphics preset: ${e.toUpperCase()}`)})});let dc="free";const $a=Vo.flatMap(s=>s.items),my=[["qs-free","free"],["qs-thermite","thermite"],["qs-titration","hcl_naoh"],["qs-luminol","luminol_glow"]];my.forEach(([s,e])=>{const t=document.getElementById(s);t==null||t.addEventListener("click",()=>{document.querySelectorAll(".qs-btn").forEach(n=>n.classList.remove("active")),t.classList.add("active"),dc=e})});document.getElementById("btn-enter-lab").addEventListener("click",()=>{if(dc!=="free"){const s=$a.find(e=>e.id===dc);s&&(J.startGuidedExperiment(s),J.teleportNearTarget(J.arTargetEntity))}J.lock()});document.getElementById("btn-resume-lab").addEventListener("click",()=>J.lock());document.getElementById("btn-reset-lab").addEventListener("click",()=>{for(const s of Ka)clearTimeout(s);Ka.clear(),$o.restoreAll();for(const s of yn)s.mixture.clear(),s.updateVisuals();ji.mixture.addReagent("H2O",140),ji.updateVisuals(),J.notify("All glassware replaced, rinsed and reset to clean laboratory state."),J.lock()});document.getElementById("btn-open-guide-start").addEventListener("click",()=>J.toggleNotebook(!0));document.getElementById("btn-fullscreen").addEventListener("click",()=>{var s;return(s=window.alchemiaDesktop)==null?void 0:s.toggleFullscreen()});document.getElementById("btn-notebook-hud").addEventListener("click",()=>J.toggleNotebook(!0));document.getElementById("btn-close-notebook").addEventListener("click",()=>J.toggleNotebook(!1));document.getElementById("btn-pin-book").addEventListener("click",()=>J.pinBookAndPlay());document.getElementById("btn-unpin-book").addEventListener("click",()=>document.getElementById("pinned-book").classList.add("hidden"));document.getElementById("btn-visor-hud").addEventListener("click",()=>J.toggleSmartGlasses());var Vd;(Vd=document.getElementById("btn-cinema-hud"))==null||Vd.addEventListener("click",()=>{J.cutscenesEnabled=!J.cutscenesEnabled;const s=document.getElementById("btn-cinema-hud");s.textContent=J.cutscenesEnabled?"CINEMA":"NO-CAM",s.classList.toggle("active",J.cutscenesEnabled),J.notify(J.cutscenesEnabled?"Reaction Close-Up Cutscenes: ON":"Reaction Close-Up Cutscenes: OFF (Fast Lab Mode)")});var Wd;(Wd=document.getElementById("btn-audio-hud"))==null||Wd.addEventListener("click",()=>{const s=Ke.toggleMute();document.getElementById("btn-audio-hud").textContent=s?"MUTE [K]":"SFX [K]"});var qd;(qd=document.getElementById("btn-pour-minus"))==null||qd.addEventListener("click",()=>{J.pourStepIdx=Math.max(0,J.pourStepIdx-1),J._updatePourHud()});var Kd;(Kd=document.getElementById("btn-pour-plus"))==null||Kd.addEventListener("click",()=>{J.pourStepIdx=Math.min(5,J.pourStepIdx+1),J._updatePourHud()});const $s=document.getElementById("btn-mode-hud"),gy=()=>{_i=!_i,$s&&($s.textContent=_i?"HAZARD":"SANDBOX",$s.classList.toggle("active",!_i)),J.notify(_i?"Real Hazard Mode ON: Uncontained overpressure detonations can fracture glassware!":"Sandbox Mode ON: Run every reaction freely without glass shattering.")};$s==null||$s.addEventListener("click",gy);const Xs=document.getElementById("btn-slowmo-hud"),ff=()=>{zs=zs===1?.25:1,Xs&&(Xs.textContent=zs<1?"0.25×":"1×",Xs.classList.toggle("active",zs<1)),J.notify(zs<1?"Slow-Mo Replay: 0.25× speed active!":"Normal simulation speed (1×).")};Xs==null||Xs.addEventListener("click",ff);const pf=()=>{const s=document.getElementById("hud");s==null||s.classList.add("hidden"),Et.shadowMap.needsUpdate=!0,Fo?ys.render():Et.render(tt,Ai);const e=Et.domElement.toDataURL("image/png");s==null||s.classList.remove("hidden");const t=document.createElement("a");t.href=e,t.download=`Alchemia_Photo_${Date.now()}.png`,t.click(),J.notify("Saved clean Photo Mode screenshot!","ach")};var $d;($d=document.getElementById("btn-photo-hud"))==null||$d.addEventListener("click",pf);const Yi=document.getElementById("inventory-dock"),yi=document.getElementById("dock-search"),ul=document.getElementById("dock-results"),mf=(s="")=>{if(!ul)return;const e=s.trim().toLowerCase(),t=df.filter(n=>{var i;return!e||`${n.name} ${n.badge||""} ${((i=n.reagent)==null?void 0:i.formula)||""}`.toLowerCase().includes(e)}).slice(0,20);ul.innerHTML="";for(const n of t){const i=document.createElement("button");i.className="gps-item",i.style.textAlign="left",i.innerHTML=`<div class="gps-item-name">${n.name}</div><div class="gps-item-sub">${n.badge||n.type.toUpperCase()} — Click to teleport &amp; highlight</div>`,i.addEventListener("click",()=>{Yi==null||Yi.classList.add("hidden"),J.setGpsWaypoint(n),J.teleportNearTarget(n),J.lock()}),ul.appendChild(i)}},Xa=s=>{var t;if(!Yi)return;const e=s??Yi.classList.contains("hidden");Yi.classList.toggle("hidden",!e),e&&((t=document.exitPointerLock)==null||t.call(document),mf((yi==null?void 0:yi.value)||""),setTimeout(()=>yi==null?void 0:yi.focus(),40))};var Xd;(Xd=document.getElementById("btn-find-hud"))==null||Xd.addEventListener("click",()=>Xa(!0));var Yd;(Yd=document.getElementById("btn-close-dock"))==null||Yd.addEventListener("click",()=>Xa(!1));yi==null||yi.addEventListener("input",s=>mf(s.target.value));window.addEventListener("keydown",s=>{var e,t;if(s.ctrlKey&&s.code==="KeyK"){s.preventDefault(),Xa();return}if(s.code==="Escape"&&Yi&&!Yi.classList.contains("hidden")){Xa(!1);return}s.target.tagName==="INPUT"||s.target.tagName==="TEXTAREA"||(s.code==="KeyO"?ff():s.code==="KeyP"?pf():s.code==="KeyY"?(e=J==null?void 0:J.cycleVisorMode)==null||e.call(J):s.shiftKey&&s.code==="KeyQ"&&((t=J==null?void 0:J.aimedEntity)==null?void 0:t.type)==="vessel"&&(J.aimedEntity.mixture.clear(),J.aimedEntity.updateVisuals(),J.notify(`Reset ${J.aimedEntity.name}.`)))});document.getElementById("btn-map-hud").addEventListener("click",()=>J.toggleMap(!0));document.getElementById("btn-close-map").addEventListener("click",()=>J.toggleMap(!1));document.getElementById("btn-close-detail").addEventListener("click",()=>J.toggleInspectDetail(!1));window.addEventListener("resize",()=>{Ai.aspect=window.innerWidth/window.innerHeight,Ai.updateProjectionMatrix(),Et.setSize(window.innerWidth,window.innerHeight),ys.setSize(window.innerWidth,window.innerHeight),Dc.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Ji.gpu.setPixelRatio(Et.getPixelRatio())});const xy=document.getElementById("boot-bar-fill"),vy=document.getElementById("boot-status"),yy=document.getElementById("boot-loader"),Sy=document.getElementById("controls-panel");Et.compile(tt,Ai);let zd=0;const Gd=[[35,"Compiling Sci-Fi Cleanroom PBR Textures, Borosilicate Glass & Volumetric VFX..."],[70,"Stocking 74 Reagents, Salts, Metals & Analytical Instruments..."],[100,"Calibrating Northwind AI Smart Glasses & Telemetry Wallboard..."]],_y=setInterval(()=>{if(zd<Gd.length){const[s,e]=Gd[zd++];xy.style.width=`${s}%`,vy.textContent=e}else clearInterval(_y),yy.classList.add("hidden"),Sy.classList.remove("hidden"),localStorage.getItem("alchemia_onboarded")||gf(0)},220),Ys=document.getElementById("onboarding-modal");let Kn=0,oh="fe_kscn";function ah(){var e,t,n;for(let i=0;i<3;i++)(e=document.getElementById(`ob-step-${i}`))==null||e.classList.toggle("hidden",i!==Kn);document.querySelectorAll(".ob-dot").forEach(i=>{i.classList.toggle("active",Number(i.dataset.step)===Kn)}),(t=document.getElementById("btn-ob-back"))==null||t.classList.toggle("hidden",Kn===0),(n=document.getElementById("btn-ob-free"))==null||n.classList.toggle("hidden",Kn!==2);const s=document.getElementById("btn-ob-next");if(s&&(s.textContent=Kn===2?"START GUIDED EXPERIMENT →":"NEXT STEP →"),Kn===2){const i=$a.find(a=>a.id===oh)||$a[0],o=document.getElementById("ob-summary-box");o&&i&&(o.innerHTML=`<b>Selected Protocol:</b> ${i.title}<br/><span style="font-family:var(--mono);color:#38bdf8;">${i.equation}</span><br/><br/>${i.steps}`)}}function gf(s=0){Kn=s,ah(),Ys==null||Ys.classList.remove("hidden")}function rh(s=!0){s&&localStorage.setItem("alchemia_onboarded","1"),Ys==null||Ys.classList.add("hidden")}document.querySelectorAll(".ob-track").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".ob-track").forEach(e=>e.classList.remove("active")),s.classList.add("active"),oh=s.dataset.exp||"fe_kscn"})});var Zd;(Zd=document.getElementById("btn-ob-back"))==null||Zd.addEventListener("click",()=>{Kn=Math.max(0,Kn-1),ah()});var Jd;(Jd=document.getElementById("btn-ob-skip"))==null||Jd.addEventListener("click",()=>rh(!0));var jd;(jd=document.getElementById("btn-ob-free"))==null||jd.addEventListener("click",()=>{rh(!0),J.lock()});var Qd;(Qd=document.getElementById("btn-ob-next"))==null||Qd.addEventListener("click",()=>{if(Kn<2)Kn++,ah();else{rh(!0);const s=$a.find(e=>e.id===oh);s&&(J.startGuidedExperiment(s),J.teleportNearTarget(J.arTargetEntity)),J.lock()}});var eu;(eu=document.getElementById("btn-replay-tour"))==null||eu.addEventListener("click",()=>gf(0));const Us=document.getElementById("update-text"),Zs=document.getElementById("btn-update-action");let xf=!1;var Na,tu;(tu=(Na=window.alchemiaDesktop)==null?void 0:Na.onUpdateStatus)==null||tu.call(Na,s=>{!Us||!Zs||(s.state==="checking"?Us.textContent=`Desktop v${s.version} • Checking GitHub Releases for updates...`:s.state==="available"?Us.textContent=`Downloading update v${s.nextVersion}...`:s.state==="progress"?Us.textContent=`Downloading update: ${s.percent||0}%`:s.state==="downloaded"?(xf=!0,Us.textContent=`Update v${s.nextVersion} ready to install!`,Zs.textContent="Restart & Update",Zs.classList.add("ready")):s.state==="latest"&&(Us.textContent=`Desktop v${s.version} • Up to date (Auto-Updater Ready)`))});Zs==null||Zs.addEventListener("click",()=>{var s,e,t,n;xf?(e=(s=window.alchemiaDesktop)==null?void 0:s.installUpdate)==null||e.call(s):(n=(t=window.alchemiaDesktop)==null?void 0:t.checkForUpdates)==null||n.call(t)});const My=new Yu;let Ia=0,fl=0,pl=0;function vf(){requestAnimationFrame(vf);const s=Math.min(.05,My.getDelta()),e=s*zs;Ia+=e,J.update(s,Ia),on.update(e,Ia),Ji.update(e,Ai),$o.update(e);for(const t of Ut)t.update&&t.update(e,Ia,Xo,Ji);if(pl+=s,pl>=1.5&&Et.shadowMap.enabled&&(pl=0,Et.shadowMap.needsUpdate=!0),fl+=s,fl>=.4){fl=0;const t=yn.some(n=>n.mixture.totalVolumeMl>2&&n.mixture.temperature>=92);Ke.setHumLoop("boil",t,1850,"bandpass",.022)}Fo?ys.render():Et.render(tt,Ai)}window.__alchemia={scene:tt,camera:Ai,renderer:Et,player:J,vessels:yn,entities:ht,vfxSystem:Ji,destruction:$o,envData:on,setRealHazardMode:s=>{_i=!!s}};vf();
